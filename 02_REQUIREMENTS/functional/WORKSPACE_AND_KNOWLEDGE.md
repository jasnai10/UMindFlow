<!-- INICIO DE ARCHIVO 02_REQUIREMENTS/functional/WORKSPACE_AND_KNOWLEDGE.md -->

# Requisitos funcionales del espacio personal y del conocimiento

## 1. Espacio personal

| ID | Prioridad | Requisito |
|---|---|---|
| REQ-0001 | P0 | El sistema deberá proporcionar un espacio personal persistente. |
| REQ-0002 | P0 | El estudiante deberá poder comenzar desde un espacio vacío. |
| REQ-0003 | P0 | El sistema deberá permitir consultar y abrir los materiales disponibles. |
| REQ-0004 | P0 | El sistema deberá recuperar el último contexto de trabajo disponible. |
| REQ-0005 | P1 | El estudiante deberá poder identificar materiales recientes y favoritos. |
| REQ-0006 | P2 | El sistema deberá permitir administrar varios espacios personales cuando exista una necesidad de separación. |

## 2. Colecciones

| ID | Prioridad | Requisito |
|---|---|---|
| REQ-0007 | P0 | El sistema deberá permitir crear cursos sin exigir una estructura institucional previa. |
| REQ-0008 | P0 | El estudiante deberá poder modificar el nombre y la descripción de un curso. |
| REQ-0009 | P0 | El sistema deberá permitir retirar o eliminar una colección mediante una operación que explicite sus consecuencias. |
| REQ-0010 | P1 | El estudiante deberá poder crear proyectos como colecciones diferenciadas. |
| REQ-0011 | P2 | El estudiante deberá poder definir nuevas categorías de organización. |
| REQ-0012 | P2 | El sistema deberá permitir agrupar colecciones mediante estructuras de mayor nivel. |

## 3. Organización interior

| ID | Prioridad | Requisito |
|---|---|---|
| REQ-0013 | P0 | El estudiante deberá poder crear secciones y subsecciones. |
| REQ-0014 | P0 | El estudiante deberá poder modificar la denominación de las secciones. |
| REQ-0015 | P0 | El estudiante deberá poder modificar el orden de una sección. |
| REQ-0016 | P0 | El estudiante deberá poder trasladar una sección entre ubicaciones admitidas. |
| REQ-0017 | P0 | El sistema deberá impedir operaciones que introduzcan ciclos inválidos en una jerarquía. |
| REQ-0018 | P0 | El traslado de una sección deberá conservar su identidad cuando la operación corresponda a un cambio de ubicación. |
| REQ-0019 | P1 | El estudiante deberá poder recuperar antecedentes de una organización anterior. |
| REQ-0020 | P0 | El sistema deberá permitir reutilizar elementos mediante referencias desde varias colecciones. |
| REQ-0021 | P2 | El estudiante deberá poder comparar estructuras alternativas. |
| REQ-0022 | P2 | El sistema deberá permitir conservar una organización alternativa sin sustituir inmediatamente la vigente. |

## 4. Elementos conceptuales

| ID | Prioridad | Requisito |
|---|---|---|
| REQ-0023 | P0 | El sistema deberá permitir identificar elementos conceptuales relacionados con materiales. |
| REQ-0024 | P1 | El estudiante deberá poder introducir definiciones y explicaciones propias asociadas a un concepto. |
| REQ-0025 | P1 | El sistema deberá permitir conservar más de una representación de un concepto. |
| REQ-0026 | P1 | El estudiante deberá poder distinguir conceptos que compartan una misma denominación. |
| REQ-0027 | P2 | El sistema deberá permitir identificar supuestos y condiciones de validez. |
| REQ-0028 | P2 | El estudiante deberá poder revisar equivalencias previamente aceptadas. |
| REQ-0029 | P2 | El sistema deberá permitir dividir y combinar elementos conservando antecedentes pertinentes. |

## 5. Relaciones

**Criterio de interacción de DEC-0019.** Elegir qué elementos conectar y explicar el vínculo puede ser el objetivo del estudio. Conservar la posibilidad de construirlo sin sugerencias. Si el estudiante ya señaló los extremos, aprovechar esa selección y permitir rectificarla sin obligarlo a completar dos fichas. Ver el [recorrido del mapa](../../04_DESIGN/CONVERSATIONAL_MENTOR.md).

| ID | Prioridad | Requisito |
|---|---|---|
| REQ-0030 | P0 | El estudiante deberá poder establecer una relación explícita entre elementos compatibles. |
| REQ-0031 | P0 | El sistema deberá distinguir el tipo de relación. |
| REQ-0032 | P0 | El estudiante deberá poder consultar los elementos relacionados. |
| REQ-0033 | P0 | El sistema deberá permitir retirar una relación sin eliminar automáticamente sus elementos participantes. |
| REQ-0034 | P1 | El estudiante deberá poder incorporar una justificación a una relación. |
| REQ-0035 | P1 | El sistema deberá distinguir relaciones propuestas y aceptadas. |
| REQ-0036 | P1 | El sistema deberá conservar la procedencia de relaciones sugeridas automáticamente. |
| REQ-0037 | P2 | El sistema deberá permitir revisar la historia de una relación conceptual. |
| REQ-0038 | P2 | El sistema deberá admitir relaciones dependientes de objetivos o contextos concretos. |
| REQ-0039 | P2 | El sistema deberá permitir representar dependencias que requieran varios elementos conjuntamente. |

## 6. Grafos y perspectivas

| ID | Prioridad | Requisito |
|---|---|---|
| REQ-0040 | P0 | El sistema deberá proporcionar una representación navegable de los cursos creados. |
| REQ-0041 | P0 | La representación deberá admitir elementos sin conexiones. |
| REQ-0042 | P0 | El estudiante deberá poder acceder desde un elemento visible a su contenido correspondiente. |
| REQ-0043 | P0 | El sistema deberá representar las relaciones explícitas pertinentes para la vista seleccionada. |
| REQ-0044 | P0 | La selección de un elemento deberá permitir examinar su identidad y contenido relacionado. |
| REQ-0045 | P1 | El estudiante deberá poder alternar entre perspectivas de cursos y proyectos. |
| REQ-0046 | P1 | El sistema deberá permitir filtrar relaciones según su tipo. |
| REQ-0047 | P1 | El estudiante deberá poder explorar distintos niveles de detalle. |
| REQ-0048 | P1 | Una conexión agregada deberá poder remitir a las relaciones que justifican su existencia. |
| REQ-0049 | P2 | El sistema deberá permitir crear perspectivas personalizadas. |
| REQ-0050 | P2 | El estudiante deberá poder reconstruir perspectivas correspondientes a períodos anteriores. |
| REQ-0051 | P2 | El sistema deberá distinguir organizaciones históricas de clasificaciones retrospectivas. |

## 7. Búsqueda y recuperación

| ID | Prioridad | Requisito |
|---|---|---|
| REQ-0052 | P0 | El estudiante deberá poder localizar materiales por nombre o contenido textual dentro del alcance admitido. |
| REQ-0053 | P1 | El sistema deberá permitir filtrar resultados por colección y tipo de elemento. |
| REQ-0054 | P1 | El estudiante deberá poder consultar las referencias conocidas de un elemento. |
| REQ-0055 | P2 | El sistema deberá permitir búsquedas conceptuales o semánticas con indicación de sus coincidencias. |
| REQ-0056 | P2 | El sistema deberá facilitar la búsqueda sobre revisiones anteriores. |
| REQ-0057 | P2 | El estudiante deberá poder buscar materiales mediante fuentes, fechas, preguntas y actividades. |

## 8. Criterios de aceptación prioritarios

### AC-WK-001 — Primer curso

Dado un espacio vacío, cuando el estudiante crea un curso, entonces aparece un único elemento navegable sin exigir relaciones adicionales.

### AC-WK-002 — Segundo curso

Dados dos cursos sin relaciones registradas, la plataforma deberá conservarlos como elementos independientes.

### AC-WK-003 — Acceso al contenido

Al seleccionar un curso desde su representación general, el estudiante podrá acceder a su estructura interior mediante una operación identificable.

La operación deberá disponer de una alternativa accesible para usuarios de teclado.

### AC-WK-004 — Reorganización

Dada una sección con contenido y referencias, cuando se modifica su ubicación, entonces deberá conservarse la identidad y el contenido correspondientes.

### AC-WK-005 — Relación

Dados dos elementos compatibles, el estudiante podrá establecer una relación, consultarla y retirarla sin eliminar los elementos.

### AC-WK-006 — Recuperación

Después de cerrar y abrir la aplicación, el sistema deberá recuperar los cursos, estructuras y relaciones confirmados previamente.

<!-- FIN DE ARCHIVO 02_REQUIREMENTS/functional/WORKSPACE_AND_KNOWLEDGE.md -->