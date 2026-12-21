---
layout: default
title: "Technical bindings"
lang: en
---

# Technical bindings

[Home](../) · **English** · [Español](../es/artifacts/bindings.html)

Proposed YAML mapping of functional operations, outcomes and entities to HTTP and SQL (later events, gRPC or browser). DEV supplies interfaces; QA independently validates mappings. Never redefine expected behaviour to match implementation.

**Status: proposed example and schema; not an actual approval.**

[Repository example](../examples/users/users.bindings.yaml) · [Traceability](../traceability.html)

```yaml
status: draft
operations:
  user.create:
    adapter: http
    method: POST
    path: /api/v1/users
    outcomes: {success: 201, duplicate_email: 409, invalid_password: 400}
entities:
  User:
    adapter: sql
    table: users
    fields: {email: email_address, status: account_status}
    values: {PENDING_VERIFICATION: pending}

```
