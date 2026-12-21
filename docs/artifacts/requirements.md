---
layout: default
title: "Requirements"
lang: en
---

# Requirements

[Home](../) · **English** · [Español](../es/artifacts/requirements.html)

Business needs, objectives, acceptance criteria, source and unresolved questions. YAML is proposed; review meaning separately from syntax.

**Status: proposed example and schema; not an actual approval.**

[Repository example](../examples/users/requirements.yaml) · [Traceability](../traceability.html)

```yaml
status: draft
feature: USR-001
requirements:
  - id: FR-001
    intent: Visitors can register
    acceptance: [AC-001]
  - id: FR-002
    intent: Reject duplicate email ignoring case
    acceptance: [AC-002]
  - id: FR-003
    intent: Password has at least eight characters
    acceptance: [AC-003]
  - id: FR-004
    intent: New account awaits verification
    acceptance: [AC-001]

```
