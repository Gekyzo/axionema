---
layout: default
title: "Functional Intermediate Representation (FIR)"
lang: en
---

# Functional Intermediate Representation (FIR)

[Home](../) · **English** · [Español](../es/artifacts/fir.html)

Proposed derived JSON model from localized EFS via lexer, parser and semantic validation; canonical IDs, typed expressions and references. Not a separately editable authority.

**Status: proposed example and schema; not an actual approval.**

[Repository example](../examples/users/create-user.fir.json) · [Traceability](../traceability.html)

```json
{
  "status": "illustrative",
  "feature": "USR-001",
  "source": "create-user.efs",
  "operation": "user.create",
  "requirements": [
    "FR-001",
    "FR-002",
    "FR-003",
    "FR-004"
  ],
  "invariants": [
    {
      "id": "INV-001",
      "expression": "unique(User, lowercase(email))"
    }
  ],
  "acceptance": [
    "AC-001",
    "AC-002",
    "AC-003"
  ]
}
```
