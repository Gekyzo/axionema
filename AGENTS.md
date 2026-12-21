# AGENTS.md

## Repository policy

Canonical repository: https://github.com/Gekyzo/axionema
SSH: git@github.com:Gekyzo/axionema.git
Default branch: main

- Treat this repository as the single source of truth across Axionema conversations.
- Read AGENTS.md before repository-related work and consult the latest relevant repository contents before proposing changes.
- Store approved requirements, specifications, architectural decisions, schemas, prototypes and source code in the repository.
- Maintain traceability between requirements, functional specifications and tests.
- Distinguish proposals from approved decisions; preserve approved decisions unless explicitly superseded.
- Use feature branches and pull requests for proposed changes. Never commit directly to main without explicit authorization, except for requested initial bootstrapping.
- Report modified files, validation results, commits, pending decisions and access limitations after each task.
- Never publish credentials, secrets or confidential customer information. This repository is public.

## Specification and testing guidance

- Keep specifications readable by stakeholders and suitable for automated validation.
- Preserve stable identifiers and explicit links between requirements, behavior, acceptance criteria, tests and execution evidence.
- Use EFS (Executable Functional Specification), extension `.efs`, replacing FS. Support Spanish and English and stakeholder review of EFS and YAML. Treat exact YAML schemas, EFS grammar, tooling and execution architecture as proposals until approved.
- Prefer verification against real application behavior, including API outputs and relevant persistent state, where appropriate.
- Do not claim tests passed without execution evidence. Record any validation that could not be performed.

## Documentation policy

- Use GitHub Pages as the public documentation portal, with Jekyll and Markdown under `docs/`.
- Develop and review documentation incrementally, page by page.
- Maintain English documentation at the existing URLs and equivalent Spanish translations under `docs/es/`. Keep language-switching links and substantive content synchronized; preserve identifiers and approval status across languages.
- Keep `README.md` concise and focused on the project overview.
- Distinguish conceptual proposals from approved specifications.
- Use this file as the authoritative working conventions; avoid duplicating it in separate instructions files.

## Visual assets policy

- Store shared logos, diagrams and illustrations under `assets/`.
- Prefer native SVG for logos and architectural diagrams.
- Explicitly constrain embedded logo dimensions while preserving aspect ratio.
- Preserve original assets when creating alternative versions.
- Verify visual rendering before claiming successful integration; report any verification or transfer limitations.

## Conceptual architecture

Axionema's current conceptual model comprises three autonomous parts:

- **Client + Functional:** define and approve expected behaviour.
- **DEV:** implement approved behaviour.
- **QA:** independently verify implemented behaviour.

Preserve their separation of responsibilities and independent verification capabilities when designing workflows, interfaces and shared artifacts. Detailed architectural decisions remain proposals until approved.

## Project continuity

- Record durable project decisions, requirements, specifications and conventions in the repository so they remain accessible across independent conversations.
- Consult current repository contents rather than relying exclusively on previous conversations.
