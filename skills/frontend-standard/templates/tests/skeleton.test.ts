/**
 * Template from frontend-standard (templates/tests/). Copy to `web/tests/skeleton.test.ts` and fill PROJECT.
 * The ceiling (references/ceiling.md) as far as a machine can see it: an identity spec exists, the screen
 * skeleton and its primitives exist, screens do not import the generic card, the product draws its own
 * icons and motion, and each area has its own stylesheet.
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { SRC, cssFiles, sourceFiles } from "./helpers/css";

/** PROJECT: the identity spec, relative to the repository root. */
const IDENTITY_SPEC = "specs/NN-visual-identity-CONCEPT.md";
/** PROJECT: the folder of the skeleton primitives and the root component's file name. */
const SKELETON_DIR = "components/SKELETON";
const ROOT = "ROOT.tsx";
/** PROJECT: files that may still import `Card` (floating surfaces, the admin tool), each with why. */
const CARD_ALLOWED: Record<string, string> = {};
/** PROJECT: modules that draw no screen of their own (a pure adapter), each with why. */
const NO_SCREEN: Record<string, string> = {};

const ROOT_DIR = join(SRC, "../..");

describe("ceiling", () => {
  it("has an identity spec with every section of the template", () => {
    const spec = readFileSync(join(ROOT_DIR, IDENTITY_SPEC), "utf8");
    for (const section of ["The concept", "The skeleton", "Meanings", "Type", "Themes", "Motion", "Screens", "Signature"]) {
      expect(spec, section).toContain(section);
    }
  });

  it("has a root skeleton and at least five primitives", () => {
    const files = readdirSync(join(SRC, SKELETON_DIR)).filter((f) => f.endsWith(".tsx"));
    expect(files).toContain(ROOT);
    expect(files.length).toBeGreaterThanOrEqual(5);
  });

  it("screens and modules never import the generic card", () => {
    const wrong = sourceFiles()
      .filter(({ name }) => /^(routes|modules)\//.test(name) && !CARD_ALLOWED[name])
      .filter(({ code }) => /import\s*\{[^}]*\b(Card|PageHeader|CARD_CLASS)\b[^}]*\}\s*from/.test(code))
      .map((f) => f.name);
    expect(wrong).toEqual([]);
  });

  it("draws its own icons in one place", () => {
    const icons = join(SRC, "components/icons");
    expect(existsSync(icons)).toBe(true);
    expect(readdirSync(icons).length).toBeGreaterThan(0);
  });

  it("has motion primitives and duration tokens", () => {
    expect(existsSync(join(SRC, "components/motion"))).toBe(true);
    const all = cssFiles().map((f) => f.css).join("\n");
    expect(all.match(/--motion-[\w-]+:/g)?.length ?? 0).toBeGreaterThanOrEqual(3);
  });

  it("gives every module with a screen its own stylesheet", () => {
    const modules = readdirSync(join(SRC, "modules"));
    // A sheet counts once it holds a rule: a file with only a comment is a promise, not a design.
    const sheets = cssFiles()
      .filter((f) => /\{/.test(f.css))
      .map((f) => f.name);
    const missing = modules.filter((m) => !NO_SCREEN[m]).filter((m) => !sheets.some((s) => s === `styles/${m}.css` || s.startsWith(`styles/${m}/`)));
    expect(missing).toEqual([]);
  });
});
