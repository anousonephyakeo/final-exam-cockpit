/* The deck: all 40 cards in five suits and ten rooms. And the sheet: one card laid open for reading. */
(function (root) {
  "use strict";
  var ZV = (root.ZV = root.ZV || {});
  var schedule = ZV.schedule;
  var progress = ZV.progress;
  var ui = ZV.ui;
  var h = ui.h;

  var ANSWER_INTRO = "For each point: the note for your exam paper, and the sentences to say. " +
    "Said calmly, the whole answer takes two to three minutes.";
  var FILTERS = Object.freeze([
    { value: "all", label: "All 40" },
    { value: "A", label: "A list" },
    { value: "B", label: "Business manager" },
    { value: "weak", label: "Not ready yet" }
  ]);

  function matches(item, record, filter) {
    if (filter === "A" || filter === "B") return item.part === filter;
    if (filter === "weak") return progress.levelOf(record) < progress.MAX_LEVEL;
    return true;
  }

  function filterBar(active) {
    return h("div", { "class": "filters", role: "group", "aria-label": "Show" }, FILTERS.map(function (filter) {
      return h("button", {
        type: "button", "class": "filter", id: "filter-" + filter.value, "data-action": "filter",
        "data-value": filter.value, "aria-pressed": filter.value === active ? "true" : "false"
      }, filter.label);
    }));
  }

  function roomBlock(model, room) {
    var items = room.items.map(function (id) { return model.lookup[id]; }).filter(Boolean);
    var shown = items.filter(function (item) { return matches(item, model.records[item.id], model.ui.filter); });
    if (shown.length === 0) return null;
    var ready = items.filter(function (item) {
      return progress.levelOf(model.records[item.id]) >= progress.MAX_LEVEL;
    }).length;
    return h("section", { "class": "room", id: "room-" + room.n }, [
      h("div", { "class": "room-head" }, [
        h("h3", { "class": "room-name", text: "Room " + room.n + ": " + room.name }),
        h("span", { "class": "room-count", text: ready + " of " + items.length + " ready" })
      ]),
      h("details", {}, [h("summary", { text: "Why these cards belong together" }), h("p", { text: room.root })]),
      h("div", { "class": "cards" }, shown.map(function (item) { return ui.miniCard(item, model); }))
    ]);
  }

  function actBlock(model, act) {
    var rooms = model.data.rooms.filter(function (room) { return room.act === act.n; })
      .map(function (room) { return roomBlock(model, room); }).filter(Boolean);
    if (rooms.length === 0) return null;
    return h("section", { "class": "act suit-" + act.n }, [
      h("div", { "class": "act-head" }, [
        h("span", { "class": "act-mark" }, ui.suitMark(act.n)),
        h("h2", { "class": "act-name", text: act.name }),
        h("p", { "class": "act-phrase", text: "The part of the sentence: “" + act.phrase + "”" })
      ]),
      rooms
    ]);
  }

  function deckView(model) {
    var acts = model.data.acts.map(function (act) { return actBlock(model, act); }).filter(Boolean);
    return h("div", { "class": "stack" }, [
      h("header", { "class": "stack-tight" }, [
        h("h1", { "class": "h-view", text: "Your deck" }),
        h("p", { "class": "lede", text: model.counts.ready + " of " + model.items.length + " cards are ready for the exam. A card is ready after three solid answers on three different days." }),
        h("p", { "class": "thesis", text: model.data.thesis }),
        filterBar(model.ui.filter)
      ]),
      acts.length ? acts : h("p", { "class": "lede", text: "No card matches this filter." })
    ]);
  }

  function sayList(item, record) {
    var missed = (record && record.m) || [];
    return h("ol", { "class": "say-list" }, item.say.map(function (pair, index) {
      return h("li", { "class": missed.indexOf(index) >= 0 ? "was-missed" : "" },
        h("div", {}, [h("b", { text: pair[0] }), h("span", { text: pair[1] })]));
    }));
  }

  function sheetHead(model, item, act) {
    var record = model.records[item.id];
    var state = ui.standing(record, model.indexOf[item.id], model.today);
    var isNew = !schedule.isLearned(record);
    return h("article", { "class": "xcard" }, [
      ui.cardTop(item, act),
      ui.cover(item, model.data.covers, { kind: "is-banner", eager: true }),
      h("div", { "class": "xcard-body" }, [
        h("h1", { "class": "xcard-title", text: item.title }),
        h("p", { "class": "row" }, [ui.pips(progress.levelOf(record)), h("span", { "class": "muted small", text: state.word })]),
        h("p", { "class": "next-q", text: item.q }),
        h("div", { "class": "btn-row" }, ui.button(isNew ? "Play this card" : "Say it again", "play", {
          kind: "btn-go btn-big", icon: isNew ? "play" : "mic", id: "sheet-play", data: { id: item.id }
        }))
      ])
    ]);
  }

  function linkChips(model, item) {
    return h("div", { "class": "chips" }, item.links.map(function (id) {
      var other = model.lookup[id];
      if (!other) return null;
      return h("button", {
        type: "button", "class": "chip suit-" + model.actOf[id], "data-action": "open-card", "data-id": id
      }, [h("b", { text: ui.codeOf(other) }), " " + other.title]);
    }));
  }

  function section(title, children) {
    return h("section", { "class": "section" }, [h("h2", { "class": "h-block", text: title }), children]);
  }

  function caseSection(model, id) {
    var entry = (model.data.cases || {})[id];
    if (!entry) return null;
    return section("In tech and security", [
      h("h3", { "class": "case-name", text: entry.name }),
      h("p", { text: entry.text }),
      ui.caseLink(entry)
    ]);
  }

  /** What to write and what to say, point by point. A card without an answer shows nothing here. */
  function answerSection(model, item) {
    var rows = ZV.coach.answerFor(model.data, item);
    if (rows.length === 0) return null;
    return h("section", { "class": "section", id: "sheet-answer" }, [
      h("h2", { "class": "h-block", text: "The short answer" }),
      h("p", { "class": "muted small", text: ANSWER_INTRO }),
      ZV.answerViews.list(rows)
    ]);
  }

  function chainSection(model, id) {
    var chain = (model.data.chains || {})[id];
    if (!chain) return null;
    return section("From zero", ZV.coachViews.chainLadder(chain, chain.steps.length, -1));
  }

  function examinerSection(model, item) {
    return section("Get examined by an AI", ZV.coachViews.examinerBlock(model, [item.id],
      "Copy a ready prompt, paste it into Claude or another AI chat, and answer by voice. It asks the question, marks you against the skeleton and asks why."));
  }

  function watchSection(model, id) {
    var list = ui.watchList((model.data.learn || {})[id]);
    if (!list) return null;
    return section("Watch", [list, h("p", { "class": "muted small", text: "The videos open YouTube in a new tab. Watch one, then come back and say it." })]);
  }

  /** Put one card back to new, after a second click to confirm. */
  function resetBlock(model, item) {
    if (!model.records[item.id]) return null;
    if (model.ui.confirm !== "card:" + item.id) {
      return h("div", { "class": "btn-row" }, ui.button("Reset this card", "reset-ask", {
        kind: "btn-quiet", id: "reset-card-ask", data: { scope: "card:" + item.id }
      }));
    }
    return h("div", { "class": "confirm", role: "group", "aria-label": "Reset this card" }, [
      h("p", { text: "Put this card back to new? Its level and its missed points are erased on all your devices." }),
      h("div", { "class": "btn-row" }, [
        ui.button("Reset this card", "reset-card", { kind: "btn-danger", id: "reset-card-yes", data: { id: item.id } }),
        ui.button("Keep it", "reset-cancel", { id: "reset-cancel" })
      ])
    ]);
  }

  /** One card laid open: for looking something up, not for learning it the first time. */
  function sheetView(model, id) {
    var item = model.lookup[id];
    if (!item) return h("p", { "class": "lede", text: "That card is not in the deck." });
    var act = model.actOf[id];
    var record = model.records[id];
    var pictures = (model.data.visuals[id] || []).map(ZV.visuals.render);
    var hasMisses = record && record.m && record.m.length > 0;
    return h("div", { "class": "sheet suit-" + act }, [
      h("a", { "class": "btn btn-quiet", href: "#deck", id: "sheet-back" }, [ui.icon("back"), h("span", { text: "Back to the deck" })]),
      sheetHead(model, item, act),
      answerSection(model, item),
      chainSection(model, id),
      h("div", { "class": "root-card" }, [
        h("p", { "class": "label", text: "The root idea" }),
        h("p", { "class": "root-text", text: item.root })
      ]),
      caseSection(model, id),
      pictures,
      watchSection(model, id),
      section("The skeleton", [
        hasMisses ? h("p", { "class": "muted small", text: "The numbers marked in red are the points you missed last time." }) : null,
        sayList(item, record)
      ]),
      section("The textbook example", h("p", { text: item.eg })),
      section("The committee may ask", h("div", { "class": "ask" }, item.ask.map(function (pair) {
        return h("details", {}, [h("summary", { text: pair[0] }), h("p", { text: pair[1] })]);
      }))),
      examinerSection(model, item),
      section("Connects to", linkChips(model, item)),
      resetBlock(model, item)
    ]);
  }

  ZV.deckView = deckView;
  ZV.sheetView = sheetView;
})(typeof window !== "undefined" ? window : globalThis);
