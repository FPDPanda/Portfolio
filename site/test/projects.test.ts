import { expect, test } from "vitest";
import { publishedProjects } from "../src/lib/projects";

const project = (
  id: string,
  order: number,
  status: "published" | "hidden",
) => ({
  id,
  data: { order, status },
});

test("drops hidden projects and sorts by order", () => {
  const result = publishedProjects([
    project("b", 2, "published"),
    project("secret", 0, "hidden"),
    project("a", 1, "published"),
  ]);

  expect(result.map((p) => p.id)).toEqual(["a", "b"]);
});
