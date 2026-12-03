/* Draws the pictures described in data/visuals-*.js. One SVG chart type, eight HTML types.
   Every picture is a <figure class="vis"> that takes its colours from the card's suit. */
(function (root) {
  "use strict";
  var ZV = (root.ZV = root.ZV || {});
  var ui = ZV.ui;
  var h = ui.h;
  var s = ui.s;
  var visualSpec = ZV.visualSpec;

  /* Chart geometry in SVG units. Data runs 0 to 100 on both axes. */
  var VIEW_WIDTH = 320;
  var AXIS_ROW = 15;
  var PLOT = Object.freeze({ left: 36, right: 308, top: 16, bottom: 188 });
  var SCALE_X = (PLOT.right - PLOT.left) / 100;
  var SCALE_Y = (PLOT.bottom - PLOT.top) / 100;
  var DOT_RADIUS = 4;
  var BADGE_RADIUS = 7.5;
  var PYRAMID_MIN = 44;
  var LONG_FLOW = 4;

  function px(x) { return PLOT.left + x * SCALE_X; }
  function py(y) { return PLOT.bottom - y * SCALE_Y; }
  function round(value) { return Math.round(value * 10) / 10; }
  function point(pair) { return [px(pair[0]), py(pair[1])]; }

  function straightPath(points) {
    return points.map(function (p, i) { return (i ? "L" : "M") + round(p[0]) + " " + round(p[1]); }).join(" ");
  }

  /** A Catmull-Rom curve through every point, written as cubic Bezier segments. */
  function smoothPath(points) {
    var path = "M" + round(points[0][0]) + " " + round(points[0][1]);
    for (var i = 0; i < points.length - 1; i += 1) {
      var before = points[Math.max(0, i - 1)];
      var from = points[i];
      var to = points[i + 1];
      var after = points[Math.min(points.length - 1, i + 2)];
      path += " C" + round(from[0] + (to[0] - before[0]) / 6) + " " + round(from[1] + (to[1] - before[1]) / 6) +
        " " + round(to[0] - (after[0] - from[0]) / 6) + " " + round(to[1] - (after[1] - from[1]) / 6) +
        " " + round(to[0]) + " " + round(to[1]);
    }
    return path;
  }

  function text(x, y, content, extra) {
    return s("text", Object.assign({ "class": "vc-text", x: round(x), y: round(y) }, extra || {}), content);
  }

  function badge(x, y, number) {
    return s("g", {}, [
      s("circle", { "class": "vc-badge", cx: round(x), cy: round(y), r: BADGE_RADIUS }),
      s("text", { "class": "vc-badge-t", x: round(x), y: round(y + 3.5), "text-anchor": "middle" }, String(number))
    ]);
  }

  function chartBands(spec) {
    return (spec.bands || []).map(function (band) {
      return s("rect", {
        "class": "vc-band", x: PLOT.left, y: round(py(band.y1)),
        width: PLOT.right - PLOT.left, height: round(py(band.y0) - py(band.y1))
      });
    });
  }

  function chartSpans(spec) {
    var spans = spec.spans || [];
    var seps = spans.slice(1).map(function (span) {
      return s("line", { "class": "vc-sep", x1: round(px(span.x0)), y1: PLOT.top, x2: round(px(span.x0)), y2: PLOT.bottom });
    });
    var labels = spans.map(function (span) {
      return text(px((span.x0 + span.x1) / 2), PLOT.bottom + AXIS_ROW, span.label, { "text-anchor": "middle", "class": "vc-text is-soft" });
    });
    return seps.concat(labels);
  }

  /** How far below the axis the x-axis name sits: one row lower when tick labels use the first row. */
  function xNameDrop(spec) {
    var hasTicks = Boolean(spec.spans) || (spec.dots || []).some(function (dot) { return dot.guide; });
    return hasTicks ? AXIS_ROW * 2 : AXIS_ROW;
  }

  function chartAxes(spec) {
    return [
      s("path", { "class": "vc-axis", d: "M" + PLOT.left + " " + PLOT.top + " V" + PLOT.bottom + " H" + PLOT.right }),
      text(PLOT.left - 2, PLOT.top - 6, spec.y, { "class": "vc-text is-soft" }),
      text(PLOT.right, PLOT.bottom + xNameDrop(spec), spec.x, { "text-anchor": "end", "class": "vc-text is-soft" })
    ];
  }

  function chartLines(spec) {
    return spec.lines.map(function (line) {
      var points = line.pts.map(point);
      var d = line.smooth ? smoothPath(points) : straightPath(points);
      var label = line.label
        ? text(px(line.labelAt[0]), py(line.labelAt[1]), line.label, { "class": "vc-text tone-" + line.tone })
        : null;
      return [s("path", { "class": "vc-line tone-" + line.tone + (line.dash ? " is-dash" : ""), d: d }), label];
    });
  }

  function chartVlines(spec) {
    return (spec.vlines || []).map(function (vline) {
      var x = px(vline.x);
      var top = PLOT.top + (vline.n ? 2 * BADGE_RADIUS : 12);
      var mark = vline.n
        ? badge(x, PLOT.top + BADGE_RADIUS, vline.n)
        : text(x, PLOT.top + 8, vline.label || "", { "text-anchor": "middle" });
      return [s("line", { "class": "vc-guide", x1: round(x), y1: round(top), x2: round(x), y2: PLOT.bottom }), mark];
    });
  }

  function chartDots(spec) {
    return (spec.dots || []).map(function (dot) {
      var at = point(dot.at);
      var guides = dot.guide ? [
        s("path", { "class": "vc-guide", d: "M" + PLOT.left + " " + round(at[1]) + " H" + round(at[0]) + " V" + PLOT.bottom }),
        text(PLOT.left - 5, at[1] + 4, dot.guide[0], { "text-anchor": "end" }),
        text(at[0], PLOT.bottom + AXIS_ROW, dot.guide[1], { "text-anchor": "middle" })
      ] : null;
      var mark = dot.n
        ? badge(at[0], at[1], dot.n)
        : s("circle", { "class": "vc-dot", cx: round(at[0]), cy: round(at[1]), r: DOT_RADIUS });
      var label = dot.label ? text(px(dot.labelAt[0]), py(dot.labelAt[1]), dot.label) : null;
      return [guides, mark, label];
    });
  }

  function chartNotes(spec) {
    return (spec.notes || []).map(function (note) {
      return text(px(note.at[0]), py(note.at[1]), note.text, { "class": "vc-text is-soft" });
    });
  }

  function chart(spec) {
    var svg = s("svg", {
      "class": "vc", viewBox: "0 0 " + VIEW_WIDTH + " " + (PLOT.bottom + xNameDrop(spec) + 8), role: "img", "aria-label": spec.cap
    }, [chartBands(spec), chartSpans(spec), chartAxes(spec), chartVlines(spec), chartLines(spec), chartDots(spec), chartNotes(spec)]);
    var bandKeys = (spec.bands || []).map(function (band) {
      return h("p", { "class": "vis-band" }, [h("i", {}), h("span", { text: band.label })]);
    });
    var key = spec.key ? h("ol", { "class": "vis-key" }, spec.key.map(function (line) {
      return h("li", {}, h("span", { text: line }));
    })) : null;
    return [svg, key, bandKeys];
  }

  function pair(tag, className, entry) {
    return h(tag, { "class": className }, [h("b", { text: entry[0] }), entry[1] ? h("span", { text: entry[1] }) : null]);
  }

  function placed(tag, className, column, row, children, textValue) {
    return h(tag, { "class": className, style: "grid-column:" + column + ";grid-row:" + row, text: textValue }, children);
  }

  function matrix(spec) {
    var cells = spec.cells.map(function (cell, index) {
      var node = pair("div", "vm-cell", cell);
      node.setAttribute("style", "grid-column:" + (3 + (index % 2)) + ";grid-row:" + (3 + Math.floor(index / 2)));
      return node;
    });
    return h("div", { "class": "vm" }, [
      placed("span", "vm-xname", "3 / 5", 1, null, spec.x[0]),
      placed("span", "vm-xl", 3, 2, null, spec.x[1]),
      placed("span", "vm-xl", 4, 2, null, spec.x[2]),
      placed("span", "vm-yname", 1, "3 / 5", null, spec.y[0]),
      placed("span", "vm-yl", 2, 3, null, spec.y[1]),
      placed("span", "vm-yl", 2, 4, null, spec.y[2]),
      cells
    ]);
  }

  function flow(spec) {
    var nodes = [];
    spec.steps.forEach(function (step, index) {
      if (index > 0) nodes.push(h("li", { "class": "vf-arrow", "aria-hidden": "true" }, ui.icon("next")));
      nodes.push(pair("li", "vf-step", step));
    });
    if (spec.loop) {
      nodes.push(h("li", { "class": "vf-loop" }, [ui.icon("loop"), h("span", { text: "and back to step 1" })]));
    }
    return h("ol", { "class": "vf" + (spec.steps.length > LONG_FLOW ? " is-long" : "") }, nodes);
  }

  function layers(spec) {
    var isPyramid = spec.shape === "pyramid";
    var last = Math.max(1, spec.rows.length - 1);
    var rows = spec.rows.map(function (row, index) {
      var node = pair("li", "", row);
      if (isPyramid) node.setAttribute("style", "--w:" + Math.round(PYRAMID_MIN + (100 - PYRAMID_MIN) * index / last) + "%");
      return node;
    });
    return h("ol", { "class": "vl" + (isPyramid ? "" : " is-stack") }, rows);
  }

  function tree(spec) {
    var branches = spec.branches.map(function (branch) {
      return h("li", { "class": "vt-branch" }, [
        h("b", { text: branch[0] }),
        h("ul", { "class": "vt-leaves" }, branch[1].map(function (leaf) { return h("li", { text: leaf }); }))
      ]);
    });
    return h("div", { "class": "vt" }, [
      h("p", { "class": "vt-root", text: spec.root }),
      h("span", { "class": "vt-stem", "aria-hidden": "true" }),
      h("ul", { "class": "vt-branches" }, branches)
    ]);
  }

  function compare(spec) {
    var hasRowHeads = spec.head === true || spec.cols[0] === "" || spec.cols.length > 2;
    var head = h("tr", {}, spec.cols.map(function (col) { return h("th", { scope: "col", text: col }); }));
    var body = spec.rows.map(function (row) {
      return h("tr", {}, row.map(function (cell, index) {
        return index === 0 && hasRowHeads
          ? h("th", { scope: "row", text: cell })
          : h("td", { "data-label": spec.cols[index], text: cell });
      }));
    });
    var classes = "vcmp" + (hasRowHeads && spec.cols.length > 2 ? " is-stackable" : "");
    return h("div", { "class": "v-scroll" }, h("table", { "class": classes }, [h("thead", {}, head), h("tbody", {}, body)]));
  }

  function formula(spec) {
    return h("p", { "class": "vq" }, spec.parts.map(function (part) {
      return typeof part === "string"
        ? h("span", { "class": "vq-op", text: part })
        : pair("span", "vq-part", part);
    }));
  }

  function scale(spec) {
    var dots = spec.marks.map(function (mark, index) {
      return h("i", { "class": "vs-dot", style: "--x:" + mark[0] + "%", "aria-hidden": "true", text: String(index + 1) });
    });
    var marks = spec.marks.map(function (mark) { return pair("li", "", [mark[1], mark[2]]); });
    return h("div", { "class": "vs" }, [
      h("p", { "class": "vs-ends" }, [h("span", { text: spec.ends[0] }), h("span", { text: spec.ends[1] })]),
      h("div", { "class": "vs-track" }, dots),
      h("ol", { "class": "vs-marks" }, marks)
    ]);
  }

  function forces(spec) {
    var sides = visualSpec.SIDES.map(function (side) {
      return pair("div", "vx-side vx-" + side, spec.around[side]);
    });
    return h("div", { "class": "vx" }, [sides, h("div", { "class": "vx-center" }, h("b", { text: spec.center }))]);
  }

  var DRAW = Object.freeze({
    chart: chart, matrix: matrix, flow: flow, layers: layers, tree: tree,
    compare: compare, formula: formula, scale: scale, forces: forces
  });

  /** One picture as a figure, or null when the spec is not drawable. */
  function render(spec) {
    if (visualSpec.validate(spec) !== "") return null;
    return h("figure", { "class": "vis vis-" + spec.type }, [
      spec.draw ? h("p", { "class": "vis-draw" }, [ui.icon("pencil"), h("span", { text: "Practise drawing this" })]) : null,
      h("div", { "class": "vis-body" }, DRAW[spec.type](spec)),
      h("figcaption", { "class": "vis-cap", text: spec.cap })
    ]);
  }

  ZV.visuals = Object.freeze({ render: render });
})(typeof window !== "undefined" ? window : globalThis);
