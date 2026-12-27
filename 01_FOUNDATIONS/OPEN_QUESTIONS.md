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