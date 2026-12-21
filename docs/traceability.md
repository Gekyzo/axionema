---
layout: default
title: Traceability
lang: en
---

# Traceability model

[Home](./) · [Español](es/traceability.html)

Proposed model: many-to-many links with stable IDs and revisions.

| Requirement | Rule | Acceptance | Test | Evidence |
|---|---|---|---|---|
| FR-001 | — | AC-001 | TC-001 | not_run |
| FR-004 | BR-003 | AC-001 | TC-001 | not_run |
| FR-002 | BR-001 / INV-001 | AC-002 | TC-002 | not_run |
| FR-003 | BR-002 | AC-003 | TC-003 | not_run |

Need → requirement → EFS (rule, contract, criterion) → QA plan → binding → TIR → evidence. Record baseline version and digest, implementation revision and environment. Changes create revisions and mark dependencies for review without deleting historical evidence. Linked coverage is not compliance or formal proof. Validate references, duplicates, uncovered requirements and orphan tests.
