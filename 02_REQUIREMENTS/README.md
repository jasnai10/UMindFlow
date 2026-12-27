<!-- INICIO DE ARCHIVO 02_REQUIREMENTS/README.md -->

# Requisitos de U-MindFlow

Este directorio establece las necesidades, comportamientos, restricciones y atributos de calidad que deberán orientar la construcción de U-MindFlow.

Los requisitos se desarrollan a partir de la memoria fundacional, el mandato del proyecto y los modelos conceptuales elaborados en `01_FOUNDATIONS/`.

Su finalidad consiste en proporcionar una referencia compartida para producto, diseño, arquitectura, implementación y verificación.

## 1. Documentos principales

| Documento | Responsabilidad |
|---|---|
| [REQUIREMENTS_SPECIFICATION.md](REQUIREMENTS_SPECIFICATION.md) | Establecer la interpretación y gestión de los requisitos. |
| [STAKEHOLDERS_AND_USERS.md](STAKEHOLDERS_AND_USERS.md) | Identificar participantes, usuarios, responsabilidades y necesidades diferenciadas. |
| [USER_NEEDS.md](USER_NEEDS.md) | Conservar los problemas y resultados relevantes para el estudiante. |

## 2. Escenarios

| Documento | Responsabilidad |
|---|---|
| [USER_JOURNEYS.md](scenarios/USER_JOURNEYS.md) | Describir experiencias completas desde la perspectiva del estudiante. |
| [USE_CASES.md](scenarios/USE_CASES.md) | Especificar interacciones, condiciones y resultados esperados. |

## 3. Requisitos funcionales

| Documento | Responsabilidad |
|---|---|
| [WORKSPACE_AND_KNOWLEDGE.md](functional/WORKSPACE_AND_KNOWLEDGE.md) | Espacio personal, organización, perspectivas, relaciones y navegación. |
| [NOTEBOOK_AND_VERSIONING.md](functional/NOTEBOOK_AND_VERSIONING.md) | Cuaderno, edición, fuentes, revisiones e integración. |
| [LEARNING_AND_ASSESSMENT.md](functional/LEARNING_AND_ASSESSMENT.md) | Actividades, evidencias, diagnóstico y evaluación. |
| [ARTIFICIAL_INTELLIGENCE.md](functional/ARTIFICIAL_INTELLIGENCE.md) | Intervenciones, contexto, control y utilización de modelos. |
| [EXPLORATION_AND_COLLABORATION.md](functional/EXPLORATION_AND_COLLABORATION.md) | Preguntas, posibilidades, proyectos, colaboración y proyección. |
| [SCIENTIFIC_WORKSPACE.md](functional/SCIENTIFIC_WORKSPACE.md) | REQ-0290 a 0313 y AC-SW-01 a 09 para elegir ubicación, escribir, revisar y publicar. |

## 4. Calidad y restricciones

| Documento | Responsabilidad |
|---|---|
| [QUALITY_REQUIREMENTS.md](quality/QUALITY_REQUIREMENTS.md) | Rendimiento, integridad, autonomía operativa, usabilidad y demás atributos de calidad. |
| [PRODUCT_CONSTRAINTS.md](constraints/PRODUCT_CONSTRAINTS.md) | Restricciones fundamentales y límites de comportamiento. |

## 5. Gestión

| Documento | Responsabilidad |
|---|---|
| [REQUIREMENTS_TRACEABILITY.md](management/REQUIREMENTS_TRACEABILITY.md) | Correspondencias entre necesidades, principios, requisitos y comprobaciones. |
| [INITIAL_RELEASE_SCOPE.md](management/INITIAL_RELEASE_SCOPE.md) | Selección provisional de capacidades para la primera entrega. |

[Cobertura operativa de P0](management/RELEASE_COVERAGE.md) asigna responsables, criterios y comprobaciones.

## 6. Orden de lectura según responsabilidad

### Dirección del proyecto

1. `REQUIREMENTS_SPECIFICATION.md`.
2. `USER_NEEDS.md`.
3. `scenarios/USER_JOURNEYS.md`.
4. `management/INITIAL_RELEASE_SCOPE.md`.
5. `management/REQUIREMENTS_TRACEABILITY.md`.

### Arquitectura

1. Especificación general.
2. Requisitos funcionales.
3. Restricciones.
4. Atributos de calidad.
5. Resoluciones conceptuales prioritarias.

### Diseño de interacción

1. Usuarios.
2. Necesidades.
3. Recorridos.
4. Casos de uso.
5. Requisitos funcionales.
6. Usabilidad y accesibilidad.

### Implementación

1. Alcance de la primera entrega.
2. Requisitos asignados.
3. Casos de uso relacionados.
4. Restricciones pertinentes.
5. Contratos y diseños disponibles.
6. Criterios de verificación.

### Verificación

1. Requisitos.
2. Casos de uso.
3. Restricciones.
4. Atributos de calidad.
5. Casos conceptuales de referencia.
6. Matriz de trazabilidad.

## 7. Estado inicial

Los requisitos contenidos en esta edición constituyen una propuesta inicial de especificación.

Las necesidades se derivan principalmente de la exploración del producto y de la perspectiva simulada del estudiante descrita en la memoria fundacional.

Su identificación no equivale a una validación de mercado.

Las prioridades deberán revisarse conforme se conozcan las capacidades del equipo y los resultados de los primeros prototipos.

<!-- FIN DE ARCHIVO 02_REQUIREMENTS/README.md -->
