<!-- INICIO DE ARCHIVO 02_REQUIREMENTS/functional/NOTEBOOK_AND_VERSIONING.md -->

# Requisitos funcionales del cuaderno y el versionado

## 1. Propósito

El cuaderno constituye el entorno principal donde el estudiante desarrolla materiales y conserva su evolución.

El versionado deberá proporcionar medios para recuperar antecedentes, examinar modificaciones e integrar aportaciones sin exigir conocimientos previos de herramientas de desarrollo de software.

## 2. Creación y edición

| ID | Prioridad | Requisito |
|---|---|---|
| REQ-0058 | P0 | El estudiante deberá poder crear un cuaderno asociado a una colección. |
| REQ-0059 | P0 | El sistema deberá permitir escribir y modificar contenido textual. |
| REQ-0060 | P0 | El sistema deberá permitir organizar contenido mediante encabezados y bloques. |
| REQ-0061 | P0 | El estudiante deberá poder representar expresiones matemáticas mediante una notación admitida. |
| REQ-0062 | P0 | El sistema deberá permitir copiar e incorporar contenido procedente de otras herramientas. |
| REQ-0063 | P0 | El sistema deberá conservar las modificaciones confirmadas. |
| REQ-0064 | P0 | El estudiante deberá poder identificar si un cambio permanece pendiente de guardado. |
| REQ-0065 | P0 | El editor deberá permitir deshacer y rehacer operaciones ordinarias dentro del alcance admitido. |
| REQ-0066 | P1 | El sistema deberá permitir incorporar imágenes y referencias a archivos. |
| REQ-0067 | P1 | El editor deberá proporcionar una representación previa del contenido científico admitido. |
| REQ-0068 | P2 | El sistema deberá permitir anotaciones y referencias sobre documentos PDF. |
| REQ-0069 | P2 | El sistema deberá admitir diagramas y representaciones gráficas especializadas. |
| REQ-0070 | P2 | El sistema deberá permitir incorporar código fuente como contenido identificable. |

## 3. Formatos e interoperabilidad

| ID | Prioridad | Requisito |
|---|---|---|
| REQ-0071 | P0 | El sistema deberá admitir la incorporación y exportación de contenido Markdown dentro del subconjunto definido por la primera entrega. |
| REQ-0072 | P0 | El sistema deberá conservar el texto fuente de las expresiones matemáticas admitidas. |
| REQ-0073 | P1 | El estudiante deberá poder incorporar documentos Typst como materiales editables o vinculados dentro del alcance establecido. |
| REQ-0074 | P1 | El sistema deberá permitir exportar una representación legible del cuaderno. |
| REQ-0075 | P2 | El sistema deberá admitir importación y exportación especializada de LaTeX. |
| REQ-0076 | P2 | El sistema deberá admitir compilación o previsualización especializada de Typst. |
| REQ-0077 | P2 | El sistema deberá comunicar las pérdidas relevantes durante conversiones entre formatos. |
| REQ-0078 | P2 | El sistema deberá detectar modificaciones externas de materiales vinculados cuando disponga de medios para hacerlo. |

## 4. Fuentes y procedencia

| ID | Prioridad | Requisito |
|---|---|---|
| REQ-0079 | P0 | El estudiante deberá poder asociar una referencia de procedencia a un contenido. |
| REQ-0080 | P0 | El sistema deberá distinguir las aportaciones generadas mediante sus propias herramientas de IA. |
| REQ-0081 | P0 | Las propuestas incorporadas deberán conservar su relación con la intervención que las originó. |
| REQ-0082 | P1 | El estudiante deberá poder vincular un fragmento con una fuente identificable. |
| REQ-0083 | P1 | El sistema deberá conservar información sobre archivos importados y su estado de procesamiento. |
| REQ-0084 | P2 | El sistema deberá facilitar la gestión de referencias bibliográficas. |
| REQ-0085 | P2 | El estudiante deberá poder examinar qué afirmaciones utilizan una fuente concreta. |
| REQ-0086 | P2 | La plataforma deberá distinguir una fuente original de sus representaciones derivadas. |

## 5. Versionado básico

| ID | Prioridad | Requisito |
|---|---|---|
| REQ-0087 | P0 | El sistema deberá conservar revisiones recuperables del cuaderno. |
| REQ-0088 | P0 | Cada revisión deberá disponer de una identidad diferenciable. |
| REQ-0089 | P0 | El estudiante deberá poder consultar el historial disponible. |
| REQ-0090 | P0 | El sistema deberá permitir abrir una revisión anterior sin sustituir el contenido vigente. |
| REQ-0091 | P0 | El estudiante deberá poder comparar dos revisiones disponibles. |
| REQ-0092 | P0 | La comparación deberá distinguir incorporaciones y eliminaciones. |
| REQ-0093 | P0 | El sistema deberá permitir recuperar contenido anterior mediante una operación explícita. |
| REQ-0094 | P0 | La recuperación deberá conservar los antecedentes necesarios para regresar al estado previo a la operación. |
| REQ-0095 | P1 | El estudiante deberá poder proporcionar una descripción a una revisión o hito. |
| REQ-0096 | P1 | El sistema deberá permitir identificar las revisiones generadas por una integración. |
| REQ-0097 | P2 | El sistema deberá permitir conservar ramas independientes de exploración. |
| REQ-0098 | P2 | El estudiante deberá poder comparar ramas y seleccionar aportaciones entre ellas. |

## 6. Integración selectiva

| ID | Prioridad | Requisito |
|---|---|---|
| REQ-0099 | P0 | El sistema deberá permitir incorporar una aportación como propuesta independiente del documento vigente. |
| REQ-0100 | P0 | Cada propuesta deberá identificar el contenido de referencia cuando se haya generado a partir de una revisión existente. |
| REQ-0101 | P0 | El estudiante deberá poder examinar las diferencias entre la propuesta y el contenido de referencia. |
| REQ-0102 | P0 | El estudiante deberá poder aceptar modificaciones individuales dentro de la granularidad admitida. |
| REQ-0103 | P0 | El estudiante deberá poder rechazar modificaciones individuales. |
| REQ-0104 | P0 | El estudiante deberá poder conservar contenido que la propuesta pretendía eliminar. |
| REQ-0105 | P0 | El estudiante deberá poder modificar manualmente el resultado antes de confirmar. |
| REQ-0106 | P0 | El sistema deberá permitir examinar el resultado de la integración. |
| REQ-0107 | P0 | La confirmación deberá producir una revisión recuperable. |
| REQ-0108 | P0 | El rechazo completo de una propuesta deberá conservar el documento vigente. |
| REQ-0109 | P0 | El sistema deberá detectar cambios del documento ocurridos después de generar la propuesta. |
| REQ-0110 | P0 | El sistema deberá impedir la sobreescritura silenciosa del contenido posterior. |
| REQ-0111 | P1 | El estudiante deberá poder conservar propuestas pendientes para otra sesión. |
| REQ-0112 | P1 | El sistema deberá permitir integrar sucesivamente varias aportaciones conservando sus antecedentes. |
| REQ-0113 | P2 | El sistema deberá permitir combinar aportaciones procedentes de ramas diferentes. |
| REQ-0114 | P2 | El sistema deberá facilitar la identificación de incompatibilidades conceptuales potenciales. |
| REQ-0115 | P2 | El estudiante deberá poder conservar alternativas conceptuales sin resolverlas inmediatamente. |

## 7. Historia conceptual y consecuencias

| ID | Prioridad | Requisito |
|---|---|---|
| REQ-0116 | P1 | El estudiante deberá poder registrar el motivo de una modificación relevante. |
| REQ-0117 | P0 | El sistema deberá identificar referencias explícitas a contenidos modificados. |
| REQ-0118 | P0 | El estudiante deberá poder consultar materiales potencialmente afectados por un cambio. |
| REQ-0119 | P0 | El sistema deberá permitir marcar un elemento para revisión posterior. |
| REQ-0120 | P2 | El sistema deberá distinguir modificaciones editoriales, conceptuales y organizativas cuando exista información suficiente. |
| REQ-0121 | P2 | El estudiante deberá poder conservar una posición anterior y su revisión conceptual. |
| REQ-0122 | P2 | El sistema deberá facilitar la recuperación de supuestos utilizados en una decisión. |
| REQ-0123 | P2 | La plataforma deberá permitir reconstrucciones históricas que combinen varias clases de acontecimientos. |

## 8. Medios y digitalización

| ID | Prioridad | Requisito |
|---|---|---|
| REQ-0124 | P2 | El estudiante deberá poder incorporar fotografías de apuntes. |
| REQ-0125 | P2 | El sistema deberá permitir obtener representaciones editables de escritura manuscrita mediante herramientas compatibles. |
| REQ-0126 | P2 | El sistema deberá permitir revisar las expresiones matemáticas reconocidas automáticamente. |
| REQ-0127 | P2 | El estudiante deberá poder conservar el original junto con la transcripción. |
| REQ-0128 | P2 | El sistema deberá permitir asociar fragmentos de audio o video con elementos del cuaderno. |
| REQ-0129 | P2 | El sistema deberá permitir referenciar posiciones temporales dentro de medios audiovisuales. |
| REQ-0130 | P3 | El sistema podrá estudiar la digitalización integrada de procedimientos escritos y explicaciones orales sincronizadas. |

## 9. Especificación prioritaria de la integración

### 9.1. Problema

El estudiante dispone de una versión A.

Recibe una versión B que contiene tres modificaciones independientes.

- Añade una aclaración.
- Corrige una expresión.
- Elimina un ejemplo.

El estudiante desea aceptar las dos primeras y conservar el ejemplo.

### 9.2. Comportamiento requerido

El sistema deberá representar la aportación B como una propuesta.

La versión A permanecerá recuperable.

El estudiante podrá seleccionar las dos primeras modificaciones.

El sistema construirá un resultado C que conserve el ejemplo original.

La confirmación de C generará una revisión identificable.

### 9.3. Criterio de aceptación

El resultado C deberá contener las dos modificaciones aceptadas, conservar el ejemplo y mantener un antecedente recuperable de A.

La operación no deberá producir una valoración automática de aprendizaje.

## 10. Criterios adicionales de aceptación

### AC-NV-001 — Rechazo total

Al rechazar una propuesta completa, el contenido vigente conserva su estado anterior.

### AC-NV-002 — Modificación concurrente

Una propuesta generada sobre R12 llega después de que exista R13.

La plataforma identifica la divergencia y permite una revisión sin reemplazar automáticamente R13.

### AC-NV-003 — Fallo de integración

Si la escritura del resultado falla antes de confirmarse, deberá permanecer disponible el último estado confirmado.

### AC-NV-004 — Comparación accesible

Las diferencias deberán poder identificarse mediante señales adicionales al color.

### AC-NV-005 — Restauración

Después de recuperar una revisión anterior, el estudiante conserva la posibilidad de consultar la revisión vigente antes de la recuperación, salvo una operación de eliminación independiente autorizada.

### AC-NV-006 — Procedencia

Una aportación generada por IA conserva su procedencia después de ser aceptada dentro del mecanismo de integración.

<!-- FIN DE ARCHIVO 02_REQUIREMENTS/functional/NOTEBOOK_AND_VERSIONING.md -->