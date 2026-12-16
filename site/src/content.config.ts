import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const base = process.env.CONTENT_DIR ?? "../content";

// YAML reads bare years as numbers and full dates as Date objects.
const period = z
  .union([z.string(), z.number(), z.date()])
  .transform((value) =>
    value instanceof Date ? value.toISOString().slice(0, 7) : String(value),
  );

const site = defineCollection({
  loader: glob({ base, pattern: "site.md" }),
  schema: z.object({
    name: z.string(),
    headline: z.string(),
    tagline: z.string(),
    description: z.string(),
    email: z.email(),
    github: z.url(),
    linkedin: z.url(),
    kicker: z.string(),
    hero: z.string(),
    impact: z.array(
      z.object({ value: z.string(), change: z.number(), label: z.string() }),
    ),
    impactNote: z.string(),
    diagram: z.object({
      alt: z.string(),
      client: z.string(),
      api: z.string(),
      queue: z.string(),
      workers: z.string(),
      data: z.string(),
      llm: z.string(),
      guard: z.string(),
    }),
  }),
});

const experience = defineCollection({
  loader: glob({ base, pattern: "experience.md" }),
  schema: z.object({
    roles: z.array(
      z.object({
        title: z.string(),
        org: z.string(),
        start: period,
        end: period,
        summary: z.string(),
        highlights: z.array(z.string()),
      }),
    ),
    certifications: z.array(
      z.object({
        title: z.string(),
        issuer: z.string(),
        date: period,
        url: z.url(),
        badge: z.string(),
      }),
    ),
  }),
});

const skills = defineCollection({
  loader: glob({ base, pattern: "skills.md" }),
  schema: z.object({
    groups: z.array(
      z.object({
        label: z.string(),
        depth: z.enum(["core", "working", "familiar"]),
        items: z.array(z.string()),
      }),
    ),
  }),
});

const projects = defineCollection({
  loader: glob({ base: `${base}/projects`, pattern: "*.md" }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    stack: z.array(z.string()),
    repo: z.url(),
    status: z.enum(["published", "hidden"]),
    order: z.number(),
    featured: z.boolean(),
    badge: z.string().optional(),
    screenshot: z.string().optional(),
    flow: z.array(
      z.object({
        title: z.string(),
        note: z.string(),
        gate: z.boolean().default(false),
      }),
    ),
  }),
});

export const collections = { site, experience, skills, projects };
