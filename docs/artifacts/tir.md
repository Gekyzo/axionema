---
layout: default
title: "Test Intermediate Representation (TIR)"
lang: en
---

# Test Intermediate Representation (TIR)

[Home](../) · **English** · [Español](../es/artifacts/tir.html)

Proposed deterministic instructions compiled from FIR, test plan and bindings. Run against real interfaces and isolated fixtures; no LLM decides pass/fail. Export to existing frameworks is optional.

**Status: proposed example and schema; not an actual approval.**

[Repository example](../examples/users/TC-001.test.json) · [Traceability](../traceability.html)

```json
{
  "status": "illustrative",
  "id": "TC-001",
  "covers": [
    "AC-001",
    "FR-001",
    "FR-004"
  ],
  "steps": [
    {
      "type": "sql.assert",
      "query": "SELECT COUNT(*) FROM users WHERE email_address = :email",
      "params": {
        "email": "ana@ejemplo.es"
      },
      "expected": 0
    },
    {
      "type": "http.request",
      "method": "POST",
      "path": "/api/v1/users",
      "body": {
        "email": "ana@ejemplo.es",
        "password": "Password123"
      },
      "saveAs": "response"
    },
    {
      "type": "assert.equals",
      "actual": "$response.status",
      "expected": 201
    },
    {
      "type": "sql.assert",
      "query": "SELECT COUNT(*) FROM users WHERE email_address = :email AND account_status = 'pending'",
      "params": {
        "email": "ana@ejemplo.es"
      },
      "expected": 1
    }
  ]
}
```
