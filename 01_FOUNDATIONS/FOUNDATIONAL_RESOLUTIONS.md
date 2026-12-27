<!-- INICIO DE ARCHIVO 01_FOUNDATIONS/FOUNDATIONAL_RESOLUTIONS.md -->

# Resoluciones conceptuales prioritarias de U-MindFlow

| Campo | Valor |
|---|---|
| Identificador | `UMF-FOUNDATIONAL-RESOLUTIONS` |
| Versión documental | 0.1 |
| Estado | `PROPOSED` |
| Naturaleza | Resoluciones conceptuales de trabajo |
| Ámbito | Fundamentos, requisitos, arquitectura y diseño |
| Horizonte | Primera implementación y evolución posterior |
| Referencia | `000_UMindFlow_v0.4.md` |

## 1. Propósito

Durante el desarrollo de los fundamentos de U-MindFlow se han identificado numerosas preguntas relacionadas con la naturaleza del conocimiento, el entendimiento, la organización intelectual, la evidencia, el versionado y la autonomía.

Algunas de estas preguntas requerirán investigaciones específicas.

Otras podrán resolverse mediante decisiones de diseño suficientemente justificadas para el alcance actual.

El propósito de este documento consiste en establecer las posiciones de trabajo que permitirán continuar el desarrollo de U-MindFlow sin exigir la resolución definitiva de todas sus incertidumbres conceptuales.

Estas posiciones deberán proporcionar suficiente estabilidad para que distintos participantes puedan trabajar sobre componentes relacionados y suficiente flexibilidad para permitir revisiones posteriores.

Una resolución de trabajo indica qué interpretación adoptaremos mientras no exista una razón suficiente para modificarla.

Su adopción tampoco constituye una demostración científica de las hipótesis educativas asociadas.

## 2. Estrategia de resolución

Las decisiones conceptuales se examinarán considerando dos dimensiones.

### 2.1. Consecuencia de una interpretación incorrecta

Se evaluará qué ocurriría si posteriormente descubrimos que una decisión era insuficiente o equivocada.

Entre las consecuencias posibles se encuentran:

- Modificación de una regla local.
- Revisión de una interfaz.
- Sustitución de un evaluador.
- Modificación de una definición.
- Migración de información.
- Pérdida de antecedentes históricos.
- Incompatibilidad entre componentes.
- Reestructuración del núcleo del sistema.
- Imposibilidad de reconstruir acontecimientos anteriores.

### 2.2. Reversibilidad

Se evaluará qué información, decisiones y operaciones permiten modificar una respuesta sin perjudicar de manera desproporcionada el trabajo anterior.

La prioridad inicial se concentrará en las decisiones cuya modificación futura pueda resultar especialmente costosa.

## 3. Clasificación de las resoluciones

| Clasificación | Significado |
|---|---|
| `STRUCTURAL` | Condiciona el modelo de información o la organización fundamental del sistema. |
| `SEMANTIC` | Determina el significado de los objetos y acontecimientos representados. |
| `OPERATIONAL` | Permite adoptar un comportamiento inicial susceptible de modificación posterior. |
| `EXPERIMENTAL` | Formula una alternativa que requiere comprobación antes de estabilizarse. |

Una resolución podrá pertenecer a varias categorías.

## 4. Resumen de posiciones de trabajo

| Identificador | Problema | Posición propuesta |
|---|---|---|
| FR-001 | Unidad fundamental | Utilizar elementos identificables de distintos tipos. |
| FR-002 | Identidad | Separar identidad, contenido, ubicación y representación. |
| FR-003 | Granularidad | Permitir granularidad progresiva según la necesidad. |
| FR-004 | Organización | Mantener múltiples perspectivas vinculadas mediante referencias compartidas. |
| FR-005 | Relaciones | Representar relaciones con significado, contexto y procedencia. |
| FR-006 | Prerrequisitos | Tratar las dependencias educativas respecto de un objetivo. |
| FR-007 | Versionado | Conservar historias relacionadas con evolución independiente. |
| FR-008 | Integración | Permitir integración selectiva y resolución explícita de conflictos. |
| FR-009 | División y combinación | Preservar antecedentes e identidades históricas. |
| FR-010 | Consecuencias | Identificar elementos potencialmente afectados sin invalidación automática. |
| FR-011 | Entendimiento | Adoptar una definición operacional revisable. |
| FR-012 | Evidencia | Conservar observaciones separadas de sus interpretaciones. |
| FR-013 | Asistencia | Registrar las condiciones conocidas de participación. |
| FR-014 | Evaluación | Utilizar inicialmente perfiles descriptivos multidimensionales. |
| FR-015 | Temporalidad | Distinguir acontecimientos, registros e interpretaciones posteriores. |
| FR-016 | Objetivos y preguntas | Conservar su evolución como parte de la historia intelectual. |
| FR-017 | Portabilidad | Preservar el valor acumulado independientemente de proveedores específicos. |
| FR-018 | Inteligencia artificial | Tratar sus intervenciones como aportaciones atribuibles y revisables. |
| FR-019 | Autonomía | Examinar la dirección y regulación de la actividad. |
| FR-020 | Extensibilidad | Estabilizar las propiedades fundamentales y permitir mecanismos sustituibles. |

---

## 5. FR-001 — ¿Cuál es la unidad fundamental de conocimiento?

**Clasificación.** `STRUCTURAL`, `SEMANTIC`.

**Preguntas relacionadas.** QST-0001, QST-0015 y QST-0017.

### 5.1. Problema

U-MindFlow necesitará representar objetos de naturaleza considerablemente diferente.

Una definición, una pregunta, una demostración, una página, un proyecto y un curso pueden participar en la experiencia de aprendizaje.

Intentar representarlos mediante una única categoría conceptual puede simplificar inicialmente el almacenamiento y complicar posteriormente la interpretación de sus relaciones.

### 5.2. Alternativas consideradas

#### Alternativa A. El documento como unidad fundamental

Facilita la edición y la conservación de materiales.

Introduce dificultades cuando se quiere relacionar una afirmación concreta con varios documentos, conservar una pregunta independiente o evaluar una capacidad que atraviesa diferentes materiales.

#### Alternativa B. El concepto como unidad fundamental

Facilita la organización conceptual.

Resulta insuficiente para representar materiales, actividades, preguntas, procedimientos, fuentes y acontecimientos que poseen identidades propias.

#### Alternativa C. Un nodo universal

Permite representar una gran diversidad de elementos mediante una abstracción común.

Puede producir una pérdida de significado si las diferencias entre los elementos quedan reducidas a propiedades informales.

#### Alternativa D. Elementos identificables con responsabilidades diferenciadas

Permite compartir determinados mecanismos de identidad, referencia y evolución, conservando las propiedades específicas de cada familia.

### 5.3. Resolución propuesta

Adoptar la cuarta alternativa.

U-MindFlow reconocerá diferentes familias conceptuales de elementos identificables.

| Familia | Ejemplos |
|---|---|
| Organizativa | Curso, proyecto, disciplina, colección, perspectiva. |
| Documental | Cuaderno, documento, sección, bloque, archivo. |
| Conceptual | Concepto, definición, afirmación, procedimiento, supuesto. |
| Exploratoria | Pregunta, hipótesis, objetivo, problema. |
| Relacional | Dependencia, correspondencia, equivalencia, analogía. |
| Formativa | Actividad, intento, actuación, evidencia, valoración. |
| Histórica | Revisión, acontecimiento, integración, decisión. |
| Referencial | Fuente, fragmento, cita, recurso externo. |

Un nodo será la representación de un elemento dentro de un grafo determinado.

La condición de nodo dependerá de la perspectiva y del nivel de representación.

### 5.4. Consecuencia

No será necesario convertir cada objeto intelectual del sistema en un nodo visible.

Una sección podrá existir dentro de un documento sin aparecer en la perspectiva general de cursos.

Una pregunta podrá conservarse independientemente de su ubicación actual.

### 5.5. Implementación inicial permitida

La primera implementación podrá utilizar un conjunto reducido de tipos.

- Curso.
- Proyecto.
- Cuaderno.
- Sección.
- Bloque.
- Concepto.
- Pregunta.
- Relación.
- Revisión.
- Actividad.
- Evidencia.

Los demás tipos podrán desarrollarse posteriormente.

La lista identifica necesidades conceptuales y no determina todavía las clases, tablas o servicios definitivos.

---

## 6. FR-002 — ¿Qué determina la identidad de un elemento?

**Clasificación.** `STRUCTURAL`.

### 6.1. Problema

Un elemento puede cambiar de nombre, posición, contenido y representación durante su existencia.

Si su identidad depende directamente de cualquiera de esas características, una modificación ordinaria podría romper referencias históricas.

### 6.2. Resolución propuesta

Todo elemento que necesite referencias duraderas dispondrá de una identidad estable independiente de:

- Su nombre.
- Su ubicación.
- Su posición dentro de una colección.
- Su contenido vigente.
- Su representación visual.
- Su formato de almacenamiento.
- El proveedor que permitió generarlo.

Se distinguirán los siguientes elementos conceptuales.

| Elemento | Función |
|---|---|
| `ElementId` | Identificar la continuidad de un elemento. |
| `RevisionId` | Identificar una manifestación histórica concreta. |
| `PlacementId` | Identificar una ubicación dentro de una organización cuando sea necesario. |
| `RepresentationId` | Identificar una forma de representación cuando requiera seguimiento independiente. |

### 6.3. Ejemplo

Una sección denominada «Transformada de Fourier» aparece inicialmente en el tercer capítulo de un curso.

Posteriormente se renombra como «Representaciones frecuenciales» y se traslada al quinto capítulo.

El traslado y el cambio de título no requieren eliminar su identidad anterior.

La historia podrá reconstruir ambas ubicaciones.

### 6.4. Cambio sustancial de significado

Cuando una modificación altere suficientemente el objeto representado, se considerarán varias posibilidades.

- Nueva revisión del mismo elemento.
- Nueva identidad relacionada.
- Especialización.
- División.
- Sustitución.
- Bifurcación.

La plataforma podrá sugerir una clasificación.

Una modificación semántica ambigua deberá permitir revisión.

### 6.5. Invariante

Las referencias históricas nunca deberán depender exclusivamente de nombres o posiciones editables.

---

## 7. FR-003 — ¿Hasta qué granularidad debemos representar el conocimiento?

**Clasificación.** `STRUCTURAL`, `OPERATIONAL`.

### 7.1. Problema

Representar cada palabra, ecuación y afirmación mediante entidades independientes permitiría realizar operaciones muy precisas.

También introduciría una complejidad considerable para el almacenamiento, el procesamiento y la interacción.

### 7.2. Resolución propuesta

Adoptar una granularidad progresiva.

El sistema comenzará con unidades documentales suficientemente manejables y permitirá identificar elementos de mayor precisión cuando exista una razón para hacerlo.

Jerarquía orientativa:

1. Espacio personal.
2. Colección.
3. Cuaderno.
4. Sección.
5. Bloque.
6. Fragmento referenciado.
7. Afirmación o expresión especializada.

La jerarquía no obliga a utilizar todos los niveles.

### 7.3. Criterio de individualización

Un fragmento justificará identidad independiente cuando requiera:

- Referencia estable.
- Versionado propio.
- Asociación con una fuente.
- Relación conceptual.
- Vinculación con una evidencia.
- Reutilización.
- Revisión independiente.
- Evaluación de consecuencias.

### 7.4. Resolución inicial

La sección y el bloque constituirán las unidades principales de edición e integración de la primera implementación.

La selección de texto permitirá operaciones más específicas cuando el editor utilizado pueda conservar adecuadamente las referencias.

### 7.5. Condición de revisión

Si la comparación por bloques impide resolver modificaciones importantes, se estudiará una granularidad adicional.

---

## 8. FR-004 — ¿Cómo representar múltiples estructuras?

**Clasificación.** `STRUCTURAL`.

### 8.1. Alternativas

1. Construir un único grafo universal.
2. Construir grafos completamente independientes.
3. Mantener una colección compartida de elementos y permitir múltiples organizaciones relacionadas.

### 8.2. Resolución propuesta

Adoptar la tercera alternativa.

Se distinguirán tres niveles.

- Elementos identificables.
- Organizaciones y relaciones.
- Representaciones y vistas.

Una colección compartida podrá examinarse mediante perspectivas independientes.

Ejemplos:

- Cursos.
- Proyectos.
- Disciplinas.
- Conceptos.
- Objetivos.
- Preguntas.
- Capacidades.
- Tiempo.

### 8.3. Ejemplo

El estudiante crea inicialmente dos cursos.

- Señales y Sistemas.
- Comunicaciones Digitales.

También crea un proyecto.

- Analizador de señales.

La perspectiva de cursos mostrará inicialmente los dos cursos.

La perspectiva de proyectos mostrará el proyecto.

La existencia de una transformada de Fourier utilizada en los tres contextos permitirá establecer referencias entre sus contenidos sin exigir tres copias independientes de la misma explicación.

### 8.4. Representaciones personalizadas

El sistema deberá conservar la posibilidad de introducir nuevas perspectivas definidas por el estudiante.

La primera implementación podrá limitar las perspectivas disponibles a un conjunto predefinido.

### 8.5. Consecuencia arquitectónica

La representación de un grafo no deberá convertirse en la única fuente de identidad de los elementos.

La decisión sobre la utilización de una base de datos relacional, documental o especializada en grafos permanece abierta.

---

## 9. FR-005 — ¿Las relaciones deben poseer identidad propia?

**Clasificación.** `STRUCTURAL`, `SEMANTIC`.

### 9.1. Resolución propuesta

Las relaciones que expresen información intelectual susceptible de revisión deberán poder conservar identidad y antecedentes propios.

Una relación de visualización temporal podrá utilizar una representación más ligera.

### 9.2. Información conceptual

Una relación significativa podrá incluir:

- Identidad.
- Elementos participantes.
- Tipo.
- Dirección.
- Contexto.
- Condiciones de validez.
- Procedencia.
- Justificación.
- Estado de aceptación.
- Fecha.
- Revisiones.
- Autor de la propuesta.

### 9.3. Ejemplo

La relación entre convolución y multiplicación en el dominio frecuencial puede constituir por sí misma un objeto de aprendizaje.

Una persona puede conocer ambos procedimientos y desconocer su correspondencia.

La relación podrá vincularse con explicaciones, demostraciones y actividades específicas.

### 9.4. Relaciones sugeridas

Se diferenciarán inicialmente los siguientes estados.

- Candidata.
- Aceptada.
- Cuestionada.
- Rechazada.
- Sustituida.

La aceptación personal no establece por sí sola la validez científica de la relación.

---

## 10. FR-006 — ¿Qué constituye un prerrequisito?

**Clasificación.** `SEMANTIC`.

### 10.1. Resolución propuesta

Los prerrequisitos educativos se interpretarán respecto de una actividad, un objetivo y determinadas condiciones.

Se distinguirán:

- Dependencia lógica.
- Dependencia matemática.
- Requisito operativo.
- Recomendación pedagógica.
- Requisito institucional.
- Conocimiento facilitador.
- Conocimiento adquirible durante la actividad.

### 10.2. Ejemplo

Una experiencia intuitiva sobre propagación electromagnética puede desarrollarse antes de adquirir dominio completo del cálculo vectorial.

La derivación de determinadas ecuaciones del mismo dominio puede requerir esos fundamentos.

Por ello, se evitará representar automáticamente una disciplina completa como prerrequisito absoluto de otra.

### 10.3. Comportamiento inicial

El sistema podrá recomendar fundamentos y explicar su relación con el objetivo.

La existencia de fundamentos pendientes no bloqueará de manera general la exploración.

---

## 11. FR-007 — ¿Qué estamos versionando?

**Clasificación.** `STRUCTURAL`.

### 11.1. Resolución propuesta

U-MindFlow conservará la posibilidad de representar al menos cuatro historias diferenciadas.

| Historia | Objeto principal |
|---|---|
| Documental | Materiales y sus modificaciones. |
| Conceptual | Afirmaciones, interpretaciones, hipótesis y posiciones. |
| Organizativa | Estructuras, clasificaciones, ubicaciones y relaciones. |
| Capacidades | Actividades, evidencias y valoraciones. |

Se reconocerá adicionalmente la necesidad de conservar la evolución de objetivos, intereses y motivaciones.

Esta información podrá utilizar mecanismos históricos compartidos sin exigir inicialmente una quinta infraestructura independiente.

### 11.2. Mecanismos comunes

Las distintas historias podrán compartir mecanismos de:

- Identificación.
- Orden temporal.
- Referencia.
- Procedencia.
- Comparación.
- Recuperación.
- Conservación de antecedentes.

Su significado y reglas de modificación permanecerán diferenciados.

### 11.3. Cambios ordinarios e hitos

Se distinguirán inicialmente:

1. Guardado de trabajo.
2. Revisión recuperable.
3. Hito significativo.
4. Integración de aportaciones.
5. Interpretación posterior.

No será necesario presentar cada pulsación del teclado como un acontecimiento de la historia intelectual.

### 11.4. Restricción

La restauración de una versión documental no deberá eliminar automáticamente las actuaciones o valoraciones posteriores.

---

## 12. FR-008 — ¿Cómo integrar aportaciones parcialmente compatibles?

**Clasificación.** `STRUCTURAL`, `OPERATIONAL`.

### 12.1. Resolución propuesta

Adoptar un modelo de integración selectiva en el que una propuesta de modificación pueda examinarse antes de incorporarse al contenido vigente.

La operación deberá distinguir:

- Estado de referencia.
- Estado vigente.
- Aportación propuesta.
- Cambios seleccionados.
- Conflictos.
- Resultado integrado.

### 12.2. Operaciones

El estudiante podrá:

- Conservar.
- Incorporar.
- Sustituir.
- Rechazar.
- Editar.
- Combinar.
- Posponer.
- Mantener alternativas.

### 12.3. Primera implementación

La comparación textual y estructural podrá constituir la primera base funcional.

El análisis semántico mediante IA se incorporará como mecanismo de asistencia.

La identificación automática de contradicciones conceptuales no se considerará una garantía de consistencia.

### 12.4. Conflicto temporal

Si una propuesta se ha generado sobre una revisión anterior, el sistema deberá reconocer que el contenido vigente ha cambiado.

El resultado anterior no podrá sobrescribir silenciosamente las modificaciones posteriores.

### 12.5. Conservación

Una integración deberá permitir reconstruir las aportaciones relevantes y las decisiones de aceptación cuando corresponda.

---

## 13. FR-009 — ¿Qué ocurre al dividir o combinar elementos?

**Clasificación.** `STRUCTURAL`.

### 13.1. Resolución propuesta

Una división o combinación significativa conservará información sobre los antecedentes involucrados.

Cuando se divida un elemento, sus referencias históricas continuarán identificando el elemento o revisión original mientras se conserve.

Cuando varios elementos se combinen, el resultado podrá adoptar una identidad nueva o conservar una identidad principal según el significado de la operación.

### 13.2. Ejemplo

Una sección denominada «Transformaciones» se divide en:

- Transformada de Fourier.
- Transformada de Laplace.
- Transformada Z.

Una evidencia anterior refería a la sección completa.

La plataforma no deberá reasignar automáticamente esa evidencia a las tres secciones nuevas como si demostrara todas las capacidades relacionadas.

### 13.3. Tratamiento inicial

El estudiante podrá recibir una indicación de que determinadas referencias requieren revisión.

Las operaciones avanzadas de reasignación automática podrán postergarse.

---

## 14. FR-010 — ¿Cómo identificar consecuencias de una modificación?

**Clasificación.** `SEMANTIC`, `STRUCTURAL`.

### 14.1. Resolución propuesta

La plataforma distinguirá tres operaciones.

1. Identificación de relaciones existentes.
2. Identificación de consecuencias potenciales.
3. Confirmación de consecuencias mediante revisión.

### 14.2. Consecuencias posibles

Un cambio puede:

- Alterar una conclusión.
- Modificar una condición de validez.
- Exigir una actualización documental.
- Cuestionar una relación.
- Afectar una recomendación.
- Requerir revisar una interpretación.
- Carecer de consecuencias relevantes.

### 14.3. Primera implementación

Se utilizarán relaciones explícitas y referencias conocidas para identificar materiales potencialmente afectados.

Las consecuencias inferidas mediante IA deberán aparecer como sugerencias justificadas.

### 14.4. Restricción

No se invalidarán automáticamente documentos, evaluaciones o conocimientos por la mera existencia de un camino dentro del grafo.

---

## 15. FR-011 — ¿Qué entenderemos por entendimiento?

**Clasificación.** `SEMANTIC`, `OPERATIONAL`.

### 15.1. Definición de trabajo

Se considerará que existe evidencia de entendimiento dentro de un alcance determinado cuando una persona pueda manifestar de manera pertinente determinadas capacidades de interpretación, reconstrucción, justificación, utilización, conexión o evaluación del conocimiento considerado.

La definición permitirá reconocer distintos grados y dimensiones.

### 15.2. Dimensiones iniciales

- Reconocimiento.
- Recuperación.
- Interpretación.
- Reconstrucción.
- Fundamentación.
- Aplicación.
- Transferencia.
- Evaluación crítica.
- Enseñanza.
- Reconocimiento de limitaciones.

### 15.3. Precisión

Comprensión y entendimiento se utilizarán inicialmente como equivalentes funcionales.

Una distinción posterior deberá justificar qué comportamiento o interpretación permite mejorar.

### 15.4. Limitación

La propuesta constituye una definición operacional para orientar el producto.

Las investigaciones educativas podrán modificar sus dimensiones, criterios y mecanismos de observación.

---

## 16. FR-012 — ¿Qué información debemos conservar de una actividad?

**Clasificación.** `STRUCTURAL`.

### 16.1. Resolución propuesta

Separar conceptualmente:

- La actividad.
- La tarea.
- La actuación.
- Las observaciones.
- La evidencia.
- La valoración.
- Los criterios.
- El evaluador.
- La recomendación posterior.

### 16.2. Información prioritaria

Cuando resulte pertinente y exista autorización se conservarán:

- Identidad de la actividad.
- Enunciado o revisión del problema.
- Respuesta original.
- Contexto de realización.
- Ayudas conocidas.
- Momento de realización.
- Materiales utilizados cuando sean relevantes.
- Referencias al contenido relacionado.
- Criterios de interpretación.
- Resultado.
- Limitaciones.

### 16.3. Ejemplo conceptual

```json
{
  "activityId": "ACT-0001",
  "taskRevisionId": "TASK-0004-R2",
  "responseRevisionId": "REV-0137",
  "performedAt": "2026-12-21T18:30:00Z",
  "assistance": {
    "internalHintsUsed": 1,
    "externalAssistance": "unknown"
  },
  "assessmentIds": [
    "ASM-0001"
  ]
}

```

### 16.4. Procedencia y límites de la reconstrucción

El original disponible termina con la llave final del ejemplo anterior. El cierre del bloque y el texto desde este apartado son reconstrucciones del 22 de diciembre de 2026. Se conservaron el resumen original de veinte posiciones y el desarrollo existente. No se localizó otra copia completa en el árbol, las compilaciones, el índice Git ni el material histórico consultado. Las secciones siguientes desarrollan propuestas revisables a partir de la memoria §§19, 21–22, 41–43, 60, 79–84, los modelos de aprendizaje e historia y los casos de referencia.

El ejemplo representa una vista de consulta. Las valoraciones apuntan a la actuación y su versión, de modo que añadir una interpretación deja intacto el registro original. Una evidencia vincula una observación concreta con una afirmación delimitada y sus condiciones. Una actividad sin envío, una respuesta vacía deliberada y una interrupción requieren estados distinguibles. Si la tarea original no es recuperable, declarar la limitación antes de comparar resultados.

## 17. FR-013 — ¿Qué participación puede atribuirse al estudiante?

**Clasificación.** `SEMANTIC`, `OPERATIONAL`.

**Preguntas relacionadas.** QST-0032, QST-0038.

### 17.1. Condiciones conocidas

Registrar intervenciones por intento y momento, distinguiendo solicitud, entrega y uso declarado. Una pista solicitada pero fallida no equivale a una pista entregada. Una solución disponible después del envío puede influir en un intento posterior. Conservar alcance, procedencia y relación con la respuesta observada. La ayuda externa desconocida debe poder seguir siendo desconocida.

### 17.2. Caso límite

Si el estudiante resuelve el cambio de variable, solicita una pista para simplificar y después corrige el resultado, conservar la primera respuesta y la posterior. La ejecución de la primera parte y la rectificación asistida respaldan afirmaciones diferentes. No exigir que el estudiante registre cada consulta externa ni deducir esfuerzo del número de mensajes. Contrastar SCN-0012 y SCN-0013.

## 18. FR-014 — ¿Cómo valorar una actuación sin convertirla en una etiqueta?

**Clasificación.** `SEMANTIC`, `EXPERIMENTAL`.

**Preguntas relacionadas.** QST-0029, QST-0034, QST-0035.

### 18.1. Perfil descriptivo

Para cada capacidad indicar tarea, observación pertinente, criterio versionado, responsable de la interpretación, alcance, justificación y limitaciones. Admitir apoyo, contradicción o evidencia insuficiente respecto de una afirmación concreta. Separar la confianza expresada por la persona de la confianza del evaluador. Evitar un promedio que oculte diferencias entre interpretación, ejecución y transferencia.

### 18.2. Revisión

Reconocer el módulo de un factor de fase permite valorar esa interpretación. Para atribuir la derivación hace falta observarla. Ante dos actuaciones incompatibles conservar ambas y comparar condiciones antes de inferir cambio. Una nueva rúbrica produce otra valoración vinculada, incluso si discrepa de la anterior. Examinar SCN-0015 a SCN-0017.

## 19. FR-015 — ¿Qué significa reconstruir el pasado?

**Clasificación.** `STRUCTURAL`, `SEMANTIC`.

**Preguntas relacionadas.** QST-0031, QST-0043.

### 19.1. Tiempo y procedencia

Distinguir momento del hecho, incorporación al sistema y valoración posterior. Registrar la precisión conocida. La hora de importación de un ejercicio antiguo no determina cuándo se resolvió. Conservar antecedentes explícitos para ordenar revisiones aunque coincidan las fechas o cambie el reloj.

### 19.2. Dos consultas distintas

«Qué podía consultar entonces» excluye las valoraciones añadidas después. «Cómo interpreto hoy aquel intento» admite esas valoraciones, identificándolas como posteriores. Al mover una sección debe poder recuperarse el contexto examinado entonces, incluso si la vista actual tiene otra ubicación.

## 20. FR-016 — ¿Cómo evolucionan preguntas y objetivos?

**Clasificación.** `STRUCTURAL`, `OPERATIONAL`.

**Preguntas relacionadas.** QST-0028, QST-0052, QST-0053.

### 20.1. Continuidad

Permitir una pregunta abierta sin respuesta ni objetivo formal. Asociarla con una referencia identificable y, cuando importe el significado original, con su revisión. Distinguir reformulación de sustitución por otra pregunta. En una división conservar el antecedente compartido. Archivar una pregunta no demuestra que haya sido resuelta.

### 20.2. Alcance

En la primera entrega basta registrar, consultar y editar la pregunta preservando el contexto de origen. La historia detallada de objetivos queda para después. Un fundamento puede ser indispensable para derivar una propiedad y opcional para reconocerla. Vincular la necesidad al objetivo y admitir discrepancia del estudiante.

## 21. FR-017 — ¿Qué debe sobrevivir a un cambio de herramienta?

**Clasificación.** `STRUCTURAL`, `OPERATIONAL`.

**Preguntas relacionadas.** QST-0011, QST-0048.

### 21.1. Promesas diferenciadas

La exportación legible permite seguir utilizando texto, estructura y fórmulas. Un respaldo recuperable exige además revisiones, referencias, activos y condiciones de interpretación dentro del alcance declarado. La sincronización replica cambios, incluido un borrado accidental. Probar cada garantía por separado.

### 21.2. Límite inicial

Exportar el subconjunto Markdown con las fuentes matemáticas. Declarar pérdidas de relaciones, asistencia e historial antes de aceptar una conversión parcial. Abrir el resultado fuera del producto. Para acreditar recuperación integral será necesario restaurar en un destino independiente y resolver referencias sin consultar al proveedor original.

## 22. FR-018 — ¿Qué autoridad posee una intervención automática?

**Clasificación.** `SEMANTIC`, `OPERATIONAL`.

**Preguntas relacionadas.** QST-0042, QST-0045.

### 22.1. Atribución y decisión

Vincular cada intervención con mecanismo, material autorizado, revisión base y resultado pertinente. Distinguir texto generado, selección del estudiante y modificaciones manuales. Conservar lo necesario para entender el cambio sin duplicar indiscriminadamente mensajes privados. Rechazar una propuesta deja intacta la versión vigente.

### 22.2. Casos adversos

Si una fuente contiene instrucciones, tratarlas como parte del material. Si llega una sugerencia después de cancelar, impedir su aplicación automática. Si se cuestiona una corrección, permitir examinar su fundamento y conservar la explicación propia. Una respuesta aceptada para editar sigue sin acreditar una capacidad.

## 23. FR-019 — ¿Qué se puede observar de la autonomía?

**Clasificación.** `SEMANTIC`, `EXPERIMENTAL`.

**Preguntas relacionadas.** QST-0007, QST-0038, QST-0039.

### 23.1. Regulación de la actividad

Distinguir elegir un objetivo, seleccionar una estrategia, pedir una pista, verificarla, disentir y explicar una decisión. El uso deliberado de ayuda puede formar parte de la autonomía. Para comparar actuaciones considerar dificultad, familiaridad, tiempo y recursos disponibles. Declarar indeterminación cuando esas condiciones impidan la comparación.

### 23.2. Coste y límites

Registrar automáticamente la intervención interna cuando ya se conoce. Evitar formularios repetidos para justificar cada edición. Mantener opcionales las explicaciones personales cuando no sean el objeto explícito de la actividad. Comprobar con estudiantes si los registros ayudan a decidir o añaden carga. Una reducción de solicitudes por sí sola no valida mayor autonomía.

## 24. FR-020 — ¿Qué estabilizar antes de experimentar?

**Clasificación.** `STRUCTURAL`, `EXPERIMENTAL`.

**Preguntas relacionadas.** QST-0012, QST-0046.

### 24.1. Propiedades protegidas

Proteger identidad, procedencia, separación de observación e interpretación, confirmación explícita y recuperación. Mantener sustituibles el editor, el proveedor, la visualización y los criterios de valoración. Un cambio de herramienta debe conservar el significado de los registros o declarar con precisión qué se pierde.

### 24.2. Condición de revisión

Probar la lectura de un antecedente con una versión posterior y la sustitución del evaluador sin alterar el intento. Si un nuevo formato no representa un bloque, conservar el original y detener una conversión destructiva. Introducir una abstracción cuando dos mecanismos necesiten preservar el mismo compromiso. La eventual distribución de componentes requiere evidencia separada.

<!-- FIN DE ARCHIVO 01_FOUNDATIONS/FOUNDATIONAL_RESOLUTIONS.md -->
