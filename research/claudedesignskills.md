# claudedesignskills — Agent Skill Packaging for 3D, Motion & Web Design

Tab: `https://github.com/freshtechbro/claudedesignskills` (plus raw
`SKILL.md` files fetched for animejs and gsap-scrolltrigger). Research date:
2026-12-25.

This repository is a **marketplace of agent skills for 3D, animation and web
design** — a direct model for how we package our own design-intelligence
system. It ships **22 individual skills** (also grouped into **5 bundles** =
27 plugin folders) with a `SKILL.md` per skill, `references/`, `scripts/` and
plugin manifests. It is MIT-licensed. Its *structure* is better than some of
its *content*: the Anime.js and GSAP skills contain outdated API examples, so
treat it as a packaging reference, not as an API source.

## Snapshot

| | |
| --- | --- |
| URL | `https://github.com/freshtechbro/claudedesignskills` |
| Count | **22 individual skills** + **5 bundles** = **27 plugin folders** |
| Format | Agent Skills (`SKILL.md` with YAML frontmatter), per-skill `references/`, `scripts/`, plugin marketplaces (`.claude-plugin/`, `MARKETPLACE.md`) |
| License | MIT |
| Quality note | Skill *shape* is exemplary; several code examples are stale (e.g. Anime.js v3 syntax, not v4) |

## What's inside — 22 skills

| Group | Skills |
| --- | --- |
| 3D engines | threejs-webgl, react-three-fiber, babylonjs-engine, aframe-webxr, playcanvas-engine |
| Motion libraries | gsap-scrolltrigger, motion-framer, animejs, react-spring-physics, lottie-animations, rive-interactive, spline-interactive |
| Scroll & page | locomotive-scroll, barba-js, scroll-reveal-libraries |
| Effects | lightweight-3d-effects, animated-component-libraries, pixijs-2d |
| 3D pipeline | blender-web-pipeline, substance-3d-texturing |
| Architecture | web3d-integration-patterns, modern-web-design |

**5 bundles:** core-3d-animation, extended-3d-scroll, animation-components,
authoring-motion, meta-skills.

## Patterns worth stealing

### Skill packaging (the main lesson)

1. **One skill = one job + one folder.** Each skill has `SKILL.md` (when to
   use, quick decisional guidance, imperative runnable examples, pitfalls)
   with supporting `references/` for depth and `scripts/` for validation. Our
   `.opencode/skills/` system copies this: short router `SKILL.md` in the
   skill folder, depth in `references/`, actual recipes in `design-system/`.
2. **Progressive disclosure.** The frontmatter description says *when* to use
   the skill; the body says *how*; details sit in linked files loaded only
   when needed. This keeps context small and the trigger reliable.
3. **Runnable, imperative examples over prose.** Every skill is written as
   "do this, not that" with copy-pasteable snippets and explicit pitfalls.
4. **Bundles for common stacks.** Meta-skills (`meta-skills`) and bundles
   (e.g. "authoring-motion" = animation authoring set) show how to group
   skills without duplicating content.
5. **A validator and marketplace metadata.** `scripts/` validate skills;
   `.claude-plugin/` + `MARKETPLACE.md` make the repo installable as a plugin
   marketplace. Our `scripts/audit.ps1` plays the validator role.

### Content lessons (what to do better)

6. **Verify API examples against the installed version.** In the captured
   skill bodies, `animejs` teaches `import anime from 'animejs'` and
   `anime({ targets, ... })` — that is **v3** syntax. Anime.js **v4** is
   named exports (`import { animate, createTimeline, stagger } from
   'animejs'`). Likewise GSAP examples reference older usage.
   **Rule for our skills:** every version-specific snippet names the version
   it was verified against and gets re-checked when the library majors.
7. **Trigger phrases in descriptions.** Each description lists the words and
   tasks that should route to the skill ("timeline animations, stagger
   effects, SVG morphing…"). That is how routing works when an agent scans
   the skill list — our descriptions do the same.

## Structure of a good SKILL.md (distilled)

```markdown
---
name: kebab-case-name
description: When to use this skill — concrete tasks, trigger words, and the
  alternatives it beats.
---

# Title
One-paragraph job of this skill.
When to use / when not to use.
## Core concepts            (with short examples)
## Recipes                  (copy-paste patterns)
## Pitfalls / performance   (what breaks in production)
## Verification checklist
```

## Use it / don't use it for

**Use it for:** designing or auditing agent skill packaging, deciding what
belongs in `SKILL.md` vs `references/` vs `scripts/`, trigger-phrase
descriptions, bundle/meta-skill organization, picking a 3D/animation
ecosystem to study.

**Don't use it for:** copying API snippets verbatim (stale versions), treating
the skill count as a quality signal, or assuming the referenced libraries are
the right choice for a given project.

## Related repo files

- `.opencode/skills/design-intelligence/SKILL.md` — our router skill; the
  other five skills and `AGENTS.md` follow the packaging rules above.
- `references/install-recipes.md` — version-checked commands.
- `research/site-matrix.md` — where each tool sits in the landscape.

## Sources

- `https://github.com/freshtechbro/claudedesignskills` — README, `LICENSE`,
  `MARKETPLACE.md`, `.claude-plugin/`, `plugins/individual/*`,
  `plugins/bundles/*` (fetched 2026-12-25)
- Raw skill bodies: animejs skill (`plugins/individual/animejs`),
  gsap-scrolltrigger skill
