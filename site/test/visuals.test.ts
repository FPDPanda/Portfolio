import { expect, test } from "vitest";
import { iconPath } from "../src/lib/icons";
import { impactBars } from "../src/lib/impact";

test("scales impact bars against a before of 100", () => {
  expect(impactBars(-44)).toEqual({ before: 100, after: 56 });
  expect(impactBars(40).after).toBe(100);
  expect(impactBars(40).before).toBeCloseTo(71.43, 2);
});

test("finds icons for known names only", () => {
  expect(iconPath(".NET 10")).toBeDefined();
  expect(iconPath("AWS Lambda")).toBeUndefined();
});
