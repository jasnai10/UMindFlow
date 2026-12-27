<!-- INICIO DE ARCHIVO 03_ARCHITECTURE/application/COMMUNICATION_AND_CONTRACTS.md -->

# Comunicación y contratos

## 1. Propósito

Los contratos permiten desarrollar componentes de manera independiente y establecer qué información puede intercambiarse entre ellos.

Una interfaz gráfica y un núcleo de persistencia podrán avanzar simultáneamente cuando compartan una definición suficientemente precisa de sus operaciones.

## 2. Canales de comunicación

| Canal | Finalidad |
|---|---|
| IPC de Tauri | Comunicación entre WebView y núcleo local. |
| Invocación interna | Coordinación entre aplicación y dominio. |
| Puertos | Acceso a capacidades de infraestructura. |
| Acontecimientos locales | Notificación de cambios confirmados. |
| HTTP sobre TLS | Comunicación con servicios remotos. |
| Archivos | Importación, exportación y respaldo. |

## 3. Clases de interacción

### Comando

Solicita una modificación de estado.

Ejemplos:

- `create_course`.
- `commit_revision`.
- `apply_proposal`.

### Consulta

Solicita información sin modificar el estado principal.

Ejemplos:

- `get_notebook`.
- `list_revisions`.
- `get_graph`.
- `get_attempt`.

### Acontecimiento

Comunica un suceso ocurrido.

Ejemplos:

- `revision_committed`.
- `proposal_ready`.
- `assessment_recorded`.

### Trabajo

Representa una operación potencialmente prolongada.

Ejemplos:

- Generar una propuesta.
- Procesar un documento.
- Reconstruir un índice.

## 4. Convenciones

Se propone:

- Nombres de comandos locales en `snake_case`.
- Propiedades JSON en `camelCase`.
- Tipos compartidos en `PascalCase`.
- Identificadores externos representados como cadenas.
- Fechas mediante ISO 8601 cuando correspondan.
- Versión explícita para contratos que puedan evolucionar independientemente.
- Errores identificables mediante códigos estables.

Los modelos de dominio de Rust no deberán utilizarse automáticamente como contratos externos.

El [perfil experimental](../../04_DESIGN/README.md) precisa la versión y el contexto de llamada. Los ejemplos son cargas útiles independientes, sin envoltura de transporte. Los §§7–8 sí forman una pareja. Los identificadores legibles son sintéticos. Las fechas de intercambio incluyen zona. Una respuesta de éxito contiene `status` y `data`, un error contiene `status` y `error`. Un resultado de trabajo se recupera por su identificador.

## 5. Contrato ilustrativo de creación de curso

### Entrada

```json
{
  "requestId": "request-001",
  "workspaceId": "workspace-001",
  "title": "Señales y Sistemas",
  "description": "Fundamentos y representaciones de señales"
}
```

### Resultado

```json
{
  "status": "success",
  "data": {
    "collectionId": "collection-001",
    "type": "course",
    "title": "Señales y Sistemas"
  }
}
```

El núcleo generará la identidad persistente y validará que el espacio sea accesible.

## 6. Contrato ilustrativo de revisión

```json
{
  "requestId": "request-002",
  "notebookId": "notebook-001",
  "expectedRevisionId": "revision-012",
  "changes": [
    {
      "operation": "replaceBlock",
      "targetBlockId": "block-003",
      "newContent": {
        "type": "paragraph",
        "text": "El desplazamiento temporal conserva la magnitud del espectro bajo las condiciones indicadas."
      }
    }
  ],
  "message": "Precisar la propiedad de desplazamiento"
}
```

El núcleo deberá validar:

- Identidad del cuaderno.
- Presencia de `expectedRevisionId`. Aceptar valor nulo solo con cabecera nula y para crear la primera revisión.
- Pertenencia y vigencia de la revisión cuando existe.
- Existencia de los destinos de modificación y novedad de las identidades creadas.
- Compatibilidad de la operación.
- Contenido admitido.
- Posibilidad de confirmar la modificación.

## 7. Contrato de propuesta

```json
{
  "proposalId": "proposal-001",
  "notebookId": "notebook-001",
  "baseRevisionId": "revision-012",
  "origin": "ai",
  "interventionId": "intervention-001",
  "status": "pending",
  "changes": [
    {
      "changeId": "change-001",
      "operation": "replaceBlock",
      "targetBlockId": "block-003",
      "requiredChangeIds": [],
      "reason": "Con la convención directa negativa y un retraso, el exponente lleva signo negativo.",
      "newContent": {
        "type": "equation",
        "source": "X(f)e^{-j2\\pi ft_0}"
      }
    },
    {
      "changeId": "change-002",
      "operation": "removeBlock",
      "targetBlockId": "block-004",
      "requiredChangeIds": [],
      "reason": "Se propone abreviar retirando el ejemplo."
    }
  ]
}
```

La propuesta constituye información pendiente de decisión.

Su recepción no produce una revisión confirmada.

## 8. Contrato de integración

```json
{
  "requestId": "request-003",
  "proposalId": "proposal-001",
  "expectedRevisionId": "revision-012",
  "decisions": [
    {
      "changeId": "change-001",
      "action": "accept"
    },
    {
      "changeId": "change-002",
      "action": "reject"
    }
  ]
}
```

El sistema verificará que las decisiones correspondan a cambios existentes y que sus dependencias sean compatibles.

El resultado preserva `block-004` y reemplaza `block-003`. `preview_merge` calcula sin escribir sobre la misma entrada semántica. `apply_proposal` exige una decisión por cambio, sin repetidos ni referencias ajenas. Para `edit` incluir `newContent` validado de reemplazo. Rechazar ciclos y dependencias ausentes, rechazadas o incompatibles. Si todo se rechaza, usar `reject_proposal` sin nueva revisión. La propuesta permanece inmutable durante la revisión y el núcleo vuelve a calcular el resultado al confirmar. Si la base, cabecera esperada y vigente no coinciden, devolver `REVISION_CONFLICT` y conservar el trabajo manual.

## 9. Contrato de relación

```json
{
  "requestId": "request-004",
  "sourceElementId": "block-020",
  "targetElementId": "block-003",
  "relationType": "dependsOn",
  "status": "accepted",
  "justification": "La derivación utiliza la propiedad indicada."
}
```

Para `dependsOn`, el elemento origen depende del elemento destino.

Esta orientación deberá mantenerse consistente en las consultas de propagación.

## 10. Contrato de intento

```json
{
  "requestId": "request-005",
  "activityId": "activity-001",
  "attemptId": "attempt-001",
  "response": {
    "format": "markdown",
    "content": "La magnitud permanece constante porque el factor complejo tiene módulo uno."
  },
  "submit": true
}
```

La identidad del intento deberá haber sido emitida o reconocida por el núcleo.

Las intervenciones conocidas se recuperarán desde sus registros.

## 11. Contrato de valoración

```json
{
  "assessmentId": "assessment-001",
  "attemptId": "attempt-001",
  "criterionVersion": "1.0",
  "evaluatorType": "automated",
  "status": "completed",
  "claims": [
    {
      "capability": "interpretation",
      "result": "supported",
      "rationale": "La respuesta identifica correctamente el módulo del factor."
    },
    {
      "capability": "independentDerivation",
      "result": "insufficientEvidence",
      "rationale": "No se solicitó una derivación durante esta actividad."
    }
  ]
}
```

### 11.1. Diagnóstico posterior a una actuación

El [perfil de 0.6.0](../../04_DESIGN/README.md) concreta los ejemplos de los §§10 y 11 para el escritorio. El intento nace de `start_activity` con instrumento versionado y revisión fija. Cada actuación posterior comprueba `notebookId`, `attemptId` y `expectedEntries`. La comprobación de una capacidad devuelve una valoración con un único criterio por registro. Las operaciones de pista y valoración usan reglas locales, sin crear una solicitud remota. [LAB-10](../../07_VERIFICATION/LAB10_12_RESULTS.md) añade la consulta y el contraste a petición del estudiante.

En el escritorio 0.7.0, `requestId` pertenece al sobre de escritura. `diagnose_attempt` y `get_diagnosis` relacionan `notebookId`, `attemptId` y `assessmentId`. `answer_contrast` verifica además `diagnosisId` y `expectedContrasts`. Una segunda respuesta conserva la anterior. El ejemplo de diseño que sigue ilustra el significado de los datos. Para implementar un consumidor rigen los [contratos ejecutables](../../implementation/contracts/README.md).

El borrador usa `get_draft` y `save_draft` con control de revisión y generación. El mapa pide secciones vigentes mediante `list_notebooks` con `withSections`, solicita `get_graph` con `overview` y pagina con `list_relations`. Las copias se eligen por identificador en el puente de escritorio. La interfaz carece de acceso directo a rutas de SQLite.

El comando de trabajo `diagnose_attempt` recibe `requestId`, `attemptId` y `assessmentId` de la misma actuación. Validar acceso, respuesta y revisión original. El resultado de ejemplo corresponde a un intento distinto al del §11.

```json
{
  "diagnosisId": "diagnosis-002",
  "status": "awaitingEvidence",
  "attemptId": "attempt-002",
  "assessmentId": "assessment-002",
  "observation": "Aparece un exponente positivo para un retraso.",
  "hypotheses": [
    {"hypothesisId":"h1","status":"hypothesized","reason":"Podría usar otra convención."},
    {"hypothesisId":"h2","status":"hypothesized","reason":"Puede haber invertido la sustitución."}
  ],
  "foundationElementId": "block-003",
  "contrastActivityId": "activity-003",
  "interventionId": "intervention-002"
}
```

Assessment conserva la observación y versiones de interpretación. Learning vincula la actividad de contraste, su nuevo intento y el retorno al original. Si falta evidencia, admitir lista vacía con `status` igual a `inconclusive` y motivo, sin exigir actividad o fundamento inventados. Cada hipótesis puede cambiar de estado independientemente. La revisión del estudiante se registra aparte del grado de respaldo. Ver [semántica educativa](../subsystems/LEARNING_AND_ASSESSMENT_ARCHITECTURE.md).

## 12. Catálogo mínimo de operaciones

| Operación | Clase | Responsabilidad |
|---|---|---|
| `open_workspace` | Comando | Espacio personal. |
| `create_workspace` | Comando | Espacio personal. |
| `get_workspace_summary` | Consulta | Espacio personal. |
| `create_course` | Comando | Organización. |
| `update_collection`, `retire_collection` | Comando | Organización. |
| `search_materials` | Consulta | Búsqueda. |
| `list_collections` | Consulta | Organización. |
| `create_notebook` | Comando | Documentos. |
| `list_notebooks` | Consulta | Catálogo y proyección opcional de secciones vigentes. |
| `get_notebook` | Consulta | Documentos. |
| `get_draft` | Consulta | Documentos. |
| `save_draft` | Comando | Documentos. |
| `commit_revision` | Comando | Versionado. |
| `list_revisions` | Consulta | Versionado. |
| `get_revision` | Consulta | Versionado. |
| `compare_revisions` | Consulta | Versionado. |
| `restore_revision` | Comando | Versionado. |
| `request_proposal` | Trabajo | Asistencia. |
| `get_proposal` | Consulta | Asistencia y versionado. |
| `preview_merge` | Consulta | Versionado. |
| `apply_proposal` | Comando | Versionado. |
| `reject_proposal` | Comando | Versionado. |
| `create_relation` | Comando | Conocimiento. |
| `remove_relation` | Comando | Conocimiento. |
| `get_graph` | Consulta | Proyección de conocimiento. |
| `list_relations` | Consulta | Enlaces paginados del mapa. |
| `find_impacts` | Consulta | Consecuencias. |
| `record_impact_review` | Comando | Consecuencias. |
| `get_question`, `list_questions` | Consulta | Exploración. |
| `update_question` | Comando | Exploración. |
| `create_question` | Comando | Exploración. |
| `start_activity` | Comando | Aprendizaje. |
| `submit_attempt` | Comando | Aprendizaje. |
| `request_hint` | Trabajo | Asistencia. |
| `assess_attempt` | Trabajo | Evaluación. |
| `get_assessment` | Consulta | Evaluación. |
| `diagnose_attempt` | Comando local en 0.7.0 | Diagnóstico. |
| `answer_contrast` | Comando | Historia de los contrastes. |
| `export_notebook` | Comando | Portabilidad. |
| `get_attempt`, `get_diagnosis` | Consulta | Aprendizaje y evaluación. |
| `get_job` | Consulta | Procesamiento. |
| `start_test_job` | Trabajo | Solo laboratorio B00. |
| `cancel_job` | Comando | Procesamiento. |

Crear, renombrar y mover secciones son operaciones dentro de `commit_revision`. Evitar un segundo comando que modifique la composición fuera de la revisión. `find_impacts` recibe `rootElementId`, `previousRevisionId`, `sourceRevisionId` (nueva), `maxDepth` y `maxResults`. Devuelve `candidates`, `references` informativas y `truncated` según la política del núcleo. `record_impact_review` recibe `requestId`, `sourceRevisionId`, `affectedElementId`, `relationIds` y la decisión `reviewRequired` o `dismissed`. Confirmar con identidad de registro y estado. El rechazo de una sugerencia no elimina la dependencia. En 0.6.0 el registro exige además la raíz, la revisión anterior, la cabecera observada y la identidad de la decisión previa o nulo. También permite cerrar como `resolved` una revisión pendiente. La interfaz consulta el historial con `list_impact_reviews`.

## 13. Errores

Se utilizará una representación estructurada.

```json
{
  "status": "error",
  "error": {
    "code": "REVISION_CONFLICT",
    "message": "El documento cambió después de generar la propuesta.",
    "retryable": false,
    "details": {
      "expectedRevisionId": "revision-012",
      "currentRevisionId": "revision-013"
    }
  }
}
```

Categorías iniciales:

| Código | Significado |
|---|---|
| `INVALID_INPUT` | Entrada incompatible. |
| `ELEMENT_NOT_FOUND` | Elemento inexistente. |
| `ACCESS_DENIED` | Operación sin autorización suficiente. |
| `REVISION_CONFLICT` | Revisión esperada diferente de la vigente. |
| `INVALID_RELATION` | Relación incompatible. |
| `INVALID_STRUCTURE` | Organización inválida. |
| `STORAGE_FAILURE` | Fallo de persistencia. |
| `DISK_SPACE_EXHAUSTED` | Espacio insuficiente identificado. |
| `PROVIDER_UNAVAILABLE` | Servicio externo indisponible. |
| `PROVIDER_RESPONSE_INVALID` | Resultado externo incompatible. |
| `OPERATION_CANCELLED` | Operación cancelada. |
| `UNSUPPORTED_FORMAT` | Formato no admitido. |
| `CONVERSION_LOSS` | Conversión que requiere comunicar pérdidas. |
| `INCOMPATIBLE_SCHEMA` | Esquema incompatible. |
| `REQUEST_ID_REUSED` | Identificador reutilizado con una operación diferente. |

La insuficiencia de evidencia constituirá un resultado educativo válido cuando corresponda.

No deberá tratarse necesariamente como un fallo técnico.

## 14. Idempotencia

Las operaciones que puedan repetirse accidentalmente deberán utilizar una identidad de solicitud cuando su duplicación produzca consecuencias persistentes.

La aplicación deberá poder reconocer una solicitud previamente confirmada y recuperar su resultado.

Una solicitud con el mismo identificador y contenido diferente deberá tratarse como una incompatibilidad.

Para conseguir esta propiedad, el registro de confirmación deberá encontrarse dentro de la misma unidad transaccional que el efecto local correspondiente.

La garantía sobre operaciones remotas dependerá adicionalmente del contrato del proveedor.

## 15. Compatibilidad

Los contratos compartidos deberán disponer de una única definición principal o de mecanismos de generación y verificación de equivalencia.

Se conservarán ejemplos válidos e inválidos.

Una modificación incompatible deberá comunicarse a los consumidores antes de integrarse.

Los campos opcionales nuevos deberán disponer de interpretación documentada.

## 16. Datos sintéticos compartidos

Se propone mantener ejemplos identificados mediante archivos como:

```text
contracts/
├── schemas/
│   ├── notebook.schema.json
│   ├── revision.schema.json
│   ├── proposal.schema.json
│   └── assessment.schema.json
└── fixtures/
    ├── empty_workspace.json
    ├── fourier_notebook.json
    ├── revision_history.json
    ├── partial_merge.json
    ├── stale_proposal.json
    ├── knowledge_graph.json
    ├── assisted_attempt.json
    └── assessment_result.json
```

El frontend y el núcleo deberán poder ejecutar comprobaciones sobre las mismas representaciones de intercambio.

<!-- FIN DE ARCHIVO 03_ARCHITECTURE/application/COMMUNICATION_AND_CONTRACTS.md -->
