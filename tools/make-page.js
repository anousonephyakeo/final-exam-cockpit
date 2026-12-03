/* Builds index.html, the page as a complete document for a plain web host, from
   tools/page-fragment.html, which is the page the way the Claude artifact publishes it.
   Usage: node tools/make-page.js */
"use strict";
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");

const base = path.join(__dirname, "..");
const fragment = fs.readFileSync(path.join(__dirname, "page-fragment.html"), "utf8");

const BODY_START = "<header class=\"bar\">";
const ARTIFACT_ONLY = /<meta name="claude:[^>]*>\n?/g;

/* Scripts and pictures only from this site; fonts from Google Fonts; sync calls only to Firestore. */
const POLICY = [
  "default-src 'none'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src https://fonts.gstatic.com",
  "img-src 'self' data:",
  "connect-src https://firestore.googleapis.com",
  "base-uri 'none'",
  "form-action 'none'"
].join("; ");

const ICON = "data:image/svg+xml," + encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'>" +
  "<rect x='6' y='3' width='20' height='26' rx='4' fill='#f5b83d' stroke='#1a1a1a' stroke-width='2.5'/>" +
  "<path d='M16 10l2 4.2 4.5.6-3.3 3.1.8 4.5-4-2.2-4 2.2.8-4.5-3.3-3.1 4.5-.6z' fill='#1a1a1a'/></svg>"
);

/* Each local script and stylesheet carries a mark made from its content, so a browser never
   mixes a new file with an old cached one after an update. */
const LOCAL_FILE = /(src|href)="((?:js|css|data)\/[\w.-]+)"/g;
const MARK_LENGTH = 10;
function withMark(match, attribute, file) {
  const mark = crypto.createHash("sha256").update(fs.readFileSync(path.join(base, file))).digest("hex").slice(0, MARK_LENGTH);
  return attribute + "=\"" + file + "?v=" + mark + "\"";
}

const cut = fragment.indexOf(BODY_START);
if (cut < 0) throw new Error("page-fragment.html has no header to split on");
const head = fragment.slice(0, cut).replace(ARTIFACT_ONLY, "").replace(LOCAL_FILE, withMark).trim();
const body = fragment.slice(cut).replace(LOCAL_FILE, withMark).trim();

const page = [
  "<!doctype html>",
  "<html lang=\"en\">",
  "<head>",
  "<meta charset=\"utf-8\">",
  "<meta name=\"viewport\" content=\"width=device-width,initial-scale=1,viewport-fit=cover\">",
  "<meta http-equiv=\"Content-Security-Policy\" content=\"" + POLICY + "\">",
  "<meta name=\"referrer\" content=\"no-referrer\">",
  "<meta name=\"robots\" content=\"noindex\">",
  "<meta name=\"description\" content=\"A study deck for an oral business exam: 40 cards, one guided step at a time.\">",
  "<link rel=\"icon\" href=\"" + ICON + "\">",
  "<style>:root{color-scheme:light;box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);" +
    "padding-bottom:env(safe-area-inset-bottom,0px)}img{max-width:100%}[hidden]{display:none!important}</style>",
  head,
  "</head>",
  "<body>",
  body,
  "</body>",
  "</html>",
  ""
].join("\n");

fs.writeFileSync(path.join(base, "index.html"), page);
process.stdout.write("index.html written\n");
