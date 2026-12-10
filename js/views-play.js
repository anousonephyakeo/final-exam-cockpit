/* Playing one card: one screen at a time, from the first guess to the check.
   A new card runs guess, build, say, check. A card that is back runs say and check. */
(function (root) {
  "use strict";
  var ZV = (root.ZV = root.ZV || {});
  var schedule = ZV.schedule;
  var progress = ZV.progress;
  var timers = ZV.timers;
  var ui = ZV.ui;
  var h = ui.h;

  var SPEAK_TARGET_MS = 5 * 60000;
  var FINGERS = Object.freeze([["1", "What"], ["2", "Kinds"], ["3", "How, why"], ["4", "Example"], ["5", "So what"]]);
  var RATINGS = Object.freeze([
    { value: schedule.RATING.BLANK, label: "Blank", hint: "back tomorrow" },
    { value: schedule.RATING.SHAKY, label: "Shaky", hint: "back in 2 days" },
    { value: schedule.RATING.SOLID, label: "Solid", hint: "level up" }
  ]);
  var STEPS = Object.freeze({
    guess: { text: "Step 1: guess", icon: "bulb" },
    build: { text: "Step 2: build", icon: "eye" },
    say: { text: "Step 3: say", icon: "mic" },
    check: { text: "Step 4: check", icon: "check" },
    again: { text: "This card is back", icon: "loop" }
  });
  var NEXT_LABEL = Object.freeze({
    guess: "I said my guess", zero: "Next", root: "Next", picture: "Next", point: "Next", "case": "Next", example: "Next",
    draw: "I drew it. Start speaking", brief: "Start speaking", say: "Done. Check me"
  });

  /** The screens of one play, in order. */
  function screensFor(item, kind, pictureCount, hasCase, hasChain) {
    if (kind === "check") return ["check", "done"];
    if (kind === "again") return ["brief", "say", "check", "done"];
    /* Understanding first: the idea is built from one fact before it is stated. */
    var screens = hasChain ? ["guess", "zero", "root"] : ["guess", "root"];
    /* The story from the player's own field comes first: something concrete to hang the theory on. */
    if (hasCase) screens.push("case");
    for (var picture = 1; picture < pictureCount; picture += 1) screens.push("picture-" + picture);
    item.say.forEach(function (_pair, index) { screens.push("point-" + index); });
    screens.push("example");
    item.ask.forEach(function (_pair, index) { screens.push("ask-" + index); });
    return screens.concat(["draw", "say", "check", "done"]);
  }

  function parse(name) {
    var parts = name.split("-");
    return { type: parts[0], index: Number(parts[1] || 0) };
  }

  function missedList(play) {
    return Object.keys(play.missed).filter(function (key) { return play.missed[key]; }).map(Number);
  }

  function stepName(key) {
    return h("p", { "class": "step-name" }, [ui.icon(STEPS[key].icon), h("span", { text: STEPS[key].text })]);
  }

  function tip(text) {
    return h("p", { "class": "tip", text: text });
  }

  function questionCard(ctx, headingTag) {
    return h("article", { "class": "xcard" }, [
      ui.cardTop(ctx.item, ctx.act),
      ui.cover(ctx.item, ctx.model.data.covers, { kind: "is-banner", eager: true }),
      h("div", { "class": "xcard-body" }, h(headingTag, { "class": "q-text", text: ctx.item.q }))
    ]);
  }

  /** One row of the short answer under a point: the note for the paper and the line to say. */
  function examKit(ctx, index) {
    var row = ctx.answer[index];
    if (!row) return null;
    return h("div", { "class": "stack-tight" }, [h("p", { "class": "label", text: "At the exam" }), ZV.answerViews.pair(row)]);
  }

  /** A block the player opens on purpose, after trying alone. The ids keep it open, and keep the focus on its
      title, when the screen is drawn again. */
  function peek(id, title, body, note) {
    return h("details", { "class": "more", id: id }, [h("summary", { id: id + "-summary", text: title }), body, h("p", { text: note })]);
  }

  /** Optional videos for people who would rather watch before they read. */
  function watchBlock(ctx) {
    var list = ui.watchList((ctx.model.data.learn || {})[ctx.item.id]);
    if (!list) return null;
    return h("details", { "class": "more" }, [
      h("summary", { text: "Rather watch first?" }),
      list,
      h("p", { text: "The videos open YouTube in a new tab. Watch one, then come back and say it." })
    ]);
  }

  function guessScreen(ctx) {
    return [
      stepName("guess"),
      questionCard(ctx, "h1"),
      tip("Say out loud what you already know. One minute is enough. A wrong guess still helps the answer stick.")
    ];
  }

  /** The idea built from zero. Each tap opens the next step, after the player has said what must follow. */
  function zeroScreen(ctx) {
    var chain = ctx.model.data.chains[ctx.item.id];
    var shown = Math.min(ctx.play.zero, chain.steps.length);
    var isComplete = shown >= chain.steps.length;
    return [
      stepName("build"),
      h("h1", { "class": "screen-title", text: "Build it from zero" }),
      ZV.coachViews.chainLadder(chain, shown, shown - 1),
      tip(isComplete
        ? "Three steps from one fact. If you blank at the exam, start from that fact and walk the same road."
        : "Say out loud what must follow. Then open the next step.")
    ];
  }

  function rootScreen(ctx) {
    return [
      stepName("build"),
      h("h1", { "class": "screen-title", text: ctx.item.title }),
      ui.cover(ctx.item, ctx.model.data.covers, { kind: "is-hook", hook: true }),
      h("div", { "class": "root-card" }, [
        h("p", { "class": "label", text: "The root idea" }),
        h("p", { "class": "root-text", text: ctx.item.root })
      ]),
      ctx.pictures[0] ? ZV.visuals.render(ctx.pictures[0]) : null,
      watchBlock(ctx)
    ];
  }

  function pictureScreen(ctx, index) {
    return [
      stepName("build"),
      h("h1", { "class": "screen-title", text: "Picture " + (index + 1) + " of " + ctx.pictures.length }),
      ZV.visuals.render(ctx.pictures[index])
    ];
  }

  function pointScreen(ctx, index) {
    var point = ctx.item.say[index];
    var trail = ctx.item.say.slice(0, index + 1).map(function (pair, position) {
      return h("span", { "class": position === index ? "is-now" : "", text: pair[0] });
    });
    return [
      stepName("build"),
      h("p", { "class": "point-n", text: "Point " + (index + 1) + " of " + ctx.item.say.length }),
      h("h1", { "class": "point-label", text: point[0] }),
      h("p", { "class": "point-text", text: point[1] }),
      examKit(ctx, index),
      h("div", { "class": "trail", "aria-label": "Your skeleton so far" }, trail)
    ];
  }

  /** The same idea as a story from the player's own field. */
  function caseScreen(ctx) {
    var entry = ctx.model.data.cases[ctx.item.id];
    return [
      stepName("build"),
      h("p", { "class": "label", text: "In tech and security" }),
      h("h1", { "class": "screen-title", text: entry.name }),
      h("p", { "class": "point-text", text: entry.text }),
      ui.caseLink(entry)
    ];
  }

  function exampleScreen(ctx) {
    return [
      stepName("build"),
      h("h1", { "class": "screen-title", text: "The textbook example" }),
      h("p", { "class": "point-text", text: ctx.item.eg }),
      examKit(ctx, ctx.item.say.length),
      tip("At the exam, give this one first, then add the tech case. Two examples from two worlds show you understand the idea.")
    ];
  }

  function askScreen(ctx, index) {
    var pair = ctx.item.ask[index];
    var isOpen = Boolean(ctx.play.flipped[index]);
    return [
      stepName("build"),
      h("p", { "class": "label", text: "The committee may ask" }),
      h("div", { "class": "flip" + (isOpen ? " is-open" : "") }, [
        h("h1", { "class": "flip-q", text: pair[0] }),
        isOpen
          ? h("p", { "class": "flip-a", id: "flip-answer", tabindex: "-1", text: pair[1] })
          : tip("Answer out loud first. Then turn the card.")
      ])
    ];
  }

  function drawScreen(ctx) {
    var mustDraw = ctx.pictures.some(function (spec) { return spec.draw; });
    return [
      stepName("build"),
      h("h1", { "class": "screen-title", text: "Draw your skeleton" }),
      tip("One page, by hand, from memory: these keywords" + (mustDraw ? " and the picture." : ".")),
      h("ul", { "class": "keys" }, ctx.item.say.map(function (pair) { return h("li", { text: pair[0] }); })),
      mustDraw ? tip("This card has a picture the committee may ask you to draw. Draw it now without looking.") : null,
      ctx.answer.length ? peek("draw-model", "Compare with a model page", ZV.answerViews.page(ctx.answer),
        "Your page does not need the same words. It needs the same ideas, in an order you can speak from.") : null
    ];
  }

  function briefScreen(ctx) {
    var missed = (ctx.record && ctx.record.m) || [];
    var labels = missed.filter(function (index) { return ctx.item.say[index]; })
      .map(function (index) { return h("li", { text: ctx.item.say[index][0] }); });
    return [
      stepName("again"),
      questionCard(ctx, "h1"),
      ZV.coachViews.twistBlock(ctx.model, ctx.item, ctx.record),
      labels.length ? h("section", { "class": "stack-tight" }, [
        h("p", { "class": "label", text: "Last time you missed" }),
        h("ul", { "class": "keys" }, labels),
        tip("Keep these in mind. Then say the whole answer.")
      ]) : tip("Say the whole answer from memory, then check it. No peeking first.")
    ];
  }

  function sayScreen(ctx) {
    var elapsed = timers.speakElapsed(ctx.play.speak, ctx.now);
    var clock = h("span", { "class": "ring-num", "data-clock": "speak", text: timers.formatClock(elapsed) });
    return [
      stepName("say"),
      h("div", { "class": "say-stage" }, [
        h("h1", { "class": "screen-title", text: "Say it out loud" }),
        h("p", { "class": "q-text", text: ctx.item.q }),
        ui.ring(elapsed / SPEAK_TARGET_MS, clock, "is-big"),
        h("ol", { "class": "fingers", "aria-label": "The five-finger answer" }, FINGERS.map(function (finger) {
          return h("li", {}, [h("b", { text: finger[0] }), h("span", { text: finger[1] })]);
        })),
        tip("10 to 15 sentences, two or three for each finger. Nothing to read now.")
      ])
    ];
  }

  function missRow(pair, index, isMissed) {
    return h("li", {}, h("button", {
      type: "button", "class": "miss", id: "miss-" + index, "data-action": "toggle-miss", "data-i": index,
      "aria-pressed": isMissed ? "true" : "false"
    }, [
      h("span", { "class": "tick" }, ui.icon(isMissed ? "close" : "check")),
      h("span", { "class": "miss-t" }, [h("b", { text: pair[0] }), h("span", { text: pair[1] })])
    ]));
  }

  function ratingButtons(suggested) {
    return h("div", { "class": "rate3" }, RATINGS.map(function (rating) {
      var isSuggested = rating.value === suggested;
      return h("button", {
        type: "button", "class": "rate" + (isSuggested ? " is-suggested" : ""), id: "rate-" + rating.value,
        "data-action": "rate", "data-rating": rating.value
      }, [h("span", { text: rating.label }), h("small", { text: isSuggested ? "suggested" : rating.hint })]);
    }));
  }

  function checkScreen(ctx) {
    var missed = missedList(ctx.play);
    var rows = ctx.item.say.map(function (pair, index) { return missRow(pair, index, Boolean(ctx.play.missed[index])); });
    var canSayAgain = ctx.play.screens.indexOf("say") >= 0;
    var again = missed.length && canSayAgain ? h("div", { "class": "stack-tight" }, [
      tip("Before you rate: close your eyes and say the whole answer once more. The second run is where it sticks."),
      h("div", { "class": "btn-row" }, ui.button("Say it again", "resay", { icon: "mic", id: "play-resay" }))
    ]) : null;
    return [
      stepName("check"),
      h("h1", { "class": "screen-title", text: "Tap every point you missed" }),
      h("ul", { "class": "miss-list" }, rows),
      ctx.answer.length ? peek("check-answer", "Read the short answer", ZV.answerViews.script(ctx.answer),
        "These are the sentences to say, in order. Read them once, then close this and say them.") : null,
      again,
      h("section", { "class": "stack-tight" }, [
        h("h2", { "class": "h-block", text: missed.length ? ui.plural(missed.length, "point") + " missed. How did it go?" : "Nothing missed. How did it go?" }),
        ratingButtons(progress.suggestRating(missed.length, ctx.item.say.length))
      ])
    ];
  }

  /** The daily goal after this card, so every finished card visibly moves the day forward. */
  function todayGoal(model) {
    var done = model.days[model.today] || 0;
    var left = model.hand.fresh.length + model.hand.due.length;
    return h("div", { "class": "goal" }, [
      ui.ring(done + left ? done / (done + left) : 1, h("span", { "class": "ring-num", text: done + "/" + (done + left) })),
      h("div", { "class": "goal-text" }, [
        h("p", { "class": "goal-title", text: left ? "Today's goal" : "Goal reached" }),
        h("p", { "class": "muted small", text: left ? ui.plural(left, "card") + " left today" : "That was every card for today." })
      ])
    ]);
  }

  /** After a blank, one short video is the gentlest way back into the topic. */
  function helpVideo(ctx) {
    var videos = (ctx.model.data.learn || {})[ctx.item.id] || [];
    var list = ui.watchList(videos.slice(0, 1));
    return list ? h("div", { "class": "stack-tight done-help" }, [tip("A short video can help before you try again:"), list]) : null;
  }

  function doneScreen(ctx) {
    var result = ctx.play.result || { before: 0, after: 0, rating: schedule.RATING.SOLID, due: "" };
    var isUp = result.after > result.before;
    var title = result.isFirstLook ? "Noted"
      : result.after >= progress.MAX_LEVEL ? "Ready for the exam"
        : isUp ? "Level " + result.after
          : result.rating === schedule.RATING.BLANK ? "Logged. Back tomorrow" : "Logged";
    var comeback = result.isFirstLook
      ? "That was a first look. The card is still new: play it from Today or the deck to earn its first level."
      : result.due
        ? "This card comes back on " + ui.formatDay(result.due) + "."
        : "This card returns in the final lap, 3 to 5 January.";
    return [h("div", { "class": "done" }, [
      ui.pips(result.after, isUp ? result.after - 1 : -1),
      h("h1", { "class": "done-title", text: title }),
      h("p", { "class": "lede", text: comeback }),
      result.rating === schedule.RATING.BLANK && !result.isFirstLook
        ? tip("A blank is normal at this stage. Rebuilding it tomorrow is how it becomes solid.") : null,
      result.rating === schedule.RATING.BLANK ? helpVideo(ctx) : null,
      todayGoal(ctx.model)
    ])];
  }

  var SCREENS = Object.freeze({
    guess: guessScreen, zero: zeroScreen, root: rootScreen, picture: pictureScreen, point: pointScreen, "case": caseScreen, example: exampleScreen,
    ask: askScreen, draw: drawScreen, brief: briefScreen, say: sayScreen, check: checkScreen, done: doneScreen
  });

  function topBar(ctx) {
    var play = ctx.play;
    var shown = play.screens.length - 1;
    var segments = play.screens.slice(0, shown).map(function (_name, index) {
      return h("i", { "class": index < play.at ? "is-done" : index === play.at ? "is-now" : "" });
    });
    return h("header", { "class": "play-top" }, [
      h("div", { "class": "play-head" }, [
        h("button", {
          type: "button", "class": "play-close", id: "play-close", "data-action": "play-close", "aria-label": "Close this card"
        }, ui.icon("close")),
        h("p", { "class": "play-name" }, [
          h("span", { "class": "play-code", text: ui.codeOf(ctx.item) }),
          h("span", { "class": "play-title", text: ctx.item.title })
        ]),
        h("span", { "class": "play-clock", "data-clock": "elapsed", text: timers.formatClock(ctx.now - play.startedAt) })
      ]),
      h("div", { "class": "steps", role: "img", "aria-label": "Screen " + Math.min(play.at + 1, shown) + " of " + shown }, segments)
    ]);
  }

  function nextInHand(model, currentId) {
    var cards = model.hand.due.concat(model.hand.fresh).filter(function (item) { return item.id !== currentId; });
    return cards[0] || null;
  }

  function doneActions(ctx) {
    if (ctx.play.back === "mock") {
      return [h("a", { "class": "btn btn-go btn-big", id: "play-primary", href: "#mock" }, h("span", { text: "Back to the mock exam" }))];
    }
    var next = nextInHand(ctx.model, ctx.item.id);
    var home = h("a", { "class": next ? "btn btn-quiet" : "btn btn-go btn-big", id: next ? "play-home" : "play-primary", href: "#today" },
      h("span", { text: next ? "Stop here" : "Back to today" }));
    var more = next ? ui.button("Next card: " + ui.codeOf(next), "play", {
      kind: "btn-go btn-big", iconAfter: "next", id: "play-primary", data: { id: next.id }
    }) : null;
    return [home, more];
  }

  function actionBar(ctx, screen) {
    if (screen.type === "done") return h("footer", { "class": "play-actions" }, doneActions(ctx));
    var back = ctx.play.at > 0
      ? ui.button("Back", "prev", { kind: "btn-quiet", icon: "back", id: "play-back" }) : null;
    var rebuild = screen.type === "brief"
      ? ui.button("Rebuild it first", "rebuild", { kind: "btn-quiet", id: "play-rebuild" }) : null;
    var primary = null;
    if (screen.type === "ask" && !ctx.play.flipped[screen.index]) {
      primary = ui.button("Turn the card", "flip", { kind: "btn-go btn-big", id: "play-primary", data: { i: screen.index } });
    } else if (screen.type === "zero" && ctx.play.zero < ctx.model.data.chains[ctx.item.id].steps.length) {
      primary = ui.button("So what follows?", "reveal", { kind: "btn-go btn-big", id: "play-primary" });
    } else if (screen.type !== "check") {
      primary = ui.button(NEXT_LABEL[screen.type] || "Next", "next", { kind: "btn-go btn-big", iconAfter: "next", id: "play-primary" });
    }
    return h("footer", { "class": "play-actions" }, [back, rebuild, primary]);
  }

  function playView(model) {
    var play = model.ui.play;
    var item = model.lookup[play.id];
    var ctx = {
      model: model, play: play, item: item, act: model.actOf[item.id], now: model.now,
      record: model.records[item.id], pictures: model.data.visuals[item.id] || [],
      answer: ZV.coach.answerFor(model.data, item)
    };
    var screen = parse(play.screens[play.at]);
    var body = SCREENS[screen.type](ctx, screen.index);
    return h("div", { "class": "play suit-" + ctx.act }, [
      topBar(ctx),
      h("div", { "class": "screen" + (model.isFreshScreen ? " is-fresh" : ""), id: "screen" }, body),
      actionBar(ctx, screen)
    ]);
  }

  ZV.playKit = Object.freeze({
    SPEAK_TARGET_MS: SPEAK_TARGET_MS,
    screensFor: screensFor,
    parse: parse,
    missedList: missedList
  });
  ZV.playView = playView;
})(typeof window !== "undefined" ? window : globalThis);
