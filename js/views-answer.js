/* The short answer of a card on the page: for each point of the skeleton, the note for the exam paper
   and the line to say out loud. The open card shows all of it. The play screens show one row at a time. */
(function (root) {
  "use strict";
  var ZV = (root.ZV = root.ZV || {});
  var ui = ZV.ui;
  var h = ui.h;

  var PARTS = Object.freeze([
    Object.freeze({ key: "write", name: "Write", icon: "pencil" }),
    Object.freeze({ key: "say", name: "Say", icon: "mic" })
  ]);

  function part(row, spec) {
    return h("p", { "class": "kit-part kit-" + spec.key }, [
      h("span", { "class": "kit-tag" }, [ui.icon(spec.icon), h("span", { text: spec.name })]),
      h("span", { "class": "kit-text", text: row[spec.key] })
    ]);
  }

  /** One row: what goes on the paper, and what is said. */
  function pair(row) {
    return h("div", { "class": "kit" }, PARTS.map(function (spec) { return part(row, spec); }));
  }

  /** The whole answer: one numbered row for each point, the example last. */
  function list(rows) {
    return h("ol", { "class": "answer", role: "list" }, rows.map(function (row) {
      return h("li", { "class": "answer-row" }, [h("h3", { "class": "answer-label", text: row.label }), pair(row)]);
    }));
  }

  /** Only the notes, as the page could look on paper. */
  function page(rows) {
    return h("ul", { "class": "paper", role: "list" }, rows.map(function (row) {
      return h("li", {}, [h("b", { text: row.label }), h("span", { text: row.write })]);
    }));
  }

  /** Only the lines to say, in order. */
  function script(rows) {
    return h("ol", { "class": "script" }, rows.map(function (row) { return h("li", { text: row.say }); }));
  }

  ZV.answerViews = Object.freeze({ pair: pair, list: list, page: page, script: script });
})(typeof window !== "undefined" ? window : globalThis);
