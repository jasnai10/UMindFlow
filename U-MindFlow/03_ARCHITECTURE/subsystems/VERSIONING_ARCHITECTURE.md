<!-- INICIO DE ARCHIVO 03_ARCHITECTURE/subsystems/VERSIONING_ARCHITECTURE.md -->

# Arquitectura del motor de versionado

## 1. Propósito

El motor de versionado constituye una de las responsabilidades centrales de U-MindFlow.

Deberá permitir conservar la evolución de los materiales, examinar cambios, integrar aportaciones y recuperar estados anteriores.

El proyecto deberá preservar también la posibilidad de representar acontecimientos conceptuales, organizativos y formativos mediante mecanismos históricos compatibles.

## 2. Problema de referencia

Un estudiante dispone de una explicación inicial.

Solicita una corrección y recibe una segunda explicación que modifica varias partes.

Mientras se procesa la solicitud realiza cambios adicionales.

Posteriormente desea conservar algunas contribuciones de ambas versiones y rechazar otras.

El sistema deberá permitir realizar esa operación sin perder el estado anterior y sin exigir al estudiante reconstruir manualmente toda la historia.

## 3. Conceptos principales

| Concepto | Responsabilidad |
|---|---|
| WorkingCopy | Estado editable actual en memoria. |
| Draft | Estado de trabajo recuperable todavía no consolidado. |
| Revision | Estado histórico confirmado. |
| Head | Referencia a la revisión vigente de una línea de trabajo. |
| Snapshot | Representación completa o reconstruible de un estado. |
| ChangeSet | Conjunto estructurado de modificaciones. |
| Proposal | Aportación pendiente de revisión. |
| MergePlan | Resultado previsto de determinadas decisiones. |
| Conflict | Incompatibilidad que requiere resolución. |
| Milestone | Revisión destacada por su significado. |
| Branch | Línea alternativa de evolución futura. |

## 4. Estrategia de almacenamiento

Se consideran tres alternativas principales.

### Estados completos

Cada revisión conserva una representación completa.

Ventajas:

- Recuperación directa.
- Menor complejidad inicial.
- Comparación independiente.
- Mayor facilidad de verificación.

Costes:

- Repetición de contenido.
- Crecimiento del almacenamiento.

### Diferencias acumuladas

Cada revisión conserva modificaciones respecto de un antecedente.

Ventajas:

- Posible reducción de información repetida.
- Representación explícita de operaciones.

Costes:

- Reconstrucción más compleja.
- Dependencia de antecedentes.
- Mayor sensibilidad a errores de migración.

### Representación híbrida

Se combinan estados recuperables, bloques reutilizables y diferencias.

Ventajas:

- Reducción potencial de duplicación.
- Recuperación acotada.
- Posibilidad de conservar identidad por bloque.

Costes:

- Mayor complejidad estructural.

### Decisión inicial

Comenzar con revisiones completas del documento estructurado o manifiestos completos de bloques identificables.

B00 ensayará copias completas. Medir latencia, espacio y recuperación antes de considerar manifiestos o diferencias.

Se conservará una interfaz que permita modificar la estrategia física sin alterar la semántica del historial.

## 5. Revisión

Una revisión deberá incluir conceptualmente:

```json
{
  "revisionId": "revision-012",
  "notebookId": "notebook-001",
  "parentRevisionIds": [
    "revision-011"
  ],
  "createdAt": "2026-12-22T15:30:00Z",
  "origin": "manual",
  "schemaVersion": 1,
  "message": "Desarrollar el desplazamiento temporal",
  "snapshotId": "snapshot-012"
}
```

La primera implementación podrá utilizar una línea principal de revisiones.

La representación deberá permitir estudiar posteriormente varios antecedentes cuando exista una integración real entre ramas.

## 6. Inmutabilidad lógica

Una revisión confirmada no deberá modificarse silenciosamente mediante una edición ordinaria.

Las modificaciones posteriores producirán nuevas revisiones.

Una política de eliminación autorizada, corrección de información sensible o migración podrá requerir operaciones extraordinarias.

Esas operaciones deberán conservar las garantías y limitaciones apropiadas.

## 7. Creación de una revisión

```mermaid
sequenceDiagram
    participant UI as Interfaz
    participant APP as Aplicación
    participant VER as Versionado
    participant DB as Persistencia

    UI->>APP: Confirmar cambios
    APP->>DB: Iniciar unidad de trabajo
    APP->>DB: Consultar revisión vigente
    DB-->>APP: Estado actual
    APP->>VER: Validar base y modificaciones
    VER-->>APP: Nueva revisión candidata
    APP->>DB: Guardar revisión y referencias
    APP->>DB: Actualizar estado vigente
    APP->>DB: Confirmar transacción
    DB-->>APP: Confirmación durable
    APP-->>UI: Revisión confirmada
```

Si la revisión esperada difiere de la vigente, la operación se detendrá antes de sustituir el estado actual.

## 8. Diferencias

El motor distinguirá entre modificaciones estructurales y textuales.

Operaciones iniciales:

- `InsertBlock`.
- `RemoveBlock`.
- `ReplaceBlock`.
- `MoveBlock`.
- `RenameSection`.
- `MoveSection`.

La identificación por bloques permitirá reconocer movimientos sin tratarlos necesariamente como una eliminación y una incorporación completamente independientes.

La comparación textual se utilizará para presentar diferencias dentro de bloques compatibles.

## 9. Integración selectiva

Cada modificación propuesta podrá poseer:

- Identidad.
- Operación.
- Objetivo.
- Estado esperado.
- Contenido propuesto.
- Justificación.
- Dependencias.
- Procedencia.
- Estado de selección.

Fragmento de una propuesta independiente en la que existe el cambio previo `change-001`:

```json
{
  "changeId": "change-003",
  "operation": "replaceBlock",
  "targetBlockId": "block-007",
  "newContent": {"type":"paragraph","text":"Se utiliza la convención de signo negativo."},
  "requiredChangeIds": [
    "change-001"
  ],
  "reason": "El desarrollo utiliza la notación introducida anteriormente."
}
```

Cuando un cambio dependa de otro que ha sido rechazado, el sistema deberá identificar la incompatibilidad y permitir resolverla.

## 10. Integración de tres estados

Para la primera entrega, una base distinta exige regenerar o reconciliar explícitamente y presentar otra vista previa contra la nueva cabecera. No basta sustituir el identificador esperado. Conservar el borrador local y resolverlo antes de aplicar o restaurar. Revalidar base, dependencias y resultado editado al confirmar. La estrategia general siguiente orienta la revisión, sin autorizar fusiones automáticas.

Cuando existe un antecedente común se distinguirán:

- Base \(B\).
- Estado vigente \(C\).
- Propuesta \(P\).

Para cada unidad comparable:

| Condición | Tratamiento inicial |
|---|---|
| C coincide con B y P introduce un cambio | La modificación puede ofrecerse para incorporación. |
| P coincide con B y C introduce un cambio | Se conserva el cambio vigente. |
| C y P contienen la misma modificación | Se evita duplicar el resultado. |
| C y P modifican incompatiblemente la misma unidad | Se presenta un conflicto. |
| C elimina una unidad que P modifica | Se requiere resolución. |
| C cambia la posición y P cambia el contenido | Se examina si ambas operaciones pueden conservarse. |

Los cambios compatibles localmente podrán introducir contradicciones conceptuales globales.

La primera entrega no garantizará la detección automática de todas esas incompatibilidades.

## 11. Integración sin antecedente común

Dos explicaciones obtenidas independientemente pueden carecer de una revisión base compartida.

En ese caso se realizará una composición explícita.

El sistema deberá:

- Mantener identificadas las dos fuentes.
- Reconocer correspondencias candidatas.
- Permitir seleccionar fragmentos.
- Conservar las contribuciones aceptadas.
- Identificar diferencias de contexto.
- Evitar inventar una historia común inexistente.

## 12. Estados de una propuesta

```mermaid
stateDiagram-v2
    [*] --> Pending
    Pending --> UnderReview
    UnderReview --> Applied
    UnderReview --> PartiallyApplied
    UnderReview --> Rejected
    UnderReview --> Conflict
    Conflict --> UnderReview
    Pending --> Cancelled
    UnderReview --> Cancelled
    Applied --> [*]
    PartiallyApplied --> [*]
    Rejected --> [*]
    Cancelled --> [*]
```

Una propuesta resuelta deberá conservar la información necesaria para interpretar su resultado dentro de la política de conservación.

## 13. Restauración

La recuperación de una revisión anterior se modelará inicialmente como una nueva revisión cuyo contenido procede del estado seleccionado.

Ejemplo:

```text
R1 → R2 → R3 → R4
```

Si el estudiante decide recuperar R2, se genera R5 utilizando su contenido.

```text
R1 → R2 → R3 → R4 → R5
```

R5 conservará una referencia a la procedencia de restauración.

R3 y R4 permanecerán disponibles mientras no exista una decisión independiente de eliminación.

## 14. Historial organizativo

Los cambios estructurales relevantes podrán conservarse mediante operaciones identificables.

- Creación de perspectiva.
- Incorporación de ubicación.
- Traslado.
- Cambio de criterio.
- Retiro de ubicación.
- Modificación de jerarquía.
- Combinación de estructuras.

La primera entrega deberá conservar al menos el orden y la composición histórica necesarios para recuperar una revisión documental completa.

Las perspectivas externas al documento podrán incorporar un historial especializado posteriormente.

## 15. Evolución conceptual y de capacidades

El motor facilitará referencias desde:

- Posiciones conceptuales.
- Preguntas.
- Errores.
- Justificaciones.
- Actividades.
- Evidencias.
- Valoraciones.

La creación de una revisión documental no actualizará automáticamente estas interpretaciones.

## 16. Concurrencia

Cada operación de confirmación deberá identificar su revisión esperada.

La actualización del estado vigente estará condicionada a que dicha revisión continúe siendo válida.

Una implementación SQL podrá utilizar una actualización condicional dentro de una transacción.

```sql
UPDATE notebooks
SET head_revision_id = :new_revision_id
WHERE notebook_id = :notebook_id
  AND workspace_id = :workspace_id
  AND head_revision_id IS :expected_revision_id;
```

La aplicación comprobará el número de registros afectados.

Si no se modifica el registro esperado, deberá tratarse la operación como conflicto y revertir los cambios correspondientes.

Exigir una fila actualizada. Para el primer estado la revisión esperada es explícitamente nula. Aplicar el [protocolo transaccional completo](../infrastructure/PERSISTENCE_ARCHITECTURE.md), incluida la consulta previa del recibo.

## 17. Versionado y operaciones repetidas

Se registrará la identidad de las operaciones de confirmación cuando una repetición pueda generar resultados duplicados.

Si la aplicación se interrumpe después de confirmar y antes de comunicar el resultado, un reintento identificado podrá recuperar la confirmación original.

## 18. Preguntas de evolución

- ¿Cuándo conviene introducir reutilización física de bloques?
- ¿Cuándo justifican las ramas una estructura histórica no lineal?
- ¿Qué operaciones deben poder aplicarse entre documentos?
- ¿Qué acontecimientos deberían consolidarse visualmente?
- ¿Qué referencias necesitan identidad independiente de la selección textual?
- ¿Cómo tratar modificaciones realizadas mediante editores externos?

## 19. Criterios de aceptación

1. Guardar tres revisiones.
2. Recuperar cada una independientemente.
3. Comparar incorporaciones y eliminaciones.
4. Aplicar dos de tres modificaciones.
5. Conservar una eliminación rechazada.
6. Resolver una propuesta sobre una base anterior.
7. Detectar una modificación incompatible.
8. Restaurar una revisión.
9. Recuperar el estado anterior a la restauración.
10. Interrumpir una escritura y recuperar el último estado confirmado.
11. Repetir una operación confirmada sin duplicar su efecto local.
12. Comprobar que la aceptación documental no modifica automáticamente la valoración educativa.

<!-- FIN DE ARCHIVO 03_ARCHITECTURE/subsystems/VERSIONING_ARCHITECTURE.md -->