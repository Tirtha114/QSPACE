"""Add the chapters that exist only on this web site to the generated data.

Usage:  python tools/add_web_chapters.py        (export_streamlit.py runs it before add_web_labs.py)

src/data/web-chapters.json lists new parts and, for each new chapter, its part, its file name and its place ("at", from 1).
The chapter itself is src/content/chapters/<part>/<slug>.md, with title and summary in its header. This script puts
the chapters into parts.json and renumbers the "order:" line of every chapter of a changed part. Running it twice changes nothing.
"""
import json
import re
from pathlib import Path

SITE = Path(__file__).resolve().parent.parent
DATA, PAGES = SITE / "src" / "data", SITE / "src" / "content" / "chapters"
parts = json.loads((DATA / "parts.json").read_text(encoding="utf-8"))
web = json.loads((DATA / "web-chapters.json").read_text(encoding="utf-8"))
by_key = {p["key"]: p for p in parts}

for p in web["parts"]:
    if p["key"] in by_key:
        by_key[p["key"]].update(p)
    else:
        by_key[p["key"]] = {**p, "chapters": []}
        parts.append(by_key[p["key"]])

for w in web["chapters"]:
    text = (PAGES / w["part"] / f"{w['slug']}.md").read_text(encoding="utf-8")
    field = lambda k: json.loads(re.search(rf"^{k}: (.*)$", text, re.M).group(1))
    part = by_key[w["part"]]
    part["chapters"] = [c for c in part["chapters"] if c["slug"] != w["slug"]]
    part["chapters"].insert(w["at"] - 1, {"slug": w["slug"], "title": field("title"), "key": field("key"), "summary": field("summary"),
                                          "labs": field("labs"), "url": f"/{w['part']}/{w['slug']}/"})

for key in {w["part"] for w in web["chapters"]}:
    for i, c in enumerate(by_key[key]["chapters"], 1):
        for ext in (".mdx", ".md"):
            page = PAGES / key / (c["slug"] + ext)
            if page.exists():
                old = page.read_text(encoding="utf-8")
                new = re.sub(r"^order: \d+$", f"order: {i}", old, count=1, flags=re.M)
                if new != old:
                    page.write_text(new, encoding="utf-8", newline="\n")

(DATA / "parts.json").write_text(json.dumps(parts, ensure_ascii=False, indent=1), encoding="utf-8", newline="\n")
print(f"web-only chapters: {len(web['chapters'])}   chapters in all: {sum(len(p['chapters']) for p in parts)}")
