<!-- INICIO DE ARCHIVO 03_ARCHITECTURE/domain/DOMAIN_ARCHITECTURE.md -->

# Arquitectura del dominio

## 1. Propósito

El dominio representa las reglas y conceptos que proporcionan a U-MindFlow su significado como producto.

Deberá poder comprenderse y examinarse sin depender de los componentes de React, de las tablas de SQLite o de las estructuras de respuesta de un proveedor externo.

## 2. Subdominios

### 2.1. Subdominios centrales

Concentran las capacidades que proporcionan a U-MindFlow su diferenciación principal.

- Organización intelectual.
- Versionado e integración.
- Relaciones y consecuencias.
- Evidencia de aprendizaje.
- Diagnóstico y contraste de comprensión.
- Asistencia contextualizada.

### 2.2. Subdominios de soporte

Permiten desarrollar los recorridos centrales.

- Gestión de espacios.
- Bibliotecas y fuentes.
- Edición documental.
- Búsqueda.
- Exportación.
- Preferencias.
- Procesamiento de archivos.
- Gestión de tareas.

### 2.3. Capacidades generales

Pueden apoyarse principalmente en mecanismos existentes.

- Identidad técnica.
- Serialización.
- Almacenamiento.
- Comunicación HTTP.
- Registro técnico.
- Gestión de credenciales.
- Distribución de aplicaciones.

## 3. Entidades

Una entidad posee identidad reconocible a través de modificaciones.

Se consideran inicialmente las siguientes.

| Entidad | Responsabilidad |
|---|---|
| Workspace | Espacio personal administrado. |
| Collection | Curso, proyecto u otra agrupación. |
| Notebook | Cuaderno de elaboración. |
| Section | División identificable del cuaderno. |
| Block | Unidad editable. |
| Concept | Elemento conceptual reconocido. |
| Relation | Vínculo significativo entre elementos. |
| Question | Inquietud identificable. |
| Revision | Manifestación histórica recuperable. |
| Proposal | Modificación pendiente de examen. |
| Activity | Situación de aprendizaje. |
| Attempt | Actuación desarrollada por el estudiante. |
| Assessment | Interpretación realizada sobre una actuación. |
| Intervention | Asistencia identificable. |
| LearningDiagnosis | Interpretación revisable de una discrepancia. |
| Hypothesis | Explicación posible con respaldo delimitado. |
| ReviewItem | Decisión de revisión vinculada a una consecuencia potencial. |

La existencia de una entidad conceptual no obliga a crear una tabla individual para ella.

## 4. Objetos de valor

Un objeto de valor se identifica principalmente por el significado de sus componentes dentro del contexto correspondiente.

Ejemplos candidatos:

- Title.
- RevisionReference.
- SourceReference.
- TimeRange.
- AssistanceLevel.
- RelationType.
- AssessmentCriterion.
- TextRange.
- ContentFormat.
- ConfidenceStatement.

Cuando resulte apropiado se utilizarán tipos que impidan confundir identidades distintas.

Una identidad de revisión no debería aceptarse accidentalmente donde se espera una identidad de intento.

## 5. Agregados y consistencia

Un agregado agrupa información cuya modificación debe mantener determinadas reglas de consistencia.

### 5.1. Notebook

Responsabilidad:

- Identidad del cuaderno.
- Estructura vigente.
- Referencia a la revisión confirmada.
- Reglas para modificar su contenido.

La historia completa no deberá cargarse para ejecutar cada operación ordinaria.

### 5.2. Proposal

Responsabilidad:

- Estado de referencia.
- Modificaciones propuestas.
- Procedencia.
- Decisiones de selección.
- Estado de resolución.

### 5.3. Perspective

Responsabilidad:

- Criterio de organización.
- Ubicaciones.
- Orden.
- Referencias a elementos.
- Versión de la organización.

### 5.4. Activity

Responsabilidad:

- Tarea.
- Objetivo de observación.
- Condiciones de realización.
- Intentos asociados.

Los intentos extensos podrán mantenerse como entidades independientes relacionadas.

### 5.5. Relation

Responsabilidad:

- Participantes.
- Tipo.
- Contexto.
- Estado.
- Procedencia.
- Justificación.

Una relación importante puede evolucionar independientemente del contenido que vincula.

## 6. Invariantes de dominio

### DOM-INV-001

Una revisión confirmada posee una identidad estable.

### DOM-INV-002

Una modificación documental no modifica automáticamente una valoración.

### DOM-INV-003

Una propuesta pendiente carece de autoridad para sustituir el documento vigente.

### DOM-INV-004

Una modificación basada en un estado anterior requiere una comprobación de vigencia.

### DOM-INV-005

La eliminación de una ubicación no implica necesariamente eliminar el objeto.

### DOM-INV-006

Una actuación conserva su identidad aunque reciba valoraciones adicionales.

### DOM-INV-007

La procedencia de una aportación no deberá transformarse silenciosamente al incorporarla.

### DOM-INV-008

Una relación retirada no invalidará automáticamente sus elementos participantes.

### DOM-INV-009

Una consecuencia sugerida identifica una posibilidad de revisión. Solo una decisión explícita crea un pendiente y ninguna consulta invalida contenidos.

### DOM-INV-010

Una valoración deberá poder identificar la actividad o información sobre la cual se fundamenta.

### DOM-INV-011

Un elemento referenciado deberá pertenecer a un espacio autorizado o corresponder a una referencia externa explícita.

### DOM-INV-012

Una jerarquía declarada acíclica no admitirá modificaciones que introduzcan ciclos.

## 7. Servicios de dominio

Se utilizarán servicios de dominio cuando una regla necesite coordinar varios objetos sin pertenecer naturalmente a una única entidad.

Candidatos:

- `RevisionComparison`.
- `MergePlanner`.
- `ImpactAnalyzer`.
- `RelationValidator`.
- `AssessmentInterpreter`.
- `EvidenceClassifier`.
- `StructureValidator`.

Los servicios de dominio no deberán obtener directamente credenciales, realizar llamadas HTTP o manipular componentes visuales.

## 8. Acontecimientos de dominio

Ejemplos iniciales:

- `CourseCreated`.
- `NotebookCreated`.
- `RevisionCommitted`.
- `SectionMoved`.
- `RelationAccepted`.
- `RelationRemoved`.
- `ProposalCreated`.
- `ProposalRejected`.
- `ProposalApplied`.
- `QuestionCreated`.
- `AttemptSubmitted`.
- `AssistanceProvided`.
- `AssessmentRecorded`.
- `ReviewRequested`.

Los acontecimientos expresarán hechos identificables.

Una solicitud de modificación y una modificación confirmada deberán utilizar representaciones distintas.

## 9. Dependencias permitidas

El dominio podrá depender de:

- Tipos propios.
- Bibliotecas generales justificadas.
- Mecanismos de serialización cuando su utilización no imponga el contrato externo.
- Abstracciones básicas de identidad y tiempo.

Deberá mantenerse independiente de:

- Tauri.
- React.
- SQLite.
- Proveedores de IA.
- Formatos particulares de servicios externos.
- Componentes de interfaz.

## 10. Alcance inicial del dominio

La primera implementación priorizará:

- Identidad.
- Cuaderno.
- Bloques.
- Revisión.
- Propuesta.
- Integración.
- Relación.
- Pregunta.
- Actividad.
- Intento.
- Intervención.
- Valoración.
- Hipótesis de diagnóstico y actividad de contraste.
- Candidato de impacto y decisión de revisión.

La representación exhaustiva de teorías, demostraciones, hipótesis y modelos científicos se desarrollará progresivamente.

<!-- FIN DE ARCHIVO 03_ARCHITECTURE/domain/DOMAIN_ARCHITECTURE.md -->