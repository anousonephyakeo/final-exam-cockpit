/* Progress state. Saved on this device first, then synced to the viewer's
   private cloud document when the page is opened inside Claude. */
(function (root) {
  "use strict";
  var ZV = (root.ZV = root.ZV || {});
  var schedule = ZV.schedule;

  var LOCAL_KEY = "zv-cockpit-progress-v1";
  var CLOUD_DOC = "progress";
  var WRITE_DELAY_MS = 900;
  var CLOUD_TIMEOUT_MS = 10000;
  var RETRY_MIN_MS = 800;
  var RETRY_SPREAD_MS = 1200;
  var MAX_COUNT = 9999;
  /* A clock may run a day fast. A timestamp later than that is not believed. */
  var CLOCK_SLACK_MS = 24 * 60 * 60 * 1000;
  var MAX_DAYS = 400;
  var MAX_POINTS = 12;
  var MAX_BOX = schedule.INTERVALS.length;
  var MODE = Object.freeze({
    LOCAL: "local",
    CONNECTING: "connecting",
    CLOUD: "cloud",
    UNREACHABLE: "unreachable",
    MEMORY: "memory"
  });

  /** `r` is the time of the last "start over". Everything older than it is erased, on every device. */
  function emptyState() {
    return { v: 1, r: 0, items: {}, days: {} };
  }

  function stateWith(state, items, days) {
    return { v: 1, r: state.r || 0, items: items, days: days };
  }

  function cleanInt(value, min, max) {
    var number = Number(value);
    if (!Number.isFinite(number)) return min;
    return Math.min(max, Math.max(min, Math.floor(number)));
  }

  function cleanDate(value) {
    return schedule.isIso(value) ? value : "";
  }

  /** Indexes of the skeleton points missed at the last check: unique, sorted, bounded. */
  function cleanMisses(raw) {
    if (!Array.isArray(raw)) return [];
    var seen = {};
    raw.forEach(function (value) {
      if (Number.isInteger(value) && value >= 0 && value < MAX_POINTS) seen[value] = true;
    });
    return Object.keys(seen).map(Number).sort(function (a, b) { return a - b; });
  }

  function cleanRecord(raw, latest) {
    if (!raw || typeof raw !== "object") return null;
    return {
      m: cleanMisses(raw.m),
      lvl: cleanInt(raw.lvl, 0, schedule.RATING.SOLID),
      n: cleanInt(raw.n, 0, MAX_COUNT),
      box: cleanInt(raw.box, 0, MAX_BOX),
      pb: cleanInt(raw.pb, 0, MAX_BOX),
      first: cleanDate(raw.first),
      last: cleanDate(raw.last),
      due: cleanDate(raw.due),
      t: cleanInt(raw.t, 0, latest)
    };
  }

  /**
   * Keep only well-formed records for known items. Stored data is never trusted.
   * Timestamps are capped just after `now`: a start-over mark far in the future would
   * otherwise erase every rating made before that date, for good.
   */
  function sanitize(raw, knownIds, now) {
    var latest = (typeof now === "number" ? now : Date.now()) + CLOCK_SLACK_MS;
    var source = raw && typeof raw === "object" ? raw : {};
    var rawItems = source.items && typeof source.items === "object" ? source.items : {};
    var rawDays = source.days && typeof source.days === "object" ? source.days : {};
    var items = {};
    knownIds.forEach(function (id) {
      var record = cleanRecord(rawItems[id], latest);
      if (record) items[id] = record;
    });
    var days = {};
    Object.keys(rawDays).filter(schedule.isIso).sort().slice(-MAX_DAYS).forEach(function (iso) {
      var count = cleanInt(rawDays[iso], 0, MAX_COUNT);
      if (count > 0) days[iso] = count;
    });
    return { v: 1, r: cleanInt(source.r, 0, latest), items: items, days: days };
  }

  function unionKeys(a, b) {
    var seen = {};
    Object.keys(a).concat(Object.keys(b)).forEach(function (key) { seen[key] = true; });
    return Object.keys(seen).sort();
  }

  /** A record outlives a start-over only if it was rated after it. */
  function outlives(record, resetAt) {
    return Boolean(record) && (resetAt === 0 || record.t > resetAt);
  }

  /**
   * Newest record wins per card; a practised day stays practised.
   * The latest start-over on either side erases what is older than it: cards last rated
   * before it, and days before its day. Ratings made after it survive from both sides,
   * so a phone that was offline during the reset keeps what it did afterwards.
   */
  function merge(a, b) {
    var resetAt = Math.max(a.r || 0, b.r || 0);
    var firstDay = resetAt > 0 ? schedule.localIso(new Date(resetAt)) : "";
    var items = {};
    unionKeys(a.items, b.items).forEach(function (id) {
      var mine = outlives(a.items[id], resetAt) ? a.items[id] : null;
      var theirs = outlives(b.items[id], resetAt) ? b.items[id] : null;
      var newest = mine && theirs ? (theirs.t > mine.t ? theirs : mine) : (mine || theirs);
      if (newest) items[id] = newest;
    });
    var days = {};
    unionKeys(a.days, b.days).forEach(function (iso) {
      if (iso >= firstDay) days[iso] = Math.max(a.days[iso] || 0, b.days[iso] || 0);
    });
    return { v: 1, r: resetAt, items: items, days: days };
  }

  /** A timestamp for a new rating that is always later than the last start-over, whatever this device's clock says. */
  function stampAfterReset(state, now) {
    return Math.max(now, (state.r || 0) + 1);
  }

  function canonical(state) {
    var itemRows = Object.keys(state.items).sort().map(function (id) {
      var r = state.items[id];
      return [id, r.lvl, r.n, r.box, r.pb, r.first, r.last, r.due, r.t, (r.m || []).join(".")];
    });
    var dayRows = Object.keys(state.days).sort().map(function (iso) {
      return [iso, state.days[iso]];
    });
    return JSON.stringify([state.r || 0, itemRows, dayRows]);
  }

  function same(a, b) {
    return canonical(a) === canonical(b);
  }

  function withKey(object, key, value) {
    var copy = Object.assign({}, object);
    copy[key] = value;
    return copy;
  }

  /** Log one spoken answer together with the points the viewer marked as missed. */
  function withSay(state, id, rating, today, now, misses) {
    var before = state.items[id];
    var rated = schedule.rateItem(before, rating, today, stampAfterReset(state, now));
    var after = Object.assign({}, rated, { m: cleanMisses(misses) });
    var isNewSay = !before || after.n !== before.n;
    var days = isNewSay ? withKey(state.days, today, (state.days[today] || 0) + 1) : state.days;
    return stateWith(state, withKey(state.items, id, after), days);
  }

  function withCold(state, id, rating, now) {
    var rated = schedule.coldRate(state.items[id], rating, stampAfterReset(state, now));
    var after = Object.assign({}, rated, { m: cleanMisses(rated.m) });
    return stateWith(state, withKey(state.items, id, after), state.days);
  }

  /**
   * Start over: no cards, no days, and a mark later than everything saved so far,
   * even if another device stamped a record with a clock that runs fast.
   */
  function withReset(state, now) {
    var newest = Object.keys(state.items).reduce(function (latest, id) {
      return Math.max(latest, state.items[id].t);
    }, state.r || 0);
    return { v: 1, r: Math.max(now, newest + 1), items: {}, days: {} };
  }

  /** Put one card back to new. Its timestamp is later than the card's old record, so it wins a merge. */
  function withCardReset(state, id, now) {
    var old = state.items[id];
    var stamp = Math.max(stampAfterReset(state, now), old ? old.t + 1 : 0);
    var blank = Object.assign({}, schedule.EMPTY_RECORD, { t: stamp, m: [] });
    return stateWith(state, withKey(state.items, id, blank), state.days);
  }

  function readLocal(knownIds) {
    try {
      var text = root.localStorage.getItem(LOCAL_KEY);
      return sanitize(text ? JSON.parse(text) : null, knownIds);
    } catch (error) {
      // Private windows and previews refuse storage. The page then runs from an empty state.
      return emptyState();
    }
  }

  /** Returns false when this window cannot store data, so the page can say so. */
  function writeLocal(state) {
    try {
      root.localStorage.setItem(LOCAL_KEY, JSON.stringify(state));
      return true;
    } catch (error) {
      return false;
    }
  }

  function wait(ms) {
    return new Promise(function (resolve) { root.setTimeout(resolve, ms); });
  }

  function createStore(knownIds, onChange) {
    var state = readLocal(knownIds);
    var mode = MODE.LOCAL;
    var localOk = true;
    var cloudRef = null;
    var writeTimer = null;
    var writeChain = Promise.resolve();
    var lastWritten = "";

    function setMode(next) {
      if (mode === next) return;
      mode = next;
      onChange();
    }

    function persist(next) {
      state = next;
      localOk = writeLocal(state);
      queueCloudWrite();
      onChange();
    }

    function adopt(remote) {
      var merged = merge(state, remote);
      if (same(merged, state)) return;
      state = merged;
      localOk = writeLocal(state);
      onChange();
    }

    function stopCloud() {
      cloudRef = null;
      setMode(MODE.LOCAL);
    }

    function writeLatest(isRetry) {
      var ref = cloudRef;
      var snapshot = canonical(state);
      if (!ref || snapshot === lastWritten) return Promise.resolve();
      return ref.set({ v: 1, r: state.r || 0, items: state.items, days: state.days }).then(
        function () {
          lastWritten = snapshot;
          if (mode === MODE.UNREACHABLE) setMode(MODE.CLOUD);
        },
        function (error) {
          if (error && error.code === "unavailable" && !isRetry) {
            return wait(RETRY_MIN_MS + Math.random() * RETRY_SPREAD_MS).then(function () {
              return writeLatest(true);
            });
          }
          /* A busy or unreachable service is tried again with the next change; a refusal ends syncing. */
          if (error && error.code === "unavailable") setMode(MODE.UNREACHABLE);
          else stopCloud();
          return undefined;
        }
      );
    }

    function flush() {
      writeTimer = null;
      writeChain = writeChain.then(function () { return writeLatest(false); });
    }

    /** One write per pause, and only when something changed. */
    function queueCloudWrite() {
      if (!cloudRef) return;
      if (writeTimer) root.clearTimeout(writeTimer);
      writeTimer = root.setTimeout(flush, WRITE_DELAY_MS);
    }

    function readRemote(snap) {
      return sanitize(snap.exists ? snap.data() : null, knownIds);
    }

    function onSnapshot(snap) {
      if (snap.metadata && snap.metadata.hasPendingWrites) return;
      var remote = readRemote(snap);
      lastWritten = canonical(remote);
      adopt(remote);
    }

    function startSync(ref, snap) {
      var remote = readRemote(snap);
      cloudRef = ref;
      lastWritten = canonical(remote);
      setMode(MODE.CLOUD);
      adopt(remote);
      queueCloudWrite();
      ref.onSnapshot(onSnapshot, stopCloud);
    }

    function hasClaude() {
      return Boolean(root.claude) && typeof root.claude.use === "function";
    }

    /** Inside Claude the page uses the viewer's own document; on its own address, the sync code. */
    function openDocument() {
      if (!hasClaude()) return ZV.remote ? ZV.remote.open() : Promise.resolve(null);
      return Promise.all([root.claude.use("db"), root.claude.use("user")]).then(function (caps) {
        var db = caps[0];
        var user = caps[1];
        if (!db || !user) return null;
        return user.id().then(function (id) {
          return id ? db.doc("data/users/" + id + "/" + CLOUD_DOC) : null;
        });
      });
    }

    /** Resolves true when progress is syncing, false when it stays on this device. */
    function connect() {
      if (!hasClaude() && !(ZV.remote && ZV.remote.isConfigured() && ZV.remote.readCode())) return Promise.resolve(false);
      setMode(MODE.CONNECTING);
      var timeout = root.setTimeout(function () {
        if (mode === MODE.CONNECTING) setMode(MODE.UNREACHABLE);
      }, CLOUD_TIMEOUT_MS);
      return openDocument()
        .then(function (ref) {
          if (!ref) {
            root.clearTimeout(timeout);
            setMode(MODE.LOCAL);
            return false;
          }
          return ref.get().then(function (snap) {
            root.clearTimeout(timeout);
            startSync(ref, snap);
            return true;
          });
        })
        .catch(function () {
          root.clearTimeout(timeout);
          stopCloud();
          return false;
        });
    }

    return Object.freeze({
      getState: function () { return state; },
      getStatus: function () { return !localOk && mode !== MODE.CLOUD ? MODE.MEMORY : mode; },
      say: function (id, rating, today, misses) { persist(withSay(state, id, rating, today, Date.now(), misses)); },
      cold: function (id, rating) { persist(withCold(state, id, rating, Date.now())); },
      reset: function () { persist(withReset(state, Date.now())); },
      resetCard: function (id) { persist(withCardReset(state, id, Date.now())); },
      connect: connect
    });
  }

  ZV.createStore = createStore;
  ZV.storeInternals = Object.freeze({
    emptyState: emptyState,
    sanitize: sanitize,
    merge: merge,
    same: same,
    withKey: withKey,
    withSay: withSay,
    withCold: withCold,
    withReset: withReset,
    withCardReset: withCardReset
  });
})(typeof window !== "undefined" ? window : globalThis);
