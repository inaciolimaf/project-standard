/**
 * Template from frontend-standard (templates/tests/). Copy to `web/tests/helpers/css.ts`.
 * Vitest runs with `css: false`, so a test of a CSS rule reads the files from disk.
 */
import { readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";

export const SRC = join(import.meta.dirname, "../../src");

function walk(folder: string, extension: RegExp): string[] {
  return readdirSync(folder, { withFileTypes: true }).flatMap((entry) => {
    const path = join(folder, entry.name);
    if (entry.isDirectory()) return walk(path, extension);
    return extension.test(entry.name) ? [path] : [];
  });
}

/** Every stylesheet under `src/`, without comments. */
export function cssFiles(): { name: string; css: string }[] {
  return walk(SRC, /\.css$/).map((path) => ({
    name: relative(SRC, path),
    css: readFileSync(path, "utf8").replace(/\/\*[\s\S]*?\*\//g, ""),
  }));
}

/** Every `.ts`/`.tsx` under `src/`, generated API types excluded. */
export function sourceFiles(): { name: string; code: string }[] {
  return walk(SRC, /\.tsx?$/)
    .filter((path) => !path.endsWith("api/types.ts"))
    .map((path) => ({ name: relative(SRC, path), code: readFileSync(path, "utf8") }));
}

export function withoutComments(code: string): string {
  return code.replace(/\/\*[\s\S]*?\*\/|(^|[^:])\/\/.*$/gm, "$1");
}

/** Every class string (`"..."` or a template literal) in the source, with its file. */
export function classStrings(): { name: string; classes: string }[] {
  return sourceFiles().flatMap(({ name, code }) =>
    [...withoutComments(code).matchAll(/["`]([^"`\n]*)["`]/g)].map((m) => ({ name, classes: m[1] })),
  );
}
