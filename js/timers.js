/* Pure timer state for the mock exam: a preparation countdown and a speaking stopwatch. */
(function (root) {
  "use strict";
  var ZV = (root.ZV = root.ZV || {});

  var MS_PER_MINUTE = 60000;
  var MS_PER_SECOND = 1000;

  function freshPrep(minutes) {
    var total = minutes * MS_PER_MINUTE;
    return { totalMs: total, leftMs: total, endsAt: 0 };
  }

  function freshSpeak() {
    return { elapsedMs: 0, startedAt: 0 };
  }

  function prepLeft(prep, now) {
    return prep.endsAt ? Math.max(0, prep.endsAt - now) : prep.leftMs;
  }

  function speakElapsed(speak, now) {
    return speak.startedAt ? speak.elapsedMs + (now - speak.startedAt) : speak.elapsedMs;
  }

  function prepAfter(prep, op, now) {
    if (op === "reset") return { totalMs: prep.totalMs, leftMs: prep.totalMs, endsAt: 0 };
    if (op === "start" && !prep.endsAt && prep.leftMs > 0) {
      return { totalMs: prep.totalMs, leftMs: prep.leftMs, endsAt: now + prep.leftMs };
    }
    if (op === "pause" && prep.endsAt) {
      return { totalMs: prep.totalMs, leftMs: prepLeft(prep, now), endsAt: 0 };
    }
    return prep;
  }

  function speakAfter(speak, op, now) {
    if (op === "reset") return freshSpeak();
    if (op === "start" && !speak.startedAt) return { elapsedMs: speak.elapsedMs, startedAt: now };
    if (op === "pause" && speak.startedAt) return { elapsedMs: speakElapsed(speak, now), startedAt: 0 };
    return speak;
  }

  function isRunning(prep, speak) {
    return Boolean(prep.endsAt) || Boolean(speak.startedAt);
  }

  function formatClock(ms) {
    var totalSeconds = Math.max(0, Math.round(ms / MS_PER_SECOND));
    var minutes = Math.floor(totalSeconds / 60);
    var seconds = totalSeconds % 60;
    return (minutes < 10 ? "0" : "") + minutes + ":" + (seconds < 10 ? "0" : "") + seconds;
  }

  ZV.timers = Object.freeze({
    freshPrep: freshPrep,
    freshSpeak: freshSpeak,
    prepLeft: prepLeft,
    speakElapsed: speakElapsed,
    prepAfter: prepAfter,
    speakAfter: speakAfter,
    isRunning: isRunning,
    formatClock: formatClock
  });
})(typeof window !== "undefined" ? window : globalThis);
