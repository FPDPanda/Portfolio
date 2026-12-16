interface Listable {
  data: { status: "published" | "hidden"; order: number };
}

export function publishedProjects<T extends Listable>(projects: T[]): T[] {
  return projects
    .filter((project) => project.data.status === "published")
    .sort((a, b) => a.data.order - b.data.order);
}
