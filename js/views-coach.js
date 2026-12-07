/* The coaching pieces on screen: the ladder from zero, the twist for a card that is back,
   the quick-fire round, the examiner prompt and the start cue. */
(function (root) {
  "use strict";
  var ZV = (root.ZV = root.ZV || {});
  var coach = ZV.coach;
  var timers = ZV.timers;
  var ui = ZV.ui;
  var h = ui.h;

  /* ---------- from zero ---------- */

  function stepRow(text, number, isOpen, isFresh, id) {
    var body = isOpen
      ? [h("span", { "class": "chain-tag", text: "so" }), h("p", { text: text })]
      : [h("span", { "class": "sr", text: "Step " + number + " is still hidden." }), h("span", { "class": "chain-hole", "aria-hidden": "true" })];
    return h("li", {
      "class": "chain-step" + (isOpen ? "" : " is-hidden") + (isFresh ? " is-fresh" : ""), id: id || null
    }, [
      h("span", { "class": "chain-n", "aria-hidden": "true", text: isOpen ? String(number) : "?" }),
      h("div", { "class": "chain-body" }, body)
    ]);
  }

  /** One fact, then the steps that follow from it. `shown` steps are open, the rest wait as question marks. */
  function chainLadder(chain, shown, freshAt) {
    var start = h("li", { "class": "chain-step is-start" }, [
      h("span", { "class": "chain-n", "aria-hidden": "true", text: "0" }),
      h("div", { "class": "chain-body" }, [h("span", { "class": "chain-tag", text: "A fact nobody disputes" }), h("p", { text: chain.start })])
    ]);
    var steps = chain.steps.map(function (text, index) {
      return stepRow(text, index + 1, index < shown, index === freshAt, "chain-" + index);
    });
    return h("ol", { "class": "chain", role: "list", "aria-label": "From one fact to the root idea" }, [start].concat(steps));
  }

  /** The steps alone, all open: the answer to a from-zero question. */
  function chainAnswer(steps) {
    return h("ol", { "class": "chain", role: "list", id: "flip-answer", tabindex: "-1" }, steps.map(function (text, index) {
      return stepRow(text, index + 1, true, false, "");
    }));
  }

  /* ---------- the twist for a card that is back ---------- */

  function twistBlock(model, item, record) {
    var chain = (model.data.chains || {})[item.id];
    var entry = (model.data.cases || {})[item.id];
    var wanted = coach.twistFor(record);
    var key = (wanted === "zero" && !chain) || (wanted === "case" && !entry) ? "plain" : wanted;
    var words = coach.TWIST_WORDS[key];
    var extra = key === "zero" ? "The starting fact: " + chain.start : key === "case" ? "The case: " + entry.name : "";
    return h("section", { "class": "twist" }, [
      h("p", { "class": "label", text: "This round's twist" }),
      h("h2", { "class": "twist-name", text: words.name }),
      h("p", { text: words.text }),
      extra ? h("p", { "class": "twist-extra", text: extra }) : null
    ]);
  }

  /* ---------- quick fire ---------- */

  function fireBand(model) {
    var played = model.counts.learned;
    var text = played > 0
      ? coach.ROUND_SIZE + " questions from the " + ui.plural(played, "card") + " you have played. About three minutes, answers out loud."
      : "Unlocks after your first card. Then it fires " + coach.ROUND_SIZE + " questions at you from everything you have played.";
    return h("section", { "class": "fire-band", "aria-label": "Quick fire" }, [
      h("span", { "class": "fire-badge", "aria-hidden": "true" }, ui.icon("bolt")),
      h("div", { "class": "fire-band-text" }, [
        h("h2", { "class": "h-block", text: "Quick fire" }),
        h("p", { text: text })
      ]),
      played > 0 ? ui.button("Start a round", "fire-start", { id: "fire-open" }) : null
    ]);
  }

  function fireTop(round, isDone, now) {
    var segments = round.queue.map(function (_prompt, index) {
      return h("i", { "class": index < round.at ? "is-done" : index === round.at ? "is-now" : "" });
    });
    var place = isDone ? "Round finished" : "Question " + (round.at + 1) + " of " + round.queue.length;
    return h("header", { "class": "play-top" }, [
      h("div", { "class": "play-head" }, [
        h("button", { type: "button", "class": "play-close", id: "play-close", "data-action": "fire-close", "aria-label": "Close quick fire" }, ui.icon("close")),
        h("p", { "class": "play-name" }, [h("span", { "class": "play-code", text: "Quick fire" }), h("span", { "class": "play-title", text: place })]),
        isDone ? null : h("span", { "class": "play-clock", "data-clock": "fire", text: timers.formatClock(now - round.startedAt) })
      ]),
      h("div", { "class": "steps", role: "img", "aria-label": place }, segments)
    ]);
  }

  function fireAnswer(words) {
    if (words.answer.length > 1) return chainAnswer(words.answer);
    return h("p", { "class": "flip-a", id: "flip-answer", tabindex: "-1", text: words.answer[0] });
  }

  function fireQuestion(model, round) {
    var prompt = round.queue[round.at];
    var item = model.lookup[prompt.id];
    var act = model.actOf[prompt.id];
    var words = coach.fireText(prompt, item, (model.data.chains || {})[prompt.id]);
    var actions = round.isOpen
      ? [
        ui.button("Missed it", "fire-mark", { id: "play-back", data: { got: "0" } }),
        ui.button("Got it", "fire-mark", { kind: "btn-go btn-big", icon: "check", id: "play-primary", data: { got: "1" } })
      ]
      : [ui.button("Turn the card", "fire-flip", { kind: "btn-go btn-big", id: "play-primary" })];
    return h("div", { "class": "play fire suit-" + act }, [
      fireTop(round, false, model.now),
      h("div", { "class": "screen" + (model.isFreshScreen ? " is-fresh" : ""), id: "screen" }, [
        h("p", { "class": "fire-card" }, [ui.suitMark(act), h("b", { text: ui.codeOf(item) }), h("span", { text: item.title })]),
        h("div", { "class": "flip" + (round.isOpen ? " is-open" : "") }, [
          h("p", { "class": "label", text: words.label + (prompt.isRetry ? ", second try" : "") }),
          h("h1", { "class": "flip-q", text: words.question }),
          words.hint ? h("p", { "class": "tip", text: words.hint }) : null,
          round.isOpen ? fireAnswer(words) : h("p", { "class": "tip", text: "Answer out loud first. Then turn the card." })
        ])
      ]),
      h("footer", { "class": "play-actions" }, actions)
    ]);
  }

  function missedRow(model, prompt) {
    var item = model.lookup[prompt.id];
    var words = coach.fireText(prompt, item, (model.data.chains || {})[prompt.id]);
    return h("li", {}, h("button", {
      type: "button", "class": "chip suit-" + model.actOf[prompt.id], "data-action": "open-card", "data-id": prompt.id
    }, [h("b", { text: ui.codeOf(item) }), " " + words.question]));
  }

  function fireResult(model, round) {
    var isClean = round.got === round.total;
    var dots = round.queue.slice(0, round.total).map(function (_prompt, index) {
      return h("i", { "class": "pip" + (index < round.got ? " is-on" : "") });
    });
    var next = model.hand.due.concat(model.hand.fresh)[0];
    var again = ui.button("Another round", "fire-again", { kind: next ? "" : "btn-go btn-big", icon: "bolt", id: next ? "fire-again" : "play-primary" });
    var onward = next ? ui.button("Play " + ui.codeOf(next), "play", {
      kind: "btn-go btn-big", iconAfter: "next", id: "play-primary", data: { id: next.id, back: "today" }
    }) : null;
    return h("div", { "class": "play fire" }, [
      fireTop(round, true, model.now),
      h("div", { "class": "screen is-fresh", id: "screen" }, h("div", { "class": "done" }, [
        h("span", { "class": "pips", role: "img", "aria-label": round.got + " of " + round.total + " right the first time" }, dots),
        h("h1", { "class": "done-title", text: isClean ? "Clean round" : round.got + " of " + round.total + " first time" }),
        h("p", { "class": "lede", text: ui.plural(round.total, "question") + " in " + timers.formatClock(round.endedAt - round.startedAt) + "." }),
        round.missed.length ? h("section", { "class": "stack-tight fire-missed" }, [
          h("h2", { "class": "h-block", text: "Open these cards again" }),
          h("ul", { "class": "chips" }, round.missed.map(function (prompt) { return missedRow(model, prompt); }))
        ]) : h("p", { "class": "tip", text: "Nothing missed. You are warm: this is the best moment to play a card." })
      ])),
      h("footer", { "class": "play-actions" }, [
        h("a", { "class": "btn btn-quiet", href: "#today", id: "fire-home" }, h("span", { text: "Stop here" })),
        again,
        onward
      ])
    ]);
  }

  function fireEmpty(model) {
    var canRetry = model.counts.learned > 0;
    return h("div", { "class": "stack" }, [
      h("h1", { "class": "h-view", text: "Quick fire" }),
      h("p", { "class": "lede", text: canRetry
        ? "The round did not start. Try once more."
        : "Quick fire asks about cards you have played. Play your first card and it unlocks." }),
      h("div", { "class": "btn-row" }, [
        canRetry ? ui.button("Start a round", "fire-again", { kind: "btn-go", icon: "bolt", id: "fire-again" }) : null,
        h("a", { "class": "btn", href: "#today" }, h("span", { text: "Back to today" }))
      ])
    ]);
  }

  function fireView(model) {
    var round = model.ui.fire;
    if (!round || round.total === 0) return fireEmpty(model);
    return coach.fireIsDone(round) ? fireResult(model, round) : fireQuestion(model, round);
  }

  /* ---------- the examiner prompt ---------- */

  /** A button that copies a prompt for an AI chat: for one card, or for a drawn pair of two. */
  function examinerBlock(model, ids, intro) {
    var key = ids.join("+");
    var state = model.ui.copy.key === key ? model.ui.copy.state : "";
    return h("div", { "class": "examiner" }, [
      h("p", { text: intro }),
      h("div", { "class": "btn-row" }, ui.button(state === "done" ? "Copy it again" : "Copy the examiner prompt", "copy-examiner", {
        icon: "mic", id: "examiner-copy", data: { ids: key }
      })),
      state === "done" ? h("p", { "class": "examiner-ok", text: "Copied. Paste it into Claude or another AI chat and answer out loud." }) : null,
      state === "manual" ? h("div", { "class": "stack-tight" }, [
        h("p", { "class": "small", text: "This browser did not allow the copy. Select the text below and copy it by hand." }),
        h("textarea", { id: "examiner-text", "class": "examiner-text", readonly: true, rows: "8", "aria-label": "The examiner prompt" },
          coach.promptFor(model.data, model.lookup, ids))
      ]) : null,
      h("p", { "class": "muted small", text: "The AI marks you against this deck's skeleton. If it says something surprising, check it in your lecture notes." })
    ]);
  }

  /* ---------- the start cue ---------- */

  function cueBlock(model) {
    if (model.cue && !model.ui.cueEdit) {
      return h("section", { "class": "cue", "aria-label": "Start cue" }, [
        h("p", { "class": "cue-line" }, ["After ", h("b", { text: model.cue }), ", I play one card."]),
        ui.button("Change", "cue-edit", { kind: "btn-quiet", id: "cue-edit" })
      ]);
    }
    return h("section", { "class": "cue", "aria-label": "Start cue" }, [
      h("label", { "class": "cue-label", "for": "cue-input", text: "Your start cue: after what do you play one card, every day?" }),
      h("div", { "class": "cue-row" }, [
        h("span", { "class": "cue-after", "aria-hidden": "true", text: "After" }),
        h("input", {
          type: "text", id: "cue-input", autocomplete: "off", maxlength: coach.CUE_MAX,
          placeholder: "my morning coffee", value: model.ui.cueTyped
        }),
        ui.button("Save", "cue-save", { id: "cue-save" })
      ]),
      model.cue ? h("p", { "class": "muted small", text: "Save it empty to remove the cue." }) : null
    ]);
  }

  ZV.coachViews = Object.freeze({
    chainLadder: chainLadder,
    twistBlock: twistBlock,
    fireBand: fireBand,
    fireView: fireView,
    examinerBlock: examinerBlock,
    cueBlock: cueBlock
  });
})(typeof window !== "undefined" ? window : globalThis);
