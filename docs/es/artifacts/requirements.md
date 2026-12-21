---
layout: default
title: "Requisitos"
lang: es
---

# Requisitos

[Inicio](../) · [English](../../artifacts/requirements.html) · **Español**

Necesidades, objetivos, criterios de aceptación, origen y preguntas pendientes. YAML es una propuesta; revisar el significado por separado de la sintaxis.

**Estado: ejemplo y esquema propuestos; no aprobación real.**

[Ejemplo en el repositorio](../../examples/users/requirements.yaml) · [Trazabilidad](../traceability.html)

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
