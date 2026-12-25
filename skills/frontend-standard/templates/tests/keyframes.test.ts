/**
 * Template from frontend-standard (templates/tests/). Copy to `web/tests/keyframes.test.ts`.
 * A keyframe stays on the compositor (references/motion.md): a slow phone never repaints a frame to move it.
 */
import { describe, expect, it } from "vitest";
import { cssFiles } from "./helpers/css";

const ALLOWED = new Set(["transform", "translate", "rotate", "scale", "opacity", "stroke-dashoffset", "animation-timing-function"]);
/** PROJECT: `keyframes name` → { property: why }, for the rare step no transform can do. */
const EXCEPTIONS: Record<string, Record<string, string>> = {};
/** PROJECT: the smallest number of keyframes the identity spec's motion section implies. */
const AT_LEAST = 8;

function closingBrace(css: string, start: number): number {
  let depth = 1;
  let at = start;
  while (depth > 0) {
    if (css[at] === "{") depth += 1;
    if (css[at] === "}") depth -= 1;
    at += 1;
  }
  return at - 1;
}

function allKeyframes(): { name: string; where: string; properties: string[] }[] {
  return cssFiles().flatMap(({ name: where, css }) =>
    [...css.matchAll(/@keyframes\s+([\w-]+)\s*\{/g)].map((match) => {
      const start = match.index + match[0].length;
      const body = css.slice(start, closingBrace(css, start));
      const properties = [...body.matchAll(/([\w-]+)\s*:[^;}]/g)].map((m) => m[1]);
      return { name: match[1], where, properties: [...new Set(properties)] };
    }),
  );
}

describe("@keyframes", () => {
  it("the product has the motion its identity spec asks for", () => {
    expect(allKeyframes().length).toBeGreaterThanOrEqual(AT_LEAST);
  });

  it("animates only compositor properties, or a listed exception", () => {
    const wrong = allKeyframes().flatMap(({ name, where, properties }) =>
      properties.filter((p) => !ALLOWED.has(p) && !EXCEPTIONS[name]?.[p]).map((p) => `${where} ${name}: ${p}`),
    );
    expect(wrong).toEqual([]);
  });

  it("turns every animation off under prefers-reduced-motion", () => {
    const all = cssFiles().map((f) => f.css).join("\n");
    expect(all).toMatch(/@media\s*\(prefers-reduced-motion:\s*reduce\)/);
  });
});
