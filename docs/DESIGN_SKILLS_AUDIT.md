# ZKR Verano — Design Skills Audit

Date: 2026-12-18
Scope: skill discovery, evaluation, project-local installation and verification only.
No website code was changed in this pass.

## 1. Existing skills discovered

| Location | Result |
| --- | --- |
| Account skills (`cloud_manage_skills list`) | None. Empty list. |
| `./.freebuff/` | Only `.gitignore` and `project-id`. No skills. |
| `./.agents/skills/` | Did not exist before this pass. |
| `./.claude/skills/` | Did not exist before this pass. |
| `./.claude/`, `./.codex/`, `./.agents/`, `./skills/` | Not present in the project. |
| `~/.claude/`, `~/.codex/` (user level) | Config/session folders only. No `skills/` directory, no `SKILL.md` files. |

Conclusion: the project had zero installed skills. Nothing needed to be
overwritten. Every skill below is a new, non-conflicting install.

Tooling check: `npx skills@latest` (Vercel Labs `skills` CLI) works in this
environment. Node v24 is installed, which meets the CLI's Node 22.20+ requirement.

## 2. External sources investigated

| Source | Maintainer | Why checked | Link |
| --- | --- | --- | --- |
| `anthropics/skills` | Anthropic (official) | Official agent skills: frontend design, web app testing | https://github.com/anthropics/skills |
| `vercel-labs/agent-skills` | Vercel Labs (official) | Web Interface Guidelines review, React performance rules | https://github.com/vercel-labs/agent-skills |
| `emilkowalski/skills` | Emil Kowalski (Sonner author, ex-Vercel/Linear design engineer) | Gold-standard motion and interaction craft | https://github.com/emilkowalski/skills |
| `jakubkrehel/skills` | Jakub Krehel (design engineer) | Typography, color and accessibility review skills | https://github.com/jakubkrehel/skills |
| `TerminalSkills/skills` | TerminalSkills | Sharp (Node image processing) workflow for this stack | https://github.com/TerminalSkills/skills |
| `AgentsORG/design-engineering` | AgentsORG | Alternative design-engineering skill graph (rejected, overlaps emilkowalski) | https://github.com/agentsorg/design-engineering |
| `TheGoat395/Agent-Skills` | Community | 80-skill pack (rejected: too broad, less curated) | https://github.com/TheGoat395/Agent-Skills |
| `OpaceDigitalAgency/skills` | Agency | 3D/GSAP/motion pack (rejected: WebGL/GSAP not justified here) | https://github.com/OpaceDigitalAgency/skills |
| `jpoindexter/typography-skills` | Community | 21 typography skills (rejected: overlaps better-typography, more context load) | https://github.com/jpoindexter/typography-skills |
| `sirv/image-optimization-skill` | Sirv (vendor) | Image optimization (rejected: tied to Sirv CDN workflows) | https://github.com/sirv/image-optimization-skill |

All selected repos were inspected by listing their skills in the CLI and reading
the installed `SKILL.md` files. The CLI also ran its security audit during install;
every selected skill reported Safe / Low Risk.

## 3. Skills selected and installed (11)

Installed project-locally with the official CLI:
`npx skills@latest add <repo> --skill <name> -p -y --copy`.
Each skill is copied to `.agents/skills/<name>/` (universal location) and
`.claude/skills/<name>/`. Versions are pinned in `skills-lock.json`.

### Anthropic — `anthropics/skills`
Commit `c82f95bc9d46711013adb11f692bcd915f559ce0`

| Skill | Why selected | Where it will be used |
| --- | --- | --- |
| `frontend-design` | Core design-direction skill. Forces deliberate palette, type and layout choices instead of AI defaults, and names the generic "tells" to avoid (cream + serif, near-black + one acid accent, hairline broadsheet, identical rounded cards, uppercase eyebrows, monospace metadata, `→` links). | Creative direction (Phase 3), every page layout, type and color decision. Also used as a self-critique checklist. |
| `webapp-testing` | Browser QA workflow with Playwright (screenshots, console errors, clicks). Needed to verify the redesign visually. | Phase 8 QA. **Note:** requires Python + Playwright, which is not installed on this machine (only the Windows Store Python stub). Will be used only if Playwright can be set up; otherwise QA uses build, route smoke tests and a Node DOM harness. |

### Vercel Labs — `vercel-labs/agent-skills`
Commit `18e8440f8e9eebe072fe1617bf19af957e942a97`

| Skill | Why selected | Where it will be used |
| --- | --- | --- |
| `web-design-guidelines` | Review skill with the Web Interface Guidelines rules: accessibility, focus, forms, motion, typography, performance. Good pre-ship gate. | Phase 8 audit of every page and shared component. |
| `vercel-react-best-practices` | React performance rules (bundle size, re-renders, rendering, event listeners) from Vercel Engineering. | Component refactors, animation and player work, bundle cleanup (for example removing unused components). |

### Emil Kowalski — `emilkowalski/skills`
Commit `82d613b20ae1ef6e8c1951232d8f8edabf784f95`

| Skill | Why selected | Where it will be used |
| --- | --- | --- |
| `emil-design-eng` | Interaction craft: easing curves, durations, press and hover states, clip-path reveals, performance rules (animate transform/opacity only), reduced-motion handling. | Motion system (Phase 6), all hover/press states, reveals, mini-player and nav transitions. |
| `animate` | Step-by-step animation builder with recipes and exact values. | Builds new animations (hero entrance, image reveals, page transitions). |
| `review-animations` | Strict motion review against clear standards. | Final motion check in Phase 8. |

### Jakub Krehel — `jakubkrehel/skills`
Commit `f8457b0f6c786ae1342d20ecd85ef8e332d652a2`

| Skill | Why selected | Where it will be used |
| --- | --- | --- |
| `better-typography` | Measured typography rules: type scale, line-height by role, measure, tracking, wrapping, tabular numbers, font loading, size floors. | Typography system (Phase 5), page-level type treatment, fixes for tiny/low-contrast metadata. |
| `better-colors` | Palette generation, semantic tokens, contrast measurement. | Design tokens and per-page palettes; checking the current low-contrast text. |
| `better-accessibility` | WCAG 2.2 review of keyboard, focus, ARIA, names, motion and zoom. | Audit fixes (custom cursor, gallery viewer focus, reduced motion, contrast). |

### TerminalSkills — `TerminalSkills/skills`
Commit `7e76370418c652bea0e656b351cdc1644b446fee`

| Skill | Why selected | Where it will be used |
| --- | --- | --- |
| `sharp` | Node image pipeline with Sharp (resize, crop, WebP/AVIF, sharpening, metadata). Fits the project's Node/Vite stack and Windows (prebuilt binaries, no ImageMagick needed). | Phase 4 image work: enhance the weak JPEGs, convert to WebP/AVIF, generate resized variants, replace the 9.9 MB GIF hero. |

## 4. Skills rejected and why

| Candidate | Reason rejected |
| --- | --- |
| `web-artifacts-builder` (anthropics) | Builds single-file claude.ai HTML artifacts. Not relevant to a Vite repo. |
| `brand-guidelines`, `theme-factory` (anthropics) | Built around Anthropic brand / slides / docs. Not for a personal web brand. |
| `vercel-composition-patterns` | Useful React API patterns, but not needed for this redesign. Kept the set small. |
| `OpaceDigitalAgency/skills` (Three.js, GSAP, 3D) | The project uses React + Framer Motion + CSS. Adding WebGL/GSAP is not justified and adds risk. |
| `AgentsORG/design-engineering` | Good content, but overlaps `emil-design-eng`, `better-typography` and `better-colors`. |
| `TheGoat395/Agent-Skills` | 80 skills, mixed depth, high context cost. Quality over quantity. |
| `jpoindexter/typography-skills` | 21 overlapping skills; `better-typography` covers the needed rules more compactly. |
| `sirv/image-optimization-skill` | Focused on Sirv CDN workflows. `sharp` is the right fit for local static assets. |
| `next-dev-loop`, `deploy-to-vercel`, `vercel-optimize` | Next.js / Vercel hosting specific. This is a Vite static site. |

## 5. Installation verification

Commands run and results:

- `npx skills@latest add ... -p -y --copy` reported **Installation complete** for
  all 11 skills.
- `.agents/skills/` contains **11** folders. `.claude/skills/` contains **11**
  folders. `diff` of both directory listings: identical (in sync).
- Every folder contains a readable `SKILL.md` with valid front matter (`name:`):

| Skill | SKILL.md lines | Support files |
| --- | --- | --- |
| `animate` | 213 | RECIPES.md |
| `better-accessibility` | 131 | 7 reference files |
| `better-colors` | 86 | 7 reference files |
| `better-typography` | 156 | 7 reference files |
| `emil-design-eng` | 678 | — |
| `frontend-design` | 71 | LICENSE.txt |
| `review-animations` | 117 | STANDARDS.md |
| `sharp` | 268 | _scores.json |
| `vercel-react-best-practices` | 149 | REFERENCE.md, rules/ |
| `web-design-guidelines` | 51 | references/command.md |
| `webapp-testing` | 95 | scripts/, examples/, LICENSE.txt |

- `skills-lock.json` exists at the project root and pins source, commit and
  hash for all 11 skills. `npx skills install` can restore them.
- No pre-existing skill was overwritten (none existed).

### Environment limits found

- No browser automation tool is currently available to the agent in this session.
- Python is only the Windows Store stub, so `webapp-testing` (Playwright) cannot
  run yet. It is installed and ready if Python + Playwright are added.
- Sharp is not in `node_modules` yet. It will be added as a devDependency when
  Phase 4 (image work) starts.

## 6. How the skills will be used together

1. `frontend-design` + `emil-design-eng` → set the new creative direction and
   design system before writing code.
2. `better-typography` + `better-colors` → build the type scale and per-page
   palettes; check contrast.
3. `vercel-react-best-practices` → keep components lean; remove dead components.
4. `animate` + `review-animations` → build and then audit the motion system.
5. `sharp` → enhance and convert the existing photography.
6. `web-design-guidelines` + `better-accessibility` → final accessibility,
   UX and performance review.
7. `webapp-testing` → visual browser QA if Playwright becomes available.

Next step: resume the ZKR Verano workflow — finish the audit and creative
direction, then implement phase by phase.
