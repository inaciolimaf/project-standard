# Ceiling: what a screen has above the floor

The craft floor (`craft.md`) makes a screen correct. It does not make it look like a product. A frontend
can pass every item of the floor, fix every tell of `identity.md`, and still read as a form any agency would
ship. The Ensaio (prova-pratica-seduc-ce) did exactly that in December 2026: a 55-finding audit fixed, every
tell removed, and the result was a stack of identical rounded cards with pill tabs, because removing what is
generic puts nothing specific in its place.

This file lists what Crivo has above the floor, stated as **deliverables every identity must produce in its
own material**. They are not Crivo's look: the exam sheet, the pen blue and the highlighter stay Crivo's. What
travels is the *kind* of thing each one is. The identity spec names how the project answers each item
(`templates/identity-spec.md`, section 10). An item may be answered "none, because…" only for a reason the
user would accept; "the old page did not have it" is not one.

Reference of the level (not of the look): Crivo's screenshots in `crivo/prints/3-estrutura/depois/`
(`hoje-desktop.png` above all). The fresh-context reviewer looks at one of them beside the new screen when it
scores Specificity (`review.md`).

## The deliverables

| # | Deliverable | What it is | In Crivo | Machine check |
|---|---|---|---|---|
| 1 | **Concept** | a real object or situation the user knows, that changes the layout of at least three screens | the printed exam sheet | spec section present (`skeleton.test.ts`) |
| 2 | **Skeleton** | one root component per route plus five to seven primitives that build every screen; `Card` and `PageHeader` blocked in screens | `Document`, `DocumentHeader`, `Field`, `Rule`, `Columns`, `Margin`, `DocumentFoot` | `skeleton.test.ts`, lint, one-root count in each screen test |
| 3 | **One dominant element** | per screen, one figure or phrase at the largest size in the display face, with what it means beside it and the main action right under it | "16 questões" over a highlighter stroke, a sentence explaining it, "Começar" | review |
| 4 | **Two layers of text** | what the system prints and what the user (or the moment) wrote, set apart by face, style or ink, so a value never looks like a label | labels in the text face; the user's values in the display italic, in pen blue, over a rule ("Meta *4/20*") | review |
| 5 | **Signature objects** | three to five objects from the concept, each showing data and meaning one thing, placed on the skeleton (never stickers beside it) | answered-question bubbles, the week strip with today circled, the dotted ruler that fills as a subject is studied, the perforated mission slip, the coin | named in the spec; review |
| 6 | **Motion material** | how things move, named after the concept; at least three primitives; `--motion-*` tokens; each state change of the main path has its moment | ink and paper: `Handwrite`, `InkStroke`, `Marks`, `Odometer`; 90 keyframes | `keyframes.test.ts` (count and properties), `skeleton.test.ts` |
| 7 | **Own icons** | one grid, one stroke width, drawn for the product; every navigation item and main action has one | `components/icons/` with five files by family | `skeleton.test.ts` |
| 8 | **Navigation as part of the product** | grouped by what the user does, with each item's state printed beside it, the person at the foot, collapsing on the phone; on the phone the top bar is at most 56 px | sidebar in "Estudar / Plano / Você", "desligado" beside the optional tools, avatar and coins at the foot | review; e2e measures the bar height at 390 px |
| 9 | **Rows designed as rows** | a list item has its number or mark, its title, a second muted line of facts, a measure and the figure at the right in tabular digits; its action is the row or one quiet control | "Assuntos de hoje": 01–04, title, "23,5% da prova, você acerta ~13%", ruler, "5 questões" | review |
| 10 | **A foot** | instructions and secondary actions written as a sentence with links, at the end of the root, not as more buttons | "Também dá para ligar horas de estudo, edital… Agora não" | review |
| 11 | **Type with a figure size** | about five sizes as tokens, the largest for figures; the display face used for figures and the user's values, not only for headings; three families at most, mono counted | Fraunces for figures, titles and values; Inter for the interface | review; tokens in `styles.css` |
| 12 | **Area stylesheets** | `styles.css` holds tokens and base; each area has its own `styles/<area>.css` with its composition classes | 18 area files, about 7,500 lines | `skeleton.test.ts` |
| 13 | **Long tasks broken into steps** | a screen with more than seven controls visible at once becomes steps on the same root (one open at a time, the rest summarised in a line), never one long scroll of fields | the mock exam and the notice review take one step at a time | review; cognitive load in `review.md` |

## Smells that the ceiling is missing

Any of these on a product with five or more screens means the identity was never built, whatever the audit
says. Stop and run `process.md` before fixing details.

- No identity spec, or one line in another spec ("keep the old look").
- `Card` (or a `rounded-xl border` class) as the outer box of a screen; screens that are a heading plus a
  stack of boxes.
- One stylesheet of a few hundred lines for the whole product.
- Zero `@keyframes`, or only a spinner.
- No icon folder; navigation and buttons with words only.
- Every element of a screen at the same weight; nothing would survive the squint test (`review.md`).
- The main colour used for the main action, the selected tab and every link at once.
- Disabled buttons as the loudest thing on screen.

## How it is applied to an existing product

This is a redesign (`review.md`, "Refine or redesign"): keep the content, the behaviour and the copy, replace
the skeleton. Follow `process.md`: the identity spec answers the thirteen items, the primitives are built and
committed first, one pilot screen goes through the fresh-context review, then area by area. The guard tests in
`templates/tests/` are copied in the same commit as the primitives, so every later commit is held to them.
