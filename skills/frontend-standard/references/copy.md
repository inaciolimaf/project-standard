# Interface copy

Words are part of the design: a label that needs a second read is a layout bug. The product's language is
the user's (`project-standard`, the language rule); these rules hold in any language.

## Each state answers three things

For every screen, message or state, decide before writing:

1. the one fact the user needs now;
2. the action available next;
3. what else changes the decision, if anything.

Say each idea once. If the heading already says it, the intro adds something new or goes away. Prefer
cutting text to shrinking it (`identity.md`).

## By function

- **Buttons** carry the verb of the action and its object when the outcome is not obvious ("Salvar
  filtro", not "OK"). The same noun and verb for the same thing across the product; the glossary keeps
  them.
- **Confirmations** name the action on the message and on the button, never "Sim", "Não", "OK" or
  "Enviar". Prefer undo to confirmation when the action can be undone: run it at once and offer "Desfazer"
  for 5 to 10 seconds. Keep the confirmation for what cannot be undone, and there name what is lost.
- **Errors** say what failed, why when it is known and useful, and what to do now. No internal code as the
  message, no blame, no "Ops", no exclamation mark. A field's error sits by the field.
- **Empty states** say what is empty, why that matters here, and offer the one action that fills it. First
  use, no results and "the filters hide everything" are three different messages.
- **Loading** names the real operation when the wait is long enough to read ("Gerando o PDF…"), and shows
  real progress when it exists. Never invented progress.
- **Success** is usually the result itself, visible. A toast is for a failure, or for an effect the user
  cannot see (a reward earned elsewhere, a background job finished); never a toast for what just happened
  in front of them.
- **Helper text** answers the question the field raises, not the field's name again.
- **Links** make sense out of context; an icon-only control has an accessible name that matches what it
  does.

## The generated voice

Recurring in machine-written interfaces, and refused unless the product's voice owns it:

- buzzwords: seamless, robust, empower, supercharge, elevate, effortless, unlock, next-generation,
  and their translations;
- filler openers ("In today's world", "Whether you're X or Y"), the rebuttal cadence ("Not X. Y."), triads
  of adjectives ("rápido, simples e poderoso");
- a category label as a heading ("Recursos", "Visão geral") where the content could say what it shows;
- a grey subtitle explaining the screen (`identity.md`);
- invented numbers, quotes or testimonials anywhere, including sample data that reads as a claim.

A product voice may own a tell on purpose (Crivo's corrector writes "Boa!" after a streak: a teacher's
mark, not marketing). The identity spec says which, and why.

## Mechanics

- Facts on one line are joined as the language writes them: a comma, a colon, "e", "por", parentheses
  ("FCC, 2019", "Comprar por 40", "Revisados agora (3)"). Not a middle dot as the default separator.
- Curly quotes and a true ellipsis; a non-breaking space between a number and its unit.
- Sentences end with a full stop; list items and labels do not.
- Messages are whole sentences with variables, built with the plural rules of the language, never
  fragments glued together.
- Text in a control never wraps: a button label or a navigation link that wraps at any width is shortened.
