---
layout: default
title: "Representación funcional intermedia (FIR)"
lang: es
---

# Representación funcional intermedia (FIR)

[Inicio](../) · [English](../../artifacts/fir.html) · **Español**

Modelo JSON derivado propuesto desde EFS localizado mediante lexer, parser y validación semántica; identificadores canónicos, expresiones tipadas y referencias. No es una autoridad editable independiente.

**Estado: ejemplo y esquema propuestos; no aprobación real.**

[Ejemplo en el repositorio](../../examples/users/create-user.fir.json) · [Trazabilidad](../traceability.html)

```json
{
  "status": "illustrative",
  "feature": "USR-001",
  "source": "create-user.efs",
  "operation": "user.create",
  "requirements": [
    "FR-001",
    "FR-002",
    "FR-003",
    "FR-004"
  ],
  "invariants": [
    {
      "id": "INV-001",
      "expression": "unique(User, lowercase(email))"
    }
  ],
  "acceptance": [
    "AC-001",
    "AC-002",
    "AC-003"
  ]
}
```
