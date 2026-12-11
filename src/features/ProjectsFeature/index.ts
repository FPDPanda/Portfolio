import { Project } from "../../types/Project";

class ProjectsFeature {
  projects: Project[];

  constructor() {
    this.projects = [
      {
        title: "Multi-Agent Orchestrator",
        description:
          "Orchestration layer in C# and .NET 8 that runs a graph of agents with concurrency, retries and timeouts, exposed through a REST API.",
        href: "https://github.com/FPDPanda/synthesis-ai-agents",
      },
      {
        title: "Devices API",
        description:
          "REST API on .NET 10 with a layered architecture, EF Core and PostgreSQL persistence, tests and Docker Compose.",
        href: "https://github.com/FPDPanda/devices-api",
      },
    ];
  }

  getProjects(): Project[] {
    return this.projects;
  }
}

const projectsFeature = new ProjectsFeature();

export default projectsFeature;
