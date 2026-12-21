---
layout: default
title: "Reglas de negocio"
lang: es
---

# Reglas de negocio

[Inicio](../) · [English](../../artifacts/rules.html) · **Español**

Restricciones e invariantes reutilizables; vincular cada regla a requisitos y expresiones formales cuando existan.

**Estado: ejemplo y esquema propuestos; no aprobación real.**

[Ejemplo en el repositorio](../../examples/users/rules.yaml) · [Trazabilidad](../traceability.html)

```yaml
status: draft
rules:
  - {id: BR-001, requirement: FR-002, invariant: INV-001, expression: "unique(User, lowercase(email))"}
  - {id: BR-002, requirement: FR-003, expression: "length(password) >= 8"}
  - {id: BR-003, requirement: FR-004, expression: "status == PENDING_VERIFICATION"}

```
