"""Export the QSpace library from the Streamlit app into this web site.

Usage:  python tools/export_streamlit.py "<path to the Streamlit repo>"

Writes
  src/content/chapters/<part>/<chapter>.md   one Markdown file per chapter (KaTeX-ready)
  src/data/parts.json                        the nine parts and their chapters, in order
  src/data/labs.json                         every lab: names, icon, which chapters host it
and then adds the web-only chapters and labs back with add_web_chapters.py and add_web_labs.py.

A chapter that already has a hand-made .mdx file is left alone: the .mdx wins.
Re-run it whenever the Streamlit content changes; it is idempotent.
"""
import contextlib
import io
import json
import os
import re
import runpy
import sys

OLD = os.path.abspath(sys.argv[1])
SITE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LIVE = "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/"

# Load PARTS, TOPICS, EXPERIMENTS and LABS by running the top of app.py (everything before the page chrome).
os.chdir(OLD)
sys.path.insert(0, OLD)
src = open(os.path.join(OLD, "app.py"), encoding="utf-8").read()
head = src.split("# Chrome")[0].replace("inject_css()", "")
ns = {"__file__": os.path.join(OLD, "app.py"), "__name__": "qspace_export"}
with contextlib.redirect_stdout(io.StringIO()), contextlib.redirect_stderr(io.StringIO()):
    exec(compile(head, "app_head", "exec"), ns)
PARTS, TOPICS, EXPERIMENTS, LABS = ns["PARTS"], ns["TOPICS"], ns["EXPERIMENTS"], ns["LABS"]
slug, nice, ROMAN, SHORT = ns["slug"], ns["nice"], ns["ROMAN"], ns["SHORT"]
PART_HUES, glyph = ns["PART_HUES"], ns["glyph"]

# ---- ids and urls -------------------------------------------------------------------------------
part_of = {t: p for p, (_, _, ts) in PARTS.items() for t in ts}
chapter_url = {t: f"/{PARTS[part_of[t]][0]}/{slug(t)}/" for t in part_of}

lab_id = {}
for fn in EXPERIMENTS:
    lid = fn.__name__
    if lid in lab_id.values():
        lid = f"{fn.__module__}_{fn.__name__}"
    lab_id[fn] = lid
hosts = {fn: [t for t, fns in LABS.items() if fn in fns and t in part_of] for fn in EXPERIMENTS}
lab_url = {}
for fn, (title, name, line, g) in EXPERIMENTS.items():
    if hosts[fn]:
        lab_url[name] = f"{chapter_url[hosts[fn][0]]}#lab-{lab_id[fn]}"

# names that may appear in italics in the text and should become links
link_to = {}
for t, u in chapter_url.items():
    link_to[t] = u
    link_to[nice(t)] = u
for name, u in lab_url.items():
    link_to.setdefault(name, u)


def link_refs(text: str) -> str:
    """*Chapter Title* → a link to that chapter; *Lab name* → a link to that lab. Maths is never touched."""
    def rep(m):
        inner = m.group(1).strip()
        return f"[*{inner}*]({link_to[inner]})" if inner in link_to else m.group(0)
    return re.sub(r"(?<![\w*\\$])\*([^*\n$]{2,90}?)\*(?![\w*])", rep, text)


def fix_display(text: str) -> str:
    """One-line $$…$$ becomes a fenced display block that remark-math understands."""
    out = []
    for line in text.strip("\n").split("\n"):
        m = re.match(r"^\s*\$\$(.+)\$\$\s*([.,;:]?)\s*$", line)
        if m:
            out += ["", "$$", m.group(1).strip() + (r"\," + m.group(2) if m.group(2) else ""), "$$", ""]
        else:
            out.append(line)
    return re.sub(r"\n{3,}", "\n\n", "\n".join(out))


def yaml_str(v) -> str:
    return json.dumps(v, ensure_ascii=False)  # JSON is valid YAML


# ---- write chapters -----------------------------------------------------------------------------
out_dir = os.path.join(SITE, "src", "content", "chapters")
written, kept = 0, 0
parts_json = []
for pi, (part, (key, blurb, topics)) in enumerate(PARTS.items()):
    pdir = os.path.join(out_dir, key)
    os.makedirs(pdir, exist_ok=True)
    chapters = []
    for ci, t in enumerate(topics):
        d = TOPICS[t]
        s = slug(t)
        labs_here = [lab_id[fn] for fn in LABS.get(t, []) if fn in lab_id]
        chapters.append({"slug": s, "title": nice(t), "key": t, "summary": d.get("summary", ""),
                         "labs": labs_here, "url": chapter_url[t]})
        if os.path.exists(os.path.join(pdir, s + ".mdx")):
            kept += 1
            continue
        body = []
        for title, raw in d["sections"]:
            body.append(f"## {title}\n\n{link_refs(fix_display(raw))}\n")
        if d.get("takeaways"):
            items = "\n".join(f"{i + 1}. {link_refs(x)}" for i, x in enumerate(d["takeaways"]))
            body.append(f'<div class="takeaways">\n<h6>Key takeaways</h6>\n\n{items}\n\n</div>\n')
        words = sum(len(raw.split()) for _, raw in d["sections"])
        fm = [
            "---",
            f"title: {yaml_str(nice(t))}",
            f"key: {yaml_str(t)}",
            f"part: {yaml_str(key)}",
            f"order: {ci + 1}",
            f"summary: {yaml_str(d.get('summary', ''))}",
            f"plain: {yaml_str(d.get('plain', ''))}",
            f"refs: {yaml_str(list(d.get('refs', [])))}",
            f"labs: {yaml_str(labs_here)}",
            f"minutes: {max(4, round(words / 150))}",
            f"classic: {yaml_str(LIVE + '?t=' + s)}",
            "---",
            "",
        ]
        with open(os.path.join(pdir, s + ".md"), "w", encoding="utf-8", newline="\n") as f:
            f.write("\n".join(fm) + "\n".join(body))
        written += 1
    parts_json.append({"key": key, "title": part, "short": SHORT.get(part, part), "roman": ROMAN[pi],
                       "hue": PART_HUES[pi], "blurb": blurb, "chapters": chapters})

# ---- data files ---------------------------------------------------------------------------------
data_dir = os.path.join(SITE, "src", "data")
os.makedirs(data_dir, exist_ok=True)
with open(os.path.join(data_dir, "parts.json"), "w", encoding="utf-8", newline="\n") as f:
    json.dump(parts_json, f, ensure_ascii=False, indent=1)

labs_json = []
for fn, (title, name, line, g) in EXPERIMENTS.items():
    if not hosts[fn]:
        continue
    home = hosts[fn][0]
    hp = part_of[home]
    hue = PART_HUES[list(PARTS).index(hp)]
    labs_json.append({"id": lab_id[fn], "title": title, "name": name, "line": line, "hue": hue,
                      "part": PARTS[hp][0], "partTitle": hp, "icon": glyph(g, hue),
                      "home": {"title": nice(home), "url": chapter_url[home]},
                      "hosts": [chapter_url[t] for t in hosts[fn]],
                      "classic": f"{LIVE}?t={slug(home)}#experiment"})
with open(os.path.join(data_dir, "labs.json"), "w", encoding="utf-8", newline="\n") as f:
    json.dump(labs_json, f, ensure_ascii=False, indent=1)

n_ch = sum(len(p["chapters"]) for p in parts_json)
print(f"parts: {len(parts_json)}   chapters: {n_ch} ({written} written, {kept} hand-made kept)   labs: {len(labs_json)}")

# labs that exist only on the web site are listed in src/data/web-labs.json: put them back in
runpy.run_path(os.path.join(SITE, "tools", "add_web_chapters.py"))
runpy.run_path(os.path.join(SITE, "tools", "add_web_labs.py"))
