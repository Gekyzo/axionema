---
layout: default
title: "Domain model"
lang: en
---

# Domain model

[Home](../) · **English** · [Español](../es/artifacts/domain.html)

Entities, attributes, actors, permissions, states and transitions; reusable independently of storage schema.

**Status: proposed example and schema; not an actual approval.**

[Repository example](../examples/users/domain.yaml) · [Traceability](../traceability.html)

```yaml
status: draft
entities:
  User:
    fields: {email: email, status: UserStatus}
    states: [PENDING_VERIFICATION, ACTIVE, BLOCKED]
    transitions:
      - {from: PENDING_VERIFICATION, to: ACTIVE, action: verifyEmail}
actors: [visitor]

```
