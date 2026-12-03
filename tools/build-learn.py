"""Dev helper, never published. Re-checks every video the search helpers proposed and writes data/learn.js.

A video is kept only if its URL has the plain watch form and YouTube's public oEmbed endpoint
answers for it. Title and channel are taken from that answer, never from the proposal file.

Usage: python3 -I tools/build-learn.py
"""
import json
import re
import time
import urllib.parse
import urllib.request
from pathlib import Path

BASE = Path(__file__).resolve().parent.parent
SOURCES = ["tools/videos-a.json", "tools/videos-b.json"]
WATCH_URL = re.compile(r"^https://www\.youtube\.com/watch\?v=[A-Za-z0-9_-]{11}$")
CARD_ID = re.compile(r"^(I|II)-\d\d$")
OEMBED = "https://www.youtube.com/oembed?format=json&url="
PAUSE_SECONDS = 0.7
MAX_PER_CARD = 2
MAX_TEXT = 110


def clean(text):
    return re.sub(r"\s+", " ", str(text or "")).strip()[:MAX_TEXT]


def confirm(url):
    """Return (title, channel) from oEmbed, or None when the video cannot be confirmed."""
    try:
        with urllib.request.urlopen(OEMBED + urllib.parse.quote(url, safe=""), timeout=30) as response:
            data = json.load(response)
    except Exception:
        return None
    title, channel = clean(data.get("title")), clean(data.get("author_name"))
    return (title, channel) if title and channel else None


def main():
    learn, dropped = {}, []
    for source in SOURCES:
        proposals = json.loads((BASE / source).read_text())
        for card_id, videos in proposals.items():
            if not CARD_ID.match(card_id) or not isinstance(videos, list):
                dropped.append((card_id, "bad entry"))
                continue
            kept = []
            for video in videos[:MAX_PER_CARD]:
                url = str((video or {}).get("url", ""))
                if not WATCH_URL.match(url):
                    dropped.append((card_id, url))
                    continue
                confirmed = confirm(url)
                time.sleep(PAUSE_SECONDS)
                if not confirmed:
                    dropped.append((card_id, url))
                    continue
                minutes = video.get("minutes")
                kept.append({
                    "url": url, "title": confirmed[0], "channel": confirmed[1],
                    "minutes": minutes if isinstance(minutes, int) and 0 < minutes <= 30 else None,
                })
                print(card_id, "|", confirmed[1], "|", confirmed[0], "|", minutes, flush=True)
            learn[card_id] = kept
    body = json.dumps(learn, indent=2, ensure_ascii=False)
    script = (
        "/* Videos to watch for each card. Built by tools/build-learn.py: every link was confirmed\n"
        "   against YouTube's public oEmbed endpoint, and titles and channels come from there. */\n"
        "(function (root) {\n  \"use strict\";\n  var DATA = (root.ZV_DATA = root.ZV_DATA || {});\n"
        "  DATA.learn = " + body.replace("\n", "\n  ") + ";\n"
        "})(typeof window !== \"undefined\" ? window : globalThis);\n"
    )
    (BASE / "data" / "learn.js").write_text(script)
    print("cards:", len(learn), "videos:", sum(len(v) for v in learn.values()), "dropped:", dropped)


if __name__ == "__main__":
    main()
