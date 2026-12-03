/* Pure date, phase and spaced-repetition logic. No DOM, no storage. */
(function (root) {
  "use strict";
  var ZV = (root.ZV = root.ZV || {});

  var DAY_MS = 86400000;
  var DATES = Object.freeze({
    START: "2026-12-01",
    BUILD_START: "2026-12-02",
    BUILD_END: "2026-12-21",
    MIX_START: "2026-12-22",
    MIX_END: "2027-01-02",
    LAP_START: "2027-01-03",
    LAP_END: "2027-01-05",
    REST: "2027-01-06",
    EXAM: "2027-01-07"
  });
  var EXAM_INSTANT = "2027-01-07T08:00:00+01:00";
  var CALENDAR_FIRST = "2026-11-30";
  var CALENDAR_CELLS = 42;
  var NEW_PER_DAY = 2;
  var RATING = Object.freeze({ BLANK: 1, SHAKY: 2, SOLID: 3 });
  var INTERVALS = Object.freeze([1, 3, 7, 12, 18]);
  var BLANK_GAP = 1;
  var SHAKY_GAP = 2;
  var READY_BOX = 3;
  var MAX_BOX = INTERVALS.length;
  var LAP_SPREAD = 3;
  var WEAK_WEIGHTS = Object.freeze({ "new": 4, blank: 4, shaky: 3, solid: 2, ready: 1 });
  var EMPTY_RECORD = Object.freeze({ lvl: 0, n: 0, box: 0, pb: 0, first: "", last: "", due: "", t: 0 });

  function isIso(value) {
    return typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value);
  }

  function toDayNumber(iso) {
    var parts = iso.split("-");
    return Math.round(Date.UTC(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2])) / DAY_MS);
  }

  function fromDayNumber(dayNumber) {
    return new Date(dayNumber * DAY_MS).toISOString().slice(0, 10);
  }

  function addDays(iso, count) {
    return fromDayNumber(toDayNumber(iso) + count);
  }

  /** Whole days from `fromIso` to `toIso` (positive when `toIso` is later). */
  function diffDays(fromIso, toIso) {
    return toDayNumber(toIso) - toDayNumber(fromIso);
  }

  function pad2(value) {
    return value < 10 ? "0" + value : String(value);
  }

  /** The viewer's local calendar date as YYYY-MM-DD. */
  function localIso(date) {
    return date.getFullYear() + "-" + pad2(date.getMonth() + 1) + "-" + pad2(date.getDate());
  }

  function phaseOf(today) {
    if (today < DATES.START) return { key: "before", day: 0, of: 0 };
    if (today === DATES.START) return { key: "cold", day: 1, of: 1 };
    if (today <= DATES.BUILD_END) return span("build", DATES.BUILD_START, DATES.BUILD_END, today);
    if (today <= DATES.MIX_END) return span("mix", DATES.MIX_START, DATES.MIX_END, today);
    if (today <= DATES.LAP_END) return span("lap", DATES.LAP_START, DATES.LAP_END, today);
    if (today === DATES.REST) return { key: "rest", day: 1, of: 1 };
    if (today === DATES.EXAM) return { key: "exam", day: 1, of: 1 };
    return { key: "after", day: 0, of: 0 };
  }

  function span(key, start, end, today) {
    return { key: key, day: diffDays(start, today) + 1, of: diffDays(start, end) + 1 };
  }

  function daysToExam(today) {
    return diffDays(today, DATES.EXAM);
  }

  function nextBox(boxBefore, rating) {
    if (rating === RATING.BLANK) return 0;
    if (rating === RATING.SHAKY) return Math.max(1, boxBefore - 1);
    return Math.min(MAX_BOX, boxBefore + 1);
  }

  function gapFor(box, rating) {
    if (rating === RATING.BLANK) return BLANK_GAP;
    if (rating === RATING.SHAKY) return SHAKY_GAP;
    return INTERVALS[box - 1];
  }

  /** Reviews that would land after the final lap are handled by the lap itself. */
  function capDue(due) {
    return due > DATES.LAP_END ? "" : due;
  }

  /**
   * Log one spoken answer. Rating again on the same day corrects that day's
   * entry instead of counting a second answer.
   */
  function rateItem(record, rating, today, now) {
    var prev = record || EMPTY_RECORD;
    var isCorrection = prev.n > 0 && prev.last === today;
    var boxBefore = isCorrection ? prev.pb : prev.box;
    var box = nextBox(boxBefore, rating);
    return {
      lvl: rating,
      n: isCorrection ? prev.n : prev.n + 1,
      box: box,
      pb: boxBefore,
      first: prev.first || today,
      last: today,
      due: capDue(addDays(today, gapFor(box, rating))),
      t: now
    };
  }

  /** A cold-run guess: how the item feels before any study. Never counts as practice. */
  function coldRate(record, rating, now) {
    var prev = record || EMPTY_RECORD;
    if (prev.n > 0) return prev;
    return {
      lvl: rating, n: 0, box: 0, pb: 0, first: "", last: "", due: "", t: now
    };
  }

  function statusOf(record) {
    if (!record || (record.n === 0 && record.lvl === 0)) return "new";
    if (record.n > 0 && record.box >= READY_BOX) return "ready";
    if (record.lvl === RATING.BLANK) return "blank";
    if (record.lvl === RATING.SHAKY) return "shaky";
    return "solid";
  }

  function isLearned(record) {
    return Boolean(record) && record.n > 0;
  }

  function inFinalLap(record, index, today) {
    if (today < DATES.LAP_START || today > DATES.REST) return false;
    if (record.last >= DATES.LAP_START) return false;
    return addDays(DATES.LAP_START, index % LAP_SPREAD) <= today;
  }

  function isDue(record, index, today) {
    if (!isLearned(record)) return false;
    if (record.due && record.due <= today) return true;
    return inFinalLap(record, index, today);
  }

  /** Story-order list of items not yet practised. */
  function newQueue(items, records) {
    return items.filter(function (item) { return !isLearned(records[item.id]); });
  }

  function dueList(items, records, today) {
    return items
      .map(function (item, index) { return { item: item, index: index, record: records[item.id] }; })
      .filter(function (row) { return isDue(row.record, row.index, today); })
      .sort(function (a, b) {
        var dueA = a.record.due || DATES.LAP_START;
        var dueB = b.record.due || DATES.LAP_START;
        if (dueA !== dueB) return dueA < dueB ? -1 : 1;
        return a.record.box - b.record.box;
      })
      .map(function (row) { return row.item; });
  }

  function countFirstToday(items, records, today) {
    return items.filter(function (item) {
      var record = records[item.id];
      return Boolean(record) && record.first === today;
    }).length;
  }

  /** How many new items a day are needed to finish the first pass on time. */
  function pace(remainingNew, newDoneToday, today) {
    if (remainingNew === 0) return { key: "done", perDay: 0 };
    if (today > DATES.BUILD_END) return { key: "late", perDay: remainingNew };
    var from = today < DATES.BUILD_START ? DATES.BUILD_START : today;
    var todayIsUsed = today >= DATES.BUILD_START && newDoneToday >= NEW_PER_DAY;
    var daysLeft = Math.max(1, diffDays(from, DATES.BUILD_END) + 1 - (todayIsUsed ? 1 : 0));
    var perDay = Math.ceil(remainingNew / daysLeft);
    if (perDay <= NEW_PER_DAY) return { key: "on", perDay: perDay };
    if (perDay <= NEW_PER_DAY + 1) return { key: "tight", perDay: perDay };
    return { key: "behind", perDay: perDay };
  }

  function tally(items, records) {
    var counts = { "new": 0, blank: 0, shaky: 0, solid: 0, ready: 0, learned: 0 };
    items.forEach(function (item) {
      var record = records[item.id];
      counts[statusOf(record)] += 1;
      if (isLearned(record)) counts.learned += 1;
    });
    return counts;
  }

  /** Six Monday-first weeks covering 1 Dec to 7 Jan. */
  function calendar(today, days) {
    var cells = [];
    for (var i = 0; i < CALENDAR_CELLS; i += 1) {
      var iso = addDays(CALENDAR_FIRST, i);
      var inRange = iso >= DATES.START && iso <= DATES.EXAM;
      cells.push({
        iso: iso,
        dayOfMonth: Number(iso.slice(8)),
        inRange: inRange,
        phase: inRange ? phaseOf(iso).key : "",
        practised: Boolean(days[iso]),
        isToday: iso === today,
        isPast: iso < today
      });
    }
    return cells;
  }

  /** Pick one item of a part ("A" or "B"). `random` returns a number in [0, 1). */
  function drawItem(items, records, part, favourWeak, random) {
    var pool = items.filter(function (item) { return item.part === part; });
    if (pool.length === 0) return null;
    var weights = pool.map(function (item) {
      return favourWeak ? WEAK_WEIGHTS[statusOf(records[item.id])] : 1;
    });
    var total = weights.reduce(function (sum, weight) { return sum + weight; }, 0);
    var target = random() * total;
    for (var i = 0; i < pool.length; i += 1) {
      target -= weights[i];
      if (target < 0) return pool[i];
    }
    return pool[pool.length - 1];
  }

  ZV.schedule = Object.freeze({
    DATES: DATES,
    EXAM_INSTANT: EXAM_INSTANT,
    NEW_PER_DAY: NEW_PER_DAY,
    RATING: RATING,
    INTERVALS: INTERVALS,
    READY_BOX: READY_BOX,
    EMPTY_RECORD: EMPTY_RECORD,
    isIso: isIso,
    addDays: addDays,
    diffDays: diffDays,
    localIso: localIso,
    phaseOf: phaseOf,
    daysToExam: daysToExam,
    rateItem: rateItem,
    coldRate: coldRate,
    statusOf: statusOf,
    isLearned: isLearned,
    isDue: isDue,
    newQueue: newQueue,
    dueList: dueList,
    countFirstToday: countFirstToday,
    pace: pace,
    tally: tally,
    calendar: calendar,
    drawItem: drawItem
  });
})(typeof window !== "undefined" ? window : globalThis);
