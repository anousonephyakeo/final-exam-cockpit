/* Shape rules for the pictures in data/visuals-*.js. Pure: no DOM.
   validate(spec) returns "" when the picture can be drawn, or the first problem. */
(function (root) {
  "use strict";
  var ZV = (root.ZV = root.ZV || {});

  var OPERATORS = Object.freeze(["=", "+", "−", "×", "÷"]);
  var TONES = Object.freeze(["a", "b", "c", "mute"]);
  var SHAPES = Object.freeze(["pyramid", "stack"]);
  var SIDES = Object.freeze(["top", "right", "bottom", "left"]);
  var CAP_MIN = 12;
  var CAP_MAX = 150;
  var MAX = 100;

  function isText(value, max) {
    return typeof value === "string" && value.length > 0 && value.length <= max;
  }
  function isNum(value) {
    return typeof value === "number" && value >= 0 && value <= MAX;
  }
  function isPoint(value) {
    return Array.isArray(value) && value.length === 2 && isNum(value[0]) && isNum(value[1]);
  }
  /** [title] or [title, note]. */
  function isPair(value) {
    return Array.isArray(value) && value.length >= 1 && value.length <= 2 &&
      isText(value[0], 64) && (value.length === 1 || isText(value[1], 120));
  }
  function sized(list, min, max) {
    return Array.isArray(list) && list.length >= min && list.length <= max;
  }
  function every(list, test) {
    return !list || (Array.isArray(list) && list.every(test));
  }

  function lineOk(line) {
    var labelled = line.label === undefined || (isText(line.label, 26) && isPoint(line.labelAt));
    return Boolean(line) && sized(line.pts, 2, 14) && line.pts.every(isPoint) &&
      TONES.indexOf(line.tone) >= 0 && labelled;
  }
  function dotOk(dot) {
    var guided = dot.guide === undefined || (sized(dot.guide, 2, 2) && dot.guide.every(function (g) { return isText(g, 6); }));
    var labelled = dot.label === undefined || (isText(dot.label, 12) && isPoint(dot.labelAt));
    return isPoint(dot.at) && guided && labelled && (dot.n === undefined || (dot.n >= 1 && dot.n <= 9));
  }
  function bandOk(band) {
    return isNum(band.y0) && isNum(band.y1) && band.y0 < band.y1 && isText(band.label, 90);
  }
  function vlineOk(vline) {
    return isNum(vline.x) && (vline.n === undefined || (vline.n >= 1 && vline.n <= 9)) &&
      (vline.label === undefined || isText(vline.label, 14));
  }
  function spanOk(span) {
    return isNum(span.x0) && isNum(span.x1) && span.x0 < span.x1 && isText(span.label, 14);
  }
  function noteOk(note) {
    return isPoint(note.at) && isText(note.text, 34);
  }

  var RULES = {
    chart: function (spec) {
      if (!isText(spec.x, 26) || !isText(spec.y, 26)) return "chart needs axis names";
      if (!sized(spec.lines, 1, 5) || !spec.lines.every(lineOk)) return "chart lines";
      if (!every(spec.dots, dotOk)) return "chart dots";
      if (!every(spec.bands, bandOk)) return "chart bands";
      if (!every(spec.vlines, vlineOk)) return "chart vlines";
      if (!every(spec.spans, spanOk)) return "chart spans";
      if (!every(spec.notes, noteOk)) return "chart notes";
      if (!every(spec.key, function (line) { return isText(line, 120); })) return "chart key";
      return "";
    },
    matrix: function (spec) {
      var axisOk = function (axis) { return sized(axis, 3, 3) && axis.every(function (t) { return isText(t, 30); }); };
      if (!axisOk(spec.x) || !axisOk(spec.y)) return "matrix axes need [name, first, second]";
      if (!sized(spec.cells, 4, 4) || !spec.cells.every(isPair)) return "matrix needs four cells";
      return "";
    },
    flow: function (spec) {
      return sized(spec.steps, 2, 10) && spec.steps.every(isPair) ? "" : "flow steps";
    },
    layers: function (spec) {
      if (SHAPES.indexOf(spec.shape) < 0) return "layers shape";
      return sized(spec.rows, 2, 7) && spec.rows.every(isPair) ? "" : "layers rows";
    },
    tree: function (spec) {
      var branchOk = function (branch) {
        return sized(branch, 2, 2) && isText(branch[0], 44) && sized(branch[1], 1, 6) &&
          branch[1].every(function (leaf) { return isText(leaf, 70); });
      };
      if (!isText(spec.root, 44)) return "tree root";
      return sized(spec.branches, 2, 7) && spec.branches.every(branchOk) ? "" : "tree branches";
    },
    compare: function (spec) {
      if (!sized(spec.cols, 2, 5) || !spec.cols.every(function (c) { return typeof c === "string" && c.length <= 44; })) {
        return "compare cols";
      }
      var rowOk = function (row) {
        return sized(row, spec.cols.length, spec.cols.length) &&
          row.every(function (cell) { return typeof cell === "string" && cell.length <= 130; });
      };
      return sized(spec.rows, 1, 8) && spec.rows.every(rowOk) ? "" : "compare rows";
    },
    formula: function (spec) {
      var partOk = function (part) { return OPERATORS.indexOf(part) >= 0 || isPair(part); };
      return sized(spec.parts, 3, 13) && spec.parts.every(partOk) ? "" : "formula parts";
    },
    scale: function (spec) {
      var markOk = function (mark) {
        return sized(mark, 2, 3) && isNum(mark[0]) && isText(mark[1], 44) && (mark.length === 2 || isText(mark[2], 120));
      };
      if (!sized(spec.ends, 2, 2) || !spec.ends.every(function (e) { return isText(e, 30); })) return "scale ends";
      if (!sized(spec.marks, 2, 5) || !spec.marks.every(markOk)) return "scale marks";
      var ordered = spec.marks.every(function (mark, i) { return i === 0 || mark[0] >= spec.marks[i - 1][0]; });
      return ordered ? "" : "scale marks must run left to right";
    },
    forces: function (spec) {
      if (!isText(spec.center, 44) || !spec.around) return "forces center";
      return SIDES.every(function (side) { return isPair(spec.around[side]); }) ? "" : "forces need four sides";
    }
  };

  function validate(spec) {
    if (!spec || typeof spec !== "object") return "not an object";
    if (!isText(spec.cap, CAP_MAX) || spec.cap.length < CAP_MIN) return "caption missing or out of range";
    var rule = RULES[spec.type];
    return rule ? rule(spec) : "unknown type " + spec.type;
  }

  ZV.visualSpec = Object.freeze({
    validate: validate,
    OPERATORS: OPERATORS,
    TONES: TONES,
    SIDES: SIDES
  });
})(typeof window !== "undefined" ? window : globalThis);
