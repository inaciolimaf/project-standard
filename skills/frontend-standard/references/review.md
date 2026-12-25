# Review: critique and audit

How a screen is judged before it reaches the user, and how an existing frontend is audited. The user's
verdict on the running app still decides (`process.md`); this is what happens before it, so the user
spends their attention on direction, not on defects a reviewer could have caught.

## The mode of the surface

Ambition depends on what the person is doing on that screen, not on the product:

| Mode | The person | Ambition shows as |
|---|---|---|
| Operate | does a task: an app, a dashboard, a tool, settings | precision and restraint; familiar patterns earn their place; density is the design |
| Read | understands something: docs, a long text | structure and measure first |
| Persuade | decides and acts: a landing page, pricing | a bold, specific point of view |
| Experience | is inside the work: a portfolio, a showcase | the artefact leads, the chrome recedes |

Most screens in this standard are Operate. There the failure is not blandness but **strangeness without
purpose**: a control that is subtly off, a display face on a label, motion that decorates, an invented
affordance for a standard task. The test is whether someone fluent in the category trusts the screen at
once. The identity lives in the skeleton and the meanings (`identity.md`), not in reinventing a select.

## Look at it, in batches

Judge the rendered screen at the sizes it ships at (390 px and desktop, both themes), never the code
alone. Look once, list everything that look shows, fix it in one batch, then look again. One confirming
look after the fixes; more rounds are a sign the first look was not complete.

## The reviewer has no memory of building it

The thread that built a screen is its weakest critic. Before showing a redesign or a new screen to the
user, run one review in fresh context: a subagent that gets the screenshots, the identity spec, the
checklist of `SKILL.md`, the tells of `identity.md`, `ceiling.md` and one Crivo screenshot as the reference of
the level (`crivo/prints/3-estrutura/depois/hoje-desktop.png`), and not the conversation. It answers with one
word first (`ship`, `fix`, `rebuild`), then its findings. Fix what is real and say what was dismissed and
why.

## Critique before showing

Score the screen from 1 to 5 on six axes; anything under 3 is revised before the user sees it.

| Axis | 3 | 5 |
|---|---|---|
| Hierarchy | needs a second look | survives the squint test: blur it and the one main thing still leads |
| Specificity | fits the category | could belong to no other product |
| Restraint | one decoration too many | lost something you liked |
| States | full state only | loading, empty, error and full all drawn |
| Copy | understandable | each line could be proven false, and only this product would say it |
| Execution | two or three loose details | passes the checklist first time |

Name the weakest axis and the fix taken. Never invent a weakness to fill the line.

**Specificity is a gate.** Under 3 the screen is a redesign, not a polish: go back to the skeleton and the
signature objects (`ceiling.md`), not to the tells. A screen that fixed every tell and still scores 2 has no
identity yet. An audit that only removes things (labels, bars, tiles) never raises this score.

**Cognitive load.** At any decision point, count what the person must hold at once: four is comfortable,
five to seven needs grouping or disclosure, eight or more gets skipped or misclicked. One main action,
one or two secondary ones, the rest in a menu. A screen that asks the person to remember something from
the previous screen to act on this one has a bug.

**Heuristics**, for a fuller critique: visibility of system status, match with the real world, user
control and undo, consistency, error prevention, recognition over recall, shortcuts for experts,
minimalism, error recovery, help. Score only the ones the screen exercises.

**Personas**, walked through the main path: the impatient expert (keyboard only, wants shortcuts), the
first-timer (no product knowledge), the screen-reader user, the stress tester (long names, empty data,
double clicks, offline), the distracted phone user (one thumb, interrupted).

## Audit of an existing frontend

Score five dimensions from 0 to 4 with evidence (file, measurement, screenshot):

| Dimension | 4 means |
|---|---|
| Accessibility | WCAG 2.2 AA fully met (`accessibility.md`) |
| Performance | budgets met, nothing animates layout (`performance.md`) |
| Theming | every colour a token, both themes designed (`tokens-and-css.md`) |
| Responsive | 390 px to wide desktop, touch targets, gestures under touch |
| Integrity | one coherent product-specific system: no drift, no tells, no invented content |

Each finding has a severity: **P0** blocks a task, **P1** a real difficulty or an AA failure, **P2** an
annoyance with a workaround, **P3** polish. Keep the P3s few: a long tail buries what matters. Report
what works too, so it is kept. Show the table before changing anything (`SKILL.md`, "Review or audit").

## Refine or redesign

A refinement keeps the identity, the behaviour and the copy, and touches only what it was asked to. A
redesign treats the old look as evidence, keeps the content and the function, and replaces the skeleton
(`process.md`). Never split the difference: polishing a look that is being thrown away is wasted work, and
smuggling a new look into a "polish" skips the user's verdict.
