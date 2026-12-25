# Known gaps

Where Crivo does not meet this standard yet. When one is resolved, delete it.

| # | Gap | Evidence | Fix |
|---|---|---|---|
| 1 | No field metrics | Crivo collects no LCP, INP or CLS from real users; it needs a route to receive them | `web-vitals` plus that route |
| 2 | Drawn states not checked as a matrix | no screen test walks loading, empty, error and full for every region, nor hover, disabled and loading for every control | a review pass per area with `review.md`, then a test where a state is missing |
| 4 | No section 10 and no `skeleton.test.ts` | Crivo's identity lives across specs 13 and 18–21; no single spec answers the thirteen items of `ceiling.md`, and nothing checks that the skeleton, icons, motion primitives and area sheets stay | a short spec that answers section 10 by pointing at what exists, and the template test copied |
| 3 | Three guards ResumeAI has and Crivo does not | no test that every z-index comes from a layer scale, that no `window.confirm`/`alert` is left, nor that the shared select is native (ResumeAI SPEC-06, `frontend/tests/design/craft-floor.test.ts`) | port those three cases to `web/tests/craft-floor.test.ts`, fixing what they find |

The craft floor was applied to Crivo on 2026-12-09 (`web/tests/craft-floor.test.ts`): progress bars grow
by `scaleX` instead of `width`, the sidebar no longer animates its width, `transition-all` and `100vw`
are gone, `html` and `body` clip instead of hide, fields are 16 px on the phone, headings balance and
running text is `pretty`, and the caret and native controls take the product's inks. Spec 31 then took
out the tracked-caps labels and the middle-dot separators, kept capitals only on stamps and seals, and
brought the sidebar's motion back on its contents instead of its width.

The other gaps measured on 2026-10-30 were closed by Crivo's spec 22, which is now the worked example:
initial JS went from one 830 KB chunk to 148 KB gzip.
