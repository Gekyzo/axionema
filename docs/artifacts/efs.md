---
layout: default
title: "Executable Functional Specification (EFS)"
lang: en
---

# Executable Functional Specification (EFS)

[Home](../) · **English** · [Español](../es/artifacts/efs.html)

The approved behaviour contract, independent of implementation. Suggested sections: metadata, context, objectives, scope, glossary, actors, domain, requirements, rules, use cases, states, contracts, invariants, scenarios, properties, data, non-functional requirements, traceability, open questions and approval. Sections may be incremental. Grammar is proposed: localized keywords, controlled natural language and formal expressions; free prose is not executable. Spanish and English share stable semantic IDs. Contracts distinguish successful preconditions/postconditions from error outcomes. Properties use sampled verification, not mathematical proof.

**Status: proposed example and schema; not an actual approval.**

[Repository example](../examples/users/create-user.efs) · [Traceability](../traceability.html)

```text
# language: es
# status: draft; illustrative grammar
Funcionalidad USR-001: Creación de usuario
  Requisito FR-001: El visitante puede registrarse
  Regla de negocio BR-001: Correo único sin distinguir mayúsculas (FR-002)
  Regla de negocio BR-002: Contraseña de al menos 8 caracteres (FR-003)
  Regla de negocio BR-003: Estado pendiente de verificación (FR-004)
  Operación OP-001: user.create
    Requiere: longitud(contraseña) >= 8
    Garantiza si es satisfactoria: usuario.estado = PENDING_VERIFICATION
  Invariante INV-001: único(Usuario, minúsculas(correo))
  Escenario AC-001: Registro válido
    Dado que el correo no existe
    Cuando el visitante crea un usuario con contraseña válida
    Entonces existe un nuevo usuario pendiente de verificación
  Escenario AC-002: Correo duplicado
    Dado que existe ana@ejemplo.es
    Cuando se registra ANA@ejemplo.es
    Entonces se rechaza la operación y los usuarios no cambian
  Escenario AC-003: Contraseña corta
    Dado que el correo no existe
    Cuando se registra con contraseña de 7 caracteres
    Entonces se rechaza la operación y los usuarios no cambian

```
