# Guarantees: which machine checks what

| Rule | Guarantee | In Crivo |
|---|---|---|
| Module boundaries | eslint `no-restricted-imports` | yes |
| Component at most 100 lines, file at most 300 | eslint `max-lines-per-function`, `max-lines` | yes |
| Colour only by token | `no-restricted-syntax`, raw colour allowed in one file | yes |
| Numbers and dates formatted in one place | `no-restricted-syntax` on `toLocaleString` | yes |
| Keyboard listened to in one place | `no-restricted-syntax` on `addEventListener("keydown")` | yes |
| A route reads its own params | `no-restricted-syntax` on `useParams({...})` | yes |
| Effects list their dependencies | `react-hooks/exhaustive-deps` as an error | yes |
| One root skeleton per screen | `no-restricted-imports` + `expectOneDocument()` | yes |
| The ceiling exists: identity spec with section 10, skeleton with five primitives, no `Card` in screens, own icons, motion primitives and tokens, one stylesheet per area | `templates/tests/skeleton.test.ts` | partly (no spec section 10) |
| API types not written by hand | generated file, CI fails on a diff | yes |
| API errors readable | single `readProblem()`, client and screen tests | yes |
| Every route opens | e2e over a list compared with the router | yes |
| No horizontal overflow at 390×844 | e2e `scrollWidth > innerWidth` | yes |
| Main paths work | Playwright flows | yes |
| A warning sits on its thing, with its action | whole-screen test with `within(row)` | yes |
| Coverage | Vitest floor of 60% | yes |
| Sound off by default, reduced motion | one test per area | yes |
| No accessibility violation | axe over every route, both themes | yes |
| Text pairs have contrast | unit test over the theme blocks | yes |
| Only cheap properties animate | a script parses `@keyframes` and allows a list | yes |
| No `transition: all`, no transition of a layout property | a test over the CSS and the class strings (`craft-floor.test.ts`) | yes |
| No box sized by `100vw`; `overflow-x: clip` on `html` and `body`, `hidden` nowhere | same test | yes |
| No side stripe on a rounded box | same test, over class strings | yes |
| Text fields at 16 px on the phone | same test, over the shared `Input` and every call site that passes a size | yes |
| Every z-index from the layer scale | same test, over the class strings and inline styles | no (ResumeAI: yes) |
| An irreversible action asks in the product's own dialog, never `window.confirm` or `alert` | same test, plus a screen test that cancels and one that confirms | no (ResumeAI: yes) |
| A select is the native element underneath | same test, over the shared `Select` | no (ResumeAI: yes) |
| No label in tracked capitals; stamps and seals listed with a reason | same test, over the CSS rules and class strings | yes |
| No middle dot as a separator; data formats listed with a reason | same test, over the source | yes |
| Every control has its eight states, every data region its four | review on the running app (`review.md`) | no machine check |
| Bundle under budget | CI script over `dist/` (`make orcamento`) | yes |
| Focus moves on navigation | flow test | yes |
| Screens do not regress visually | Playwright `toHaveScreenshot` for the skeletons | no, optional, see below |

## The templates

`templates/tests/` holds these guards ready to copy, generalised from Crivo and ResumeAI: `css.ts` (the file
readers), `craft-floor.test.ts` (transitions, `100vw`, overflow, side stripes, capitals, middle dots, 16 px
fields, layer scale, own dialog, native select, browser surfaces), `keyframes.test.ts`, `focus-outline.test.ts`
and `skeleton.test.ts`. Copy them; fill the lists marked `PROJECT`; fix what they find. A project that writes
its own narrower versions (three cases in a `ui-guards.test.ts`) has not met these rows.

## Screen tests

- Query priority follows Testing Library: role, label, text, and test ids only when nothing else fits.
- `getByLabel` matches a substring in Playwright and Testing Library alike: an `aria-label` that repeats
  another field's label ("Pesquisar por cargo ou empresa" beside a field "Empresa") breaks the locator of
  that field. Name a control by its own action, or match with `exact: true`.
- A guard that scans source for class maps or attributes reads the source without its comments: a comment
  that quotes a rule (`craft.md: "native select…"`) matches a regex like `md:\s*"`.
- Testing Library turns a no-break space in the page into a plain one before matching, so text with a
  number and its unit ("2.5 s") is matched by a regex with `\s`, never `\u00a0`.
- A source scan of JSX attributes runs to the next `<`, never the next `>`: an arrow function in a handler
  (`onChange={(e) => …}`) writes a `>` and hides the `className` after it.
- `renderScreen` mounts the real router with `createAppRouter`; `fakeApi` answers 404 naming the missing
  route.
- With lazy routes, `renderScreen` waits for the router to go idle: returning when `main` exists, before
  the chunk loads, makes tests fail at random.
- A visual bug that a test can describe (a class, a data attribute, an overflow) comes with that test.
  One that only the eyes can catch comes with a note in the commit.

## Visual regression

Playwright baselines depend on OS, browser version and even the hardware, and the docs ask to generate
and compare them in the same environment. Worth it only if it runs in a pinned image, on a few screens
(the shell, one screen per skeleton), with animations off and dynamic areas hidden. Not over all routes:
every identity change would rewrite the baselines, and people stop reading the diffs.
