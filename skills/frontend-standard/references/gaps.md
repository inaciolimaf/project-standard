# Known gaps

Where Crivo does not meet this standard yet. When one is resolved, delete it.

| # | Gap | Evidence | Fix |
|---|---|---|---|
| 1 | No field metrics | Crivo collects no LCP, INP or CLS from real users; it needs a route to receive them | `web-vitals` plus that route |
| 2 | Tracked-caps labels: `Badge` (uppercase, 0.08em) and about 20 uppercase rules in `src/styles/` (document headers, calendar, exam) | `identity.md`, the tells | the identity spec says these are the printed form's material, or the pilot screen tries them in the text face, sentence case |
| 3 | Metadata joined by middle dots, about 35 places, `DocumentHeader`'s reference line among them | `identity.md`, the tells | same decision: kept as the form's reference line, written in the spec, or replaced by line breaks and columns on the pilot |
| 4 | Drawn states not checked as a matrix | no screen test walks loading, empty, error and full for every region, nor hover, disabled and loading for every control | a review pass per area with `review.md`, then a test where a state is missing |

The craft floor was applied to Crivo on 2026-12-09 (`web/tests/craft-floor.test.ts`): progress bars grow
by `scaleX` instead of `width`, the sidebar no longer animates its width, `transition-all` and `100vw`
are gone, `html` and `body` clip instead of hide, fields are 16 px on the phone, headings balance and
running text is `pretty`, and the caret and native controls take the product's inks.

The other gaps measured on 2026-10-30 were closed by Crivo's spec 22, which is now the worked example:
initial JS went from one 830 KB chunk to 148 KB gzip.
