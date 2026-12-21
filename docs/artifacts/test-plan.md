---
layout: default
title: "Test plan"
lang: en
---

# Test plan

[Home](../) · **English** · [Español](../es/artifacts/test-plan.html)

Proposed .tests.efs format. QA owns independent test design; Client + Functional reviews expected outcomes. Include positive, negative, boundary, equivalence, state, permission, concurrency and property cases as applicable. Coverage links are not proof of completeness.

**Status: proposed example and schema; not an actual approval.**

[Repository example](../examples/users/create-user.tests.efs) · [Traceability](../traceability.html)

```text
# language: es
# status: draft; QA proposal
Plan de pruebas: USR-001
  Escenario TC-001: Registro válido
    Cubre: AC-001, FR-001, FR-004, BR-003
    Dado que no existe ana@ejemplo.es
    Cuando user.create con contraseña Password123
    Entonces éxito y un usuario PENDING_VERIFICATION
  Escenario TC-002: Duplicado con mayúsculas
    Cubre: AC-002, FR-002, BR-001, INV-001
    Dado que existe ana@ejemplo.es
    Cuando user.create con ANA@ejemplo.es
    Entonces duplicate_email y usuarios sin cambios
  Propiedad TC-003: Contraseñas cortas
    Cubre: AC-003, FR-003, BR-002
    Para toda contraseña de longitud entre 0 y 7
    Entonces invalid_password y usuarios sin cambios
    Verificación: 1000 muestras, semilla 42
  # Additional proposed boundary cases: 8 and 9 characters; concurrent duplicate registration.

```
