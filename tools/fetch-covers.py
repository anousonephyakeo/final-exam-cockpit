"""Dev helper, never published. Finds freely licensed photos on Wikimedia Commons for the card covers.

For every card it searches a few queries, keeps landscape JPEG photos with a free licence,
downloads 640px thumbnails into an output folder and writes candidates.json beside them.

Usage: python3 -I tools/fetch-covers.py <output-folder> [card-id ...]
"""
import json
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

API = "https://commons.wikimedia.org/w/api.php"
USER_AGENT = "StudyDeckBuilder/1.0 (educational, non-commercial)"
THUMB_WIDTH = 500  # one of Wikimedia's standard thumbnail widths
MIN_WIDTH = 1000
MIN_RATIO = 1.25
MAX_RATIO = 2.1
PER_CARD = 3
PER_QUERY = 12
PAUSE_SECONDS = 3  # one request at a time, slowly: the service throttles bursts
MAX_TRIES = 3
GIVE_UP_AFTER = 4  # consecutive refused requests
THUMB_HOST = re.compile(r"^https://(upload|thumb)\.wikimedia\.org/")
FREE_LICENCE = re.compile(r"^(cc0|cc[ -]by(-sa)?[ -]\d|public domain|pd\b)", re.IGNORECASE)

QUERIES = {
    "I-01": ["vegetable market stall", "farmers market stall produce"],
    "I-02": ["rubber bands", "elastic rubber band stretched"],
    "I-03": ["bakery oven bread loaves", "baker bread bakery"],
    "I-20": ["combine harvester wheat field", "wheat harvest grain"],
    "I-05": ["Magyar Nemzeti Bank building Budapest", "Hungarian National Bank"],
    "I-07": ["construction workers building site", "factory workers assembly"],
    "II-03": ["euro banknotes", "currency exchange booth", "world banknotes collection"],
    "II-20": ["container terminal cranes", "container port"],
    "I-04": ["signing a contract pen paper", "signature fountain pen document"],
    "I-12": ["handshake", "business handshake"],
    "II-04": ["Lady Justice statue", "scales of justice"],
    "II-16": ["closed shop shutters", "closing down sale shop window"],
    "I-17": ["round table conference room", "meeting room table chairs"],
    "I-18": ["office building glass facade", "open plan office"],
    "I-11": ["job interview", "training seminar adults classroom"],
    "II-01": ["conductor conducting orchestra", "orchestra conductor"],
    "II-02": ["rowing eight crew", "mountaineers summit"],
    "II-19": ["fork in the path forest", "crossroads signpost"],
    "II-18": ["server room data center", "data center racks"],
    "I-13": ["supermarket shelves", "supermarket aisle"],
    "I-14": ["shopping cart supermarket", "shopping basket groceries"],
    "I-15": ["archery target arrows", "dartboard darts bullseye"],
    "I-16": ["warehouse pallets forklift", "car assembly line"],
    "II-10": ["Nokia mobile phones", "vintage cell phones", "mobile phone evolution"],
    "II-11": ["price tags", "price tag shop"],
    "II-12": ["Times Square billboards", "advertising billboards street"],
    "II-17": ["container ship at sea", "trucks motorway"],
    "I-08": ["ledger book accounting", "old account book ledger"],
    "I-09": ["rusty old tractor", "old factory machine"],
    "I-10": ["stock exchange trading floor", "stock market display board"],
    "II-13": ["hourglass", "stacks of coins"],
    "I-06": ["Galton box", "bean machine probability", "dice"],
    "I-19": ["lighthouse waves storm", "lighthouse coast"],
    "II-07": ["chess pieces board", "chess game"],
    "II-08": ["binoculars", "telescope"],
    "II-09": ["aircraft cockpit instrument panel", "cockpit instruments"],
    "II-05": ["architectural blueprint drawing", "blueprint plans"],
    "II-06": ["tightrope walker", "storm clouds over sea"],
    "II-14": ["cut diamond gemstone", "workshop garage tools"],
    "II-15": ["tree rings cross section", "seedling sprout soil"],
}


def strip_tags(value):
    text = re.sub(r"<[^>]+>", "", value or "")
    return re.sub(r"\s+", " ", text).strip()[:120]


class Refused(Exception):
    """The service keeps answering 429. Stop instead of hammering it."""


refused_in_a_row = 0


def polite_open(request, timeout):
    """Open a URL, waiting as long as the server asks when it says 'too many requests'."""
    global refused_in_a_row
    for attempt in range(MAX_TRIES):
        try:
            response = urllib.request.urlopen(request, timeout=timeout)
            refused_in_a_row = 0
            return response
        except urllib.error.HTTPError as error:
            if error.code != 429:
                raise
            wait = int(error.headers.get("Retry-After") or 10) + PAUSE_SECONDS * (attempt + 1)
            print("  asked to wait", wait, "seconds", flush=True)
            time.sleep(wait)
    refused_in_a_row += 1
    if refused_in_a_row >= GIVE_UP_AFTER:
        raise Refused()
    raise RuntimeError("still refused after waiting")


def api_search(query):
    params = {
        "action": "query", "format": "json", "generator": "search", "gsrnamespace": "6",
        "gsrlimit": str(PER_QUERY), "gsrsearch": query + " filetype:bitmap",
        "prop": "imageinfo", "iiprop": "url|size|mime|extmetadata", "iiurlwidth": str(THUMB_WIDTH),
        "iiextmetadatafilter": "LicenseShortName|Artist|Restrictions",
    }
    request = urllib.request.Request(API + "?" + urllib.parse.urlencode(params), headers={"User-Agent": USER_AGENT})
    with polite_open(request, 30) as response:
        data = json.load(response)
    pages = (data.get("query") or {}).get("pages") or {}
    return sorted(pages.values(), key=lambda page: page.get("index", 0))


def candidate(page):
    info = (page.get("imageinfo") or [{}])[0]
    meta = info.get("extmetadata") or {}
    licence = strip_tags((meta.get("LicenseShortName") or {}).get("value"))
    width, height = info.get("width", 0), info.get("height", 1)
    ok = (
        info.get("mime") == "image/jpeg" and width >= MIN_WIDTH and MIN_RATIO <= width / max(1, height) <= MAX_RATIO
        and FREE_LICENCE.match(licence) and not strip_tags((meta.get("Restrictions") or {}).get("value"))
        and THUMB_HOST.match(str(info.get("thumburl", "")))
        and str(info.get("descriptionurl", "")).startswith("https://commons.wikimedia.org/")
    )
    if not ok:
        return None
    return {
        "title": page.get("title", ""), "thumb": info["thumburl"], "source": info["descriptionurl"],
        "artist": strip_tags((meta.get("Artist") or {}).get("value")) or "Unknown author", "licence": licence,
        "w": info.get("thumbwidth", THUMB_WIDTH), "h": info.get("thumbheight", 0),
    }


def download(url, target):
    request = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    with polite_open(request, 60) as response:
        target.write_bytes(response.read())


def collect(card_id, out_dir):
    found, seen = [], set()
    for query in QUERIES[card_id]:
        if len(found) >= PER_CARD:
            break
        try:
            pages = api_search(query)
        except Refused:
            raise
        except Exception as error:  # network trouble on one query must not stop the run
            print("  search failed:", query, error, flush=True)
            continue
        time.sleep(PAUSE_SECONDS)
        for page in pages:
            entry = candidate(page)
            if not entry or entry["title"] in seen or len(found) >= PER_CARD:
                continue
            seen.add(entry["title"])
            entry["file"] = "%s__%d.jpg" % (card_id, len(found))
            try:
                download(entry["thumb"], out_dir / entry["file"])
            except Refused:
                raise
            except Exception as error:
                print("  download failed:", entry["title"], error, flush=True)
                continue
            time.sleep(PAUSE_SECONDS)
            found.append(dict(entry, query=query))
    return found


def main():
    out_dir = Path(sys.argv[1])
    out_dir.mkdir(parents=True, exist_ok=True)
    wanted = sys.argv[2:] or list(QUERIES)
    index_path = out_dir / "candidates.json"
    index = json.loads(index_path.read_text()) if index_path.exists() else {}
    for card_id in wanted:
        if index.get(card_id) and not sys.argv[2:]:
            continue
        try:
            index[card_id] = collect(card_id, out_dir)
        except Refused:
            print("STOPPED: the service keeps refusing requests", flush=True)
            break
        print(card_id, len(index[card_id]), flush=True)
        index_path.write_text(json.dumps(index, indent=1))


if __name__ == "__main__":
    main()
