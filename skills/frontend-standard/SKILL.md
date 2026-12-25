---
name: frontend-standard
description: Inácio's frontend standard for React (Vite + TS + Tailwind v4 + TanStack) products: how to give a product its own visual identity and keep it, design tokens, typography, colour with fixed meanings, screen skeleton, the craft floor every screen meets (control and data states, fields, type finish, hardening), the ceiling above it (skeleton, dominant element, signature objects, motion material, own icons), ready-to-copy guard tests, the tells of generated UI, interface copy, motion, accessibility (WCAG 2.2 AA), performance budgets, CSS traps, how to critique and audit a screen, and the lint and tests that guarantee each rule. Use when creating or redesigning screens, critiquing, auditing or polishing a frontend, defining or changing a visual identity, adding a new screen or component to a project that follows this standard, reviewing frontend quality, or when the user says "padrão de front", "aplica o padrão de front", "deixa com a cara do crivo", "melhora o visual". Works with project-standard, which owns the repository, CI and backend.
---

# Frontend standard

Extracted from nine specs and about 160 commits of Crivo's `web/`, then checked against primary
sources (WCAG 2.2, web.dev, framework docs). Crivo is the living reference, not the template: **its
rules are general, its look is not.** Do not copy the exam-sheet identity into another product.

This skill owns how screens are designed and built. `project-standard` owns folders above `web/`,
Makefile, CI, Docker and the backend contract. It also repeats the frontend basics (stack, eslint, test
setup) so that it works alone. Where the two disagree on a frontend subject, this skill wins, and a rule
kept in both is changed in both.

## Principles

1. **A rule without a guarantee does not exist.** Each rule below names its lint, test or design
   constraint. A design rule that cannot be checked by a machine is written in the identity spec and
   reviewed on the running app.
2. **Identity lives in the skeleton, not in the ornaments.** Crivo restyled the same dashboard skeleton
   three times (specs 13, 18, 19) before spec 20 changed the skeleton itself. If the layout of a screen
   could belong to any admin panel, a new palette will not fix it.
3. **Every visual element has one meaning.** A colour, a mark or a motion says one thing across the whole
   product. If it means nothing, it is decoration, and it needs a reason to stay.
4. **Boldness has a budget.** One dominant element per screen, one solid main action, the alarm colour
   only for what needs action now. The rest stays quiet so these can speak.
5. **The verdict comes from the running app.** Design decisions are judged by the user on the real
   screen, on one pilot screen, before they spread. See `references/process.md`. Before the user sees
   it, a reviewer in fresh context has already caught the defects (`references/review.md`).
6. **Fixed mechanics, free identity.** The table below separates them.
7. **A floor under everything.** The craft floor (`references/craft.md`) holds on every screen of every
   identity: eight states per control, four per data region, no layout animation, the browser's own
   surfaces themed. Above it the identity is free, but the tells of `references/identity.md` are refused
   unless the identity spec keeps one on purpose.
8. **A ceiling over the floor.** The floor makes a screen correct, not specific. Every identity produces the
   thirteen deliverables of `references/ceiling.md` in its own material: a skeleton, one dominant element per
   screen, two layers of text, signature objects, a motion material, own icons, designed rows and the rest.
   Removing tells is not a design: a screen with no tells and no ceiling is still generic.
9. **No identity spec, no screen.** A project without an identity spec stops before its first screen change
   and runs `references/process.md`. A port of an old page, a spec that says "keep the current look" and an
   identity described in one line all count as having none: the old look is evidence for the brief, not a
   spec.

## What is fixed and what each project decides

| Fixed in every project | Decided per project, in its identity spec |
|---|---|
| The token system and its naming roles | The palette and how many inks it has |
| Two themes, each designed on its own | What the dark theme is (Crivo: a chalkboard) |
| A type scale of about five sizes, tabular figures; no Inter in a new project | The typefaces (the user picks them on a real screen) |
| One root skeleton component per screen, enforced by a test | What that skeleton is (Crivo: a printed document) |
| Motion rules: what may animate, reduced motion, tokens | How much motion exists, and its material |
| Accessibility (`references/accessibility.md`) | Nothing: this is not negotiable by identity |
| Performance budgets, 250 KB gzip of initial JS (`references/performance.md`) | Nothing, unless the spec justifies a change |
| The stack, the module boundaries, the shared states | Which objects, mascots or signatures exist |

## Reference map

| Subject | File |
|---|---|
| Creating or changing an identity, the pilot, reverting, working with agents | [references/process.md](references/process.md) |
| Concept, skeleton, colour meanings, type, budgets, components, the tells | [references/identity.md](references/identity.md) |
| The floor every screen meets: states, fields, type finish, surfaces, layout, hardening | [references/craft.md](references/craft.md) |
| The ceiling: the thirteen deliverables above the floor, and the smells of a missing identity | [references/ceiling.md](references/ceiling.md) |
| Buttons, errors, empty states, confirmations, toasts, the generated voice | [references/copy.md](references/copy.md) |
| Modes, looking in batches, the fresh-context reviewer, critique, audit scores | [references/review.md](references/review.md) |
| Tokens, Tailwind v4 and the CSS traps already paid for | [references/tokens-and-css.md](references/tokens-and-css.md) |
| Motion, sound, vibration | [references/motion.md](references/motion.md) |
| WCAG 2.2 AA in a React SPA | [references/accessibility.md](references/accessibility.md) |
| Loading, bundle, navigation feel, screen state | [references/performance.md](references/performance.md) |
| Which lint or test guarantees what | [references/guarantees.md](references/guarantees.md) |
| What Crivo itself does not meet yet | [references/gaps.md](references/gaps.md) |
| Where the recommendations came from, and how solid they are | [references/sources.md](references/sources.md) |

Ready to copy:
- [templates/identity-spec.md](templates/identity-spec.md), the skeleton of a project's identity spec;
- [templates/tests/](templates/tests/), the guard tests, copied into `web/tests/` in the commit that builds the
  primitives: `css.ts` (the helper, to `tests/helpers/`), `craft-floor.test.ts`, `keyframes.test.ts`,
  `focus-outline.test.ts` and `skeleton.test.ts`. Each has a few lists marked `PROJECT` to fill; nothing else
  changes. Do not describe these tests in a spec and rewrite them: copy them.

## How to use it

**First, always: is there an identity spec?** Look in `specs/` for a visual identity spec with the sections of
`templates/identity-spec.md`, section 10 included. If there is none (principle 9), the task becomes "new
identity" below, whatever was asked, and the user is told so in one line. A small fix to one control may go in
first; nothing that adds or rearranges a screen does.

**New screen in a project with an identity.** Read the project's latest identity spec, the most
similar existing screen and `references/craft.md`. Reuse the skeleton, shared states and tokens. Start at
390 px. Draw every state, not only the full one. Add the route to the e2e list. Look at it rendered, at
390 px and on the desktop, in both themes. Run the project's frontend check.

**New identity or redesign.** Follow `references/process.md`: brief, concept, identity spec answering the
thirteen items of `references/ceiling.md`, primitives and the guard tests from `templates/tests/`, pilot screen,
verdict, then area by area. Do not start by restyling, and do not start by fixing tells.

**Review or audit.** Follow `references/review.md`: the five scores with P0 to P3 findings, or a table
*rule → met / missing / diverges* from the checklist below, with evidence (file, measurement). Show it
before changing anything. Floor fixes may go straight in; a tell the identity uses everywhere is the
user's call on the pilot (`references/process.md`).

## Checklist

**Identity**
- [ ] an identity spec states the concept, the skeleton, what each colour means and what is forbidden
- [ ] the concept changes the layout of the screens, not only their surface
- [ ] each screen renders exactly one root skeleton, and a test counts it
- [ ] one solid main action per screen; the alarm colour has a written budget
- [ ] colour never carries meaning alone: an icon, text or mark goes with it
- [ ] a warning sits on the thing it is about, with its action; a list of warnings is only an index
- [ ] no tell from `identity.md` unless the identity spec keeps it, with its reason

**Ceiling** (`references/ceiling.md`)
- [ ] the identity spec answers the thirteen deliverables in its section 10
- [ ] a root skeleton with five to seven primitives; `Card`/`PageHeader` blocked in screens by lint
- [ ] one dominant element per screen, with its meaning beside it and the main action under it
- [ ] the user's values set apart from the printed labels (two layers of text)
- [ ] three to five signature objects, each showing data
- [ ] a motion material with three or more primitives and `--motion-*` tokens
- [ ] own icon set; navigation grouped, with states, at most 56 px tall on the phone
- [ ] one stylesheet per area; no screen with more than seven controls open at once
- [ ] `skeleton.test.ts`, `craft-floor.test.ts`, `keyframes.test.ts`, `focus-outline.test.ts` copied and green

**Craft floor**
- [ ] every control has default, hover, focus, active, disabled, loading, error and success
- [ ] every region that loads data draws loading, empty, error and full; empty states tell first use,
      no results and filters apart
- [ ] fields: constant border width, ring as `outline`, 16 px on the phone, label above, error by the field
- [ ] headings balance, running text `pretty`, 45 to 75 characters a line, three weights at most
- [ ] border or shadow per surface, one radius per level, z-index from a scale, dark elevation by lightness
- [ ] `overflow-x: clip` on `html` and `body`, no `100vw` box, overlays escape their containers
- [ ] selection, caret, `accent-color`, scrollbar and `color-scheme` themed
- [ ] the screen survives long and empty values, a thousand rows, 200% zoom, every error status, a
      double submit and an interrupted drag

**Tokens and CSS**
- [ ] colour only through tokens with a value in each theme; lint blocks raw colours elsewhere
- [ ] each theme designed on its own; a contrast test over text and control pairs runs on both
- [ ] no `text-white` over a colour: an `on-*` token
- [ ] a type scale of tokens, tabular figures where numbers are compared
- [ ] a stylesheet per area; composition classes in `@layer components`
- [ ] grid tracks with `minmax(0, 1fr)`; container queries for parts placed in variable columns
- [ ] `100dvh`, never `100vh`; every screen starts at 390 px

**Copy**
- [ ] buttons carry a verb; confirmations name the action; undo where the action can be undone
- [ ] errors say what failed and what to do; no generic "algo deu errado" where the cause is known
- [ ] a toast only for a failure or an effect the user cannot see

**Motion**
- [ ] durations and easings are tokens, mirrored in one TS file
- [ ] no `transition: all`; the forbidden properties hold for transitions too
- [ ] only `transform`, `opacity` and SVG stroke dashes animate; a test parses every `@keyframes`
- [ ] `prefers-reduced-motion` gives an instant swap, including motion driven by JavaScript timers
- [ ] nothing loops except loading; no motion blocks the next key
- [ ] sound and vibration off until the user turns them on

**Accessibility**
- [ ] axe in the e2e over every route, in both themes
- [ ] route change moves focus and updates `document.title`; a skip link exists
- [ ] focus outline solid, at least 2 px and 3:1 in both themes, never hidden by a sticky bar
- [ ] pointer targets at least 24×24 CSS px, 44 px for the main touch actions
- [ ] everything works by keyboard; dialogs trap and return focus; live regions for async results

**Performance**
- [ ] routes split; initial JS at most 250 KB gzip, or CI fails
- [ ] only the font axes and subsets in use are loaded
- [ ] LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1 at the 75th percentile, measured in the field
- [ ] client navigation, prefetch on intent, neighbours warmed where the next step is obvious
- [ ] reloading any screen rebuilds its state from the server

**Code and tests**
- [ ] everything in the frontend checklist of `project-standard`
- [ ] `getByRole` first in screen tests; test ids only as the last resort
- [ ] a whole-screen test for each screen with logic; a visual fix comes with a test or an e2e assertion
- [ ] new route in the e2e list, new main path in a flow
- [ ] removed design pieces leave with their components, CSS and motion
- [ ] a new screen or redesign went through the fresh-context review before the user saw it, with a Specificity
      score of 3 or more against a Crivo screenshot

## When the user asks to change the standard

Change the skill and the project in the same pass, as `project-standard` describes. A rule that the
project does not meet yet goes into `references/gaps.md`.
