<!-- INICIO DE ARCHIVO 03_ARCHITECTURE/README.md -->

# Arquitectura de U-MindFlow

Este directorio establece la arquitectura de referencia para la construcción y evolución de U-MindFlow.

Su propósito consiste en transformar los fundamentos conceptuales y los requisitos del producto en una organización de software que permita construir, utilizar, verificar y mantener la plataforma durante su evolución.

La arquitectura deberá proporcionar una base suficientemente concreta para coordinar el desarrollo actual y conservar las posibilidades de crecimiento que justifican el proyecto.

## 1. Preguntas que debe responder la arquitectura

- ¿Qué responsabilidades existen dentro del sistema?
- ¿Quién posee autoridad sobre cada clase de información?
- ¿Qué componentes pueden modificarla?
- ¿Qué dependencias existen entre componentes?
- ¿Qué operaciones deben permanecer disponibles sin conexión?
- ¿Cómo se conserva el trabajo ante fallos?
- ¿Cómo se representa la evolución de un cuaderno?
- ¿Cómo se relacionan documentos, conocimientos, estructuras y evidencias?
- ¿Cómo se incorpora inteligencia artificial sin comprometer la independencia de los materiales?
- ¿Qué responsabilidades requieren procesamiento remoto?
- ¿Cómo puede evolucionar el sistema cuando aumenten sus capacidades y usuarios?
- ¿Qué decisiones deben adoptarse antes del desarrollo paralelo?
- ¿Qué incertidumbres pueden resolverse mediante prototipos?

## 2. Organización documental

### Documentos generales

- [Descripción general](ARCHITECTURE_OVERVIEW.md).
- [Factores determinantes](ARCHITECTURE_DRIVERS.md).
- [Selección tecnológica](TECHNOLOGY_STACK.md).

### Dominio e información

- [Arquitectura de dominio](domain/DOMAIN_ARCHITECTURE.md).
- [Contextos delimitados](domain/BOUNDED_CONTEXTS.md).
- [Arquitectura de información](domain/INFORMATION_ARCHITECTURE.md).

### Aplicación y ejecución

- [Arquitectura de aplicación](application/APPLICATION_ARCHITECTURE.md).
- [Arquitectura de escritorio](application/DESKTOP_ARCHITECTURE.md).
- [Comunicación y contratos](application/COMMUNICATION_AND_CONTRACTS.md).

### Subsistemas especializados

- [Mapa de conocimientos](subsystems/KNOWLEDGE_GRAPH_ARCHITECTURE.md).
- [Versionado](subsystems/VERSIONING_ARCHITECTURE.md).
- [Aprendizaje y evaluación](subsystems/LEARNING_AND_ASSESSMENT_ARCHITECTURE.md).
- [Inteligencia artificial](subsystems/AI_ARCHITECTURE.md).
- [Documentos y medios](subsystems/DOCUMENT_AND_MEDIA_ARCHITECTURE.md).

### Infraestructura

- [Persistencia](infrastructure/PERSISTENCE_ARCHITECTURE.md).
- [Seguridad y privacidad](infrastructure/SECURITY_AND_PRIVACY.md).
- [Arquitectura distribuida](infrastructure/DISTRIBUTED_ARCHITECTURE.md).
- [Fiabilidad y rendimiento](infrastructure/RELIABILITY_AND_PERFORMANCE.md).

### Decisiones y verificación

- [Registros de decisiones](decisions/ARCHITECTURE_DECISION_RECORDS.md).
- [Validación arquitectónica](decisions/ARCHITECTURE_VALIDATION.md).

## 3. Dependencias documentales

La arquitectura deberá conservar correspondencia con:

- La memoria fundacional.
- El mandato de `00_GOVERNANCE/`.
- Las resoluciones conceptuales de `01_FOUNDATIONS/`.
- Los requisitos de `02_REQUIREMENTS/`.
- Los diseños detallados de `04_DESIGN/`.
- Las actividades de verificación de `07_VERIFICATION/`.
- Los resultados de investigación de `08_RESEARCH/`.
- Los procedimientos operativos de `09_OPERATIONS/`.

## 4. Horizonte de implementación

Se distinguen tres horizontes.

### H1 — Primera entrega

Aplicación de escritorio funcional, persistencia local, cuaderno, revisiones, integración selectiva, actividades, diagnóstico acotado, mapa y propagación básica.

### H2 — Producto personal consolidado

Herramientas científicas, búsqueda avanzada, estructuras múltiples, medios, recuperación integral, integración externa y evaluación longitudinal.

### H3 — Ecosistema distribuido

Sincronización, colaboración, infraestructura especializada, procesamiento remoto escalable, clientes adicionales y servicios económicos.

La consideración de H2 y H3 deberá evitar incompatibilidades estructurales innecesarias.

Las responsabilidades de H2 y H3 no se consideran automáticamente compromisos de implementación de H1.

## 5. Estado

DEC-0016 autoriza el ensayo local. El [perfil B00](../04_DESIGN/README.md) selecciona un subconjunto operativo de los ejemplos. Revisar mediante laboratorios antes de estabilizar los ADR. La arquitectura de referencia contempla más capacidades que la entrega.

La presente edición constituye una propuesta de arquitectura.

Los registros de decisión permanecen pendientes de aprobación cuando no exista una decisión expresa previa.

La realización de prototipos y pruebas deberá determinar qué decisiones pueden estabilizarse.

<!-- FIN DE ARCHIVO 03_ARCHITECTURE/README.md -->