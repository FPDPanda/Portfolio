---
title: Devices API
summary: A layered REST API for device records on .NET 10, with domain rules, PostgreSQL and Docker Compose.
stack: [C#, .NET 10, ASP.NET Core, EF Core, PostgreSQL, Docker, xUnit]
repo: https://github.com/FPDPanda/devices-api
status: published
order: 2
featured: true
screenshot: Swagger UI of the Devices API listing its create, read, update and delete endpoints.
flow:
  - title: REST API
    note: Maps rule violations to HTTP 409.
  - title: Application
    note: Use cases for device records.
  - title: Business rules
    note: Enforces the device state rules.
    gate: true
  - title: EF Core
    note: Persistence and migrations.
  - title: PostgreSQL
    note: Stores the records.
# TODO: why this layering for a small service, in Jean's words.
# TODO: concurrent updates to the same device; confirm behavior before describing it.
# TODO: test coverage from a fresh run.
---

## Problem

Manage device records while enforcing state rules: a device in use cannot be deleted, and its name and brand cannot change.

## Architecture

Four layers: API, Application, Domain and Infrastructure. The domain entity enforces the state rules, the API maps rule violations to HTTP 409, and EF Core with migrations handles PostgreSQL. Docker Compose runs the API and the database.

## Limitations

No authentication or authorization, and the list endpoint has no pagination or sorting.
