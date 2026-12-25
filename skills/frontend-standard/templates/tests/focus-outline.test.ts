/**
 * Template from frontend-standard (templates/tests/). Copy to `web/tests/focus-outline.test.ts` and set FOCUS
 * to the project's focus token. A focus indicator is a solid outline of 2 px or more, never removed.
 */
import { describe, expect, it } from "vitest";
import { cssFiles, sourceFiles } from "./helpers/css";

/** PROJECT: the custom property every focus outline uses. */
const FOCUS = "--focus";
const FOCUS_RULE = /([^{}]*:(?:focus|focus-visible|has\(:focus-visible\))[^{}]*)\{([^{}]*)\}/g;
/** `main` and the screen heading receive focus from the shell on navigation, never from the user. */
const TAKEN_BY_THE_SHELL = /\bmain\b|\bh1\b/;

function focusRules(): { where: string; body: string }[] {
  return cssFiles().flatMap(({ name, css }) =>
    [...css.matchAll(FOCUS_RULE)].map((m) => ({ where: `${name}: ${m[1].trim()}`, body: m[2] })),
  );
}

describe("focus indicator", () => {
  it("every focus outline in CSS is solid, at least 2 px, in the focus token", () => {
    const wrong = focusRules()
      .filter((r) => /outline:\s*(?!none|0)\S/.test(r.body))
      .filter((r) => !new RegExp(`outline:\\s*[2-9]px solid var\\(${FOCUS}\\)`).test(r.body));
    expect(wrong.map((r) => r.where)).toEqual([]);
  });

  it("no rule takes the outline away from a focused control", () => {
    const hidden = focusRules().filter((r) => /outline:\s*(none|0)/.test(r.body) && !TAKEN_BY_THE_SHELL.test(r.where));
    expect(hidden.map((r) => r.where)).toEqual([]);
  });

  it("no utility removes the outline or draws focus as a shadow", () => {
    const wrong = sourceFiles().filter(({ code }) =>
      /(?:focus|focus-visible):(?:outline-none|shadow-\[)/.test(code),
    );
    expect(wrong.map((f) => f.name)).toEqual([]);
  });
});
