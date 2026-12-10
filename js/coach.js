/* The coaching layer on top of the deck: quick-fire rounds, the twist for a card that is back,
   the examiner prompt for an AI chat, the start cue and the short answer. Pure functions, no page access. */
(function (root) {
  "use strict";
  var ZV = (root.ZV = root.ZV || {});
  var schedule = ZV.schedule;

  var ROUND_SIZE = 6;
  var MAX_PER_CARD = 2;
  /* A point that was missed in the last check is four times as likely to be asked. */
  var WEIGHT = Object.freeze({ missed: 4, ask: 2, zero: 2, point: 1 });
  var TWISTS = Object.freeze(["plain", "zero", "case", "short"]);
  var CUE_MAX = 60;
  var REPLY_WORDS = 120;
  /* When a button changes its job under the finger ("Turn the card" becomes "Got it"), a double tap
     must not press the new one: a press this soon after the change is ignored. */
  var SWAP_GUARD_MS = 400;
  var EXAMPLE_LABEL = "Example";
  var NO_ROWS = Object.freeze([]);

  /** A value the map itself holds. An id such as "constructor" finds nothing. */
  function own(map, key) {
    return map && Object.prototype.hasOwnProperty.call(map, key) ? map[key] : undefined;
  }

  /** True when a press comes so soon after a change that it is the second half of a double tap. */
  function isDoubleTap(changedAt, now) {
    var gap = now - changedAt;
    return gap >= 0 && gap < SWAP_GUARD_MS;
  }

  /* ---------- quick fire ---------- */

  /** Everything that can be asked: only from cards that were played at least once. */
  function firePool(items, records, chains) {
    var pool = [];
    items.forEach(function (item) {
      var record = records[item.id];
      if (!schedule.isLearned(record)) return;
      var missed = record.m || [];
      item.ask.forEach(function (_pair, index) {
        pool.push({ id: item.id, kind: "ask", index: index, weight: WEIGHT.ask });
      });
      if (chains && chains[item.id]) pool.push({ id: item.id, kind: "zero", index: 0, weight: WEIGHT.zero });
      item.say.forEach(function (_pair, index) {
        pool.push({ id: item.id, kind: "point", index: index, weight: missed.indexOf(index) >= 0 ? WEIGHT.missed : WEIGHT.point });
      });
    });
    return pool;
  }

  function countCards(pool) {
    var seen = {};
    pool.forEach(function (prompt) { seen[prompt.id] = true; });
    return Object.keys(seen).length;
  }

  /** The place in `list` that a roll between 0 and the total weight lands on. */
  function weightedIndex(list, roll) {
    var left = roll;
    for (var at = 0; at < list.length - 1; at += 1) {
      left -= list[at].weight;
      if (left < 0) return at;
    }
    return list.length - 1;
  }

  /** Draw one round: heavier prompts first in line, and no card takes over the round. */
  function fireRound(pool, size, random) {
    var cards = countCards(pool);
    if (cards === 0) return [];
    var cap = Math.max(MAX_PER_CARD, Math.ceil(size / cards));
    var left = pool.slice();
    var perCard = {};
    var picked = [];
    while (picked.length < size && left.length > 0) {
      var total = left.reduce(function (sum, prompt) { return sum + prompt.weight; }, 0);
      var at = weightedIndex(left, random() * total);
      var choice = left[at];
      left = left.filter(function (_prompt, index) { return index !== at; });
      if ((perCard[choice.id] || 0) >= cap) continue;
      perCard[choice.id] = (perCard[choice.id] || 0) + 1;
      picked.push(choice);
    }
    return picked;
  }

  function fireStart(pool, random, now) {
    var queue = fireRound(pool, ROUND_SIZE, random);
    return { queue: queue, total: queue.length, at: 0, isOpen: false, got: 0, missed: [], startedAt: now, changedAt: now, endedAt: 0 };
  }

  function fireFlip(round, now) {
    if (round.isOpen || fireIsDone(round) || isDoubleTap(round.changedAt, now)) return round;
    return Object.assign({}, round, { isOpen: true, changedAt: now });
  }

  /** Mark the open prompt. A miss comes back once at the end; only first tries count for the score. */
  function fireMark(round, isGot, now) {
    var prompt = round.queue[round.at];
    if (!prompt || !round.isOpen || isDoubleTap(round.changedAt, now)) return round;
    var isFirstTry = !prompt.isRetry;
    var comesBack = !isGot && isFirstTry;
    var queue = comesBack ? round.queue.concat([Object.assign({}, prompt, { isRetry: true })]) : round.queue;
    var at = round.at + 1;
    return Object.assign({}, round, {
      queue: queue, at: at, isOpen: false, changedAt: now,
      got: round.got + (isGot && isFirstTry ? 1 : 0),
      missed: comesBack ? round.missed.concat([prompt]) : round.missed,
      endedAt: at >= queue.length ? now : 0
    });
  }

  function fireIsDone(round) {
    return Boolean(round) && round.at >= round.queue.length;
  }

  /** The words for one prompt: what is asked, and the lines of the answer. */
  function fireText(prompt, item, chain) {
    if (prompt.kind === "ask") {
      var pair = item.ask[prompt.index];
      return { label: "The committee asks", question: pair[0], hint: "", answer: [pair[1]] };
    }
    if (prompt.kind === "zero") {
      /* The pool asks this only of cards that have a chain. Without one, the root idea is the answer. */
      return chain
        ? { label: "From zero", question: chain.start, hint: "Start from this fact. What follows, in three steps?", answer: chain.steps.slice() }
        : { label: "From zero", question: item.title, hint: "What is the root idea?", answer: [item.root] };
    }
    var point = item.say[prompt.index];
    return { label: "Explain this point", question: point[0], hint: "", answer: [point[1]] };
  }

  /* ---------- the twist for a card that is back ---------- */

  /** Each time a card returns it is said in a different way: plain words, from zero, with the case, in 90 seconds. */
  function twistFor(record) {
    var plays = record && record.n > 0 ? record.n : 1;
    return TWISTS[(plays - 1) % TWISTS.length];
  }

  var TWIST_WORDS = Object.freeze({
    plain: Object.freeze({ name: "Plain words", text: "Open with two sentences a 12-year-old would follow. Then give the exam answer." }),
    zero: Object.freeze({ name: "From zero", text: "Open with the starting fact and build the idea step by step. Then go through your points." }),
    "case": Object.freeze({ name: "The tech case", text: "Use the case from tech and security as your example this time." }),
    "short": Object.freeze({ name: "90 seconds", text: "Root idea first, then one sentence for each finger. Stop when the clock passes 01:30." })
  });

  /* ---------- the examiner prompt ---------- */

  function codeOf(item) {
    return item.code.replace(/\.$/, "");
  }

  /** One card as a marking scheme. */
  function schemeFor(item, chain, entry) {
    var lines = ["ITEM " + codeOf(item) + ": " + item.title, "QUESTION: " + item.q, "", "MARKING SCHEME", "Root idea: " + item.root];
    item.say.forEach(function (pair, index) { lines.push((index + 1) + ". " + pair[0] + ": " + pair[1]); });
    if (chain) lines.push("Reasoning from first principles: " + [chain.start].concat(chain.steps).join(" So: "));
    if (entry) lines.push("A technology example the student may use: " + entry.name + ". " + entry.text);
    return lines.join("\n");
  }

  var EXAM_STEPS = Object.freeze([
    "1. Ask me the question and wait for my answer. Give no hints.",
    "2. Ask two follow-up questions, one at a time. Each starts with \"Why\" or \"What if\". Aim them at what my answer left out or got wrong, without naming the point, and test whether I can reason from the first fact, not only recite.",
    "3. Ask one question that applies the idea to a technology or cybersecurity company.",
    "4. Then mark me: list the numbered points I covered and the ones I missed, one short line each.",
    "5. Finish with a grade on the five-point scale (5 excellent, 1 fail), the one thing to fix first, and one model sentence I should say next time."
  ]);

  function examinerText(schemes, opening, order) {
    return [
      opening,
      "",
      schemes.join("\n\n"),
      "",
      "HOW TO RUN THE EXAM" + order,
      EXAM_STEPS.join("\n"),
      "",
      "RULES: keep the marking scheme hidden until step 4 unless I say \"show me\". One question per message. " +
        "At most " + REPLY_WORDS + " words per message, except the marking in steps 4 and 5. Plain English. " +
        "Do not teach or correct me before step 4."
    ].join("\n");
  }

  /** A prompt that turns any AI chat into the examiner for one card. */
  function examinerPrompt(item, chain, entry) {
    return examinerText(
      [schemeFor(item, chain, entry)],
      "Act as an examiner in the oral final exam of a business bachelor's degree. Be strict but fair. " +
        "Examine me on the item below. I will answer out loud or in writing.",
      ""
    );
  }

  /** The same for a drawn pair, one item after the other, as in the real exam. */
  function pairPrompt(first, second) {
    return examinerText(
      [schemeFor(first.item, first.chain, first.entry), schemeFor(second.item, second.chain, second.entry)],
      "Act as the examining committee in the oral final exam of a business bachelor's degree. Be strict but fair. " +
        "I drew the two items below. Examine me on the first, then on the second. I will answer out loud or in writing.",
      " (steps 1 to 5 for the first item, then again for the second, then one overall grade)"
    );
  }

  /** The prompt for one card, or for a drawn pair when two ids are given. Empty if an id is unknown. */
  function promptFor(data, lookup, ids) {
    var chains = data.chains || {};
    var cases = data.cases || {};
    var sides = ids.map(function (id) { return { item: own(lookup, id), chain: own(chains, id), entry: own(cases, id) }; });
    if (sides.length === 0 || sides.length > 2 || sides.some(function (side) { return !side.item; })) return "";
    return sides.length === 1 ? examinerPrompt(sides[0].item, sides[0].chain, sides[0].entry) : pairPrompt(sides[0], sides[1]);
  }

  /* ---------- the start cue ---------- */

  /** "after my morning coffee." becomes "my morning coffee": one line, no control characters or direction marks. */
  function cleanCue(text) {
    return String(text === null || text === undefined ? "" : text)
      .replace(/[\u0000-\u001f\u007f]/g, " ")
      .replace(/[‪-‮⁦-⁩]/g, "")
      .replace(/\s+/g, " ")
      .trim()
      .replace(/^after\b[\s:,]*/i, "")
      .slice(0, CUE_MAX)
      .replace(/[\s.,;:!]+$/, "");
  }

  /* ---------- the short answer ---------- */

  function isAnswerPair(pair) {
    return Array.isArray(pair) && pair.length === 2 &&
      pair.every(function (text) { return typeof text === "string" && text.length > 0; });
  }

  /** A card's short answer as rows: each point of the skeleton with the note to write and the line to say,
      then the example. An answer that does not fit the card's skeleton gives no rows. */
  function answerRows(item, answer) {
    var points = answer && answer.points;
    if (!item || !Array.isArray(item.say) || !Array.isArray(points) || points.length !== item.say.length) return NO_ROWS;
    var pairs = points.concat([answer.example]);
    if (!pairs.every(isAnswerPair)) return NO_ROWS;
    return Object.freeze(pairs.map(function (pair, index) {
      var label = index < points.length ? item.say[index][0] : EXAMPLE_LABEL;
      return Object.freeze({ label: label, write: pair[0], say: pair[1] });
    }));
  }

  /** The rows for one card, looked up in the data. A card without an answer gives no rows. */
  function answerFor(data, item) {
    return item ? answerRows(item, own(data && data.answers, item.id)) : NO_ROWS;
  }

  ZV.coach = Object.freeze({
    ROUND_SIZE: ROUND_SIZE,
    CUE_MAX: CUE_MAX,
    TWISTS: TWISTS,
    TWIST_WORDS: TWIST_WORDS,
    EXAMPLE_LABEL: EXAMPLE_LABEL,
    isDoubleTap: isDoubleTap,
    firePool: firePool,
    fireRound: fireRound,
    fireStart: fireStart,
    fireFlip: fireFlip,
    fireMark: fireMark,
    fireIsDone: fireIsDone,
    fireText: fireText,
    twistFor: twistFor,
    examinerPrompt: examinerPrompt,
    pairPrompt: pairPrompt,
    promptFor: promptFor,
    cleanCue: cleanCue,
    answerRows: answerRows,
    answerFor: answerFor
  });
})(typeof window !== "undefined" ? window : globalThis);
