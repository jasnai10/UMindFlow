<!-- INICIO DE ARCHIVO 03_ARCHITECTURE/domain/INFORMATION_ARCHITECTURE.md -->

# Arquitectura de información

## 1. Propósito

El modelo de información deberá preservar el significado de los materiales, relaciones, actividades e interpretaciones durante su evolución.

El sistema deberá admitir que una persona modifique su organización y sus documentos sin perder innecesariamente el contexto histórico de sus actuaciones.

## 2. Capas de información

### Información principal

Comprende los elementos cuya pérdida comprometería directamente el trabajo del estudiante.

- Contenido confirmado.
- Revisiones.
- Relaciones aceptadas.
- Estructuras.
- Preguntas.
- Intentos.
- Intervenciones conocidas.
- Evidencias.
- Valoraciones.
- Procedencia.

### Información derivada

Puede reconstruirse a partir de información principal disponible.

- Índices textuales.
- Representaciones visuales calculadas.
- Agregaciones.
- Miniaturas.
- Resultados de consultas almacenados temporalmente.
- Determinadas sugerencias.
- Representaciones vectoriales.

Una distribución manual del grafo elegida deliberadamente por el estudiante podrá considerarse información principal de presentación.

## 3. Identidades

Se propone utilizar identificadores opacos generados localmente, inicialmente UUID.

Los identificadores deberán poder generarse sin contactar con un servidor central.

Familias principales:

- `WorkspaceId`.
- `CollectionId`.
- `NotebookId`.
- `SectionId`.
- `BlockId`.
- `ConceptId`.
- `RelationId`.
- `RevisionId`.
- `ProposalId`.
- `ActivityId`.
- `AttemptId`.
- `AssessmentId`.
- `InterventionId`.
- `QuestionId`.
- `DiagnosisId`.
- `HypothesisId`.
- `EvidenceId`.
- `SourceId`.

Los nombres y posiciones permanecerán como propiedades modificables.

## 4. Modelo conceptual general

```mermaid
erDiagram
    WORKSPACE ||--o{ COLLECTION : contains
    WORKSPACE ||--o{ NOTEBOOK : owns
    COLLECTION ||--o{ PLACEMENT : organizes
    NOTEBOOK ||--o{ PLACEMENT : appears_in
    NOTEBOOK ||--o{ REVISION : preserves
    NOTEBOOK ||--o{ SECTION : contains
    SECTION ||--o{ BLOCK : currentlyContains
    REVISION ||--o{ REVISION_SECTION : preserves
    SECTION ||--o{ REVISION_SECTION : identifies
    REVISION ||--o{ REVISION_BLOCK : includes
    BLOCK ||--o{ REVISION_BLOCK : identifies
    REVISION ||--o{ PROPOSAL : provides_base
    ACTIVITY ||--o{ ATTEMPT : receives
    ATTEMPT ||--o{ INTERVENTION : records
    ATTEMPT ||--o{ ASSESSMENT : receives
    ATTEMPT ||--o{ DIAGNOSIS : informs
    DIAGNOSIS ||--o{ HYPOTHESIS : considers
```

El diagrama muestra identidades y composición. La pertenencia actual se deriva de la cabecera. Las vistas de sección y bloque por revisión pueden materializarse en la copia estructurada de B00. No mantener dos autoridades persistentes para el orden.

Las relaciones entre múltiples tipos de elementos y las referencias históricas se desarrollarán mediante contratos especializados.

## 5. Catálogo inicial de información persistente

| Estructura candidata | Información |
|---|---|
| `workspaces` | Identidad y metadatos del espacio. |
| `collections` | Cursos, proyectos y otras agrupaciones. |
| `elements` | Registro de identidad y tipo de elementos referenciables. |
| `notebooks` | Metadatos y revisión vigente. |
| `sections` | Identidades de secciones. |
| `blocks` | Identidades de bloques. |
| `revisions` | Revisiones confirmadas y antecedentes. |
| `block_versions` | Manifestaciones históricas de bloques. |
| `revision_blocks` | Composición de cada revisión. |
| `perspectives` | Perspectivas definidas. |
| `placements` | Ubicaciones vigentes dentro de organizaciones. |
| `structure_revisions` | Antecedentes de organizaciones cuando se implementen. |
| `concepts` | Conceptos identificados. |
| `relations` | Relaciones aceptadas o propuestas. |
| `relation_versions` | Evolución de relaciones significativas. |
| `sources` | Fuentes y procedencia. |
| `source_references` | Asociaciones entre contenidos y fuentes. |
| `proposals` | Propuestas de modificación. |
| `proposal_changes` | Cambios individuales propuestos. |
| `merge_decisions` | Decisiones sobre cambios. |
| `questions` | Preguntas y su contexto. |
| `activities` | Tareas y objetivos de observación. |
| `attempts` | Actuaciones del estudiante. |
| `interventions` | Ayudas e intervenciones. |
| `assessments` | Valoraciones identificables. |
| `evidence_links` | Relación entre observaciones y afirmaciones. |
| `diagnoses`, `hypotheses` | Observaciones, alternativas, estados y referencias a pruebas posteriores. |
| `review_items` | Consecuencias pendientes de revisión. |
| `operation_receipts` | Resultados de operaciones identificadas. |
| `pending_jobs` | Trabajos pendientes recuperables. |
| `assets` | Materiales binarios administrados. |
| `schema_migrations` | Evolución del esquema. |

El catálogo constituye una propuesta lógica.

La primera implementación podrá combinar determinadas estructuras siempre que preserve las propiedades requeridas.

## 6. Referencias vigentes e históricas

Se distinguirán dos formas principales de referencia.

### Referencia vigente

Identifica un elemento y resuelve su estado actual.

```json
{
  "kind": "current",
  "elementId": "block-42"
}
```

### Referencia histórica

Identifica un elemento dentro de una revisión concreta.

```json
{
  "kind": "pinned",
  "elementId": "block-42",
  "revisionId": "revision-12"
}
```

Las interfaces deberán comunicar cuándo el estudiante está observando contenido histórico.

## 7. Ejemplo de consistencia S8, B4 y E9

Una sección S8 aparece en un curso y un proyecto.

La evidencia E9 se produjo utilizando una revisión B4 de un bloque B.

Posteriormente se realizan dos cambios.

1. La sección se traslada al capítulo quinto.
2. El contenido del bloque se modifica y produce B5.

Comportamiento requerido:

- S8 conserva su identidad.
- La organización nueva altera únicamente la ubicación correspondiente.
- B4 continúa disponible como antecedente.
- B5 representa una manifestación posterior.
- E9 continúa identificando B4.
- Las referencias vigentes podrán recuperar B5.
- Las referencias históricas permanecerán fijadas hasta que una decisión explícita las modifique.

## 8. Representación del contenido

Se propone una representación estructurada, independiente del editor concreto, basada en bloques identificables y contenido tipificado.

Ejemplo conceptual:

```json
{
  "schemaVersion": 1,
  "notebookId": "notebook-01",
  "sections": [
    {
      "sectionId": "section-01",
      "title": "Transformada de Fourier",
      "blocks": [
        {
          "blockId": "block-01",
          "type": "paragraph",
          "content": {
            "text": "Una señal puede examinarse mediante distintas representaciones."
          }
        },
        {
          "blockId": "block-02",
          "type": "equation",
          "content": {
            "format": "latex",
            "source": "X(f)=\\int_{-\\infty}^{\\infty}x(t)e^{-j2\\pi ft}\\,dt"
          }
        }
      ]
    }
  ]
}
```

En transporte, `newContent` reúne `type` y los campos de `content` sin el identificador del bloque. En la copia persistente el adaptador separa `type` de `content` y conserva `blockId`. Para `equation` la versión 1 usa `latex` si se omite `format`. La posición en los arreglos determina el orden y `parentSectionId` ausente indica nivel superior.

La estructura deberá ampliarse para conservar estilos, marcas, enlaces y elementos admitidos cuando el editor los utilice.

El modelo definitivo deberá evitar pérdidas durante la conversión desde el editor.

## 9. Temporalidad

Los registros podrán distinguir:

- `occurredAt`.
- `recordedAt`.
- `createdAt`.
- `updatedAt`.
- `assessedAt`.
- `validFrom`.
- `validUntil`.

Se conservarán únicamente los tiempos pertinentes para cada categoría.

Las fechas no se utilizarán como único mecanismo de orden causal entre modificaciones concurrentes.

## 10. Procedencia

Una aportación podrá proceder de:

- Escritura directa.
- Importación.
- Fuente externa.
- Inteligencia artificial.
- Integración.
- Restauración.
- Colaboración futura.

La procedencia deberá poder referenciar antecedentes concretos.

Una modificación manual posterior podrá atribuirse al estudiante sin eliminar necesariamente la contribución de una fuente anterior.

## 11. Reglas de eliminación

Se distinguirán operaciones de:

- Retiro de una ubicación.
- Eliminación de una relación.
- Ocultación.
- Eliminación lógica.
- Eliminación de un material.
- Eliminación definitiva solicitada.

Una operación deberá identificar referencias afectadas antes de destruir información requerida por otras capacidades.

Una eliminación definitiva autorizada podrá impedir una reconstrucción histórica completa.

El sistema deberá comunicar esa pérdida cuando resulte pertinente.

## 12. Evolución de esquemas

Se distinguirán versiones de:

- Base de datos.
- Documento.
- Contrato de intercambio.
- Rúbrica.
- Resultado de IA.
- Archivo de respaldo.

La actualización de una de estas versiones no implicará automáticamente la actualización de las demás.

## 13. Preguntas que deberán resolver los prototipos

- ¿Qué granularidad permite integrar cambios sin degradar el editor?
- ¿Qué representación conserva adecuadamente las fórmulas?
- ¿Qué volumen representa conservar estados completos de documentos?
- ¿Qué referencias deben permanecer fijadas?
- ¿Qué operaciones necesitan identidad independiente?
- ¿Qué mecanismos permiten recuperar datos después de una modificación estructural?

<!-- FIN DE ARCHIVO 03_ARCHITECTURE/domain/INFORMATION_ARCHITECTURE.md -->