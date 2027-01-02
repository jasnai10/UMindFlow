<!-- INICIO DE ARCHIVO 02_REQUIREMENTS/functional/ARTIFICIAL_INTELLIGENCE.md -->

# Requisitos funcionales de inteligencia artificial

## 1. Propósito

La inteligencia artificial podrá intervenir como instrumento de construcción, explicación, revisión, exploración y evaluación.

El producto deberá conservar la posibilidad de utilizar proveedores y mecanismos diferentes según la capacidad requerida.

La participación de una IA deberá poder distinguirse de la actuación del estudiante cuando esa diferencia sea relevante.

**Orientación de uso.** DEC-0019 y DEC-0020 sitúan la asistencia en la actividad del estudiante. Los [recorridos del mentor](../../04_DESIGN/CONVERSATIONAL_MENTOR.md) ilustran cómo aprovechar una selección, graduar la ayuda y alternar voz y chat. La conversación continua queda pendiente de diseño técnico y verificación. Siguen vigentes los límites de contexto y autorización de [REQ-0304 a REQ-0307](SCIENTIFIC_WORKSPACE.md).

## 2. Contexto de intervención

| ID | Prioridad | Requisito |
|---|---|---|
| REQ-0198 | P0 | El estudiante deberá poder solicitar asistencia sobre contenido seleccionado. |
| REQ-0199 | P0 | El sistema deberá identificar la revisión utilizada como contexto para una intervención de edición. |
| REQ-0200 | P0 | El contenido remitido a un procesamiento externo deberá limitarse al alcance autorizado. |
| REQ-0201 | P0 | El estudiante deberá poder conocer qué materiales participan en una operación externa relevante. |
| REQ-0202 | P1 | El estudiante deberá poder seleccionar varias fuentes como contexto. |
| REQ-0203 | P1 | El sistema deberá informar cuando una fuente solicitada no haya podido incorporarse. |
| REQ-0204 | P2 | El sistema deberá permitir incorporar antecedentes históricos seleccionados como contexto. |
| REQ-0205 | P2 | El estudiante deberá poder excluir explícitamente determinados materiales de una intervención. |

## 3. Generación y explicación

| ID | Prioridad | Requisito |
|---|---|---|
| REQ-0206 | P0 | El sistema deberá permitir solicitar una explicación relacionada con el contenido seleccionado. |
| REQ-0207 | P0 | El estudiante deberá poder solicitar una modificación concreta de un fragmento. |
| REQ-0208 | P0 | Las modificaciones propuestas deberán presentarse de forma revisable. |
| REQ-0209 | P0 | El estudiante deberá poder rechazar una propuesta sin modificar el material original. |
| REQ-0210 | P1 | El estudiante deberá poder solicitar un índice inicial a partir de un objetivo. |
| REQ-0211 | P1 | El estudiante deberá poder solicitar una estructura basada en fuentes seleccionadas. |
| REQ-0212 | P1 | El sistema deberá permitir solicitar una explicación alternativa. |
| REQ-0213 | P1 | El estudiante deberá poder solicitar una revisión crítica de una explicación. |
| REQ-0214 | P2 | El sistema deberá permitir comparar varias organizaciones propuestas. |
| REQ-0215 | P2 | El sistema deberá facilitar la identificación de afirmaciones cuya referencia requiere comprobación. |

## 4. Asistencia educativa

| ID | Prioridad | Requisito |
|---|---|---|
| REQ-0216 | P0 | El sistema deberá permitir solicitar una pista sobre una actividad. |
| REQ-0217 | P0 | El sistema deberá distinguir una pista de una solicitud explícita de solución completa. |
| REQ-0218 | P0 | El estudiante deberá poder iniciar una comprobación sin recibir previamente una solución. |
| REQ-0219 | P0 | Las intervenciones durante una actividad deberán conservarse dentro del contexto conocido de asistencia. |
| REQ-0220 | P0 | El sistema deberá permitir solicitar una valoración sobre una respuesta. |
| REQ-0221 | P1 | La plataforma deberá permitir seleccionar modalidades de asistencia. |
| REQ-0222 | P1 | El sistema deberá permitir solicitar una pregunta orientadora. |
| REQ-0223 | P1 | El sistema deberá permitir solicitar una revisión de errores potenciales. |
| REQ-0224 | P2 | La plataforma deberá poder desarrollar una interacción de enseñanza en la que el estudiante explique un contenido. |
| REQ-0225 | P2 | El sistema deberá permitir simular una sustentación mediante preguntas relacionadas. |

## 5. Relaciones y conocimiento

| ID | Prioridad | Requisito |
|---|---|---|
| REQ-0226 | P1 | El sistema deberá poder sugerir relaciones entre contenidos seleccionados. |
| REQ-0227 | P1 | La sugerencia deberá incluir una explicación de su fundamento. |
| REQ-0228 | P1 | El sistema deberá distinguir una relación sugerida de una relación aceptada. |
| REQ-0229 | P1 | El estudiante deberá poder rechazar o modificar una relación sugerida. |
| REQ-0230 | P2 | La plataforma deberá facilitar la identificación de contradicciones conceptuales potenciales. |
| REQ-0231 | P2 | La plataforma deberá poder sugerir fundamentos relacionados con una dificultad. |
| REQ-0232 | P2 | La plataforma deberá poder identificar preguntas relacionadas con materiales nuevos. |

## 6. Control y recuperación

| ID | Prioridad | Requisito |
|---|---|---|
| REQ-0233 | P0 | El estudiante deberá poder cancelar una intervención remota cuando el mecanismo lo permita. |
| REQ-0234 | P0 | Una respuesta recibida después de una cancelación no deberá modificar automáticamente el documento. |
| REQ-0235 | P0 | El sistema deberá informar sobre fallos del proveedor sin perder el contenido local. |
| REQ-0236 | P0 | La aplicación deberá permanecer utilizable para operaciones locales cuando falle el procesamiento remoto. |
| REQ-0237 | P0 | El sistema deberá rechazar o contener resultados incompatibles con el contrato de la operación solicitada. |
| REQ-0238 | P1 | El estudiante deberá poder repetir una solicitud fallida mediante una operación explícita. |
| REQ-0239 | P2 | El sistema deberá permitir consultar intervenciones anteriores dentro del alcance de conservación establecido. |

## 7. Sustitución de proveedores

| ID | Prioridad | Requisito |
|---|---|---|
| REQ-0240 | P0 | El contenido canónico de los cuadernos y revisiones deberá conservar independencia respecto de las respuestas originales de un proveedor. |
| REQ-0241 | P0 | La intervención deberá poder identificar el proveedor o mecanismo utilizado cuando resulte relevante para su interpretación. |
| REQ-0242 | P1 | El sistema deberá distinguir las capacidades disponibles de cada proveedor configurado. |
| REQ-0243 | P2 | La plataforma deberá permitir sustituir proveedores sin exigir la reconstrucción de todos los materiales personales. |
| REQ-0244 | P2 | El sistema deberá comunicar diferencias de capacidad que afecten una actividad solicitada. |
| REQ-0245 | P2 | Las evaluaciones anteriores deberán conservar sus antecedentes aunque el proveedor haya sido sustituido. |

## 8. Límites de actuación

La IA no deberá adquirir automáticamente autoridad para:

- Sustituir materiales personales sin la intervención o autorización correspondiente.
- Modificar retrospectivamente una actuación.
- Eliminar evidencias.
- Alterar el saldo económico.
- Cambiar permisos.
- Publicar materiales.
- Declarar una certificación institucional.
- Atribuir una capacidad sin indicar sus fundamentos.

Los mecanismos de automatización posteriores deberán definir explícitamente el alcance de las operaciones delegadas.

## 9. Criterios de aceptación

### AC-AI-001 — Contexto delimitado

Seleccionar una sección para revisión no deberá incorporar indiscriminadamente todos los materiales del espacio personal.

### AC-AI-002 — Propuesta

Una respuesta de edición queda disponible para examen antes de incorporarse al documento vigente.

### AC-AI-003 — Fallo externo

Ante un fallo del proveedor, el contenido del estudiante permanece disponible.

### AC-AI-004 — Resultado tardío

Una respuesta recibida después de que el estudiante modifique el documento deberá tratarse como una propuesta basada en un antecedente anterior.

### AC-AI-005 — Independencia

El estudiante puede continuar editando, guardando, comparando y consultando materiales locales cuando la IA se encuentre desactivada.

### AC-AI-006 — Resultado injustificado

Si el mecanismo de evaluación carece de información suficiente, deberá existir una salida que permita expresar esa limitación.

<!-- FIN DE ARCHIVO 02_REQUIREMENTS/functional/ARTIFICIAL_INTELLIGENCE.md -->