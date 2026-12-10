/* Boot, routing and events. View state is replaced, never edited in place. */
(function (root) {
  "use strict";
  var ZV = root.ZV || {};
  var DATA = root.ZV_DATA;
  var doc = root.document;

  var TABS = Object.freeze(["today", "deck", "mock", "method"]);
  /* Quick fire has its own address but no tab: it is opened from Today. */
  var VIEWS = Object.freeze(TABS.concat(["fire"]));
  var CUE_KEY = "zv-start-cue";
  var NO_COPY = Object.freeze({ key: "", state: "" });
  var DEFAULT_PREP_MIN = 20;
  var TICK_MS = 500;
  var ANNOUNCE_DELAY_MS = 60;
  /* The key code browsers report while an input method is still composing a character. */
  var COMPOSING_KEY_CODE = 229;
  var STATUS_TEXT = Object.freeze({
    local: "Progress is saved on this device.",
    connecting: "Progress is saved on this device. Connecting sync.",
    cloud: "Progress is synced, so phone and laptop match.",
    unreachable: "Sync is not answering yet. Progress is saved on this device.",
    memory: "This window cannot store progress. It resets when you close the page."
  });

  function showLoadError() {
    var main = doc.getElementById("view");
    if (main) main.textContent = "The page files did not load completely. Reload the page to try again.";
  }

  if (!DATA || !DATA.rooms || !DATA.method || !DATA.visuals || !ZV.playView || !ZV.deckView || !ZV.mockView || !ZV.createStore ||
    !ZV.coach || !ZV.coachViews || !ZV.answerViews) {
    showLoadError();
    return;
  }

  var schedule = ZV.schedule;
  var progress = ZV.progress;
  var timers = ZV.timers;
  var playKit = ZV.playKit;
  var withKey = ZV.storeInternals.withKey;

  /* ---------- lookups ---------- */

  function orderItems(data) {
    var byId = {};
    data.items.forEach(function (item) { byId[item.id] = item; });
    var ordered = [];
    data.rooms.forEach(function (room) {
      room.items.forEach(function (id) { if (byId[id]) ordered.push(byId[id]); });
    });
    return ordered;
  }

  var items = orderItems(DATA);
  /* No inherited keys: an id such as "constructor" finds nothing. */
  var lookup = Object.create(null);
  var indexOf = Object.create(null);
  var actOf = Object.create(null);
  items.forEach(function (item, index) {
    lookup[item.id] = item;
    indexOf[item.id] = index;
  });
  DATA.rooms.forEach(function (room) {
    room.items.forEach(function (id) { actOf[id] = room.act; });
  });

  /* ---------- state ---------- */

  function freshMock(prepMin, favourWeak) {
    return { a: null, b: null, prepMin: prepMin, favourWeak: favourWeak, prep: timers.freshPrep(prepMin), speak: timers.freshSpeak() };
  }

  var uiState = {
    cold: false, filter: "all", play: null, fire: null, mock: freshMock(DEFAULT_PREP_MIN, true), confirm: "", notice: "",
    syncError: "", syncTyped: "", syncBusy: false, copy: NO_COPY, cueTyped: "", cueEdit: false
  };
  var lastScreenKey = "";
  var ticker = null;
  var noticeIsFresh = false;
  var store = ZV.createStore(items.map(function (item) { return item.id; }), render);

  function today() {
    return schedule.localIso(new Date());
  }

  function route() {
    var name = (root.location.hash || "").replace("#", "");
    var match = /^(play|card)-((?:I|II)-\d\d)$/.exec(name);
    if (match && lookup[match[2]]) return { view: match[1], id: match[2] };
    return { view: VIEWS.indexOf(name) >= 0 ? name : "today", id: "" };
  }

  function go(name) {
    if (root.location.hash === "#" + name) render();
    else root.location.hash = name;
  }

  /* ---------- playing a card ---------- */

  function newPlay(id, kind, back) {
    var record = store.getState().items[id];
    var realKind = kind || (schedule.isLearned(record) ? "again" : "new");
    return {
      id: id, kind: realKind, back: back,
      screens: playKit.screensFor(lookup[id], realKind, (DATA.visuals[id] || []).length,
        Boolean((DATA.cases || {})[id]), Boolean((DATA.chains || {})[id])),
      at: 0, zero: 0, zeroAt: 0, missed: {}, flipped: {}, startedAt: Date.now(), speak: timers.freshSpeak(), result: null
    };
  }

  function screenType(play) {
    return playKit.parse(play.screens[play.at]).type;
  }

  /** The play moved to another screen. The speaking clock runs only on the say screen. */
  function movedTo(play, at) {
    var isSay = playKit.parse(play.screens[at]).type === "say";
    return Object.assign({}, play, { at: at, speak: timers.speakAfter(play.speak, isSay ? "start" : "pause", Date.now()) });
  }

  function returnPlace() {
    var here = route();
    if (here.view === "play") return uiState.play ? uiState.play.back : "today";
    return here.view === "card" ? "card-" + here.id : here.view;
  }

  function startPlay(id, kind, back) {
    if (!lookup[id]) return;
    uiState = Object.assign({}, uiState, { play: newPlay(id, kind, back || returnPlace()) });
    go("play-" + id);
  }

  /** Keep the play in step with the address: opening a play link starts one, leaving ends it. */
  function syncPlayToRoute() {
    var here = route();
    if (here.view !== "play") {
      if (uiState.play) uiState = Object.assign({}, uiState, { play: null });
      return;
    }
    if (!uiState.play || uiState.play.id !== here.id) {
      uiState = Object.assign({}, uiState, { play: newPlay(here.id, "", "today") });
    }
  }

  function step(delta) {
    var play = uiState.play;
    if (!play) return;
    /* "So what follows?" turns into "Next" under the finger: a double tap on the last step must not skip ahead. */
    if (delta > 0 && ZV.coach.isDoubleTap(play.zeroAt, Date.now())) return;
    var at = Math.min(play.screens.length - 1, Math.max(0, play.at + delta));
    var isDone = playKit.parse(play.screens[at]).type === "done";
    if (at === play.at || (isDone && !play.result)) return;
    setUi({ play: movedTo(play, at) });
  }

  function rate(rating) {
    var play = uiState.play;
    if (!play) return;
    var known = store.getState().items[play.id];
    var isPractice = progress.countsAsPractice(play.kind, known);
    if (isPractice) store.say(play.id, rating, today(), playKit.missedList(play));
    else store.cold(play.id, rating);
    var record = store.getState().items[play.id];
    var result = {
      before: progress.levelOf(known), after: progress.levelOf(record), rating: rating, due: record.due, isFirstLook: !isPractice
    };
    setUi({ play: Object.assign({}, movedTo(play, play.screens.length - 1), { result: result }) });
  }

  function resay() {
    var play = uiState.play;
    var at = play ? play.screens.indexOf("say") : -1;
    if (at < 0) return;
    var restarted = Object.assign({}, play, { speak: timers.freshSpeak() });
    setUi({ play: movedTo(restarted, at) });
  }

  function rebuild() {
    var play = uiState.play;
    if (!play) return;
    var fresh = newPlay(play.id, "new", play.back);
    var from = fresh.screens.indexOf("zero");
    setUi({ play: movedTo(fresh, from >= 0 ? from : fresh.screens.indexOf("root")) });
  }

  /** Open the next step of the chain from zero, read it out and bring it into view.
      Focus stays on the button, so the next press needs no hunting. */
  function reveal() {
    var play = uiState.play;
    var chain = play ? (DATA.chains || {})[play.id] : null;
    if (!chain || play.zero >= chain.steps.length) return;
    var index = play.zero;
    setUi({ play: Object.assign({}, play, { zero: index + 1, zeroAt: Date.now() }) });
    announce("So: " + chain.steps[index]);
    var step = doc.getElementById("chain-" + index);
    if (!step) return;
    var isCalm = root.matchMedia && root.matchMedia("(prefers-reduced-motion: reduce)").matches;
    step.scrollIntoView({ block: "nearest", behavior: isCalm ? "auto" : "smooth" });
  }

  /* ---------- quick fire ---------- */

  function freshFire() {
    return ZV.coach.fireStart(ZV.coach.firePool(items, store.getState().items, DATA.chains), Math.random, Date.now());
  }

  /** A round is on screen: the address says quick fire and there is something to ask. */
  function fireIsOn() {
    return route().view === "fire" && Boolean(uiState.fire) && uiState.fire.total > 0;
  }

  /** Opening the quick-fire address starts a round. Leaving ends a round that is still running.
      A finished one is kept, so coming back from a missed card shows the result again. */
  function syncFireToRoute() {
    var isFire = route().view === "fire";
    var fire = uiState.fire;
    var isKept = Boolean(fire) && fire.total > 0 && ZV.coach.fireIsDone(fire);
    if (!isFire && fire && !isKept) uiState = Object.assign({}, uiState, { fire: null });
    if (isFire && !uiState.fire) uiState = Object.assign({}, uiState, { fire: freshFire() });
  }

  /** "Start a round" always deals a new round, also when an old result is still kept. */
  function startFire() {
    uiState = Object.assign({}, uiState, { fire: freshFire() });
    go("fire");
  }

  /* ---------- the examiner prompt and the start cue ---------- */

  var announceTimer = null;

  /** A line for screen readers. The element stays in the page and is emptied first,
      so the same line twice in a row is read out twice. */
  function announce(text) {
    var live = doc.getElementById("live");
    if (!live) return;
    live.textContent = "";
    root.clearTimeout(announceTimer);
    announceTimer = root.setTimeout(function () { live.textContent = text; }, ANNOUNCE_DELAY_MS);
  }

  function copyExaminer(el) {
    var key = el.dataset.ids || "";
    var text = ZV.coach.promptFor(DATA, lookup, key.split("+"));
    if (!text) return;
    var startedOn = root.location.hash;
    /* The browser answers a moment later. By then the viewer may be on another view. */
    function isStillHere() {
      return root.location.hash === startedOn;
    }
    function byHand() {
      if (!isStillHere()) return;
      setUi({ copy: { key: key, state: "manual" } });
      var box = doc.getElementById("examiner-text");
      if (box) {
        box.focus();
        box.select();
      }
      announce("The copy was not allowed. The prompt is on the page to copy by hand.");
    }
    function copied() {
      if (!isStillHere()) return;
      setUi({ copy: { key: key, state: "done" } });
      announce("Examiner prompt copied.");
    }
    var clipboard = root.navigator ? root.navigator.clipboard : null;
    if (!clipboard || !clipboard.writeText) {
      byHand();
      return;
    }
    try {
      clipboard.writeText(text).then(copied, byHand);
    } catch (error) {
      byHand();
    }
  }

  function readCue() {
    try {
      return ZV.coach.cleanCue(root.localStorage.getItem(CUE_KEY));
    } catch (error) {
      return "";
    }
  }

  var cueText = readCue();

  function storeCue(clean) {
    cueText = clean;
    try {
      if (clean) root.localStorage.setItem(CUE_KEY, clean);
      else root.localStorage.removeItem(CUE_KEY);
    } catch (error) {
      /* Without storage the cue lasts until the page is closed. */
    }
  }

  /** Save what was typed. An empty field removes a cue that was set before. */
  function saveCue() {
    var field = doc.getElementById("cue-input");
    var clean = ZV.coach.cleanCue(field ? field.value : "");
    if (!clean && !cueText) {
      focusById("cue-input");
      return;
    }
    storeCue(clean);
    setUi({ cueEdit: false, cueTyped: "" });
    announce(clean ? "Start cue saved." : "Start cue removed.");
    focusById(clean ? "cue-edit" : "cue-input");
  }

  /* ---------- mock exam ---------- */

  function drawPair() {
    var records = store.getState().items;
    var mock = uiState.mock;
    var a = schedule.drawItem(items, records, "A", mock.favourWeak, Math.random);
    var b = schedule.drawItem(items, records, "B", mock.favourWeak, Math.random);
    if (!a || !b) return;
    setUi({ mock: Object.assign({}, freshMock(mock.prepMin, mock.favourWeak), { a: a.id, b: b.id }) });
  }

  function timerOp(name, op) {
    var now = Date.now();
    var mock = uiState.mock;
    var patch = name === "prep"
      ? { prep: timers.prepAfter(mock.prep, op, now) }
      : { speak: timers.speakAfter(mock.speak, op, now) };
    setUi({ mock: Object.assign({}, mock, patch) });
  }

  /* ---------- clocks ---------- */

  function paintClock(element, now) {
    var kind = element.getAttribute("data-clock");
    var play = uiState.play;
    var mock = uiState.mock;
    if (kind === "elapsed" && play) element.textContent = timers.formatClock(now - play.startedAt);
    if (kind === "fire" && uiState.fire) element.textContent = timers.formatClock(now - uiState.fire.startedAt);
    if (kind === "mock-prep") element.textContent = timers.formatClock(timers.prepLeft(mock.prep, now));
    if (kind === "mock-speak") element.textContent = timers.formatClock(timers.speakElapsed(mock.speak, now));
    if (kind === "speak" && play) {
      var spoken = timers.speakElapsed(play.speak, now);
      var ringElement = element.closest(".ring");
      element.textContent = timers.formatClock(spoken);
      if (ringElement) ringElement.style.setProperty("--p", Math.min(1, spoken / playKit.SPEAK_TARGET_MS).toFixed(4));
    }
  }

  function paintClocks() {
    var now = Date.now();
    Array.prototype.forEach.call(doc.querySelectorAll("[data-clock]"), function (element) { paintClock(element, now); });
    var mock = uiState.mock;
    if (mock.prep.endsAt && timers.prepLeft(mock.prep, now) === 0) {
      setUi({ mock: Object.assign({}, mock, { prep: timers.prepAfter(mock.prep, "pause", now) }) });
    }
  }

  function needsTicker() {
    var here = route();
    if (here.view === "play" && uiState.play) return screenType(uiState.play) !== "done";
    if (here.view === "fire") return fireIsOn() && !ZV.coach.fireIsDone(uiState.fire);
    return here.view === "mock" && timers.isRunning(uiState.mock.prep, uiState.mock.speak);
  }

  function syncTicker() {
    var shouldRun = needsTicker();
    if (shouldRun && !ticker) ticker = root.setInterval(paintClocks, TICK_MS);
    if (!shouldRun && ticker) {
      root.clearInterval(ticker);
      ticker = null;
    }
  }

  /* ---------- rendering ---------- */

  function renderShell(model, here, isPlay) {
    var days = schedule.daysToExam(model.today);
    var isSaying = isPlay && screenType(uiState.play) === "say";
    doc.body.className = (isPlay || fireIsOn() ? "is-playing" : "") + (isSaying ? " is-saying suit-" + actOf[uiState.play.id] : "");
    doc.getElementById("stat-streak-n").textContent = String(progress.streak(model.days, model.today));
    doc.getElementById("stat-days").textContent = days > 0 ? days + " days left" : days === 0 ? "Exam today" : "Exam done";
    var currentTab = here.view === "card" ? "deck" : here.view === "fire" ? "today" : here.view;
    TABS.forEach(function (name) {
      var link = doc.getElementById("tab-" + name);
      if (name === currentTab) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
    doc.getElementById("sync-note").textContent = STATUS_TEXT[store.getStatus()] || STATUS_TEXT.local;
    doc.getElementById("foot-status").textContent = uiState.notice;
    doc.getElementById("foot-tools").replaceChildren(footTools());
  }

  function focusById(id) {
    var element = doc.getElementById(id);
    if (element) element.focus({ preventScroll: true });
    return Boolean(element);
  }

  /** Starting over lives in the footer: one quiet button, then a second click to confirm. */
  /** On its own address the site syncs through a private code. Inside Claude this block is absent. */
  function syncTools() {
    var h = ZV.ui.h;
    var remote = ZV.remote;
    if (!remote || !remote.isConfigured() || (root.claude && root.claude.use)) return null;
    var code = remote.readCode();
    var problem = uiState.syncError ? h("p", { "class": "sync-error", role: "alert", text: uiState.syncError }) : null;
    if (code) {
      return h("div", { "class": "sync" }, [
        h("p", {}, ["Your sync code: ", h("code", { id: "sync-code", text: code })]),
        h("p", { text: "Type this code on your other device to share progress. Anyone who has it can change your progress, so keep it private." }),
        h("div", { "class": "btn-row" }, [
          ZV.ui.button("Copy the code", "sync-copy", { id: "sync-copy" }),
          ZV.ui.button("Stop syncing here", "sync-off", { kind: "btn-quiet", id: "sync-off" })
        ]),
        problem
      ]);
    }
    return h("div", { "class": "sync" }, [
      h("p", { text: "Progress stays on this device. Turn on sync to share it between phone and laptop." }),
      h("div", { "class": "btn-row" }, ZV.ui.button("Turn on sync", "sync-new", { id: "sync-new" })),
      h("label", { "for": "sync-input", text: "Already have a code from another device? Type it here. What you did on this device is added to it." }),
      h("div", { "class": "btn-row" }, [
        h("input", { type: "text", id: "sync-input", autocomplete: "off", spellcheck: "false", maxlength: "40", value: uiState.syncTyped }),
        ZV.ui.button("Use this code", "sync-use", { id: "sync-use" })
      ]),
      uiState.syncBusy ? h("p", { "class": "small", role: "status", text: "Checking the code." }) : problem
    ]);
  }

  /** A new code takes effect on a fresh start, so the page reloads after any change. */
  function setSyncCode(code) {
    if (ZV.remote.writeCode(code)) root.location.reload();
    else setUi({ syncError: "This browser will not store the code. Sync stays off here." });
  }

  /** A typed code must belong to a deck that exists, or a typing slip would quietly start an empty one. */
  function useTypedCode(typed) {
    if (uiState.syncBusy) return;
    if (!ZV.remote.isValidCode(typed)) {
      setUi({ syncTyped: typed, syncError: "That does not look like a sync code. Copy it again from your other device." });
      return;
    }
    setUi({ syncTyped: typed, syncBusy: true, syncError: "" });
    ZV.remote.has(typed).then(
      function (isKnown) {
        if (isKnown) setSyncCode(typed);
        else setUi({ syncBusy: false, syncError: "No deck is saved under this code. Check it against your other device." });
      },
      function () {
        setUi({ syncBusy: false, syncError: "The sync service did not answer. Check your connection and try again." });
      }
    );
  }

  function footTools() {
    var h = ZV.ui.h;
    if (uiState.confirm !== "all") {
      return h("div", { "class": "stack-tight" }, [
        syncTools(),
        h("div", { "class": "btn-row" },
          ZV.ui.button("Start over", "reset-ask", { kind: "btn-quiet", id: "reset-all-ask", data: { scope: "all" } }))
      ]);
    }
    return h("div", { "class": "confirm", role: "group", "aria-label": "Start over" }, [
      h("p", { text: "Start over? This erases every level, your streak and your sorting, on all your devices. It cannot be undone." }),
      h("div", { "class": "btn-row" }, [
        ZV.ui.button("Erase everything", "reset-all", { kind: "btn-danger", id: "reset-all-yes" }),
        ZV.ui.button("Keep my progress", "reset-cancel", { id: "reset-cancel" })
      ])
    ]);
  }

  function startOver() {
    store.reset();
    noticeIsFresh = route().view !== "today";
    uiState = Object.assign({}, uiState, {
      confirm: "", cold: false, play: null, fire: null, mock: freshMock(DEFAULT_PREP_MIN, true),
      notice: "Progress erased. Every card is new again."
    });
    go("today");
  }

  function viewFor(model, here, isPlay) {
    if (isPlay) return ZV.playView(model);
    if (here.view === "card") return ZV.sheetView(model, here.id);
    if (here.view === "fire") return ZV.coachViews.fireView(model);
    if (here.view === "deck") return ZV.deckView(model);
    if (here.view === "mock") return ZV.mockView(model);
    if (here.view === "method") return ZV.methodView(model);
    return ZV.todayView(model);
  }

  function restoreFocus(activeId) {
    var element = activeId ? doc.getElementById(activeId) : null;
    if (element && typeof element.focus === "function") element.focus({ preventScroll: true });
  }

  function render() {
    var state = store.getState();
    var todayIso = today();
    var here = route();
    var play = uiState.play;
    var isPlay = here.view === "play" && Boolean(play);
    var fire = here.view === "fire" ? uiState.fire : null;
    var screenKey = isPlay ? "play:" + play.id + ":" + play.kind + ":" + play.at
      : fire ? "fire:" + fire.startedAt + ":" + fire.at
        : here.view + ":" + here.id + ":" + uiState.cold;
    var model = {
      data: DATA, items: items, lookup: lookup, indexOf: indexOf, actOf: actOf,
      records: state.items, days: state.days, today: todayIso, now: Date.now(), ui: uiState, cue: cueText,
      hand: progress.todayHand(items, state.items, todayIso),
      counts: schedule.tally(items, state.items),
      isFreshScreen: screenKey !== lastScreenKey
    };
    var main = doc.getElementById("view");
    var activeId = doc.activeElement ? doc.activeElement.id : "";
    /* Drawing the same screen again must not close what the reader opened. */
    var opened = model.isFreshScreen ? [] : ZV.ui.openBlocks(main);
    renderShell(model, here, isPlay);
    main.replaceChildren(viewFor(model, here, isPlay));
    ZV.ui.reopenBlocks(opened);
    if (model.isFreshScreen && lastScreenKey) {
      root.scrollTo(0, 0);
      main.focus({ preventScroll: true });
    } else {
      restoreFocus(activeId);
    }
    lastScreenKey = screenKey;
    syncTicker();
  }

  function setUi(patch) {
    uiState = Object.assign({}, uiState, patch);
    render();
  }

  /* ---------- events ---------- */

  var ACTIONS = Object.freeze({
    play: function (el) { startPlay(el.dataset.id, el.dataset.kind || "", el.dataset.back || ""); },
    "open-card": function (el) { go("card-" + el.dataset.id); },
    next: function () { step(1); },
    prev: function () { step(-1); },
    flip: function (el) {
      if (!uiState.play) return;
      setUi({ play: Object.assign({}, uiState.play, { flipped: withKey(uiState.play.flipped, el.dataset.i, true) }) });
      var answer = doc.getElementById("flip-answer");
      if (answer) answer.focus({ preventScroll: true });
    },
    "toggle-miss": function (el) {
      var play = uiState.play;
      if (play) setUi({ play: Object.assign({}, play, { missed: withKey(play.missed, el.dataset.i, !play.missed[el.dataset.i]) }) });
    },
    rate: function (el) { rate(Number(el.dataset.rating)); },
    resay: resay,
    rebuild: rebuild,
    reveal: reveal,
    "fire-flip": function () {
      if (!uiState.fire) return;
      setUi({ fire: ZV.coach.fireFlip(uiState.fire, Date.now()) });
      focusById("flip-answer");
    },
    "fire-mark": function (el) {
      if (uiState.fire) setUi({ fire: ZV.coach.fireMark(uiState.fire, el.dataset.got === "1", Date.now()) });
    },
    "fire-start": startFire,
    "fire-again": function () { setUi({ fire: freshFire() }); },
    "fire-close": function () { go("today"); },
    "copy-examiner": copyExaminer,
    "cue-edit": function () {
      setUi({ cueEdit: true, cueTyped: cueText });
      focusById("cue-input");
    },
    "cue-save": saveCue,
    "play-close": function () { go(uiState.play ? uiState.play.back : "today"); },
    "cold-start": function () { setUi({ cold: true }); },
    "cold-stop": function () { setUi({ cold: false }); },
    "cold-rate": function (el) { store.cold(el.dataset.id, Number(el.dataset.rating)); },
    /* The confirmation replaces the button that opened it, so focus is moved by hand:
       to the safe choice when it opens, back to the opener when it closes. */
    "reset-ask": function (el) {
      setUi({ confirm: el.dataset.scope, notice: "" });
      focusById("reset-cancel");
    },
    "reset-cancel": function () {
      var opener = uiState.confirm === "all" ? "reset-all-ask" : "reset-card-ask";
      setUi({ confirm: "" });
      focusById(opener);
    },
    "reset-all": startOver,
    "sync-new": function () { setSyncCode(ZV.remote.newCode()); },
    "sync-off": function () { setSyncCode(""); },
    "sync-use": function () { useTypedCode((doc.getElementById("sync-input").value || "").trim()); },
    "sync-copy": function () {
      var code = ZV.remote.readCode();
      if (root.navigator.clipboard) root.navigator.clipboard.writeText(code).catch(function () { /* the code is on screen to copy by hand */ });
    },
    "reset-card": function (el) {
      store.resetCard(el.dataset.id);
      setUi({ confirm: "" });
      if (!focusById("reset-card-ask")) doc.getElementById("view").focus({ preventScroll: true });
    },
    filter: function (el) { setUi({ filter: el.dataset.value }); },
    draw: drawPair,
    timer: function (el) { timerOp(el.dataset.name, el.dataset.op); }
  });

  doc.addEventListener("click", function (event) {
    var target = event.target.closest ? event.target.closest("[data-action]") : null;
    var action = target ? ACTIONS[target.getAttribute("data-action")] : null;
    if (action) action(target);
  });

  doc.addEventListener("change", function (event) {
    var target = event.target;
    var mock = uiState.mock;
    if (target.id === "mock-weak") setUi({ mock: Object.assign({}, mock, { favourWeak: target.checked }) });
    if (target.id === "mock-prep") {
      var minutes = Number(target.value);
      setUi({ mock: Object.assign({}, mock, { prepMin: minutes, prep: timers.freshPrep(minutes) }) });
    }
  });

  /* Typed text is remembered without a repaint, so a repaint for another reason does not wipe it. */
  doc.addEventListener("input", function (event) {
    var id = event.target ? event.target.id : "";
    if (id === "cue-input") uiState = Object.assign({}, uiState, { cueTyped: event.target.value });
    if (id === "sync-input") uiState = Object.assign({}, uiState, { syncTyped: event.target.value });
  });

  function isTypingOrScrolling(target) {
    return Boolean(target && target.closest && target.closest("input, select, textarea, .v-scroll"));
  }

  /* Arrow keys step through a play or a quick-fire round. Not while a key is held, not inside a field
     or a wide table, and not on the last screen, where a stray key would start the next card. */
  doc.addEventListener("keydown", function (event) {
    var isComposing = event.isComposing || event.keyCode === COMPOSING_KEY_CODE;
    if (event.key === "Enter" && !isComposing && event.target && event.target.id === "cue-input") {
      saveCue();
      return;
    }
    var play = uiState.play;
    var fire = fireIsOn() ? uiState.fire : null;
    if ((!play && !fire) || event.repeat || event.altKey || event.ctrlKey || event.metaKey) return;
    if (isTypingOrScrolling(event.target)) return;
    if (play ? screenType(play) === "done" : ZV.coach.fireIsDone(fire)) return;
    var id = event.key === "ArrowRight" ? "play-primary" : event.key === "ArrowLeft" ? "play-back" : "";
    var button = id ? doc.getElementById(id) : null;
    if (button) button.click();
  });

  root.addEventListener("hashchange", function () {
    /* Moving to another view closes an open confirmation and clears an old notice.
       The notice set by starting over survives the one move that takes the viewer to Today. */
    uiState = Object.assign({}, uiState, {
      confirm: "", notice: noticeIsFresh ? uiState.notice : "", copy: NO_COPY, cueEdit: false
    });
    noticeIsFresh = false;
    syncPlayToRoute();
    syncFireToRoute();
    render();
  });

  doc.addEventListener("visibilitychange", function () {
    if (!doc.hidden) render();
  });

  syncPlayToRoute();
  syncFireToRoute();
  render();
  store.connect();
})(typeof window !== "undefined" ? window : globalThis);
