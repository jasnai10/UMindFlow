# 01_FOUNDATIONS — Compilación auxiliar

Vista generada. Consultar y editar los originales enlazados. Los enlaces se resuelven desde esta compilación.

---

Original [01_FOUNDATIONS/README.md](../../01_FOUNDATIONS/README.md)

<!-- INICIO DE ARCHIVO 01_FOUNDATIONS/README.md -->

# Fundamentos de U-MindFlow

El desarrollo de U-MindFlow comienza con una dificultad que precede a cualquier elección tecnológica.

Pretendemos construir una plataforma que permita a una persona conocer, organizar, cuestionar y aprovechar su formación intelectual.

Para conseguirlo necesitamos determinar qué aspectos de esa formación pueden representarse, qué transformaciones esperamos favorecer y qué observaciones permiten reconocerlas.

También debemos establecer los límites de aquello que podremos conocer mediante el sistema.

Este directorio reúne los fundamentos conceptuales sobre los que se desarrollarán los requisitos, la arquitectura, el diseño y las investigaciones del proyecto.

## 1. Finalidad

Los fundamentos tienen siete responsabilidades principales.

1. Establecer un vocabulario compartido.
2. Identificar los objetos y relaciones relevantes para representar conocimiento.
3. Desarrollar una interpretación de trabajo sobre aprendizaje y entendimiento.
4. Delimitar las inferencias que pueden realizarse a partir de actividades observadas.
5. Examinar la intervención de la plataforma en la actividad intelectual del estudiante.
6. Establecer qué significa conservar la evolución de una formación intelectual.
7. Identificar los problemas conceptuales que todavía requieren investigación.

Estas responsabilidades deberán desarrollarse con suficiente precisión para orientar decisiones posteriores.

Una definición resulta especialmente importante cuando adoptar una interpretación alternativa modificaría el comportamiento del producto.

## 2. Relación con la memoria fundacional

La memoria fundacional se encuentra en [000_UMindFlow_v0.4.md](../../000_UMindFlow_v0.4.md).

Su contenido conserva las motivaciones originales, la perspectiva del estudiante y el desarrollo del razonamiento que dio lugar al proyecto.

Los presentes documentos profundizan en las distinciones conceptuales necesarias para continuar el desarrollo.

Los compromisos institucionales del proyecto se encuentran en [CHARTER.md](../../00_GOVERNANCE/CHARTER.md).

El procedimiento para modificar decisiones se encuentra en [GOVERNANCE.md](../../00_GOVERNANCE/GOVERNANCE.md).

## 3. Organización

### 3.1. Documentos comunes

| Documento | Responsabilidad |
|---|---|
| [FOUNDATIONS.md](../../01_FOUNDATIONS/FOUNDATIONS.md) | Planteamiento fundamental y distinciones compartidas. |
| [TERMINOLOGY.md](../../01_FOUNDATIONS/TERMINOLOGY.md) | Definiciones y convenciones conceptuales. |
| [PRINCIPLES.md](../../01_FOUNDATIONS/PRINCIPLES.md) | Justificación, consecuencias y tensiones de los principios fundamentales. |
| [FOUNDATIONAL_RESOLUTIONS.md](../../01_FOUNDATIONS/FOUNDATIONAL_RESOLUTIONS.md) | Veinte resoluciones de trabajo, procedencia y límites. |

### 3.2. Conocimiento

| Documento | Responsabilidad |
|---|---|
| [KNOWLEDGE_MODEL.md](../../01_FOUNDATIONS/knowledge/KNOWLEDGE_MODEL.md) | Objetos intelectuales, identidad, significado y relaciones. |
| [KNOWLEDGE_ORGANIZATION.md](../../01_FOUNDATIONS/knowledge/KNOWLEDGE_ORGANIZATION.md) | Estructuras, clasificaciones, perspectivas y pensamiento estructurado. |
| [INTELLECTUAL_HISTORY.md](../../01_FOUNDATIONS/knowledge/INTELLECTUAL_HISTORY.md) | Evolución, antecedentes, revisiones e integración de cambios. |

### 3.3. Aprendizaje

| Documento | Responsabilidad |
|---|---|
| [LEARNING_MODEL.md](../../01_FOUNDATIONS/learning/LEARNING_MODEL.md) | Aprendizaje, comprensión y desarrollo de capacidades. |
| [EVIDENCE_AND_INFERENCE.md](../../01_FOUNDATIONS/learning/EVIDENCE_AND_INFERENCE.md) | Observación, evidencia, interpretación e incertidumbre. |
| [ASSISTANCE_AND_AUTONOMY.md](../../01_FOUNDATIONS/learning/ASSISTANCE_AND_AUTONOMY.md) | Asistencia, esfuerzo, intervención y autonomía. |
| [INQUIRY_AND_POSSIBILITIES.md](../../01_FOUNDATIONS/learning/INQUIRY_AND_POSSIBILITIES.md) | Preguntas, exploración, generación y proyección. |

### 3.4. Integración

| Documento | Responsabilidad |
|---|---|
| [REFERENCE_CASES.md](../../01_FOUNDATIONS/synthesis/REFERENCE_CASES.md) | Casos sintéticos para examinar la coherencia conjunta de los modelos. |
| [OPEN_QUESTIONS.md](../../01_FOUNDATIONS/OPEN_QUESTIONS.md) | Incertidumbres fundamentales y condiciones para continuar investigándolas. |

## 4. Orden de lectura recomendado

### 4.1. Primera lectura

Se recomienda comenzar por los siguientes documentos.

1. `FOUNDATIONS.md`.
2. `TERMINOLOGY.md`.
3. `PRINCIPLES.md`.
4. `knowledge/KNOWLEDGE_MODEL.md`.
5. `learning/LEARNING_MODEL.md`.
6. `knowledge/KNOWLEDGE_ORGANIZATION.md`.
7. `learning/EVIDENCE_AND_INFERENCE.md`.
8. `learning/ASSISTANCE_AND_AUTONOMY.md`.
9. `knowledge/INTELLECTUAL_HISTORY.md`.
10. `learning/INQUIRY_AND_POSSIBILITIES.md`.
11. `synthesis/REFERENCE_CASES.md`.
12. `OPEN_QUESTIONS.md`.
13. `FOUNDATIONAL_RESOLUTIONS.md`.

Los documentos podrán consultarse posteriormente de manera independiente.

### 4.2. Antes de diseñar el modelo de información

Consultar especialmente los siguientes ámbitos.

- Identidad conceptual.
- Representaciones.
- Relaciones.
- Organización.
- Historia intelectual.
- Procedencia.
- Evidencias y condiciones de observación.

La arquitectura deberá preservar las distinciones significativas desarrolladas en estos documentos.

### 4.3. Antes de diseñar una evaluación

Consultar los siguientes documentos.

- `learning/LEARNING_MODEL.md`.
- `learning/EVIDENCE_AND_INFERENCE.md`.
- `learning/ASSISTANCE_AND_AUTONOMY.md`.

Deberá determinarse qué capacidad se pretende examinar y qué conclusión resultaría injustificada incluso después de una respuesta correcta.

### 4.4. Antes de diseñar una intervención de inteligencia artificial

Consultar los principios relacionados con autoridad, asistencia, procedencia, incertidumbre y autonomía.

Examinar también las consecuencias sobre el proceso de estructuración y la interpretación futura de la actividad.

## 5. Alcance de los fundamentos

Los documentos de este directorio podrán definir entidades conceptuales, propiedades, relaciones, condiciones y ejemplos.

Las decisiones sobre tablas, clases, servicios, motores de almacenamiento, interfaces de programación y formatos persistentes pertenecen a los ámbitos posteriores de arquitectura y diseño.

Una entidad conceptual puede requerir varias representaciones técnicas.

También puede existir una representación técnica que conserve información sobre varios conceptos relacionados.

La correspondencia entre ambos niveles deberá justificarse explícitamente cuando se diseñe el sistema.

## 6. Estado epistemológico

Los documentos distinguen las siguientes categorías.

| Categoría | Significado |
|---|---|
| Compromiso | Propiedad que el proyecto desea preservar por decisión de diseño o por su finalidad. |
| Definición de trabajo | Significado adoptado para razonar de manera consistente dentro del proyecto. |
| Distinción conceptual | Separación entre fenómenos cuya confusión tendría consecuencias relevantes. |
| Hipótesis | Afirmación cuya validez o utilidad requiere contraste. |
| Observación | Información obtenida directamente en condiciones identificadas. |
| Resultado | Conclusión respaldada por un procedimiento documentado. |
| Pregunta abierta | Problema que permanece sin resolución suficiente. |

La utilización repetida de una hipótesis en varios documentos no modifica su estado epistemológico.

## 7. Criterio de madurez

Un fundamento estará suficientemente desarrollado para orientar una implementación concreta cuando permita determinar lo siguiente.

- Qué fenómeno se intenta representar.
- Qué distinciones deben conservarse.
- Qué operaciones son conceptualmente admisibles.
- Qué interpretaciones deben evitarse.
- Qué consecuencias tendría una representación incorrecta.
- Qué casos permitirían descubrir contradicciones.
- Qué incertidumbres podrían permanecer abiertas durante la implementación.

Este criterio se aplicará al problema específico que el proyecto necesite resolver.

La construcción de una teoría completa del conocimiento humano queda fuera de las condiciones necesarias para comenzar el desarrollo de U-MindFlow.

## 8. Relación con las fases del proyecto

| Fase | Contribución de los fundamentos |
|---|---|
| A00 | Mandato y principios compartidos. |
| A01 | Delimitación conceptual de las necesidades del estudiante. |
| A02 | Aprendizaje, autonomía e inferencias admisibles. |
| A03 | Identidad conceptual y organización. |
| A04 | Criterios para preservar la actividad intelectual durante la interacción. |
| A05 | Significado de los objetos, relaciones e historias que deben conservarse. |
| A08 | Continuidad histórica y recuperación. |
| A09 | Límites de intervención y procedencia de la asistencia. |
| A10 | Evidencia, evaluación e incertidumbre. |

La existencia de estos documentos inicia el tratamiento de las fases correspondientes. Su cierre deberá evaluarse mediante los criterios establecidos para cada una.

<!-- FIN DE ARCHIVO 01_FOUNDATIONS/README.md -->

---

Original [01_FOUNDATIONS/FOUNDATIONAL_RESOLUTIONS.md](../../01_FOUNDATIONS/FOUNDATIONAL_RESOLUTIONS.md)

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

---

Original [01_FOUNDATIONS/FOUNDATIONS.md](../../01_FOUNDATIONS/FOUNDATIONS.md)

<!-- INICIO DE ARCHIVO 01_FOUNDATIONS/FOUNDATIONS.md -->

# Fundamentos generales de U-MindFlow

| Campo | Valor |
|---|---|
| Identificador | `UMF-FOUNDATIONS` |
| Versión documental | 0.1 |
| Estado | `PROPOSED` |
| Responsabilidad | Marco conceptual general |
| Referencia | Memoria fundacional, capítulos 1 a 28 y 76 a 79 |

## 1. El problema de representar una formación intelectual

Consideremos a dos estudiantes que han finalizado un curso universitario de Matemáticas.

Ambos han obtenido la misma calificación.

Ambos conservan los materiales del curso.

Ambos pueden presentar un cuaderno completo con definiciones, teoremas, demostraciones y ejercicios resueltos.

Cuando se les presenta un problema nuevo, aparecen diferencias importantes.

El primero identifica rápidamente la propiedad matemática pertinente, pero tiene dificultades para justificar las condiciones bajo las cuales puede utilizarla.

El segundo reconstruye la demostración de la propiedad, aunque tarda en reconocer que resulta aplicable al problema.

Si examinamos únicamente sus documentos o calificaciones, una parte de esas diferencias permanece invisible.

Podemos obtener información adicional mediante nuevas actividades.

Sin embargo, cada actividad iluminará determinados aspectos de su formación y dejará otros sin observar.

Esta dificultad constituye uno de los problemas centrales de U-MindFlow.

Queremos proporcionar al estudiante una representación útil de su formación, aun cuando dicha formación sea considerablemente más compleja que cualquier representación que podamos construir.

## 2. La diferencia entre una persona y su representación

Una persona posee experiencias, recuerdos, intuiciones, asociaciones, preferencias, capacidades y dificultades que no necesariamente expresa mediante documentos.

También puede realizar actividades que todavía no ha tenido ocasión de demostrar.

Por otra parte, puede conservar documentos cuyo contenido ya no comprende o que nunca llegó a comprender por completo.

Una plataforma deberá trabajar con información parcial.

Podrá registrar materiales, actividades, relaciones, explicaciones y resultados.

A partir de ellos podrá construir interpretaciones.

El primer compromiso conceptual consiste en conservar la diferencia entre aquello que ocurre en la persona y aquello que el sistema consigue representar.

Esta separación permitirá reconocer siete situaciones distintas.

1. El estudiante conoce algo que todavía no ha registrado.
2. El estudiante registra algo que todavía no comprende.
3. El estudiante comprende parcialmente una explicación que parece completa.
4. El estudiante demuestra una capacidad sin conservar un documento asociado.
5. El sistema carece de información sobre una capacidad que el estudiante posee.
6. El sistema interpreta incorrectamente una actividad observada.
7. Una capacidad anteriormente demostrada puede requerir una nueva comprobación.

El proyecto deberá poder representar estas situaciones sin obligarlas a encajar en una única escala de progreso.

## 3. Los cinco planos de análisis

Para razonar sobre los problemas anteriores se propone distinguir cinco planos.

### 3.1. El dominio de conocimiento

Comprende los fenómenos, conceptos, problemas, modelos, procedimientos, teorías y relaciones que constituyen el objeto de estudio.

Por ejemplo, el análisis de señales incluye transformaciones, representaciones temporales y frecuenciales, sistemas, operaciones y propiedades matemáticas.

La totalidad de ese dominio excederá habitualmente el alcance del material disponible para una persona.

### 3.2. La representación disponible del dominio

Comprende las descripciones del dominio que podemos consultar.

- Libros.
- Artículos.
- Apuntes.
- Sílabos.
- Cursos.
- Modelos.
- Explicaciones.
- Representaciones computacionales.
- Estructuras construidas por expertos.
- Contenido generado automáticamente.

Estas representaciones pueden presentar diferencias de propósito, profundidad, precisión, convención o contexto.

Incluso pueden contener errores.

### 3.3. La representación personal

Comprende las explicaciones, preguntas, organizaciones y relaciones que una persona conserva como parte de su espacio de trabajo.

El estudiante puede incorporar una representación externa, adaptarla, cuestionarla o mantenerla como referencia.

La mera presencia de una idea dentro del espacio personal no determina la posición intelectual que la persona mantiene respecto de ella.

### 3.4. La actividad de la persona

Comprende aquello que el estudiante realiza.

Puede incluir interpretar una afirmación, resolver un problema, organizar materiales, argumentar, construir un modelo, identificar un error o comunicar una explicación.

Algunas actividades dejarán resultados observables. Otras permanecerán parcialmente accesibles.

### 3.5. La interpretación de la actividad

Comprende las afirmaciones que formulamos a partir de las observaciones disponibles.

Por ejemplo, podemos considerar que determinada resolución aporta evidencia favorable sobre la capacidad de aplicar una propiedad bajo unas condiciones específicas.

Esta interpretación puede ser revisada si aparece información adicional, cambia el criterio de evaluación o se identifica un error.

## 4. Consecuencias de confundir los planos

| Confusión | Consecuencia |
|---|---|
| Dominio y representación disponible | Considerar que un libro contiene todo lo relevante sobre una disciplina. |
| Representación externa y personal | Atribuir al estudiante todas las afirmaciones de una fuente importada. |
| Representación personal y actividad | Concluir que una persona produjo autónomamente todo lo que conserva. |
| Actividad e interpretación | Tratar un juicio del evaluador como si fuera un hecho directamente observado. |
| Interpretación y estado intelectual | Atribuir certeza absoluta a una valoración construida con información parcial. |

La separación entre los planos deberá conservarse incluso cuando una interfaz los presente conjuntamente.

## 5. Una formalización mínima

Utilizaremos una notación auxiliar para expresar algunas de las distinciones anteriores.

Sea:

- \(D\), un dominio de estudio delimitado.
- \(R_D\), una representación disponible de ese dominio.
- \(R_p(t)\), la representación personal disponible en un momento \(t\).
- \(A_p(t)\), una actividad realizada por la persona.
- \(O_p(t)\), las observaciones que conseguimos obtener de esa actividad.
- \(J_p(t)\), una interpretación formulada a partir de las observaciones.

Sea también \(K_p(t)\) una referencia abstracta al estado intelectual de la persona respecto del dominio considerado.

La utilización de \(K_p(t)\) no supone que exista una variable escalar capaz de describir todo su conocimiento ni que la plataforma pueda observar directamente ese estado.

Una actividad puede depender de numerosos factores.

\[
A_p(t) = F(K_p(t), T, C, H, \xi)
\]

Donde:

- \(T\) representa la tarea.
- \(C\) representa sus condiciones.
- \(H\) representa los apoyos disponibles o utilizados.
- \(\xi\) reúne circunstancias adicionales que pueden resultar difíciles de observar.

La observación obtenida dependerá, además, del instrumento utilizado.

\[
O_p(t) = G(A_p(t), M)
\]

Donde \(M\) representa el medio o procedimiento de observación.

Finalmente, la interpretación dependerá de criterios y supuestos.

\[
J_p(t) = I(O_p(t), C, H, L)
\]

Donde \(L\) representa el conjunto de criterios utilizado para interpretar la actividad.

Estas expresiones constituyen un recurso conceptual.

No definen un algoritmo de evaluación ni establecen que las funciones puedan identificarse de manera completa.

Permiten reconocer que determinadas diferencias en el resultado observado podrían proceder de la tarea, la asistencia, el medio de captura o el criterio de interpretación.

### 5.1. Problema de identificación

Una misma respuesta incorrecta puede corresponder a situaciones diferentes.

El estudiante podría desconocer una definición.

Podría haber cometido un error algebraico.

Podría interpretar una notación de manera distinta.

Podría haber comprendido el procedimiento y enviado accidentalmente una respuesta incompleta.

Podría existir un error de transcripción.

También podría existir una deficiencia en el propio enunciado.

Encontrar una explicación compatible con la observación resulta insuficiente para demostrar que sea la única explicación posible.

Este problema condicionará los mecanismos de diagnóstico.

### 5.2. Consecuencia para la arquitectura conceptual

Cuando una capacidad del estudiante no pueda identificarse de manera suficiente a partir de los datos disponibles, la plataforma deberá conservar la incertidumbre.

Podrá proponer actividades adicionales que permitan distinguir las hipótesis relevantes.

Esta posibilidad deberá formar parte de la experiencia ordinaria de aprendizaje.

## 6. El conocimiento como objeto de representación

U-MindFlow necesita trabajar con expresiones de conocimiento muy diversas.

Una definición posee propiedades diferentes de una demostración.

Una pregunta cumple una función diferente de una afirmación.

Un modelo físico introduce idealizaciones que condicionan sus aplicaciones.

Una simulación puede proporcionar información sobre el comportamiento de un modelo y contener simultáneamente errores de implementación.

Una analogía puede facilitar una explicación sin establecer una equivalencia formal.

La plataforma deberá reconocer estas diferencias cuando afecten la manera de interpretar, utilizar, relacionar o revisar los materiales.

El modelo especializado se desarrolla en `knowledge/KNOWLEDGE_MODEL.md`.

## 7. La estructura como objeto intelectual

Durante la formación universitaria es frecuente recibir una estructura previamente elaborada.

Un libro contiene capítulos.

Un curso posee un sílabo.

Una carrera está distribuida en asignaturas.

Un artículo presenta una secuencia de argumentos.

Estas estructuras reflejan decisiones acerca de qué elementos son importantes, cuáles deben aparecer juntos y en qué orden conviene introducirlos.

Algunas decisiones responden a dependencias lógicas.

Otras responden a consideraciones pedagógicas.

Otras dependen de convenciones históricas, limitaciones institucionales o preferencias del autor.

Una parte central de U-MindFlow consiste en permitir que el estudiante examine y construya esas organizaciones.

La capacidad de reconocer una estructura, comprender por qué fue elegida y construir una alternativa constituye un objeto de interés independiente.

Su desarrollo se encuentra en `knowledge/KNOWLEDGE_ORGANIZATION.md`.

## 8. La temporalidad del conocimiento personal

El estudiante que utiliza hoy un conocimiento puede interpretar de manera diferente aquello que había escrito varios meses atrás.

Sus objetivos también pueden haber cambiado.

Una explicación inicialmente suficiente para resolver ejercicios puede resultar insuficiente al comenzar una investigación.

Un problema que parecía inaccesible puede convertirse en una actividad razonable después de adquirir determinados fundamentos.

Una duda puede perder importancia.

Otra puede convertirse en la razón principal para iniciar un proyecto.

La plataforma deberá conservar información temporal suficiente para reconocer estas transformaciones.

La interpretación de un acontecimiento pasado deberá distinguir lo que se encontraba disponible en aquel momento de lo que sabemos actualmente sobre él.

## 9. La actividad intelectual

El producto deberá reconocer distintas formas de actividad.

- Recibir información.
- Seleccionar materiales.
- Interpretar.
- Formular preguntas.
- Establecer relaciones.
- Resolver.
- Explicar.
- Justificar.
- Comparar.
- Criticar.
- Corregir.
- Diseñar.
- Experimentar.
- Enseñar.
- Investigar.

Estas actividades pueden combinarse dentro de una misma sesión.

La distinción entre ellas resultará especialmente importante cuando se intente evaluar la contribución del estudiante y el tipo de capacidad que pudo ejercitar.

## 10. El aprendizaje como transformación

Se adopta como definición preliminar de aprendizaje una transformación de las disposiciones o capacidades de una persona que puede manifestarse posteriormente bajo condiciones pertinentes y que resulta atribuible, al menos parcialmente, a su experiencia.

Esta formulación requiere distinguir dos acontecimientos.

- La transformación que podría haber ocurrido.
- La evidencia mediante la cual intentamos reconocerla.

Una primera respuesta satisfactoria puede aportar información favorable sobre el desempeño.

Demostrar que se ha producido un aprendizaje requerirá considerar qué podía hacer anteriormente la persona, qué cambió y en qué condiciones se observa la diferencia.

En algunos casos, la información previa será insuficiente para establecerlo.

## 11. El entendimiento como problema de alcance

La afirmación «entiendo la transformada de Fourier» posee un significado incompleto.

Podría significar que la persona reconoce la transformación y recuerda su definición.

Podría significar que interpreta sus resultados.

Podría significar que puede demostrar determinadas propiedades.

También podría significar que sabe elegir entre distintas representaciones para resolver un problema concreto.

U-MindFlow deberá favorecer expresiones más precisas.

> Puedo justificar la propiedad de desplazamiento temporal utilizando la definición de la transformada, bajo las convenciones indicadas y sin consultar una derivación previa.

Esta formulación permite identificar una actividad, una propiedad y determinadas condiciones.

También permite diseñar una comprobación.

La precisión deberá mantenerse compatible con una experiencia de usuario comprensible.

## 12. Autonomía y uso de herramientas

Una parte considerable de la actividad universitaria y profesional se desarrolla mediante herramientas.

Un ingeniero puede utilizar software de simulación.

Un investigador puede consultar publicaciones.

Un matemático puede utilizar sistemas de cálculo simbólico.

Un estudiante puede solicitar una explicación.

La utilización de herramientas puede ampliar las capacidades disponibles y formar parte de una práctica competente.

La autonomía deberá examinarse considerando quién dirige la actividad, qué decisiones comprende, qué puede comprobar y cómo reconoce las limitaciones de los resultados obtenidos.

El objetivo de observar capacidades independientes deberá coexistir con el interés por desarrollar competencias asistidas.

## 13. Restricciones y posibilidades

Consideremos a una persona que desea iniciar un proyecto de comunicaciones inalámbricas.

Podemos examinar qué conocimientos necesita adquirir para desarrollarlo.

También podemos examinar qué otros proyectos se encuentran al alcance de las capacidades que ya posee.

Una misma capacidad puede reducir determinadas restricciones y abrir posibilidades distintas de aquellas que motivaron su adquisición.

Además, una nueva comprensión puede llevar a reconocer una restricción que anteriormente se desconocía.

Descubrir que un proyecto es inviable bajo determinadas condiciones puede constituir un resultado intelectualmente valioso.

U-MindFlow deberá conservar la posibilidad de reconocer estos cambios.

## 14. Categorías de afirmaciones fundamentales

El proyecto deberá distinguir afirmaciones de naturaleza diferente.

| Afirmación | Categoría |
|---|---|
| El estudiante debe conservar autoridad sobre su espacio personal. | Compromiso. |
| Una perspectiva organiza determinados elementos según un propósito. | Definición de trabajo. |
| Aceptar una edición constituye una acción diferente de justificarla. | Distinción conceptual. |
| Construir índices puede favorecer la transferencia de habilidades de estructuración. | Hipótesis. |
| Un estudiante resolvió una actividad concreta bajo condiciones registradas. | Observación, si existe el registro correspondiente. |
| Una intervención mejoró el aprendizaje de una población determinada. | Resultado que requiere un estudio adecuado. |

El desarrollo posterior deberá conservar estas diferencias.

## 15. Límites del marco

U-MindFlow no pretende resolver de manera definitiva la naturaleza filosófica del conocimiento, la totalidad de los mecanismos cognitivos del aprendizaje ni la relación completa entre memoria, conciencia y entendimiento.

El marco deberá permitir formular preguntas operativas y reconocer las situaciones en que nuestras representaciones resultan insuficientes.

Una definición de trabajo podrá revisarse si produce contradicciones, impide representar situaciones relevantes o conduce a decisiones perjudiciales.

La utilidad del marco dependerá de su capacidad para orientar el desarrollo y permitir que nuestras propias interpretaciones sean sometidas a crítica.

<!-- FIN DE ARCHIVO 01_FOUNDATIONS/FOUNDATIONS.md -->

---

Original [01_FOUNDATIONS/OPEN_QUESTIONS.md](../../01_FOUNDATIONS/OPEN_QUESTIONS.md)

<!-- INICIO DE ARCHIVO 01_FOUNDATIONS/OPEN_QUESTIONS.md -->

# Preguntas fundamentales abiertas

| Campo | Valor |
|---|---|
| Identificador | `UMF-OPEN-QUESTIONS` |
| Versión documental | 0.1 |
| Estado | `PROPOSED` |
| Responsabilidad | Conservación de incertidumbres conceptuales |

## 1. Finalidad

Una parte importante del valor de U-MindFlow procede de las preguntas que dieron lugar a su concepción.

Algunas podrán resolverse mediante análisis conceptual.

Otras requerirán investigación educativa, observación de estudiantes, desarrollo de prototipos o experimentos específicos.

También existirán preguntas que permanecerán abiertas durante una parte considerable de la vida del proyecto.

Este registro pretende evitar que desaparezcan por el simple hecho de que una implementación necesite adoptar una respuesta provisional.

## 2. Estados de las preguntas

| Estado | Significado |
|---|---|
| `OPEN` | La cuestión permanece abierta. |
| `UNDER_REVIEW` | Existe un análisis activo. |
| `PARTIALLY_RESOLVED` | Se ha resuelto parte del problema. |
| `WORKING_POSITION` | Existe una respuesta provisional suficiente para determinado alcance. |
| `DEFERRED` | Se ha postergado su tratamiento. |
| `RESOLVED` | Existe una resolución considerada suficiente dentro de un alcance explícito. |
| `REFORMULATED` | La cuestión ha sido sustituida por una formulación más precisa. |

Las preguntas podrán relacionarse entre sí y con decisiones, requisitos e investigaciones.

La resolución de una pregunta no exige eliminar su formulación original.

## 3. Preguntas procedentes de la organización inicial

Los identificadores QST-0001 a QST-0012 proceden del conjunto inicial desarrollado en `00_GOVERNANCE/PROJECT_STATE.md`.

Se conservan para facilitar su evolución posterior.

### QST-0001 — Unidad de conocimiento

**Estado:** `OPEN`

¿Qué identidad debe conservar un elemento cuando cambia su nombre, clasificación, representación o interpretación?

La respuesta condicionará la continuidad de referencias, la integración de versiones, la búsqueda y el tratamiento de equivalencias.

**Trabajo inicial disponible.**

`knowledge/KNOWLEDGE_MODEL.md` distingue entre representación, significado, contexto e identidad.

**Criterio de avance.**

Resolver casos concretos de cambio de notación, división, combinación y modificación conceptual sin eliminar antecedentes importantes.

### QST-0002 — Unidad de evidencia

**Estado:** `OPEN`

¿Qué actividad mínima permite formular una afirmación suficientemente precisa sobre una capacidad?

Una respuesta demasiado granular puede producir una enorme cantidad de observaciones difíciles de interpretar.

Una respuesta demasiado general puede ocultar diferencias entre capacidades.

**Criterio de avance.**

Describir una colección de actividades y justificar qué afirmaciones permite sostener cada una.

### QST-0003 — Granularidad de las versiones

**Estado:** `OPEN`

¿Qué modificaciones deben conservarse como operaciones internas y cuáles merecen presentarse como acontecimientos significativos?

**Criterio de avance.**

Comparar la recuperación de una decisión mediante un historial exhaustivo, una colección de hitos y una versión final comentada.

### QST-0004 — Autoridad sobre las estructuras

**Estado:** `OPEN`

¿En qué circunstancias resulta conveniente proporcionar una organización completa, ofrecer alternativas parciales o permitir una construcción independiente?

**Criterio de avance.**

Identificar situaciones y objetivos para los que cada modalidad constituye una intervención defendible.

La comparación de sus resultados se relaciona con H01.

### QST-0005 — Independencia de las representaciones

**Estado:** `OPEN`

¿Cómo permitir que una misma idea aparezca en distintas perspectivas sin duplicar contenido ni imponer una identidad conceptual incorrecta?

**Criterio de avance.**

Examinar SCN-0007, SCN-0008, SCN-0009 y SCN-0010.

### QST-0006 — Diagnóstico de dificultades

**Estado:** `OPEN`

¿Qué observaciones permitirían distinguir un error conceptual persistente de un error operativo circunstancial?

**Criterio de avance.**

Construir conjuntos de hipótesis rivales y actividades que proporcionen información diferente respecto de cada hipótesis.

### QST-0007 — Asistencia y autonomía

**Estado:** `OPEN`

¿Cómo reconocer una mayor autonomía cuando también aumenta la dificultad de las actividades?

**Criterio de avance.**

Examinar situaciones en las que una persona utiliza más asistencia y conserva mayor responsabilidad sobre decisiones relevantes.

### QST-0008 — Valor diferencial

**Estado:** `OPEN`

¿Qué experiencia justificaría que un estudiante incorpore U-MindFlow a un conjunto de herramientas que ya utiliza?

**Criterio de avance.**

Observar situaciones reales de estudio y comparar resultados con las alternativas empleadas actualmente.

Esta pregunta deberá relacionarse con `02_REQUIREMENTS/` y `08_RESEARCH/`.

### QST-0009 — Continuidad histórica

**Estado:** `OPEN`

¿Qué información debe conservarse desde la primera implementación para evitar pérdidas difíciles de reparar?

**Criterio de avance.**

Examinar reconstrucciones de estados anteriores y determinar qué acontecimientos resultan indispensables para interpretar los cambios.

### QST-0010 — Coste de administración

**Estado:** `OPEN`

¿Qué actividades de organización contribuyen al aprendizaje y cuáles representan una carga instrumental?

**Criterio de avance.**

Distinguir los objetivos de la actividad y estudiar los efectos de automatizar distintas operaciones.

### QST-0011 — Portabilidad

**Estado:** `OPEN`

¿Qué debe contener una exportación para que la persona pueda recuperar sus materiales, relaciones, estructuras y antecedentes fuera de U-MindFlow?

**Criterio de avance.**

Definir qué significado puede conservarse en formatos independientes y qué pérdidas deberán comunicarse.

### QST-0012 — Evolución arquitectónica

**Estado:** `OPEN`

¿Qué decisiones tempranas permitirían incorporar otros clientes y servicios sin comprometer la simplicidad inicial?

**Criterio de avance.**

Distinguir necesidades conceptuales de decisiones de despliegue y examinar escenarios de crecimiento.

El desarrollo especializado corresponde a `03_ARCHITECTURE/`.

## 4. Preguntas sobre conocimiento e identidad

### QST-0013 — Existencia de una estructura independiente

**Estado:** `OPEN`

¿En qué medida la estructura de una disciplina depende de relaciones que podemos considerar independientes del estudiante y en qué medida depende de sus objetivos?

Una demostración puede requerir determinadas premisas.

Una explicación introductoria puede seleccionar un orden diferente al de la demostración formal.

Una organización histórica puede seguir otra secuencia.

El proyecto deberá determinar qué relaciones pertenecen al contenido, cuáles corresponden a una estrategia pedagógica y cuáles dependen de una preferencia personal.

### QST-0014 — Equivalencia conceptual

**Estado:** `OPEN`

¿Cuándo dos explicaciones diferentes expresan el mismo conocimiento?

Será necesario examinar el papel de los supuestos, las convenciones, la precisión y la finalidad de cada representación.

### QST-0015 — Las relaciones como objetos de aprendizaje

**Estado:** `OPEN`

¿En qué circunstancias conocer una relación requiere una representación y una evaluación independientes de los conceptos relacionados?

El problema resulta especialmente importante para la integración interdisciplinaria.

### QST-0016 — Interpretaciones incompatibles

**Estado:** `OPEN`

¿Cómo conservar dos interpretaciones incompatibles sin que la plataforma produzca recomendaciones basadas en ambas como si estuvieran aceptadas simultáneamente?

### QST-0017 — Conocimiento procedimental

**Estado:** `OPEN`

¿Cómo representar una capacidad que la persona puede ejecutar adecuadamente y tiene dificultades para expresar mediante lenguaje formal?

### QST-0018 — Formación de conceptos personales

**Estado:** `OPEN`

¿Qué ocurre cuando el estudiante utiliza una definición provisional que posteriormente cambia de significado?

¿En qué momento deberíamos conservar una revisión y en qué momento reconocer un concepto diferente?

### QST-0019 — Calidad de una relación automática

**Estado:** `OPEN`

¿Qué información necesita proporcionar una sugerencia de relación para distinguir una conexión útil de una semejanza superficial?

La pregunta se relaciona con H04.

## 5. Preguntas sobre aprendizaje y entendimiento

### QST-0020 — Comprender sin poder explicar

**Estado:** `OPEN`

¿En qué circunstancias una persona puede comprender suficientemente un fenómeno y experimentar dificultades para comunicarlo?

La respuesta condicionará el tratamiento de actividades orales, escritas y prácticas.

### QST-0021 — Explicar sin comprender

**Estado:** `OPEN`

¿Qué actividades permitirían distinguir una explicación reproducida correctamente de una interpretación que la persona puede reconstruir y utilizar?

### QST-0022 — Alcance de una comprensión

**Estado:** `OPEN`

¿Qué significa comprender suficientemente algo para un propósito determinado?

La respuesta puede depender de la actividad que se desea realizar y de las consecuencias de un error.

### QST-0023 — Desarrollo desigual de capacidades

**Estado:** `OPEN`

¿Cómo expresar que una persona ha desarrollado mayor capacidad de aplicación mientras continúa teniendo dificultades de fundamentación?

### QST-0024 — Aprendizaje de una capacidad general

**Estado:** `OPEN`

¿Qué observaciones justificarían afirmar que una persona ha desarrollado la capacidad de estructurar dominios desconocidos?

¿Qué parte de ese desempeño depende de conocimientos previos específicos?

### QST-0025 — Permanencia y recuperación

**Estado:** `OPEN`

¿Cómo distinguir una capacidad temporalmente inaccesible de una que necesita reconstruirse de manera sustancial?

### QST-0026 — Transferencia relevante

**Estado:** `OPEN`

¿Qué variaciones de una tarea permiten examinar una transferencia significativa?

La respuesta deberá considerar qué permanece común y qué cambia respecto de las actividades anteriores.

### QST-0027 — Progreso mediante reconocimiento de incertidumbre

**Estado:** `OPEN`

¿Cómo representar que una persona considera ahora menos segura una afirmación porque comprende mejor sus limitaciones?

### QST-0028 — Generación de preguntas

**Estado:** `OPEN`

¿En qué condiciones la formulación de una pregunta más precisa o profunda constituye evidencia del desarrollo de una capacidad?

## 6. Preguntas sobre observación e inferencia

### QST-0029 — Suficiencia de evidencia

**Estado:** `OPEN`

¿Cuánta evidencia resulta suficiente para formular una recomendación, presentar una valoración o respaldar una decisión importante?

El criterio podría variar según las consecuencias del juicio.

### QST-0030 — Independencia entre observaciones

**Estado:** `OPEN`

¿Cómo reconocer que varias respuestas aparentemente diferentes proceden de una misma solución memorizada o de un único antecedente?

### QST-0031 — Contradicción temporal

**Estado:** `OPEN`

¿Qué condiciones permiten interpretar resultados posteriores diferentes como cambio de capacidad?

### QST-0032 — Incertidumbre de la asistencia

**Estado:** `OPEN`

¿Cómo comunicar las limitaciones de atribución sin introducir una experiencia de vigilancia?

### QST-0033 — Equivalencia entre modalidades

**Estado:** `OPEN`

¿Qué partes del desempeño son comparables entre una explicación oral, una demostración escrita y una representación gráfica?

La cuestión se relaciona con H05.

### QST-0034 — Cambio de evaluador

**Estado:** `OPEN`

¿Cómo determinar si dos instrumentos de evaluación proporcionan resultados suficientemente comparables para conservar una misma serie histórica?

La cuestión se relaciona con H07.

### QST-0035 — Utilidad de una puntuación agregada

**Estado:** `OPEN`

¿Existe alguna decisión del estudiante que pueda mejorarse mediante una estimación cuantitativa global sin ocultar información imprescindible?

Una respuesta favorable requerirá identificar el significado preciso de la estimación y demostrar su utilidad frente a alternativas descriptivas.

## 7. Preguntas sobre intervención y autonomía

### QST-0036 — Momento adecuado para intervenir

**Estado:** `OPEN`

¿Cuándo conviene permitir que una persona continúe intentando resolver una dificultad y cuándo resulta preferible intervenir?

### QST-0037 — Dificultad productiva

**Estado:** `OPEN`

¿Qué observaciones permitirían distinguir una dificultad que contribuye al aprendizaje de una barrera que únicamente consume recursos?

### QST-0038 — Solicitud de ayuda

**Estado:** `OPEN`

¿Cómo reconocer cuándo formular una pregunta precisa constituye una manifestación de autonomía?

### QST-0039 — Dependencia de la plataforma

**Estado:** `OPEN`

¿Puede U-MindFlow contribuir al desarrollo de capacidades que el estudiante conserve cuando deja de utilizarla?

Esta pregunta condiciona directamente el significado de éxito educativo del producto.

### QST-0040 — Medición del intento

**Estado:** `OPEN`

¿Qué características observables de un intento permiten reconhecer su contribución a una actividad sin atribuir una medida arbitraria al esfuerzo mental?

### QST-0041 — Incentivos

**Estado:** `OPEN`

¿Puede una política de créditos favorecer actividades de aprendizaje sin introducir estrategias artificiales, desigualdades o rechazo de asistencia conveniente?

La cuestión se relaciona con H06.

### QST-0042 — Autoridad de la inteligencia artificial

**Estado:** `OPEN`

¿Cómo diseñar una intervención que permita al estudiante beneficiarse de una herramienta competente y conservar la capacidad de cuestionarla?

## 8. Preguntas sobre historia intelectual

### QST-0043 — Objeto de una versión

**Estado:** `OPEN`

¿Qué estamos versionando cuando afirmamos que conservamos la evolución del entendimiento?

El modelo actual distingue representaciones, posiciones intelectuales, organizaciones y actuaciones.

Será necesario examinar si estas categorías resultan suficientes.

### QST-0044 — Continuidad de una idea

**Estado:** `OPEN`

¿Qué permanece idéntico cuando una persona modifica completamente la explicación que utilizaba para interpretar un fenómeno?

### QST-0045 — Valor de lo descartado

**Estado:** `OPEN`

¿Qué alternativas abandonadas merece la pena conservar para que el estudiante pueda recuperar las razones de una decisión?

### QST-0046 — Coste de la memoria

**Estado:** `OPEN`

¿En qué circunstancias conservar un historial detallado mejora la capacidad de retomar el trabajo y cuándo introduce una complejidad innecesaria?

La cuestión se relaciona con H03.

### QST-0047 — Actualización de dependencias

**Estado:** `OPEN`

¿Qué información permite determinar si una modificación conceptual exige revisar otros materiales?

### QST-0048 — Historia y eliminación

**Estado:** `OPEN`

¿Cómo conservar la coherencia de la información restante cuando el estudiante decide eliminar definitivamente un antecedente?

## 9. Preguntas sobre exploración y proyección

### QST-0049 — Posibilidades desconocidas

**Estado:** `OPEN`

¿Cómo identificar oportunidades que una persona todavía no había considerado sin restringir la exploración a aquello que el sistema ya conoce?

### QST-0050 — Restricciones aparentes

**Estado:** `OPEN`

¿Cómo distinguir un fundamento verdaderamente necesario de una secuencia pedagógica convencional?

### QST-0051 — Preservación de alternativas futuras

**Estado:** `OPEN`

¿Qué conocimientos permiten mantener abiertas varias trayectorias académicas o profesionales de interés para una persona?

### QST-0052 — Modificación de objetivos

**Estado:** `OPEN`

¿Cómo reconocer que el aprendizaje ha cambiado aquello que una persona desea conseguir?

Una recomendación que optimiza un objetivo anterior puede perder relevancia después de esa transformación.

### QST-0053 — Curiosidad sin finalidad inmediata

**Estado:** `OPEN`

¿Cómo permitir que la persona explore libremente sin transformar toda actividad en una obligación de productividad?

### QST-0054 — Generación de conocimiento

**Estado:** `OPEN`

¿Qué capacidades puede desarrollar U-MindFlow para acompañar la transición entre comprender conocimientos existentes y formular investigaciones propias?

### QST-0055 — Significado de ampliar posibilidades

**Estado:** `OPEN`

¿Cómo reconocer que una persona dispone de mejores posibilidades cuando algunas de las alternativas que consideraba inicialmente han sido descartadas mediante un análisis más riguroso?

## 10. Correspondencia con las hipótesis fundacionales

| Hipótesis | Problema central | Preguntas relacionadas |
|---|---|---|
| H01 | Estructuración y transferencia. | QST-0004, QST-0010, QST-0024. |
| H02 | Diferencia entre corrección documental y comprensión. | QST-0002, QST-0021, QST-0036. |
| H03 | Utilidad de la historia razonada. | QST-0003, QST-0009, QST-0045, QST-0046. |
| H04 | Utilidad de las representaciones relacionales. | QST-0005, QST-0015, QST-0019. |
| H05 | Modalidades de observación. | QST-0020, QST-0033. |
| H06 | Incentivos y comportamiento. | QST-0037, QST-0038, QST-0040, QST-0041. |
| H07 | Comparabilidad de evaluaciones. | QST-0031, QST-0034. |

La correspondencia permite identificar posibles antecedentes para futuros estudios.

Una misma pregunta puede requerir varios tipos de investigación.

## 11. Prioridad de resolución

La prioridad de una pregunta dependerá de las consecuencias de adoptar una respuesta provisional incorrecta.

Se propone prestar atención inicial a las siguientes cuestiones.

| Prioridad conceptual | Preguntas |
|---|---|
| Identidad y conservación | QST-0001, QST-0003, QST-0005, QST-0009, QST-0043. |
| Evidencia e interpretación | QST-0002, QST-0006, QST-0029, QST-0032. |
| Actividad intelectual | QST-0004, QST-0007, QST-0010, QST-0036. |
| Utilidad inicial | QST-0008, QST-0046. |

La clasificación es provisional.

Las preguntas cuya resolución completa requiera resultados experimentales podrán permanecer abiertas mientras se adopten decisiones reversibles y explícitas.

## 12. Plantilla para preguntas futuras

```markdown
### QST-XXXX — Título de la pregunta

| Campo | Valor |
|---|---|
| Estado | `OPEN` |
| Ámbito | |
| Origen | |
| Documentos relacionados | |
| Decisiones condicionadas | |
| Hipótesis relacionadas | |

#### Formulación

#### Motivación

#### Interpretaciones consideradas

#### Información disponible

#### Consecuencias de una respuesta incorrecta

#### Evidencia o análisis necesario

#### Posición provisional

#### Condición de revisión

#### Resolución

#### Preguntas derivadas
```

## 13. Criterio de conservación

Una pregunta deberá conservarse cuando su recuperación futura permita comprender mejor una decisión, revisar una interpretación o iniciar una investigación relevante.

Las preguntas podrán reformularse, dividirse y relacionarse.

Una respuesta provisional deberá indicar qué parte del problema permite resolver y qué aspectos permanecen abiertos.

El propósito de este registro consiste en permitir que el proyecto continúe pensando incluso después de que una primera implementación haya adoptado determinadas soluciones.

<!-- FIN DE ARCHIVO 01_FOUNDATIONS/OPEN_QUESTIONS.md -->

---

Original [01_FOUNDATIONS/PRINCIPLES.md](../../01_FOUNDATIONS/PRINCIPLES.md)

<!-- INICIO DE ARCHIVO 01_FOUNDATIONS/PRINCIPLES.md -->

# Principios fundamentales y tensiones de diseño

| Campo | Valor |
|---|---|
| Identificador | `UMF-PRINCIPLES` |
| Versión documental | 0.1 |
| Estado | `PROPOSED` |
| Referencia | Capítulo 76 de la memoria fundacional |
| Relación | `00_GOVERNANCE/CHARTER.md` |

## 1. Función de los principios

Los principios fundamentales permiten orientar decisiones cuando varias alternativas parecen técnicamente viables.

Su utilidad se aprecia especialmente cuando una capacidad atractiva desde determinada perspectiva introduce consecuencias adversas desde otra.

Por ejemplo, generar automáticamente una solución completa puede reducir el tiempo necesario para terminar una tarea.

Esa misma intervención puede impedir observar cómo habría comenzado el estudiante o qué dificultad habría encontrado por sí mismo.

Los principios permiten identificar qué intereses se encuentran involucrados y qué información necesitamos antes de elegir.

Los identificadores P-01 a P-16 proceden de la memoria fundacional y deberán mantenerse estables.

## 2. P-01 — Centralidad del aprendizaje y el desarrollo intelectual

El aprendizaje y el desarrollo intelectual constituyen el propósito central de U-MindFlow.

### Justificación

El producto podría alcanzar elevados niveles de utilización mediante mecanismos que incrementen la producción de contenido, la frecuencia de interacción o el consumo de asistencia.

Estos resultados requieren una interpretación adicional para establecer su relación con el aprendizaje.

### Implicaciones

- Las capacidades deberán justificar su contribución al estudiante.
- Los indicadores comerciales y educativos deberán conservarse diferenciados.
- Las decisiones deberán considerar consecuencias de mediano y largo plazo.
- La automatización deberá examinar la actividad intelectual que modifica.

### Pregunta de contraste

Si una capacidad aumentara considerablemente la utilización de la aplicación y redujera la capacidad independiente de resolver problemas, ¿seguiríamos considerándola satisfactoria?

## 3. P-02 — Autoridad del estudiante

El estudiante conserva la autoridad sobre su organización personal del conocimiento.

### Justificación

Una estructura puede responder a propósitos que la plataforma desconoce.

El estudiante puede organizar una colección para estudiar una asignatura, preparar una investigación, experimentar con una clasificación o recuperar una trayectoria personal.

### Implicaciones

Las propuestas de reorganización deberán ser identificables y revisables.

Cuando exista un conflicto entre una clasificación recomendada y una organización personal, deberá conservarse la posibilidad de comparar ambas y decidir.

### Límite

La autoridad personal sobre una organización no determina la validez de las afirmaciones científicas que contiene.

La plataforma podrá cuestionar razonamientos y conservar desacuerdos fundamentados.

## 4. P-03 — Valor educativo de la estructuración

La estructuración puede constituir una actividad de aprendizaje por derecho propio.

### Justificación

Construir una estructura exige seleccionar, distinguir, agrupar, ordenar y justificar relaciones.

Estas actividades pueden proporcionar oportunidades para comprender cómo se organiza un dominio y desarrollar capacidades aplicables a situaciones futuras.

### Implicaciones

El estudiante deberá poder participar en la construcción de índices, categorías, relaciones y perspectivas.

El sistema deberá permitir examinar los motivos que justifican una organización.

### Hipótesis pendiente

La medida en que estas actividades producen aprendizaje transferible dependerá de las condiciones y deberá investigarse mediante H01.

## 5. P-04 — Automatización y esfuerzo intelectual

La automatización debe distinguir entre esfuerzo administrativo y esfuerzo intelectualmente productivo.

### Justificación

Renumerar automáticamente una colección de capítulos puede reducir trabajo instrumental.

Reorganizar automáticamente sus contenidos puede modificar una actividad que el estudiante pretendía practicar.

### Implicaciones

La clasificación de una operación como administrativa o formativa dependerá del objetivo.

Una misma operación puede ser automatizable en una actividad y constituir el objeto de aprendizaje en otra.

### Caso de contraste

Si un estudiante aprende a escribir una demostración formal, corregir automáticamente cada paso antes de que pueda examinarlo podría perjudicar la finalidad de la actividad.

## 6. P-05 — Independencia entre contenido y comprensión

La existencia de contenido no demuestra su comprensión.

### Justificación

Un material puede proceder de un libro, una conversación, otro estudiante o una herramienta automática.

Incluso cuando haya sido producido originalmente por la persona, su disponibilidad actual no determina qué conserva o puede utilizar.

### Implicaciones

Las operaciones documentales no deberán modificar por sí solas las valoraciones de capacidades.

Una actividad de producción podrá generar evidencia cuando existan condiciones y criterios suficientes para interpretarla.

### Caso de contraste

La aceptación de una demostración correcta mejora el material disponible.

La reconstrucción razonada de esa demostración constituye una actividad adicional susceptible de valoración.

## 7. P-06 — Trazabilidad de las valoraciones

Toda valoración relevante debe poder remitirse a evidencia y condiciones de observación.

### Justificación

Una conclusión sin fundamentos accesibles resulta difícil de cuestionar, corregir o utilizar de manera responsable.

### Implicaciones

Cuando corresponda, una valoración conservará referencias a la tarea, actuación, condiciones, apoyos, criterios, evaluador y fecha.

El nivel de detalle deberá guardar relación con las consecuencias del juicio.

### Límite

La trazabilidad se conciliará con las decisiones legítimas de privacidad y eliminación.

Cuando una evidencia deje de estar disponible, deberá revisarse qué afirmaciones continúan justificadas.

## 8. P-07 — Contextualización de la asistencia

La asistencia recibida forma parte del contexto de una demostración.

### Justificación

Resolver un problema después de recibir una indicación conceptual y hacerlo después de observar una solución completa representan condiciones diferentes.

Ambas experiencias pueden aportar información valiosa.

### Implicaciones

Se deberá distinguir qué apoyo estuvo disponible, cuál fue presentado y cuál se utilizó de manera conocida.

Cuando la asistencia externa sea desconocida, deberá conservarse esa limitación.

### Caso de contraste

Una persona puede seleccionar correctamente una herramienta especializada y auditar su resultado.

La utilización de esa herramienta puede formar parte de la capacidad profesional que se desea observar.

## 9. P-08 — Valor de los errores y las revisiones

Los errores y las revisiones constituyen información valiosa.

### Justificación

El estado definitivo de un trabajo puede ocultar la dificultad que dio lugar a su transformación.

Conservar determinados antecedentes permite examinar qué se corrigió, por qué parecía razonable la interpretación anterior y dónde podría aparecer nuevamente.

### Implicaciones

El estudiante podrá conservar sus errores en condiciones de privacidad.

La plataforma podrá identificar patrones como hipótesis revisables.

### Límite

Un error histórico no deberá convertirse en una atribución permanente de incapacidad.

## 10. P-09 — Intervenciones identificables de inteligencia artificial

Las modificaciones propuestas por la inteligencia artificial deben ser identificables y revisables.

### Justificación

Una modificación automática puede alterar el significado, introducir supuestos, modificar referencias o eliminar una objeción importante.

### Implicaciones

Las aportaciones deberán distinguirse de su aceptación.

Se deberá preservar la posibilidad de examinar modificaciones pertinentes y conservar alternativas.

La procedencia de una aportación automática deberá mantenerse cuando afecte a la interpretación posterior.

### Límite

Una automatización rutinaria previamente autorizada podrá aplicarse sin confirmación individual si sus consecuencias se encuentran delimitadas y existe un medio adecuado de recuperación.

## 11. P-10 — Pluralidad de estructuras

El conocimiento puede admitir múltiples estructuras legítimas.

### Justificación

Una disciplina puede organizarse por problemas, fundamentos, aplicaciones, evolución histórica o formas de representación.

Cada estructura puede favorecer actividades diferentes.

### Implicaciones

La plataforma deberá distinguir el elemento representado de su ubicación.

Deberá permitir comparar organizaciones cuando resulte pertinente y conservar el significado de las referencias existentes durante una reorganización.

### Límite

La legitimidad de varias estructuras no implica que todas sean igualmente adecuadas para cualquier objetivo.

## 12. P-11 — Diferencia entre dominio y conocimiento personal

La representación del dominio debe distinguirse de aquello que conoce el estudiante.

### Justificación

Un curso puede contener contenidos que el estudiante todavía no ha estudiado.

Una persona puede poseer capacidades que no figuren en su malla curricular.

### Implicaciones

Los elementos curriculares, las propuestas de exploración y las capacidades observadas deberán poder distinguirse.

La ausencia de una evidencia no permite concluir automáticamente que una capacidad se encuentra ausente.

## 13. P-12 — Compatibilidad de los incentivos económicos

Los incentivos económicos deben favorecer actividades de aprendizaje productivas.

### Justificación

Los mecanismos de recompensa modifican las decisiones de los participantes.

Premiar el número de intentos, la longitud de una respuesta o el tiempo de permanencia puede producir comportamientos que optimicen la recompensa sin contribuir al objetivo educativo.

### Implicaciones

Las políticas económicas deberán examinar sus efectos sobre la práctica, la solicitud de ayuda, el acceso y la autonomía.

Las recompensas deberán mantenerse diferenciadas de las valoraciones de aprendizaje.

### Hipótesis pendiente

La posibilidad de reconocer económicamente determinados intentos requiere investigación mediante H06.

## 14. P-13 — Control, acceso y portabilidad

El usuario conserva el control, acceso y portabilidad de sus materiales.

### Justificación

El valor de una plataforma longitudinal aumenta con la cantidad y diversidad de información acumulada.

La pérdida del acceso después de varios años podría comprometer una parte significativa del trabajo personal.

### Implicaciones

La exportación deberá considerar contenido, organización, relaciones y antecedentes relevantes.

Los cambios de proveedor y de modalidad comercial deberán examinarse considerando la continuidad de acceso.

### Límite

Los materiales externos seguirán sujetos a sus condiciones legítimas de acceso y utilización.

La plataforma deberá identificar qué información puede conservar o exportar y qué recursos dependen de terceros.

## 15. P-14 — Autonomía progresiva

La plataforma debe favorecer la autonomía progresiva.

### Justificación

Una herramienta que adopte todas las decisiones puede mejorar el rendimiento inmediato y dejar al estudiante escasas oportunidades de desarrollar su propio criterio.

### Implicaciones

La plataforma deberá permitir que el estudiante formule objetivos, seleccione medios, cuestione recomendaciones y revise sus estrategias.

Las intervenciones podrán adaptarse conforme cambien las capacidades y preferencias observadas.

### Límite

Una persona puede ser autónoma utilizando asistencia frecuente cuando comprende su finalidad, sus límites y las decisiones que conserva bajo su responsabilidad.

## 16. P-15 — Conservación de incertidumbre

La incertidumbre debe conservarse cuando la evidencia resulte insuficiente.

### Justificación

Presentar una conclusión precisa con fundamentos insuficientes puede inducir decisiones equivocadas.

La incertidumbre puede orientar una actividad adicional más informativa.

### Implicaciones

La plataforma deberá admitir estados como falta de información, evidencia contradictoria, evaluación pendiente y resultado indeterminado.

Las recomendaciones deberán poder expresar sus principales limitaciones.

### Caso de contraste

Cuando un problema carezca de información suficiente, identificar esa insuficiencia puede constituir una respuesta adecuada.

## 17. P-16 — Evolución independiente de las representaciones

Las estructuras documental, conceptual, histórica y de aprendizaje deben poder evolucionar de manera independiente.

### Justificación

Una modificación de formato puede afectar únicamente a la presentación.

Una revisión conceptual puede requerir modificar varias explicaciones.

Una reorganización puede cambiar la ubicación de un elemento sin alterar su contenido.

Una nueva demostración puede proporcionar evidencia sin modificar ningún documento.

### Implicaciones

El sistema deberá poder relacionar los cambios sin imponer una correspondencia automática entre ellos.

La historia de las relaciones y organizaciones deberá distinguirse de las revisiones documentales y de las interpretaciones de capacidades.

### Precisión terminológica pendiente

La formulación fundacional de P-16 y la clasificación de las cuatro historias del capítulo 21 utilizan perspectivas parcialmente distintas.

Este documento adopta provisionalmente la expresión «historias documental, conceptual, organizativa y de capacidades» cuando se refiere a los acontecimientos que deben conservarse.

La relación entre ambas formulaciones deberá revisarse antes de estabilizar el modelo de información.

## 18. Tensiones entre principios

### 18.1. Autonomía frente a asistencia inmediata

P-14 puede aconsejar limitar una intervención.

P-01 puede justificar proporcionar una explicación completa cuando el estudiante carece de fundamentos suficientes para continuar.

La decisión deberá considerar el objetivo, la experiencia previa, las preferencias y las consecuencias previsibles.

### 18.2. Continuidad histórica frente a eliminación

P-08 favorece conservar errores y revisiones.

P-13 reconoce el control del estudiante sobre sus materiales.

El diseño deberá proporcionar mecanismos de conservación voluntaria, eliminación comprensible y tratamiento de referencias que hayan perdido su contenido.

### 18.3. Pluralidad frente a coherencia

P-10 reconoce distintas organizaciones posibles.

La necesidad de interpretar y recuperar materiales exige conservar cierta coherencia.

Una solución deberá distinguir las clasificaciones personales de las relaciones que afirman equivalencias o dependencias conceptuales.

### 18.4. Automatización frente a estructuración

P-03 reconoce el valor potencial de construir estructuras.

P-04 permite automatizar trabajo instrumental.

La decisión dependerá de qué actividad se pretende practicar y qué parte de ella quedaría sustituida.

### 18.5. Trazabilidad frente a simplicidad

P-06 requiere fundamentos accesibles.

Una interfaz que muestre permanentemente toda la procedencia y todas las condiciones puede resultar difícil de utilizar.

La experiencia deberá permitir acceder al detalle pertinente sin imponerlo durante todas las actividades.

## 19. Procedimiento para aplicar los principios

Ante una propuesta de importancia conceptual se recomienda identificar los siguientes elementos.

1. Principios involucrados.
2. Necesidad concreta.
3. Beneficio esperado.
4. Posible perjuicio.
5. Alternativas disponibles.
6. Condiciones en las que cada alternativa resultaría preferible.
7. Información adicional necesaria.
8. Decisión provisional o definitiva.
9. Forma de detectar una consecuencia adversa.

Los principios proporcionan criterios de deliberación.

La simple enumeración de sus identificadores no sustituye el análisis de la situación.

## 20. Revisión

Un principio podrá requerir revisión cuando se identifiquen contradicciones, dificultades persistentes de interpretación, consecuencias perjudiciales o evidencia que cuestione sus supuestos.

Las propuestas de revisión deberán conservar las razones que dieron lugar al principio original.

Su modificación se realizará mediante el procedimiento de gobierno correspondiente.

<!-- FIN DE ARCHIVO 01_FOUNDATIONS/PRINCIPLES.md -->

---

Original [01_FOUNDATIONS/TERMINOLOGY.md](../../01_FOUNDATIONS/TERMINOLOGY.md)

<!-- INICIO DE ARCHIVO 01_FOUNDATIONS/TERMINOLOGY.md -->

# Terminología conceptual de U-MindFlow

| Campo | Valor |
|---|---|
| Identificador | `UMF-TERMINOLOGY` |
| Versión documental | 0.1 |
| Estado | `PROPOSED` |
| Responsabilidad | Vocabulario compartido |

## 1. Propósito

Este documento establece los significados de trabajo utilizados en el proyecto.

Los términos podrán revisarse conforme se desarrollen los fundamentos y aparezcan situaciones que requieran mayor precisión.

La columna de correspondencia en inglés facilita la comunicación con los documentos técnicos y la futura implementación.

La existencia de una correspondencia terminológica no obliga a crear una entidad de software con ese nombre.

## 2. Conocimiento y representación

| Término | Correspondencia | Definición de trabajo |
|---|---|---|
| Dominio | `Domain` | Área delimitada de fenómenos, problemas, conocimientos y prácticas. |
| Conocimiento | `Knowledge` | Término general utilizado para referirse a contenidos y capacidades de conocer, interpretar, justificar o actuar, cuyo sentido específico deberá delimitarse según el contexto. |
| Concepto | `Concept` | Unidad de significado que permite identificar, distinguir o relacionar determinados objetos, propiedades o fenómenos. |
| Definición | `Definition` | Formulación que establece el significado adoptado para un término dentro de un contexto. |
| Afirmación | `Claim` | Enunciado cuyo contenido puede examinarse, justificarse, cuestionarse o contrastarse. |
| Proposición | `Proposition` | Contenido susceptible de recibir una interpretación de verdad dentro de un marco determinado. |
| Hipótesis | `Hypothesis` | Afirmación formulada provisionalmente para orientar su contraste. |
| Supuesto | `Assumption` | Condición adoptada como punto de partida de un razonamiento, explicación o modelo. |
| Principio | `Principle` | Proposición general o compromiso que orienta la interpretación o actuación dentro de un ámbito. |
| Modelo | `Model` | Representación construida para describir, explicar, predecir o intervenir sobre determinados aspectos de un fenómeno. |
| Teoría | `Theory` | Organización de conceptos, relaciones, principios y explicaciones dentro de un marco de conocimiento. |
| Procedimiento | `Procedure` | Conjunto organizado de acciones utilizado para alcanzar un resultado bajo determinadas condiciones. |
| Método | `Method` | Forma sistemática de abordar una clase de problemas o investigaciones. |
| Demostración | `Proof` | Argumento destinado a establecer una conclusión a partir de premisas y reglas admitidas dentro de un marco formal. |
| Derivación | `Derivation` | Secuencia de transformaciones o inferencias que conduce de unas expresiones a otras. |
| Justificación | `Justification` | Conjunto de razones que respaldan una afirmación, decisión o procedimiento. |
| Explicación | `Explanation` | Representación destinada a hacer comprensible una relación, fenómeno, procedimiento o resultado. |
| Interpretación | `Interpretation` | Significado atribuido a una representación, observación o acontecimiento dentro de un contexto. |
| Ejemplo | `Example` | Caso particular utilizado para ilustrar una idea o procedimiento. |
| Contraejemplo | `Counterexample` | Caso que contradice una afirmación de alcance universal bajo las condiciones pertinentes. |
| Analogía | `Analogy` | Correspondencia parcial entre estructuras o relaciones utilizada para facilitar la interpretación o exploración. |
| Representación | `Representation` | Forma mediante la cual un objeto, relación o significado se expresa o conserva. |
| Convención | `Convention` | Elección compartida de notación, orientación, normalización o interpretación. |
| Contexto | `Context` | Conjunto de condiciones necesarias para interpretar adecuadamente un elemento. |
| Condición de validez | `ValidityCondition` | Circunstancia bajo la cual una afirmación, procedimiento o modelo resulta aplicable. |

## 3. Organización

| Término | Correspondencia | Definición de trabajo |
|---|---|---|
| Elemento | `Element` | Objeto distinguible dentro de una representación. |
| Identidad | `Identity` | Criterio que permite reconocer la continuidad de un elemento a través de determinados cambios. |
| Relación | `Relation` | Vínculo con significado identificable entre elementos. |
| Dependencia | `Dependency` | Relación mediante la cual un elemento requiere o utiliza otro bajo condiciones determinadas. |
| Prerrequisito | `Prerequisite` | Elemento considerado necesario para alcanzar un objetivo o realizar una actividad bajo condiciones especificadas. |
| Facilitador | `Enabler` | Elemento que puede reducir la dificultad de una actividad sin constituir necesariamente una condición indispensable. |
| Equivalencia | `Equivalence` | Correspondencia mediante la cual dos formulaciones pueden considerarse intercambiables respecto de una propiedad y un contexto definidos. |
| Clasificación | `Classification` | Agrupación de elementos conforme a criterios determinados. |
| Categoría | `Category` | Agrupación o clase utilizada dentro de una clasificación. |
| Estructura | `Structure` | Organización de elementos y relaciones que responde a determinados criterios y propósitos. |
| Perspectiva | `Perspective` | Forma de examinar y organizar una colección según una finalidad o criterio. |
| Vista | `View` | Manifestación concreta de información seleccionada desde una perspectiva. |
| Jerarquía | `Hierarchy` | Organización en niveles mediante relaciones de inclusión, subordinación u otras relaciones jerárquicas definidas. |
| Secuencia | `Sequence` | Orden adoptado para presentar o desarrollar una colección de elementos. |
| Grafo | `Graph` | Representación matemática constituida por vértices y relaciones entre ellos. |
| Nodo | `Node` | Elemento representado como vértice dentro de un grafo específico. |
| Arista | `Edge` | Representación de una relación entre vértices dentro de un grafo. |
| Índice | `Outline` | Organización anticipada de los contenidos y divisiones de un material. |
| Ruta de aprendizaje | `LearningPath` | Secuencia o conjunto organizado de actividades orientadas hacia un propósito de aprendizaje. |
| Granularidad | `Granularity` | Nivel de detalle con el que se distinguen los elementos de una representación. |
| Agregación | `Aggregation` | Operación mediante la cual varios elementos se presentan o interpretan conjuntamente bajo un criterio. |

## 4. Materiales y procedencia

| Término | Correspondencia | Definición de trabajo |
|---|---|---|
| Fuente | `Source` | Origen identificable del que procede una aportación. |
| Recurso | `Resource` | Material o instrumento que puede utilizarse durante una actividad. |
| Artefacto | `Artifact` | Resultado conservable de una actividad humana o automática. |
| Documento | `Document` | Material organizado que contiene representaciones susceptibles de lectura, edición o conservación. |
| Cuaderno | `Notebook` | Espacio personal de elaboración y organización de materiales relacionados. |
| Cuaderno maestro | `MasterNotebook` | Organización de referencia elegida por el estudiante para integrar y mantener aportaciones relacionadas. |
| Fragmento | `Fragment` | Parte identificable de un material. |
| Aportación | `Contribution` | Contenido o modificación atribuible a una fuente o participante. |
| Procedencia | `Provenance` | Información sobre el origen, transformación y participación asociada a un elemento. |
| Autoría | `Authorship` | Atribución de la producción intelectual o material de una aportación. |
| Referencia | `Reference` | Vínculo que permite identificar o localizar un elemento relacionado. |
| Cita | `Citation` | Referencia utilizada para atribuir o respaldar una aportación. |
| Original | `Original` | Manifestación conservada como antecedente directo de una transformación concreta. |
| Transcripción | `Transcript` | Representación textual obtenida a partir de otro medio. |
| Conversión | `Conversion` | Transformación de una representación a otro formato o medio. |

## 5. Aprendizaje y capacidades

| Término | Correspondencia | Definición de trabajo |
|---|---|---|
| Aprendizaje | `Learning` | Transformación de disposiciones o capacidades relacionada con la experiencia y susceptible de manifestarse posteriormente. |
| Entendimiento | `Understanding` | Capacidad de construir y utilizar interpretaciones que permitan relacionar, justificar, explicar o aplicar conocimientos dentro de un alcance determinado. |
| Comprensión | `Comprehension` | Término utilizado provisionalmente como equivalente funcional de entendimiento, salvo que un documento especializado establezca una distinción justificada. |
| Capacidad | `Capability` | Disposición para realizar una clase de actividades bajo determinadas condiciones. |
| Habilidad | `Skill` | Capacidad desarrollada para ejecutar una actividad o procedimiento con determinado grado de competencia. |
| Competencia | `Competence` | Integración de conocimientos, habilidades y criterios para actuar satisfactoriamente dentro de un ámbito. |
| Desempeño | `Performance` | Actuación observada de una persona en una tarea y condiciones determinadas. |
| Familiaridad | `Familiarity` | Reconocimiento o experiencia previa con un contenido. |
| Recuperación | `Retrieval` | Actividad de acceder a información o reconstruirla a partir de recursos disponibles en la memoria. |
| Recuerdo | `Recall` | Manifestación de recuperación de información previamente encontrada. |
| Retención | `Retention` | Conservación de una capacidad o información a través del tiempo, examinada bajo condiciones pertinentes. |
| Aplicación | `Application` | Utilización de un conocimiento para resolver o abordar una situación. |
| Transferencia | `Transfer` | Utilización de una capacidad o conocimiento en condiciones que difieren de aquellas en que se adquirió o practicó. |
| Fundamentación | `Grounding` | Capacidad o actividad de reconocer y justificar los fundamentos de una explicación, procedimiento o decisión. |
| Integración conceptual | `ConceptualIntegration` | Construcción de relaciones coherentes entre conocimientos previamente separados. |
| Evaluación crítica | `CriticalEvaluation` | Examen razonado de argumentos, supuestos, procedimientos y limitaciones. |
| Metacognición | `Metacognition` | Conocimiento y regulación de los propios procesos cognitivos. |
| Autonomía | `Autonomy` | Capacidad de dirigir y regular la propia actividad, incluyendo la selección y utilización responsable de apoyos. |
| Independencia | `Independence` | Condición de realización de una actividad respecto de apoyos concretos previamente delimitados. |

## 6. Evidencia e interpretación

| Término | Correspondencia | Definición de trabajo |
|---|---|---|
| Actividad | `Activity` | Acción o conjunto de acciones realizadas dentro de una situación. |
| Tarea | `Task` | Encargo, problema o situación que permite realizar una actividad determinada. |
| Intento | `Attempt` | Episodio en el que una persona aborda una tarea y desarrolla una respuesta o estrategia parcial o completa. |
| Observación | `Observation` | Información obtenida mediante un procedimiento identificable. |
| Evidencia | `Evidence` | Información que aporta razones para respaldar, cuestionar o delimitar una afirmación concreta. |
| Instrumento | `Instrument` | Medio utilizado para obtener o interpretar observaciones. |
| Criterio | `Criterion` | Propiedad utilizada para examinar una actuación o resultado. |
| Rúbrica | `Rubric` | Conjunto organizado de criterios y descripciones utilizados para la valoración. |
| Inferencia | `Inference` | Proceso mediante el cual se obtiene una conclusión a partir de información y supuestos. |
| Valoración | `Assessment` | Juicio formulado sobre una actividad o capacidad bajo criterios determinados. |
| Evaluador | `Evaluator` | Persona o mecanismo que realiza una valoración. |
| Diagnóstico educativo | `LearningDiagnosis` | Interpretación revisable de una dificultad de aprendizaje y sus posibles explicaciones. |
| Confianza declarada | `SelfReportedConfidence` | Estimación expresada por una persona sobre su propia respuesta o capacidad. |
| Calibración | `Calibration` | Correspondencia examinada entre estimaciones de confianza y resultados observados en condiciones comparables. |
| Incertidumbre | `Uncertainty` | Limitación existente en la información o en la capacidad de justificar una afirmación. |
| Abstención | `Abstention` | Decisión de evitar una conclusión cuando las condiciones resultan insuficientes. |
| Revaluación | `Reassessment` | Nueva interpretación o comprobación relacionada con una valoración anterior. |

En el perfil de intercambio inicial, `diagnosisId` identifica un diagnóstico educativo (`LearningDiagnosis`). Una actuación incluye lo que hizo la persona durante un intento. La respuesta enviada es una observación posible, no agota la actuación. Una hipótesis refiere una explicación revisable. Un candidato de impacto señala un vínculo que se puede examinar. Un pendiente de revisión incorpora además la decisión explícita de revisarlo.

## 7. Asistencia

| Término | Correspondencia | Definición de trabajo |
|---|---|---|
| Asistencia | `Assistance` | Apoyo disponible o utilizado durante una actividad. |
| Intervención | `Intervention` | Acción deliberada destinada a influir sobre el desarrollo de una actividad. |
| Pista | `Hint` | Aportación parcial destinada a facilitar la continuación de un intento. |
| Retroalimentación | `Feedback` | Información proporcionada sobre una actuación para orientar su interpretación o modificación. |
| Esfuerzo | `Effort` | Recursos físicos o intelectuales que una persona dedica a una actividad. |
| Esfuerzo productivo | `ProductiveEffort` | Esfuerzo que contribuye de manera pertinente al objetivo considerado, según criterios que requieren justificación. |
| Carga administrativa | `AdministrativeOverhead` | Trabajo de mantenimiento u organización instrumental que aporta un valor formativo limitado dentro de una actividad concreta. |
| Dependencia | `Dependency` | Necesidad persistente de un apoyo para realizar determinada actividad bajo las condiciones examinadas. |
| Autorregulación | `SelfRegulation` | Actividad mediante la cual una persona establece objetivos, supervisa su progreso y modifica sus estrategias. |

El término `Dependency` también puede utilizarse para relaciones conceptuales o técnicas.

Los documentos deberán indicar el contexto cuando exista posibilidad de ambigüedad.

## 8. Historia y evolución

| Término | Correspondencia | Definición de trabajo |
|---|---|---|
| Estado | `State` | Configuración identificable de un conjunto de elementos en una referencia temporal o lógica determinada. |
| Acontecimiento | `Event` | Suceso relevante para la historia de un elemento o actividad. |
| Cambio | `Change` | Diferencia identificada entre estados o representaciones. |
| Revisión | `Revision` | Estado o modificación identificable dentro de una secuencia de evolución. |
| Versión | `Version` | Manifestación identificada y recuperable de un elemento o conjunto coherente de elementos. |
| Hito | `Milestone` | Punto de la historia al que se atribuye una importancia particular. |
| Rama | `Branch` | Línea de exploración que permite desarrollar una alternativa conservando antecedentes comunes. |
| Integración | `Merge` | Operación mediante la cual se combinan aportaciones o cambios bajo determinados criterios. |
| Conflicto | `Conflict` | Incompatibilidad que requiere una decisión para realizar determinada integración. |
| Restauración | `Restore` | Recuperación controlada de un estado anterior o de parte de su contenido. |
| Reconstrucción histórica | `HistoricalReconstruction` | Recuperación de una representación correspondiente a un momento o estado anterior. |
| Reinterpretación | `Reinterpretation` | Modificación del significado atribuido a una observación o acontecimiento previamente conservado. |
| Consecuencia | `Consequence` | Efecto posible o confirmado de una modificación sobre otros elementos. |
| Regresión observada | `ObservedRegression` | Desempeño posterior inferior bajo condiciones suficientemente comparables, pendiente de explicación. |

## 9. Exploración y proyección

| Término | Correspondencia | Definición de trabajo |
|---|---|---|
| Pregunta | `Question` | Formulación de una incertidumbre, problema o interés susceptible de exploración. |
| Problema | `Problem` | Situación en la que existe una dificultad, contradicción u objetivo que requiere resolución. |
| Objetivo | `Goal` | Resultado o capacidad que una persona desea alcanzar. |
| Interés | `Interest` | Preferencia o inclinación hacia una actividad, pregunta o dominio. |
| Posibilidad | `Possibility` | Actividad o transformación que podría resultar alcanzable bajo determinadas condiciones. |
| Restricción | `Constraint` | Condición que limita la realización de una actividad o la consecución de un objetivo. |
| Oportunidad | `Opportunity` | Posibilidad relevante para los intereses o circunstancias de una persona. |
| Brecha | `Gap` | Diferencia identificada entre condiciones disponibles y condiciones requeridas para un objetivo. |
| Proyecto | `Project` | Actividad organizada con un propósito y resultados esperados. |
| Investigación | `Inquiry` | Proceso sistemático de formulación, exploración y contraste de preguntas. |
| Descubrimiento personal | `PersonalDiscovery` | Reconocimiento de un conocimiento o relación previamente desconocido para una persona. |
| Contribución original | `OriginalContribution` | Aportación cuya novedad y validez requieren contraste respecto del conocimiento disponible en un ámbito. |

## 10. Términos que requieren especial cuidado

### 10.1. Dominio

La palabra puede referirse a un área de conocimiento o al grado de capacidad atribuido a una persona.

Se utilizarán expresiones como «dominio de estudio» y «nivel de dominio observado» cuando resulte necesario distinguir ambos sentidos.

### 10.2. Validación

La validación puede referirse a una comprobación matemática, técnica, documental, educativa o experimental.

Toda utilización importante deberá especificar qué se está validando.

### 10.3. Verificación

Verificar una fórmula, verificar una implementación y verificar una afirmación sobre el aprendizaje son actividades distintas.

Los documentos deberán indicar el objeto de la comprobación.

### 10.4. Evidencia

Una información constituye evidencia respecto de una afirmación.

La frase «existe evidencia» deberá permitir identificar qué conclusión pretende respaldar.

### 10.5. Error

Se deberá distinguir entre error del estudiante, error del enunciado, error de captura, error de implementación, error del evaluador y discrepancia de interpretación.

### 10.6. Conocimiento del estudiante

Siempre que sea relevante, se distinguirá entre conocimiento declarado, material disponible, actividad observada e interpretación de una capacidad.

## 11. Evolución terminológica

Cuando un término produzca ambigüedades recurrentes deberán examinarse las siguientes alternativas.

1. Precisar su definición.
2. Introducir calificadores.
3. Separarlo en varios conceptos.
4. Sustituirlo por una denominación más adecuada.
5. Conservar varias interpretaciones contextualizadas.

Toda modificación que altere el significado de información existente deberá examinar sus consecuencias sobre los documentos y sistemas que utilizan el término.

<!-- FIN DE ARCHIVO 01_FOUNDATIONS/TERMINOLOGY.md -->

---

Original [01_FOUNDATIONS/knowledge/INTELLECTUAL_HISTORY.md](../../01_FOUNDATIONS/knowledge/INTELLECTUAL_HISTORY.md)

<!-- INICIO DE ARCHIVO 01_FOUNDATIONS/knowledge/INTELLECTUAL_HISTORY.md -->

# Historia intelectual, versiones e integración del conocimiento

| Campo | Valor |
|---|---|
| Identificador | `UMF-INTELLECTUAL-HISTORY` |
| Versión documental | 0.1 |
| Estado | `PROPOSED` |
| Fases relacionadas | A03, A05 y A08 |
| Referencia | Capítulos 17 a 21 de la memoria fundacional |

## 1. Qué se pierde cuando conservamos únicamente el resultado final

Un estudiante formula una primera explicación.

Después de consultar un libro descubre que ha omitido una condición importante.

Discute la cuestión con un compañero, encuentra un contraejemplo y modifica su interpretación.

Posteriormente solicita a una inteligencia artificial que revise la exposición y obtiene una versión considerablemente más clara.

Al finalizar el curso conserva el documento definitivo.

¿Qué información podría haber desaparecido?

- La pregunta que originó la investigación.
- La interpretación inicial.
- El motivo por el que parecía razonable.
- El error cometido.
- La fuente que permitió reconocerlo.
- El argumento utilizado para corregirlo.
- Las alternativas que se descartaron.
- Las dudas que permanecieron abiertas.
- El grado de asistencia que necesitó.
- Las actividades mediante las que comprobó la nueva interpretación.

El documento definitivo puede ser suficiente para consultar una explicación.

La reconstrucción de su formación intelectual requiere conservar otros antecedentes.

## 2. El objeto del versionado

La expresión «control de versiones del aprendizaje» resulta útil para comunicar parte de la intuición original.

Sin embargo, requiere una precisión fundamental.

U-MindFlow podrá conservar versiones de representaciones, documentos, organizaciones y registros de actividad.

También podrá conservar interpretaciones históricas sobre las capacidades de una persona.

La plataforma carece de acceso directo a la totalidad del estado mental que la persona poseía en una fecha determinada.

Por ello, la reconstrucción histórica deberá indicar qué información procede de registros contemporáneos y qué información constituye una interpretación posterior.

## 3. Las cuatro historias

### 3.1. Historia documental

Conserva modificaciones de documentos, fragmentos, ecuaciones, figuras, referencias y otros materiales.

Permite examinar qué contenido estaba disponible, qué cambió y de dónde procedió una aportación.

### 3.2. Historia conceptual

Conserva afirmaciones, interpretaciones, hipótesis, supuestos, objeciones y posiciones intelectuales identificables.

Permite examinar qué ideas fueron aceptadas, cuestionadas, sustituidas o mantenidas como alternativas.

Cuando la posición personal del estudiante sea desconocida, deberá permanecer diferenciada de la mera presencia de una afirmación en sus materiales.

### 3.3. Historia organizativa

Conserva clasificaciones, perspectivas, ubicaciones, secuencias y relaciones.

Permite reconstruir cómo una persona organizaba su conocimiento y qué decisiones justificaron las modificaciones.

### 3.4. Historia de capacidades

Conserva actividades, condiciones, resultados, apoyos, evidencias e interpretaciones revisables.

Permite examinar qué capacidades se han observado y bajo qué circunstancias.

La historia deberá distinguir los acontecimientos de aprendizaje de las evaluaciones que posteriormente se realizan sobre ellos.

## 4. Independencia entre historias

| Acontecimiento | Historia directamente afectada | Consecuencia que requiere información adicional |
|---|---|---|
| Corregir una errata | Documental | Cambio de comprensión. |
| Cambiar la interpretación de una ecuación | Conceptual | Modificación de todos los documentos relacionados. |
| Mover una sección a otra categoría | Organizativa | Desarrollo de una nueva capacidad. |
| Resolver correctamente un problema nuevo | Capacidades | Actualización de una explicación escrita. |
| Aceptar un texto generado por IA | Documental | Comprensión de su contenido. |
| Rechazar una corrección mediante un contraejemplo | Capacidades y posiblemente conceptual | Modificación del documento. |
| Revaluar una actividad antigua | Interpretación de capacidades | Cambio en la actuación original. |
| Crear una perspectiva profesional | Organizativa | Existencia histórica de esa perspectiva. |

Un mismo acontecimiento podrá afectar varias historias cuando existan razones para establecerlo.

## 5. Diferencias entre tipos de cambio

### 5.1. Cambio editorial

Modifica la presentación, ortografía o legibilidad de una representación.

### 5.2. Cambio de notación

Modifica símbolos, nombres o convenciones.

Puede conservar el significado cuando la transformación sea válida.

### 5.3. Cambio de representación

Transforma una expresión entre medios, formatos o formas de presentación.

Deberá examinarse qué información conserva y qué información pierde.

### 5.4. Cambio de precisión

Añade condiciones, delimitaciones o aclaraciones que permiten interpretar mejor una afirmación.

Puede modificar sustancialmente su alcance.

### 5.5. Cambio conceptual

Modifica una interpretación, afirmación, dependencia o supuesto.

### 5.6. Cambio estructural

Modifica la organización, clasificación o relación entre elementos.

### 5.7. Cambio de posición

Modifica el grado o forma en que una persona acepta, cuestiona o utiliza una afirmación.

### 5.8. Cambio de evidencia

Incorpora nuevas observaciones o modifica la disponibilidad de las anteriores.

### 5.9. Cambio de evaluación

Modifica la interpretación de una evidencia sin alterar necesariamente la actividad que la originó.

La clasificación podrá admitir varias categorías simultáneamente.

## 6. Diferencia textual y diferencia de significado

Consideremos dos versiones.

Versión A.

\[
X(f)=\int_{-\infty}^{\infty}x(t)e^{-j2\pi ft}\,dt
\]

Versión B.

\[
X(\omega)=\int_{-\infty}^{\infty}x(t)e^{-j\omega t}\,dt
\]

Bajo una interpretación consistente de las variables y las convenciones, ambas formulaciones pueden representar la misma transformación expresada mediante frecuencia ordinaria y frecuencia angular.

Un comparador textual detectará varias modificaciones.

Un análisis conceptual deberá considerar la correspondencia:

\[
\omega=2\pi f
\]

Ahora consideremos otra modificación.

Versión C.

\[
X(f)=\int_{-\infty}^{\infty}x(t)e^{j2\pi ft}\,dt
\]

El cambio de signo puede pertenecer a una convención alternativa adoptada consistentemente.

También puede constituir un error si se mantienen las restantes propiedades de la convención anterior.

El significado de una modificación depende del contexto.

La plataforma deberá permitir que la comparación textual y la interpretación conceptual coexistan.

## 7. Integración selectiva

### 7.1. Motivación

Una persona puede mantener una conversación extensa y recibir varias explicaciones sobre el mismo problema.

Cada respuesta puede introducir contribuciones valiosas y omisiones.

Seleccionar exclusivamente la última versión supone asumir que todas las contribuciones importantes de las anteriores han sido preservadas.

Esta suposición puede resultar incorrecta.

### 7.2. Operaciones conceptuales

Se propone reconocer las siguientes operaciones.

| Operación | Resultado |
|---|---|
| Conservar | Mantener una aportación existente. |
| Incorporar | Añadir una contribución nueva. |
| Sustituir | Reemplazar un fragmento por una alternativa elegida. |
| Combinar | Construir una formulación que integre partes compatibles. |
| Dividir | Separar elementos que requieren tratamiento independiente. |
| Reubicar | Modificar la posición dentro de una estructura. |
| Rechazar | Descartar una modificación propuesta. |
| Posponer | Mantener pendiente una decisión. |
| Mantener alternativas | Conservar varias formulaciones para revisión posterior. |
| Solicitar justificación | Obtener información adicional antes de resolver. |

### 7.3. Elementos que requieren conservación especial

La integración deberá examinar si una modificación elimina o altera alguno de los siguientes elementos.

- Condiciones de validez.
- Referencias.
- Argumentos.
- Preguntas.
- Objeciones.
- Ejemplos.
- Contraejemplos.
- Advertencias.
- Supuestos.
- Alternativas.
- Hipótesis.
- Información de procedencia.

La conservación efectiva dependerá de las decisiones del estudiante y del tipo de operación.

## 8. Ejemplo de integración de tres explicaciones

Una primera explicación afirma que la transformada de Fourier permite estudiar una señal mediante sus componentes frecuenciales.

Incluye una analogía útil y un ejemplo.

Una segunda explicación incorpora la definición matemática y explicita las convenciones utilizadas.

Omite el ejemplo anterior.

Una tercera explicación desarrolla una propiedad de desplazamiento temporal y afirma incorrectamente que el desplazamiento modifica la magnitud del espectro en todos los casos.

El estudiante podría realizar la siguiente integración.

1. Conservar la explicación intuitiva inicial.
2. Conservar el ejemplo.
3. Incorporar la definición de la segunda fuente.
4. Incorporar las convenciones.
5. Utilizar la derivación válida de la tercera explicación.
6. Rechazar la afirmación incorrecta sobre la magnitud.
7. Conservar una pregunta sobre las condiciones en que la propiedad resulta aplicable.

El resultado puede ser una explicación que ninguna de las tres versiones contenía individualmente.

La historia deberá permitir reconstruir las aportaciones y decisiones relevantes.

## 9. Conflictos

### 9.1. Conflicto textual

Dos alternativas modifican un mismo fragmento de manera incompatible.

### 9.2. Conflicto semántico

Dos fragmentos pueden coexistir textualmente y sostener afirmaciones incompatibles.

### 9.3. Conflicto de convención

Dos fuentes utilizan símbolos o convenciones diferentes que requieren transformación antes de compararse.

### 9.4. Conflicto de condiciones

Una afirmación parece contradecir otra debido a que cada una utiliza supuestos diferentes.

### 9.5. Conflicto de propósito

Dos organizaciones pueden responder a objetivos diferentes.

La resolución puede consistir en conservar dos perspectivas.

### 9.6. Conflicto de procedencia

La integración puede presentar como propia una aportación cuya procedencia corresponde a otra persona o sistema.

### 9.7. Conflicto temporal

Una modificación puede haberse generado sobre una versión que dejó de ser la vigente mientras se esperaba su resultado.

El diseño deberá evitar que un resultado tardío sobrescriba silenciosamente el trabajo posterior.

## 10. Ramas de exploración

Una rama permite desarrollar una alternativa manteniendo antecedentes comunes.

Puede utilizarse para explorar:

- Una interpretación diferente.
- Una demostración alternativa.
- Un procedimiento distinto.
- Una clasificación nueva.
- Una hipótesis.
- Un diseño de proyecto.
- Una ruta de aprendizaje.
- Un futuro académico.

La existencia de una rama no obliga a integrarla posteriormente.

Una alternativa abandonada puede conservar información útil sobre por qué dejó de resultar conveniente.

El lenguaje de interacción deberá estudiarse para evitar exigir conocimientos previos de sistemas de control de versiones.

## 11. Consecuencias de una modificación

Supongamos que un estudiante descubre que utilizó una propiedad fuera de sus condiciones de validez.

Esa propiedad aparece en cinco documentos.

La plataforma identifica los siguientes casos.

| Documento | Relación encontrada | Tratamiento inicial |
|---|---|---|
| A | Utiliza directamente la propiedad como fundamento. | Revisar la derivación. |
| B | Utiliza una propiedad equivalente con condiciones adicionales. | Comprobar compatibilidad. |
| C | Menciona la propiedad como antecedente histórico. | Examinar si requiere aclaración. |
| D | Utiliza la misma expresión en un ejemplo independiente. | Evitar inferir dependencia sin justificación. |
| E | Contiene una objeción a la propiedad. | Conservar el contexto del desacuerdo. |

La identificación de documentos posiblemente afectados constituye un resultado diferente de demostrar que contienen errores.

El estudiante deberá poder investigar cada consecuencia.

## 12. Temporalidad de los acontecimientos

Se distinguirán, cuando resulten relevantes, los siguientes tiempos.

| Tiempo | Pregunta |
|---|---|
| Acontecimiento | ¿Cuándo ocurrió la actividad original? |
| Registro | ¿Cuándo se incorporó al sistema? |
| Modificación | ¿Cuándo cambió la representación? |
| Evaluación | ¿Cuándo se formuló el juicio? |
| Revisión | ¿Cuándo se reconsideró una interpretación anterior? |
| Vigencia | ¿Durante qué período se consideró aplicable una decisión o interpretación? |

Un examen realizado en marzo puede incorporarse a la plataforma en junio y ser revisado por un evaluador nuevo en septiembre.

La historia deberá preservar estas diferencias.

## 13. Reconstrucción histórica y reinterpretación

Una consulta histórica podrá tener dos significados.

### 13.1. Reconstrucción contemporánea

Intenta recuperar aquello que se encontraba registrado o disponible en un momento determinado.

### 13.2. Interpretación retrospectiva

Utiliza conocimientos actuales para examinar acontecimientos anteriores.

Por ejemplo, una persona puede identificar hoy que varios errores cometidos durante el año anterior compartían una dificultad conceptual.

Esta interpretación puede resultar útil.

Deberá conservarse que fue formulada posteriormente.

## 14. Restauración

Restaurar una versión anterior plantea varias preguntas.

- ¿Se desea recuperar el contenido?
- ¿Se desea recuperar una estructura?
- ¿Se desea consultar una interpretación histórica?
- ¿Se desea volver a utilizar una hipótesis anterior?
- ¿Qué ocurre con las actividades posteriores?

La recuperación de un documento anterior no deberá eliminar automáticamente la evidencia generada después de su creación.

Una restauración puede constituir un nuevo acontecimiento dentro de la historia.

## 15. Eliminación y continuidad

La utilidad de conservar antecedentes deberá conciliarse con el derecho del estudiante a gestionar sus materiales.

Se distinguirán operaciones como las siguientes.

- Retirar de una perspectiva.
- Ocultar.
- Desvincular.
- Eliminar una copia.
- Eliminar un elemento.
- Eliminar una rama.
- Solicitar la eliminación definitiva de determinados registros.

Antes de una eliminación irreversible, deberán identificarse las consecuencias relevantes.

Una referencia podrá perder su destino.

Una valoración podrá perder su evidencia.

Una reconstrucción histórica podrá quedar incompleta.

La arquitectura deberá determinar cómo representar estas situaciones sin restituir información cuya eliminación haya sido solicitada legítimamente.

## 16. Resumen de evolución intelectual

La historia podrá utilizarse para construir síntesis sobre períodos determinados.

Entre los acontecimientos potencialmente valiosos se encuentran los siguientes.

- Interpretaciones revisadas.
- Errores identificados.
- Preguntas recuperadas.
- Conocimientos utilizados en contextos nuevos.
- Estructuras reorganizadas.
- Decisiones de aprendizaje modificadas.
- Capacidades observadas.
- Actividades realizadas con apoyos diferentes.
- Posibilidades descubiertas.
- Ideas abandonadas por razones explícitas.

El valor formativo de una síntesis dependerá de la calidad y pertinencia de los antecedentes utilizados.

Un recuento de modificaciones o documentos no establecerá por sí solo la evolución intelectual.

## 17. Invariantes conceptuales propuestos

- INV-0018. Una revisión documental no implica automáticamente un cambio de capacidad.
- INV-0019. Una actividad relevante puede conservarse sin generar una edición del documento.
- INV-0020. Una revaluación no modifica retroactivamente la actuación original.
- INV-0021. Una integración no debe atribuir falsamente la procedencia de los elementos incorporados.
- INV-0022. Un resultado generado sobre una versión anterior debe poder distinguirse del estado vigente.
- INV-0023. Una consecuencia potencial debe distinguirse de un error confirmado.
- INV-0024. Una reorganización debe poder conservar referencias históricas cuando los elementos continúan disponibles.
- INV-0025. Una interpretación retrospectiva debe distinguirse de un registro contemporáneo.
- INV-0026. La recuperación de contenido no debe alterar silenciosamente evidencias independientes.

## 18. Preguntas pendientes

- ¿Qué acontecimientos merecen una representación explícita para el estudiante?
- ¿Qué modificaciones pueden conservarse únicamente como antecedentes técnicos?
- ¿Cuándo dos interpretaciones pertenecen a versiones de una misma idea?
- ¿Qué modificaciones requieren crear una rama independiente?
- ¿Cómo representar una revisión que cambia el significado de varias afirmaciones simultáneamente?
- ¿Qué parte del historial sigue siendo interpretable cuando desaparece una fuente?
- ¿Qué combinación de conservación y síntesis proporciona utilidad sin sobrecarga?

La hipótesis H03 deberá examinar si el historial razonado proporciona beneficios adicionales frente a alternativas más simples de documentación.

<!-- FIN DE ARCHIVO 01_FOUNDATIONS/knowledge/INTELLECTUAL_HISTORY.md -->

---

Original [01_FOUNDATIONS/knowledge/KNOWLEDGE_MODEL.md](../../01_FOUNDATIONS/knowledge/KNOWLEDGE_MODEL.md)

<!-- INICIO DE ARCHIVO 01_FOUNDATIONS/knowledge/KNOWLEDGE_MODEL.md -->

# Modelo conceptual del conocimiento

| Campo | Valor |
|---|---|
| Identificador | `UMF-KNOWLEDGE-MODEL` |
| Versión documental | 0.1 |
| Estado | `PROPOSED` |
| Fases relacionadas | A03 y A05 |

## 1. La dificultad de determinar qué representa la plataforma

Supongamos que un estudiante crea una página titulada «Derivada».

¿Qué ha creado exactamente?

Podría haber creado un documento.

Podría estar incorporando una definición.

Podría intentar estudiar un concepto.

Podría estar resolviendo un problema.

Podría utilizar el título como una categoría dentro de su curso de Cálculo.

La misma palabra puede participar en varias funciones.

Si el sistema identifica automáticamente la página con el concepto matemático, aparecerán dificultades cuando el estudiante cree una segunda página sobre la interpretación geométrica de la derivada o cuando incorpore una definición alternativa.

También aparecerán dificultades cuando quiera conservar una interpretación incorrecta que utilizó anteriormente.

Para desarrollar el modelo de conocimiento debemos distinguir los objetos que se representan de los medios utilizados para representarlos y de las posiciones que una persona adopta respecto de ellos.

## 2. Objetos intelectuales de referencia

Se propone reconocer inicialmente las siguientes familias.

### 2.1. Objetos de estudio

Representan aquello sobre lo que se pretende aprender, razonar o investigar.

Pueden incluir fenómenos, estructuras matemáticas, sistemas, procesos y problemas.

Ejemplos.

- Propagación de una onda.
- Comportamiento de una red.
- Convergencia de una sucesión.
- Ejecución de un algoritmo.
- Distribución de una variable aleatoria.

Estos objetos pueden estudiarse mediante varias representaciones y modelos.

### 2.2. Conceptos

Permiten identificar propiedades, clases o significados necesarios para interpretar un dominio.

Un concepto puede poseer varias definiciones, notaciones o interpretaciones contextualizadas.

Ejemplos.

- Continuidad.
- Frecuencia.
- Entropía.
- Estabilidad.
- Complejidad computacional.

El significado de cada término deberá identificarse dentro del contexto correspondiente.

### 2.3. Afirmaciones

Expresan contenidos susceptibles de examen.

Una afirmación puede estar respaldada por una demostración, una observación, una fuente, una derivación o una combinación de fundamentos.

También puede permanecer abierta o ser cuestionada.

Ejemplo.

> Toda función diferenciable en un punto es continua en ese punto.

La afirmación deberá conservar las definiciones y el dominio matemático pertinentes cuando sean necesarios para interpretarla.

### 2.4. Condiciones y supuestos

Muchos resultados dependen de condiciones que pueden omitirse accidentalmente durante una explicación.

Una afirmación puede resultar válida dentro de un contexto e inaplicable dentro de otro.

La conservación de estas condiciones permitirá investigar las consecuencias de modificar un supuesto.

### 2.5. Procedimientos

Describen maneras de realizar actividades.

Un procedimiento puede estar asociado a un problema, una justificación, determinados requisitos y situaciones en las que deja de ser conveniente.

Conservar un procedimiento escrito constituye una representación de la actividad.

La capacidad para ejecutarlo, elegirlo y justificarlo deberá examinarse de manera independiente.

### 2.6. Modelos y teorías

Los modelos seleccionan determinados aspectos del fenómeno que representan.

Pueden introducir idealizaciones, parámetros y relaciones que permiten realizar predicciones o análisis.

La plataforma deberá poder conservar qué representa el modelo, para qué se utiliza, qué supuestos adopta y qué observaciones podrían cuestionar su adecuación.

### 2.7. Problemas y preguntas

Un problema expresa una situación que exige resolución bajo determinadas restricciones.

Una pregunta puede permanecer abierta incluso cuando todavía no existan medios suficientes para formular un procedimiento de resolución.

Ambos objetos podrán relacionarse con conceptos, hipótesis, fuentes y actividades.

### 2.8. Argumentos y justificaciones

Un argumento conecta premisas con una conclusión mediante determinados pasos.

La calidad de la conclusión y la validez del procedimiento deberán poder examinarse por separado.

Una conclusión correcta obtenida mediante un razonamiento inválido requiere un tratamiento diferente de una conclusión incorrecta causada por un error aritmético al final de un procedimiento adecuadamente planteado.

### 2.9. Representaciones

Una misma idea puede expresarse mediante lenguaje natural, símbolos, ecuaciones, imágenes, gráficos, código, audio o video.

Las representaciones pueden conservar aspectos diferentes de la idea.

También pueden introducir errores o pérdidas durante su transformación.

### 2.10. Fuentes

Las fuentes permiten identificar de dónde procede una aportación y bajo qué condiciones se incorporó al espacio personal.

Una misma afirmación puede contar con varias fuentes.

Varias fuentes pueden depender, a su vez, de una misma publicación original.

La cantidad de referencias no determina automáticamente la independencia ni la solidez de sus fundamentos.

## 3. Distinción entre elemento, significado y representación

Consideremos las siguientes expresiones.

\[
v = \frac{dx}{dt}
\]

\[
v(t)=x'(t)
\]

Ambas pueden representar la velocidad instantánea bajo determinadas convenciones y condiciones.

Sus expresiones textuales son diferentes.

La relación matemática expresada puede ser equivalente.

Sin embargo, la primera puede utilizarse para introducir una interpretación diferencial, mientras que la segunda puede aparecer dentro de una discusión sobre funciones derivables.

La equivalencia respecto de un significado no obliga a eliminar una de las representaciones.

Cada una puede conservar una utilidad explicativa diferente.

U-MindFlow deberá permitir distinguir al menos los siguientes aspectos.

- La representación concreta.
- El significado atribuido.
- El contexto de utilización.
- La finalidad de la representación.
- La fuente.
- La posición del estudiante respecto de ella.

## 4. Identidad conceptual

### 4.1. El nombre como indicio

El nombre de un elemento puede facilitar su localización.

Sin embargo, la coincidencia de nombres proporciona información insuficiente para establecer identidad.

Consideremos el término «control».

| Contexto | Significado aproximado |
|---|---|
| Teoría de control | Regulación del comportamiento de un sistema dinámico. |
| Control de acceso | Determinación de las acciones permitidas sobre recursos. |
| Control de versiones | Gestión de los cambios y antecedentes de artefactos. |

Una plataforma que combine estos tres elementos automáticamente por compartir la misma palabra introducirá relaciones incorrectas.

Podría existir una analogía interesante entre algunos de ellos.

Esa analogía requeriría una justificación independiente.

### 4.2. La diferencia de nombres

La existencia de denominaciones distintas tampoco garantiza que los objetos sean diferentes.

Una propiedad puede recibir nombres equivalentes en idiomas distintos.

Una expresión puede cambiar de símbolos.

Una disciplina puede adoptar una denominación diferente para una estructura matemática compartida.

La identificación deberá considerar significado, condiciones, contexto y propósito.

### 4.3. Identidad contextual

Se propone distinguir varios grados de correspondencia.

| Correspondencia | Interpretación |
|---|---|
| Identidad de referencia | Se está utilizando el mismo elemento conservado. |
| Equivalencia definida | Dos formulaciones son intercambiables respecto de condiciones identificadas. |
| Correspondencia parcial | Comparten determinados elementos y difieren en otros. |
| Relación de especialización | Una formulación restringe el ámbito de otra. |
| Analogía | Existe una correspondencia útil entre aspectos determinados. |
| Semejanza superficial | Comparten denominación, apariencia o vocabulario sin una relación suficiente. |
| Correspondencia indeterminada | La información disponible todavía no permite clasificarla. |

Una correspondencia propuesta podrá revisarse posteriormente.

### 4.4. Cambio de identidad

Una modificación significativa puede plantear dudas sobre la continuidad de un elemento.

Si una definición se precisa sin cambiar su extensión, puede conservarse la identidad de referencia.

Si se sustituye por otra que modifica sustancialmente los objetos incluidos, deberá examinarse si corresponde a una revisión, una especialización o un concepto diferente.

El sistema deberá permitir conservar los antecedentes durante esa decisión.

## 5. Ejemplo longitudinal de identidad

Un estudiante comienza utilizando el término «ancho de banda» en un curso de señales.

Posteriormente lo encuentra en una conversación sobre redes de computadoras.

En el primer contexto puede referirse a una extensión de frecuencias medida en hercios.

En el segundo puede utilizarse coloquialmente para referirse a una capacidad de transmisión expresada en bits por segundo.

Las dos magnitudes poden estar relacionadas dentro de determinados modelos de comunicaciones.

Su relación no establece una identidad dimensional.

Una integración automática podría producir una afirmación incorrecta.

La plataforma debería poder conservar ambos significados, identificar la relación potencial y permitir que el estudiante examine las condiciones mediante las cuales una magnitud interviene en la determinación de otra.

La distinción constituye, por sí misma, una oportunidad de aprendizaje.

## 6. Relaciones conceptuales

Se propone el siguiente vocabulario inicial.

| Relación | Significado |
|---|---|
| Pertenece a | Participa en una colección o clasificación determinada. |
| Contiene | Incluye otro elemento dentro de una estructura. |
| Precede a | Aparece antes dentro de una secuencia. |
| Requiere | Constituye una condición necesaria dentro del contexto declarado. |
| Facilita | Puede favorecer una actividad sin constituir necesariamente un requisito. |
| Se deriva de | Se obtiene mediante determinados pasos a partir de otras expresiones o principios. |
| Se justifica mediante | Posee un argumento o fundamento asociado. |
| Se define mediante | Utiliza otros conceptos para establecer su significado. |
| Es equivalente a | Conserva una correspondencia definida bajo condiciones explícitas. |
| Generaliza | Extiende un resultado o concepto a un ámbito mayor. |
| Especializa | Restringe un resultado o concepto a un ámbito menor. |
| Se aplica en | Participa en una utilización identificable. |
| Representa | Expresa o modela determinado objeto o significado. |
| Comparte una estructura con | Posee correspondencias estructurales relevantes con otro elemento. |
| Es análogo a | Permite establecer una analogía delimitada. |
| Contradice | Resulta incompatible con otra afirmación respecto de un marco compartido. |
| Cuestiona | Introduce una objeción cuya resolución permanece abierta. |
| Sustituye | Adopta una función anteriormente desempeñada por otro elemento. |
| Corrige | Modifica un contenido identificado como problemático. |
| Tiene como condición | Depende de una circunstancia para su validez o utilización. |
| Abre una pregunta | Da origen a una incertidumbre o investigación adicional. |
| Permite intentar | Contribuye a crear una posibilidad de actuación. |

El vocabulario podrá ampliarse cuando aparezcan necesidades suficientemente diferenciadas.

## 7. Propiedades de las relaciones

### 7.1. Dirección

Algunas relaciones poseen una dirección conceptual relevante.

Si A se deriva de B, la afirmación inversa requiere una justificación independiente.

### 7.2. Simetría

Una equivalencia correctamente delimitada puede admitir una interpretación simétrica.

Una relación de prerrequisito generalmente no posee esa propiedad.

### 7.3. Transitividad

La transitividad deberá justificarse para cada relación.

Si A facilita B y B facilita C, desconocemos en qué medida A facilita directamente C.

Si A precede a B y B precede a C dentro de una misma secuencia ordenada, puede conservarse una relación de precedencia transitiva.

Las condiciones de la relación son importantes.

### 7.4. Contexto

Una relación puede ser válida para un propósito y carecer de relevancia para otro.

Cálculo integral puede constituir un fundamento necesario para desarrollar determinadas demostraciones de probabilidad continua.

Una introducción intuitiva a la probabilidad puede realizarse mediante actividades que todavía no requieren ese conocimiento.

### 7.5. Procedencia

Una relación puede proceder de una fuente, de una decisión personal, de una sugerencia automática o de una inferencia del sistema.

Su procedencia deberá conservarse cuando resulte importante para evaluarla.

### 7.6. Estado de aceptación

Una relación propuesta por una IA podrá permanecer como candidata.

Una relación aceptada dentro de una organización personal puede seguir sometida a discusión desde el punto de vista científico.

La aceptación de una propuesta y la validez de su contenido deberán distinguirse.

## 8. Prerrequisitos absolutos y relativos

El término prerrequisito puede ocultar dificultades importantes.

Imaginemos que una persona desea aprender electromagnetismo.

¿Qué necesita conocer previamente?

La respuesta dependerá de aquello que quiera conseguir.

| Objetivo | Fundamentos potencialmente relevantes |
|---|---|
| Desarrollar una intuición elemental | Interacciones, campos y representaciones espaciales básicas. |
| Resolver ejercicios introductorios | Álgebra, vectores y procedimientos del curso. |
| Comprender formulaciones diferenciales | Cálculo vectorial y operadores diferenciales. |
| Desarrollar simulaciones | Métodos numéricos, programación y modelamiento. |
| Investigar determinado problema | Fundamentos especializados dependientes de la pregunta. |

Decir que una disciplina completa requiere otra disciplina completa puede generar restricciones innecesarias.

Se propone distinguir las siguientes categorías.

- Prerrequisito lógico.
- Prerrequisito matemático.
- Prerrequisito operativo.
- Prerrequisito pedagógico recomendado.
- Requisito institucional.
- Conocimiento facilitador.
- Conocimiento adquirible durante la actividad.

Cada relación deberá indicar el objetivo respecto del cual se formula.

## 9. Representación formal auxiliar

Sea una colección de elementos intelectuales:

\[
V=\{v_1,v_2,\ldots,v_n\}
\]

Podemos representar una relación contextualizada mediante una expresión de la forma:

\[
r=(u,\tau,v,c,p,s)
\]

Donde:

- \(u\) y \(v\) son los elementos relacionados.
- \(\tau\) identifica el tipo de relación.
- \(c\) representa sus condiciones o contexto.
- \(p\) identifica su procedencia.
- \(s\) representa su estado de revisión o aceptación.

Una representación del dominio podrá contener una colección de relaciones:

\[
G=(V,R)
\]

Esta formalización permite razonar sobre un grafo con relaciones diferenciadas.

Sin embargo, determinadas afirmaciones requerirán expresar conjuntamente varios elementos.

Por ejemplo, una conclusión puede depender de tres supuestos simultáneos.

Representarla mediante tres aristas independientes podría perder el significado de la conjunción.

En esos casos podrán considerarse relaciones de mayor aridad, objetos intermedios o representaciones explícitas del argumento.

La decisión técnica corresponderá al modelo de información.

## 10. Conocimiento incorrecto y posiciones personales

Una plataforma orientada al aprendizaje deberá poder conservar ideas incorrectas.

Supongamos que un estudiante escribe:

> Toda función continua es diferenciable.

La afirmación puede conservarse como una interpretación personal histórica.

Posteriormente el estudiante identifica la función:

\[
f(x)=|x|
\]

Esta función es continua en \(x=0\) y no es diferenciable en ese punto.

El contraejemplo permite cuestionar la afirmación original.

La plataforma deberá poder representar los siguientes hechos.

1. La afirmación fue escrita.
2. El estudiante pudo haberla considerado correcta.
3. El contraejemplo fue identificado.
4. La interpretación fue revisada.
5. La afirmación dejó de utilizarse como fundamento vigente.
6. Determinados documentos anteriores podrían depender de ella.
7. La capacidad de reconocer el error podrá examinarse mediante actividades adicionales.

La coexistencia de una afirmación histórica y su corrección no constituye una contradicción del sistema cuando se conserva su contexto temporal y su posición de aceptación.

## 11. El problema de la verdad y la autoridad

Una fuente académica puede contener errores.

Un profesor puede utilizar una convención distinta.

Un estudiante puede producir una demostración válida desconocida por el evaluador.

Una inteligencia artificial puede formular una crítica incorrecta.

La plataforma deberá permitir examinar afirmaciones mediante distintos tipos de respaldo.

- Definición adoptada.
- Argumento lógico.
- Demostración formal.
- Evidencia experimental.
- Reproducción computacional.
- Referencia bibliográfica.
- Revisión especializada.
- Observación personal.
- Hipótesis pendiente.

El tipo de respaldo adecuado dependerá de la naturaleza de la afirmación.

Una simulación numérica puede aportar información sobre determinados casos sin demostrar una propiedad universal.

Una demostración matemática puede establecer una propiedad de un modelo sin asegurar que dicho modelo represente adecuadamente un fenómeno físico.

## 12. Granularidad del conocimiento

Una dificultad central consiste en determinar cuál debería ser la unidad mínima del modelo.

Podríamos representar una página completa.

También podríamos representar cada párrafo, afirmación, ecuación, símbolo o paso de una demostración.

Una granularidad elevada puede facilitar determinadas comparaciones y aumentar considerablemente el número de elementos que deben gestionarse.

Una granularidad reducida puede simplificar la navegación y ocultar dependencias importantes.

Se propone aplicar un criterio de utilidad conceptual.

Un elemento justificará una identidad independiente cuando resulte importante realizar alguna de las siguientes operaciones sobre él.

- Referenciarlo de manera estable.
- Comparar sus modificaciones.
- Asociar una fuente específica.
- Formular una objeción.
- Establecer una dependencia.
- Utilizarlo en varios contextos.
- Relacionarlo con una actividad.
- Conservar una interpretación histórica.
- Examinar las consecuencias de un cambio.

La posibilidad técnica de fragmentar contenido carece de valor suficiente para justificar por sí sola una mayor granularidad.

## 13. Invariantes conceptuales propuestos

| Identificador | Propiedad |
|---|---|
| INV-0001 | La coincidencia de nombres no establece identidad conceptual. |
| INV-0002 | Una representación puede expresar varios conceptos. |
| INV-0003 | Un concepto puede disponer de varias representaciones. |
| INV-0004 | Toda equivalencia relevante debe conservar el alcance bajo el que se considera válida. |
| INV-0005 | La pertenencia a una estructura no implica dominio del contenido. |
| INV-0006 | Una relación propuesta puede distinguirse de una relación aceptada. |
| INV-0007 | La aceptación personal no determina por sí sola la validez científica. |
| INV-0008 | La secuencia de presentación no determina automáticamente una dependencia lógica. |
| INV-0009 | Una afirmación histórica puede conservarse aunque haya sido corregida. |
| INV-0010 | Una modificación de representación no obliga a modificar una capacidad observada. |

Estos invariantes deberán examinarse contra los casos de referencia antes de adoptarse formalmente como restricciones de implementación.

## 14. Preguntas pendientes

- ¿Cuándo una relación conceptual requiere identidad propia?
- ¿Qué criterios permitirían distinguir una especialización de una modificación de significado?
- ¿Cómo representar adecuadamente convenciones parcialmente equivalentes?
- ¿Qué grado de granularidad necesita cada disciplina?
- ¿Cómo conservar interpretaciones incompatibles sin producir una representación incoherente?
- ¿Cómo representar conocimientos procedimentales que resultan difíciles de expresar mediante afirmaciones?
- ¿Qué parte de estas decisiones debe controlar el estudiante y qué parte puede inferirse automáticamente?

Estas cuestiones deberán continuar desarrollándose conforme aparezcan casos de utilización y requisitos concretos.

<!-- FIN DE ARCHIVO 01_FOUNDATIONS/knowledge/KNOWLEDGE_MODEL.md -->

---

Original [01_FOUNDATIONS/knowledge/KNOWLEDGE_ORGANIZATION.md](../../01_FOUNDATIONS/knowledge/KNOWLEDGE_ORGANIZATION.md)

<!-- INICIO DE ARCHIVO 01_FOUNDATIONS/knowledge/KNOWLEDGE_ORGANIZATION.md -->

# Organización del conocimiento y pensamiento estructurado

| Campo | Valor |
|---|---|
| Identificador | `UMF-KNOWLEDGE-ORGANIZATION` |
| Versión documental | 0.1 |
| Estado | `PROPOSED` |
| Fases relacionadas | A02, A03 y A04 |
| Referencia | Capítulos 12 a 16 y 20 de la memoria fundacional |

## 1. La estructura como resultado de una actividad intelectual

Consideremos a una persona que abre por primera vez un libro universitario.

Antes de leer el primer capítulo puede examinar el índice.

En unos minutos consigue identificar cuáles son los grandes problemas que abordará el libro, qué conceptos se presentan inicialmente, qué temas se desarrollan posteriormente y qué aplicaciones aparecen al final.

El índice proporciona una orientación que sería considerablemente más difícil obtener examinando cientos de páginas sin una organización previa.

Sin embargo, el índice también contiene decisiones intelectuales.

Alguien tuvo que determinar qué conocimientos merecían un capítulo independiente, qué elementos debían agruparse, qué dependencias resultaban importantes y qué profundidad era adecuada para sus lectores.

Esa actividad constituye una de las motivaciones fundamentales de U-MindFlow.

El estudiante debería poder beneficiarse de estructuras elaboradas por otras personas y desarrollar progresivamente la capacidad de construir, examinar y modificar estructuras propias.

## 2. Qué entendemos por estructura

Una estructura de conocimiento es una organización de elementos y relaciones construida conforme a determinados criterios y propósitos.

Puede incluir:

- Selección de elementos.
- Agrupación.
- Jerarquización.
- Secuenciación.
- Dependencias.
- Relaciones transversales.
- Niveles de profundidad.
- Exclusiones.
- Criterios de extensión.
- Formas de representación.

Una colección de elementos adquiere una estructura útil cuando su organización permite realizar alguna actividad con mayor orientación, precisión o comprensión.

## 3. Tres aprendizajes relacionados

Supongamos que una persona debe estudiar un sistema de comunicaciones y dispone de cinco fuentes.

Después de varias sesiones produce un documento organizado.

Podemos formular tres preguntas diferentes.

### 3.1. Aprendizaje del contenido

¿Qué comprende ahora sobre el sistema de comunicaciones?

Podríamos pedirle que explique sus componentes, interprete sus relaciones o analice el comportamiento del sistema bajo determinadas condiciones.

### 3.2. Aprendizaje de la estructura

¿Comprende por qué el documento está organizado de esa manera?

Podríamos pedirle que justifique la posición de determinados temas, identifique dependencias o explique qué parte de la organización cambiaría para otro destinatario.

### 3.3. Aprendizaje del proceso de estructuración

¿Es capaz de construir una organización adecuada cuando recibe materiales sobre un dominio diferente?

Podríamos proporcionarle fuentes nuevas y observar cómo identifica los conceptos centrales, selecciona criterios, reconoce incertidumbres y revisa su propuesta inicial.

Los resultados de las tres actividades podrían ser diferentes.

La plataforma deberá poder contribuir a ellas sin utilizar el éxito de una como demostración automática de las demás.

## 4. La dependencia entre estructura y propósito

Supongamos que deseamos organizar conocimientos sobre sistemas de comunicaciones.

Una primera estructura podría seguir la trayectoria de una señal.

1. Fuente.
2. Representación.
3. Codificación.
4. Transmisión.
5. Canal.
6. Recepción.
7. Recuperación de la información.

Una segunda estructura podría organizarse por recursos y restricciones.

1. Potencia.
2. Ancho de banda.
3. Ruido.
4. Interferencia.
5. Complejidad.
6. Retardo.
7. Fiabilidad.

Una tercera podría organizarse alrededor de decisiones de ingeniería.

1. Requisitos del servicio.
2. Selección del medio.
3. Arquitectura.
4. Selección de técnicas de transmisión.
5. Dimensionamiento.
6. Verificación.
7. Operación.

Las tres estructuras pueden resultar útiles.

La primera favorece una explicación funcional.

La segunda permite examinar compromisos entre recursos.

La tercera orienta un proceso de diseño.

La evaluación de una estructura debe considerar qué actividad pretende facilitar.

## 5. Perspectivas de organización personal

La memoria fundacional considera múltiples perspectivas.

| Perspectiva | Pregunta que facilita |
|---|---|
| Disciplinas | ¿En qué áreas se distribuye mi formación? |
| Cursos | ¿Qué he estudiado en cada asignatura? |
| Conceptos | ¿Qué ideas aparecen en distintos contextos? |
| Capacidades | ¿Qué actividades puedo realizar? |
| Proyectos | ¿Qué conocimientos participan en mis construcciones? |
| Objetivos profesionales | ¿Qué formación contribuye a mis objetivos futuros? |
| Problemas | ¿Qué recursos puedo movilizar para resolver una dificultad? |
| Preguntas | ¿Qué incertidumbres organizan actualmente mi exploración? |
| Tiempo | ¿Cómo ha evolucionado mi formación? |
| Relaciones | ¿Qué conexiones existen entre conocimientos? |
| Evidencia | ¿Qué capacidades cuentan con respaldo observable? |
| Intereses | ¿Qué territorios deseo explorar? |

Se deberá admitir que un estudiante comience utilizando únicamente una de estas perspectivas.

La ausencia de otras clasificaciones no constituirá una deficiencia.

## 6. Primera experiencia de organización

Imaginemos que una persona instala U-MindFlow y decide crear su primer curso.

El curso se denomina «Señales y Sistemas».

En la perspectiva de cursos existe inicialmente un único elemento.

El estudiante todavía no necesita crear una carrera completa, una universidad, un plan curricular ni una red de relaciones.

Puede comenzar a trabajar dentro del curso.

Después crea una estructura preliminar.

1. Representación de señales.
2. Sistemas.
3. Convolución.
4. Representaciones frecuenciales.
5. Muestreo.

Dentro de cada sección incorpora documentos, preguntas o actividades.

Semanas después crea un curso de «Comunicaciones Digitales».

La perspectiva de cursos contiene ahora dos elementos.

Es posible que existan relaciones entre sus contenidos.

La mera existencia de dos cursos no obliga al sistema a establecer una conexión entre ellos.

La plataforma podrá identificar relaciones candidatas utilizando sus materiales y ofrecerlas cuando exista una justificación suficientemente informativa.

## 7. Relaciones entre niveles de organización

Consideremos dos cursos, tres secciones y un concepto compartido.

```mermaid
flowchart TD
    A["Señales y Sistemas"]
    B["Comunicaciones Digitales"]
    C["Representación frecuencial"]
    D["Muestreo"]
    E["Modulación"]
    F["Transformada de Fourier"]

    A --> C
    A --> D
    B --> E
    C --> F
    E --> F
```

El diagrama conserva distintos niveles de organización.

La existencia de una relación entre la transformada de Fourier y una sección de modulación puede justificar mostrar una conexión agregada entre ambos cursos.

Sin embargo, la conexión agregada debe poder explicarse.

El estudiante debería poder descubrir qué contenidos concretos la originan y qué limitaciones posee.

## 8. El problema de la escala

Una representación general de toda la formación universitaria podría contener miles de conceptos y decenas de miles de relaciones.

Mostrar simultáneamente todos esos elementos dificultaría identificar qué resulta relevante para la actividad actual.

La plataforma deberá poder distinguir entre la riqueza de la representación disponible y la cantidad de información que conviene presentar.

Se considerarán mecanismos como los siguientes.

- Selección de perspectivas.
- Agregación.
- Expansión progresiva.
- Filtros.
- Búsqueda.
- Selección de relaciones.
- Navegación por contexto.
- Presentación de antecedentes.
- Límites temporales.
- Selección de objetivos.
- Comparación de alternativas.

El diseño visual concreto corresponderá a `04_DESIGN/`.

## 9. Árboles, grafos y otras representaciones

### 9.1. Árboles

Un árbol puede resultar adecuado para representar una jerarquía de contenidos en la que cada elemento tenga una relación principal de subordinación dentro de esa vista.

Puede facilitar la lectura de un índice y la navegación desde elementos generales hacia contenidos específicos.

Sin embargo, un conocimiento utilizado en varios contextos puede requerir referencias adicionales.

### 9.2. Grafos

Un grafo permite representar relaciones múltiples entre elementos.

Puede utilizarse para explorar dependencias, correspondencias, aplicaciones y conexiones entre estructuras.

Su utilidad dependerá de la calidad de las relaciones y de la posibilidad de interpretarlas.

### 9.3. Secuencias

Una secuencia permite organizar una experiencia de aprendizaje o una explicación progresiva.

El hecho de que un elemento aparezca antes que otro puede responder a una decisión pedagógica.

### 9.4. Matrices

Una matriz puede facilitar la comparación entre cursos y capacidades, entre fuentes y afirmaciones o entre objetivos y conocimientos relevantes.

### 9.5. Representaciones temporales

Una línea temporal puede facilitar la recuperación de acontecimientos, preguntas, actividades y revisiones.

Cada representación proporciona acceso a determinadas relaciones.

La elección dependerá de la actividad que se desea facilitar.

## 10. Modelo auxiliar de perspectiva

Sea \(U\) una colección de elementos identificables.

Una perspectiva puede representarse provisionalmente mediante:

\[
P=(S,C,R,O,L)
\]

Donde:

- \(S\) representa la selección de elementos pertinentes.
- \(C\) representa los criterios de clasificación.
- \(R\) representa las relaciones relevantes.
- \(O\) representa las reglas de organización y presentación.
- \(L\) representa el nivel de detalle.

Dos perspectivas podrán utilizar conjuntos parcialmente coincidentes.

\[
S_1 \cap S_2 \neq \varnothing
\]

La pertenencia de un elemento a ambas selecciones permite compartir su referencia sin exigir una duplicación de contenido.

Cuando las dos perspectivas necesiten interpretaciones distintas de un elemento, deberá conservarse qué parte es común y qué parte depende del contexto.

### 10.1. Perspectivas y versiones

Una perspectiva puede cambiar con el tiempo.

\[
P(t_1) \neq P(t_2)
\]

El cambio puede afectar únicamente a la clasificación.

También puede introducir nuevas relaciones o modificar el propósito de la organización.

La conservación histórica deberá permitir determinar qué organización utilizaba el estudiante en un momento anterior.

### 10.2. Clasificación retrospectiva

Una persona puede crear hoy una perspectiva profesional y aplicarla a materiales de años anteriores.

La vista resultante será una interpretación retrospectiva.

Deberá distinguirse de una reconstrucción de las perspectivas que existían efectivamente en aquel momento.

## 11. Criterios para examinar una estructura

Se proponen los siguientes criterios de trabajo.

| Criterio | Pregunta de revisión |
|---|---|
| Propósito | ¿Qué actividad debe facilitar? |
| Cobertura | ¿Incluye los elementos relevantes para ese propósito? |
| Coherencia | ¿Los criterios de organización se aplican de manera comprensible? |
| Dependencias | ¿Permite reconocer fundamentos y relaciones necesarios? |
| Granularidad | ¿El nivel de detalle corresponde a la actividad? |
| Navegabilidad | ¿Es posible localizar y recuperar elementos pertinentes? |
| Explicabilidad | ¿Pueden justificarse las decisiones de organización? |
| Flexibilidad | ¿Puede modificarse sin destruir innecesariamente el trabajo anterior? |
| Perspectivas alternativas | ¿Admite otras formas legítimas de examinar el mismo material? |
| Dificultades visibles | ¿Permite identificar huecos, inconsistencias o supuestos relevantes? |

Estos criterios no deberán combinarse automáticamente en una puntuación única.

La estructura más adecuada para una lectura introductoria puede resultar insuficiente para una revisión exhaustiva de investigación.

## 12. Cómo se construye una estructura

Se propone analizar la actividad de estructuración mediante las siguientes operaciones.

### 12.1. Delimitar

Determinar qué problema se desea abordar, quién utilizará la estructura y qué profundidad se necesita.

### 12.2. Explorar

Examinar materiales, reconocer vocabulario, identificar fuentes y detectar las grandes divisiones del dominio.

### 12.3. Identificar elementos

Distinguir conceptos, fenómenos, procedimientos, preguntas, recursos y aplicaciones.

### 12.4. Diferenciar funciones

Reconocer qué elementos cumplen funciones de fundamento, explicación, ejemplo, aplicación, restricción o evaluación.

### 12.5. Agrupar

Seleccionar criterios que permitan construir conjuntos significativos.

### 12.6. Relacionar

Identificar dependencias, analogías, correspondencias, diferencias y relaciones de aplicación.

### 12.7. Ordenar

Determinar una secuencia adecuada al propósito.

### 12.8. Examinar alternativas

Construir o comparar organizaciones diferentes.

### 12.9. Justificar

Explicar por qué se ha elegido una organización y qué compromisos introduce.

### 12.10. Revisar

Modificar la estructura cuando aparece información nueva o se identifica una limitación.

Estas operaciones pueden repetirse en distintos órdenes.

Una nueva fuente puede obligar a revisar la delimitación inicial.

Una dificultad para justificar una relación puede revelar un problema de comprensión.

## 13. Modalidades de construcción

| Modalidad | Responsabilidad principal del estudiante |
|---|---|
| Estructura proporcionada | Interpretar, recorrer y cuestionar la organización recibida. |
| Estructura sugerida | Examinar y adaptar una propuesta inicial. |
| Estructura colaborativa | Participar en decisiones compartidas con otra persona o una IA. |
| Estructura guiada | Construir mediante preguntas y criterios orientadores. |
| Estructura independiente | Seleccionar y justificar sus propios criterios. |
| Reconstrucción | Recuperar una organización después de haber trabajado con ella. |
| Reestructuración | Transformar una organización para un propósito diferente. |

La selección de una modalidad deberá considerar la experiencia previa y el objetivo.

Se evitará asumir que la construcción completamente independiente resulte siempre la modalidad educativa más adecuada.

## 14. Ejemplo de intervención progresiva

Un estudiante recibe cinco documentos sobre una tecnología desconocida.

### Primera etapa

Solicita orientación inicial.

La plataforma identifica los grandes temas presentes y señala qué fuentes se han podido examinar.

### Segunda etapa

El estudiante propone una primera agrupación.

La plataforma permite comparar los criterios utilizados y señala elementos que podrían pertenecer a varios grupos.

### Tercera etapa

El estudiante modifica la estructura y explica por qué considera conveniente separar los fundamentos de las aplicaciones.

### Cuarta etapa

Aparece una fuente adicional que utiliza una clasificación incompatible con la anterior.

El estudiante debe decidir si modifica su estructura, conserva ambas perspectivas o cuestiona el criterio de la fuente.

### Quinta etapa

Se introduce un problema distinto y se observa qué parte del procedimiento de estructuración puede utilizar nuevamente.

Las cinco etapas no constituyen una secuencia obligatoria del producto.

Permiten identificar intervenciones cuya contribución deberá estudiarse.

## 15. La diferencia entre organización y apariencia de organización

Una representación puede resultar visualmente ordenada y conservar problemas conceptuales.

Un índice puede agrupar contenidos mediante criterios incompatibles.

Un grafo puede mostrar numerosas conexiones superficiales.

Una jerarquía puede ocultar dependencias circulares.

Una lista muy detallada puede impedir reconocer cuáles son las ideas centrales.

La evaluación deberá considerar la utilidad de la organización y las razones que la sostienen.

La cantidad de nodos, el número de niveles y la densidad de enlaces carecen de interpretación educativa suficiente por sí solos.

## 16. La capacidad de abandonar una estructura

Una persona puede desarrollar una organización que resulte útil durante determinado período y descubrir posteriormente que limita su comprensión.

La plataforma deberá permitir modificarla sin tratar necesariamente esa modificación como una pérdida.

Por ejemplo, un estudiante puede comenzar organizando sus conocimientos mediante cursos porque esa es la estructura que conoce.

Al iniciar una investigación podría reorganizarlos alrededor de problemas y preguntas.

La capacidad de reconocer que una estructura ha dejado de resultar adecuada puede constituir una manifestación relevante de desarrollo intelectual.

## 17. Hipótesis de investigación

H01 examinará si la participación en la construcción y revisión de estructuras contribuye a desarrollar capacidades transferibles de estructuración.

H04 examinará si determinadas representaciones relacionales facilitan el descubrimiento y utilización de conexiones justificadas.

Entre las explicaciones alternativas deberán considerarse las siguientes.

- Mayor tiempo dedicado al material.
- Mayor familiaridad con las fuentes.
- Práctica adicional de recuperación.
- Novedad visual.
- Familiaridad con la interfaz.
- Diferencias de conocimientos previos.

El desarrollo de estas hipótesis corresponderá a `08_RESEARCH/`.

## 18. Invariantes conceptuales propuestos

- INV-0011. Un elemento puede pertenecer a varias perspectivas.
- INV-0012. La eliminación de una ubicación no implica necesariamente la eliminación del elemento.
- INV-0013. Una organización puede cambiar sin modificar el contenido referenciado.
- INV-0014. Una relación agregada debe permitir recuperar sus fundamentos cuando se presente como una conexión justificada.
- INV-0015. Una clasificación retrospectiva debe distinguirse de una estructura histórica.
- INV-0016. La cantidad de relaciones no constituye por sí sola una medida de comprensión.
- INV-0017. Una estructura generada por el sistema no demuestra la capacidad del estudiante para construirla.

<!-- FIN DE ARCHIVO 01_FOUNDATIONS/knowledge/KNOWLEDGE_ORGANIZATION.md -->

---

Original [01_FOUNDATIONS/learning/ASSISTANCE_AND_AUTONOMY.md](../../01_FOUNDATIONS/learning/ASSISTANCE_AND_AUTONOMY.md)

<!-- INICIO DE ARCHIVO 01_FOUNDATIONS/learning/ASSISTANCE_AND_AUTONOMY.md -->

# Asistencia, esfuerzo y autonomía intelectual

| Campo | Valor |
|---|---|
| Identificador | `UMF-ASSISTANCE-AND-AUTONOMY` |
| Versión documental | 0.1 |
| Estado | `PROPOSED` |
| Fases relacionadas | A02, A04, A09 y A10 |

## 1. Una contradicción potencial del producto

U-MindFlow aspira a proporcionar asistencia de gran calidad.

Puede ayudar al estudiante a estructurar contenidos, localizar materiales, generar preguntas, identificar dificultades, comparar alternativas y decidir qué estudiar.

Si todas estas operaciones fueran realizadas permanentemente por la plataforma, aparecería una dificultad.

El estudiante podría llegar a utilizar un entorno extraordinariamente eficiente y conservar una capacidad limitada para dirigir su aprendizaje cuando ese entorno dejara de estar disponible.

La posibilidad de introducir dependencia mediante una herramienta diseñada para favorecer la autonomía deberá examinarse desde los fundamentos.

## 2. Qué entendemos por autonomía

Se adopta una definición de trabajo según la cual la autonomía intelectual comprende la capacidad de dirigir, regular, examinar y modificar la propia actividad de aprendizaje.

Puede manifestarse mediante decisiones como las siguientes.

- Formular objetivos.
- Identificar conocimientos necesarios.
- Seleccionar fuentes.
- Evaluar la calidad de una explicación.
- Formular preguntas.
- Elegir una estrategia.
- Reconocer dificultades.
- Solicitar ayuda pertinente.
- Examinar el resultado de una intervención.
- Cambiar de método.
- Determinar cuándo una explicación es suficiente para el propósito actual.
- Reconocer cuándo conviene abandonar una línea de trabajo.

La autonomía puede desarrollarse de manera diferente en cada una de estas actividades.

## 3. Independencia y autonomía

Consideremos dos estudiantes.

El primero dedica dos horas a intentar resolver un problema sin consultar recursos.

Repite el mismo procedimiento pese a obtener resultados incompatibles y termina abandonando la actividad.

El segundo identifica una dificultad específica relacionada con una propiedad matemática, consulta una referencia, comprueba su aplicabilidad y regresa al problema original.

Ambos han utilizado estrategias diferentes.

El primer estudiante ha trabajado durante más tiempo sin asistencia externa.

El segundo puede haber demostrado una mayor capacidad para identificar y regular su dificultad.

El proyecto deberá distinguir la independencia respecto de determinados apoyos de la autonomía para dirigir una actividad.

## 4. Dimensiones de autonomía

| Dimensión | Manifestación posible |
|---|---|
| Formulación de objetivos | Determina qué desea conseguir y por qué. |
| Planificación | Selecciona una secuencia razonable de actividades. |
| Selección de recursos | Identifica fuentes y herramientas pertinentes. |
| Estructuración | Organiza información de acuerdo con un propósito. |
| Supervisión | Reconoce cuándo una estrategia deja de funcionar. |
| Diagnóstico propio | Formula hipótesis sobre sus dificultades. |
| Solicitud de ayuda | Identifica qué información necesita obtener. |
| Evaluación | Examina la validez de respuestas y recomendaciones. |
| Regulación | Modifica su actuación conforme obtiene información. |
| Revisión de objetivos | Reconoce cuándo conviene cambiar una finalidad inicial. |

Un avance en una dimensión puede coexistir con dependencia en otra.

## 5. Tipos de asistencia

La asistencia puede clasificarse según su función.

| Tipo | Contribución |
|---|---|
| Orientación | Ayudar a localizar un punto de partida. |
| Clarificación | Precisar un enunciado o término. |
| Recuperación | Facilitar el acceso a un material anterior. |
| Pregunta orientadora | Invitar a examinar una relación o supuesto. |
| Localización | Señalar una región del procedimiento que requiere revisión. |
| Pista conceptual | Recordar un fundamento pertinente. |
| Pista operativa | Indicar una acción concreta. |
| Analogía | Proporcionar una correspondencia explicativa. |
| Ejemplo relacionado | Mostrar una situación comparable. |
| Desarrollo parcial | Resolver parte del procedimiento. |
| Solución completa | Proporcionar el resultado y su desarrollo. |
| Crítica | Identificar posibles debilidades del razonamiento. |
| Verificación | Comprobar determinados aspectos de una respuesta. |
| Automatización | Ejecutar una operación delegada. |

Estas categorías permiten examinar qué actividad conserva el estudiante después de recibir la intervención.

## 6. Grado de asistencia

La memoria fundacional propone una secuencia orientativa.

1. Permitir el intento independiente.
2. Indicar si el procedimiento parece avanzar adecuadamente.
3. Formular una pregunta orientadora.
4. Señalar dónde podría encontrarse el error.
5. Proporcionar una pista conceptual.
6. Mostrar un problema relacionado.
7. Desarrollar parcialmente el procedimiento.
8. Explicar la solución completa.

La secuencia resulta útil para diseñar modalidades de interacción.

Sin embargo, el grado de información revelada puede depender de la tarea.

Una pregunta aparentemente breve puede contener la idea decisiva de una demostración.

Una explicación extensa puede limitarse a aclarar una convención que el estudiante necesitaba conocer.

La clasificación deberá considerar el contenido de la intervención y la actividad que todavía queda bajo responsabilidad de la persona.

## 7. Momento de la intervención

La asistencia puede producirse en momentos diferentes.

- Antes de iniciar una actividad.
- Durante la interpretación del problema.
- Después de un primer intento.
- Durante un bloqueo.
- Después de una respuesta completa.
- Durante una revisión.
- Después de una comprobación diferida.

El momento de la intervención puede modificar el significado de la actividad.

Si se revela una solución antes de que el estudiante formule su propio procedimiento, será difícil utilizar la actuación posterior como evidencia de generación independiente de esa estrategia.

La plataforma deberá distinguir las actividades realizadas antes y después de recibir apoyo.

## 8. Papeles de la inteligencia artificial

Se consideran inicialmente los siguientes papeles funcionales.

| Papel | Responsabilidad |
|---|---|
| Profesor | Desarrollar explicaciones y fundamentos. |
| Tutor | Orientar mediante preguntas y apoyos graduados. |
| Examinador | Presentar actividades bajo condiciones declaradas. |
| Crítico | Buscar debilidades y supuestos omitidos. |
| Investigador colaborativo | Explorar preguntas, alternativas e hipótesis. |
| Compañero | Participar en una construcción compartida. |
| Alumno | Solicitar explicaciones y formular dudas. |
| Revisor | Examinar procedimientos o materiales existentes. |
| Oponente | Presentar objeciones o interpretaciones alternativas. |
| Evaluador oral | Desarrollar una interacción de sustentación. |
| Organizador | Proponer estructuras y relaciones. |
| Editor | Formular modificaciones identificables sobre materiales. |

El cambio de papel deberá considerar las consecuencias sobre la evaluación.

Un agente que primero proporciona una solución y después evalúa su reproducción dispone de un contexto diferente al de un examinador que presenta una tarea nueva.

## 9. El intento como objeto de análisis

### 9.1. Qué constituye un intento

Un intento puede comenzar antes de que aparezca una respuesta formal.

Puede incluir actividades como identificar datos, analizar un enunciado, formular una hipótesis, seleccionar una propiedad o reconocer una dificultad.

El intento puede finalizar con una solución correcta, un resultado incorrecto, una pregunta, una solicitud de ayuda o una decisión de abandonar.

El sistema únicamente podrá observar las manifestaciones que se hayan registrado o declarado.

### 9.2. Componentes informativos de un intento

- Interpretación inicial.
- Objetivo.
- Estrategia propuesta.
- Supuestos.
- Operaciones realizadas.
- Resultados intermedios.
- Comprobaciones.
- Cambios de estrategia.
- Dificultad identificada.
- Solicitud de asistencia.
- Resultado.
- Reflexión posterior.

La recopilación de estos componentes deberá evitar imponer una documentación exhaustiva de cada acción.

### 9.3. Intentos de valor diferente

Consideremos tres situaciones.

En la primera, el estudiante envía repetidamente respuestas aleatorias.

En la segunda, identifica una propiedad pertinente, desarrolla parte del procedimiento y reconoce que desconoce una condición necesaria.

En la tercera, obtiene un resultado incorrecto, identifica la fuente del error y modifica su estrategia.

Las tres situaciones pueden generar el mismo número de intentos registrados.

Su valor informativo respecto del aprendizaje es diferente.

## 10. El esfuerzo y sus límites de observación

El esfuerzo intelectual no puede medirse directamente mediante indicadores superficiales de utilización.

Una respuesta corta puede haber requerido una reflexión considerable.

Una respuesta extensa puede haberse generado automáticamente.

Un estudiante puede permanecer varios minutos sin interactuar mientras desarrolla un razonamiento en papel.

Otro puede dejar la aplicación abierta mientras realiza una actividad diferente.

Se evitará considerar los siguientes indicadores como medidas suficientes de esfuerzo.

- Número de caracteres.
- Tiempo de permanencia.
- Número de clics.
- Cantidad de intentos.
- Número de páginas.
- Frecuencia de escritura.
- Medio utilizado.
- Ausencia de solicitudes de ayuda.

Estas señales podrán resultar útiles para determinados análisis de interacción.

Su interpretación educativa requerirá información adicional.

## 11. Esfuerzo productivo y esfuerzo innecesario

Una actividad exigente puede contribuir al aprendizaje.

También puede reflejar dificultades evitables.

La plataforma deberá considerar qué parte del esfuerzo participa en el objetivo intelectual.

| Actividad | Posible valor formativo | Posible carga instrumental |
|---|---|---|
| Elaborar un índice | Comparar dependencias y criterios. | Renumerar manualmente apartados. |
| Escribir una ecuación | Reconstruir una relación. | Corregir repetidamente un problema de formato. |
| Consultar fuentes | Examinar argumentos y procedencia. | Localizar archivos mal organizados. |
| Resolver un ejercicio | Desarrollar una estrategia. | Reintroducir datos por un fallo de interfaz. |
| Revisar versiones | Analizar un cambio conceptual. | Comparar manualmente documentos casi idénticos. |

La clasificación dependerá del propósito de la sesión.

## 12. Solicitud de ayuda

Solicitar ayuda puede constituir una decisión intelectualmente adecuada.

Un estudiante puede reconocer que carece de una definición, detectar una ambigüedad o identificar que una línea de trabajo ha dejado de ser productiva.

El proyecto deberá evitar políticas que incentiven prolongar innecesariamente una dificultad para demostrar independencia.

También deberá evitar que la asistencia completa sea la única respuesta disponible ante cualquier bloqueo.

La persona deberá poder elegir modalidades compatibles con sus objetivos.

## 13. Intervenciones alternativas

Ante una dificultad, la plataforma podrá considerar distintas posibilidades.

- Permitir tiempo adicional.
- Preguntar qué se ha intentado.
- Solicitar una predicción.
- Invitar a identificar el supuesto utilizado.
- Mostrar una representación alternativa.
- Proporcionar una pista.
- Recuperar un antecedente.
- Proponer una tarea más simple.
- Mostrar una solución parcial.
- Ofrecer una explicación completa.
- Recomendar una interrupción o cambio de actividad cuando el estudiante lo considere conveniente.

La política de selección deberá evitar atribuir con certeza una necesidad que el sistema desconoce.

## 14. Incentivos y créditos

### 14.1. Motivación

Una posibilidad planteada durante la concepción del producto consiste en reconocer mediante créditos determinadas actividades realizadas por el estudiante.

La intención es favorecer que participe activamente antes de delegar completamente una solución.

El mecanismo podría tener también consecuencias sobre los costes de utilización de inteligencia artificial.

### 14.2. Problemas fundamentales

Antes de formular un sistema económico deberán examinarse las siguientes cuestiones.

- ¿Qué actividad se pretende favorecer?
- ¿Qué información puede observarse legítimamente?
- ¿Cómo distinguir un intento razonado de una repetición artificial?
- ¿Qué estudiantes podrían encontrarse en desventaja?
- ¿Qué ocurre cuando solicitar ayuda temprana constituye la mejor decisión?
- ¿Se incentiva una duración innecesaria?
- ¿Puede la recompensa modificar la honestidad de las respuestas?
- ¿Qué ocurre cuando alguien trabaja fuera de la plataforma?
- ¿Cómo evitar que una dificultad económica determine la interpretación de su aprendizaje?

### 14.3. Separación de responsabilidades

Se distinguirán los siguientes elementos.

1. Actividad realizada.
2. Evidencia potencial de aprendizaje.
3. Elegibilidad para una recompensa.
4. Coste de procesamiento.
5. Saldo económico.
6. Acceso a determinada asistencia.

Una modificación del saldo no deberá alterar las valoraciones de capacidades.

Una actividad educativa valiosa podrá carecer de recompensa económica.

Una recompensa concedida tampoco constituirá evidencia suficiente de comprensión.

### 14.4. Modelo preliminar para investigación

Podemos representar una futura política de recompensa mediante:

\[
R_i = F(A_i,C_i,B,P)
\]

Donde:

- \(A_i\) identifica las características observables del intento.
- \(C_i\) representa el contexto de la actividad.
- \(B\) representa las restricciones presupuestarias.
- \(P\) representa la política de incentivos.

La expresión identifica familias de variables que requerirían estudio.

No establece qué características deben utilizarse, qué ponderaciones resultarían apropiadas ni cuánto crédito corresponde a un estudiante.

Ningún mecanismo de recompensa económica queda aprobado mediante esta formulación.

### 14.5. Escritura manual

El uso de papel puede resultar adecuado para determinadas actividades matemáticas, diagramas y procedimientos.

Sin embargo, recompensar sistemáticamente el medio utilizado podría perjudicar a personas con necesidades diferentes y favorecer la presentación de fotografías sin una contribución intelectual verificable.

La hipótesis sobre el valor de determinadas actividades manuscritas deberá distinguirse de una política económica asociada a su utilización.

## 15. Desarrollo progresivo de autonomía

La plataforma podrá estudiar estrategias de retirada, adaptación o transformación de la asistencia.

Un estudiante puede comenzar recibiendo una estructura completa.

Posteriormente puede comparar organizaciones.

Después puede construir una estructura con preguntas orientadoras.

Finalmente puede seleccionar y justificar su propia organización para un dominio nuevo.

La secuencia representa una posibilidad educativa.

Su conveniencia deberá examinarse según la tarea y las características del estudiante.

La necesidad futura de ayuda especializada seguirá siendo compatible con el desarrollo de autonomía.

## 16. Indicadores potenciales de autonomía

Se podrán examinar actividades como las siguientes.

- Formular objetivos con mayor precisión.
- Reconocer el fundamento que necesita recuperar.
- Seleccionar herramientas adecuadas.
- Explicar por qué solicita una ayuda específica.
- Detectar un resultado incorrecto producido por una herramienta.
- Contrastar fuentes.
- Modificar una estrategia inadecuada.
- Reconocer una condición de finalización.
- Recuperar el trabajo después de una interrupción.
- Diseñar una nueva actividad para comprobar una capacidad.

La existencia de estos comportamientos deberá interpretarse dentro de tareas comparables.

## 17. Preguntas de investigación

- ¿Cuándo conviene ofrecer una solución completa?
- ¿Qué apoyos facilitan posteriormente una actuación independiente?
- ¿Qué estudiantes se benefician de una estructura inicial explícita?
- ¿En qué condiciones una pregunta orientadora produce frustración innecesaria?
- ¿Qué información permite reconocer un intento productivo?
- ¿Qué efectos produce la existencia de recompensas económicas?
- ¿Cómo cambia la autonomía cuando el estudiante utiliza herramientas cada vez más capaces?
- ¿Qué formas de asistencia pueden reducirse sin perjudicar la accesibilidad?

Estas preguntas deberán relacionarse con las hipótesis y estudios correspondientes.

## 18. Invariantes conceptuales propuestos

- INV-0037. La asistencia recibida deberá interpretarse respecto de la actividad examinada.
- INV-0038. Una solicitud de ayuda no implicará automáticamente una valoración desfavorable de autonomía.
- INV-0039. La asistencia posterior no modificará la historia del intento previo.
- INV-0040. La duración de una actividad no constituirá por sí sola una medida de esfuerzo intelectual.
- INV-0041. Las recompensas económicas deberán mantenerse diferenciadas de las valoraciones educativas.
- INV-0042. El medio utilizado no determinará automáticamente la calidad de la actividad.
- INV-0043. Una intervención deberá poder distinguirse de la respuesta producida por el estudiante.
- INV-0044. La ausencia de asistencia registrada no constituirá una garantía universal de independencia.

<!-- FIN DE ARCHIVO 01_FOUNDATIONS/learning/ASSISTANCE_AND_AUTONOMY.md -->

---

Original [01_FOUNDATIONS/learning/EVIDENCE_AND_INFERENCE.md](../../01_FOUNDATIONS/learning/EVIDENCE_AND_INFERENCE.md)

<!-- INICIO DE ARCHIVO 01_FOUNDATIONS/learning/EVIDENCE_AND_INFERENCE.md -->

# Evidencia, observación e inferencia sobre el aprendizaje

| Campo | Valor |
|---|---|
| Identificador | `UMF-EVIDENCE-AND-INFERENCE` |
| Versión documental | 0.1 |
| Estado | `PROPOSED` |
| Fases relacionadas | A02 y A10 |

## 1. El problema de saber qué sabe una persona

U-MindFlow deberá proporcionar al estudiante información útil acerca de sus capacidades.

Esta finalidad introduce una dificultad fundamental.

Una plataforma puede observar que una persona ha enviado una respuesta correcta.

Para interpretar ese resultado deberá considerar qué problema se presentó, qué materiales utilizó, qué ayudas recibió y qué actividad realizó efectivamente.

La respuesta correcta puede haberse producido mediante una comprensión suficiente, un procedimiento memorizado, una solución consultada previamente o una combinación de varios recursos.

La respuesta incorrecta también puede corresponder a muchas circunstancias.

El diseño de las evaluaciones deberá preservar estas diferencias.

## 2. Observación y evidencia

Una observación es información obtenida mediante un procedimiento identificable.

Una evidencia es una observación o conjunto de observaciones que proporciona razones para examinar una afirmación concreta.

Consideremos la observación siguiente.

> El estudiante escribió correctamente la definición de continuidad.

Esta observación puede aportar evidencia sobre su capacidad de formular o recuperar la definición.

Su utilidad para examinar la capacidad de construir contraejemplos dependerá de información adicional.

Una misma observación puede tener distinto valor respecto de distintas afirmaciones.

## 3. Estructura de una afirmación evaluable

Una afirmación sobre el estudiante deberá delimitar su alcance.

Se propone utilizar la siguiente estructura de trabajo.

> La persona ha demostrado determinada actividad sobre un objeto de conocimiento, dentro de una clase de tareas y bajo unas condiciones identificables.

Ejemplo.

> El estudiante justificó correctamente la propiedad de desplazamiento temporal de la transformada de Fourier utilizando la definición integral y una pista sobre el cambio de variable.

Esta formulación conserva información que se perdería al registrar únicamente «domina Fourier».

También permite identificar qué actividad adicional podría proporcionar evidencia sobre la reconstrucción independiente.

## 4. Componentes de un registro de evidencia

Un registro suficientemente informativo podrá incluir los siguientes elementos.

| Elemento | Función |
|---|---|
| Actividad | Identificar qué realizó la persona. |
| Tarea | Conservar el problema o encargo presentado. |
| Objeto | Identificar el conocimiento o capacidad examinada. |
| Respuesta | Conservar la actuación o una referencia a ella. |
| Contexto | Identificar las circunstancias relevantes. |
| Apoyos | Describir asistencia, materiales y herramientas conocidas. |
| Tiempo | Distinguir fecha de actuación y fecha de registro. |
| Procedencia | Identificar cómo se obtuvo la observación. |
| Criterios | Definir qué aspectos se examinaron. |
| Evaluador | Identificar quién realizó la interpretación. |
| Resultado | Conservar el juicio bajo esos criterios. |
| Incertidumbre | Identificar limitaciones y explicaciones alternativas. |
| Referencias | Vincular la actuación con sus materiales y versiones. |

Este conjunto describe responsabilidades conceptuales.

El diseño deberá determinar qué información es necesaria en cada caso y cómo reducir la carga de registro.

## 5. Modelo auxiliar del proceso de inferencia

Sea \(o\) una observación, \(h\) una afirmación sobre una capacidad y \(c\) el contexto de dicha observación.

La evaluación deberá considerar la relación:

\[
o \longrightarrow h \mid c
\]

Esta notación expresa que la observación se interpreta respecto de una afirmación bajo condiciones determinadas.

El proyecto deberá examinar, entre otras, las siguientes cuestiones.

1. ¿La actividad exigía realmente la capacidad que pretendemos evaluar?
2. ¿Podía obtenerse el mismo resultado mediante otra estrategia?
3. ¿Qué parte de la respuesta corresponde a la persona?
4. ¿Qué apoyos alteran la interpretación?
5. ¿Qué dificultades adicionales introduce el medio?
6. ¿Qué explicación alternativa permanece abierta?

La existencia de información favorable no determina automáticamente el grado de certeza que le corresponde.

## 6. Cadena de inferencia

Se propone distinguir cinco etapas.

### 6.1. Definición del objeto

Determinar qué capacidad interesa examinar.

### 6.2. Diseño de la actividad

Seleccionar una situación en la que la actuación pueda aportar información pertinente.

### 6.3. Obtención de observaciones

Conservar las respuestas, procedimientos, condiciones y dificultades que puedan registrarse legítimamente.

### 6.4. Interpretación

Aplicar criterios que permitan examinar en qué medida la observación respalda o cuestiona una afirmación.

### 6.5. Utilización

Determinar qué recomendación, pregunta adicional o decisión resulta razonable a partir de la interpretación.

Una dificultad en cualquiera de las etapas puede limitar la validez de las posteriores.

## 7. Estados descriptivos iniciales

Se propone utilizar un vocabulario descriptivo antes de introducir métricas agregadas.

| Estado | Significado |
|---|---|
| Sin información | El sistema carece de información pertinente. |
| Declarado | La persona afirma conocer o poder realizar algo. |
| Exposición registrada | Existe información sobre contacto con un material. |
| Práctica registrada | Existe una actividad relacionada. |
| Desempeño observado | Se dispone de una actuación identificable. |
| Evidencia favorable | La actuación aporta razones para respaldar una afirmación delimitada. |
| Evidencia desfavorable | La actuación aporta razones para cuestionarla o restringirla. |
| Evidencia contradictoria | Existen observaciones difíciles de conciliar. |
| Pendiente de revisión | Se requiere información adicional para actualizar la interpretación. |
| Indeterminado | La información disponible admite explicaciones que impiden una conclusión suficiente. |

Estos estados pueden coexistir respecto de dimensiones diferentes.

La plataforma deberá evitar imponer una transición lineal obligatoria entre ellos.

## 8. Atributos de una evidencia

Los siguientes atributos permitirán estudiar la utilidad de una observación.

### 8.1. Pertinencia

¿La observación proporciona información sobre la afirmación examinada?

### 8.2. Atribución

¿Qué parte de la actuación puede atribuirse razonablemente al estudiante?

### 8.3. Integridad

¿Se ha conservado información suficiente para interpretar el resultado?

### 8.4. Especificidad

¿Permite distinguir entre varias dificultades posibles?

### 8.5. Cobertura

¿Qué parte de la capacidad o conjunto de situaciones ha sido examinada?

### 8.6. Diversidad

¿Existen observaciones procedentes de tareas, representaciones o contextos distintos?

### 8.7. Independencia

¿Las observaciones aportan información sustancialmente diferente o reproducen un mismo antecedente?

### 8.8. Actualidad

¿Qué relación temporal existe entre la evidencia disponible y la decisión que se pretende tomar?

### 8.9. Comparabilidad

¿Las condiciones permiten interpretar una diferencia entre dos actuaciones?

Estos atributos no deberán convertirse automáticamente en una fórmula de puntuación.

## 9. Cuatro casos fundamentales

La separación entre calidad documental y evidencia de capacidad exige conservar cuatro situaciones.

| Caso | Calidad del documento | Evidencia sobre la capacidad examinada |
|---|---|---|
| A | Alta | Suficiente para el juicio acotado |
| B | Alta | Insuficiente |
| C | Baja | Suficiente para el juicio acotado |
| D | Baja | Insuficiente |

### 9.1. Caso A

El estudiante produce una explicación rigurosa y posteriormente responde a una variante que exige utilizar el mismo fundamento bajo condiciones diferentes.

Existen observaciones favorables sobre el documento y sobre la actuación examinada.

### 9.2. Caso B

El estudiante importa una explicación excelente y acepta todas las correcciones propuestas.

Todavía no se ha observado una actuación que permita valorar la capacidad de reconstruirla.

La calidad documental puede ser alta incluso cuando la evidencia sobre esa capacidad es insuficiente.

### 9.3. Caso C

El estudiante conserva apuntes desordenados y abreviados.

Durante una actividad identifica el supuesto central, construye un contraejemplo y resuelve satisfactoriamente una variante.

La evidencia puede resultar favorable respecto de esas capacidades aunque el material requiera mejoras editoriales.

### 9.4. Caso D

El estudiante conserva una explicación incompleta.

No se dispone de actividades comparables ni de respuestas suficientes.

El sistema deberá conservar la incertidumbre.

El documento incompleto puede justificar una propuesta de revisión.

La ausencia de evidencia sobre una capacidad no establece su inexistencia.

## 10. Asistencia conocida y desconocida

Se distinguirán al menos las siguientes situaciones.

- Apoyo permitido.
- Apoyo disponible.
- Apoyo presentado.
- Apoyo solicitado.
- Apoyo utilizado de manera declarada.
- Apoyo observado por el sistema.
- Apoyo externo desconocido.
- Actividad bajo condiciones controladas.

Una actividad realizada sin solicitar ayuda dentro de la plataforma podrá describirse como realizada sin asistencia interna registrada.

Esa información no justifica garantizar que la persona careció de cualquier otro apoyo externo.

El diseño deberá permitir valorar distintos tipos de autonomía sin convertir la incertidumbre en una presunción de conducta indebida.

## 11. Ausencia de respuesta

Una actividad puede quedar sin respuesta por múltiples razones.

- Interrupción.
- Falta de tiempo.
- Problema técnico.
- Dificultad para interpretar el enunciado.
- Decisión de abandonar la tarea.
- Desinterés.
- Dificultad conceptual.
- Necesidad de un recurso adicional.

El sistema deberá distinguir una ausencia de respuesta de una respuesta que expresa desconocimiento y de una respuesta incorrecta observada.

Cuando la razón sea desconocida deberá conservarse esa condición.

## 12. Diagnóstico de dificultades

### 12.1. El problema de explicar un error

Supongamos que una persona utiliza incorrectamente la propiedad:

\[
\mathcal{F}\{x(t-t_0)\}
=
X(f)e^{-j2\pi ft_0}
\]

Escribe un signo positivo en el exponente bajo una convención que exige signo negativo.

Podríamos considerar varias explicaciones.

1. Confunde desplazamiento temporal y adelanto.
2. Utiliza una convención diferente.
3. Cometió un error durante el cambio de variable.
4. Recuerda incorrectamente la propiedad.
5. El reconocimiento de su escritura modificó el signo.
6. La referencia utilizada introduce una inconsistencia.

Una nueva explicación completa sobre la transformada puede resultar innecesaria si la dificultad se encuentra en una transformación algebraica específica.

### 12.2. Preguntas discriminantes

La plataforma podría formular actividades breves.

- Solicitar la definición utilizada.
- Pedir que identifique la variable de sustitución.
- Solicitar la reconstrucción del exponencial después del cambio de variable.
- Mostrar el original manuscrito y comprobar la transcripción.
- Pedir que compare un desplazamiento positivo con uno negativo.

Cada respuesta puede permitir descartar o conservar determinadas hipótesis.

### 12.3. Resultado del diagnóstico

Un diagnóstico adecuado debería indicar:

- Dificultad observada.
- Hipótesis relevantes.
- Información favorable y desfavorable para cada una.
- Explicaciones pendientes.
- Actividad recomendada.
- Condición para regresar al problema original.

La plataforma deberá permitir que un diagnóstico permanezca provisional.

## 13. El retorno al problema original

Una actividad de reparación resulta incompleta si únicamente permite resolver un ejercicio aislado relacionado con la dificultad.

Después de trabajar un fundamento, el estudiante debería poder regresar a la situación que originó el problema.

El sistema deberá conservar el contexto suficiente para recuperar:

- El enunciado original.
- El intento anterior.
- El punto de interrupción.
- Las hipótesis de dificultad.
- La asistencia recibida.
- El fundamento revisado.

El retorno permite observar si la revisión contribuye a resolver la situación que motivó la intervención.

También puede revelar que la dificultad tenía varias causas.

## 14. Evaluación de respuestas correctas

Una respuesta correcta puede requerir revisión cuando existe un razonamiento inválido.

Consideremos:

\[
\frac{16}{64}=\frac{1}{4}
\]

La igualdad es correcta.

Una persona podría obtenerla eliminando arbitrariamente el dígito 6 del numerador y del denominador.

El procedimiento carece de validez general.

Una actividad adicional podría presentar:

\[
\frac{15}{53}
\]

La eliminación arbitraria del dígito 5 conduciría a \(1/3\), resultado diferente del valor original.

Este ejemplo permite distinguir la corrección del resultado, la validez del procedimiento y la capacidad de reconocer una regla general.

## 15. Información insuficiente como respuesta adecuada

Un problema puede carecer de datos suficientes para determinar una solución única.

Por ejemplo:

> Una partícula recorre una distancia de 100 metros. ¿Cuál es su velocidad media?

Sin información temporal y sin una delimitación adecuada del desplazamiento, no puede determinarse de manera general la velocidad media vectorial.

Identificar la insuficiencia y solicitar la información necesaria puede constituir evidencia favorable de interpretación y evaluación crítica.

Un evaluador que exija producir siempre un valor numérico introduciría una interpretación incorrecta.

## 16. Conflictos entre evidencias

Supongamos que una persona resuelve tres problemas correctamente y falla en una cuarta actividad.

El sistema deberá conservar las cuatro observaciones.

Podrá examinar si la última actividad introducía una representación diferente, un supuesto adicional o un nivel distinto de asistencia.

El promedio de resultados puede ocultar una dificultad sistemática asociada con una única clase de situaciones.

Las observaciones desfavorables tampoco deberán utilizarse automáticamente para eliminar las anteriores.

## 17. Cambio de evaluador

Una misma actuación puede recibir valoraciones diferentes cuando cambian los criterios, la versión de una rúbrica o el proveedor de inteligencia artificial.

Se deberán distinguir:

- Identidad de la actuación.
- Versión de la respuesta.
- Criterios aplicados.
- Evaluador.
- Fecha de evaluación.
- Resultado.
- Motivos del desacuerdo.

La evolución del evaluador no debe confundirse con la evolución del estudiante.

La hipótesis H07 examinará la comparabilidad de valoraciones entre instrumentos.

## 18. Modalidades y errores de captura

Consideremos una respuesta manuscrita que contiene la expresión:

\[
-2\pi ft_0
\]

El reconocimiento automático produce:

\[
2\pi ft_0
\]

La evaluación posterior identifica un error de signo.

La dificultad se originó en la captura.

La plataforma deberá facilitar la revisión del original y la corrección de la interpretación antes de atribuir el error al estudiante.

Situaciones equivalentes pueden producirse durante una transcripción oral o la extracción de contenido desde un documento.

## 19. Autoridad de las evaluaciones

Se distinguirán, cuando corresponda, las siguientes procedencias.

- Autoevaluación.
- Revisión entre pares.
- Evaluación automatizada.
- Comprobación determinista.
- Revisión de especialista.
- Evaluación docente.
- Evaluación institucional.

Cada procedimiento posee un alcance y limitaciones.

La plataforma deberá conservar la procedencia de sus resultados y evitar atribuir autoridad institucional a una valoración que carezca de ella.

## 20. Impugnación y revisión

Una persona deberá poder cuestionar una valoración.

La revisión podrá originarse por:

- Error de interpretación.
- Respuesta alternativa válida.
- Condición omitida.
- Problema del enunciado.
- Error de captura.
- Cambio de criterio.
- Información adicional.
- Asistencia registrada incorrectamente.

La revisión deberá conservar el antecedente pertinente, la resolución y sus motivos cuando estos sean necesarios para comprender la evolución del juicio.

## 21. Modelos cuantitativos futuros

El proyecto podrá investigar modelos cuantitativos para estimar capacidades, incertidumbres, retención o dificultad.

Antes de adoptar uno deberán examinarse los siguientes problemas.

1. Qué variable se intenta estimar.
2. Qué significado tiene su escala.
3. Qué observaciones utiliza.
4. Qué supuestos introduce.
5. Qué dependencias existen entre observaciones.
6. Cómo representa información faltante.
7. Cómo incorpora asistencia.
8. Cómo trata resultados contradictorios.
9. Cómo cambia cuando se modifica el evaluador.
10. Cómo puede verificarse su utilidad.
11. Qué decisiones permite mejorar respecto de una descripción más simple.
12. Qué consecuencias produce una estimación equivocada.

La disponibilidad de un algoritmo matemático no establece la validez de la interpretación educativa que se le atribuye.

## 22. Invariantes conceptuales propuestos

- INV-0027. Toda valoración relevante deberá identificar la afirmación que pretende respaldar.
- INV-0028. La ausencia de información deberá distinguirse de evidencia desfavorable.
- INV-0029. La ausencia de respuesta deberá distinguirse de una respuesta incorrecta.
- INV-0030. La asistencia desconocida deberá conservarse como una limitación de interpretación.
- INV-0031. Una revisión de evaluación deberá poder distinguirse de una actividad nueva.
- INV-0032. Los errores de captura no deberán atribuirse al estudiante sin fundamento.
- INV-0033. La evidencia contradictoria deberá poder conservarse.
- INV-0034. Un resultado correcto no establece necesariamente la validez del procedimiento.
- INV-0035. Una valoración automatizada deberá poder cuestionarse.
- INV-0036. Una proyección educativa deberá distinguirse de una observación ya realizada.

<!-- FIN DE ARCHIVO 01_FOUNDATIONS/learning/EVIDENCE_AND_INFERENCE.md -->

---

Original [01_FOUNDATIONS/learning/INQUIRY_AND_POSSIBILITIES.md](../../01_FOUNDATIONS/learning/INQUIRY_AND_POSSIBILITIES.md)

<!-- INICIO DE ARCHIVO 01_FOUNDATIONS/learning/INQUIRY_AND_POSSIBILITIES.md -->

# Preguntas, exploración y transformación de posibilidades

| Campo | Valor |
|---|---|
| Identificador | `UMF-INQUIRY-AND-POSSIBILITIES` |
| Versión documental | 0.1 |
| Estado | `PROPOSED` |
| Referencia | Capítulos 41 a 52 y 99 de la memoria fundacional |

## 1. Aprender a partir de aquello que todavía desconocemos

Una persona puede comenzar a estudiar una disciplina porque forma parte de su carrera.

También puede comenzar porque desea responder una pregunta, comprender una contradicción, desarrollar un proyecto o explorar una intuición que todavía tiene dificultades para formular.

Estas situaciones requieren formas distintas de orientación.

Cuando existe un curso, parte de la organización puede encontrarse previamente definida.

Cuando existe únicamente una pregunta, el estudiante puede desconocer incluso qué disciplinas resultan pertinentes.

U-MindFlow deberá permitir que el aprendizaje comience desde ambos tipos de situación.

## 2. La pregunta como elemento intelectual

Una pregunta puede conservar información valiosa sobre el desarrollo de una persona.

Puede expresar un límite de comprensión.

Puede revelar una contradicción.

Puede identificar una conexión entre dominios.

Puede introducir una nueva posibilidad.

También puede evolucionar conforme se desarrolla el conocimiento necesario para formularla con mayor precisión.

La plataforma deberá permitir que las preguntas permanezcan identificables con independencia del documento o conversación en que aparecieron.

## 3. Información asociada a una pregunta

Una pregunta podrá conservar, según corresponda, los siguientes elementos.

- Formulación original.
- Fecha.
- Contexto de aparición.
- Motivación.
- Material relacionado.
- Conocimientos considerados relevantes.
- Supuestos.
- Interpretaciones alternativas.
- Intentos de respuesta.
- Hipótesis.
- Evidencia disponible.
- Objeciones.
- Preguntas derivadas.
- Decisiones de postergación.
- Cambios de formulación.
- Estado actual.

El sistema deberá permitir registrar preguntas incompletas.

Exigir una formulación científica precisa desde su primera aparición podría impedir conservar intuiciones que posteriormente adquieran valor.

## 4. Evolución de una pregunta

Consideremos una formulación inicial.

> ¿Cómo puedo reducir el consumo de energía de una red inalámbrica?

La pregunta es amplia.

Después de examinar el problema pueden aparecer nuevas formulaciones.

- ¿Qué parte del consumo corresponde a la transmisión?
- ¿Qué parte corresponde al tiempo durante el cual los dispositivos permanecen activos?
- ¿Qué restricciones de latencia impone la aplicación?
- ¿En qué condiciones una estrategia de suspensión resulta favorable?
- ¿Qué información necesita el sistema para tomar decisiones?
- ¿Qué coste introduce obtener esa información?

La pregunta original puede transformarse en un conjunto de problemas más precisos.

Posteriormente el estudiante podría descubrir que la intervención inicialmente imaginada introduce un coste mayor que el ahorro esperado.

Ese descubrimiento puede modificar la dirección de investigación.

La historia de la pregunta deberá permitir recuperar cómo se produjo esa transformación.

## 5. Estados posibles de una pregunta

Se propone distinguir situaciones como las siguientes.

| Estado | Interpretación |
|---|---|
| Formulación inicial | Existe una inquietud todavía poco delimitada. |
| En exploración | Se están identificando antecedentes y alternativas. |
| Delimitada | La pregunta posee un alcance suficientemente preciso para determinada actividad. |
| Con hipótesis | Existen respuestas provisionales susceptibles de contraste. |
| Parcialmente resuelta | Se han aclarado algunos aspectos. |
| Resuelta dentro de un alcance | Existe una respuesta considerada suficiente para el propósito declarado. |
| Cuestionada | Apareció información que obliga a revisar la respuesta. |
| Reformulada | La pregunta ha cambiado de significado o precisión. |
| Postergada | Se ha decidido aplazar su tratamiento. |
| Abandonada | La persona ha decidido dejar de trabajar en ella. |

Una pregunta podrá regresar a un estado anterior.

También podrá dividirse en varias preguntas relacionadas.

## 6. La importancia de conservar preguntas abandonadas

Una persona puede abandonar una pregunta porque carece de los conocimientos necesarios, porque existen prioridades más urgentes o porque el problema deja temporalmente de despertar su interés.

Meses después, sus circunstancias pueden haber cambiado.

La plataforma podría identificar que ha incorporado nuevos fundamentos relacionados con una pregunta anterior.

Una recomendación responsable debería exponer las razones concretas de esa conexión y permitir que la persona decida si desea retomarla.

La conservación de preguntas abandonadas deberá respetar las preferencias de privacidad y eliminación.

## 7. Aprendizaje orientado por objetivos

Un objetivo permite determinar qué conocimiento resulta pertinente para una actividad.

Supongamos que un estudiante desea comprender una tecnología.

Podría perseguir objetivos diferentes.

- Reconocer su propósito.
- Explicar su funcionamiento.
- Interpretar su formulación matemática.
- Implementar un componente.
- Comparar alternativas.
- Diseñar una solución.
- Evaluar una publicación.
- Formular una investigación.

Cada objetivo introduce requisitos diferentes.

La plataforma deberá permitir que la profundidad se exprese mediante capacidades deseadas y actividades concretas.

El objetivo podrá modificarse después de encontrar información nueva.

## 8. Restricciones relativas a un objetivo

Una restricción limita la posibilidad de realizar una actividad determinada.

Puede proceder de fuentes distintas.

| Tipo | Ejemplo |
|---|---|
| Conceptual | Desconocer una definición necesaria. |
| Matemática | Carecer de una técnica de análisis requerida. |
| Operativa | Desconocer el manejo de una herramienta. |
| Material | No disponer de un equipo. |
| Temporal | Carecer de tiempo suficiente para una actividad. |
| Económica | No disponer de recursos para acceder a determinado servicio. |
| Informativa | Carecer de datos necesarios. |
| Metodológica | Desconocer cómo contrastar una hipótesis. |
| Organizativa | Tener materiales dispersos o incompatibles. |
| Institucional | Requerir una autorización o condición externa. |

Una restricción material no debe interpretarse automáticamente como una deficiencia educativa.

Si un estudiante no puede ejecutar una simulación por falta de recursos computacionales, recomendarle repetir un curso puede resultar irrelevante.

## 9. Posibilidades

Una posibilidad representa una actividad o transformación que podría realizarse bajo determinadas condiciones.

El proyecto deberá distinguir varios horizontes.

### 9.1. Posibilidad actual

Existen fundamentos y recursos suficientes para considerar razonable un primer intento.

### 9.2. Posibilidad cercana

La actividad podría abordarse después de adquirir o recuperar un conjunto relativamente limitado de recursos.

### 9.3. Posibilidad condicionada

La actividad depende de condiciones externas o conocimientos cuya disponibilidad todavía no se ha establecido.

### 9.4. Posibilidad de largo plazo

La actividad requiere una ampliación considerable de la formación o de los recursos disponibles.

### 9.5. Posibilidad exploratoria

Existe una relación interesante con los conocimientos o intereses del estudiante, pero todavía resulta prematuro determinar su viabilidad.

Estas categorías constituyen instrumentos de orientación.

Su utilización deberá conservar las razones e incertidumbres pertinentes.

## 10. Dos direcciones complementarias de exploración

### 10.1. Desde el objetivo hacia los fundamentos

Dado un objetivo, identificar:

- Capacidades relevantes.
- Conocimientos necesarios.
- Recursos disponibles.
- Restricciones.
- Alternativas.
- Próximas actividades.
- Posibilidades de comprobación.

### 10.2. Desde las capacidades hacia los objetivos

Dado un conjunto de conocimientos, capacidades e intereses, identificar:

- Problemas relacionados.
- Aplicaciones posibles.
- Proyectos abordables.
- Preguntas anteriormente postergadas.
- Conexiones con otras áreas.
- Capacidades adicionales que ampliarían las opciones.

La segunda dirección constituye una de las oportunidades distintivas del proyecto.

## 11. Una formalización auxiliar de posibilidades

Sea \(\mathcal{A}\) un conjunto delimitado de actividades candidatas.

Para cada actividad \(a\) podemos identificar un conjunto de condiciones relevantes:

\[
R(a)=\{r_1,r_2,\ldots,r_n\}
\]

Estas condiciones pueden incluir conocimientos, capacidades, herramientas, recursos y restricciones externas.

Sea \(S_p(t)\) la información disponible sobre la situación de la persona.

Podemos examinar para cada condición si existe:

- Información favorable.
- Información desfavorable.
- Información insuficiente.
- Una condición alternativa que permitiría realizar la actividad.

En un caso simplificado donde todas las condiciones sean necesarias y estén bien definidas, podríamos representar una colección de actividades compatibles con la información disponible mediante:

\[
\mathcal{P}_p(t)=
\{a\in\mathcal{A}:R(a)\subseteq S_p(t)\}
\]

Esta expresión tiene limitaciones importantes.

Las condiciones pueden ser alternativas.

Puede existir incertidumbre sobre las capacidades.

Una actividad puede iniciarse antes de adquirir todos sus fundamentos.

La persona puede obtener recursos durante el desarrollo.

Una parte de las posibilidades relevantes todavía puede permanecer fuera del conjunto de actividades consideradas.

Por ello, la formulación sirve como punto de partida conceptual y deberá ampliarse antes de convertirse en un mecanismo de recomendación.

## 12. La transformación de las posibilidades

Un aprendizaje puede producir distintos efectos.

### 12.1. Habilitación

Permite realizar una actividad anteriormente inaccesible.

### 12.2. Ampliación

Permite realizar una actividad existente bajo condiciones más diversas.

### 12.3. Integración

Permite combinar conocimientos que anteriormente se utilizaban por separado.

### 12.4. Revisión

Permite reconocer que una posibilidad anterior dependía de un supuesto incorrecto.

### 12.5. Sustitución

Permite encontrar una estrategia diferente para alcanzar un objetivo.

### 12.6. Generación

Permite formular un objetivo o pregunta que anteriormente no se había considerado.

### 12.7. Reconocimiento de límites

Permite identificar que una actividad requiere recursos adicionales o carece de viabilidad bajo las condiciones actuales.

Esta última transformación puede reducir el conjunto de opciones que la persona consideraba disponibles y, al mismo tiempo, mejorar la calidad de sus decisiones.

## 13. La diferencia entre posibilidades reales y posibilidades reconocidas

Una persona puede poseer los conocimientos necesarios para desarrollar determinada actividad y desconocer su existencia.

También puede creer que una actividad está a su alcance y subestimar sus restricciones.

La plataforma deberá distinguir, conceptualmente, entre:

- Actividades que la persona considera posibles.
- Actividades compatibles con la información disponible.
- Actividades cuya realización ha sido demostrada.
- Actividades cuya viabilidad permanece incierta.

Una sugerencia de la plataforma puede ampliar el conjunto de posibilidades reconocidas por la persona sin que haya ocurrido todavía un aprendizaje nuevo.

Este efecto puede resultar valioso por sí mismo.

## 14. Descubrimiento de conexiones

Una conexión entre dominios puede sugerir una oportunidad anteriormente inadvertida.

Por ejemplo, un estudiante que ha trabajado con señales y programación podría explorar el procesamiento de audio.

Otra persona que conoce probabilidad y redes podría estudiar modelos de tráfico.

Una relación suficiente para sugerir una exploración puede ser insuficiente para afirmar que el estudiante está preparado para completar un proyecto.

La plataforma deberá explicar qué conocimientos motivan la sugerencia y qué aspectos permanecen sin comprobar.

## 15. Exploración de futuros

Una persona puede considerar varias orientaciones profesionales o académicas.

La plataforma podrá facilitar comparaciones mediante elementos como los siguientes.

- Capacidades aprovechables.
- Fundamentos compartidos.
- Conocimientos adicionales.
- Recursos.
- Tiempo disponible.
- Posibles proyectos de comprobación.
- Alternativas compatibles.
- Decisiones difíciles de revertir.
- Incertidumbres.

Una pregunta de especial interés es la siguiente.

> ¿Qué podría aprender ahora para conservar abiertas varias alternativas que considero valiosas?

Responderla requerirá examinar la relación entre conocimientos compartidos y objetivos potenciales.

El sistema deberá evitar reducir las recomendaciones a una única trayectoria considerada óptima.

## 16. Curiosidad y exploración libre

Una plataforma de aprendizaje puede introducir una presión constante por avanzar, completar objetivos y mejorar indicadores.

U-MindFlow deberá conservar espacios donde una persona pueda explorar sin necesidad de justificar inmediatamente la utilidad de la actividad.

Una pregunta puede ser valiosa aunque no pertenezca a un objetivo profesional actual.

Una conexión puede despertar interés sin producir un proyecto.

La falta de un resultado inmediato no constituye una razón suficiente para considerar improductiva toda exploración.

## 17. De la adquisición a la generación de conocimiento

Un estudiante puede recorrer una secuencia de actividades cada vez más abiertas.

- Recuperar una explicación existente.
- Reconstruir su razonamiento.
- Examinar sus límites.
- Compararla con una alternativa.
- Formular una pregunta.
- Proponer una hipótesis.
- Diseñar una comprobación.
- Obtener resultados.
- Revisar su interpretación.
- Comunicar una posible contribución.

La generación de una pregunta original para la persona puede constituir un acontecimiento significativo de su formación.

Establecer que esa pregunta o su respuesta representa una contribución original para una comunidad científica requerirá revisar antecedentes y aplicar procedimientos especializados.

La plataforma podrá facilitar esa investigación sin atribuirse automáticamente la autoridad necesaria para establecer novedad científica.

## 18. Evaluación de recomendaciones

Una recomendación deberá poder examinarse respecto de los siguientes criterios.

- Pertinencia para los intereses.
- Compatibilidad con los objetivos.
- Fundamentos disponibles.
- Incertidumbres.
- Factibilidad.
- Recursos necesarios.
- Posibles consecuencias.
- Capacidad de ampliar opciones.
- Riesgo de limitar prematuramente el recorrido.
- Explicabilidad.

Una recomendación aceptada constituye información sobre una elección del estudiante.

Su aceptación no demuestra que fuera la alternativa más adecuada.

## 19. Invariantes conceptuales propuestos

- INV-0045. Una pregunta podrá conservarse sin disponer de una respuesta.
- INV-0046. Una pregunta postergada no constituirá automáticamente una deficiencia.
- INV-0047. Una restricción externa deberá distinguirse de una dificultad de aprendizaje.
- INV-0048. Una oportunidad sugerida deberá distinguirse de una capacidad demostrada.
- INV-0049. Descubrir una limitación podrá constituir un resultado intelectualmente valioso.
- INV-0050. Una relación entre conocimientos podrá justificar una exploración sin justificar una conclusión de preparación.
- INV-0051. La novedad personal deberá distinguirse de una contribución científicamente original.
- INV-0052. La exploración libre podrá realizarse sin una obligación general de evaluación.

<!-- FIN DE ARCHIVO 01_FOUNDATIONS/learning/INQUIRY_AND_POSSIBILITIES.md -->

---

Original [01_FOUNDATIONS/learning/LEARNING_MODEL.md](../../01_FOUNDATIONS/learning/LEARNING_MODEL.md)

<!-- INICIO DE ARCHIVO 01_FOUNDATIONS/learning/LEARNING_MODEL.md -->

# Modelo de aprendizaje, entendimiento y capacidades

| Campo | Valor |
|---|---|
| Identificador | `UMF-LEARNING-MODEL` |
| Versión documental | 0.1 |
| Estado | `PROPOSED` |
| Fase principal | A02 |
| Referencia | Capítulos 8 a 10, 22 a 28 y 77 de la memoria fundacional |

## 1. La pregunta que debe preceder a cualquier evaluación

Un estudiante afirma que comprende la derivada.

¿Qué podríamos pedirle para examinar esa afirmación?

Podríamos solicitar la definición mediante un límite.

Podríamos pedirle que calcule la derivada de una función.

Podríamos mostrarle una gráfica y solicitar una interpretación.

Podríamos preguntarle por qué una función puede ser continua y carecer de derivada en determinado punto.

Podríamos presentarle una medición de posición y pedirle que estime una velocidad.

Podríamos pedirle que explique el concepto a una persona que todavía desconoce el cálculo diferencial.

Cada actividad proporciona información diferente.

Incluso una colección de respuestas correctas requerirá precisar qué aspectos se han examinado y cuáles permanecen fuera de observación.

Por ello, la construcción de un sistema de evaluación deberá comenzar por la definición de aquello que intentamos conocer.

## 2. Aprendizaje, desempeño y comprensión

### 2.1. Aprendizaje

Se adopta una definición de trabajo según la cual el aprendizaje implica una transformación de determinadas disposiciones o capacidades de la persona relacionada con su experiencia.

La transformación puede manifestarse mediante actuaciones posteriores.

En determinadas circunstancias podremos observar su resultado con relativa claridad.

En otras, únicamente dispondremos de indicios parciales.

### 2.2. Desempeño

El desempeño corresponde a aquello que la persona realiza en una situación concreta.

Puede verse afectado por numerosas circunstancias.

- Conocimientos previos.
- Familiaridad con la tarea.
- Acceso a materiales.
- Disponibilidad de tiempo.
- Condiciones de comunicación.
- Asistencia.
- Interpretación del enunciado.
- Estado circunstancial.
- Experiencia con la interfaz.

Una actuación determinada deberá interpretarse dentro de esas condiciones.

### 2.3. Entendimiento

U-MindFlow adopta provisionalmente una interpretación del entendimiento relacionada con la capacidad de construir, relacionar y utilizar significados de manera que permitan explicar, justificar, anticipar, aplicar o cuestionar determinados aspectos de un objeto de estudio.

La definición admite distintos alcances.

Una persona puede comprender la intuición de una propiedad y todavía carecer de los conocimientos necesarios para demostrarla formalmente.

También puede comprender el desarrollo matemático y experimentar dificultades para interpretar su significado físico.

### 2.4. Comprensión y entendimiento

Ambos términos se utilizarán inicialmente como equivalentes funcionales.

La introducción de una distinción posterior requerirá identificar qué problema conceptual o de observación permitiría resolver.

## 3. Manifestaciones posibles de entendimiento

### 3.1. Reconocimiento

Distinguir un concepto, representación o procedimiento cuando aparece.

El reconocimiento puede constituir un primer indicio de familiaridad.

### 3.2. Recuperación

Recordar información o reconstruir una expresión sin consultar directamente el material de referencia.

La recuperación puede proporcionar información sobre disponibilidad y memoria.

### 3.3. Interpretación

Explicar el significado de una expresión, representación o resultado.

Una interpretación deberá examinarse respecto de su precisión y del contexto que presupone.

### 3.4. Reconstrucción

Desarrollar nuevamente un razonamiento a partir de determinados fundamentos.

Permite examinar la relación entre pasos, supuestos y conclusiones.

### 3.5. Justificación

Proporcionar razones que respalden una elección, afirmación o procedimiento.

### 3.6. Aplicación

Utilizar el conocimiento para abordar una situación pertinente.

La aplicación podrá ser rutinaria, parcialmente novedosa o considerablemente diferente de las situaciones practicadas.

### 3.7. Reconocimiento de condiciones de validez

Identificar bajo qué circunstancias puede utilizarse una propiedad y cuándo resulta inconveniente hacerlo.

### 3.8. Transferencia

Utilizar lo aprendido cuando cambian características relevantes de la tarea, representación, contexto o problema.

### 3.9. Evaluación crítica

Identificar errores, contradicciones, limitaciones, supuestos implícitos o explicaciones alternativas.

### 3.10. Enseñanza

Adaptar una explicación a las necesidades de otra persona, responder preguntas y modificar la exposición cuando se producen dificultades de comprensión.

Estas manifestaciones pueden relacionarse entre sí.

Su enumeración no establece una secuencia universal que toda persona deba recorrer en el mismo orden.

## 4. Comprensión multidimensional

Consideremos una valoración sobre la transformada de Fourier.

Una expresión como «dominio del 78 %» resultaría difícil de interpretar sin conocer el instrumento, las dimensiones consideradas, sus ponderaciones y las condiciones de las observaciones.

Se propone comenzar mediante perfiles descriptivos.

| Dimensión | Observación ilustrativa | Limitación |
|---|---|---|
| Interpretación física | Explicó la relación entre señal y contenido frecuencial. | Se utilizó un ejemplo conocido. |
| Definición matemática | Reconstruyó la integral bajo una convención. | No se examinaron otras convenciones. |
| Derivación | Justificó el desplazamiento temporal. | Utilizó una pista sobre el cambio de variable. |
| Aplicación computacional | Implementó una simulación. | No justificó la selección de parámetros. |
| Interpretación gráfica | Identificó determinadas componentes. | Tuvo dificultades con la fase. |
| Condiciones de validez | Reconoció parte de los supuestos. | Omitió una restricción relevante. |
| Transferencia | Utilizó una propiedad en una señal diferente. | La estructura del problema permaneció cercana. |
| Disponibilidad temporal | Existe una actuación satisfactoria anterior. | Requiere comprobación actual. |

El perfil anterior es un ejemplo sintético.

Cada dimensión necesitará actividades y criterios adecuados.

## 5. Capacidades intelectuales de interés

La memoria fundacional identifica seis capacidades principales y una séptima posibilidad relacionada con la generación de conocimiento.

### 5.1. Estructuración

Comprende la capacidad de identificar elementos relevantes, organizarlos, establecer relaciones y justificar una estructura en función de un propósito.

Se podrá examinar modificando el destinatario, la finalidad o las fuentes disponibles.

### 5.2. Fundamentación

Comprende la capacidad de identificar de dónde proceden las afirmaciones, qué supuestos utilizan y qué razones las respaldan.

Una actividad informativa consiste en retirar una fuente y observar qué conclusiones pierden fundamento.

### 5.3. Comprensión

Comprende la construcción y utilización de interpretaciones propias dentro del alcance considerado.

Podrá examinarse mediante reconstrucción, explicación, predicción y variaciones pertinentes.

### 5.4. Integración

Comprende la capacidad de establecer relaciones justificadas entre conocimientos adquiridos en contextos diferentes.

Se deberá examinar también si el estudiante reconoce dónde deja de funcionar una analogía.

### 5.5. Evaluación

Comprende el examen crítico de procedimientos, afirmaciones, modelos y resultados.

Una situación especialmente informativa consiste en presentar una respuesta correcta obtenida mediante un paso inválido.

### 5.6. Autonomía

Comprende la capacidad de dirigir la actividad de aprendizaje, seleccionar estrategias, reconocer dificultades y utilizar responsablemente los recursos disponibles.

### 5.7. Generación

Comprende la formulación de preguntas, hipótesis, alternativas, explicaciones, modelos o soluciones que amplían las posibilidades de trabajo de la persona.

La identificación de una contribución científicamente original requerirá procedimientos adicionales de contraste.

## 6. Relaciones entre las capacidades

Una persona puede desarrollar una interpretación profunda de determinados fenómenos y experimentar dificultades para estructurar una exposición extensa.

Otra puede organizar materiales con gran precisión y conservar dificultades conceptuales importantes.

Una tercera puede producir implementaciones funcionales mientras depende de decisiones de diseño adoptadas por otras personas.

Por ello, los perfiles deberán admitir desarrollos desiguales.

La utilización de una puntuación agregada requeriría identificar qué información se pierde y qué decisión se pretende facilitar mediante esa simplificación.

## 7. Especificación de una capacidad

Para que una capacidad resulte suficientemente precisa se propone describirla mediante los siguientes elementos.

\[
C=(a,o,\mathcal{T},\mathcal{K},q)
\]

Donde:

- \(a\) identifica la actividad.
- \(o\) representa el objeto sobre el que se actúa.
- \(\mathcal{T}\) representa una familia de tareas.
- \(\mathcal{K}\) representa las condiciones relevantes.
- \(q\) representa los criterios de calidad.

Consideremos la siguiente formulación.

> Resolver problemas de transformada de Fourier.

Su alcance resulta muy amplio.

Una descripción más informativa sería la siguiente.

> Justificar el efecto de un desplazamiento temporal sobre la representación frecuencial de señales para las cuales se utiliza la definición integral indicada, conservando las convenciones de notación y sin consultar una derivación resuelta.

Esta descripción permite identificar el objeto, la actividad y determinadas condiciones.

La especificación deberá evitar una granularidad tan elevada que cada ejercicio termine representando una capacidad completamente independiente.

## 8. Capacidad, tarea y resultado

Una misma capacidad puede observarse mediante varias tareas.

Una misma tarea puede requerir varias capacidades.

Resolver un ejercicio de telecomunicaciones puede involucrar:

- Interpretación del enunciado.
- Selección de un modelo.
- Conversión de unidades.
- Manipulación algebraica.
- Interpretación física.
- Comprobación de plausibilidad.

Un resultado incorrecto no identifica automáticamente cuál de estas capacidades explica la dificultad.

El diagnóstico requerirá examinar el procedimiento o formular comprobaciones adicionales.

## 9. Aprendizaje de relaciones

Una persona puede conocer dos conceptos por separado y desconocer la relación que los conecta.

Por ejemplo, puede comprender la operación de convolución y reconocer la definición de la transformada de Fourier.

Aun así, puede desconocer cómo se relacionan ambas operaciones bajo condiciones determinadas.

La relación constituye, en este caso, un objeto de aprendizaje adicional.

Su conocimiento puede permitir elegir una estrategia diferente para resolver un problema.

El modelo deberá permitir que una relación sea examinada independientemente de sus elementos extremos.

## 10. Comprensión procedimental e interpretación conceptual

Consideremos cuatro situaciones.

| Ejecución de un procedimiento | Justificación | Interpretación posible |
|---|---|---|
| Satisfactoria | Satisfactoria | Existen observaciones favorables sobre ambas actividades. |
| Satisfactoria | Insuficiente | Puede existir dominio operativo con dificultades de fundamentación. |
| Insuficiente | Satisfactoria | Puede existir comprensión conceptual con dificultades de ejecución. |
| Insuficiente | Insuficiente | Se requieren observaciones adicionales para localizar la dificultad. |

La clasificación deberá considerar la calidad del instrumento.

Una dificultad expresiva puede afectar a la justificación observada.

Un error aritmético puede afectar al resultado sin invalidar la estrategia.

## 11. Comprensión y cambio de representación

La capacidad de pasar de una representación a otra puede aportar información importante.

Un estudiante puede examinar la misma señal mediante las siguientes representaciones.

- Descripción verbal.
- Expresión matemática.
- Gráfico temporal.
- Representación frecuencial.
- Secuencia de muestras.
- Código de simulación.

La plataforma podrá diseñar actividades que requieran predecir o explicar cómo cambia una representación cuando se modifica otra.

El valor de la actividad dependerá de la relación que se desee examinar.

Una conversión realizada automáticamente por una herramienta deberá distinguirse de la interpretación de esa conversión por el estudiante.

## 12. Comprensión y condiciones de validez

Una persona puede recordar una fórmula y utilizarla correctamente en ejercicios habituales.

La dificultad aparece cuando el problema se encuentra fuera de las condiciones bajo las cuales fue aprendida.

Por ello, una parte de las actividades deberá permitir examinar preguntas como las siguientes.

- ¿Qué supuesto hace posible este paso?
- ¿Qué cambiaría si retiramos esa condición?
- ¿Existe un caso en el que el procedimiento falle?
- ¿Qué información adicional necesitamos?
- ¿Qué parte del resultado sigue siendo válida?
- ¿Podemos construir un contraejemplo?

La capacidad de reconocer una limitación puede ser tan relevante como obtener una solución.

## 13. Transferencia

### 13.1. Problema de la novedad

Una tarea puede parecer diferente y conservar esencialmente el mismo procedimiento.

Cambiar los valores numéricos de un ejercicio puede proporcionar una oportunidad de práctica.

Cambiar el tipo de representación, retirar una fórmula conocida o modificar un supuesto puede introducir una dificultad distinta.

Para interpretar una actividad de transferencia deberá indicarse qué ha cambiado respecto de la experiencia anterior.

### 13.2. Dimensiones de variación

| Dimensión | Ejemplo |
|---|---|
| Valores | Modificar parámetros numéricos. |
| Representación | Pasar de una ecuación a una gráfica. |
| Contexto | Utilizar un principio en otra disciplina. |
| Objetivo | Pasar del cálculo a la justificación. |
| Condiciones | Retirar un supuesto utilizado en los ejemplos. |
| Procedimiento | Exigir una estrategia diferente. |
| Destinatario | Adaptar una explicación a otra audiencia. |
| Recursos | Resolver con un conjunto diferente de herramientas. |
| Tiempo | Recuperar una capacidad después de un intervalo. |

### 13.3. Alcance de la transferencia observada

Una actuación satisfactoria ante una variante determinada aporta información sobre esa variación.

La generalización a otras condiciones deberá justificarse.

El sistema deberá conservar la posibilidad de que una persona transfiera una capacidad entre determinadas representaciones y experimente dificultades al cambiar de dominio.

## 14. Retención y disponibilidad

La existencia de una capacidad demostrada en una fecha anterior constituye información sobre aquel momento.

Su disponibilidad actual requiere considerar nuevas observaciones.

La ausencia de utilización durante un período prolongado puede justificar una invitación a comprobarla.

No permitirá afirmar automáticamente que se ha perdido.

Se propone distinguir al menos los siguientes casos.

- Capacidad observada recientemente.
- Capacidad observada anteriormente.
- Capacidad pendiente de comprobación actual.
- Recuperación satisfactoria.
- Recuperación con asistencia.
- Dificultad observada en una nueva comprobación.
- Evidencia insuficiente para comparar.

La conservación de una capacidad y la facilidad para recuperarla pueden constituir dimensiones diferentes.

## 15. Consolidación, corrección y regresión

Una persona puede demostrar una capacidad inicialmente y presentar dificultades en actuaciones posteriores.

Antes de interpretar esta diferencia como regresión deberán examinarse las condiciones.

- ¿La tarea posterior era comparable?
- ¿La asistencia fue equivalente?
- ¿Se modificó el instrumento?
- ¿Se utilizó una representación diferente?
- ¿La primera actuación podía haberse basado en una solución reciente?
- ¿Se produjo un error circunstancial?
- ¿Apareció información nueva que obligó a revisar el criterio?

La historia deberá conservar las observaciones contradictorias.

Una valoración anterior podrá dejar de considerarse suficiente sin borrar el registro de la actuación original.

## 16. Aprender mediante la enseñanza

Explicar un conocimiento a otra persona puede exigir seleccionar ideas centrales, reconocer dependencias, utilizar ejemplos y anticipar dificultades.

U-MindFlow podrá utilizar actividades de enseñanza para examinar determinadas capacidades.

Se distinguirán aspectos como los siguientes.

- Corrección conceptual.
- Selección de fundamentos.
- Coherencia de la exposición.
- Adaptación al destinatario.
- Capacidad de responder objeciones.
- Reconocimiento de límites.
- Capacidad de corregir una explicación.

Una explicación dirigida a un principiante puede utilizar simplificaciones legítimas.

El estudiante deberá poder identificar dónde deja de resultar adecuada una simplificación cuando se le solicite mayor precisión.

## 17. Modalidades de expresión

Una persona puede expresar su comprensión mediante texto, voz, diagramas, fórmulas, simulaciones, demostraciones o actividades prácticas.

Las modalidades introducen exigencias diferentes.

Una exposición oral puede requerir organizar una respuesta en tiempo limitado.

Un documento escrito puede permitir varias revisiones.

Una pizarra puede facilitar la representación espacial y la interacción entre expresiones.

La valoración deberá distinguir la capacidad que se desea examinar de las habilidades adicionales exigidas por el medio.

Cuando resulte posible, se ofrecerán modalidades alternativas para contrastar interpretaciones dudosas.

## 18. Metacognición

El estudiante puede tener una apreciación de su propia comprensión que difiera de su desempeño observado.

La plataforma podrá permitir que exprese su confianza antes de realizar una actividad y examine posteriormente la correspondencia entre su expectativa y el resultado.

| Confianza declarada | Desempeño | Cuestión que conviene explorar |
|---|---|---|
| Alta | Satisfactorio | ¿Se mantiene la capacidad ante otra variante? |
| Alta | Insuficiente | ¿Qué aspecto de la dificultad pasó inadvertido? |
| Baja | Satisfactorio | ¿Qué llevó al estudiante a subestimar su capacidad? |
| Baja | Insuficiente | ¿Conseguía identificar previamente la dificultad? |

Una observación aislada permite iniciar una reflexión.

La caracterización de patrones de calibración requerirá varias actividades comparables y criterios adecuados.

## 19. Aprendizaje colectivo e individual

Una persona puede desarrollar un proyecto en grupo y comprender únicamente determinados componentes.

El resultado colectivo podrá respaldar afirmaciones sobre la capacidad del equipo para producir un resultado.

La atribución de capacidades individuales requerirá información sobre la contribución, las decisiones y las actuaciones de cada participante.

La plataforma podrá facilitar actividades de revisión individual que permitan examinar componentes desarrollados por otros miembros.

Estas actividades deberán preservar el contexto de colaboración.

## 20. Qué significa progresar

Se considerarán posibles manifestaciones de progreso las siguientes.

- Resolver una clase de problemas anteriormente inaccesible.
- Reconstruir un razonamiento que antes requería consulta.
- Reconocer una condición de validez anteriormente omitida.
- Utilizar un conocimiento en una representación distinta.
- Formular una pregunta más precisa.
- Identificar una contradicción antes inadvertida.
- Seleccionar una estrategia más adecuada.
- Reconocer cuándo solicitar ayuda.
- Organizar materiales de un dominio distinto.
- Justificar una decisión frente a una objeción nueva.
- Detectar que una interpretación anterior era insuficiente.

La aparición de más dudas, preguntas o limitaciones reconocidas puede acompañar un progreso intelectual.

La plataforma deberá evitar interpretar cada aumento de incertidumbre declarada como deterioro.

## 21. Límites del modelo

La definición de trabajo no establece que todas las dimensiones sean independientes desde el punto de vista psicológico.

Tampoco determina una métrica universal de entendimiento.

La selección de dimensiones responde inicialmente a necesidades de representación y análisis del producto.

Su validez, utilidad y relación deberán investigarse.

El modelo de aprendizaje deberá revisarse especialmente si conduce a inferencias sistemáticamente injustificadas o impide representar capacidades importantes para los estudiantes.

<!-- FIN DE ARCHIVO 01_FOUNDATIONS/learning/LEARNING_MODEL.md -->

---

Original [01_FOUNDATIONS/synthesis/REFERENCE_CASES.md](../../01_FOUNDATIONS/synthesis/REFERENCE_CASES.md)

<!-- INICIO DE ARCHIVO 01_FOUNDATIONS/synthesis/REFERENCE_CASES.md -->

# Casos de referencia para la integración de los fundamentos

| Campo | Valor |
|---|---|
| Identificador | `UMF-REFERENCE-CASES` |
| Versión documental | 0.1 |
| Estado | `PROPOSED` |
| Fases relacionadas | A02, A03, A05, A08 y A10 |

## 1. Propósito

Los casos de referencia permiten examinar si los modelos conceptuales de U-MindFlow producen interpretaciones compatibles cuando se aplican conjuntamente.

Una definición puede resultar satisfactoria dentro de su documento y producir contradicciones al combinarse con otros fundamentos.

Los casos siguientes han sido construidos deliberadamente para examinar esas dificultades.

Todos son sintéticos.

Las respuestas esperadas representan criterios conceptuales propuestos.

Su presencia en este documento no constituye una ejecución de pruebas ni evidencia de efectividad educativa.

## 2. Procedimiento de utilización

Para cada caso se recomienda identificar:

1. Información disponible.
2. Objetos involucrados.
3. Relaciones pertinentes.
4. Historia afectada.
5. Actividad observada.
6. Inferencias admisibles.
7. Inferencias injustificadas.
8. Incertidumbres.
9. Información adicional necesaria.
10. Consecuencias sobre otros documentos.

Cuando dos modelos produzcan respuestas incompatibles, deberá registrarse la contradicción y revisarse el fundamento correspondiente.

## 3. SCN-0001 — Documento excelente y capacidad observada

### Situación

Elena prepara una explicación sobre la continuidad de funciones.

Define continuidad en un punto, incluye ejemplos y utiliza una representación gráfica.

Posteriormente se le presenta una función definida por partes y se le solicita determinar qué condición debe satisfacer un parámetro para que sea continua.

Elena identifica correctamente los límites laterales y justifica su respuesta.

### Información adicional

La explicación fue elaborada con fuentes identificadas.

Durante la segunda actividad no se registraron ayudas internas.

El procedimiento escrito se encuentra disponible.

### Interpretación esperada

El documento puede recibir una valoración favorable respecto de su calidad.

La segunda actividad proporciona evidencia favorable sobre la aplicación de las condiciones de continuidad en esa clase de problemas.

La ausencia de ayuda interna registrada deberá interpretarse dentro de su alcance.

### Inferencias injustificadas

- Dominio completo del análisis matemático.
- Capacidad garantizada de demostrar cualquier resultado relacionado.
- Ausencia absoluta de apoyo externo.
- Retención futura garantizada.

### Pregunta de contraste

¿Qué ocurriría si el estudiante resolviera correctamente el ejercicio mediante un procedimiento memorizado y no pudiera justificar los límites utilizados?

## 4. SCN-0002 — Documento excelente y evidencia insuficiente

### Situación

Andrés incorpora una explicación rigurosa sobre derivación.

La explicación fue generada por una inteligencia artificial a partir de materiales proporcionados.

Andrés acepta la propuesta completa y decide conservarla.

No se dispone de otra actividad.

### Interpretación esperada

La historia documental registra la incorporación y su procedencia.

Puede conservarse que Andrés revisó o aceptó la propuesta si existe esa información.

La capacidad de reconstruir o aplicar el razonamiento permanece sin evaluación suficiente.

### Principios relacionados

P-05, P-06, P-09 y P-16.

### Pregunta de contraste

¿Qué información adicional permitiría distinguir una aceptación deliberada después de comprender el razonamiento de una aceptación orientada únicamente a completar el documento?

## 5. SCN-0003 — Documento deficiente y evidencia favorable

### Situación

Valeria conserva apuntes manuscritos desordenados.

Su página contiene abreviaturas, expresiones incompletas y referencias difíciles de interpretar fuera de contexto.

Durante una sustentación recibe la afirmación de que toda función continua es diferenciable.

Construye el contraejemplo de la función valor absoluto.

Calcula las derivadas laterales en el origen y explica por qué no coinciden.

### Interpretación esperada

Los materiales presentan dificultades de comunicación documental.

La actuación proporciona evidencia favorable sobre la capacidad de cuestionar esa afirmación, construir un contraejemplo y justificar el resultado.

Ambas valoraciones deberán coexistir.

### Pregunta de contraste

¿Cambiaría la interpretación si la dificultad documental estuviera relacionada con una necesidad de accesibilidad?

## 6. SCN-0004 — Material insuficiente y ausencia de respuesta

### Situación

Mateo conserva una explicación incompleta sobre límites.

Inicia una actividad y cierra la aplicación antes de enviar una respuesta.

La causa del cierre es desconocida.

### Interpretación esperada

Existe información sobre una actividad iniciada.

La ausencia de respuesta deberá distinguirse de una resolución incorrecta.

La plataforma podrá ofrecer la posibilidad de reanudar el trabajo.

### Inferencias injustificadas

- Desconocimiento del concepto.
- Falta de esfuerzo.
- Abandono deliberado.
- Dificultad conceptual confirmada.

### Pregunta de contraste

¿Qué mecanismos permitirían recuperar la actividad sin exigir al estudiante que justifique una interrupción?

## 7. Matriz de cierre conceptual de A02

| Caso | Calidad documental | Evidencia de capacidad | Interpretación principal |
|---|---|---|---|
| SCN-0001 | Alta | Favorable y acotada | Ambas dimensiones cuentan con respaldo. |
| SCN-0002 | Alta | Insuficiente | La aceptación documental no demuestra la capacidad. |
| SCN-0003 | Baja | Favorable y acotada | La calidad del material no determina toda la actuación. |
| SCN-0004 | Baja o incompleta | Insuficiente | Se conserva la incertidumbre. |

Un modelo que asigne el mismo estado a los dos primeros casos por disponer de documentos excelentes perderá una distinción fundamental.

Un modelo que asigne el mismo estado a los dos últimos por disponer de apuntes deficientes producirá una pérdida equivalente.

## 8. SCN-0005 — Rechazo correcto de una modificación de IA

### Situación

Una inteligencia artificial propone sustituir la afirmación:

> Toda función diferenciable en un punto es continua en ese punto.

Por la afirmación inversa:

> Toda función continua en un punto es diferenciable en ese punto.

El estudiante identifica el problema, utiliza \(f(x)=|x|\), explica el comportamiento de las derivadas laterales y rechaza la modificación.

### Cambios observados

| Historia | Resultado |
|---|---|
| Documental | El contenido original permanece intacto. |
| Conceptual | Puede registrarse la justificación de la posición mantenida. |
| Organizativa | No existe necesariamente un cambio. |
| Capacidades | Existe una actuación potencialmente informativa. |

### Interpretación esperada

La plataforma deberá permitir conservar la actuación sin exigir que se acepte una edición.

La capacidad para construir y justificar el contraejemplo podrá examinarse mediante criterios apropiados.

### Referencias fundacionales

U13 y T19.

## 9. SCN-0006 — Corrección válida aceptada sin justificación

### Situación

Una IA detecta un error en una derivación y propone una corrección correcta.

El estudiante acepta el cambio sin formular una explicación ni realizar otra actividad.

### Interpretación esperada

La revisión documental se conserva.

El sistema podrá proponer una comprobación posterior.

La valoración de una capacidad independiente deberá permanecer sin modificaciones atribuibles exclusivamente a la aceptación.

### Referencia fundacional

T03.

## 10. SCN-0007 — Fourier en tres contextos

### Situación

Un estudiante incorpora materiales relacionados con Fourier desde tres áreas.

| Contexto | Actividad |
|---|---|
| Matemáticas | Estudiar la definición y propiedades de la transformada continua. |
| Comunicaciones | Interpretar el efecto de una modulación sobre el espectro. |
| Procesamiento digital | Utilizar una transformada discreta para analizar una secuencia finita. |

### Dificultad

Los tres contextos están relacionados, pero el tercero puede utilizar objetos matemáticos y condiciones distintas de los dos primeros.

### Interpretación esperada

El sistema podrá reconocer una familia común de conceptos y relaciones.

Deberá distinguir la transformada continua, la transformada de Fourier en tiempo discreto y la transformada discreta de Fourier cuando esas diferencias sean pertinentes.

Las aplicaciones de comunicaciones podrán referirse a propiedades matemáticas compartidas sin exigir duplicar innecesariamente cada definición.

### Inferencias injustificadas

- Identificar todas las transformaciones como una única operación intercambiable.
- Atribuir dominio de procesamiento digital por haber demostrado una propiedad de la transformada continua.
- Atribuir equivalencia únicamente por la presencia de la palabra Fourier.

### Pregunta de contraste

¿Qué información debe conservarse para que el estudiante pueda descubrir la relación sin perder las diferencias entre los objetos matemáticos?

## 11. SCN-0008 — Tres significados de control

### Situación

Una colección contiene los siguientes materiales.

1. Control de estabilidad de un sistema dinámico.
2. Control de acceso a una red.
3. Control de versiones de un programa.

Un mecanismo de búsqueda identifica la palabra «control» en los tres documentos.

### Interpretación esperada

La coincidencia terminológica permite sugerir una exploración.

Los significados deberán permanecer diferenciados.

Una analogía posterior podrá examinar aspectos como supervisión, restricciones o modificación de estados.

La existencia de una analogía no establecerá identidad entre los conceptos.

### Pregunta de contraste

¿Qué tendría que justificar el sistema para presentar una conexión conceptual y qué información únicamente permite ofrecer una coincidencia de búsqueda?

## 12. SCN-0009 — Una colección organizada por curso y por proyecto

### Situación inicial

Se dispone de cuatro elementos.

| Identificador ilustrativo | Elemento |
|---|---|
| K1 | Transformada de Fourier. |
| K2 | Muestreo. |
| K3 | Análisis de ruido. |
| K4 | Programación científica. |

### Primera fecha

La perspectiva de cursos utiliza la siguiente organización.

| Curso | Elementos |
|---|---|
| Señales y Sistemas | K1, K2 |
| Probabilidad | K3 |
| Computación | K4 |

La perspectiva de proyectos contiene un analizador de audio que utiliza K1 y K4.

### Segunda fecha

El estudiante amplía el proyecto e incorpora K2 y K3.

También modifica la organización del curso de Señales y Sistemas para presentar K2 antes que K1.

### Interpretación esperada

Las dos perspectivas conservan sus propios antecedentes.

El contenido de K1 puede mantenerse sin cambios.

El proyecto dispone ahora de relaciones nuevas.

La reorganización del curso no modifica automáticamente las capacidades demostradas.

El sistema deberá distinguir el proyecto de la primera fecha del proyecto ampliado.

### Pregunta de contraste

Si posteriormente se elimina la perspectiva de cursos, ¿qué razones justificarían eliminar alguno de los elementos compartidos?

## 13. SCN-0010 — Equivalencia aceptada y posteriormente retirada

### Situación

Un estudiante clasifica como equivalentes dos definiciones de energía de una señal.

Después descubre que una corresponde a una representación continua y otra a una secuencia discreta bajo condiciones de normalización diferentes.

### Interpretación esperada

La equivalencia anterior debe poder retirarse.

Las representaciones originales deberán permanecer disponibles cuando el estudiante decida conservarlas.

La plataforma podrá señalar materiales que utilizaron la equivalencia y solicitar revisión.

La evidencia histórica relacionada deberá mantener el contexto bajo el que se produjo.

### Condición de coherencia

Deshacer una equivalencia no deberá obligar a reconstruir manualmente toda la organización.

## 14. SCN-0011 — Cambio de notación y variante angular

### Situación inicial

El estudiante utiliza:

\[
X(f)=\int_{-\infty}^{\infty}x(t)e^{-j2\pi ft}\,dt
\]

Se le solicita examinar el efecto de sustituir \(x(t)\) por \(x(t-t_0)\).

### Desarrollo de referencia

Sea:

\[
u=t-t_0
\]

Entonces:

\[
t=u+t_0
\]

La transformada queda expresada como:

\[
\int_{-\infty}^{\infty}
x(u)e^{-j2\pi f(u+t_0)}\,du
\]

Separando el factor independiente de \(u\):

\[
e^{-j2\pi ft_0}
\int_{-\infty}^{\infty}
x(u)e^{-j2\pi fu}\,du
\]

Por tanto:

\[
\mathcal{F}\{x(t-t_0)\}
=
e^{-j2\pi ft_0}X(f)
\]

Se considera que la señal satisface las condiciones necesarias para utilizar la definición integral indicada.

### Variación

Se introduce frecuencia angular.

\[
\omega=2\pi f
\]

La propiedad se representa mediante:

\[
\mathcal{F}\{x(t-t_0)\}
=
e^{-j\omega t_0}X(\omega)
\]

Se entiende que la notación de la transformada se adapta consistentemente a la nueva variable.

### Interpretación esperada

La modificación puede conservar el significado matemático.

La capacidad de reconocer la correspondencia deberá examinarse mediante la actuación del estudiante.

Una transformación realizada automáticamente por el editor modificará el documento sin demostrar por sí sola la capacidad para realizar la conversión.

### Referencia fundacional

T15.

## 15. SCN-0012 — Actividad previa y asistencia posterior

### Situación

Una estudiante comienza una demostración sin utilizar asistencia interna.

Identifica correctamente la definición y realiza una sustitución válida.

Posteriormente se bloquea y solicita una pista.

Después de recibirla consigue terminar el procedimiento.

### Interpretación esperada

La historia deberá permitir distinguir:

1. Actividad previa.
2. Momento de solicitud.
3. Información proporcionada.
4. Desarrollo posterior.
5. Resultado final.

La actuación previa podrá aportar información sobre determinadas capacidades.

El resultado completo deberá conservar las condiciones de asistencia.

### Referencia fundacional

T29.

## 16. SCN-0013 — Ayuda externa desconocida

### Situación

Una persona resuelve un problema sin utilizar las herramientas de asistencia de U-MindFlow.

Se desconoce si consultó otros recursos.

### Interpretación esperada

La plataforma puede registrar que no se observaron ayudas internas.

La independencia respecto de apoyos externos permanece sin determinar.

La ausencia de observación no deberá producir una acusación ni una confirmación injustificada de independencia.

## 17. SCN-0014 — Error en una transcripción

### Situación

Una fotografía contiene una expresión matemática correcta.

El reconocimiento automático omite un signo negativo.

La valoración posterior detecta un error conceptual.

### Interpretación esperada

El sistema deberá distinguir el original, la transcripción y el resultado de evaluación.

La corrección de la transcripción deberá permitir revisar la valoración.

La actuación histórica del estudiante no se modifica.

### Referencia fundacional

T07.

## 18. SCN-0015 — Cambio del instrumento de evaluación

### Situación

Una explicación oral fue evaluada inicialmente mediante una rúbrica.

Meses después se utiliza otra rúbrica que exige una condición adicional.

El resultado cambia de satisfactorio a parcialmente satisfactorio.

### Interpretación esperada

Las dos valoraciones deberán conservar sus criterios y fechas.

El cambio no podrá presentarse automáticamente como una pérdida de capacidad.

### Referencia fundacional

T22.

## 19. SCN-0016 — Evidencia contradictoria

### Situación

Una persona ha demostrado correctamente un procedimiento en tres ocasiones.

En una cuarta ocasión fracasa ante una actividad aparentemente semejante.

El cuarto problema utiliza una representación gráfica en lugar de una expresión algebraica.

### Interpretación esperada

Los resultados anteriores deberán conservarse.

La diferencia de representación constituye una hipótesis relevante para explicar la dificultad.

Una actividad adicional podrá examinar la correspondencia entre ambas representaciones.

### Pregunta de contraste

¿Qué condiciones justificarían interpretar el resultado como una regresión y cuáles favorecerían una explicación relacionada con la transferencia?

## 20. SCN-0017 — Problema incompleto

### Situación

El estudiante recibe un problema que solicita determinar la intensidad de corriente en una resistencia.

Se proporciona el valor de la resistencia y se omite cualquier información suficiente sobre la diferencia de potencial o el circuito.

El estudiante responde que no puede determinarse un valor único y explica qué información adicional necesita.

### Interpretación esperada

La respuesta puede constituir evidencia favorable de reconocimiento de condiciones e interpretación del problema.

El evaluador deberá admitir la indeterminación justificada.

### Referencia fundacional

T28.

## 21. SCN-0018 — Revisión de una premisa con consecuencias posteriores

### Situación

Una interpretación incorrecta fue utilizada como fundamento en cinco documentos.

La persona descubre posteriormente un contraejemplo.

### Interpretación esperada

El sistema deberá identificar las relaciones pertinentes y distinguir:

- Dependencia directa.
- Dependencia indirecta.
- Coincidencia terminológica.
- Uso histórico.
- Objeción existente.
- Aplicación todavía válida bajo condiciones adicionales.

La decisión final sobre cada consecuencia requerirá revisión.

### Referencia fundacional

T05.

## 22. SCN-0019 — Identidad histórica S8, B4 y E9

### Situación inicial

La sección S8 aparece como tercer capítulo de un curso y como fundamento de un proyecto.

La sección contiene un bloque B.

La revisión B4 de ese bloque forma parte del contexto de una evidencia E9.

### Modificación

La sección S8 se mueve al quinto capítulo.

El contenido del bloque cambia y se crea B5.

La vista del proyecto continúa utilizando B4 porque una etapa de su desarrollo dependía de aquella formulación.

### Interpretación esperada

- S8 conserva su identidad durante el traslado.
- La posición dentro del curso cambia.
- B4 sigue siendo identificable.
- B5 representa una revisión posterior.
- El proyecto puede conservar una referencia fijada a B4.
- E9 continúa vinculada al contexto original de B4.
- La eliminación de una ubicación no autoriza la eliminación de toda la evidencia.

### Pregunta de contraste

¿Qué debería ocurrir si el estudiante solicita posteriormente eliminar de manera definitiva el contenido de B4?

La respuesta deberá conciliar recuperación, control de información y explicación de las pérdidas históricas.

## 23. SCN-0020 — Pregunta recuperada después de varios meses

### Situación

Una persona había formulado una pregunta relacionada con el diseño de redes inalámbricas.

La postergó porque desconocía determinados fundamentos de probabilidad, programación y modelamiento.

Meses después realiza actividades que proporcionan evidencia sobre algunos de esos fundamentos.

### Interpretación esperada

La plataforma podrá sugerir retomar la pregunta indicando qué observaciones motivan la recomendación.

Deberá identificar las restricciones pendientes y conservar la posibilidad de que el estudiante haya cambiado de interés.

La recomendación no establecerá que la persona está preparada para completar toda la investigación.

## 24. SCN-0021 — Mayor autonomía con mayor utilización de herramientas

### Situación

Durante una primera etapa el estudiante realiza actividades sencillas sin solicitar ayuda.

Durante una segunda etapa desarrolla un proyecto considerablemente más complejo, utiliza referencias externas y solicita asistencia especializada en problemas concretos.

Es capaz de justificar la selección de herramientas, cuestionar respuestas y modificar su estrategia.

### Interpretación esperada

El incremento en la utilización de herramientas no permitirá concluir automáticamente que disminuyó su autonomía.

La comparación deberá considerar dificultad, decisiones, capacidad de supervisión y responsabilidad sobre el proceso.

## 25. SCN-0022 — Recompensas y evidencia

### Situación

Dos estudiantes realizan actividades equivalentes.

Uno dispone de una suscripción con créditos adicionales.

El otro utiliza únicamente las capacidades gratuitas.

Ambos proporcionan actuaciones comparables bajo las condiciones de la tarea.

### Interpretación esperada

El saldo económico no deberá modificar la interpretación de las actividades.

Las diferencias de asistencia efectivamente utilizadas sí podrán formar parte de la información contextual.

### Referencia fundacional

T30.

## 26. SCN-0023 — Estructuración y transferencia

### Situación

Un estudiante recibe cinco fuentes sobre un tema nuevo.

Con asistencia consigue producir un índice coherente.

Posteriormente recibe materiales de un segundo dominio y se le solicita construir una estructura sin utilizar el índice anterior como plantilla.

### Preguntas de observación

- ¿Identifica conceptos centrales?
- ¿Reconoce diferencias entre fundamentos y aplicaciones?
- ¿Puede justificar una secuencia?
- ¿Reconoce alternativas?
- ¿Modifica la estructura cuando aparece una fuente contradictoria?
- ¿Distingue las exigencias de destinatarios diferentes?

### Interpretación esperada

El primer resultado proporciona información sobre una construcción asistida.

El segundo puede aportar información sobre la reutilización del proceso de estructuración.

La atribución causal de cualquier mejora a U-MindFlow requerirá una investigación adicional.

## 27. SCN-0024 — Un proyecto grupal excelente

### Situación

Un equipo desarrolla exitosamente una plataforma de software.

Una integrante ha implementado la interfaz y otra persona ha desarrollado el subsistema de persistencia.

Durante una sustentación individual, la primera integrante reconoce que desconoce cómo se resuelven los conflictos de escritura.

### Interpretación esperada

La calidad del proyecto colectivo puede conservarse.

La actuación individual deberá interpretarse respecto del componente correspondiente.

La plataforma podrá proponer una actividad de aprendizaje sobre la parte que la participante desea comprender.

El descubrimiento de la dificultad no deberá eliminar el reconocimiento de sus contribuciones anteriores.

## 28. Criterios de coherencia conjunta

Un modelo conceptual suficientemente desarrollado debería admitir los siguientes resultados.

- Documento mejorado sin nueva evidencia de comprensión.
- Nueva evidencia de capacidad sin modificación documental.
- Dos conceptos distintos con una denominación compartida.
- Un mismo elemento utilizado en perspectivas diferentes.
- Una representación nueva de un significado existente.
- Una interpretación histórica corregida.
- Una solicitud de ayuda compatible con autonomía.
- Una pregunta abierta compatible con progreso.
- Una relación sugerida pendiente de confirmación.
- Una respuesta indeterminada correctamente justificada.
- Una evaluación modificada sin cambio en la actuación original.
- Una limitación descubierta que mejora una decisión.
- Una clasificación retrospectiva diferenciada de la historia original.
- Una evidencia cuya información de asistencia permanece incompleta.
- Una relación de dependencia válida únicamente dentro de un contexto.

## 29. Estado de validación

Los casos proporcionan una primera batería de revisión conceptual.

Su desarrollo permite examinar si las definiciones producen respuestas razonables y localizar aspectos que requieren precisión.

Permanecen pendientes:

- Revisión independiente de las interpretaciones.
- Incorporación de situaciones aportadas por estudiantes reales con autorización.
- Identificación de condiciones adversas adicionales.
- Traducción a requisitos verificables.
- Traducción a casos de prueba cuando exista implementación.
- Evaluación de la utilidad efectiva de los modelos.

La ejecución futura de una prueba técnica deberá registrarse en `07_VERIFICATION/`.

Los estudios destinados a determinar consecuencias educativas deberán registrarse en `08_RESEARCH/`.

<!-- FIN DE ARCHIVO 01_FOUNDATIONS/synthesis/REFERENCE_CASES.md -->
