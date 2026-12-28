"""Add the labs that exist only on this web site to the generated data.

Usage:  python tools/add_web_labs.py        (export_streamlit.py runs it at the end as well)

src/data/web-labs.json lists them: id, title, name, line, icon (HUE stands for the colour of the part) and
"hosts", the chapters that show the lab, home chapter first. "first": true puts it before the chapter's other labs.
The code of each lab is src/labs/live/<id>.ts. This script updates labs.json, parts.json and the "labs:" line
of each host chapter. Running it twice changes nothing.
"""
import json
import re
from pathlib import Path

SITE = Path(__file__).resolve().parent.parent
DATA = SITE / "src" / "data"


def load(name):
    return json.loads((DATA / name).read_text(encoding="utf-8"))


def save(name, value):
    (DATA / name).write_text(json.dumps(value, ensure_ascii=False, indent=1), encoding="utf-8", newline="\n")


parts, labs, web = load("parts.json"), load("labs.json"), load("web-labs.json")
chapters = {c["url"]: (p, c) for p in parts for c in p["chapters"]}
position = {lab["id"]: i for i, lab in enumerate(labs)}

for w in web:
    if not (SITE / "src" / "labs" / "live" / f"{w['id']}.ts").exists():
        raise SystemExit(f"{w['id']}: src/labs/live/{w['id']}.ts is missing")
    part, home = chapters[w["hosts"][0]]
    entry = {"id": w["id"], "title": w["title"], "name": w["name"], "line": w["line"], "hue": part["hue"],
             "part": part["key"], "partTitle": part["title"],
             "icon": "<svg class='glyph' viewBox='0 0 64 64' fill='none' stroke='#1b1f24' stroke-width='1.5' stroke-linecap='round' "
                     "stroke-linejoin='round' xmlns='http://www.w3.org/2000/svg'>" + w["icon"].replace("HUE", part["hue"]) + "</svg>",
             "home": {"title": home["title"], "url": home["url"]}, "hosts": w["hosts"]}
    if w["id"] in position:
        labs[position[w["id"]]] = entry
    else:
        position[w["id"]] = len(labs)
        labs.append(entry)
    for url in w["hosts"]:
        part, chapter = chapters[url]
        if w["id"] not in chapter["labs"]:
            chapter["labs"].insert(0 if w.get("first") else len(chapter["labs"]), w["id"])
        for ext in (".mdx", ".md"):
            page = SITE / "src" / "content" / "chapters" / part["key"] / (chapter["slug"] + ext)
            if page.exists():
                text = page.read_text(encoding="utf-8")
                new = re.sub(r"^labs: .*$", lambda _: "labs: " + json.dumps(chapter["labs"]), text, count=1, flags=re.M)
                if new != text:
                    page.write_text(new, encoding="utf-8", newline="\n")

save("labs.json", labs)
save("parts.json", parts)
print(f"web-only labs: {len(web)}   labs in all: {len(labs)}")
