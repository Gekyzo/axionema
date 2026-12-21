---
layout: default
title: Client + Functional
lang: en
---

# Axionema — Client + Functional

[Home](./) · **English** · [Español](es/client-functional.html)

**Conceptual definition v0.1 — stakeholder-approved direction. Detailed formats and implementation decisions remain proposals.**

## 1. Purpose

The Client + Functional segment is the autonomous part of Axionema responsible for defining, formalizing, maintaining and approving the expected behaviour of a software system.

It transforms business needs, user expectations and domain knowledge into structured, unambiguous, human-readable and machine-processable functional specifications.

It constitutes the source of functional truth for both DEV and QA, independently of their technologies, frameworks and implementation strategies.

- Client + Functional: define what must happen.
- DEV: implement approved expected behaviour.
- QA: independently verify implemented behaviour.

Both DEV and QA consume the approved functional specification as a shared functional contract. Neither may unilaterally redefine it.

## 2. Core principles

| Principle | Definition |
|---|---|
| Functional autonomy | Specifications can be developed independently of DEV and QA. |
| Technology independence | Behaviour is defined without prescribing implementation. |
| Human authority | Authorized stakeholders retain control over functional decisions and approvals. |
| AI-assisted definition | AI participates in elicitation, analysis, formalization and validation. |
| Determinism | Expected behaviour is precise enough to determine whether an outcome is correct. |
| Traceability | Specifications link to originating requirements. |
| Multilingual support | Stakeholders define and validate behaviour in their preferred language. |
| Versioning | Approved specifications are versioned and subject to controlled changes. |
| Testability | Expected behaviour is independently verifiable. |

## 3. Internal structure

Three complementary layers are proposed:

| Layer | Participants or components | Responsibility |
|---|---|---|
| Stakeholder | Clients, product owners, product managers, functional analysts | Business knowledge, intentions, decisions and approval |
| Functional intelligence | AI agents, requirements analysis, domain modelling, consistency validation | Interpretation, discovery and formalization |
| Functional artifact | Requirements, specifications, business rules, domain models | Persistent, versioned and validated knowledge |

The stakeholder layer provides business authority. The intelligence layer transforms business knowledge into formal definitions. The artifact layer preserves those definitions independently of individual conversations or AI sessions. Interaction between adjacent layers is bidirectional.

## 4. Responsibilities

### 4.1 Requirements elicitation

Capture and understand business needs through conversations, existing documentation, interviews and other stakeholder-provided information. AI should actively identify missing information, ambiguities, contradictory requirements, implicit assumptions and undefined business rules.

### 4.2 Functional decomposition

Proposed hierarchy:

- Project (PRJ)
  - Module (MOD)
    - Feature (FEA)
      - Use case (UC)
        - Behaviour / Scenario (SCN)

Each functional element should have a stable identifier, its own lifecycle and explicit relationships with other elements. The hierarchy is an organizational model, not a restriction on cross-module dependencies.

### 4.3 Domain modelling

Maintain a shared understanding of the business domain, including entities, terminology, actors, permissions, relationships, business rules, states, transitions and invariants.

For example, the meaning of a verified customer should be defined once and referenced consistently across applicable specifications.

### 4.4 Behaviour specification

Define what the system must do under particular circumstances, including:

- Preconditions and initial state.
- Actors and triggering actions.
- Expected outputs and outcomes.
- Business rules and constraints.
- Expected state changes.
- Exceptional and alternative flows.
- Acceptance criteria and relevant side effects.

The specification describes observable behaviour rather than underlying source code.

### 4.5 Functional validation

Before stakeholder approval, AI-assisted and deterministic validation mechanisms should verify that specifications are complete, consistent, traceable, sufficiently precise and independently testable.

This concerns the quality of the specification, not the correctness of the implemented application, which remains the responsibility of QA.

### 4.6 Approval and change management

Manage the lifecycle of functional definitions, preserving approved versions and identifying the impact of subsequent changes on related requirements, specifications, implementations and tests.

## 5. Functional artifacts

Proposed initial artifact categories:

| Artifact | Purpose | Proposed format |
|---|---|---|
| Requirements | Business needs and objectives | `.yaml` |
| Functional specifications | Expected system behaviour | `.efs` |
| Domain model | Business entities and relationships | `.yaml` |
| Business rules | Reusable constraints and invariants | `.yaml` |
| Glossary | Shared business terminology | `.yaml` |
| Approval records | Stakeholder decisions and approved versions | Structured metadata |

Exact schemas and syntax will be defined separately. EEFS could become Axionema's dedicated functional specification language, supporting multilingual keywords in a similar manner to Gherkin.

## 6. Functional lifecycle

| Stage | Purpose |
|---|---|
| 01 Discovery | Capture business needs and domain knowledge. |
| 02 Definition | Formalize requirements and expected behaviour. |
| 03 Validation | Detect inconsistencies, gaps and ambiguities. |
| 04 Stakeholder review | Review human-readable and structured artifacts. |
| 05 Approval | Establish a versioned functional baseline. |
| 06 Publication | Make the approved baseline available to DEV and QA. |

This lifecycle applies at the individual functional element level. Different features within a module may be at different stages simultaneously. Changes to approved specifications initiate a new revision without invalidating the historical baseline.

## 7. Relationship with DEV and QA

DEV and QA consume the same approved functional baseline independently. DEV provides feasibility feedback and QA provides functional feedback. Feedback is bidirectional, but functional authority remains within Client + Functional.

| Operation | Client + Functional | DEV | QA |
|---|---|---|---|
| Define requirements | Owns | Consulted | Consulted |
| Define behaviour | Owns | Consulted | Consulted |
| Approve behaviour | Owns | — | — |
| Implement behaviour | — | Owns | — |
| Design executable tests | Consulted | May contribute | Owns independent verification |
| Verify implementation | — | Internal verification | Owns independent verification |
| Request functional changes | Allowed | Allowed | Allowed |

## 8. AI autonomy

AI is not merely a documentation assistant.

| Activity | AI autonomy |
|---|---|
| Identify missing requirements | Autonomous |
| Detect contradictory specifications | Autonomous |
| Propose business rules | Assisted |
| Generate functional specifications | Autonomous drafting |
| Generate stakeholder questions | Autonomous |
| Validate artifact structure | Autonomous |
| Analyze change impact | Autonomous |
| Modify approved behaviour | Requires authorization |
| Approve functional baseline | Human authority |

The segment should maintain persistent functional knowledge, allowing AI agents to reason about the entire system rather than exclusively about the feature currently being discussed.

## 9. Portal capabilities

The Client + Functional workspace should provide these views:

| View | Purpose |
|---|---|
| Functional explorer | Navigate modules, features and use cases. |
| AI functional analyst | Discuss requirements and resolve ambiguities. |
| Requirements editor | Create, inspect and validate YAML artifacts. |
| Behaviour editor | Define and review functional specifications. |
| Domain knowledge | Manage entities, rules and terminology. |
| Traceability | Explore relationships between functional artifacts. |
| Approval center | Review changes and approve functional baselines. |
| Impact analysis | Identify dependencies affected by proposed changes. |

Stakeholders should be able to review both the rendered, human-readable representation of an artifact and its underlying structured source.

## 10. Definition of completion

A functional specification is ready for publication when its originating requirements are identified, its expected behaviour is unambiguous, relevant business rules are defined, acceptance criteria are independently verifiable, dependencies are documented and an authorized stakeholder has approved its version.

**Functional completion must not depend on the existence of an implementation or executable test suite.** This is essential to preserving the autonomy of the three segments.

## 11. Pending architectural decisions

| Decision | Initial proposal |
|---|---|
| Functional specification language | Dedicated multilingual EEFS language |
| Requirements format | YAML |
| Functional hierarchy | Project → Module → Feature → Use case → Scenario |
| AI architecture | Multiple specialized capabilities sharing functional knowledge |
| Approval granularity | Individual functional elements and versioned baselines |
| Artifact storage | Version-controlled structured files |
| Formal verification | Optional formal constraints and invariants |
| Segment integration | Shared, versioned functional contracts |

**Client + Functional operates as an autonomous functional knowledge system, not simply as the first stage of a software development pipeline.** It remains active throughout the application's entire lifecycle.

## 12. Decisions and artifacts

EFS (Executable Functional Specification) and `.efs` replace FS. Confirmed requirements: Spanish and English, EFS and YAML review, access for PMs, POs, customers, analysts and developers. Grammar, YAML schemas, FIR/TIR, compilers, technology and test planning are proposals. AI proposes; humans approve; execution is deterministic. QA retains independence and functional completion does not depend on DEV or QA.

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

[Traceability model](traceability.html)
