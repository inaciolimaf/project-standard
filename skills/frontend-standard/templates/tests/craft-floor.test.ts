/**
 * Template from frontend-standard (templates/tests/). Copy to `web/tests/craft-floor.test.ts` and fill the
 * three lists marked PROJECT. The mechanical part of the craft floor (references/craft.md); the judged part is
 * reviewed on the running app (references/review.md).
 */
import { describe, expect, it } from "vitest";
import { classStrings, cssFiles, sourceFiles, withoutComments } from "./helpers/css";

/** PROJECT: selector → why it may set capitals (a stamp, a seal, a wordmark; never a label). */
const CAPITALS: Record<string, string> = {};
/** PROJECT: file → why it may write a middle dot (it quotes data that has one). */
const DOTS: Record<string, string> = {};
/** PROJECT: the shared field components that must render 16 px text on the phone. */
const FIELDS = ["components/ui/Field.tsx"];

const LAYOUT =
  /\b(all|width|height|min-width|max-width|min-height|max-height|top|left|right|bottom|margin|padding)\b/;

function cssRules(): { name: string; selector: string; body: string }[] {
  return cssFiles().flatMap(({ name, css }) =>
    [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].map((m) => ({ name, selector: m[1].trim(), body: m[2] })),
  );
}

describe("craft floor", () => {
  it("never transitions all properties, nor a property that moves the layout", () => {
    const css = cssFiles().flatMap(({ name, css }) =>
      [...css.matchAll(/transition(?:-property)?\s*:([^;}]+)/g)]
        .filter((m) => LAYOUT.test(m[1].replace(/var\([^)]*\)/g, "")))
        .map((m) => `${name}: ${m[1].trim()}`),
    );
    const classes = classStrings().flatMap(({ name, classes }) =>
      [...classes.matchAll(/transition-(all\b|\[[^\]]*\])/g)]
        .filter((m) => m[1] === "all" || LAYOUT.test(m[1]))
        .map((m) => `${name}: ${m[0]}`),
    );
    expect([...css, ...classes]).toEqual([]);
  });

  it("never sizes a box by 100vw, which counts the scrollbar", () => {
    const css = cssFiles().filter(({ css }) => /width\s*:[^;}]*100vw/.test(css)).map((f) => f.name);
    const classes = classStrings()
      .filter(({ classes }) => /w-\[[^\]]*100vw/.test(classes))
      .map((c) => c.name);
    expect([...css, ...classes]).toEqual([]);
  });

  it("clips horizontal overflow on html and body, and hides it nowhere", () => {
    const all = cssFiles().map((f) => f.css).join("\n");
    expect(all).toMatch(/html,\s*body\s*\{[^}]*overflow-x:\s*clip/);
    expect(cssFiles().filter((f) => /overflow-x:\s*hidden/.test(f.css)).map((f) => f.name)).toEqual([]);
  });

  it("puts no coloured bar down one side of a rounded box", () => {
    const wrong = classStrings().filter(
      ({ classes }) => /\brounded(?:-|\b)/.test(classes) && /\bborder-[lr]-(?:[2-9]|\[)/.test(classes),
    );
    expect(wrong.map((c) => `${c.name}: ${c.classes}`)).toEqual([]);
  });

  it("sets no label in tracked capitals, outside the listed stamps", () => {
    const css = cssRules()
      .filter(({ body }) => {
        const tracked = [...body.matchAll(/letter-spacing:\s*([\d.]+)em/g)].some((m) => Number(m[1]) > 0.03);
        return /text-transform:\s*uppercase|small-caps/.test(body) || tracked;
      })
      .filter(({ selector }) => !CAPITALS[selector])
      .map(({ name, selector }) => `${name}: ${selector}`);
    const classes = classStrings()
      .filter(({ classes }) => /(?:^|\s)(?:uppercase|tracking-(?:wide|wider|widest|\[))/.test(classes))
      .map((c) => `${c.name}: ${c.classes}`);
    expect([...css, ...classes]).toEqual([]);
    for (const reason of Object.values(CAPITALS)) expect(reason.length).toBeGreaterThan(20);
  });

  it("joins no facts with middle dots", () => {
    const wrong = sourceFiles()
      .filter(({ name, code }) => !DOTS[name] && withoutComments(code).includes("·"))
      .map((f) => f.name);
    expect(wrong).toEqual([]);
  });

  it("sets text fields at 16 px on the phone, so iOS does not zoom into them", () => {
    for (const path of FIELDS) {
      const code = sourceFiles().find((f) => f.name === path)?.code ?? "";
      expect(code, path).toMatch(/(?:^|[\s"`])text-(?:base|field)\b/);
    }
    const shrunk = classStrings().filter(
      ({ classes }) => /(?:^|\s)(?:input|field|textarea)\b/.test(classes) && /(?:^|\s)text-(?:xs|sm)\b/.test(classes),
    );
    expect(shrunk.map((c) => `${c.name}: ${c.classes}`)).toEqual([]);
  });

  it("takes every z-index from the layer scale", () => {
    const classes = classStrings().flatMap(({ name, classes }) =>
      [...classes.matchAll(/(?:^|\s)z-(?:\d+|\[\d[^\]]*\])/g)].map((m) => `${name}: ${m[0].trim()}`),
    );
    const inline = sourceFiles().flatMap(({ name, code }) =>
      [...code.matchAll(/zIndex:\s*\d+/g)].map((m) => `${name}: ${m[0]}`),
    );
    const css = cssRules()
      .filter(({ body }) => /z-index:\s*\d/.test(body))
      .map(({ name, selector }) => `${name}: ${selector}`);
    expect([...classes, ...inline, ...css]).toEqual([]);
  });

  it("asks before an irreversible action with its own dialog, never the browser's confirm or alert", () => {
    const wrong = sourceFiles()
      .filter(({ code }) => /\bwindow\.(?:confirm|alert)\(|(?:^|[^.\w])(?:alert|confirm)\(\s*["'`]/m.test(withoutComments(code)))
      .map((f) => f.name);
    expect(wrong).toEqual([]);
  });

  it("builds every select on the native element", () => {
    const custom = sourceFiles().filter(({ code }) => /role="listbox"/.test(code)).map((f) => f.name);
    expect(custom).toEqual([]);
  });

  it("themes the browser's own surfaces and balances headings", () => {
    const all = cssFiles().map((f) => f.css).join("\n");
    for (const rule of ["caret-color", "accent-color", "scrollbar-color", "::selection", "color-scheme"]) {
      expect(all, rule).toContain(rule);
    }
    expect(all).toMatch(/text-wrap:\s*balance/);
    expect(all).toMatch(/text-wrap:\s*pretty/);
  });
});
