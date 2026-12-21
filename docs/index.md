---
layout: default
title: Axionema
lang: en
---

# Axionema

**English** · [Español](es/)

[Launch interactive demo](demo/)

AI-assisted, behaviour-driven delivery.

Axionema is an early-stage framework for requirements, functional specifications and testing, with the goal of turning stakeholder-approved behaviour into traceable, executable verification against real applications.

## Documentation

Documentation is under development. Pages will be added as their content is defined and reviewed.

- [Client + Functional](client-functional.html) — conceptual definition of the functional authority segment.

[Project repository](https://github.com/Gekyzo/axionema)

## Interactive demo

[Open the Axionema workspace prototype](demo/) — illustrative requirements, specifications, implementation and independent QA.

Switch the demo role in the header or sidebar to explore the approved prototype permissions. Changes last until reload. The demo simulates permissions in the browser and provides no authentication.

| Profile | Opens on | Available actions |
| --- | --- | --- |
| Client | Requirements | Edit requests, review scenarios and approve requirements. Findings are hidden. |
| Functional analyst | Documents | Edit requests, requirements, documents, scenarios and glossary entries. |
| Product Owner | Requests | Edit requests, review scenarios and approve requirements. |
| DEV | Implementation | Check technical tasks and simulate implementation after approval. Requests are hidden. |
| QA | Test cases | Edit findings, simulate executions after implementation and inspect evidence. Requests are hidden. |
| Project Manager | Dashboard | Monitor progress and delivery risks with read-only access. |

All profiles can inspect traceability. Findings represent pending verification in this demo. Changes to requirements, YAML or EFS reopen approval and reset implementation and QA. Draft text does not drive simulated tests.

## Artifacts

- [Requirements](artifacts/requirements.html)
- [Executable Functional Specification (EFS)](artifacts/efs.html)
- [Domain model](artifacts/domain.html)
- [Business rules](artifacts/rules.html)
- [Glossary](artifacts/glossary.html)
- [Approval records](artifacts/approvals.html)
- [Discovery record](artifacts/discovery.html)
- [Test plan](artifacts/test-plan.html)
- [Technical bindings](artifacts/bindings.html)
- [Functional Intermediate Representation (FIR)](artifacts/fir.html)
- [Test Intermediate Representation (TIR)](artifacts/tir.html)
- [Execution evidence](artifacts/evidence.html)
- [Traceability](traceability.html)
