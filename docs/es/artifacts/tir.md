---
layout: default
title: "Representación intermedia de pruebas (TIR)"
lang: es
---

# Representación intermedia de pruebas (TIR)

[Inicio](../) · [English](../../artifacts/tir.html) · **Español**

Instrucciones deterministas propuestas compiladas desde FIR, plan y vinculaciones. Ejecutar contra interfaces reales y fixtures aislados; ningún LLM decide el resultado. Exportar a frameworks existentes es opcional.

**Estado: ejemplo y esquema propuestos; no aprobación real.**

[Ejemplo en el repositorio](../../examples/users/TC-001.test.json) · [Trazabilidad](../traceability.html)

```json
{
  "status": "illustrative",
  "id": "TC-001",
  "covers": [
    "AC-001",
    "FR-001",
    "FR-004"
  ],
  "steps": [
    {
      "type": "sql.assert",
      "query": "SELECT COUNT(*) FROM users WHERE email_address = :email",
      "params": {
        "email": "ana@ejemplo.es"
      },
      "expected": 0
    },
    {
      "type": "http.request",
      "method": "POST",
      "path": "/api/v1/users",
      "body": {
        "email": "ana@ejemplo.es",
        "password": "Password123"
      },
      "saveAs": "response"
    },
    {
      "type": "assert.equals",
      "actual": "$response.status",
      "expected": 201
    },
    {
      "type": "sql.assert",
      "query": "SELECT COUNT(*) FROM users WHERE email_address = :email AND account_status = 'pending'",
      "params": {
        "email": "ana@ejemplo.es"
      },
      "expected": 1
    }
  ]
}
```
