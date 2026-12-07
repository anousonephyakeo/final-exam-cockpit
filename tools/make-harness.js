/* Dev helper. Wraps tools/page-fragment.html in the artifact skeleton and adds test hooks:
     ?theme=dark|light      force a theme
     ?seed=mid|fresh        write demo progress before the app starts
     ?click=sel|sel         click these selectors in order after load
     ?gallery=1..4          replace the view with a quarter of all pictures
     ?scroll=N              scroll down N pixels at the end
     ?into=sel              scroll this element to the middle of the window at the end
     ?type=sel=text         put text into a field before the clicks
     ?sync=1                pretend a sync database is set up (requests stay in memory)
     ?rand=0.05             make every random draw the same, so a quick-fire round can be repeated
   Usage: node tools/make-harness.js */
"use strict";
const fs = require("fs");
const path = require("path");

const base = path.join(__dirname, "..");
const page = fs.readFileSync(path.join(__dirname, "page-fragment.html"), "utf8");

const SKELETON_HEAD = "<!doctype html><html><head><meta charset=utf8>" +
  "<meta name=viewport content=\"width=device-width,initial-scale=1,viewport-fit=cover\">" +
  "<style>:root{color-scheme:light;box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);" +
  "padding-bottom:env(safe-area-inset-bottom,0px)}body{margin:0;padding:0;font:14px -apple-system,sans-serif;" +
  "background:#fff;color:#000}img{max-width:100%}[hidden]{display:none!important}</style></head><body>\n";

const BEFORE = `<script>
(function () {
  var q = new URLSearchParams(location.search);
  window.addEventListener("error", function (e) {
    var box = document.createElement("pre");
    box.setAttribute("style", "position:fixed;top:0;left:0;z-index:99;margin:0;padding:6px;background:#fff;color:#c00;font:12px monospace");
    box.textContent = "JS ERROR: " + e.message + " @" + String(e.filename || "").split("/").pop() + ":" + e.lineno;
    document.body.appendChild(box);
  });
  if (q.get("theme")) document.documentElement.setAttribute("data-theme", q.get("theme"));
  if (q.get("rand")) {
    var fixed = Number(q.get("rand"));
    Math.random = function () { return fixed; };
  }
  var seed = q.get("seed");
  if (!seed) return;
  function iso(offset) {
    var d = new Date(); d.setDate(d.getDate() + offset);
    var p = function (n) { return n < 10 ? "0" + n : "" + n; };
    return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate());
  }
  var state = { v: 1, items: {}, days: {} };
  if (seed === "mid") {
    var rec = function (lvl, n, box, first, last, due, m) {
      return { lvl: lvl, n: n, box: box, pb: Math.max(0, box - 1), first: iso(first), last: iso(last), due: due === null ? "" : iso(due), t: 1000 + n, m: m || [] };
    };
    state.items["I-01"] = rec(3, 3, 3, -6, -1, 6);
    state.items["I-02"] = rec(3, 2, 2, -5, -3, 0);
    state.items["I-03"] = rec(2, 2, 1, -4, -2, 0, [2, 4]);
    state.items["I-20"] = rec(1, 1, 0, -1, -1, 0, [0, 1, 3]);
    state.items["I-05"] = rec(3, 1, 1, -1, -1, 0);
    state.items["I-07"] = rec(3, 4, 3, -9, -2, 5);
    state.items["II-03"] = rec(3, 2, 2, -3, -1, 2);
    state.items["II-20"] = { lvl: 2, n: 0, box: 0, pb: 0, first: "", last: "", due: "", t: 5, m: [] };
    state.days[iso(-1)] = 3; state.days[iso(-2)] = 2; state.days[iso(-3)] = 2; state.days[iso(-4)] = 1;
  }
  try { localStorage.setItem("zv-cockpit-progress-v1", JSON.stringify(state)); } catch (e) {}
})();
</script>
`;

const AFTER = `<script>
(function () {
  var q = new URLSearchParams(location.search);
  function gallery(part) {
    var ZV = window.ZV, DATA = window.ZV_DATA, h = ZV.ui.h;
    var view = document.getElementById("view");
    var grid = h("div", { style: "display:grid;grid-template-columns:repeat(auto-fill,minmax(20rem,1fr));gap:16px;align-items:start" });
    var rooms = DATA.rooms.filter(function (room) { return Math.ceil(room.n / 2.5) === part; });
    rooms.forEach(function (room) {
      room.items.forEach(function (id) {
        DATA.visuals[id].forEach(function (spec, i) {
          var fig = ZV.visuals.render(spec);
          var box = h("div", { "class": "suit-" + room.act, style: "display:grid;gap:4px" }, [h("b", { text: id + " #" + (i + 1) + " " + spec.type }), fig || h("p", { text: "INVALID" })]);
          grid.appendChild(box);
        });
      });
    });
    view.replaceChildren(grid);
  }
  window.addEventListener("load", function () {
    if (q.get("gallery")) gallery(Number(q.get("gallery")));
    var typed = (q.get("type") || "").split("=");
    var field = typed.length === 2 ? document.querySelector(typed[0]) : null;
    if (field) field.value = typed[1];
    var clicks = (q.get("click") || "").split("|").filter(Boolean);
    clicks.forEach(function (sel, i) {
      setTimeout(function () { var el = document.querySelector(sel); if (el) el.click(); else console.log("no match: " + sel); }, 150 + i * 150);
    });
    var y = Number(q.get("scroll") || 0);
    if (y) setTimeout(function () { window.scrollTo(0, y); }, 250 + clicks.length * 150);
    var into = q.get("into");
    if (into) setTimeout(function () {
      var target = document.querySelector(into);
      if (target) target.scrollIntoView({ block: "center" });
    }, 300 + clicks.length * 150);
  });
})();
</script>
`;

const marker = "<script src=\"data/rooms.js\"></script>";
if (page.indexOf(marker) < 0) throw new Error("page-fragment.html has no data/rooms.js script tag");

/* With ?sync=1 the page believes a database exists. The fake keeps documents in sessionStorage
   so they survive the reload that follows a new code, and nothing leaves the machine. */
const FAKE_SYNC = `<script>
(function () {
  if (!new URLSearchParams(location.search).get("sync")) return;
  window.ZV_SYNC = { projectId: "demo", apiKey: "demo" };
  window.fetch = function (url, options) {
    var key = "fake:" + url;
    if (options && options.method === "PATCH") {
      sessionStorage.setItem(key, options.body);
      return Promise.resolve({ ok: true, status: 200, json: function () { return Promise.resolve({}); } });
    }
    var body = sessionStorage.getItem(key);
    return Promise.resolve({ ok: Boolean(body), status: body ? 200 : 404, json: function () { return Promise.resolve(JSON.parse(body)); } });
  };
})();
</script>
`;
const remoteTag = "<script src=\"js/remote.js\"></script>";
if (page.indexOf(remoteTag) < 0) throw new Error("page-fragment.html has no js/remote.js script tag");
/* A new mark on every build, so a browser never mixes fresh files with ones it kept from before. */
const stamp = Date.now().toString(36);
const body = page.replace(marker, BEFORE + marker).replace(remoteTag, FAKE_SYNC + remoteTag)
  .replace(/((?:src|href)="(?:js|css|data)\/[^"?]+)"/g, "$1?t=" + stamp + "\"");
fs.writeFileSync(path.join(base, "harness.html"), SKELETON_HEAD + body + AFTER + "</body></html>\n");
process.stdout.write("harness.html written\n");
