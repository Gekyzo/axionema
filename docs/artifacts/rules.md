---
layout: default
title: "Business rules"
lang: en
---

# Business rules

[Home](../) · **English** · [Español](../es/artifacts/rules.html)

Reusable constraints and invariants; link each rule to requirements and formal assertions where available.

**Status: proposed example and schema; not an actual approval.**

[Repository example](../examples/users/rules.yaml) · [Traceability](../traceability.html)

```yaml
status: draft
rules:
  - {id: BR-001, requirement: FR-002, invariant: INV-001, expression: "unique(User, lowercase(email))"}
  - {id: BR-002, requirement: FR-003, expression: "length(password) >= 8"}
  - {id: BR-003, requirement: FR-004, expression: "status == PENDING_VERIFICATION"}

```
