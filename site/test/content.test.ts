import { readdirSync, readFileSync } from "node:fs";
import { expect, test } from "vitest";

const dir = new URL("../../content/projects/", import.meta.url);
const bodies = readdirSync(dir).map((file) => ({
  file,
  body: readFileSync(new URL(file, dir), "utf8")
    .replaceAll("\r\n", "\n")
    .split(/^---$/m)
    .slice(2)
    .join("---"),
}));

test.each(bodies)("$file shows no notes or empty sections", ({ body }) => {
  expect(body).not.toMatch(/<!--|TODO/);
  expect(body).not.toMatch(/^## .*\n\s*(?=^## |(?![\s\S]))/m);
});
