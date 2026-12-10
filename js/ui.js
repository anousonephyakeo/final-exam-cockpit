/* DOM helpers, icons and the small pieces every view shares.
   All content goes in as text nodes or attributes, never as markup. */
(function (root) {
  "use strict";
  var ZV = (root.ZV = root.ZV || {});
  var doc = root.document;
  var schedule = ZV.schedule;
  var progress = ZV.progress;

  var SVG_NS = "http://www.w3.org/2000/svg";
  var WEEKDAYS = Object.freeze(["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]);
  var MONTHS = Object.freeze(["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]);
  var PART_NAME = Object.freeze({ A: "A list", B: "Business manager list" });
  var WATCH_URL = /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/;
  /* Photos are only ever loaded from the page's own img folder. */
  var COVER_SRC = /^img\/[\w-]+\.jpg$/;
  var ICONS = Object.freeze({
    play: ["M8 5.5v13l11-6.5z"],
    check: ["M4.5 12.5l5 5 10-11"],
    close: ["M6 6l12 12M18 6L6 18"],
    next: ["M5 12h14M13 6l6 6-6 6"],
    back: ["M19 12H5M11 6l-6 6 6 6"],
    flame: ["M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3.2 2-4.2.2 1.6 1 2.4 1.8 2.6C10.2 8.6 10.8 5.5 12 3z"],
    mic: ["M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3z", "M6 11a6 6 0 0 0 12 0M12 17v4M9 21h6"],
    eye: ["M2.5 12s3.5-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.5 6.5-9.5 6.5S2.5 12 2.5 12z", "M12 9.2a2.8 2.8 0 1 0 0 5.6 2.8 2.8 0 0 0 0-5.6z"],
    shuffle: ["M4 7h4l8 10h4M17.5 14.5L20 17l-2.5 2.5M4 17h4l2.2-2.8M13.8 9.8L16 7h4M17.5 4.5L20 7l-2.5 2.5"],
    clock: ["M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17z", "M12 7.5V12l3 2"],
    bulb: ["M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1.1 2h5c.1-.8.5-1.5 1.1-2A6 6 0 0 0 12 3z"],
    flag: ["M5 21V4M5 4.5h11l-2 4 2 4H5"],
    loop: ["M4 12a8 8 0 0 1 13.7-5.6L20 8.5M20 4v4.5h-4.5M20 12a8 8 0 0 1-13.7 5.6L4 15.5M4 20v-4.5h4.5"],
    star: ["M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9l-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z"],
    pencil: ["M4 20l1-4.5L16.5 4a2.1 2.1 0 0 1 3 3L8 18.5 4 20z", "M14.5 6l3.5 3.5"],
    bolt: ["M13 3L5 13.5h6l-1 7.5 8-10.5h-6z"]
  });
  /* One plain shape per act, so a suit never depends on colour alone. */
  var SUIT_SHAPES = Object.freeze({
    1: "M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16z",
    2: "M5.5 5.5h13v13h-13z",
    3: "M12 4l8.5 15h-17z",
    4: "M12 3l8 9-8 9-8-9z",
    5: "M12 3.5l7.4 4.25v8.5L12 20.5l-7.4-4.25v-8.5z"
  });

  function append(parent, child) {
    if (child === null || child === undefined || child === false) return;
    if (Array.isArray(child)) {
      child.forEach(function (entry) { append(parent, entry); });
      return;
    }
    var isText = typeof child === "string" || typeof child === "number";
    parent.appendChild(isText ? doc.createTextNode(String(child)) : child);
  }

  function setAttrs(element, attrs) {
    Object.keys(attrs || {}).forEach(function (key) {
      var value = attrs[key];
      if (value === null || value === undefined || value === false) return;
      if (key === "text") element.textContent = value;
      else element.setAttribute(key, value === true ? "" : String(value));
    });
  }

  /** Create an HTML element. `attrs.text` sets text content; children may be nested arrays. */
  function h(tag, attrs, children) {
    var element = doc.createElement(tag);
    setAttrs(element, attrs);
    append(element, children);
    return element;
  }

  /** The ids of the blocks the reader opened inside a container. Only a <details> with an id is remembered. */
  function openBlocks(container) {
    return Array.prototype.map.call(container.querySelectorAll("details[open][id]"), function (block) { return block.id; });
  }

  /** Open these blocks again after a redraw. An id that now belongs to something else is left alone. */
  function reopenBlocks(ids) {
    ids.forEach(function (id) {
      var block = doc.getElementById(id);
      if (block && block.tagName === "DETAILS") block.open = true;
    });
  }

  /** Create an SVG element. */
  function s(tag, attrs, children) {
    var element = doc.createElementNS(SVG_NS, tag);
    setAttrs(element, attrs);
    append(element, children);
    return element;
  }

  function icon(name) {
    var paths = (ICONS[name] || []).map(function (d) { return s("path", { d: d }); });
    return s("svg", { "class": "ico", viewBox: "0 0 24 24", "aria-hidden": "true", focusable: "false" }, paths);
  }

  function suitMark(act) {
    return s("svg", { "class": "suit-mark", viewBox: "0 0 24 24", "aria-hidden": "true", focusable: "false" },
      s("path", { d: SUIT_SHAPES[act] || SUIT_SHAPES[1] }));
  }

  function formatDay(iso) {
    var parts = iso.split("-").map(Number);
    var date = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2]));
    return WEEKDAYS[date.getUTCDay()] + " " + parts[2] + " " + MONTHS[parts[1] - 1];
  }

  function plural(count, word) {
    return count + " " + word + (count === 1 ? "" : "s");
  }

  /** "I/01." in the data, "I/01" on a card. */
  function codeOf(item) {
    return item.code.replace(/\.$/, "");
  }

  function pips(level, freshIndex) {
    var dots = [];
    for (var i = 0; i < progress.MAX_LEVEL; i += 1) {
      var classes = "pip" + (i < level ? " is-on" : "") + (i === freshIndex ? " is-new" : "");
      dots.push(h("i", { "class": classes }));
    }
    return h("span", { "class": "pips", role: "img", "aria-label": "Level " + level + " of " + progress.MAX_LEVEL }, dots);
  }

  /** The short word for where a card stands. */
  function standing(record, index, today) {
    if (!schedule.isLearned(record)) return { key: "new", word: "New" };
    if (schedule.isDue(record, index, today)) return { key: "due", word: "Say again" };
    if (progress.levelOf(record) >= progress.MAX_LEVEL) return { key: "ready", word: "Ready" };
    return { key: "resting", word: record.due ? "Back " + formatDay(record.due) : "Resting" };
  }

  function button(label, action, options) {
    var opts = options || {};
    var attrs = { type: "button", "class": "btn" + (opts.kind ? " " + opts.kind : ""), "data-action": action, id: opts.id };
    Object.keys(opts.data || {}).forEach(function (key) { attrs["data-" + key] = opts.data[key]; });
    return h("button", attrs, [opts.icon ? icon(opts.icon) : null, h("span", { text: label }), opts.iconAfter ? icon(opts.iconAfter) : null]);
  }

  /** How a tech or security case ties back to the card's theory. */
  function caseLink(entry) {
    return h("p", { "class": "case-link" }, [h("b", { text: "The link to this card: " }), h("span", { text: entry.link })]);
  }

  /** A small card for the deck grid and today's hand. */
  function miniCard(item, ctx) {
    var record = ctx.records[item.id];
    var level = progress.levelOf(record);
    var state = standing(record, ctx.indexOf[item.id], ctx.today);
    var classes = "mini suit-" + ctx.actOf[item.id] +
      (state.key === "new" ? " is-new" : "") + (level >= progress.MAX_LEVEL ? " is-ready" : "");
    var badge = state.key === "due"
      ? h("span", { "class": "tag tag-due", text: state.word })
      : h("span", { "class": "small", text: state.word });
    return h("button", {
      type: "button", "class": classes, id: "mini-" + item.id, "data-action": "open-card", "data-id": item.id
    }, [
      cover(item, ctx.data.covers, { kind: "is-mini" }),
      h("span", { "class": "mini-code" }, [h("span", { text: codeOf(item) }), suitMark(ctx.actOf[item.id])]),
      h("span", { "class": "mini-title", text: item.title }),
      h("span", { "class": "mini-foot" }, [pips(level), badge])
    ]);
  }

  /** The coloured top edge of a full card: code, suit and list. */
  function cardTop(item, act) {
    return h("div", { "class": "xcard-top" }, [
      h("span", { "class": "xcard-code" }, [suitMark(act), h("span", { text: codeOf(item) })]),
      h("span", { "class": "xcard-part", text: PART_NAME[item.part] })
    ]);
  }

  function ring(fraction, children, className) {
    var share = Math.min(1, Math.max(0, fraction));
    return h("div", { "class": "ring" + (className ? " " + className : ""), style: "--p:" + share.toFixed(4) }, children);
  }

  /** The card's photo, if it has one. With `hook`, the line that ties the picture to the idea sits below it. */
  function cover(item, covers, options) {
    var art = covers ? covers[item.id] : null;
    if (!art || !COVER_SRC.test(art.src)) return null;
    var opts = options || {};
    return h("figure", { "class": "cover" + (opts.kind ? " " + opts.kind : "") }, [
      h("img", {
        "class": "cover-img", src: art.src, alt: opts.hook ? art.alt : "",
        width: Number.isInteger(art.w) ? art.w : null, height: Number.isInteger(art.h) ? art.h : null,
        loading: opts.eager ? "eager" : "lazy", decoding: "async"
      }),
      opts.hook && art.hook ? h("figcaption", { "class": "cover-hook", text: art.hook }) : null
    ]);
  }

  /** Links to videos about a card. Only plain YouTube watch links are shown, and they open in a new tab. */
  function watchList(videos) {
    var safe = (videos || []).filter(function (video) { return WATCH_URL.test(video.url); });
    if (safe.length === 0) return null;
    return h("ul", { "class": "watch-list" }, safe.map(function (video) {
      var meta = video.channel + (video.minutes ? ", about " + video.minutes + " min" : "");
      return h("li", {}, h("a", { "class": "watch", href: video.url, target: "_blank", rel: "noopener noreferrer" }, [
        h("span", { "class": "watch-play" }, icon("play")),
        h("span", { "class": "watch-text" }, [h("b", { text: video.title }), h("span", { text: meta })]),
        h("span", { "class": "sr", text: " (opens YouTube in a new tab)" })
      ]));
    }));
  }

  ZV.ui = Object.freeze({
    h: h,
    openBlocks: openBlocks,
    reopenBlocks: reopenBlocks,
    cover: cover,
    watchList: watchList,
    s: s,
    icon: icon,
    suitMark: suitMark,
    formatDay: formatDay,
    plural: plural,
    codeOf: codeOf,
    pips: pips,
    standing: standing,
    button: button,
    caseLink: caseLink,
    miniCard: miniCard,
    cardTop: cardTop,
    ring: ring,
    PART_NAME: PART_NAME
  });
})(typeof window !== "undefined" ? window : globalThis);
