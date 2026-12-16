---
title: Multi-Agent Orchestrator
summary: A C# prototype that runs a graph of agents in parallel with retries and timeouts, exposed through a REST API.
stack: [C#, .NET 8, ASP.NET Core, Polly, AWS Comprehend, xUnit, Moq]
repo: https://github.com/FPDPanda/synthesis-ai-agents
status: published
order: 1
featured: true
badge: Prototype
screenshot: Swagger UI of the orchestrator listing its submit, status, cancel and tools endpoints.
flow:
  - title: REST API
    note: Accepts a graph of agents and reports run status.
  - title: Orchestrator
    note: Starts every agent whose dependencies are done.
    gate: true
  - title: Agents
    note: HTTP fetch, key phrases and sentiment analysis.
  - title: Tools
    note: HTTP client and AWS Comprehend.
# TODO: confirm with a test before publishing: cycles in a graph, and how an agent timeout is reported.
# TODO: test coverage from a fresh run (the README states 97%, not re-measured here); run latency.
---

## Problem

Some tasks need several steps that depend on each other, such as fetching a page and then analyzing its text. This prototype accepts those steps as a graph and runs them for the caller.

## Architecture

A client submits a graph of agents to a REST API and polls for status. The orchestrator starts every agent whose dependencies are done, in parallel batches, and passes each result to the agents downstream. Agents cover HTTP fetching, key phrase extraction and sentiment analysis (AWS Comprehend). A limit on concurrent runs, per-agent timeouts and retries are configurable.

## Tradeoffs

- Run state is kept in memory, which keeps the prototype simple and loses all runs on restart.
- Retries wait a fixed delay instead of backing off.
- Agents run in batches, so a slow agent delays steps that do not depend on it.

## Limitations

No persistent store, authentication, rate limiting, observability or end-to-end tests yet.
