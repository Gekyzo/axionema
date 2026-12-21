---
layout: default
title: "Vinculaciones técnicas"
lang: es
---

# Vinculaciones técnicas

[Inicio](../) · [English](../../artifacts/bindings.html) · **Español**

Mapeo YAML propuesto de operaciones, resultados y entidades a HTTP y SQL (posteriormente eventos, gRPC o navegador). DEV aporta interfaces; QA valida los mapeos independientemente. No redefinir el comportamiento para ajustarlo a la implementación.

**Estado: ejemplo y esquema propuestos; no aprobación real.**

[Ejemplo en el repositorio](../../examples/users/users.bindings.yaml) · [Trazabilidad](../traceability.html)

```yaml
status: draft
operations:
  user.create:
    adapter: http
    method: POST
    path: /api/v1/users
    outcomes: {success: 201, duplicate_email: 409, invalid_password: 400}
entities:
  User:
    adapter: sql
    table: users
    fields: {email: email_address, status: account_status}
    values: {PENDING_VERIFICATION: pending}

```
