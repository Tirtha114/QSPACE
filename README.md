# QSpace (web)

QSpace is a library and laboratory for quantum physics: 139 chapters from complex numbers to quantum
materials and particles, and 142 hands-on labs with 3D benches. This repository is its web version, built with
[Astro](https://astro.build), [KaTeX](https://katex.org) and [three.js](https://threejs.org).

**Read it here: https://tirtha114.github.io/QSPACE/**

It began as a Streamlit app. All of its labs now run here, in the browser.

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
| `src/data/parts.json`, `src/data/labs.json` | The ten parts, their chapters, and every lab (generated) |
| `src/layouts/` | Page shell (`Base`) and the chapter page (`ChapterLayout`) |
| `src/components/` | Callouts, figures, glossary terms and the labs |
| `src/labs/registry.ts` | Which labs run in the browser; any other lab links to classic QSpace |
| `src/labs/live/` | One file per lab: its physics, controls and charts |
| `src/labs/scenes/` | 3D apparatus shown above a lab's controls, one file per scene |
| `src/labs/kit.ts`, `gl.ts`, `bench.ts` | Building blocks: controls and charts, the shared WebGL renderer, and the parts for 3D scenes |
| `src/labs/holo.ts` | The projection table: a 3D bench for labs without a scene of their own, made from their charts |
| `src/labs/state.ts`, `src/scripts/labtools.ts` | Guided tours, challenges, notebook and links to a setting, for every lab |
| `src/data/guides/` | One guide per lab: a question, a tour and challenges |
| `src/data/learn/` | Quiz, worked example, needs, leads and story of each chapter |
| `src/data/{glossary,formulas,paths,people,lessons,lang}` | Study pages, lesson plans, and the pages in Hindi, Bengali and Odia |
| `src/figures/` | The figures in the chapters |
| `src/scripts/` | Search, progress, notes, quizzes, and shared physics code (e.g. exact hydrogen orbitals) |
| `tools/export_streamlit.py` | Regenerates the chapters and data files from the Streamlit repo |

## Adding a chapter that exists only here

Write `src/content/chapters/<part>/<slug>.md`, describe it in `src/data/web-chapters.json`, and run
`python tools/add_web_chapters.py`. Then add its entry in `src/data/learn/<part>.ts` and check the numbers with
`node tools/check_learn.mjs`.

## Updating the content from the Streamlit app

```bash
python tools/export_streamlit.py "<path to the Streamlit repo>"
```

It rewrites every generated chapter and data file, turns italic chapter and lab names into links,
and leaves hand-made `.mdx` chapters alone.

## Adding a lab that exists only here

1. Write `src/labs/live/<id>.ts`, exporting `mount(root)`. The building blocks are in `src/labs/kit.ts`; shared physics is
   in `solid.ts`, `chem.ts`, `qm.ts` and `qft.ts` next to it.
2. Describe it in `src/data/web-labs.json` (title, one line, icon, host chapters).
3. Run `python tools/add_web_labs.py`. Regenerating the chapters keeps these labs.
4. Add its guide in `src/data/guides/<part>.ts`: a question, a tour of three to five steps, and one or two challenges.

## Giving a lab a 3D bench

1. Write `src/labs/scenes/<name>.ts`, exporting `build(b, state)`. `b` is a `Bench` (see `bench.ts`): it has the optical table, lasers,
   magnets, coils, detectors, meters, beams, sparks and name tags. Return `{ update(state), tick(t, dt) }`.
2. In the lab, call `const rig = bench(panel, () => import("../scenes/<name>"), state, { title, line })` and then `rig.set({ … })`
   whenever the numbers change. The scene must show the numbers the lab computes, never invented ones.

Colours: labs name colours for paper (`C.cyan` and so on). `scr()` in `kit.ts` turns them into colours for the dark screens.
Scenes load only when they come near the window, and a browser without WebGL simply does not show them.
