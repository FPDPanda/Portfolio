---
title: ask-your-db
summary: Ask a question in plain English; get the generated SQL and the query results.
stack: [C#, .NET 10, ASP.NET Core, Claude API, SQLite, Docker, xUnit]
repo: https://github.com/FPDPanda/ask-your-db
status: hidden
order: 0
featured: true
flow:
  - title: API
    note: Receives the question.
  - title: Schema and prompt
    note: Describes the tables to the model.
  - title: LLM
    note: Returns a candidate SQL query.
  - title: SQL guard
    note: Rejects anything that is not a safe read.
    gate: true
  - title: SQLite
    note: Runs the query and returns the rows.
# TODO: fill in after the safety checks are reviewed and the eval set exists.
# TODO: accuracy, latency and cost per query from the eval run.
---

## Problem

People who do not write SQL still need answers from a database, and need to see which query produced them.

## Architecture

The service reads the database schema, puts it in the system prompt, asks Claude for a query, checks the query, runs it on SQLite and returns the SQL with the rows.

## Tradeoffs

- SQLite only, so the project runs with no external database.
- Each question is independent; there is no conversation history.

## Limitations

SQLite only, one database, no query history and no authentication.
