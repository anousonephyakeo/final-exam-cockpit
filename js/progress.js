/* What the deck shows about progress: card levels, the streak, today's hand,
   the finish line. Pure functions on top of schedule.js. */
(function (root) {
  "use strict";
  var ZV = (root.ZV = root.ZV || {});
  var schedule = ZV.schedule;

  var MAX_LEVEL = schedule.READY_BOX;
  var SHAKY_SHARE = 0.4;
  var MINUTES_NEW = 20;
  var MINUTES_AGAIN = 6;

  /** Card level 0 to 3: solid, spaced answers so far. Level 3 is exam-ready. */
  function levelOf(record) {
    if (!schedule.isLearned(record)) return 0;
    return Math.min(MAX_LEVEL, record.box);
  }

  /** Days practised in a row. An open today does not break yesterday's streak. */
  function streak(days, today) {
    var cursor = days[today] ? today : schedule.addDays(today, -1);
    var count = 0;
    while (days[cursor]) {
      count += 1;
      cursor = schedule.addDays(cursor, -1);
    }
    return count;
  }

  /** The rating to propose after the viewer marked what they missed. */
  function suggestRating(missed, total) {
    if (total <= 0 || missed <= 0) return schedule.RATING.SOLID;
    return missed / total <= SHAKY_SHARE ? schedule.RATING.SHAKY : schedule.RATING.BLANK;
  }

  /**
   * Does rating this play count as practice? Checking a mock answer for a card that was
   * never played is only a first look, so it must not mark the card as learned.
   */
  function countsAsPractice(kind, record) {
    return kind !== "check" || schedule.isLearned(record);
  }

  /** Today's cards: new ones still open, cards due again, and how many new ones are done. */
  function todayHand(items, records, today) {
    var freshDone = schedule.countFirstToday(items, records, today);
    var open = Math.max(0, schedule.NEW_PER_DAY - freshDone);
    return {
      fresh: schedule.newQueue(items, records).slice(0, open),
      due: schedule.dueList(items, records, today),
      freshDone: freshDone
    };
  }

  /** Share of the road from 1 December to the exam that lies behind, 0 to 1. */
  function planProgress(today) {
    var total = schedule.diffDays(schedule.DATES.START, schedule.DATES.EXAM);
    var done = schedule.diffDays(schedule.DATES.START, today);
    return Math.min(1, Math.max(0, done / total));
  }

  function minutesFor(hand) {
    return hand.fresh.length * MINUTES_NEW + hand.due.length * MINUTES_AGAIN;
  }

  ZV.progress = Object.freeze({
    MAX_LEVEL: MAX_LEVEL,
    MINUTES_NEW: MINUTES_NEW,
    MINUTES_AGAIN: MINUTES_AGAIN,
    levelOf: levelOf,
    streak: streak,
    suggestRating: suggestRating,
    countsAsPractice: countsAsPractice,
    todayHand: todayHand,
    planProgress: planProgress,
    minutesFor: minutesFor
  });
})(typeof window !== "undefined" ? window : globalThis);
