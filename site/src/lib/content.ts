import { getCollection, getEntry } from "astro:content";
import { publishedProjects } from "./projects";

export async function getSite() {
  const entry = await getEntry("site", "site");
  if (!entry) throw new Error("content/site.md is missing");
  return entry;
}

export async function getExperience() {
  const entry = await getEntry("experience", "experience");
  if (!entry) throw new Error("content/experience.md is missing");
  return entry.data;
}

export async function getSkills() {
  const entry = await getEntry("skills", "skills");
  if (!entry) throw new Error("content/skills.md is missing");
  return entry.data.groups;
}

export async function getProjects() {
  return publishedProjects(await getCollection("projects"));
}
