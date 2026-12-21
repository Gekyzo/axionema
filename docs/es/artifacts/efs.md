---
layout: default
title: "Especificación funcional ejecutable (EFS)"
lang: es
---

# Especificación funcional ejecutable (EFS)

[Inicio](../) · [English](../../artifacts/efs.html) · **Español**

Contrato de comportamiento aprobado, independiente de la implementación. Secciones sugeridas: metadatos, contexto, objetivos, alcance, glosario, actores, dominio, requisitos, reglas, casos de uso, estados, contratos, invariantes, escenarios, propiedades, datos, requisitos no funcionales, trazabilidad, preguntas y aprobación. Secciones incrementales. Gramática propuesta: palabras clave localizadas, lenguaje natural controlado y expresiones formales; el texto libre no es ejecutable. Castellano e inglés comparten identificadores semánticos. Los contratos distinguen precondiciones y postcondiciones de éxito de resultados de error. Las propiedades se verifican por muestreo, no por demostración matemática.

**Estado: ejemplo y esquema propuestos; no aprobación real.**

[Ejemplo en el repositorio](../../examples/users/create-user.efs) · [Trazabilidad](../traceability.html)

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
