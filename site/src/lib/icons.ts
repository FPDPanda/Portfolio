import {
  siClaude,
  siDynatrace,
  siGithub,
  siGithubcopilot,
  siModelcontextprotocol,
} from "simple-icons";
import csharp from "devicon/icons/csharp/csharp-original.svg?url";
import dotnet from "devicon/icons/dotnetcore/dotnetcore-original.svg?url";
import aws from "devicon/icons/amazonwebservices/amazonwebservices-original.svg?url";
import dynamodb from "devicon/icons/dynamodb/dynamodb-original.svg?url";
import azure from "devicon/icons/azure/azure-original.svg?url";
import sqlserver from "devicon/icons/microsoftsqlserver/microsoftsqlserver-original.svg?url";
import postgresql from "devicon/icons/postgresql/postgresql-original.svg?url";
import docker from "devicon/icons/docker/docker-original.svg?url";
import kubernetes from "devicon/icons/kubernetes/kubernetes-original.svg?url";
import angular from "devicon/icons/angular/angular-original.svg?url";
import react from "devicon/icons/react/react-original.svg?url";
import redux from "devicon/icons/redux/redux-original.svg?url";
import typescript from "devicon/icons/typescript/typescript-original.svg?url";
import python from "devicon/icons/python/python-original.svg?url";
import redis from "devicon/icons/redis/redis-original.svg?url";
import rabbitmq from "devicon/icons/rabbitmq/rabbitmq-original.svg?url";
import vue from "devicon/icons/vuejs/vuejs-original.svg?url";
import flutter from "devicon/icons/flutter/flutter-original.svg?url";
import firebase from "devicon/icons/firebase/firebase-original.svg?url";
import fastapi from "devicon/icons/fastapi/fastapi-original.svg?url";
import sqlite from "devicon/icons/sqlite/sqlite-original.svg?url";
import datadog from "devicon/icons/datadog/datadog-original.svg?url";
import javascript from "devicon/icons/javascript/javascript-original.svg?url";
import git from "devicon/icons/git/git-original.svg?url";

// Full-colour Devicon logos; monochrome paths cover what Devicon lacks.
const logos: [RegExp, string][] = [
  [/^C#/, csharp],
  [/^(ASP)?\.NET\b|^Entity Framework|^EF Core$/, dotnet],
  [/^AWS\b|^Amazon\b|^SQS|^API Gateway$|^CloudFormation$|^CloudWatch$/, aws],
  [/^DynamoDB$/, dynamodb],
  [/^Azure\b/, azure],
  [/^SQL Server$/, sqlserver],
  [/^PostgreSQL$/, postgresql],
  [/^Docker\b/, docker],
  [/^Kubernetes$/, kubernetes],
  [/^Angular\b/, angular],
  [/^React$/, react],
  [/^Redux$/, redux],
  [/^TypeScript$/, typescript],
  [/^Python$/, python],
  [/^Redis$/, redis],
  [/^RabbitMQ$/, rabbitmq],
  [/^Vue\.js$/, vue],
  [/^Flutter$/, flutter],
  [/^Firebase$/, firebase],
  [/^FastAPI$/, fastapi],
  [/^SQLite$/, sqlite],
  [/^Datadog$/, datadog],
  [/^JavaScript$/, javascript],
  [/^Git$/, git],
];

const paths = [
  [/^Claude\b/, siClaude],
  [/^Dynatrace$/, siDynatrace],
  [/^GitHub$/, siGithub],
  [/^GitHub Copilot$/, siGithubcopilot],
  [/^MCP$/, siModelcontextprotocol],
] as const;

export function logoUrl(name: string): string | undefined {
  return logos.find(([pattern]) => pattern.test(name))?.[1];
}

export function iconPath(name: string): string | undefined {
  return paths.find(([pattern]) => pattern.test(name))?.[1].path;
}
