/* Today: the next card to play, the daily goal, the streak, the deck and the road to the exam. */
(function (root) {
  "use strict";
  var ZV = (root.ZV = root.ZV || {});
  var schedule = ZV.schedule;
  var progress = ZV.progress;
  var ui = ZV.ui;
  var h = ui.h;

  var HAND_SHOWN = 8;
  var COLD_HIDE_AFTER = 4;
  var WEEK_DAYS = 7;
  var DAY_LETTERS = Object.freeze(["S", "M", "T", "W", "T", "F", "S"]);
  var COLD_CHOICES = Object.freeze([
    { value: 1, label: "Nothing yet", hint: "blank" },
    { value: 2, label: "Bits and pieces", hint: "shaky" },
    { value: 3, label: "Could talk it through", hint: "solid" }
  ]);
  var PHASE_NAME = Object.freeze({
    before: "Before the start", cold: "Warm-up day", build: "Building the deck", mix: "Mixing the deck",
    lap: "Final lap", rest: "Rest day", exam: "Exam day", after: "After the exam"
  });

  function roadBlock(model) {
    var days = schedule.daysToExam(model.today);
    var title = days > 1 ? days + " days to the exam" : days === 1 ? "One day to the exam" : days === 0 ? "Exam day" : "The exam is behind you";
    return h("section", { "class": "road", "aria-label": "The road to the exam" }, [
      h("div", { "class": "road-top" }, [
        h("h1", { "class": "h-view", text: title }),
        h("p", { "class": "muted small", text: ui.formatDay(model.today) + " · " + PHASE_NAME[schedule.phaseOf(model.today).key] })
      ]),
      h("div", { "class": "road-track", style: "--p:" + progress.planProgress(model.today).toFixed(4) },
        h("span", { "class": "road-fill" })),
      h("p", { "class": "road-ends" }, [h("span", { text: "1 Dec" }), h("span", { text: "Exam: Thu 7 Jan, 08:00" })])
    ]);
  }

  function nextCard(model) {
    if (model.hand.due.length) return { item: model.hand.due[0], kind: "again" };
    if (model.hand.fresh.length) return { item: model.hand.fresh[0], kind: "new" };
    return null;
  }

  function playButton(next) {
    var isNew = next.kind === "new";
    return ui.button(isNew ? "Play this card" : "Say it again", "play", {
      kind: "btn-go btn-big", icon: isNew ? "play" : "mic", id: "play-next", data: { id: next.item.id }
    });
  }

  function nextBlock(model) {
    var next = nextCard(model);
    if (!next) return doneBlock(model);
    var act = model.actOf[next.item.id];
    var isNew = next.kind === "new";
    return h("section", { "class": "stack-tight", "aria-label": "Next card" }, [
      h("h2", { "class": "h-block", text: isNew ? "Your next card" : "This card is back" }),
      h("article", { "class": "xcard suit-" + act }, [
        ui.cardTop(next.item, act),
        ui.cover(next.item, model.data.covers, { kind: "is-banner", eager: true }),
        h("div", { "class": "xcard-body" }, [
          h("h3", { "class": "xcard-title", text: next.item.title }),
          h("p", { "class": "row" }, [ui.pips(progress.levelOf(model.records[next.item.id])),
            h("span", { "class": "muted small", text: isNew
              ? "About " + progress.MINUTES_NEW + " minutes. It starts with a 2-minute guess."
              : "About " + progress.MINUTES_AGAIN + " minutes. Just say it and check." })]),
          h("div", { "class": "btn-row" }, [
            playButton(next),
            ui.button("Look at the card", "open-card", { kind: "btn-quiet", data: { id: next.item.id } })
          ])
        ])
      ])
    ]);
  }

  function doneBlock(model) {
    var bonus = schedule.newQueue(model.items, model.records)[0];
    return h("section", { "class": "stack-tight" }, [
      h("h2", { "class": "h-block", text: "Today's cards are done" }),
      h("p", { "class": "lede", text: bonus
        ? "That was the plan for today. If you still have energy, play one more card or draw a mock exam."
        : "Every card has been played at least once. Draw a mock exam, or rest." }),
      h("div", { "class": "btn-row" }, [
        bonus ? ui.button("Play one more", "play", { kind: "btn-go", icon: "play", id: "play-bonus", data: { id: bonus.id } }) : null,
        h("a", { "class": "btn", href: "#mock" }, [ui.icon("shuffle"), h("span", { text: "Mock exam" })])
      ])
    ]);
  }

  function goalBlock(model) {
    var done = model.days[model.today] || 0;
    var left = model.hand.fresh.length + model.hand.due.length;
    var planned = done + left;
    var minutes = progress.minutesFor(model.hand);
    return h("section", { "class": "goal", "aria-label": "Daily goal" }, [
      ui.ring(planned ? done / planned : 1, h("span", { "class": "ring-num", text: done + "/" + planned })),
      h("div", { "class": "goal-text" }, [
        h("h2", { "class": "goal-title", text: left ? "Today's goal" : "Goal reached" }),
        h("p", { "class": "muted small", text: left
          ? ui.plural(left, "card") + " left, about " + minutes + " minutes"
          : "Nothing is due. The gaps are doing their work." })
      ])
    ]);
  }

  function weekBlock(model) {
    var dots = [];
    for (var offset = WEEK_DAYS - 1; offset >= 0; offset -= 1) {
      var iso = schedule.addDays(model.today, -offset);
      var parts = iso.split("-").map(Number);
      var letter = DAY_LETTERS[new Date(Date.UTC(parts[0], parts[1] - 1, parts[2])).getUTCDay()];
      var classes = (model.days[iso] ? "is-on" : "") + (offset === 0 ? " is-today" : "");
      dots.push(h("i", { "class": classes.trim(), text: letter }));
    }
    var run = progress.streak(model.days, model.today);
    var text = run > 0
      ? ui.plural(run, "day") + " in a row" + (model.days[model.today] ? "." : ". One card today keeps it going.")
      : "No streak yet. One two-minute card starts it.";
    return h("section", { "class": "stack-tight", "aria-label": "Streak" }, [
      h("div", { "class": "week", role: "img", "aria-label": "The last seven days" }, dots),
      h("p", { "class": "muted small", text: text })
    ]);
  }

  function deckBlock(model) {
    var segments = model.items.map(function (item) {
      return h("i", { "class": "suit-" + model.actOf[item.id] + " lv-" + progress.levelOf(model.records[item.id]) });
    });
    var summary = model.counts.ready + " of " + model.items.length + " cards ready for the exam";
    return h("section", { "class": "stack-tight", "aria-label": "Deck" }, [
      h("div", { "class": "deckbar", role: "img", "aria-label": summary }, segments),
      h("p", { "class": "muted small" }, [summary + ". ", h("a", { href: "#deck", text: "Open the deck" })])
    ]);
  }

  function handBlock(model) {
    var cards = model.hand.due.concat(model.hand.fresh);
    if (cards.length <= 1) return null;
    var extra = cards.length - HAND_SHOWN;
    return h("section", { "class": "stack-tight" }, [
      h("h2", { "class": "h-block", text: "Today's hand" }),
      h("div", { "class": "cards" }, cards.slice(0, HAND_SHOWN).map(function (item) { return ui.miniCard(item, model); })),
      extra > 0 ? h("p", { "class": "muted small", text: extra + " more are due. Play these first." }) : null
    ]);
  }

  function unrated(model) {
    return model.items.filter(function (item) { return schedule.statusOf(model.records[item.id]) === "new"; });
  }

  function coldCard(model, item, position) {
    var act = model.actOf[item.id];
    var buttons = COLD_CHOICES.map(function (choice) {
      return h("button", {
        type: "button", "class": "rate", id: "cold-" + choice.value,
        "data-action": "cold-rate", "data-id": item.id, "data-rating": choice.value
      }, [h("span", { text: choice.label }), h("small", { text: choice.hint })]);
    });
    return h("section", { "class": "stack", "aria-label": "Sorting the deck" }, [
      h("p", { "class": "muted", text: "Sorting the deck: card " + position + " of " + model.items.length }),
      h("article", { "class": "xcard suit-" + act }, [
        ui.cardTop(item, act),
        h("div", { "class": "xcard-body" }, [
          h("h1", { "class": "xcard-title", text: item.title }),
          h("p", { "class": "next-q", text: item.q })
        ])
      ]),
      h("p", { text: "Could you talk about this right now, without preparing?" }),
      h("div", { "class": "rate3" }, buttons),
      ui.button("Stop for now", "cold-stop", { kind: "btn-quiet", id: "cold-stop" })
    ]);
  }

  function coldBlock(model) {
    var left = unrated(model);
    if (model.counts.learned >= COLD_HIDE_AFTER || left.length === 0) return null;
    var isStart = left.length === model.items.length;
    return h("section", { "class": "cold" }, [
      h("h2", { "class": "h-block", text: isStart ? "Warm-up: sort the deck" : "Sorting the deck: " + left.length + " cards left" }),
      h("p", { "class": "lede", text: "Look at each card once and say how it feels. No studying. It takes about 15 minutes and shows you that you already know more than you think." }),
      h("div", { "class": "btn-row" }, ui.button(isStart ? "Sort the deck" : "Go on sorting", "cold-start", { id: "cold-start" }))
    ]);
  }

  function paceText(model) {
    var remaining = model.items.length - model.counts.learned;
    var result = schedule.pace(remaining, model.hand.freshDone, model.today);
    var end = ui.formatDay(schedule.DATES.BUILD_END);
    if (result.key === "done") return "Every card has been played once. From here on it is only saying them again.";
    if (result.key === "on") return "On pace: " + ui.plural(result.perDay, "new card") + " a day gets through the deck by " + end + ".";
    if (result.key === "tight") return "A little behind: " + result.perDay + " new cards a day until " + end + " puts you back.";
    if (result.key === "behind") return "Behind the plan: it would now take " + result.perDay + " new cards a day. Ask Claude to re-plan around your weakest rooms.";
    return ui.plural(remaining, "card") + " never played yet. Play them before anything else, three a day.";
  }

  function todayView(model) {
    var left = unrated(model);
    if (model.ui.cold && model.counts.learned < COLD_HIDE_AFTER && left.length > 0) {
      return h("div", { "class": "stack" }, coldCard(model, left[0], model.items.length - left.length + 1));
    }
    return h("div", { "class": "stack" }, [
      roadBlock(model),
      h("div", { "class": "hero" }, [
        nextBlock(model),
        h("div", { "class": "hero-side" }, [goalBlock(model), weekBlock(model), deckBlock(model), ZV.coachViews.cueBlock(model)])
      ]),
      ZV.coachViews.fireBand(model),
      handBlock(model),
      coldBlock(model),
      h("p", { "class": "muted small", text: paceText(model) })
    ]);
  }

  ZV.todayView = todayView;
})(typeof window !== "undefined" ? window : globalThis);
