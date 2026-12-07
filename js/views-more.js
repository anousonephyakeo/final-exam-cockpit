/* The mock exam (draw two cards, prepare, speak, check) and the method page. */
(function (root) {
  "use strict";
  var ZV = (root.ZV = root.ZV || {});
  var progress = ZV.progress;
  var timers = ZV.timers;
  var ui = ZV.ui;
  var h = ui.h;

  var PREP_CHOICES = Object.freeze([10, 15, 20, 30]);
  var LIST_LETTER = Object.freeze({ a: "A", b: "B" });

  /* ---------- mock exam ---------- */

  function paragraphs(lines) {
    return (lines || []).map(function (line) { return h("p", { text: line }); });
  }

  function mockControls(mock) {
    var options = PREP_CHOICES.map(function (minutes) {
      return h("option", { value: minutes, selected: minutes === mock.prepMin }, minutes + " minutes");
    });
    return h("div", { "class": "row" }, [
      ui.button(mock.a ? "Draw again" : "Draw two cards", "draw", { kind: "btn-go btn-big", icon: "shuffle", id: "mock-draw" }),
      h("label", { "class": "field", "for": "mock-weak" }, [
        h("input", { type: "checkbox", id: "mock-weak", checked: mock.favourWeak }), "Favour weak cards"
      ]),
      h("label", { "class": "field", "for": "mock-prep" }, ["Preparation ", h("select", { id: "mock-prep" }, options)])
    ]);
  }

  function pile() {
    return h("div", { "class": "pile", "aria-hidden": "true" }, Object.keys(LIST_LETTER).map(function (key) {
      return h("div", { "class": "back", text: LIST_LETTER[key] });
    }));
  }

  function drawnCard(model, id) {
    var item = model.lookup[id];
    var act = model.actOf[id];
    return h("article", { "class": "xcard drawn suit-" + act }, [
      ui.cardTop(item, act),
      h("div", { "class": "xcard-body" }, [
        h("h2", { "class": "xcard-title", text: item.title }),
        h("p", { "class": "next-q", text: item.q }),
        h("p", { "class": "row" }, [ui.pips(progress.levelOf(model.records[id]))]),
        h("div", { "class": "btn-row" }, ui.button("Check this card", "play", {
          icon: "check", id: "mock-check-" + id, data: { id: id, kind: "check", back: "mock" }
        }))
      ])
    ]);
  }

  function timerBox(title, clock, name, isRunning, note) {
    return h("div", { "class": "timer" }, [
      h("h3", { "class": "h-block", text: title }),
      h("p", { "class": "clock", "data-clock": "mock-" + name, text: clock }),
      h("p", { "class": "muted small", text: note }),
      h("div", { "class": "btn-row" }, [
        ui.button(isRunning ? "Pause" : "Start", "timer", { id: "timer-" + name + "-go", data: { name: name, op: isRunning ? "pause" : "start" } }),
        ui.button("Reset", "timer", { kind: "btn-quiet", id: "timer-" + name + "-reset", data: { name: name, op: "reset" } })
      ])
    ]);
  }

  /** No friend at hand: the drawn pair as a prompt for an AI chat. */
  function examinerFor(model, mock) {
    return h("section", { "class": "stack-tight" }, [
      h("h2", { "class": "h-block", text: "Nobody to listen? Use an AI examiner" }),
      ZV.coachViews.examinerBlock(model, [mock.a, mock.b],
        "Copy a prompt for this pair, paste it into Claude or another AI chat, and answer by voice. It examines the first card, then the second.")
    ]);
  }

  function mockView(model) {
    var mock = model.ui.mock;
    var table = mock.a ? [
      h("div", { "class": "pile" }, [drawnCard(model, mock.a), drawnCard(model, mock.b)]),
      h("div", { "class": "timers" }, [
        timerBox("Prepare", timers.formatClock(timers.prepLeft(mock.prep, model.now)), "prep", Boolean(mock.prep.endsAt),
          "Sketch the five fingers for both cards on paper."),
        timerBox("Speak", timers.formatClock(timers.speakElapsed(mock.speak, model.now)), "speak", Boolean(mock.speak.startedAt),
          "Aim for three to five minutes a card. Record yourself or use a friend.")
      ]),
      h("p", { "class": "lede", text: "When you have spoken, check each card. That is the part that makes the mock count." }),
      examinerFor(model, mock)
    ] : pile();
    return h("div", { "class": "mock" }, [
      h("header", { "class": "stack-tight" }, [
        h("h1", { "class": "h-view", text: "Mock exam" }),
        h("p", { "class": "lede", text: "At the exam you draw your cards. Here you draw one from each list, prepare, speak, then check." })
      ]),
      mockControls(mock),
      table
    ]);
  }

  /* ---------- method ---------- */

  function block(title, children) {
    return h("section", { "class": "stack-tight" }, [h("h2", { "class": "h-block", text: title }), children]);
  }

  function pairList(rows) {
    return h("dl", { "class": "pairs" }, rows.map(function (row) {
      return h("div", {}, [h("dt", { text: row[0] }), h("dd", { text: row[1] })]);
    }));
  }

  function more(title, children) {
    return h("details", { "class": "more" }, [h("summary", { text: title }), children]);
  }

  function rankingBlock(ranking) {
    var rows = ranking.rows.map(function (row, index) {
      return h("li", {}, h("details", {}, [
        h("summary", {}, [
          h("span", { "class": "rank-name" }, [h("b", { text: row[0] }), h("span", { text: "Your version: " + ranking.yours[index] })]),
          h("span", { "class": "rank-bar", style: "--p:" + (ranking.bars[index] / 100).toFixed(2), role: "img", "aria-label": "Strength of evidence" }, h("i", {}))
        ]),
        h("p", { text: row[1] })
      ]));
    });
    return block(ranking.title, [
      h("p", { "class": "lede", text: "The bar shows how strong the evidence is. Tap a row for the numbers." }),
      h("ol", { "class": "rank" }, rows),
      paragraphs(ranking.outro).map(function (p) { p.className = "lede"; return p; })
    ]);
  }

  /** Ten well-known tools, each with the place where it already lives in this deck. */
  function bestBlock(best) {
    var rows = best.rows.map(function (row) {
      return h("li", {}, h("details", {}, [
        h("summary", {}, [
          h("span", { "class": "best-name", text: row[0] }),
          h("span", { "class": "best-here" }, [h("b", { text: "Here: " }), row[2]])
        ]),
        h("p", { text: row[1] })
      ]));
    });
    return block(best.title, [
      paragraphs(best.intro).map(function (p) { p.className = "lede"; return p; }),
      h("ol", { "class": "best" }, rows)
    ]);
  }

  function loopBlock(loop) {
    return block(loop.title, h("ol", { "class": "loop-steps" }, loop.steps.map(function (step) {
      return h("li", {}, [h("b", { text: step[0] }), h("small", { text: step[1] }), h("span", { text: step[2] })]);
    })));
  }

  function sourcesBlock(sources) {
    var rows = sources.rows.map(function (row) {
      var isSafe = typeof row[1] === "string" && row[1].indexOf("https://") === 0;
      var link = isSafe ? h("a", { href: row[1], rel: "noopener noreferrer", target: "_blank" }, "source") : null;
      return h("li", {}, [row[0], link ? " " : null, link]);
    });
    return more(sources.title, [paragraphs(sources.intro), h("ul", { "class": "source-list" }, rows)]);
  }

  /** Who made each photo, and under which free licence it is used. */
  function creditsBlock(model) {
    var covers = model.data.covers || {};
    var rows = model.items.filter(function (item) { return covers[item.id]; }).map(function (item) {
      var art = covers[item.id];
      var isSafe = typeof art.source === "string" && art.source.indexOf("https://commons.wikimedia.org/") === 0;
      var link = isSafe ? h("a", { href: art.source, rel: "noopener noreferrer", target: "_blank" }, "source") : null;
      return h("li", {}, [ui.codeOf(item) + ": " + art.by + ", " + art.licence + ". ", link]);
    });
    if (rows.length === 0) return null;
    return more("Picture credits", [
      h("p", { text: "The photos come from Wikimedia Commons and are used under their free licences. Each was resized, nothing else." }),
      h("ul", { "class": "source-list" }, rows)
    ]);
  }

  function methodView(model) {
    var method = model.data.method;
    var formula = h("ol", { "class": "formula", "aria-label": "The method in five moves" },
      method.formula.map(function (step) { return h("li", { text: step }); }));
    return h("div", { "class": "method suit-1" }, [
      h("header", { "class": "stack-tight" }, [
        h("h1", { "class": "h-view", text: "The method" }),
        h("p", { "class": "lede", text: "Pull the answer out of your own memory, out loud, and do it again on later days." })
      ]),
      formula,
      rankingBlock(method.ranking),
      bestBlock(method.best),
      loopBlock(method.loop),
      block(method.fingers.title, [paragraphs(method.fingers.intro), pairList(method.fingers.rows)]),
      more(method.copy.title, [paragraphs(method.copy.intro), pairList(method.copy.rows)]),
      more(method.elite.title, [paragraphs(method.elite.intro), pairList(method.elite.rows), paragraphs(method.elite.outro)]),
      more(method.rules.title, [paragraphs(method.rules.intro), pairList(method.rules.rows)]),
      more(method.spacing.title, paragraphs(method.spacing.text)),
      more(method.exam.title, paragraphs(method.exam.text)),
      sourcesBlock(method.sources),
      creditsBlock(model)
    ]);
  }

  ZV.mockView = mockView;
  ZV.methodView = methodView;
})(typeof window !== "undefined" ? window : globalThis);
