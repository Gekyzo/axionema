---
layout: default
title: "Plan de pruebas"
lang: es
---

# Plan de pruebas

[Inicio](../) · [English](../../artifacts/test-plan.html) · **Español**

Formato .tests.efs propuesto. QA conserva el diseño independiente; Cliente + Funcional revisa resultados esperados. Incluir casos positivos, negativos, límites, equivalencias, estados, permisos, concurrencia y propiedades según proceda. Los enlaces de cobertura no demuestran exhaustividad.

**Estado: ejemplo y esquema propuestos; no aprobación real.**

[Ejemplo en el repositorio](../../examples/users/create-user.tests.efs) · [Trazabilidad](../traceability.html)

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
