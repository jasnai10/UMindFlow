<!-- INICIO DE ARCHIVO 00_GOVERNANCE/CONVENTIONS.md -->

# Convenciones del proyecto

| Campo | Valor |
|---|---|
| Identificador | `UMF-CONVENTIONS` |
| Versión documental | 0.1 |
| Estado | Propuesta inicial |
| Ámbito | Documentación, código y organización del repositorio |

## 1. Finalidad

Las convenciones facilitan que el proyecto conserve una estructura comprensible y coherente conforme aumentan sus documentos, tecnologías, componentes y colaboradores.

Su objetivo consiste en reducir decisiones repetitivas y permitir que una persona o agente encuentre, interprete y modifique correctamente la información existente.

Las convenciones deberán favorecer la continuidad del trabajo entre herramientas y sistemas operativos.

## 2. Política lingüística

### 2.1. Regla general

El proyecto adopta la siguiente distribución de idiomas.

| Elemento | Idioma |
|---|---|
| Nombres de archivos | Inglés |
| Nombres de directorios | Inglés |
| Nombres de módulos | Inglés |
| Nombres de paquetes y bibliotecas | Inglés |
| Código fuente | Inglés |
| Identificadores | Inglés |
| Funciones y métodos | Inglés |
| Variables y constantes | Inglés |
| Tipos, clases y estructuras | Inglés |
| Interfaces y contratos de programación | Inglés |
| Nombres de tablas y columnas | Inglés |
| Nombres de eventos y comandos | Inglés |
| Claves de configuración | Inglés |
| Comentarios dentro del código | Español |
| Comentarios de documentación del código | Español |
| Cadenas de documentación | Español |
| Contenido de documentos | Español |
| Títulos y encabezados dentro de documentos | Español |
| Explicaciones de diagramas | Español |
| Descripciones de decisiones | Español |
| Informes de pruebas e investigación | Español |

Las palabras reservadas, nombres de tecnologías, identificadores externos y fragmentos de código conservarán su representación original.

La política lingüística de las interfaces destinadas al usuario deberá gestionarse mediante mecanismos de localización.

### 2.2. Nombres de archivos

Los nombres de archivo deberán utilizar términos ingleses descriptivos.

Ejemplos adecuados.

```text
CHARTER.md
DECISION_LOG.md
PROJECT_STATE.md
KNOWLEDGE_MODEL.md
LEARNING_MODEL.md
VERSION_HISTORY.md
STORAGE_ARCHITECTURE.md
EVIDENCE_POLICY.md
```

Ejemplos que deberán evitarse en archivos nuevos.

```text
ModeloDeAprendizaje.md
DocumentoFinal.md
CosasImportantes.md
NuevoDocumento2.md
VersionDefinitivaUltima.md
```

Los nombres propios de productos y proyectos podrán conservar su grafía oficial.

### 2.3. Código fuente

Los identificadores deberán expresar su responsabilidad en inglés.

Ejemplo en Rust.

```rust
pub struct KnowledgeRevision {
    pub revision_id: String,
    pub author_id: String,
    pub created_at: String,
    pub content: String,
}

/// Determina si una revisión corresponde al autor indicado.
///
/// Esta comprobación solo compara la identidad registrada.
/// La autorización de acceso se resuelve en el componente correspondiente.
pub fn is_authored_by(
    revision: &KnowledgeRevision,
    author_id: &str,
) -> bool {
    revision.author_id == author_id
}
```

El fragmento anterior ilustra únicamente la convención lingüística.

La representación definitiva de identidades y fechas dependerá del diseño correspondiente.

### 2.4. Comentarios en el código

Los comentarios deberán explicar aquello que una lectura razonable del código difícilmente permita deducir.

Tendrán especial valor cuando documenten los siguientes aspectos.

- Motivo de una restricción.
- Invariante que debe conservarse.
- Consecuencia de modificar una operación.
- Compatibilidad con información anterior.
- Decisión que podría parecer innecesaria.
- Supuesto de una operación matemática.
- Tratamiento excepcional de un caso.
- Limitación conocida.
- Referencia a un requisito o decisión relevante.

Ejemplo.

```typescript
// Una revisión aceptada modifica el contenido del cuaderno.
// La actualización de capacidades requiere evidencia independiente.
const acceptedRevision = acceptRevision(proposedRevision);
```

Se evitarán comentarios que se limiten a traducir una instrucción evidente.

```typescript
// Incrementa el contador en uno.
counter += 1;
```

Los comentarios deberán actualizarse cuando cambie el comportamiento que describen.

Un comentario desactualizado puede resultar más perjudicial que su ausencia.

### 2.5. Textos visibles para el usuario

Los textos de interfaz, mensajes de ayuda y contenidos educativos podrán presentarse en español y, posteriormente, en otros idiomas.

Los identificadores internos permanecerán en inglés.

Ejemplo.

```json
{
  "revision.accept": "Aceptar modificación",
  "revision.reject": "Rechazar modificación",
  "revision.compare": "Comparar versiones",
  "evidence.review": "Revisar evidencia"
}
```

Los textos deberán separarse de la lógica cuando resulte conveniente para permitir traducciones y cambios de redacción.

### 2.6. Excepciones justificadas

Podrán conservarse en su idioma original los siguientes elementos.

- Nombres oficiales de tecnologías.
- Identificadores definidos por servicios externos.
- Títulos bibliográficos.
- Citas textuales.
- Material académico incorporado por usuarios.
- Datos de prueba cuya lengua forme parte del escenario.
- Mensajes originales producidos por herramientas externas.
- Archivos generados automáticamente.
- Archivos de terceros.
- Nombres obligatorios establecidos por herramientas o estándares.

La política lingüística del repositorio no autoriza a modificar arbitrariamente materiales originales cuya fidelidad deba conservarse.

## 3. Convenciones de nomenclatura

### 3.1. Directorios principales

Los directorios principales utilizarán un prefijo numérico de dos dígitos y una denominación en mayúsculas separada mediante guiones bajos.

```text
00_GOVERNANCE/
01_FOUNDATIONS/
02_REQUIREMENTS/
03_ARCHITECTURE/
04_DESIGN/
05_ROADMAP/
06_SYSTEMS/
07_VERIFICATION/
08_RESEARCH/
09_OPERATIONS/
10_WORKSPACE/
11_ARCHIVE/
```

La raíz independiente `implementation/` queda fuera de la numeración. `06_SYSTEMS/` conserva fichas documentales, versiones y referencias verificables a esa raíz.

El prefijo representa una organización de responsabilidades del repositorio.

Su valor numérico no establece una obligación de completar todos los directorios anteriores antes de comenzar el siguiente.

### 3.2. Documentos principales

Los documentos de referencia utilizarán `UPPER_SNAKE_CASE`.

```text
LEARNING_MODEL.md
KNOWLEDGE_MODEL.md
SYSTEM_CONTEXT.md
DATA_OWNERSHIP.md
VERIFICATION_STRATEGY.md
```

Los archivos convencionales, como `README.md`, conservarán su denominación habitual.

### 3.3. Subdirectorios

Se recomienda utilizar `lower_snake_case` para subdirectorios internos cuando la tecnología o herramienta utilizada no establezca una convención distinta.

```text
domain_models/
user_flows/
data_contracts/
test_cases/
research_protocols/
```

Las carpetas de sistemas y bibliotecas deberán respetar las convenciones propias de cada ecosistema.

### 3.4. Identificadores de programación

La nomenclatura interna seguirá las convenciones idiomáticas del lenguaje correspondiente.

| Elemento | Convención orientativa |
|---|---|
| Tipos y estructuras de Rust | `PascalCase` |
| Funciones y variables de Rust | `snake_case` |
| Constantes de Rust | `SCREAMING_SNAKE_CASE` |
| Funciones y variables de TypeScript | `camelCase` |
| Componentes y tipos de TypeScript | `PascalCase` |
| Funciones y variables de Python | `snake_case` |
| Clases de Python | `PascalCase` |
| Tablas y columnas SQL | `snake_case` |

Estas convenciones no constituyen una selección definitiva de tecnologías.

Las herramientas de formato y análisis estático de cada lenguaje deberán desarrollarse dentro de `implementation/`.

### 3.5. Nombres descriptivos

Se preferirán denominaciones que expresen el concepto representado.

| Menor precisión | Mayor precisión |
|---|---|
| `data` | `revisionContent` |
| `item` | `knowledgeNode` |
| `result` | `assessmentResult` |
| `value` | `confidenceEstimate` |
| `manager` | `revisionRepository` |
| `process` | `mergeSelectedChanges` |

Las denominaciones genéricas podrán utilizarse cuando el contexto local haga inequívoco su significado.

Se evitará introducir terminología especializada sin una necesidad conceptual identificable.

## 4. Convenciones de escritura documental

### 4.1. Idioma y registro

La documentación deberá redactarse en español formal, claro y pedagógico.

El lector de referencia podrá ser una persona que se incorpora al proyecto sin conocer las conversaciones originales.

Una explicación deberá proporcionar el contexto necesario para comprender la decisión que desarrolla.

Los documentos podrán alcanzar un nivel técnico elevado cuando su responsabilidad lo requiera.

La precisión técnica deberá acompañarse de definiciones, ejemplos y explicaciones suficientes para evitar ambigüedades innecesarias.

### 4.2. Continuidad argumental

Una sección extensa debería organizar su razonamiento alrededor de una cuestión identificable.

Cuando resulte pertinente, se desarrollarán los siguientes elementos.

1. Contexto del problema.
2. Dificultad o necesidad.
3. Distinciones necesarias para comprenderla.
4. Alternativas.
5. Argumentos y objeciones.
6. Posición adoptada.
7. Consecuencias.
8. Preguntas pendientes.

La secuencia podrá adaptarse a la naturaleza del documento.

No deberá aplicarse mecánicamente a especificaciones breves, tablas de contratos o registros operativos.

### 4.3. Justificación de las decisiones

Una afirmación normativa deberá poder rastrearse hasta una necesidad, principio, decisión, restricción o resultado.

El nivel de explicación dependerá de la importancia de la regla.

Una persona que encuentre una restricción aparentemente arbitraria debería disponer de medios para descubrir por qué existe.

### 4.4. Preservación de preguntas

Las preguntas que hayan motivado una decisión importante deberán conservarse cuando aporten información que la conclusión por sí sola no permita recuperar.

Se prestará especial atención a las preguntas que cumplan alguna de las siguientes condiciones.

- Revelan una contradicción.
- Identifican una limitación del diseño.
- Permiten distinguir dos explicaciones.
- Delimitan una hipótesis.
- Expresan una necesidad difícil de formular.
- Podrían orientar una investigación futura.
- Conservan la motivación original de una capacidad.

### 4.5. Uso de ejemplos

Los ejemplos deberán contribuir a comprender una regla, una interacción o una dificultad concreta.

Un caso ilustrativo no deberá presentarse como evidencia empírica.

Los ejemplos podrán utilizar conocimientos de Matemáticas, Física, Ciencias de la Computación, Telecomunicaciones y otros dominios contemplados por el alcance.

Cuando la explicación dependa de conocimientos especializados, deberán introducirse los conceptos mínimos necesarios.

### 4.6. Tablas

Las tablas se utilizarán cuando faciliten comparaciones, correspondencias, clasificación de estados o consulta de información estructurada.

Una tabla extensa deberá acompañarse de una explicación cuando las relaciones entre sus elementos posean consecuencias importantes.

### 4.7. Diagramas

Se utilizará Mermaid cuando permita representar adecuadamente dependencias, estados, secuencias, relaciones o distribuciones de responsabilidades.

Los diagramas deberán tener un propósito identificable.

Los identificadores internos podrán escribirse en inglés y las etiquetas visibles deberán redactarse en español.

Los diagramas complejos deberán dividirse cuando su tamaño dificulte comprender la relación que se intenta representar.

### 4.8. Expresiones matemáticas

Se utilizará notación compatible con LaTeX en los documentos Markdown.

Toda variable relevante deberá definirse cerca de su primera aparición.

Una ecuación utilizada como modelo del producto deberá distinguirse de un ejemplo matemático incorporado con fines educativos.

Cuando una expresión represente una hipótesis, estimación o procedimiento provisional, deberá indicarse su estado.

### 4.9. Referencias externas

Las afirmaciones empíricas, científicas o técnicas que requieran respaldo externo deberán proporcionar referencias suficientes para su revisión.

Una referencia deberá identificar, cuando sea posible, autor, título, año, publicación o institución y enlace persistente.

La existencia de una publicación relacionada no implica que sus resultados sean directamente aplicables a la población o al contexto de U-MindFlow.

Las limitaciones de esa transferencia deberán examinarse cuando sean relevantes.

## 5. Estructura documental

### 5.1. Metadatos recomendados

Los documentos especializados principales podrán comenzar con una tabla de identificación.

```markdown
| Campo | Valor |
|---|---|
| Identificador | `UMF-EXAMPLE` |
| Versión documental | 0.1 |
| Estado | Propuesta |
| Responsabilidad | Descripción de su ámbito |
| Referencias | Documentos relacionados |
| Fase | Fase correspondiente |
```

Se incorporarán fechas, responsables y referencias de implementación cuando aporten información útil para mantener el documento.

Los archivos breves y auxiliares podrán utilizar una estructura más ligera.

### 5.2. Estados documentales

| Estado | Interpretación |
|---|---|
| `DRAFT` | Documento en elaboración. |
| `PROPOSED` | Documento preparado para revisión. |
| `ACCEPTED` | Documento aprobado dentro de su ámbito. |
| `IN_REVIEW` | Documento sometido a una revisión identificada. |
| `SUPERSEDED` | Documento sustituido por otro. |
| `DEPRECATED` | Documento cuya utilización está siendo retirada. |

El estado documental deberá interpretarse independientemente del estado de la capacidad descrita.

Un documento aprobado puede describir una funcionalidad pendiente de construcción.

### 5.3. Referencias a la memoria fundacional

Los documentos especializados deberán indicar qué capítulos desarrollan cuando exista una relación relevante.

Para la edición 0.4 podrán utilizarse sus identificadores internos.

```markdown
[Capítulo 16 de la memoria fundacional](../000_UMindFlow_v0.4.md#c16)
```

Cuando cambie la edición de referencia, deberán revisarse los enlaces y comprobarse la correspondencia semántica de las secciones.

La coincidencia de numeración entre dos ediciones no garantiza que ambas desarrollen el mismo contenido.

### 5.4. Responsabilidad principal

Cada documento deberá identificar qué problema resuelve dentro del sistema documental.

Cuando exista una definición principal en otro documento, se preferirá utilizar una referencia antes de incorporar una reproducción extensa que pueda evolucionar de forma independiente.

Podrá reproducirse una formulación breve cuando sea necesaria para entender el documento de manera autónoma.

## 6. Identificadores persistentes

Los objetos documentales que necesiten referencias duraderas utilizarán identificadores estables.

Se propone la siguiente distribución.

| Prefijo | Objeto | Ejemplo |
|---|---|---|
| `P` | Principio fundamental | `P-05` |
| `DEC` | Decisión general | `DEC-0001` |
| `ADR` | Decisión de arquitectura | `ADR-0001` |
| `REQ` | Requisito | `REQ-0001` |
| `SCN` | Escenario | `SCN-0001` |
| `UC` | Caso de uso | `UC-0001` |
| `INV` | Invariante | `INV-0001` |
| `CON` | Contrato | `CON-0001` |
| `HYP` | Hipótesis de investigación | `HYP-0001` |
| `EXP` | Experimento o estudio | `EXP-0001` |
| `EVD` | Evidencia registrada | `EVD-0001` |
| `TST` | Caso de verificación | `TST-0001` |
| `RSK` | Riesgo | `RSK-0001` |
| `ISS` | Problema identificado | `ISS-0001` |
| `QST` | Pregunta abierta | `QST-0001` |

Los identificadores anteriores son una convención propuesta para registros especializados futuros.

Al comprobar identificadores distinguir la fila o encabezado de definición de las menciones en índices y matrices. Las familias funcionales y de calidad usan filas con prioridad. Las preguntas iniciales compartidas con el estado del proyecto se mantienen en el registro especializado. Los criterios REL corresponden a la entrega y B00 a pruebas del laboratorio.

Se conservarán los identificadores ya existentes en la memoria fundacional, incluidos P-01 a P-16, las fases A00 a A17, las fases B00 a B12 y las series de hipótesis, escenarios y pruebas allí utilizadas.

Cuando un identificador fundacional sea desarrollado mediante un registro especializado, deberá existir una correspondencia explícita.

No se renumerarán registros existentes únicamente para mantener una secuencia visualmente continua.

Los identificadores retirados no deberán reutilizarse para conceptos diferentes.

## 7. Versionado documental

### 7.1. Documentos vivos

Los documentos especializados utilizarán preferentemente nombres estables.

```text
CHARTER.md
SCOPE.md
LEARNING_MODEL.md
```

Las modificaciones ordinarias se conservarán mediante el sistema de control de versiones del repositorio.

La creación de una copia independiente por cada modificación deberá reservarse para casos que requieran conservar una edición autocontenida o una referencia histórica específica.

La memoria fundacional existente conservará su denominación actual hasta que se adopte una decisión de edición posterior.

### 7.2. Numeración de versiones documentales

Se propone utilizar una numeración de dos componentes para documentos que requieran identificar ediciones.

- El primer componente identifica una revisión sustancial de estructura o significado.
- El segundo componente identifica ampliaciones y modificaciones compatibles con la edición principal.

Una versión inicial podrá comenzar en `0.1`.

La transición a `1.0` deberá corresponder a una decisión explícita de adoptar el documento como referencia estable dentro de su ámbito.

Las correcciones editoriales podrán conservarse mediante el historial del repositorio sin incrementar necesariamente la versión documental.

### 7.3. Separación de versiones

Deberán distinguirse los siguientes elementos.

- Versión de un documento.
- Versión de una especificación.
- Versión de un contrato.
- Versión de un esquema de datos.
- Versión de una aplicación.
- Versión de un modelo de inteligencia artificial.
- Versión de un procedimiento de evaluación.
- Versión de un contenido del estudiante.

La coincidencia numérica entre ellos carece de significado salvo que se establezca una relación explícita.

## 8. Fechas, unidades y representación de datos

Se utilizará el formato ISO 8601 para fechas almacenadas en documentos y registros técnicos.

```text
2026-12-21
```

Los registros temporales destinados al intercambio entre componentes deberán especificar su zona horaria o utilizar una referencia temporal inequívoca.

La presentación al usuario podrá adaptarse a su configuración regional.

Las magnitudes físicas deberán indicar sus unidades.

Los valores medidos deberán conservar la precisión apropiada y, cuando corresponda, información sobre su incertidumbre.

Las cantidades económicas deberán indicar moneda, período y condiciones de cálculo.

## 9. Convenciones de trazabilidad

Una capacidad importante debería poder relacionarse con los siguientes elementos cuando estos existan.

1. Motivación o necesidad original.
2. Principio relacionado.
3. Requisito.
4. Decisión de arquitectura.
5. Diseño o contrato.
6. Implementación.
7. Verificación.
8. Evidencia de utilización o investigación.

La trazabilidad podrá construirse mediante referencias directas entre documentos.

No será necesario crear registros vacíos para etapas que todavía no se han desarrollado.

## 10. Convenciones para el control de versiones del repositorio

Se recomienda utilizar mensajes de cambios con una categoría en inglés y una descripción breve en español.

```text
docs: definir el alcance inicial del proyecto
feat: incorporar la comparación de revisiones
fix: conservar la procedencia al integrar cambios
test: comprobar la recuperación del historial
refactor: separar la evaluación del contenido documental
```

Las categorías podrán incluir las siguientes.

| Categoría | Uso |
|---|---|
| `docs` | Documentación. |
| `feat` | Nueva funcionalidad. |
| `fix` | Corrección de un defecto. |
| `test` | Pruebas y verificaciones. |
| `refactor` | Reorganización interna del código. |
| `perf` | Rendimiento. |
| `build` | Construcción y dependencias. |
| `ci` | Integración continua. |
| `chore` | Mantenimiento general. |
| `research` | Protocolos, estudios y análisis de investigación. |

Las ramas de trabajo utilizarán nombres descriptivos en inglés cuando se adopte una estrategia de ramificación.

```text
feature/revision-comparison
fix/history-recovery
docs/learning-model
research/structure-transfer
```

La estrategia definitiva de integración y publicación deberá especificarse cuando el desarrollo del software lo requiera.

## 11. Convenciones de calidad

Antes de considerar terminado un documento relevante, deberá comprobarse que cumple las condiciones aplicables.

- Su responsabilidad es identificable.
- Puede comprenderse sin depender de una conversación privada.
- Los conceptos nuevos están definidos.
- Las decisiones se distinguen de las propuestas.
- Las hipótesis se distinguen de los resultados.
- Las referencias son suficientemente precisas.
- Las limitaciones importantes permanecen visibles.
- Los ejemplos cumplen una función explicativa.
- Los enlaces internos son válidos.
- Los términos se utilizan de manera consistente.
- Las modificaciones relevantes conservan su justificación.
- El documento evita contradicciones con decisiones vigentes o las identifica expresamente.

La extensión de un documento deberá responder a la complejidad del problema que desarrolla.

Una reducción de longitud será conveniente cuando elimine redundancia sin destruir relaciones argumentales, antecedentes o distinciones necesarias para comprender el proyecto.

<!-- FIN DE ARCHIVO 00_GOVERNANCE/CONVENTIONS.md -->