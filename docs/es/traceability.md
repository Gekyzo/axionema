---
layout: default
title: Trazabilidad
lang: es
---

# Modelo de trazabilidad

[Inicio](./) · [English](../traceability.html)

Propuesta de modelo: relaciones muchos a muchos con identificadores estables y revisiones.

| Requirement | Rule | Acceptance | Test | Evidence |
|---|---|---|---|---|
| FR-001 | — | AC-001 | TC-001 | not_run |
| FR-004 | BR-003 | AC-001 | TC-001 | not_run |
| FR-002 | BR-001 / INV-001 | AC-002 | TC-002 | not_run |
| FR-003 | BR-002 | AC-003 | TC-003 | not_run |

Necesidad → requisito → EFS (regla, contrato, criterio) → plan QA → vinculación → TIR → evidencia. Registrar versión y huella de línea base, revisión de implementación y entorno. Cambios crean revisiones y marcan dependencias para revisión, sin borrar evidencia histórica. Cobertura trazada no equivale a cumplimiento ni prueba formal. Validar referencias, duplicados, requisitos sin pruebas y pruebas huérfanas.
