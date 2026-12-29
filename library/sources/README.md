# Source atlas — real component source from 15 public collections

This folder is the extracted third-party layer of Design Intelligence. It is not
the repo's own design system (`design-system/`), and nothing here is imported by
`design-system/` or copied into `components.html`; the Library page reads the
generated catalogue (`library/data/catalog.js` + `files-*.js` shards) to show
each entry. It holds the actual upstream files: **1,193 registry entries** and
**5,361 catalogued files** (53,294,015 bytes, about 50.8 MB) extracted from 15
public collections, with original paths, dependencies, registry entries,
source URLs and license texts. One additional file sits beside them —
`library/sources/react-bits/LICENSE.md`, the upstream React Bits license kept
with its family folders.

Open `components.html` straight from disk (`file://`) and pick this collection
(Source atlas) in the sidebar; `sources.html` is kept only as a redirect to it
that preserves hash deep links. Every card opens the Library's detail view:

- **540 entries** compile and run as live previews in the browser;
- **201 Shaders effects** show their official cover image (WebGPU shaders cannot
  run in the preview runtime);
- **452 entries** are source-only with an honest reason shown on the card —
  packages outside the runtime, non-UI library modules, oversized dependency
  closures, or the 16 preview candidates that failed the runtime probe.

Every detail view shows the actual files (file chips under Code), syntax-
highlighted source, binary previews, dependencies, provenance and license;
`#source/<site>/<slug>` (or the slug path segments) deep-links straight to it.

## Collections

| Folder | Collection | Entries | Files | Source of the files | License |
| --- | --- | ---: | ---: | --- | --- |
| `library/sources/react-bits/` | React Bits | 242 | 1,912 | Public repo `DavidHDev/react-bits`, five family folders (Animations, Backgrounds, Components, Micro, TextAnimations); each component keeps its four code variants plus `content/`, `demo/` and `usage.js` | MIT + Commons Clause v1.0 |
| `library/sources/aceternity/` | Aceternity UI | 121 | 234 | Public registry `ui.aceternity.com/r/…` (free items only), paired demo + component | Free registry, no license file |
| `library/sources/kokonut-ui/` | Kokonut UI (free) | 148 | 158 | Public registry `kokonutui.com/r/…`; 8 entries also carry shared `components/ui/button.tsx`, `card.tsx` or `textarea.tsx` from the Kokonut UI repo | MIT |
| `library/sources/cult-ui/` | Cult UI | 155 | 413 | Public registry `cult-ui.com/r/…`, components + `-demo` entries; affected entries also carry their imported shared primitives/helpers from `nolly-studio/cult-ui` (`components/ui/*`, `components/fade-in.tsx`) | MIT |
| `library/sources/bklit-ui/` | Bklit UI | 65 | 659 | Public registry `bklit.com/r/…`, charts, primitives, blocks, examples and their bundled chart internals | MIT |
| `library/sources/heroui/` | HeroUI v3 | 87 | 346 | Public repo `heroui-inc/heroui` v3 branch: `packages/react/src/components` plus matching `packages/styles/components` CSS | Apache-2.0 |
| `library/sources/fragments-ui/` | Fragments UI | 71 | 456 | Public repo `fragments-sdk/ui`: `src/components` with SCSS modules; affected entries also carry the shared `src/measurements/*` and `src/utils/isComposingEnter.ts` files they import | MIT |
| `library/sources/shaders/` | Shaders (shaders.com) | 202 | 409 | Public repo `shader-effects-inc/shaders`: shader definitions and the React `<Shader>` engine wrapper, with each effect's official `cover.jpg` | MIT |
| `library/sources/vanta/` | Vanta.js | 14 | 51 | Public repo `tengbao/vanta`: the 14 WebGL background effects and base classes | MIT |
| `library/sources/motion/` | Motion (motion.dev) | 29 | 553 | Public repo `motiondivision/motion`: source modules of motion, motion-dom, motion-utils and framer-motion grouped by folder (tests excluded) | MIT |
| `library/sources/gsap/` | GSAP | 25 | 33 | Public repo `greensock/GSAP`: core, CSSPlugin, utils and plugin source | GSAP standard "no charge" license |
| `library/sources/animejs/` | Anime.js | 17 | 72 | Public repo `juliangarnier/anime` v4 source modules | MIT |
| `library/sources/lenis/` | Lenis | 4 | 32 | Public repo `darkroomengineering/lenis`: core, react, snap and vue packages | MIT |
| `library/sources/auto-animate/` | AutoAnimate | 10 | 12 | Public repo `formkit/auto-animate`: core plugin plus framework adapters | MIT |
| `library/sources/react-three-fiber/` | React Three Fiber | 3 | 21 | Public repo `pmndrs/react-three-fiber`: `packages/fiber` source | MIT |

Totals: 15 collections, 1,193 entries, 5,361 files, 53,294,015 bytes. Refero is a
style-reference index of screenshots and publishes no component source, so it
has zero entries here; its study lives in `research/refero/`.

## What is in each folder

- `library/sources/<collection>/<entry-slug>/` holds the files of one registry
  entry or repo module. Registry files are stored under their flattened
  basenames (that is how the registries ship them); React Bits keeps its
  variant folders (`ts-default/`, `ts-tailwind/`, `tailwind/`, `content/`,
  `demo/`, `usage.js`). The upstream path of every file is recorded in
  `library/sources/index.json` (the `o` field on each file row).
- `shared/` inside an entry folder holds local modules that the entry imports
  but its registry item did not ship — for example `shared/components/ui/button.tsx`,
  `shared/components/fade-in.tsx` or `shared/src/measurements/generated.ts`.
  These files are copied verbatim from the same collection's own public repo
  (Cult UI, Kokonut UI, Fragments UI) and keep their upstream path under
  `shared/`; the index marks them with role `dependency`. There are 159 such
  files across 61 entries, so those entries are self-contained and compile
  instead of dangling on `@/components/…` imports.
- `library/sources/_licenses/` holds the saved license texts linked from each
  detail view. Aceternity has no license file to save; GSAP's entry is the
  npm `package.json` license statement because the repo carries no LICENSE
  file.
- `library/sources/_registry/` holds the registry JSON snapshots used for
  extraction (Aceternity, Bklit UI, Cult UI, Kokonut UI).
- `library/sources/index.json` is the machine index behind the catalogue:
  `meta.totals` (`entries`, `files`, `bytes`, `live`, `cover`, `none`,
  `runtimeDemoted`), `sites`, and `entries` with `id`, `site`, `name`, `slug`,
  `kind`, `category`, `description`, `deps`, `source`, `entry`, `license`,
  `files` (name `n`, original path `o`, bytes `b`, binary `bin`, role `r`),
  preview metadata (`pm` preview mode `live` / `cover` / `none`, `pr` reason,
  `pf` preview file, `pd` dependency closure, `pn` runtime needs, `pc` preview
  CSS, `shard`) and `registryDeps`.

## Licenses and excluded material

- **React Bits is not plain MIT.** Its `LICENSE.md` is MIT plus the Commons
  Clause License Condition v1.0: it forbids selling, sublicensing or
  redistributing the components themselves — alone, in a bundle or as a ported
  version. The saved text is `library/sources/_licenses/react-bits-LICENSE.md`.
  Read it before reusing anything from `library/sources/react-bits/`.
- **Aceternity** serves these components from its public registry without a
  license file. Entries are labelled "Free registry, no license file"; check the
  upstream terms before shipping them.
- **GSAP** is under its standard "no charge" license
  (https://gsap.com/standard-license), saved in
  `library/sources/_licenses/gsap-LICENSE.txt`.
- Other collections keep their MIT or Apache-2.0 texts in
  `library/sources/_licenses/`.
- **Not extracted, on purpose:** Kokonut UI Pro (paid, API-key product);
  Aceternity registry blocks that return HTTP 401 (183 at extraction time,
  paid/Pro or site-only) — nothing was bypassed; Refero publishes no code.
- No third-party code is bundled into `design-system/` or presented as this
  repo's own work.

## How live previews work

Nothing is compiled at rest; every preview is compiled in the browser from the
stored files.

1. `library/data/catalog.js` defines `window.DESIGN_SOURCE_CATALOG` (generated
   from `index.json`). `library/data/files-*.js` are 160 generated text shards
   assigned to `window.__LIB_FILES__`, loaded on demand.
2. `library/sources.js` builds the `<nav>` tree in the sidebar (Explore all →
   collections → families → item leaves), renders the Explore / collection /
   family grids, queues previews for cards near the viewport
   (IntersectionObserver, at most two active iframes) and starts an
   interactive preview when a card opens in the Detail view.
3. `library/preview/stage.js` (`window.LibStage.create`) drives one preview
   iframe: it asks `library/preview/compiler.js` for a compiled CommonJS module
   bundle (shard load, virtual file system, relative and `@/`/`~/` import
   resolution, dependency closure from `pd`, Babel standalone TSX/JSX/TS
   transform via `library/vendor/babel.min.js`, CSS extraction), then sends it
   to the iframe with `postMessage` and resolves when the iframe reports ready.
4. `library/preview/preview.html` and `library/preview/preview.js` run inside
   the iframe. They map imports through `getExternal(spec)` to pinned vendor
   bundles in `library/vendor/` — React 18 UMD, `motion-react.js`, `lucide.js`,
   `d3.js`, `utils.js` (clsx, tailwind-merge, cva, Radix Slot, use-measure,
   simplex-noise), `sonner.js`, `gsap.min.js` plus ScrollTrigger, Flip, Observer,
   Draggable, SplitText, ScrambleTextPlugin, CustomEase, and Tailwind Play CDN
   3.4.17 — render inside an error boundary and report `lib:done`. Runtime
   packages outside that set are never faked: their entries stay source-only.
   Components that need sample props to show anything meaningful get plain-data
   overrides in `library/preview/stage.js` (`PROP_OVERRIDES`); the runtime
   resolves an `__icon` prop descriptor through the icon proxy and builds
   `__previewChildren` descriptors into child elements, so no functions cross
   the `postMessage` boundary.
5. A missing parent context (for example Bklit chart parts that must render
   inside a `<LineChart>`, or a React Bits tooltip that needs its tooltip
   group) also stays source-only. These are the 16 candidates demoted after the
   headless Chrome probe: 540 of 556 static candidates render, and the 16 that
   failed are marked `pm: "none"` with the reason in `pr` ("runtime: …").

Vendored runtime files are listed in `library/vendor/` with their license texts
(`LICENSE-react.txt`, `LICENSE-motion.md`, `LICENSE-babel.txt`). Previews never
upload code anywhere; their only network access is what a demo itself requests
(for example an Aceternity demo image from `assets.aceternity.com`).

## Generated files — do not hand-edit

`library/sources/index.json`, `library/data/catalog.js`,
`library/data/patterns.js` (the 52 in-house patterns from `design-system/`) and
`library/data/files-*.js` are written by the build scripts and stay consistent
only as a set. The static markup in `components.html` falls back to the same
numbers (1,193 entries, 5,361 files, 540 live extracted previews, 15
collections, 50.8 MB, 201 cover images, plus 1,245 total entries / 592 live
previews / 16 collections in the Explore head) before scripts run; keep those
in sync when the data is regenerated. `scripts/audit.ps1` checks that these
files exist and that the page's local references resolve.

## Security note

Files under `library/sources/` are untrusted third-party code from the public
internet. Their text is escaped for display, binary assets are shown as images,
and previews only run when you open `components.html` locally and bring a card
or its Detail view into view. Do not embed the preview iframes on a public server without a
`sandbox` attribute and a proper origin; this catalogue is built for `file://`
local browsing.
