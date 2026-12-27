<!-- INICIO DE ARCHIVO 03_ARCHITECTURE/domain/BOUNDED_CONTEXTS.md -->

# Contextos delimitados y responsabilidades

## 1. Propósito

Un término puede adquirir significados distintos en partes diferentes del producto.

Una revisión documental representa un estado de contenido.

Una revisión educativa puede representar un nuevo juicio sobre una actuación.

Una revisión entre pares puede representar una interacción entre participantes.

La separación de contextos permitirá trabajar con vocabularios y responsabilidades suficientemente precisos.

## 2. Contextos propuestos

| Contexto | Autoridad principal | Horizonte |
|---|---|---|
| Workspace | Espacios y configuración personal. | H1 |
| Organization | Colecciones, perspectivas y ubicaciones. | H1 |
| Documents | Cuadernos, secciones y contenido editable. | H1 |
| Versioning | Revisiones, comparación e integración. | H1 |
| Knowledge | Conceptos, correspondencias y relaciones. | H1 |
| Impact | Dependencias y consecuencias potenciales. | H1 |
| Inquiry | Preguntas, objetivos e hipótesis. | H1 |
| Learning | Actividades e intentos. | H1 |
| Assessment | Evidencias, criterios y valoraciones. | H1 |
| Assistance | Intervenciones automáticas y control de ayuda. | H1 |
| Library | Fuentes y materiales externos. | H1 reducido |
| Search | Recuperación e índices. | H1 reducido |
| Portability | Exportación, importación y continuidad. | H1 reducido |
| Media | Procesamiento audiovisual. | H2 |
| Planning | Itinerarios y continuidad académica. | H2 |
| Discovery | Descubrimiento y proyección. | H2 |
| Synchronization | Conciliación entre réplicas. | H3 |
| Collaboration | Espacios compartidos y revisiones entre personas. | H3 |
| Economics | Créditos, costes y recompensas. | H3 |

La cantidad de contextos lógicos no determina la cantidad de servicios ni paquetes que deban existir durante la primera entrega.

## 3. Autoridad de escritura

Cada clase de información tendrá una responsabilidad principal de modificación.

| Información | Autoridad |
|---|---|
| Nombre de un curso | Organization |
| Contenido de un bloque | Documents |
| Revisión confirmada | Versioning |
| Relación conceptual | Knowledge |
| Resultado de una intervención | Assistance |
| Intento | Learning |
| Valoración | Assessment |
| Consecuencia pendiente | Impact |
| Pregunta | Inquiry |
| Índice textual | Search |
| Representación exportada | Portability |

Un componente podrá consultar información de otro contexto mediante operaciones definidas.

La modificación deberá pasar por las reglas correspondientes.

### Coordinación de escrituras que cruzan límites

En H1 los contextos son responsabilidades dentro de un proceso. Para un traslado interno Documents valida pertenencia, padre, posición y ausencia de ciclo. Versioning confirma en la misma transacción la composición y la cabecera esperada. Organization lee esa composición para mostrarla y gobierna solo las ubicaciones externas. Una perspectiva adicional tampoco duplica el concepto de Knowledge. Aplazar traslados entre cuadernos hasta acordar atomicidad y procedencia.

Application coordina la unidad de trabajo. Search y otras proyecciones se actualizan después de confirmar y se pueden reconstruir. Assessment gobierna hipótesis y valoraciones, Learning conserva intentos y actividades de contraste, Assistance registra intervenciones. Impact calcula candidatos al consultar y registra decisiones con un comando separado. Ningún adaptador de IA escribe directamente en estos registros.

## 4. Contexto documental y versionado

Documents controla el significado y la estructura del contenido editable.

Versioning controla la continuidad histórica y las operaciones de comparación.

Durante una modificación confirmada ambos participarán en una unidad de trabajo coordinada por la capa de aplicación.

Se evitará que el editor escriba una revisión directamente en el almacenamiento sin aplicar las reglas de versionado.

## 5. Contexto de conocimiento y organización

Organization controla la forma en que se agrupan y ubican los elementos.

Knowledge controla las relaciones conceptuales y sus antecedentes.

Una sección podrá trasladarse a otro capítulo sin modificar automáticamente las relaciones conceptuales asociadas.

## 6. Contexto de aprendizaje y evaluación

Learning conserva la tarea y la actuación.

Assessment interpreta la información disponible mediante criterios determinados.

Una actuación podrá existir sin una valoración.

Una actuación podrá recibir varias valoraciones.

La eliminación o modificación de un mecanismo de evaluación no deberá exigir eliminar las actuaciones originales.

## 7. Contexto de inteligencia artificial

Assistance coordina las solicitudes y transforma las respuestas externas en aportaciones internas.

Podrá generar propuestas destinadas a otros contextos.

La aceptación y aplicación de una propuesta permanecerá bajo responsabilidad del contexto que gobierna el objeto afectado.

Ejemplos:

- Una propuesta documental se aplica mediante Documents y Versioning.
- Una sugerencia de relación se aplica mediante Knowledge.
- Una interpretación educativa se registra mediante Assessment.
- Una propuesta de organización se aplica mediante Organization.

## 8. Contexto de consecuencias

Impact examina acontecimientos y dependencias.

Podrá identificar elementos que requieren revisión.

No dispondrá de autoridad general para modificar documentos, retirar relaciones o cambiar valoraciones automáticamente.

## 9. Mapa de contextos

```mermaid
flowchart TD
    Workspace["Espacio personal"]
    Organization["Organización"]
    Documents["Documentos"]
    Versioning["Versionado"]
    Knowledge["Conocimiento"]
    Impact["Consecuencias"]
    Learning["Actividades"]
    Assessment["Evaluación"]
    Assistance["Asistencia"]
    Inquiry["Preguntas"]

    Workspace --> Organization
    Organization --> Documents
    Documents --> Versioning
    Documents --> Knowledge
    Knowledge --> Impact
    Versioning --> Impact
    Documents --> Learning
    Learning --> Assessment
    Assistance --> Documents
    Assistance --> Assessment
    Inquiry --> Knowledge
```

Las conexiones representan colaboraciones conceptuales.

Las dependencias de código deberán orientarse mediante contratos y coordinación de aplicación.

## 10. Agrupación física inicial

Para reducir la complejidad del repositorio, los contextos iniciales podrán agruparse en cinco módulos principales.

| Módulo | Contextos incluidos |
|---|---|
| `workspace` | Workspace y configuración. |
| `notebook` | Documents, Versioning y Library básica. |
| `knowledge` | Organization, Knowledge, Impact e Inquiry. |
| `learning` | Learning y Assessment. |
| `assistance` | Assistance y coordinación de proveedores. |

Search y Portability podrán comenzar como capacidades de infraestructura y aplicación.

La agrupación podrá modificarse cuando la cohesión, las dependencias o las necesidades de despliegue lo justifiquen.

## 11. Criterios de extracción

La separación física de un contexto deberá considerar:

- Volumen de operaciones.
- Necesidad de aislamiento.
- Recursos especializados.
- Independencia de despliegue.
- Contratos suficientemente estables.
- Coste de coordinación.
- Consecuencias de fallos parciales.
- Necesidades de seguridad.

El crecimiento del número de archivos dentro de un módulo no constituye por sí solo una razón suficiente para convertirlo en un servicio remoto.

<!-- FIN DE ARCHIVO 03_ARCHITECTURE/domain/BOUNDED_CONTEXTS.md -->