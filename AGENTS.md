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
- Treat YAML and FS formats, multilingual syntax, tooling and execution architecture as proposals until approved.
- Prefer verification against real application behavior, including API outputs and relevant persistent state, where appropriate.
- Do not claim tests passed without execution evidence. Record any validation that could not be performed.
