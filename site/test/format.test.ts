import { expect, test } from "vitest";
import { formatPeriod } from "../src/lib/format";

test("formats a year and month", () => {
  expect(formatPeriod("2026-09")).toBe("Sep 2026");
});

test("leaves words as they are", () => {
  expect(formatPeriod("present")).toBe("present");
});
