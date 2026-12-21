---
layout: default
title: "Modelo del dominio"
lang: es
---

# Modelo del dominio

[Inicio](../) · [English](../../artifacts/domain.html) · **Español**

Entidades, atributos, actores, permisos, estados y transiciones; reutilizables con independencia del esquema de almacenamiento.

**Estado: ejemplo y esquema propuestos; no aprobación real.**

[Ejemplo en el repositorio](../../examples/users/domain.yaml) · [Trazabilidad](../traceability.html)

```yaml
status: draft
entities:
  User:
    fields: {email: email, status: UserStatus}
    states: [PENDING_VERIFICATION, ACTIVE, BLOCKED]
    transitions:
      - {from: PENDING_VERIFICATION, to: ACTIVE, action: verifyEmail}
actors: [visitor]

```
