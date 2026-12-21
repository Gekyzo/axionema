---
layout: default
title: Axionema
lang: es
---

# Axionema

[English](../) · **Español**

[Abrir la demo interactiva](../demo/)

Desarrollo guiado por el comportamiento y asistido por IA.

Axionema es un framework en fase inicial para requisitos, especificaciones funcionales y pruebas, cuyo objetivo es transformar el comportamiento aprobado por las partes interesadas en verificaciones trazables y ejecutables sobre aplicaciones reales.

## Documentación

La documentación está en desarrollo. Se añadirán páginas a medida que se defina y revise su contenido.

- [Cliente + Funcional](client-functional.html) — definición conceptual del segmento de autoridad funcional.

[Repositorio del proyecto](https://github.com/Gekyzo/axionema)

## Demo interactiva

[Explorar el prototipo de espacio de trabajo de Axionema](../demo/) — ejemplos de requisitos, especificaciones, implementación y QA independiente.

Cambia el perfil de la demo en la cabecera o la barra lateral para explorar los permisos aprobados para el prototipo. Los cambios duran hasta que recargues la página. La demo simula los permisos en el navegador y no ofrece autenticación.

| Perfil | Página inicial | Acciones disponibles |
| --- | --- | --- |
| Cliente | Requisitos | Editar solicitudes, revisar escenarios y aprobar requisitos. Los hallazgos están ocultos. |
| Analista funcional | Documentos | Editar solicitudes, requisitos, documentos, escenarios y términos del glosario. |
| Product Owner | Solicitudes | Editar solicitudes, revisar escenarios y aprobar requisitos. |
| DEV | Implementación | Consultar tareas técnicas y simular la implementación tras la aprobación. Las solicitudes están ocultas. |
| QA | Casos de prueba | Editar hallazgos, simular ejecuciones tras la implementación y consultar evidencias. Las solicitudes están ocultas. |
| Jefe de proyecto | Panel | Consultar el progreso y los riesgos de entrega con acceso de solo lectura. |

Todos los perfiles pueden consultar la trazabilidad. En esta demo los hallazgos representan verificaciones pendientes. Los cambios en requisitos, YAML o EFS reabren la aprobación y reinician los estados de implementación y QA. El texto de los borradores no controla las pruebas simuladas.

## Artefactos

- [Requisitos](artifacts/requirements.html)
- [Especificación funcional ejecutable (EFS)](artifacts/efs.html)
- [Modelo del dominio](artifacts/domain.html)
- [Reglas de negocio](artifacts/rules.html)
- [Glosario](artifacts/glossary.html)
- [Registros de aprobación](artifacts/approvals.html)
- [Registro de descubrimiento](artifacts/discovery.html)
- [Plan de pruebas](artifacts/test-plan.html)
- [Vinculaciones técnicas](artifacts/bindings.html)
- [Representación funcional intermedia (FIR)](artifacts/fir.html)
- [Representación intermedia de pruebas (TIR)](artifacts/tir.html)
- [Evidencias de ejecución](artifacts/evidence.html)
- [Trazabilidad](traceability.html)
