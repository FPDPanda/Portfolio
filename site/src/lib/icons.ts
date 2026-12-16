import {
  siAngular,
  siClaude,
  siDatadog,
  siDocker,
  siDotnet,
  siDynatrace,
  siFastapi,
  siFirebase,
  siFlutter,
  siGithub,
  siKubernetes,
  siModelcontextprotocol,
  siPostgresql,
  siPython,
  siRabbitmq,
  siReact,
  siRedis,
  siRedux,
  siSqlite,
  siTypescript,
  siVuedotjs,
} from "simple-icons";

// Brands that simple-icons does not ship (AWS, Azure, C#) stay as text.
const icons = [
  [/^(ASP)?\.NET\b/, siDotnet],
  [/^Angular\b/, siAngular],
  [/^Claude\b/, siClaude],
  [/^Datadog$/, siDatadog],
  [/^Docker\b/, siDocker],
  [/^Dynatrace$/, siDynatrace],
  [/^FastAPI$/, siFastapi],
  [/^Firebase$/, siFirebase],
  [/^Flutter$/, siFlutter],
  [/^GitHub$/, siGithub],
  [/^Kubernetes$/, siKubernetes],
  [/^MCP$/, siModelcontextprotocol],
  [/^PostgreSQL$/, siPostgresql],
  [/^Python$/, siPython],
  [/^RabbitMQ$/, siRabbitmq],
  [/^React$/, siReact],
  [/^Redis$/, siRedis],
  [/^Redux$/, siRedux],
  [/^SQLite$/, siSqlite],
  [/^TypeScript$/, siTypescript],
  [/^Vue\.js$/, siVuedotjs],
] as const;

export function iconPath(name: string): string | undefined {
  return icons.find(([pattern]) => pattern.test(name))?.[1].path;
}
