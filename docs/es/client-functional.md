---
layout: default
title: Cliente + Funcional
lang: es
---

# Axionema — Cliente + Funcional

[Inicio](./) · [English](../client-functional.html) · **Español**

**Definición conceptual v0.1 — orientación aprobada por las partes interesadas. Los formatos detallados y las decisiones de implementación siguen siendo propuestas.**

## 1. Propósito

El segmento Cliente + Funcional es la **parte autónoma** de Axionema responsable de definir, formalizar, mantener y aprobar el comportamiento esperado de un sistema de software.

Transforma las necesidades de negocio, las expectativas de los usuarios y el conocimiento del dominio en especificaciones funcionales estructuradas, inequívocas, legibles por personas y procesables por máquinas.

Constituye la **fuente de verdad funcional** para DEV y QA, con independencia de sus tecnologías, frameworks y estrategias de implementación.

- Cliente + Funcional: define qué debe ocurrir.
- DEV: implementa el comportamiento esperado aprobado.
- QA: verifica de forma independiente el comportamiento implementado.

DEV y QA consumen la especificación funcional aprobada como **contrato funcional compartido**. Ninguno puede redefinirla unilateralmente.


<div style="margin: 1.5rem 0;">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 220" role="img" aria-labelledby="contract-title" style="width:100%;max-width:640px;height:auto;display:block;margin:auto;font-family:system-ui,sans-serif"><title id="contract-title">Contrato funcional compartido</title><defs><marker id="contract-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 Z" fill="#64748b"/></marker></defs><g stroke="#64748b" stroke-width="2" fill="none"><path d="M320 52 V75" marker-end="url(#contract-arrow)"/><path d="M320 122 V140 H157 V155 M320 140 H483 V155" marker-end="url(#contract-arrow)"/></g><rect x="160" y="8" width="320" height="44" rx="8" fill="#dbeafe" stroke="#64748b"/><text x="320" y="35" text-anchor="middle" font-size="17" fill="#172554">Cliente + Funcional</text><rect x="160" y="78" width="320" height="44" rx="8" fill="#f1f5f9" stroke="#64748b"/><text x="320" y="105" text-anchor="middle" font-size="17" fill="#172554">Especificación aprobada</text><rect x="12" y="158" width="290" height="44" rx="8" fill="#f1f5f9" stroke="#64748b"/><text x="157" y="185" text-anchor="middle" font-size="17" fill="#172554">DEV: implementación</text><rect x="338" y="158" width="290" height="44" rx="8" fill="#f1f5f9" stroke="#64748b"/><text x="483" y="185" text-anchor="middle" font-size="17" fill="#172554">QA: verificación independiente</text></svg>
</div>

## 2. Principios fundamentales

| Principio | Definición |
|---|---|
| Autonomía funcional | Las especificaciones pueden desarrollarse independientemente de DEV y QA. |
| Independencia tecnológica | El comportamiento se define sin prescribir la implementación. |
| Autoridad humana | Las partes interesadas autorizadas conservan el control de las decisiones y aprobaciones funcionales. |
| Definición asistida por IA | La IA participa en la obtención, el análisis, la formalización y la validación. |
| Determinismo | El comportamiento esperado es suficientemente preciso para determinar si un resultado es correcto. |
| Trazabilidad | Las especificaciones se vinculan a los requisitos de origen. |
| Soporte multilingüe | Las partes interesadas definen y validan el comportamiento en su idioma preferido. |
| Versionado | Las especificaciones aprobadas se versionan y están sujetas a cambios controlados. |
| Verificabilidad | El comportamiento esperado puede verificarse de forma independiente. |

## 3. Estructura interna

Se proponen tres capas complementarias:

| Capa | Participantes o componentes | Responsabilidad |
|---|---|---|
| Partes interesadas | Clientes, product owners, product managers, analistas funcionales | Conocimiento de negocio, intenciones, decisiones y aprobación |
| Inteligencia funcional | Agentes de IA, análisis de requisitos, modelado del dominio, validación de consistencia | Interpretación, descubrimiento y formalización |
| Artefactos funcionales | Requisitos, especificaciones, reglas de negocio, modelos del dominio | Conocimiento persistente, versionado y validado |

La primera capa aporta la autoridad de negocio. La capa de inteligencia transforma el conocimiento de negocio en definiciones formales. La capa de artefactos conserva dichas definiciones independientemente de las conversaciones individuales o sesiones de IA. La interacción entre capas adyacentes es bidireccional.


<div style="margin: 1.5rem 0;">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 204" role="img" aria-labelledby="layers-title" style="width:100%;max-width:640px;height:auto;display:block;margin:auto;font-family:system-ui,sans-serif"><title id="layers-title">Capas funcionales</title><defs><marker id="layers-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 Z" fill="#64748b"/></marker></defs><g stroke="#64748b" stroke-width="2" fill="none"><path d="M320 52 V69" marker-end="url(#layers-arrow)"/><path d="M320 116 V133" marker-end="url(#layers-arrow)"/></g><rect x="100" y="8" width="440" height="44" rx="8" fill="#dbeafe" stroke="#64748b"/><text x="320" y="35" text-anchor="middle" font-size="17" fill="#172554">Partes interesadas</text><rect x="100" y="72" width="440" height="44" rx="8" fill="#f1f5f9" stroke="#64748b"/><text x="320" y="99" text-anchor="middle" font-size="17" fill="#172554">Inteligencia funcional</text><rect x="100" y="136" width="440" height="44" rx="8" fill="#f1f5f9" stroke="#64748b"/><text x="320" y="163" text-anchor="middle" font-size="17" fill="#172554">Artefactos funcionales</text></svg>
</div>

## 4. Responsabilidades

### 4.1 Obtención de requisitos

Capturar y comprender las necesidades de negocio mediante conversaciones, documentación existente, entrevistas y otra información proporcionada por las partes interesadas. La IA debe identificar activamente información ausente, ambigüedades, requisitos contradictorios, supuestos implícitos y reglas de negocio sin definir.

### 4.2 Descomposición funcional

Jerarquía propuesta:

- Proyecto (PRJ)
  - Módulo (MOD)
    - Funcionalidad (FEA)
      - Caso de uso (UC)
        - Comportamiento / Escenario (SCN)

Cada elemento funcional debe tener un **identificador estable**, su propio ciclo de vida y relaciones explícitas con otros elementos. La jerarquía es un modelo organizativo, no una restricción de las dependencias entre módulos.

### 4.3 Modelado del dominio

Mantener una comprensión compartida del dominio de negocio, incluyendo entidades, terminología, actores, permisos, relaciones, reglas de negocio, estados, transiciones e invariantes.

Por ejemplo, el significado de un cliente verificado debe definirse una sola vez y referenciarse de manera coherente en todas las especificaciones aplicables.

### 4.4 Especificación del comportamiento

Definir qué debe hacer el sistema en determinadas circunstancias, incluyendo:

- Precondiciones y estado inicial.
- Actores y acciones desencadenantes.
- Salidas y resultados esperados.
- Reglas y restricciones de negocio.
- Cambios de estado esperados.
- Flujos excepcionales y alternativos.
- Criterios de aceptación y efectos secundarios relevantes.

La especificación describe el **comportamiento observable**, no el código fuente subyacente.

### 4.5 Validación funcional

Antes de la aprobación, los mecanismos de validación asistidos por IA y deterministas deben verificar que las especificaciones sean completas, coherentes, trazables, suficientemente precisas y verificables de forma independiente.

Esto concierne a la **calidad de la especificación**, no a la corrección de la aplicación implementada, que sigue siendo responsabilidad de QA.

### 4.6 Aprobación y gestión de cambios

Gestionar el ciclo de vida de las definiciones funcionales, conservando las versiones aprobadas e identificando el impacto de cambios posteriores sobre requisitos, especificaciones, implementaciones y pruebas relacionados.

## 5. Artefactos funcionales

Categorías iniciales de artefactos propuestas:

| Artefacto | Propósito | Formato propuesto |
|---|---|---|
| Requisitos | Necesidades y objetivos de negocio | `.yaml` |
| Especificaciones funcionales | Comportamiento esperado del sistema | `.efs` |
| Modelo del dominio | Entidades y relaciones de negocio | `.yaml` |
| Reglas de negocio | Restricciones e invariantes reutilizables | `.yaml` |
| Glosario | Terminología de negocio compartida | `.yaml` |
| Registros de aprobación | Decisiones de las partes interesadas y versiones aprobadas | Metadatos estructurados |

Los esquemas y la sintaxis exactos se definirán por separado. EFS podría convertirse en el lenguaje de especificación funcional propio de Axionema, con palabras clave multilingües de forma similar a Gherkin.

## 6. Ciclo de vida funcional

| Etapa | Propósito |
|---|---|
| 01 Descubrimiento | Capturar necesidades y conocimiento de negocio. |
| 02 Definición | Formalizar requisitos y comportamiento esperado. |
| 03 Validación | Detectar incoherencias, carencias y ambigüedades. |
| 04 Revisión por las partes interesadas | Revisar artefactos legibles por personas y estructurados. |
| 05 Aprobación | Establecer una línea base funcional versionada. |
| 06 Publicación | Poner la línea base aprobada a disposición de DEV y QA. |

Este ciclo se aplica a cada elemento funcional individual. Distintas funcionalidades de un módulo pueden encontrarse simultáneamente en etapas diferentes. Los cambios en especificaciones aprobadas inician una nueva revisión sin invalidar la línea base histórica.


<div style="margin: 1.5rem 0;">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 396" role="img" aria-labelledby="lifecycle-title" style="width:100%;max-width:640px;height:auto;display:block;margin:auto;font-family:system-ui,sans-serif"><title id="lifecycle-title">Ciclo de vida funcional</title><defs><marker id="lifecycle-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 Z" fill="#64748b"/></marker></defs><g stroke="#64748b" stroke-width="2" fill="none"><path d="M320 52 V69" marker-end="url(#lifecycle-arrow)"/><path d="M320 116 V133" marker-end="url(#lifecycle-arrow)"/><path d="M320 180 V197" marker-end="url(#lifecycle-arrow)"/><path d="M320 244 V261" marker-end="url(#lifecycle-arrow)"/><path d="M320 308 V325" marker-end="url(#lifecycle-arrow)"/></g><rect x="100" y="8" width="440" height="44" rx="8" fill="#dbeafe" stroke="#64748b"/><text x="320" y="35" text-anchor="middle" font-size="17" fill="#172554">Descubrimiento</text><rect x="100" y="72" width="440" height="44" rx="8" fill="#f1f5f9" stroke="#64748b"/><text x="320" y="99" text-anchor="middle" font-size="17" fill="#172554">Definición</text><rect x="100" y="136" width="440" height="44" rx="8" fill="#f1f5f9" stroke="#64748b"/><text x="320" y="163" text-anchor="middle" font-size="17" fill="#172554">Validación</text><rect x="100" y="200" width="440" height="44" rx="8" fill="#f1f5f9" stroke="#64748b"/><text x="320" y="227" text-anchor="middle" font-size="17" fill="#172554">Revisión</text><rect x="100" y="264" width="440" height="44" rx="8" fill="#f1f5f9" stroke="#64748b"/><text x="320" y="291" text-anchor="middle" font-size="17" fill="#172554">Aprobación</text><rect x="100" y="328" width="440" height="44" rx="8" fill="#f1f5f9" stroke="#64748b"/><text x="320" y="355" text-anchor="middle" font-size="17" fill="#172554">Publicación</text></svg>
</div>

## 7. Relación con DEV y QA

DEV y QA consumen de forma independiente la misma **línea base funcional aprobada**. DEV aporta comentarios sobre viabilidad y QA aporta comentarios funcionales. La comunicación es bidireccional, pero la **autoridad funcional** permanece en Cliente + Funcional.

| Operación | Cliente + Funcional | DEV | QA |
|---|---|---|---|
| Definir requisitos | Responsable | Consultado | Consultado |
| Definir comportamiento | Responsable | Consultado | Consultado |
| Aprobar comportamiento | Responsable | — | — |
| Implementar comportamiento | — | Responsable | — |
| Diseñar pruebas ejecutables | Consultado | Puede contribuir | Responsable de la verificación independiente |
| Verificar implementación | — | Verificación interna | Responsable de la verificación independiente |
| Solicitar cambios funcionales | Permitido | Permitido | Permitido |

## 8. Autonomía de la IA

La IA no es un mero asistente de documentación.

| Actividad | Autonomía de la IA |
|---|---|
| Identificar requisitos ausentes | Autónoma |
| Detectar especificaciones contradictorias | Autónoma |
| Proponer reglas de negocio | Asistida |
| Generar especificaciones funcionales | Redacción autónoma |
| Generar preguntas para las partes interesadas | Autónoma |
| Validar la estructura de los artefactos | Autónoma |
| Analizar el impacto de cambios | Autónoma |
| Modificar comportamiento aprobado | Requiere autorización |
| Aprobar la línea base funcional | Autoridad humana |

El segmento debe mantener conocimiento funcional persistente, permitiendo a los agentes de IA razonar sobre todo el sistema y no exclusivamente sobre la funcionalidad que se está tratando.

### 8.1 Evaluación del descubrimiento asistida por IA

**El descubrimiento es una evaluación activa, no una mera transcripción de las declaraciones de las partes interesadas.** El analista funcional de IA debe contrastar continuamente la información nueva con los requisitos, artefactos EFS, modelos del dominio, reglas de negocio, glosario y decisiones previas.

| Dimensión de evaluación | Qué debe investigar la IA |
|---|---|
| **Carencias de cobertura** | Actores, casos de uso, flujos alternativos, excepciones, límites y transiciones de estado ausentes. |
| **Incoherencias** | Requisitos contradictorios, reglas incompatibles y declaraciones contradictorias. |
| **Ambigüedad** | Términos sin definir, resultados vagos, responsabilidades poco claras y criterios medibles ausentes. |
| **Supuestos implícitos** | Valores por defecto, permisos, dependencias y restricciones de negocio sin confirmar. |
| **Trazabilidad y verificabilidad** | Referencias de origen ausentes, resultados no observables y requisitos sin criterios de aceptación verificables. |
| **Impacto entre funcionalidades** | Conflictos con comportamiento aprobado o dependencias de otros módulos. |


<div style="margin: 1.5rem 0;">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 332" role="img" aria-labelledby="descubrimiento-title" style="width:100%;max-width:640px;height:auto;display:block;margin:auto;font-family:system-ui,sans-serif"><title id="descubrimiento-title">Evaluación iterativa del descubrimiento</title><defs><marker id="descubrimiento-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 Z" fill="#64748b"/></marker></defs><g stroke="#64748b" stroke-width="2" fill="none"><path d="M320 52 V69" marker-end="url(#descubrimiento-arrow)"/><path d="M320 116 V133" marker-end="url(#descubrimiento-arrow)"/><path d="M320 180 V197" marker-end="url(#descubrimiento-arrow)"/><path d="M320 244 V261" marker-end="url(#descubrimiento-arrow)"/></g><rect x="100" y="8" width="440" height="44" rx="8" fill="#dbeafe" stroke="#64748b"/><text x="320" y="35" text-anchor="middle" font-size="17" fill="#172554">Información y conocimiento previo</text><rect x="100" y="72" width="440" height="44" rx="8" fill="#f1f5f9" stroke="#64748b"/><text x="320" y="99" text-anchor="middle" font-size="17" fill="#172554">Evaluación IA: carencias y conflictos</text><rect x="100" y="136" width="440" height="44" rx="8" fill="#f1f5f9" stroke="#64748b"/><text x="320" y="163" text-anchor="middle" font-size="17" fill="#172554">Hallazgos y preguntas concretas</text><rect x="100" y="200" width="440" height="44" rx="8" fill="#f1f5f9" stroke="#64748b"/><text x="320" y="227" text-anchor="middle" font-size="17" fill="#172554">Decisiones humanas y registro actualizado</text><rect x="100" y="264" width="440" height="44" rx="8" fill="#f1f5f9" stroke="#64748b"/><text x="320" y="291" text-anchor="middle" font-size="17" fill="#172554">Reevaluar antes de avanzar</text></svg>
</div>


**Flujo de evaluación propuesto:** la IA registra cada hallazgo en el [registro de descubrimiento](artifacts/discovery.html), vinculando las declaraciones de origen y los identificadores de artefactos afectados. Cada hallazgo debe incluir identificador estable, categoría, gravedad, justificación, evidencia, pregunta concreta, responsable y estado de resolución. Se distinguen hechos confirmados, supuestos e hipótesis generadas por IA.

Por ejemplo, si el registro exige un correo único, la IA debe preguntar si se distingue entre mayúsculas y minúsculas, qué ocurre con registros pendientes y cómo se gestionan los intentos duplicados. No debe inventar respuestas.

**Preparación del descubrimiento:** las contradicciones relevantes y decisiones pendientes deben bloquear el avance del alcance afectado hasta resolverse o aplazarse expresamente por una parte interesada autorizada, con justificación registrada. Cada aclaración da lugar a una reevaluación. La IA puede recomendar avanzar, pero **la autoridad de decisión y aprobación sigue siendo humana**. Las comprobaciones deterministas complementan el análisis de IA; ninguna garantiza la completitud. Se evalúa la especificación, no se ejecutan pruebas de QA.

## 9. Capacidades del portal

El espacio de trabajo Cliente + Funcional debe ofrecer estas vistas:

| Vista | Propósito |
|---|---|
| Explorador funcional | Navegar por módulos, funcionalidades y casos de uso. |
| Analista funcional de IA | Discutir requisitos y resolver ambigüedades. |
| Editor de requisitos | Crear, inspeccionar y validar artefactos YAML. |
| Editor de comportamiento | Definir y revisar especificaciones funcionales. |
| Conocimiento del dominio | Gestionar entidades, reglas y terminología. |
| Trazabilidad | Explorar relaciones entre artefactos funcionales. |
| Centro de aprobación | Revisar cambios y aprobar líneas base funcionales. |
| Análisis de impacto | Identificar dependencias afectadas por cambios propuestos. |

Las partes interesadas deben poder revisar tanto la representación legible por personas de un artefacto como su fuente estructurada subyacente.

## 10. Definición de finalización

Una especificación funcional está lista para publicarse cuando se han identificado sus requisitos de origen, su comportamiento esperado es inequívoco, se han definido las reglas de negocio relevantes, los criterios de aceptación son verificables de forma independiente, las dependencias están documentadas y una parte interesada autorizada ha aprobado su versión.

**La finalización funcional no debe depender de la existencia de una implementación o de un conjunto de pruebas ejecutables.** Esto es esencial para preservar la autonomía de los tres segmentos.

## 11. Decisiones arquitectónicas pendientes

| Decisión | Propuesta inicial |
|---|---|
| Lenguaje de especificación funcional | Lenguaje EFS multilingüe específico |
| Formato de requisitos | YAML |
| Jerarquía funcional | Proyecto → Módulo → Funcionalidad → Caso de uso → Escenario |
| Arquitectura de IA | Múltiples capacidades especializadas que comparten conocimiento funcional |
| Granularidad de aprobación | Elementos funcionales individuales y líneas base versionadas |
| Almacenamiento de artefactos | Archivos estructurados bajo control de versiones |
| Verificación formal | Restricciones e invariantes formales opcionales |
| Integración de segmentos | Contratos funcionales compartidos y versionados |

**Cliente + Funcional opera como un sistema autónomo de conocimiento funcional, no simplemente como la primera etapa de un proceso de desarrollo de software.** Permanece activo durante todo el ciclo de vida de la aplicación.

## 12. Decisiones y artefactos

EFS (Executable Functional Specification) y la extensión `.efs` sustituyen FS. Requisitos confirmados: castellano e inglés, revisión de EFS y YAML, acceso de PM, PO, clientes, analistas y desarrolladores. La gramática, esquemas YAML, FIR/TIR, compiladores, tecnologías y plan de pruebas son propuestas. La IA propone; la autoridad humana aprueba; la ejecución es determinista. QA conserva su independencia y la finalización funcional no depende de DEV ni QA.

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

[Modelo de trazabilidad](traceability.html)
