# Craft floor

The finish that separates a made screen from a generated one. None of it is identity: every product meets
it, whatever it looks like. Most of it came from two community design skills (Hallmark and Impeccable,
see `sources.md`) and was kept where it agreed with WCAG, the browser docs or Crivo's own history.

Read it before any edit to a screen, even a small one. The items marked **test** have a mechanical
guarantee (`guarantees.md`); the others are checked on the running app (`review.md`).

## Controls: eight states

Every interactive element has all of these. One missing means the control is not finished.

| State | Treatment |
|---|---|
| Default | the base style |
| Hover | one signal only (a colour step, a 1 px lift or a border step), inside `@media (hover: hover)` (Tailwind 4 does it; Tailwind 3 needs `future.hoverOnlyWhenSupported`); never on something that is not interactive |
| Focus | the ring, at once (`:focus-visible`, `outline`, never a fade-in) |
| Active | one step darker or a 1 px press |
| Disabled | three channels together: reduced opacity, `cursor: not-allowed`, and the native `disabled` (or `aria-disabled` where it must stay focusable). Near the user's attention, it says why |
| Loading | progress inside the control; the label stays readable and the width does not jump; disabled while the request runs, which also stops a double submit |
| Error | the error colour on the edge, the message, `aria-invalid`; never colour alone |
| Success | the result itself, from the server's answer; nothing printed where no request was made |

- One solid primary style per screen; two filled buttons side by side is one too many. A dialog counts as
  its own screen.
- Two button sizes at most. An input beside a button has the button's height.
- Destructive actions take the secondary style unless deleting is the screen's one job.

## Fields

- **The border never changes width.** State moves to colour, background or `outline`; a transparent
  outline at rest so the ring appears without a shift. The ring is an `outline`, never a border.
- **16 px text on the phone** (`text-base`, smaller from `sm:` up). iOS Safari zooms the whole page into a
  focused field set under 16 px. A size passed to the shared field at a call site replaces the base through
  `tailwind-merge`, so it follows the same rule (`text-base sm:text-sm`, not `text-sm`); where lint allows
  only type tokens, a `field` token holds the 16 px. **test**, over the shared field and every call site
  (Inkstave's search fields sat at 13 px behind a correct `Input`)
- A visible label above every field. A placeholder shows a format, never the instruction.
- Helper and error share one line under the field, with `min-height: 1lh` reserved, so the error does not
  push the form down.
- Validate on blur once the field was touched, then on every input. Submit stays enabled until the request
  starts; a failed submit moves focus to the first invalid field. Paste is never blocked.
- `name`, `autocomplete`, the right `type` and `inputmode` on every field.
- Native `select`, checkbox and radio underneath whenever they exist; `accent-color` is the cheap correct
  styling. A custom select keeps the native keyboard (arrows, Home/End, letters, Esc).

## Regions that load data: four states

Loading, empty, error and full. A screen that only draws the full state has drawn a quarter of itself.

- **Loading:** a skeleton in the shape of what is coming, where that shape is known; a spinner only inside
  a button, and only after 150 to 300 ms.
- **Empty:** tells first use, no results, filters that hide everything and no permission apart. Each says
  what belongs here and offers the one action that fills it. Never a bare "nothing here".
- **Error:** what failed, what to do, and a retry. The rest of the screen keeps working: one failed region
  does not blank the page.
- In Crivo this is `<QueryView>` plus the empty states of each screen.

## Type finish

- `text-wrap: balance` on headings, `pretty` on running text, set once in the base layer. **test** (Crivo)
- Running text at 45 to 75 characters a line; a table or a dense panel may run wider.
- Tabular figures wherever numbers are compared (`identity.md`).
- Three weights at most in running use.
- A heading has more space above it than below it, so it belongs to what it heads.
- Curly quotes, a true ellipsis (`…`), a non-breaking space between a number and its unit.
- Heading levels step one at a time; one `h1` per screen.
- Text that strains is a bug: running text under 12 px, functional text under 11 px, multi-line text with
  a line height under 1.3.

## Surfaces and depth

- **The surface ladder:** whitespace, then a hairline, then a tinted well, then a card. Climb only as high
  as the content needs; a card is for content that is independently interactive or of another kind.
- Border or shadow on one surface, never both (a hairline under a wide soft shadow is a template tell).
- One radius per nesting level; an inner radius is the outer one minus the padding between them.
- A shadow has an offset and a blur; a zero-offset coloured glow is decoration.
- A layer scale of z-index tokens (base, raised, dropdown, sticky, modal, toast, tooltip), not numbers per
  component. A menu or tooltip portalled to `body` from inside a dialog needs its layer above the modal's,
  or it opens under the overlay. **test** Two `position: sticky; top: 0` in the same scroll is a bug: the second offsets by the first.
- In the dark theme, elevation is lightness: a raised surface is lighter than its ground, and drop shadows
  mostly go away. A saturated accent loses some chroma and gains some lightness, or it glares.

## Layout mechanics

- `overflow-x: clip` on `html` and `body`, never `hidden`: `hidden` makes a scroll container and breaks
  `position: sticky` below it. **test**
- Never size a box by `100vw`: it counts the scrollbar, so the page scrolls sideways on the desktop. A
  fixed box uses `100%`, which is the viewport. **test**
- Grid tracks at `minmax(0, 1fr)`; a flex child that must shrink takes `min-width: 0`, an icon
  `flex-shrink: 0` (`tokens-and-css.md`).
- An overlay escapes its container: a dropdown inside an `overflow: hidden` or `auto` ancestor gets
  clipped. Portal it, or use `<dialog>`, the popover API or `position: fixed`. A fixed menu follows its
  trigger on scroll and resize instead of closing: the click that opens it often scrolls the trigger into
  view, and a menu that closes on scroll closes on that same click (ResumeAI's Kanban menu).
- A modal is the last answer, after inline editing and disclosure.
- No coloured bar down one side of a rounded box: a full border, a tint or a leading icon says the same.
  A rule on the margin of an unrounded block (Crivo's corrector line) is a different object. **test**
- Every desktop side column collapses into a menu or a disclosure on the phone; a table on the phone keeps
  the column that names the row and the one that acts on it in view.

## Browser surfaces

The browser's own pieces are part of the screen. Set `::selection`, `caret-color`, `accent-color`,
`scrollbar-color`, `color-scheme` per theme and the link underline offset from the palette, instead of
shipping the defaults.

## Motion details

`motion.md` owns motion; these are the finish items that are easy to miss.

- Never `transition: all` (or `transition-all`): it animates whatever changes next, layout included.
  **test**
- The forbidden properties apply to transitions as well as to keyframes: a progress bar grows by
  `scaleX` from `origin-left`, not by `width`. **test**
- A panel that changes width (a sidebar that collapses) changes it at once and animates its contents in
  by opacity and a short slide. Set the state only after the first click, so the first load stays still,
  and use two keyframes with the same motion, one per direction, so each click restarts it.
- Every transition of `transform` has a reduced-motion path (`motion-reduce:transition-none`); a colour
  fade may stay.
- No bounce or overshoot on a state change; arrivals ease out, exits take 60 to 75% of the entry time.
- A tooltip waits 800 to 1000 ms on hover and 0 ms on focus.
- One hover signal per element, on the container, never on an image inside it.

## Hardening

A screen that only works with perfect data is not done. Before calling a screen finished, try it with:

- a very long name, a one-character one, an empty one; numbers in the millions; a list of a thousand items
  (virtualised or paginated, never rendered whole);
- 200% zoom and 320 px width, without horizontal scrolling;
- the network off, slow, and each error status: 401 goes to the login, 403 says what is not allowed, 404
  is the screen's own not-found, 429 says when to try again, 5xx offers a retry;
- a submit clicked ten times;
- a drag interrupted (a second finger, a scroll, the pointer released outside, the window losing focus):
  the next drag works without a reload;
- leaving the screen mid-request: pending requests, timers and listeners are cleaned up.

Strings are whole sentences with variables (`Intl.NumberFormat`, `Intl.PluralRules`), never concatenated
fragments, and text containers have no fixed width, so a longer wording still fits.
