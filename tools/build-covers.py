"""Dev helper, never published. Two jobs for the card photos.

  sheet <raw-folder>            write <raw-folder>/sheet.html, a contact sheet of every candidate
  build <raw-folder> <picks>    resize the picked candidates into img/ and write data/covers.js
                                <picks> is a JSON file: {"I-01": {"pick": 0, "alt": "...", "hook": "..."}, ...}

Usage: python3 -I tools/build-covers.py sheet|build ...
"""
import html
import json
import re
import subprocess
import sys
from pathlib import Path

BASE = Path(__file__).resolve().parent.parent
WIDTH = 480
JPEG_QUALITY = "50"
CARD_ID = re.compile(r"^(I|II)-\d\d$")


def sheet(raw):
    index = json.loads((raw / "candidates.json").read_text())
    cells = []
    for card_id, found in index.items():
        shots = "".join(
            '<figure><img src="%s" alt=""><figcaption>#%d %s</figcaption></figure>'
            % (html.escape(entry["file"]), number, html.escape(entry["licence"]))
            for number, entry in enumerate(found)
        )
        cells.append("<section><h2>%s</h2><div>%s</div></section>" % (html.escape(card_id), shots or "none"))
    page = (
        "<!doctype html><meta charset=utf8><style>body{margin:8px;font:12px sans-serif;display:grid;"
        "grid-template-columns:1fr 1fr;gap:6px 14px}h2{margin:0;font-size:14px}section>div{display:flex;gap:4px}"
        "figure{margin:0;flex:1}img{width:100%;aspect-ratio:16/9;object-fit:cover;display:block}</style>"
        + "".join(cells)
    )
    (raw / "sheet.html").write_text(page)
    print("sheet written:", len(cells), "cards")


def pixel_size(path):
    out = subprocess.run(["sips", "-g", "pixelWidth", "-g", "pixelHeight", str(path)], capture_output=True, text=True, check=True).stdout
    width = int(re.search(r"pixelWidth: (\d+)", out).group(1))
    height = int(re.search(r"pixelHeight: (\d+)", out).group(1))
    return width, height


def build(raw, picks_path):
    index = json.loads((raw / "candidates.json").read_text())
    picks = json.loads(Path(picks_path).read_text())
    out_dir = BASE / "img"
    out_dir.mkdir(exist_ok=True)
    covers = {}
    for card_id, choice in picks.items():
        if not CARD_ID.match(card_id):
            raise SystemExit("bad card id " + card_id)
        entry = index[card_id][choice["pick"]]
        target = out_dir / (card_id + ".jpg")
        subprocess.run(
            ["sips", "-s", "format", "jpeg", "-s", "formatOptions", JPEG_QUALITY, "--resampleWidth", str(WIDTH),
             str(raw / entry["file"]), "--out", str(target)],
            capture_output=True, check=True,
        )
        width, height = pixel_size(target)
        covers[card_id] = {
            "src": "img/" + card_id + ".jpg", "w": width, "h": height,
            "alt": choice["alt"], "hook": choice["hook"],
            "by": choice.get("by") or entry["artist"], "licence": entry["licence"], "source": entry["source"],
        }
    body = json.dumps(covers, indent=2, ensure_ascii=False).replace("\n", "\n  ")
    (BASE / "data" / "covers.js").write_text(
        "/* The photo on each card: where it sits, what it shows, the line that ties it to the idea,\n"
        "   and who made it. Built by tools/build-covers.py from Wikimedia Commons metadata. */\n"
        "(function (root) {\n  \"use strict\";\n  var DATA = (root.ZV_DATA = root.ZV_DATA || {});\n"
        "  DATA.covers = " + body + ";\n"
        "})(typeof window !== \"undefined\" ? window : globalThis);\n"
    )
    total = sum((out_dir / (card_id + ".jpg")).stat().st_size for card_id in covers)
    print("covers:", len(covers), "total kB:", round(total / 1024))


def main():
    command, raw = sys.argv[1], Path(sys.argv[2])
    if command == "sheet":
        sheet(raw)
    elif command == "build":
        build(raw, sys.argv[3])
    else:
        raise SystemExit("unknown command " + command)


if __name__ == "__main__":
    main()
