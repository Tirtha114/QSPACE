# QSpace (web)

QSpace is a library and laboratory for quantum physics: 129 chapters from complex numbers to quantum
materials, and 110 hands-on labs. This repository is its web version, built with
[Astro](https://astro.build), [KaTeX](https://katex.org) and [three.js](https://threejs.org).

**Read it here: https://tirtha114.github.io/QSPACE/**

It replaces the original Streamlit app, which stays live until every lab has been moved here.

## Run it

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # static site in dist/
```

## Publish it

Push to `main`. GitHub builds the site, puts the finished pages on the `gh-pages` branch and publishes them
within a few minutes. If a build fails, the live site stays as it was and the log is on the `build-log` branch.

## How it is organised

| Path | What lives there |
| --- | --- |
| `src/content/chapters/<part>/<chapter>.md` | Chapter text, generated from the Streamlit app (do not edit by hand) |
| `src/content/chapters/<part>/<chapter>.mdx` | Hand-made chapters with figures and components; an `.mdx` replaces the generated `.md` |
| `src/data/parts.json`, `src/data/labs.json` | The nine parts, their chapters, and every lab (generated) |
| `src/layouts/` | Page shell (`Base`) and the chapter page (`ChapterLayout`) |
| `src/components/` | Callouts, figures, glossary terms and the labs |
| `src/labs/registry.ts` | Which labs run in the browser; any other lab links to classic QSpace |
| `src/scripts/` | Shared physics code (e.g. exact hydrogen orbitals) |
| `tools/export_streamlit.py` | Regenerates the chapters and data files from the Streamlit repo |

## Updating the content from the Streamlit app

```bash
python tools/export_streamlit.py "<path to the Streamlit repo>"
```

It rewrites every generated chapter and data file, turns italic chapter and lab names into links,
and leaves hand-made `.mdx` chapters alone.

## Moving a lab to the browser

1. Write it as an Astro component in `src/components/` (TypeScript in a `<script>` tag).
2. Add it to `PORTED` in `src/labs/registry.ts` under the lab's id (see `src/data/labs.json`).

The chapter that hosts it, the lab bench and the home page pick it up automatically.

## Adding a lab that exists only here

1. Write `src/labs/live/<id>.ts`, exporting `mount(root)`. The building blocks are in `src/labs/kit.ts`; shared physics is
   in `solid.ts`, `chem.ts`, `qm.ts` and `qft.ts` next to it.
2. Describe it in `src/data/web-labs.json` (title, one line, icon, host chapters).
3. Run `python tools/add_web_labs.py`. Regenerating the chapters keeps these labs.
