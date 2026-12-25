# Identity: what makes a product look like itself

## The skeleton

Each screen is one instance of the product's own root component, not a page title over a stack of cards.

- One root per route. Secondary information goes inside it (a column, the margin, the foot), not into
  another box.
- The header of the screen says what this thing is. No grey subtitle explaining the screen.
- A small set of primitives builds every screen. In Crivo: `Document`, `DocumentHeader`, `Field`, `Rule`,
  `Columns`, `Margin`, `DocumentFoot`.
- `Card` and `PageHeader` survive only for floating surfaces (modal, drawer) and internal tools. Admin is
  a tool and may look like one.
- No card inside a card.

Guarantee: `no-restricted-imports` for the generic pieces (the `skeleton` group of `project-standard`'s
`lint-and-types.md`), `skeleton.test.ts` from `templates/tests/`, and `expectOneDocument()` (or the project's
equivalent) in each whole-screen test. A reuse rule that *requires* `<Card>` in screens is the opposite of this
one; `Card` is the class of a floating surface.

## Layers

Decide which layers exist and who produces each. Crivo has two: the printed layer (the printer: type,
numbering, rules, columns) and the handwritten layer (someone's gesture: the student's pen, the
corrector's pen). Objects sit on the sheet or on its edge, never as boxes beside it. Asking "who put this
here?" is a good test for any element in any identity.

## Colour with meaning

Write a table of colour → meaning. A colour used against its meaning is a bug: the confidence selector
in green, amber and red read as a verdict, so it became pen blue (`9221a72`).

| Role | Crivo | Rule |
|---|---|---|
| the user's own marks | blue pen | selection, active navigation, what they did |
| brand and main action | green | one solid block per screen |
| alarm | correction red | only what needs action now; a past mistake in a list is neutral |
| emphasis | highlighter | only where the user or the moment earns it |

- State that does not change what the user does is plain text. Metadata never becomes a badge.
- A badge is a stamp of state: it appears only when it changes what the user does next.
- Each figure has one encoding. Not a circle, a badge and a ruler for the same rate.
- Colour is never alone: an icon, a word or a mark says the same thing.

## A warning sits on what it is about

People read what is close together as one group, so position already says which thing a warning is
about. A warning gathered in a list of its own makes the user carry the name to another place and find the
thing again; the system knew the link and handed the work over.

- A warning, an error or a "needs review" state is printed on the thing it is about: the row, the field,
  the item, the number. An error of a form field is next to that field.
- The action that resolves it is there too, so it is fixed from where it was read.
- A summary of warnings may still exist, but only as an index: each entry takes the user to the thing
  (opens its group, scrolls, moves focus) instead of describing where to go.
- The same goes for a count that asks for action: the way to act sits beside the count.
- What fires the warning does not change when it moves; only where it is shown does.

Guarantee: the whole-screen test finds the warning inside the thing's row (`within(row)`) and uses its
action from there, and clicks an index entry and checks that focus lands on the thing.

## Type

- About five sizes as tokens. Fixed, not per screen. Crivo: small, body, heading, title, figure.
- A display face for titles and the numbers that are the point of a block; a neutral text face for
  interface and long reading.
- Numbers that are compared use tabular figures.
- Prefer cutting text to shrinking it: what is not worth reading at body size goes away.
- No all-caps label with an icon over every block. An overtitle only says what the title does not.
- Body size is settled on the running app. Theory said 16 px; the user chose 15 px.

## Generic look to avoid

Recurring signs of a template, in the community guides and in Crivo's own history: identical rounded
cards in a grid, four KPI tiles on top, a purple gradient, an icon list as an admin sidebar, a pill badge
on every row, small grey text everywhere, a dark theme that is the light one inverted, an entrance
animation on everything.

**The tells.** Each of these reads as generated at a glance. A tell is refused by default. An identity
may keep one only on purpose: its identity spec names the tell, says what it means in the product's
material, and where it appears. Without that line, it goes.

| Tell | Instead |
|---|---|
| A small label in tracked capitals above a heading or as a table head, tag or nav link (the "eyebrow") | open with the heading itself; labels in the text face a step smaller, sentence case, untracked |
| Metadata joined by middle dots (`A · B · C`) as the default separator | a line break, columns, a hairline; one dot in a byline is fine |
| An arrow glued to a link or button label (`Ver mais →`); a decorative status dot before a label | a verb as the label; a dot only when it shows a live state |
| One word of a heading set apart by colour, weight, italic or a highlight | the whole heading one way; stress from a line break or a second line |
| Gradient text; a purple-to-blue or cyan-on-dark gradient anywhere | solid ink; weight or size for emphasis |
| Glass and blur as decoration; glowing halos; mesh blobs behind text | a solid surface; depth from lightness and offset shadows. Blur is fine where it has a job (a sticky bar over scrolling content) |
| A coloured bar down one side of a rounded box | a full border, a tint or a leading icon (`craft.md`) |
| An icon inside a coloured circle or rounded tile above every heading | the icon inline with its text, or none |
| A card inside a card; one container recipe on everything | one containment layer; the surface ladder (`craft.md`) |
| Hero-metric template: a big number, a small label, supporting stats in tiles | the figure where it does work, with what it means beside it |
| Section numbers (`01`, `02`) that carry no sequence | nothing; a real `<ol>` when the order matters |
| Monospace as a "technical" costume on labels | mono only for code, keys and measurements |
| An emoji or a Unicode glyph standing in for an icon | the project's own icon set |
| A framework's default palette (Tailwind indigo-500, slate-900) as the brand | a palette mixed for the product, in OKLCH |
| A modal for a task that needs neither interruption nor protected focus | inline editing or disclosure |
| A celebratory toast for an effect already on screen | silent success; the result is the feedback (`copy.md`) |
| Invented numbers, testimonials or logos | the real figure, or nothing |

Crivo had the first two everywhere (about 20 tracked-caps labels and 35 dotted meta lines) as part of
its printed form. Shown side by side on a before-and-after page, the user judged the plain version better
(spec 31): labels went to the text face in sentence case, facts are joined by a comma, a colon or
parentheses, and only the stamps and seals kept their capitals, listed with a reason in the guard test.
A stamp, a seal or a wordmark is an object with capitals of its own, not a label.

**No Inter in a new project.** The same goes for the other faces those guides name as worn out: Roboto,
Arial, Poppins, Montserrat, Space Grotesk, Playfair Display and DM Serif Display. Crivo keeps Fraunces +
Inter as its own decision, an exception that does not spread. A text face may be quiet, but it is chosen
for the product, not left as the default.

## Own components, on purpose

- Icons drawn in the project: one grid, one stroke width, a common prefix. No icon library means the
  icons match the identity and the bundle stays small.
- Charts drawn in the project when the identity needs them to be part of it. A value is written beside
  the mark, so no series lives on colour alone.
- Headless libraries only for behaviour that is hard to get right (focus trap, Esc): Radix under `Modal`
  and `Drawer`, no visuals from it.
- Shared states are part of the identity: `<QueryView>` for loading, error and data; an empty state says
  what to do next; an error shows the API's `detail` and a retry; the 404 and the route error are designed
  screens. They speak in the product's voice.
- `Button` is `type="button"` by default; submit declares it.

## Phone

- Every screen is born at 390 px and grows.
- Desktop and phone have the same map.
- A single floating element per screen, and it knows about the fixed footer through a shared CSS variable.
- In a focused task (an exam), the bottom bar leaves.
- Truncate only with an ellipsis and a `title`.
