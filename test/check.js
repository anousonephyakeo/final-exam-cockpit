/* One-run check of the data, the pure logic and the card views, which are built on a page made of
   plain objects. Usage: node test/check.js */
"use strict";
const assert = require("assert");
const path = require("path");

const base = path.join(__dirname, "..");
[
  "data/rooms.js", "data/method.js", "data/act1.js", "data/act2.js", "data/act3.js",
  "data/act4.js", "data/act5.js", "data/visuals-a.js", "data/visuals-b.js", "data/learn.js", "data/covers.js", "data/cases.js", "data/chains.js",
  "data/answers-1.js", "data/answers-2.js", "data/answers-3.js", "data/answers-4.js", "data/answers-5.js",
  "js/schedule.js", "js/progress.js", "js/timers.js", "js/coach.js", "js/store.js", "js/visual-spec.js"
].forEach((file) => require(path.join(base, file)));

const DATA = globalThis.ZV_DATA;
const { schedule: s, progress: p, timers: t, coach: c, storeInternals: st, visualSpec } = globalThis.ZV;

const results = [];
function check(name, fn) {
  fn();
  results.push(name);
}

check("40 items, 20 per part, unique ids", () => {
  assert.strictEqual(DATA.items.length, 40);
  assert.strictEqual(new Set(DATA.items.map((i) => i.id)).size, 40);
  assert.strictEqual(DATA.items.filter((i) => i.part === "A").length, 20);
  assert.strictEqual(DATA.items.filter((i) => i.part === "B").length, 20);
});

check("every item sits in exactly one room, and rooms cover all items", () => {
  const roomIds = DATA.rooms.flatMap((room) => room.items);
  assert.strictEqual(roomIds.length, 40);
  assert.strictEqual(new Set(roomIds).size, 40);
  DATA.rooms.forEach((room) => room.items.forEach((id) => {
    const item = DATA.items.find((i) => i.id === id);
    assert.ok(item, "room " + room.n + " lists unknown item " + id);
    assert.strictEqual(item.room, room.n, id + " has the wrong room");
  }));
  assert.strictEqual(DATA.rooms.length, 10);
  assert.deepStrictEqual([...new Set(DATA.rooms.map((r) => r.act))], [1, 2, 3, 4, 5]);
});

check("every item is complete and its links resolve", () => {
  const ids = new Set(DATA.items.map((i) => i.id));
  DATA.items.forEach((item) => {
    assert.ok(/^(I|II)-\d\d$/.test(item.id), item.id);
    assert.strictEqual(item.code, item.id.replace("-", "/") + ".", item.id + " code");
    assert.strictEqual(item.part, item.id.startsWith("II-") ? "B" : "A", item.id + " part");
    ["title", "q", "root", "eg"].forEach((key) => assert.ok(item[key] && item[key].length >= 10, item.id + " " + key));
    assert.ok(item.say.length >= 5 && item.say.length <= 8, item.id + " say count " + item.say.length);
    item.say.forEach((pair) => assert.ok(pair.length === 2 && pair[0] && pair[1], item.id + " say pair"));
    assert.strictEqual(item.ask.length, 2, item.id + " ask");
    item.ask.forEach((pair) => assert.ok(pair.length === 2 && pair[0] && pair[1], item.id + " ask pair"));
    assert.ok(item.links.length >= 3, item.id + " links");
    item.links.forEach((id) => assert.ok(ids.has(id) && id !== item.id, item.id + " link " + id));
  });
});

check("every item has one to three valid pictures", () => {
  DATA.items.forEach((item) => {
    const specs = DATA.visuals[item.id];
    assert.ok(Array.isArray(specs) && specs.length >= 1 && specs.length <= 3, item.id + " picture count");
    specs.forEach((spec, index) => {
      assert.strictEqual(visualSpec.validate(spec), "", item.id + " picture " + (index + 1));
    });
  });
  assert.strictEqual(Object.keys(DATA.visuals).length, 40, "no pictures for unknown items");
  assert.notStrictEqual(visualSpec.validate({ type: "matrix", cap: "x" }), "");
  assert.notStrictEqual(visualSpec.validate({ type: "nope", cap: "A caption that is long enough." }), "");
});

check("videos and photos are well formed", () => {
  const ids = new Set(DATA.items.map((i) => i.id));
  Object.keys(DATA.learn).forEach((id) => {
    assert.ok(ids.has(id), "videos for unknown card " + id);
    assert.ok(DATA.learn[id].length <= 2, id + " video count");
    DATA.learn[id].forEach((video) => {
      assert.ok(/^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/.test(video.url), id + " video url");
      assert.ok(video.title && video.channel, id + " video title and channel");
      assert.ok(video.minutes === null || (Number.isInteger(video.minutes) && video.minutes > 0 && video.minutes <= 30), id + " minutes");
    });
  });
  Object.keys(DATA.covers).forEach((id) => {
    const art = DATA.covers[id];
    assert.ok(ids.has(id), "photo for unknown card " + id);
    assert.ok(/^img\/(I|II)-\d\d\.jpg$/.test(art.src), id + " photo path");
    assert.ok(art.alt && art.hook && art.by && art.licence, id + " photo texts");
    assert.ok(art.source.startsWith("https://commons.wikimedia.org/"), id + " photo source");
    assert.ok(art.w > 0 && art.h > 0, id + " photo size");
  });
});

check("method tab sections are complete", () => {
  const method = DATA.method;
  ["fingers", "ranking", "elite", "copy", "rules"].forEach((key) => {
    const part = method[key];
    assert.ok(part && part.title && Array.isArray(part.intro), key + " section");
    assert.ok(part.rows.length >= 3, key + " rows");
    part.rows.forEach((row) => assert.ok(row.length === 2 && row[0] && row[1], key + " row"));
  });
  assert.strictEqual(method.ranking.rows.length, 9);
  method.ranking.rows.forEach((row, index) => assert.ok(row[0].startsWith(index + 1 + ". "), "rank " + row[0]));
  assert.strictEqual(method.ranking.bars.length, 9);
  assert.strictEqual(method.ranking.yours.length, 9);
  method.ranking.bars.forEach((bar) => assert.ok(bar >= 5 && bar <= 100, "bar " + bar));
  assert.strictEqual(method.formula.length, 5);
  assert.strictEqual(method.loop.steps.length, 4);
  method.sources.rows.forEach((row) => assert.ok(row[1] === "" || row[1].startsWith("https://"), "source link " + row[1]));
});

check("dates and phases", () => {
  assert.strictEqual(s.daysToExam("2026-12-01"), 37);
  assert.strictEqual(s.addDays("2026-12-31", 1), "2027-01-01");
  assert.strictEqual(s.diffDays("2026-12-02", "2026-12-21"), 19);
  assert.deepStrictEqual(s.phaseOf("2026-12-01"), { key: "cold", day: 1, of: 1 });
  assert.deepStrictEqual(s.phaseOf("2026-12-02"), { key: "build", day: 1, of: 20 });
  assert.deepStrictEqual(s.phaseOf("2026-12-21"), { key: "build", day: 20, of: 20 });
  assert.deepStrictEqual(s.phaseOf("2027-01-02"), { key: "mix", day: 12, of: 12 });
  assert.deepStrictEqual(s.phaseOf("2027-01-05"), { key: "lap", day: 3, of: 3 });
  assert.strictEqual(s.phaseOf("2027-01-06").key, "rest");
  assert.strictEqual(s.phaseOf("2027-01-07").key, "exam");
  assert.strictEqual(s.phaseOf("2027-01-08").key, "after");
  assert.strictEqual(s.localIso(new Date(2026, 11, 1)), "2026-12-01");
  assert.strictEqual(p.planProgress("2026-12-01"), 0);
  assert.strictEqual(p.planProgress("2027-01-07"), 1);
  assert.ok(Math.abs(p.planProgress("2026-12-19") - 18 / 37) < 1e-9);
  assert.strictEqual(p.planProgress("2027-02-01"), 1);
});

check("spaced repetition", () => {
  const R = s.RATING;
  let r = s.rateItem(undefined, R.SOLID, "2026-12-02", 1);
  assert.deepStrictEqual([r.n, r.box, r.due, r.first], [1, 1, "2026-12-03", "2026-12-02"]);
  r = s.rateItem(r, R.SOLID, "2026-12-03", 2);
  assert.deepStrictEqual([r.n, r.box, r.due], [2, 2, "2026-12-06"]);
  assert.strictEqual(s.statusOf(r), "solid");
  r = s.rateItem(r, R.SOLID, "2026-12-06", 3);
  assert.deepStrictEqual([r.n, r.box, r.due], [3, 3, "2026-12-13"]);
  assert.strictEqual(s.statusOf(r), "ready");
  const corrected = s.rateItem(r, R.SHAKY, "2026-12-06", 4);
  assert.deepStrictEqual([corrected.n, corrected.box, corrected.due], [3, 1, "2026-12-08"]);
  const blank = s.rateItem(r, R.BLANK, "2026-12-13", 5);
  assert.deepStrictEqual([blank.n, blank.box, blank.due, blank.lvl], [4, 0, "2026-12-14", 1]);
  const late = s.rateItem(r, R.SOLID, "2026-12-30", 6);
  assert.strictEqual(late.due, "", "reviews after the final lap are left to the lap");
  const cold = s.coldRate(undefined, R.SHAKY, 7);
  assert.deepStrictEqual([cold.n, cold.lvl, s.statusOf(cold), s.isLearned(cold)], [0, 2, "shaky", false]);
  assert.strictEqual(s.coldRate(r, R.BLANK, 8), r, "a cold guess never overwrites practice");
});

check("levels, streak and rating suggestion", () => {
  const R = s.RATING;
  assert.strictEqual(p.levelOf(undefined), 0);
  assert.strictEqual(p.levelOf(s.coldRate(undefined, R.SOLID, 1)), 0, "a cold guess earns no level");
  let r = s.rateItem(undefined, R.SOLID, "2026-12-02", 1);
  assert.strictEqual(p.levelOf(r), 1);
  r = s.rateItem(s.rateItem(r, R.SOLID, "2026-12-03", 2), R.SOLID, "2026-12-06", 3);
  assert.strictEqual(p.levelOf(r), 3);
  r = s.rateItem(r, R.SOLID, "2026-12-13", 4);
  assert.strictEqual(p.levelOf(r), 3, "levels stop at ready");
  assert.strictEqual(p.streak({}, "2026-12-03"), 0);
  assert.strictEqual(p.streak({ "2026-12-03": 1 }, "2026-12-03"), 1);
  assert.strictEqual(p.streak({ "2026-12-01": 2, "2026-12-02": 1 }, "2026-12-03"), 2, "today still open keeps the streak");
  assert.strictEqual(p.streak({ "2026-12-01": 2 }, "2026-12-03"), 0, "a missed day ends it");
  assert.strictEqual(p.streak({ "2026-11-30": 1, "2026-12-01": 2, "2026-12-02": 1, "2026-12-03": 4 }, "2026-12-03"), 4);
  assert.strictEqual(p.suggestRating(0, 6), R.SOLID);
  assert.strictEqual(p.suggestRating(1, 6), R.SHAKY);
  assert.strictEqual(p.suggestRating(2, 5), R.SHAKY);
  assert.strictEqual(p.suggestRating(3, 5), R.BLANK);
  assert.strictEqual(p.suggestRating(4, 8), R.BLANK);
  assert.strictEqual(p.suggestRating(0, 0), R.SOLID);
  const learned = s.rateItem(undefined, R.SOLID, "2026-12-02", 1);
  assert.strictEqual(p.countsAsPractice("new", undefined), true);
  assert.strictEqual(p.countsAsPractice("again", learned), true);
  assert.strictEqual(p.countsAsPractice("check", learned), true);
  assert.strictEqual(p.countsAsPractice("check", undefined), false, "a mock check of an unplayed card is only a first look");
  assert.strictEqual(p.countsAsPractice("check", s.coldRate(undefined, R.SHAKY, 2)), false);
});

check("queues, today's hand, final lap, pace, calendar, draw", () => {
  const items = DATA.items;
  const first = items[0].id;
  const records = { [first]: s.rateItem(undefined, 3, "2026-12-02", 1) };
  assert.strictEqual(s.newQueue(items, records).length, 39);
  assert.strictEqual(s.dueList(items, records, "2026-12-02").length, 0);
  assert.strictEqual(s.dueList(items, records, "2026-12-03")[0].id, first);
  assert.strictEqual(s.countFirstToday(items, records, "2026-12-02"), 1);
  const hand = p.todayHand(items, records, "2026-12-02");
  assert.deepStrictEqual([hand.fresh.length, hand.due.length, hand.freshDone], [1, 0, 1]);
  const nextDay = p.todayHand(items, records, "2026-12-03");
  assert.deepStrictEqual([nextDay.fresh.length, nextDay.due.length, nextDay.freshDone], [2, 1, 0]);
  assert.strictEqual(p.todayHand(items, {}, "2026-12-03").fresh[0].id, items[0].id);
  const old = { due: "", last: "2026-12-20", n: 4, box: 5, lvl: 3 };
  assert.strictEqual(s.isDue(old, 0, "2027-01-02"), false);
  assert.strictEqual(s.isDue(old, 0, "2027-01-03"), true);
  assert.strictEqual(s.isDue(old, 1, "2027-01-03"), false);
  assert.strictEqual(s.isDue(old, 1, "2027-01-04"), true);
  assert.strictEqual(s.isDue(Object.assign({}, old, { last: "2027-01-03" }), 0, "2027-01-04"), false);
  assert.deepStrictEqual(s.pace(40, 0, "2026-12-01"), { key: "on", perDay: 2 });
  assert.deepStrictEqual(s.pace(38, 2, "2026-12-02"), { key: "on", perDay: 2 });
  assert.strictEqual(s.pace(40, 0, "2026-12-10").key, "behind");
  assert.strictEqual(s.pace(5, 0, "2026-12-25").key, "late");
  assert.strictEqual(s.pace(0, 0, "2026-12-25").key, "done");
  const cal = s.calendar("2026-12-01", { "2026-12-01": 2 });
  assert.strictEqual(cal.length, 42);
  assert.deepStrictEqual([cal[0].inRange, cal[1].iso, cal[1].isToday, cal[1].practised], [false, "2026-12-01", true, true]);
  assert.deepStrictEqual([cal[38].iso, cal[38].phase, cal[39].inRange], ["2027-01-07", "exam", false]);
  assert.strictEqual(s.drawItem(items, {}, "A", false, () => 0).part, "A");
  assert.strictEqual(s.drawItem(items, {}, "B", true, () => 0.999).part, "B");
  const counts = s.tally(items, records);
  assert.deepStrictEqual([counts.learned, counts.solid, counts["new"]], [1, 1, 39]);
});

check("store: sanitize, merge, say, correction and misses", () => {
  const ids = DATA.items.map((i) => i.id);
  const dirty = {
    items: { "I-01": { lvl: 9, n: "3", box: -2, t: 5, due: "soon", m: [2, "x", 2, 99, 0, -1] }, "evil": { n: 1 } },
    days: { "2026-12-02": 2, "bad": 4 }
  };
  const clean = st.sanitize(dirty, ids);
  assert.deepStrictEqual(Object.keys(clean.items), ["I-01"]);
  assert.deepStrictEqual([clean.items["I-01"].lvl, clean.items["I-01"].n, clean.items["I-01"].box, clean.items["I-01"].due], [3, 3, 0, ""]);
  assert.deepStrictEqual(clean.items["I-01"].m, [0, 2], "misses are cleaned");
  assert.deepStrictEqual(clean.days, { "2026-12-02": 2 });
  assert.deepStrictEqual(st.sanitize("junk", ids), st.emptyState());
  const noon = new Date(2026, 11, 3, 12).getTime();
  const DAY_MS = 24 * 60 * 60 * 1000;
  const poisoned = st.sanitize({ r: Number.MAX_SAFE_INTEGER, items: { "I-01": { n: 1, lvl: 3, t: 8.64e15 + 5 } }, days: {} }, ids, noon);
  assert.deepStrictEqual([poisoned.r, poisoned.items["I-01"].t], [noon + DAY_MS, noon + DAY_MS], "timestamps from the far future are pulled back");
  const mine = st.withSay(st.emptyState(), "I-02", 3, "2026-12-03", noon, []);
  const afterPoison = st.merge(mine, poisoned);
  const again = st.withSay(afterPoison, "I-02", 3, "2026-12-05", noon + 2 * DAY_MS, []);
  const reloaded = st.sanitize(JSON.parse(JSON.stringify(again)), ids, noon + 2 * DAY_MS);
  assert.strictEqual(st.merge(reloaded, poisoned).items["I-02"].lvl, 3, "ratings made after a bad start-over mark are kept");
  assert.deepStrictEqual(Object.keys(st.merge(reloaded, poisoned).days), ["2026-12-05"]);
  const manyDays = {};
  for (let year = 1000; year < 1500; year += 1) manyDays[year + "-01-01"] = 1;
  const kept = Object.keys(st.sanitize({ days: manyDays }, ids).days);
  assert.deepStrictEqual([kept.length, kept[0], kept[kept.length - 1]], [400, "1100-01-01", "1499-01-01"], "only the latest 400 days are kept");
  assert.deepStrictEqual(st.sanitize({ items: { "I-02": { n: 1, lvl: 2 } } }, ids).items["I-02"].m, [], "old records gain an empty miss list");
  let a = st.withSay(st.emptyState(), "I-01", 3, "2026-12-02", 100, []);
  assert.strictEqual(a.days["2026-12-02"], 1);
  a = st.withSay(a, "I-01", 2, "2026-12-02", 200, [4, 1]);
  assert.deepStrictEqual([a.days["2026-12-02"], a.items["I-01"].n, a.items["I-01"].lvl], [1, 1, 2]);
  assert.deepStrictEqual(a.items["I-01"].m, [1, 4]);
  const b = st.withSay(st.emptyState(), "I-01", 3, "2026-12-01", 150, []);
  const merged = st.merge(a, b);
  assert.strictEqual(merged.items["I-01"].t, 200, "newest record wins");
  assert.deepStrictEqual(merged.items["I-01"].m, [1, 4], "and brings its misses");
  assert.deepStrictEqual(Object.keys(merged.days).sort(), ["2026-12-01", "2026-12-02"]);
  assert.ok(st.same(st.merge(a, b), st.merge(b, a)), "merge is symmetric");
  assert.ok(!st.same(a, st.withSay(a, "I-01", 2, "2026-12-02", 200, [1])), "a changed miss list is a change");
  const cold = st.withCold(st.emptyState(), "II-05", 1, 300);
  assert.deepStrictEqual([cold.items["II-05"].n, Object.keys(cold.days).length, cold.items["II-05"].m.length], [0, 0, 0]);
});

check("store: starting over and resetting one card", () => {
  const ids = DATA.items.map((i) => i.id);
  const at = (day, hour) => new Date(2026, 11, day, hour).getTime();
  let old = st.withSay(st.emptyState(), "I-01", 3, "2026-12-02", at(2, 10), []);
  old = st.withSay(old, "I-03", 2, "2026-12-02", at(2, 11), [1]);
  const resetAt = at(3, 12);
  const wiped = st.withReset(old, resetAt);
  assert.deepStrictEqual([wiped.r, Object.keys(wiped.items).length, Object.keys(wiped.days).length], [resetAt, 0, 0]);
  assert.ok(st.same(st.merge(old, wiped), wiped), "a device with old progress cannot bring it back");
  assert.ok(st.same(st.merge(wiped, old), wiped), "whichever side it merges from");
  assert.ok(!st.same(st.emptyState(), st.withReset(st.emptyState(), resetAt)), "starting over is a change even with nothing saved");

  const after = st.withSay(wiped, "I-02", 3, "2026-12-04", at(4, 10), []);
  assert.strictEqual(after.r, resetAt, "practice after starting over keeps the mark");
  assert.strictEqual(st.withCold(wiped, "I-05", 2, at(4, 11)).r, resetAt);

  /* A second device that never saw the reset, but was used after it. */
  const stale = st.withSay(old, "I-05", 3, "2026-12-04", at(4, 9), []);
  const both = st.merge(after, stale);
  assert.deepStrictEqual(Object.keys(both.items).sort(), ["I-02", "I-05"], "its ratings from after the reset survive, the older ones do not");
  assert.deepStrictEqual(both.days, { "2026-12-04": 1 }, "and so does the day it practised");
  assert.strictEqual(both.r, resetAt);
  assert.ok(st.same(both, st.merge(stale, after)), "from either side");
  assert.deepStrictEqual(Object.keys(st.merge(stale, wiped).items), ["I-05"]);

  /* Device clocks disagree: a reset must still be newer than everything it erases, and a rating newer than the reset. */
  const ahead = st.withSay(st.emptyState(), "I-07", 3, "2026-12-02", at(20, 0), []);
  assert.ok(st.withReset(ahead, at(3, 12)).r > at(20, 0), "the mark passes a record stamped by a fast clock");
  assert.strictEqual(st.withReset(wiped, at(3, 9)).r, resetAt + 1, "and passes an earlier mark");
  const slowClock = st.withSay(wiped, "I-09", 3, "2026-12-03", at(3, 11), []);
  assert.ok(slowClock.items["I-09"].t > resetAt, "a rating made after a reset is stamped after it");
  assert.strictEqual(Object.keys(st.merge(slowClock, wiped).items).length, 1);

  assert.strictEqual(st.sanitize({ r: "77", items: {}, days: {} }, ids).r, 77);
  assert.strictEqual(st.sanitize({}, ids).r, 0, "progress saved before this feature has mark 0");

  const one = st.withCardReset(old, "I-01", at(5, 9));
  assert.deepStrictEqual([one.items["I-01"].n, one.items["I-01"].lvl, one.items["I-01"].box, one.items["I-01"].t], [0, 0, 0, at(5, 9)]);
  assert.deepStrictEqual(one.items["I-01"].m, []);
  assert.strictEqual(one.items["I-03"].lvl, 2, "other cards are untouched");
  assert.strictEqual(st.merge(one, old).items["I-01"].t, at(5, 9), "the reset card is newer than its old record");
  assert.strictEqual(st.withCardReset(ahead, "I-07", at(3, 12)).items["I-07"].t, at(20, 0) + 1, "even when a fast clock stamped the old one");
  assert.strictEqual(s.statusOf(one.items["I-01"]), "new");
});

check("every card has a tech or security case of a readable size", () => {
  const ids = DATA.items.map((i) => i.id);
  assert.deepStrictEqual(Object.keys(DATA.cases).sort(), ids.slice().sort());
  ids.forEach((id) => {
    const entry = DATA.cases[id];
    assert.deepStrictEqual(Object.keys(entry), ["name", "text", "link"], id);
    assert.ok(entry.name.length >= 10 && entry.name.length <= 50, id + " name is " + entry.name.length);
    assert.ok(entry.text.length >= 150 && entry.text.length <= 330, id + " text is " + entry.text.length);
    assert.ok(entry.link.length >= 60 && entry.link.length <= 210, id + " link is " + entry.link.length);
    assert.ok(!/[\u2013\u2014]/.test(entry.name + entry.text + entry.link), id + " has a dash");
  });
});

check("every card is built from zero in three steps", () => {
  const ids = DATA.items.map((i) => i.id);
  assert.deepStrictEqual(Object.keys(DATA.chains).sort(), ids.slice().sort());
  ids.forEach((id) => {
    const chain = DATA.chains[id];
    assert.deepStrictEqual(Object.keys(chain), ["start", "steps"], id);
    assert.ok(chain.start.length >= 30 && chain.start.length <= 130, id + " start is " + chain.start.length);
    assert.strictEqual(chain.steps.length, 3, id + " steps");
    chain.steps.forEach((step, index) => {
      assert.ok(step.length >= 40 && step.length <= 190, id + " step " + (index + 1) + " is " + step.length);
      assert.ok(!/^(so|but|and|then|therefore)\b/i.test(step), id + " step " + (index + 1) + " opens with a linking word, and the page already prints so");
    });
    assert.ok(!/[–—]/.test(chain.start + chain.steps.join("")), id + " has a dash");
  });
});

/* ---------- the short answer: what to write and what to say ---------- */

const SAY_SENTENCES_MAX = 3;
const SAY_SENTENCE_WORDS_MAX = 22;
const NOTE_LENGTH = Object.freeze({ min: 8, max: 90 });
/* Read aloud at an easy pace, the whole short answer takes two to three minutes. */
const ANSWER_WORDS = Object.freeze({ min: 120, max: 300 });
const NOT_SAYABLE = /[=→↑↓÷×+()[\]\/]/;

function wordCount(text) {
  return text.trim().split(/\s+/).length;
}

function sentencesOf(text) {
  return text.split(/(?<=[.?!])\s+/).filter(Boolean);
}

check("every card has a short answer: one note to write and one line to say for each point", () => {
  const ids = DATA.items.map((i) => i.id);
  assert.deepStrictEqual(Object.keys(DATA.answers).sort(), ids.slice().sort());
  DATA.items.forEach((item) => {
    const answer = DATA.answers[item.id];
    assert.deepStrictEqual(Object.keys(answer), ["points", "example"], item.id);
    assert.strictEqual(answer.points.length, item.say.length, item.id + " needs one answer line for each point of its skeleton");
    const pairs = answer.points.concat([answer.example]);
    pairs.forEach((pair, index) => {
      const where = item.id + " line " + (index + 1);
      assert.ok(Array.isArray(pair) && pair.length === 2 && pair.every((text) => typeof text === "string"), where + " is not a pair of texts");
      const [note, say] = pair;
      assert.ok(note.length >= NOTE_LENGTH.min && note.length <= NOTE_LENGTH.max, where + " note is " + note.length + " characters");
      assert.ok(note === note.trim() && say === say.trim(), where + " has a space at an end");
      assert.ok(/[.?!]$/.test(say), where + " does not end as a sentence");
      const parts = sentencesOf(say);
      assert.ok(parts.length >= 1 && parts.length <= SAY_SENTENCES_MAX, where + " has " + parts.length + " sentences");
      parts.forEach((part) => assert.ok(wordCount(part) <= SAY_SENTENCE_WORDS_MAX, where + " has a sentence of " + wordCount(part) + " words: " + part));
      assert.ok(!NOT_SAYABLE.test(say), where + " has a sign that cannot be said aloud");
      assert.ok(!/[–—]/.test(note + say), where + " has a dash");
    });
    const total = pairs.reduce((sum, pair) => sum + wordCount(pair[1]), 0);
    assert.ok(total >= ANSWER_WORDS.min && total <= ANSWER_WORDS.max, item.id + " is " + total + " words to say");
  });
  /* A card written in two files would quietly keep only the later one. */
  const fs = require("fs");
  const written = [1, 2, 3, 4, 5].flatMap((n) => {
    const text = fs.readFileSync(path.join(base, "data/answers-" + n + ".js"), "utf8");
    return Array.from(text.matchAll(/^\s*"((?:I|II)-\d\d)":\s*\{/gm), (match) => match[1]);
  });
  assert.deepStrictEqual(written.slice().sort(), ids.slice().sort(), "each card's answer is written exactly once");
});

check("answer rows: each point of the skeleton with its note and its line, the example last", () => {
  const item = DATA.items.find((i) => i.id === "I-01");
  const answer = DATA.answers["I-01"];
  const rows = c.answerRows(item, answer);
  assert.strictEqual(rows.length, item.say.length + 1);
  assert.deepStrictEqual(rows[2], { label: item.say[2][0], write: answer.points[2][0], say: answer.points[2][1] });
  assert.deepStrictEqual(rows[rows.length - 1], { label: c.EXAMPLE_LABEL, write: answer.example[0], say: answer.example[1] });
  assert.ok(Object.isFrozen(rows) && Object.isFrozen(rows[0]), "rows cannot be edited in place");
  [undefined, null, "text", {}, { points: answer.points }, { points: "x", example: answer.example },
    { points: answer.points.slice(1), example: answer.example }, { points: answer.points, example: ["only a note"] },
    { points: answer.points.map(() => ["note", ""]), example: answer.example },
    { points: answer.points.map(() => ["note", 7]), example: answer.example }
  ].forEach((broken) => assert.deepStrictEqual(c.answerRows(item, broken), [], "an answer that does not fit the skeleton is not shown"));
  assert.deepStrictEqual(c.answerRows(undefined, answer), []);
  assert.deepStrictEqual(c.answerFor(DATA, item), rows, "the rows of a card are looked up by its id");
  assert.deepStrictEqual(c.answerFor({}, item), [], "data without answers gives no rows");
  assert.deepStrictEqual(c.answerFor(DATA, undefined), []);
  assert.deepStrictEqual(c.answerFor(DATA, { id: "constructor", say: [] }), [], "an id is never read from the map's prototype");
  DATA.items.forEach((each) => {
    assert.strictEqual(c.answerRows(each, DATA.answers[each.id]).length, each.say.length + 1, each.id);
  });
});

check("quick fire asks only about played cards and no card takes over a round", () => {
  const items = DATA.items;
  const R = s.RATING;
  assert.deepStrictEqual(c.firePool(items, {}, DATA.chains), []);
  assert.strictEqual(c.fireStart([], Math.random, 5).total, 0);
  assert.strictEqual(c.firePool(items, { "I-01": s.coldRate(undefined, R.SOLID, 1) }, DATA.chains).length, 0, "a cold guess unlocks nothing");
  const first = items.find((i) => i.id === "I-01");
  const one = { "I-01": Object.assign({}, s.rateItem(undefined, R.SHAKY, "2026-12-02", 1), { m: [2] }) };
  const pool = c.firePool(items, one, DATA.chains);
  assert.strictEqual(pool.length, first.ask.length + 1 + first.say.length);
  assert.strictEqual(pool.find((x) => x.kind === "point" && x.index === 2).weight, 4, "a missed point weighs more");
  assert.strictEqual(pool.find((x) => x.kind === "point" && x.index === 0).weight, 1);
  assert.strictEqual(c.firePool(items, one, undefined).filter((x) => x.kind === "zero").length, 0, "no chains, no from-zero questions");
  const solo = c.fireRound(pool, 6, () => 0.5);
  assert.strictEqual(solo.length, 6, "one played card still fills a round");
  assert.strictEqual(new Set(solo.map((x) => x.kind + x.index)).size, 6, "no question twice");
  assert.strictEqual(c.fireRound(pool, 1, () => 1).length, 1, "a roll at the very top is still inside the list");
  assert.strictEqual(c.fireRound(pool, 99, () => 0.2).length, pool.length, "a small pool gives a short round");
  assert.deepStrictEqual(c.fireRound(pool, 0, () => 0.5), []);
  assert.deepStrictEqual(c.fireRound([], 6, () => 0.5), []);
  assert.deepStrictEqual(c.firePool(items, { "X-99": s.rateItem(undefined, R.SOLID, "2026-12-02", 1) }, DATA.chains), [], "a record for no card asks nothing");
  const lean = [{ id: "a", kind: "ask", index: 0, weight: 1 }].concat(
    [0, 1, 2, 3, 4].map((index) => ({ id: "b", kind: "point", index, weight: 1 })),
    [0, 1, 2, 3, 4].map((index) => ({ id: "c", kind: "point", index, weight: 1 })));
  assert.strictEqual(c.fireRound(lean, 6, () => 0.4).length, 5, "two per card: a thin card can leave the round one short");
  const many = {};
  items.slice(0, 5).forEach((item, index) => { many[item.id] = s.rateItem(undefined, R.SOLID, "2026-12-02", index + 1); });
  let seed = 7;
  const random = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  for (let run = 0; run < 60; run += 1) {
    const round = c.fireRound(c.firePool(items, many, DATA.chains), 6, random);
    const perCard = {};
    round.forEach((x) => { perCard[x.id] = (perCard[x.id] || 0) + 1; });
    assert.strictEqual(round.length, 6);
    Object.keys(perCard).forEach((id) => assert.ok(perCard[id] <= 2, id + " was asked " + perCard[id] + " times"));
  }
});

check("a quick-fire round: turn, mark, one second try for a miss, score on first tries", () => {
  const records = { "I-01": s.rateItem(undefined, 3, "2026-12-02", 1), "I-02": s.rateItem(undefined, 3, "2026-12-02", 2) };
  /* Every round is frozen all the way down: a function that edited it in place would throw. */
  const frozen = (value) => {
    Object.values(value).forEach((part) => { if (part && typeof part === "object") frozen(part); });
    return Object.freeze(value);
  };
  const pool = c.firePool(DATA.items, records, DATA.chains);
  let clock = 1000;
  const turn = (r) => { clock += 1000; return frozen(c.fireFlip(r, clock)); };
  const mark = (r, isGot) => { clock += 1000; return frozen(c.fireMark(r, isGot, clock)); };
  let round = frozen(c.fireStart(pool, () => 0.3, 1000));
  assert.deepStrictEqual([round.total, round.at, round.isOpen, round.got, round.startedAt], [6, 0, false, 0, 1000]);
  assert.strictEqual(c.fireMark(round, true, 2000), round, "a card that was not turned cannot be marked");
  assert.strictEqual(c.fireFlip(round, 1100), round, "a tap right after the start is the tail of a double tap");
  const opened = turn(round);
  assert.strictEqual(opened.isOpen, true);
  assert.strictEqual(c.fireMark(opened, true, clock + 100), opened, "a double tap on the turn button does not score");
  assert.strictEqual(c.fireFlip(opened, clock + 5000), opened, "an open card stays open");
  round = mark(opened, false);
  assert.deepStrictEqual([round.queue.length, round.at, round.missed.length, round.isOpen], [7, 1, 1, false]);
  assert.strictEqual(round.queue[6].isRetry, true);
  assert.strictEqual(c.fireFlip(round, clock + 100), round, "a double tap on a mark does not turn the next card");
  for (let i = 0; i < 5; i += 1) round = mark(turn(round), true);
  assert.deepStrictEqual([round.got, c.fireIsDone(round), round.endedAt], [5, false, 0]);
  round = mark(turn(round), false);
  assert.deepStrictEqual([round.queue.length, round.got, round.missed.length, c.fireIsDone(round), round.endedAt], [7, 5, 1, true, clock],
    "a second try is not queued again and does not change the score");
  assert.strictEqual(c.fireMark(round, true, clock + 9999), round, "a finished round stays as it is");
  assert.strictEqual(c.fireFlip(round, clock + 9999), round, "and has no card left to turn");
  let other = mark(turn(frozen(c.fireStart(pool, () => 0.3, clock))), false);
  for (let i = 0; i < 6; i += 1) other = mark(turn(other), true);
  assert.deepStrictEqual([other.queue.length, other.got, other.missed.length, c.fireIsDone(other)], [7, 5, 1, true],
    "a second try that is right still does not raise the score");
  assert.deepStrictEqual([c.isDoubleTap(1000, 1100), c.isDoubleTap(1000, 1400), c.isDoubleTap(1000, 900)], [true, false, false],
    "only a press just after the change counts as a double tap");
  assert.strictEqual(c.fireIsDone(null), false);
  const item = DATA.items.find((i) => i.id === "I-01");
  const chain = DATA.chains["I-01"];
  assert.deepStrictEqual(c.fireText({ id: "I-01", kind: "ask", index: 1 }, item, chain).answer, [item.ask[1][1]]);
  assert.strictEqual(c.fireText({ id: "I-01", kind: "zero", index: 0 }, item, chain).question, chain.start);
  assert.deepStrictEqual(c.fireText({ id: "I-01", kind: "zero", index: 0 }, item, chain).answer, chain.steps);
  assert.strictEqual(c.fireText({ id: "I-01", kind: "point", index: 2 }, item, chain).question, item.say[2][0]);
  const bare = c.fireText({ id: "I-01", kind: "zero", index: 0 }, item, undefined);
  assert.deepStrictEqual([bare.question, bare.answer], [item.title, [item.root]], "without a chain it asks for the root idea");
});

check("the twist rotates and the start cue is cleaned", () => {
  assert.deepStrictEqual([1, 2, 3, 4, 5].map((n) => c.twistFor({ n })), ["plain", "zero", "case", "short", "plain"]);
  assert.deepStrictEqual([c.twistFor(undefined), c.twistFor({}), c.twistFor({ n: 0 })], ["plain", "plain", "plain"]);
  c.TWISTS.forEach((key) => assert.ok(c.TWIST_WORDS[key].name && c.TWIST_WORDS[key].text, "twist " + key + " has no words"));
  assert.strictEqual(c.cleanCue("  After   my morning\ncoffee.  "), "my morning coffee");
  assert.deepStrictEqual([c.cleanCue(null), c.cleanCue(undefined), c.cleanCue(" . "), c.cleanCue("after"), c.cleanCue("After: ")], ["", "", "", "", ""]);
  assert.strictEqual(c.cleanCue("afternoon tea"), "afternoon tea", "only the word after is dropped");
  assert.strictEqual(c.cleanCue("a\tb\u0000c"), "a b c");
  assert.strictEqual(c.cleanCue("tea‮"), "tea", "direction marks are dropped");
  assert.strictEqual(c.cleanCue("x".repeat(59) + ". yyy"), "x".repeat(59), "no full stop is left at the cut");
  assert.strictEqual(c.cleanCue("x".repeat(200)).length, c.CUE_MAX);
  assert.strictEqual(c.cleanCue("<b>tea</b>"), "<b>tea</b>", "kept as plain characters: the page only ever shows it as text");
});

check("the examiner prompt carries the whole marking scheme", () => {
  const lookup = {};
  DATA.items.forEach((item) => { lookup[item.id] = item; });
  DATA.items.forEach((item) => {
    const text = c.promptFor(DATA, lookup, [item.id]);
    assert.ok(text.includes(item.q) && text.includes(item.root), item.id + " question and root");
    item.say.forEach((pair) => assert.ok(text.includes(pair[0] + ": " + pair[1]), item.id + " point " + pair[0]));
    assert.ok(text.includes(DATA.chains[item.id].start) && text.includes(DATA.cases[item.id].name), item.id + " chain and case");
    assert.ok(!/undefined|\[object/.test(text), item.id + " has a hole");
    assert.ok(text.length < 6000, item.id + " prompt is " + text.length);
    assert.ok(text.indexOf("follow-up") > 0 && text.indexOf("follow-up") < text.indexOf("Then mark me"), item.id + " marks before the follow-ups");
  });
  const pair = c.promptFor(DATA, lookup, ["I-01", "II-03"]);
  assert.ok(pair.indexOf(lookup["I-01"].q) >= 0 && pair.indexOf(lookup["I-01"].q) < pair.indexOf(lookup["II-03"].q), "both cards, the first one first");
  assert.strictEqual(c.promptFor(DATA, lookup, ["nope"]), "");
  assert.strictEqual(c.promptFor(DATA, lookup, ["constructor"]), "", "a key every object inherits is not a card");
  assert.strictEqual(c.promptFor(DATA, lookup, []), "");
  assert.strictEqual(c.promptFor(DATA, lookup, ["I-01", "I-02", "I-03"]), "");
  assert.ok(c.promptFor({}, lookup, ["I-01"]).includes(lookup["I-01"].q), "it works without chains and cases");
});

check("ten tools on the method tab", () => {
  const best = DATA.method.best;
  assert.ok(best.title && best.intro.length >= 1);
  assert.strictEqual(best.rows.length, 10);
  best.rows.forEach((row) => {
    assert.ok(row.length === 3 && row[0].length >= 5 && row[1].length >= 40 && row[2].length >= 15, "tool " + row[0]);
    assert.ok(!/[–—]/.test(row.join("")), row[0] + " has a dash");
  });
});

/* ---------- the card views, built on a page made of plain objects ---------- */

function fakeDocument() {
  function element(tag) {
    return {
      tag: tag, attrs: {}, children: [], textContent: "",
      setAttribute(name, value) { this.attrs[name] = value; },
      appendChild(child) { this.children.push(child); return child; }
    };
  }
  return {
    createElement: element,
    createElementNS: (_namespace, tag) => element(tag),
    createTextNode: (text) => ({ tag: "#text", attrs: {}, children: [], textContent: text })
  };
}

function textOf(node) {
  return [node.textContent].concat(node.children.map(textOf)).filter(Boolean).join(" ");
}

function findAll(node, test) {
  return (test(node) ? [node] : []).concat(...node.children.map((child) => findAll(child, test)));
}

function hasClass(name) {
  return (node) => String(node.attrs["class"] || "").split(" ").includes(name);
}

globalThis.document = fakeDocument();
["js/ui.js", "js/visuals.js", "js/views-coach.js", "js/views-answer.js", "js/views-play.js", "js/views-deck.js"]
  .forEach((file) => require(path.join(base, file)));

function viewModel(play) {
  const lookup = {};
  const indexOf = {};
  const actOf = {};
  DATA.items.forEach((item, index) => { lookup[item.id] = item; indexOf[item.id] = index; });
  DATA.rooms.forEach((room) => room.items.forEach((id) => { actOf[id] = room.act; }));
  return {
    data: DATA, items: DATA.items, lookup: lookup, indexOf: indexOf, actOf: actOf, records: {}, days: {},
    today: "2026-12-10", now: 0, cue: "", isFreshScreen: false,
    ui: { play: play, confirm: "", filter: "all", copy: { key: "", state: "" } },
    hand: p.todayHand(DATA.items, {}, "2026-12-10"), counts: s.tally(DATA.items, {})
  };
}

function playOf(item, kind) {
  const screens = globalThis.ZV.playKit.screensFor(item, kind, DATA.visuals[item.id].length, true, true);
  return { id: item.id, kind: kind, back: "today", screens: screens, at: 0, zero: 3, zeroAt: 0, missed: {}, flipped: {}, startedAt: 0, speak: t.freshSpeak(), result: null };
}

function screenText(item, play, name) {
  const at = play.screens.indexOf(name);
  assert.ok(at >= 0, item.id + " has no " + name + " screen");
  return textOf(globalThis.ZV.playView(viewModel(Object.assign({}, play, { at: at }))));
}

check("the open card shows the whole short answer: every note and every line", () => {
  DATA.items.forEach((item) => {
    const sheet = globalThis.ZV.sheetView(viewModel(null), item.id);
    const blocks = findAll(sheet, hasClass("answer"));
    assert.strictEqual(blocks.length, 1, item.id + " shows the short answer once");
    const rows = findAll(blocks[0], (node) => node.tag === "li");
    assert.strictEqual(rows.length, item.say.length + 1, item.id + " rows");
    const text = textOf(blocks[0]);
    c.answerRows(item, DATA.answers[item.id]).forEach((row) => {
      assert.ok(text.includes(row.label) && text.includes(row.write) && text.includes(row.say), item.id + " " + row.label);
    });
  });
  const bare = Object.assign({}, viewModel(null), { data: Object.assign({}, DATA, { answers: undefined }) });
  assert.strictEqual(findAll(globalThis.ZV.sheetView(bare, "I-01"), hasClass("answer")).length, 0, "without answers the card opens as before");
});

check("playing a card: each point teaches its note and its line, and nothing can be read while speaking", () => {
  DATA.items.forEach((item) => {
    const answer = DATA.answers[item.id];
    const play = playOf(item, "new");
    answer.points.forEach((pair, index) => {
      const text = screenText(item, play, "point-" + index);
      assert.ok(text.includes(item.say[index][1]), item.id + " point " + (index + 1) + " keeps its explanation");
      assert.ok(text.includes(pair[0]) && text.includes(pair[1]), item.id + " point " + (index + 1) + " shows what to write and say");
    });
    const example = screenText(item, play, "example");
    assert.ok(example.includes(item.eg) && example.includes(answer.example[0]) && example.includes(answer.example[1]), item.id + " example");
    const draw = screenText(item, play, "draw");
    const check = screenText(item, play, "check");
    const say = screenText(item, play, "say");
    answer.points.concat([answer.example]).forEach((pair) => {
      assert.ok(draw.includes(pair[0]), item.id + " the model page lists every note");
      assert.ok(check.includes(pair[1]), item.id + " the check offers every line to read again");
      assert.ok(!say.includes(pair[0]) && !say.includes(pair[1]), item.id + " shows nothing of the answer while speaking");
    });
  });
  const item = DATA.items[0];
  /* The page keeps an opened block open by its id, and the focus on its title by the title's id. */
  [["draw", "draw-model"], ["check", "check-answer"]].forEach(([name, id]) => {
    const play = playOf(item, "new");
    const screen = globalThis.ZV.playView(viewModel(Object.assign({}, play, { at: play.screens.indexOf(name) })));
    const blocks = findAll(screen, (node) => node.tag === "details" && node.attrs.id !== undefined);
    assert.deepStrictEqual(blocks.map((node) => node.attrs.id), [id], name + " has one block to open");
    assert.strictEqual(blocks[0].attrs.open, undefined, id + " starts closed");
    assert.deepStrictEqual(findAll(blocks[0], (node) => node.tag === "summary").map((node) => node.attrs.id), [id + "-summary"]);
  });
  const back = playOf(item, "again");
  assert.deepStrictEqual(back.screens, ["brief", "say", "check", "done"], "a card that is back still goes straight to speaking");
  assert.ok(!screenText(item, back, "brief").includes(DATA.answers[item.id].points[0][1]), "and does not show the answer first");
  assert.ok(screenText(item, back, "check").includes(DATA.answers[item.id].points[0][1]));
  const bare = Object.assign({}, viewModel(Object.assign({}, playOf(item, "new"), { at: playOf(item, "new").screens.indexOf("point-0") })),
    { data: Object.assign({}, DATA, { answers: undefined }) });
  assert.strictEqual(findAll(globalThis.ZV.playView(bare), hasClass("kit")).length, 0, "without answers a point shows only its explanation");
});

check("a block the reader opened stays open when the same screen is drawn again", () => {
  const ui = globalThis.ZV.ui;
  const asked = [];
  const main = { querySelectorAll(selector) { asked.push(selector); return [{ id: "draw-model" }, { id: "check-answer" }]; } };
  assert.deepStrictEqual(ui.openBlocks(main), ["draw-model", "check-answer"]);
  assert.deepStrictEqual(asked, ["details[open][id]"], "only opened blocks that have an id are remembered");
  assert.deepStrictEqual(ui.openBlocks({ querySelectorAll: () => [] }), []);
  const block = { tagName: "DETAILS", open: false };
  const other = { tagName: "DIV", open: false };
  globalThis.document.getElementById = (id) => ({ "check-answer": block, view: other })[id] || null;
  try {
    ui.reopenBlocks(["check-answer", "view", "gone"]);
  } finally {
    delete globalThis.document.getElementById;
  }
  assert.strictEqual(block.open, true);
  assert.strictEqual(other.open, false, "an id that now belongs to something else is left alone");
});

check("the page loads every script and stylesheet, each after what it needs", () => {
  const fs = require("fs");
  const page = fs.readFileSync(path.join(base, "tools/page-fragment.html"), "utf8");
  const at = (file) => page.indexOf("\"" + file + "\"");
  ["data", "js", "css"].forEach((dir) => {
    fs.readdirSync(path.join(base, dir)).filter((file) => /\.(js|css)$/.test(file)).forEach((file) => {
      assert.ok(at(dir + "/" + file) >= 0, dir + "/" + file + " is not in the page");
    });
  });
  [
    ["js/coach.js", "js/schedule.js"], ["js/views-coach.js", "js/coach.js"], ["js/views-coach.js", "js/ui.js"],
    ["js/views-today.js", "js/views-coach.js"], ["js/views-play.js", "js/views-coach.js"], ["js/app.js", "js/views-more.js"],
    ["js/app.js", "data/answers-5.js"], ["js/views-answer.js", "js/ui.js"], ["js/views-play.js", "js/views-answer.js"],
    ["js/views-deck.js", "js/views-answer.js"], ["js/views-play.js", "js/coach.js"]
  ].forEach(([later, earlier]) => assert.ok(at(later) > at(earlier), later + " must load after " + earlier));
});

check("timers", () => {
  let prep = t.freshPrep(20);
  assert.strictEqual(t.formatClock(t.prepLeft(prep, 0)), "20:00");
  prep = t.prepAfter(prep, "start", 1000);
  assert.strictEqual(t.formatClock(t.prepLeft(prep, 61000)), "19:00");
  prep = t.prepAfter(prep, "pause", 61000);
  assert.deepStrictEqual([prep.endsAt, prep.leftMs], [0, 19 * 60000]);
  assert.strictEqual(t.prepLeft(t.prepAfter(prep, "start", 0), 99 * 60000), 0);
  assert.strictEqual(t.prepAfter(prep, "reset", 0).leftMs, 20 * 60000);
  let speak = t.speakAfter(t.freshSpeak(), "start", 1000);
  speak = t.speakAfter(speak, "pause", 91000);
  assert.strictEqual(t.formatClock(t.speakElapsed(speak, 999999)), "01:30");
  assert.strictEqual(t.isRunning(prep, speak), false);
});

/* The sync code and the calls to the online document, with a fake network and a fake browser store. */
async function remoteChecks() {
  const remotePath = path.join(base, "js/remote.js");
  const memory = new Map();
  Object.defineProperty(globalThis, "localStorage", {
    configurable: true, writable: true,
    value: {
      getItem: (key) => (memory.has(key) ? memory.get(key) : null),
      setItem: (key, value) => memory.set(key, String(value)),
      removeItem: (key) => memory.delete(key)
    }
  });
  const calls = [];
  let reply = { status: 404, body: null };
  globalThis.fetch = (url, options) => {
    calls.push({ url, options: options || {} });
    return Promise.resolve({ status: reply.status, ok: reply.status >= 200 && reply.status < 300, json: () => Promise.resolve(reply.body) });
  };
  function load(config) {
    globalThis.ZV_SYNC = config;
    delete require.cache[require.resolve(remotePath)];
    require(remotePath);
    return globalThis.ZV.remote;
  }

  const off = load({ projectId: "", apiKey: "" });
  assert.strictEqual(off.isConfigured(), false, "an empty config means this device only");
  off.writeCode("A".repeat(24));
  assert.strictEqual(await off.open(), null, "no document without a database");
  results.push("sync stays off until a database is set");

  const remote = load({ projectId: "demo-project", apiKey: "demo-key" });
  assert.strictEqual(remote.isConfigured(), true);
  memory.clear();
  ["", "short", "A".repeat(19), "A".repeat(41), "abc/def" + "A".repeat(20), "A".repeat(23) + "!", 12345, null]
    .forEach((bad) => assert.strictEqual(remote.isValidCode(bad), false, String(bad)));
  const codes = [1, 2, 3, 4, 5].map(() => remote.newCode());
  codes.forEach((code) => {
    assert.strictEqual(code.length, 24);
    assert.ok(remote.isValidCode(code), code);
    assert.ok(!/[O0Il1]/.test(code), "no look-alike characters in " + code);
  });
  assert.strictEqual(new Set(codes).size, 5, "codes do not repeat");
  assert.strictEqual(remote.readCode(), "");
  assert.strictEqual(await remote.open(), null, "no document without a code");
  memory.set("zv-sync-code", "../../other");
  assert.strictEqual(remote.readCode(), "", "a stored value of the wrong shape is ignored");
  assert.strictEqual(remote.writeCode(codes[0]), true);
  assert.strictEqual(remote.readCode(), codes[0]);
  remote.writeCode("");
  assert.strictEqual(remote.readCode(), "", "an empty code turns sync off");
  results.push("sync codes: shape, randomness, storing and clearing");

  remote.writeCode(codes[0]);
  const ref = await remote.open();
  const wanted = "https://firestore.googleapis.com/v1/projects/demo-project/databases/(default)/documents/decks/" + codes[0] + "?key=demo-key";
  const missing = await ref.get();
  assert.strictEqual(calls[0].url, wanted);
  assert.strictEqual(missing.exists, false, "a missing document is not an error");

  const state = { v: 1, r: 0, items: { "I-01": { lvl: 2 } }, days: { "2026-12-03": 1 } };
  reply = { status: 200, body: {} };
  await ref.set(state);
  const sent = calls[1];
  assert.deepStrictEqual([sent.url, sent.options.method], [wanted, "PATCH"]);
  const wire = JSON.parse(sent.options.body);
  assert.deepStrictEqual(Object.keys(wire.fields), ["json"], "one text field, which is all the database rules allow");
  assert.deepStrictEqual(JSON.parse(wire.fields.json.stringValue), state);

  reply = { status: 200, body: wire };
  const found = await ref.get();
  assert.strictEqual(found.exists, true);
  assert.deepStrictEqual(found.data(), state, "what was saved comes back the same");

  reply = { status: 200, body: { fields: { json: { stringValue: "{not json" } } } };
  assert.strictEqual((await ref.get()).exists, false, "a damaged document reads as empty");

  reply = { status: 503, body: null };
  await assert.rejects(ref.get(), (error) => error.code === "unavailable");
  reply = { status: 403, body: null };
  await assert.rejects(ref.set(state), (error) => error.code === "refused");
  reply = { status: 429, body: null };
  await assert.rejects(ref.set(state), (error) => error.code === "unavailable", "a full quota is temporary");
  const online = globalThis.fetch;
  globalThis.fetch = () => Promise.reject(new TypeError("offline"));
  await assert.rejects(ref.get(), (error) => error.code === "unavailable", "being offline is temporary");
  globalThis.fetch = online;
  reply = { status: 404, body: null };
  assert.strictEqual(await remote.has(codes[1]), false, "a code nobody saved under is unknown");
  reply = { status: 200, body: wire };
  assert.strictEqual(await remote.has(codes[1]), true);
  assert.strictEqual(await remote.has("too-short"), false);
  results.push("sync document: read, write, missing, damaged, refused");
}

remoteChecks().then(() => {
  process.stdout.write(results.map((name) => "ok  " + name).join("\n") + "\n" + results.length + " checks passed\n");
}).catch((error) => {
  process.stderr.write(String(error && error.stack || error) + "\n");
  process.exitCode = 1;
});

