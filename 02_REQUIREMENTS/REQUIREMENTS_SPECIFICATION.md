<!-- INICIO DE ARCHIVO 02_REQUIREMENTS/REQUIREMENTS_SPECIFICATION.md -->

# Especificación general de requisitos

| Campo | Valor |
|---|---|
| Identificador | `UMF-REQUIREMENTS` |
| Versión documental | 0.1 |
| Estado | `PROPOSED` |
| Responsabilidad | Especificación y gestión de requisitos |

## 1. Propósito del producto

U-MindFlow deberá proporcionar un entorno personal en el que el estudiante pueda construir, organizar, relacionar, revisar y aprovechar su conocimiento a lo largo del tiempo.

La plataforma deberá permitir que sus materiales, preguntas, estructuras, actividades y capacidades observadas mantengan relaciones identificables.

El producto deberá facilitar la recuperación de antecedentes y la toma de decisiones sobre aquello que el estudiante desea aprender, modificar, investigar o construir.

## 2. Resultado principal esperado

Una persona deberá poder utilizar U-MindFlow para realizar una actividad intelectual significativa y recuperar posteriormente:

- Qué estaba intentando comprender.
- Qué materiales utilizó.
- Qué estructura construyó.
- Qué explicaciones conservó.
- Qué modificaciones realizó.
- Qué preguntas permanecieron abiertas.
- Qué actividades desarrolló.
- Qué ayuda recibió.
- Qué conclusiones puede extraer.
- Qué posibilidades desea explorar a continuación.

La primera entrega abordará un subconjunto coherente de estas capacidades.

## 3. Límites del sistema

El sistema considerado comprende:

- Espacio personal.
- Gestión de materiales.
- Representación de estructuras, mapa navegable y análisis de consecuencias.
- Edición.
- Versionado.
- Integración de aportaciones.
- Registro de actividades.
- Gestión de evidencias, diagnóstico revisable y comprobación de comprensión.
- Asistencia de inteligencia artificial.
- Exploración y recuperación.
- Exportación.
- Configuración personal.

Podrán existir sistemas externos para procesamiento de inteligencia artificial, almacenamiento, importación de materiales, autenticación, colaboración y facturación.

La autoridad sobre los conceptos principales deberá mantenerse dentro del modelo de U-MindFlow.

## 4. Tipos de requisito

### 4.1. Necesidad

Describe una dificultad o resultado de interés para el estudiante.

Identificador orientativo: `NEED-001`.

### 4.2. Recorrido

Describe una experiencia completa que puede involucrar varias capacidades.

Identificador orientativo: `JRN-001`.

### 4.3. Caso de uso

Describe una interacción delimitada entre uno o varios participantes y el sistema.

Identificador orientativo: `UC-0001`.

### 4.4. Requisito funcional

Establece un comportamiento observable que deberá proporcionar el sistema dentro de determinadas condiciones.

Identificador orientativo: `REQ-0001`.

### 4.5. Requisito de calidad

Establece una propiedad que deberá satisfacer el comportamiento del sistema.

Identificador orientativo: `NFR-001`.

### 4.6. Restricción

Delimita las soluciones o comportamientos admisibles.

Identificador orientativo: `CST-001`.

### 4.7. Criterio de aceptación

Establece una condición observable que permitirá determinar si un comportamiento satisface un requisito.

Los identificadores introducidos en esta carpeta complementan las convenciones generales del proyecto.

## 5. Prioridades

| Prioridad | Interpretación |
|---|---|
| P0 | Necesario para completar la primera experiencia integrada. |
| P1 | Candidato adicional de la primera entrega. |
| P2 | Capacidad prevista para evolución posterior. |
| P3 | Investigación o posibilidad de largo plazo. |

La prioridad indica horizonte y necesidad dentro de la entrega. La importancia de una capacidad para la visión se fundamenta en las necesidades y principios. La profundidad operativa, dependencias y límites se fijan en [alcance](management/INITIAL_RELEASE_SCOPE.md) y [cobertura P0](management/RELEASE_COVERAGE.md). Cada obligación de una fila agrupada debe comprobarse por separado, incluso si comparte escenario. Las restricciones se aplican cuando exista el comportamiento que regulan.

Revisión del 22 de diciembre de 2026 conforme a DEC-0015. REQ-0020 (referencia compartida entre dos cursos exigida por REL-022), REQ-0117 a REQ-0119 y REQ-0170 a REQ-0174 pasan de P1 a P0. REQ-0175 pasa de P2 a P0 para permitir distinguir explicaciones alternativas con una actividad acotada. REQ-0176 y REQ-0177 siguen en P2. Se conservan los identificadores y los 136 P0 anteriores. El mínimo reúne 110 requisitos funcionales y 36 de calidad. Existen resultados parciales por versión en los [informes de verificación](../07_VERIFICATION/README.md). La aceptación de la experiencia integrada sigue abierta.

El [perfil de escritura científica](functional/SCIENTIFIC_WORKSPACE.md) incorpora 39 propuestas P1 y P2. Las quince últimas desarrollan los perfiles, los recursos, la biblioteca, el texto libre, los archivos del proyecto, las divisiones y la composición local. El inventario pasa de 289 a 328 requisitos funcionales, además de 76 de calidad y 38 restricciones. La realización técnica se registra aparte en los ensayos de [0.5.0](../07_VERIFICATION/STUDIO_RESULTS.md), [0.8.0](../07_VERIFICATION/WRITER_RESULTS.md), [0.9.0](../07_VERIFICATION/LIBRARY_RESULTS.md), [0.10.0](../07_VERIFICATION/FOLIO_RESULTS.md) y [0.11.0](../07_VERIFICATION/FOLDERS_RESULTS.md). La revisión de REQ-0320 distingue las carpetas libres de las colecciones académicas e incluye el [ensayo de traslado y recuperación de 0.12.0](../07_VERIFICATION/TRASH_RESULTS.md). El [ensayo de LAB-08 y LAB-09](../07_VERIFICATION/LAB08_09_RESULTS.md) incorpora evidencia sobre las obligaciones existentes, sin alterar el inventario. Rige la exclusión del sistema de créditos y la colaboración simultánea establecida por [DEC-0017](../00_GOVERNANCE/DECISION_LOG.md).

Una capacidad P2 puede conservar una importancia estratégica considerable para la visión integral.

Los principios fundamentales relacionados con integridad, procedencia y control de información deberán aplicarse desde el momento en que se incorpore la capacidad correspondiente.

## 6. Estado de los requisitos

Se distinguirán dos dimensiones.

### Estado de definición

- `DRAFT`.
- `PROPOSED`.
- `ACCEPTED`.
- `DEFERRED`.
- `REJECTED`.
- `SUPERSEDED`.

### Estado de realización

- `NOT_STARTED`.
- `IN_PROGRESS`.
- `IMPLEMENTED`.
- `VERIFIED`.
- `PARTIALLY_VERIFIED`.
- `BLOCKED`.

Un requisito aceptado puede permanecer sin implementación.

Un requisito implementado puede permanecer pendiente de verificación.

La verificación de un requisito educativo no demuestra automáticamente la efectividad pedagógica del producto.

## 7. Interpretación normativa

La expresión «el sistema deberá» identifica un comportamiento requerido dentro del alcance y prioridad correspondientes una vez aprobado el requisito.

La expresión «el sistema podrá» identifica una posibilidad admitida o una capacidad opcional.

Las recomendaciones se distinguirán mediante formulaciones explícitas.

Todos los requisitos funcionales de esta edición se encuentran inicialmente en estado `PROPOSED`, salvo que exista una decisión posterior que modifique su estado.

## 8. Plantilla de especificación detallada

```markdown
### REQ-XXXX — Nombre del requisito

| Campo | Valor |
|---|---|
| Estado | `PROPOSED` |
| Prioridad | |
| Necesidad | |
| Principios | |
| Casos de uso | |
| Resoluciones | |

#### Descripción

#### Justificación

#### Condiciones de entrada

#### Comportamiento esperado

#### Resultado observable

#### Casos alternativos

#### Condiciones de error

#### Información que debe conservarse

#### Criterios de aceptación

#### Dependencias

#### Preguntas pendientes
```

Los catálogos iniciales podrán utilizar formulaciones compactas cuando el comportamiento se encuentre desarrollado en los recorridos y casos de uso.

Los requisitos de mayor riesgo deberán ampliarse antes de su implementación definitiva.

## 9. Calidad de un requisito

Un requisito suficientemente desarrollado deberá ser:

- Comprensible.
- Identificable.
- Pertinente.
- Coherente.
- Necesario dentro de su alcance.
- Susceptible de verificación.
- Trazable.
- Independiente de elecciones técnicas innecesarias.
- Explícito respecto de condiciones relevantes.
- Compatible con los principios vigentes.

Cuando un requisito utilice expresiones como «rápido», «inteligente», «adecuado», «completo» o «preciso», deberá examinarse qué comportamiento observable se pretende exigir.

## 10. Gestión de cambios

La modificación de un requisito deberá conservar su identificador cuando mantenga la misma responsabilidad general.

Cuando una capacidad se divida en varias, se conservarán las correspondencias con el requisito anterior.

Las modificaciones que afecten el mandato, los derechos del estudiante o la interpretación de evidencias deberán seguir el procedimiento establecido en `00_GOVERNANCE/`.

## 11. Criterios generales de aceptación

La primera implementación deberá permitir examinar recorridos completos.

Una interfaz visible sin comportamiento asociado no satisfará un requisito funcional.

Una operación simulada podrá utilizarse durante una etapa de prototipo siempre que su naturaleza quede identificada.

Las capacidades que dependan de procesamiento externo deberán verificarse tanto en condiciones de disponibilidad como ante fallos pertinentes.

## 12. Alcance de esta edición

Esta edición establece una primera especificación integral del producto y un alcance inicial de construcción.

Los requisitos especializados podrán ampliarse conforme se desarrollen los contratos, decisiones arquitectónicas, prototipos y comprobaciones.

La precisión requerida para iniciar un trabajo deberá determinarse según las dependencias y consecuencias del componente correspondiente.

<!-- FIN DE ARCHIVO 02_REQUIREMENTS/REQUIREMENTS_SPECIFICATION.md -->
