<!-- INICIO DE ARCHIVO 00_GOVERNANCE/GOVERNANCE.md -->

# Gobierno y proceso de toma de decisiones

| Campo | Valor |
|---|---|
| Identificador | `UMF-GOVERNANCE` |
| Versión documental | 0.1 |
| Estado | Propuesta inicial |
| Ámbito | Proyecto completo |

## 1. Propósito

El desarrollo de U-MindFlow requerirá tomar decisiones en condiciones de información incompleta.

Algunas decisiones dependerán de necesidades observadas en estudiantes. Otras se apoyarán en argumentos conceptuales, experimentos, restricciones técnicas, disponibilidad de recursos o preferencias de diseño.

El presente documento establece cómo distinguir estas situaciones, qué autoridad corresponde a cada participante y cómo conservar las razones que justifican una decisión.

El procedimiento deberá permitir avanzar con información suficiente para el problema actual y revisar posteriormente las elecciones cuando aparezcan razones mejores.

## 2. Principios de gobierno

### 2.1. Proporcionalidad

La cantidad de análisis, documentación y aprobación requerida deberá guardar relación con las consecuencias de la decisión.

Modificar un error ortográfico y modificar el significado de una valoración de aprendizaje requieren procedimientos diferentes.

### 2.2. Trazabilidad

Las decisiones relevantes deberán poder relacionarse con el problema que pretendían resolver, las alternativas examinadas y los motivos de la elección.

### 2.3. Revisión

Una decisión aprobada podrá cuestionarse cuando aparezcan nuevas evidencias, restricciones o argumentos.

La revisión deberá preservar el antecedente y explicar el cambio de posición.

### 2.4. Independencia entre intención y resultado

La aprobación de un diseño establece qué comportamiento se desea obtener.

La verificación establece qué comportamiento se ha observado.

La investigación establece qué conclusiones pueden sostenerse sobre las consecuencias de ese comportamiento.

Cada afirmación deberá conservar su fundamento correspondiente.

### 2.5. Conservación de incertidumbre

Cuando la información disponible resulte insuficiente, deberá registrarse qué se desconoce y qué decisión provisional permite continuar.

La ausencia de una respuesta definitiva puede ser compatible con el avance del proyecto.

### 2.6. Responsabilidad humana

Las decisiones que alteren el mandato, los derechos del estudiante, las obligaciones económicas o el significado de sus valoraciones deberán conservar una autoridad humana identificable.

Los agentes de inteligencia artificial podrán contribuir al análisis y a la ejecución dentro de la autoridad que se les haya delegado.

## 3. Estructura de responsabilidades

Durante la etapa personal del proyecto, una misma persona podrá desempeñar varias responsabilidades.

La separación conceptual de funciones permitirá reconocer qué tipo de juicio se está realizando y facilitará una eventual distribución del trabajo.

| Responsabilidad | Función |
|---|---|
| Dirección del proyecto | Mantener la finalidad, aprobar cambios estratégicos y resolver prioridades. |
| Responsabilidad de producto | Representar las necesidades del estudiante y evaluar la utilidad de las capacidades. |
| Responsabilidad conceptual | Examinar la coherencia de los fundamentos y las definiciones. |
| Responsabilidad de arquitectura | Evaluar las consecuencias estructurales y técnicas de las decisiones. |
| Responsabilidad de investigación | Diseñar estudios y delimitar las inferencias justificadas. |
| Responsabilidad de implementación | Materializar los comportamientos especificados. |
| Responsabilidad de verificación | Comprobar el comportamiento del sistema e identificar discrepancias. |
| Responsabilidad de operación | Mantener la continuidad, recuperación y distribución del producto. |

La dirección del proyecto conserva inicialmente la autoridad final sobre las decisiones estratégicas.

La aprobación técnica de una implementación no implica aprobación científica de una hipótesis relacionada.

## 4. Autoridad de los participantes

### 4.1. Responsable del proyecto

Podrá aprobar o rechazar modificaciones del mandato, alcance, prioridades y compromisos externos.

También podrá delegar decisiones acotadas, definir restricciones y solicitar auditorías o revisiones.

Toda delegación deberá interpretarse dentro del ámbito de la tarea correspondiente.

### 4.2. Colaboradores humanos

Podrán proponer modificaciones, desarrollar documentos, implementar capacidades, ejecutar verificaciones y cuestionar decisiones anteriores.

Su autoridad dependerá de las responsabilidades que se les hayan asignado.

### 4.3. Agentes de inteligencia artificial

Podrán desempeñar funciones de análisis, diseño, implementación, investigación documental, revisión y verificación.

Podrán adoptar decisiones locales necesarias para completar una tarea autorizada cuando sean compatibles con las reglas vigentes y sus consecuencias estén suficientemente delimitadas.

Deberán distinguir sus recomendaciones de las decisiones aprobadas por la dirección.

Una respuesta anterior de un agente carece de autoridad normativa por el mero hecho de haber sido producida durante el desarrollo.

### 4.4. Estudiantes y participantes de investigaciones

Los estudiantes que participen en evaluaciones podrán proporcionar información sobre sus necesidades, experiencias, dificultades y resultados.

Sus observaciones deberán conservarse con el contexto necesario para interpretarlas.

Una preferencia individual puede justificar una investigación adicional. Su generalización requerirá evidencia apropiada.

## 5. Categorías de decisión

### 5.1. Decisiones fundacionales

Afectan la identidad del proyecto, sus compromisos fundamentales o la naturaleza del problema que pretende resolver.

Incluyen modificaciones relacionadas con las siguientes cuestiones.

- Finalidad educativa.
- Autoridad del estudiante.
- Interpretación del entendimiento.
- Privacidad y control de materiales.
- Separación entre contenido y capacidad.
- Desarrollo de autonomía.
- Uso de información personal para fines distintos del aprendizaje autorizado.

Requieren aprobación explícita de la dirección y registro de sus fundamentos.

### 5.2. Decisiones estratégicas

Afectan la población, el alcance, las prioridades generales, la orientación comercial o los compromisos de largo plazo.

Pueden incluir la incorporación de una nueva disciplina, una modificación del modelo económico o la adopción de una relación institucional.

Requieren una evaluación de consecuencias y aprobación de la autoridad correspondiente.

### 5.3. Decisiones arquitectónicas

Afectan responsabilidades, contratos, tecnologías, persistencia, distribución, interoperabilidad o evolución del sistema.

Deberán documentarse en el ámbito arquitectónico cuando su inversión o sustitución pueda resultar costosa.

Cuando una elección arquitectónica afecte un compromiso fundacional, deberá elevarse también a la categoría correspondiente.

### 5.4. Decisiones de diseño

Afectan el comportamiento detallado de una capacidad, la interacción, la representación de información o la comunicación entre componentes.

Podrán resolverse dentro del ámbito especializado mientras respeten las decisiones de nivel superior.

### 5.5. Decisiones locales de implementación

Comprenden elecciones acotadas sobre algoritmos, estructuras internas, organización de funciones, tratamiento local de errores y otros detalles reversibles.

Podrán adoptarse durante la ejecución ordinaria sin generar un registro general para cada cambio.

### 5.6. Decisiones de investigación

Afectan hipótesis, protocolos, criterios de evaluación, selección de participantes, métricas e interpretación de resultados.

Deberán conservar la distinción entre decisiones adoptadas antes de observar los resultados y análisis realizados posteriormente.

## 6. Matriz de intervención

| Cambio | Ejecución ordinaria | Registro duradero | Aprobación estratégica |
|---|---|---|---|
| Corrección ortográfica | Permitida | Generalmente innecesario | Innecesaria |
| Mejora local de código compatible | Permitida | Historial del código | Innecesaria |
| Cambio de contrato público | Según delegación | Necesario | Según impacto |
| Sustitución de motor de persistencia | Análisis y prototipo autorizables | Necesario | Según consecuencias |
| Cambio de significado de una valoración | Requiere revisión | Necesario | Necesaria |
| Incorporación de un proveedor con acceso a materiales privados | Requiere revisión de datos y permisos | Necesario | Necesaria |
| Modificación del mandato | Propuesta y análisis | Necesario | Necesaria |
| Cambio de condición comercial | Propuesta y análisis | Necesario | Necesaria |
| Eliminación irreversible de información existente | Requiere autorización aplicable | Necesario | Según autoridad y alcance |

Una tarea ya autorizada deberá ejecutarse dentro de su alcance sin solicitar reiteradamente la misma aprobación.

La existencia de incertidumbre sobre una parte del trabajo tampoco deberá impedir el avance de actividades independientes y reversibles.

## 7. Prueba de materialidad

Una decisión deberá considerarse material cuando responda afirmativamente a una o varias de las siguientes preguntas y sus consecuencias sean significativas.

1. ¿Modifica lo que prometemos al estudiante?
2. ¿Cambia el significado de información existente?
3. ¿Afecta la posibilidad de recuperar el historial?
4. ¿Introduce una dependencia difícil de sustituir?
5. ¿Modifica quién puede acceder a información privada?
6. ¿Cambia la interpretación de una capacidad observada?
7. ¿Introduce una obligación económica relevante?
8. ¿Obliga a realizar migraciones?
9. ¿Limita una posibilidad futura considerada fundamental?
10. ¿Modifica un contrato utilizado por varios componentes?
11. ¿Puede invalidar resultados de investigación anteriores?
12. ¿Resultaría difícil comprender en el futuro por qué se adoptó?

Las respuestas permitirán determinar el nivel de documentación y revisión conveniente.

## 8. Ciclo de vida de una decisión

Una decisión podrá atravesar distintos estados.

| Estado | Significado |
|---|---|
| `DRAFT` | Existe una formulación preliminar todavía incompleta. |
| `PROPOSED` | La propuesta está suficientemente desarrollada para ser examinada. |
| `ACCEPTED` | La autoridad correspondiente ha aprobado la decisión. |
| `DEFERRED` | La resolución se ha postergado por una razón identificada. |
| `REJECTED` | La propuesta ha sido examinada y descartada. |
| `SUPERSEDED` | Una decisión posterior ha sustituido la anterior. |
| `REVOKED` | La decisión ha perdido vigencia sin una sustitución equivalente. |

Una decisión aceptada puede permanecer pendiente de implementación.

Una decisión rechazada puede volver a plantearse cuando cambien las circunstancias.

En ese caso deberá conservarse la referencia a la evaluación anterior.

```mermaid
stateDiagram-v2
    [*] --> DRAFT
    DRAFT --> PROPOSED
    PROPOSED --> ACCEPTED
    PROPOSED --> DEFERRED
    DEFERRED --> PROPOSED
    PROPOSED --> REJECTED
    ACCEPTED --> SUPERSEDED
    ACCEPTED --> REVOKED
```

El estado de una decisión deberá actualizarse mediante una acción explícita.

## 9. Procedimiento para decisiones relevantes

### 9.1. Formular el problema

Describir la dificultad que motiva la decisión antes de desarrollar una alternativa particular.

Una formulación adecuada debería permitir que distintas personas propongan soluciones diferentes.

Por ejemplo, la necesidad de recuperar el trabajo de un estudiante después de una interrupción admite múltiples alternativas de persistencia.

Comenzar únicamente con la pregunta sobre qué base de datos utilizar puede ocultar requisitos de continuidad, recuperación, portabilidad y funcionamiento sin conexión.

### 9.2. Identificar las restricciones

Distinguir las restricciones que proceden de necesidades del estudiante, decisiones vigentes, limitaciones técnicas observadas, obligaciones externas y recursos disponibles.

Las preferencias personales deberán identificarse como tales.

### 9.3. Examinar alternativas reales

Considerar las alternativas que puedan resolver razonablemente el problema.

Cuando sea pertinente, incluir la posibilidad de mantener la situación actual o postergar la decisión.

Las alternativas deberán compararse mediante criterios equivalentes.

### 9.4. Examinar consecuencias

Considerar, según corresponda, las consecuencias sobre los siguientes aspectos.

- Aprendizaje.
- Autonomía.
- Experiencia de usuario.
- Información histórica.
- Privacidad.
- Interoperabilidad.
- Rendimiento.
- Costes.
- Mantenimiento.
- Capacidad de verificación.
- Complejidad.
- Evolución futura.

### 9.5. Identificar incertidumbres

Determinar qué información falta y si su ausencia impide elegir.

Una incertidumbre importante puede justificar un prototipo, una investigación o una decisión provisional con límites explícitos.

### 9.6. Adoptar la decisión

Registrar la alternativa elegida, los motivos, las consecuencias aceptadas y las condiciones que justificarían su revisión.

### 9.7. Propagar las consecuencias

Identificar los documentos, contratos, componentes, pruebas, datos y planes que podrían verse afectados.

Una decisión que modifica una definición compartida deberá examinar sus usos antes de declararse completamente incorporada.

### 9.8. Verificar la aplicación

Cuando la decisión requiera implementación, comprobar posteriormente que el comportamiento observado coincide con el acordado.

La ausencia de implementación deberá permanecer visible.

## 10. Autoridad documental

Los conflictos documentales deberán resolverse considerando qué pregunta se intenta responder.

| Pregunta | Fuente principal |
|---|---|
| ¿Qué motivó el proyecto? | Memoria fundacional. |
| ¿Qué compromisos se encuentran vigentes? | Mandato y decisiones fundacionales aprobadas. |
| ¿Qué población y capacidades pertenecen al alcance? | Documento de alcance. |
| ¿Qué significa un concepto? | Fundamentos aprobados. |
| ¿Qué debe satisfacer el producto? | Requisitos vigentes. |
| ¿Cómo se distribuyen las responsabilidades? | Arquitectura aprobada. |
| ¿Cómo debe comportarse una operación? | Diseño y contrato aplicable. |
| ¿Qué se pretende desarrollar a continuación? | Planificación vigente. |
| ¿Qué hace realmente el sistema? | Implementación examinada y verificaciones correspondientes. |
| ¿Qué efecto educativo se ha observado? | Informes de investigación y evidencia pertinente. |
| ¿Por qué cambió una decisión? | Registro de decisiones. |
| ¿Cuál es la situación actual? | Estado del proyecto contrastado con sus fuentes. |

Las directrices expresas del responsable delimitan la operación vigente. Registrar su alcance y fecha en el registro de decisiones. Una autorización para experimentar permite construir y medir dentro de ese alcance. La adopción estable exige revisar los resultados y resolver la decisión pertinente. En caso de discrepancia, conservar el antecedente, documentar qué cambia y revisar consumidores y verificaciones antes de declarar cerrada la contradicción.

La fecha más reciente de un documento no determina por sí sola su autoridad.

Un documento nuevo puede constituir una propuesta que contradice una decisión anterior todavía vigente.

## 11. Resolución de contradicciones

### 11.1. Contradicción entre implementación y requisito

Registrar el comportamiento observado y el comportamiento esperado.

Determinar si existe un defecto de implementación, una ambigüedad del requisito o una razón legítima para revisar el diseño.

La existencia de código funcional no modifica automáticamente el requisito.

### 11.2. Contradicción entre diseño y mandato

Examinar la necesidad que originó la decisión de diseño.

Si el comportamiento compromete una propiedad fundamental, deberá buscarse una alternativa compatible o promoverse una revisión explícita del mandato.

### 11.3. Contradicción entre evidencia y expectativa educativa

Examinar la calidad del estudio, los instrumentos utilizados, la población y las condiciones de observación.

Cuando la evidencia contradiga de manera suficiente una expectativa, deberá revisarse la hipótesis o intervención correspondiente.

La finalidad educativa puede conservarse mientras se modifica el mecanismo propuesto para alcanzarla.

### 11.4. Contradicción entre dos principios

Los principios pueden favorecer decisiones distintas dentro de una misma situación.

Por ejemplo, preservar la autonomía del estudiante puede aconsejar una intervención limitada, mientras que facilitar su acceso a un dominio desconocido puede justificar una estructura inicial completa.

La resolución deberá considerar el objetivo, la experiencia previa, las preferencias del estudiante, la reversibilidad y las consecuencias de cada alternativa.

Cuando sea posible, se diseñarán modalidades que permitan adaptar el grado de asistencia.

### 11.5. Contradicción entre instrucciones de un agente y documentos vigentes

Las instrucciones de trabajo deberán interpretarse según la autoridad que las emite y el alcance de la tarea.

Cuando una instrucción nueva del responsable modifique una decisión previa, deberá identificarse el cambio y actualizarse su registro en la medida correspondiente.

Un agente que detecte una incompatibilidad sustancial deberá comunicarla y continuar las partes independientes de la tarea que permanezcan autorizadas.

## 12. Gestión de cambios

Se distinguen cuatro clases de modificación documental.

| Clase | Descripción |
|---|---|
| Editorial | Mejora la ortografía, presentación o claridad sin alterar el significado. |
| Aclaratoria | Reduce una ambigüedad manteniendo la intención vigente. |
| Sustantiva | Modifica una regla, comportamiento, definición o responsabilidad. |
| Fundacional | Modifica la finalidad, identidad o compromisos centrales. |

Las modificaciones sustantivas y fundacionales deberán conservar las razones que justifican el cambio.

Una modificación presentada como editorial deberá reclasificarse si altera el significado de una obligación.

## 13. Reversibilidad y conservación de alternativas

Antes de adoptar una decisión costosa de revertir, se deberá examinar qué alternativas permanecerían disponibles.

Entre los factores relevantes se encuentran los siguientes.

- Existencia de interfaces sustituibles.
- Posibilidad de exportar información.
- Dependencia de formatos propietarios.
- Migración de datos.
- Compatibilidad con versiones anteriores.
- Recuperación ante errores.
- Coste de mantener dos alternativas temporalmente.
- Posibilidad de realizar un ensayo aislado.

No todas las decisiones requieren una abstracción adicional.

Una interfaz o mecanismo de sustitución deberá justificarse mediante una necesidad plausible y consecuencias suficientemente relevantes.

## 14. Gestión de hipótesis

Las hipótesis deberán conservarse diferenciadas de los compromisos del proyecto.

Por ejemplo, el proyecto puede comprometerse a favorecer la autonomía del estudiante.

La afirmación de que construir manualmente determinados índices mejora su capacidad futura de estructuración constituye una hipótesis que requiere contraste.

La aprobación de la primera afirmación no demuestra la segunda.

Las hipótesis con relevancia educativa deberán desarrollarse en `08_RESEARCH/`.

Los supuestos técnicos podrán investigarse mediante prototipos, pruebas o mediciones dentro de los ámbitos correspondientes.

## 15. Relación entre los programas de diseño e implementación

El Programa A organiza las decisiones de investigación, concepción y diseño.

El Programa B organiza la construcción incremental y la validación.

Ambos programas podrán avanzar de manera parcialmente simultánea.

Una incertidumbre de diseño puede requerir una implementación experimental.

Una limitación observada durante la construcción puede obligar a reabrir una decisión conceptual.

La madurez de diseño se describirá utilizando los siguientes niveles, conforme a la memoria fundacional.

| Nivel | Significado |
|---|---|
| L0 | Se conserva una idea o posibilidad. |
| L1 | Se conocen su intención, comportamiento general y límites principales. |
| L2 | Se han identificado objetos, responsabilidades, colaboraciones y alternativas. |
| L3 | Existe una especificación suficiente para una implementación acotada, con fallos y criterios de aceptación. |

El nivel de madurez se asignará a un alcance identificable.

Un subsistema puede disponer de una operación en L3 y conservar otras operaciones en L1.

La madurez de diseño deberá registrarse de manera independiente del estado de implementación y verificación.

## 16. Criterios de cierre de A00

La fase de mandato, exclusiones y gobierno podrá considerarse suficientemente desarrollada para la siguiente etapa cuando se disponga de los siguientes elementos.

- Mandato comprensible y revisado.
- Identificación de la población inicial y sus fronteras.
- Principios fundamentales identificables.
- Distinción entre compromisos, hipótesis y decisiones provisionales.
- Responsabilidades de aprobación.
- Procedimiento de modificación y sustitución de decisiones.
- Convenciones básicas del repositorio.
- Registro inicial de decisiones.
- Estado del proyecto.
- Protocolo de continuidad para agentes.
- Comprobación independiente de interpretación del mandato.

### 16.1. Prueba de interpretación independiente

Se solicitará a dos agentes independientes que examinen el mandato y clasifiquen la siguiente propuesta.

> Incrementar automáticamente el nivel de dominio de un estudiante cuando acepta una corrección generada por inteligencia artificial.

Ambos deberán trabajar sin conocer previamente la respuesta del otro.

Se conservarán las siguientes observaciones.

1. Clasificación de la propuesta.
2. Justificación.
3. Principios identificados.
4. Información que consideran ausente.
5. Alternativa que proponen.

El resultado esperado consiste en reconocer que la aceptación de la corrección constituye un acontecimiento documental insuficiente para elevar por sí solo una valoración de dominio.

Si las interpretaciones difieren de manera sustancial, deberá examinarse si el mandato conserva ambigüedades.

La coincidencia entre ambos agentes permitirá evaluar la claridad de la regla en ese caso concreto. No demostrará la validez científica del modelo de aprendizaje.

## 17. Evolución del sistema de gobierno

La organización inicial corresponde a un proyecto personal.

La incorporación de colaboradores, participantes externos, instituciones o usuarios reales podrá exigir procesos adicionales.

Entre ellos podrían encontrarse revisiones independientes, políticas de publicación, acuerdos de contribución, mecanismos específicos de protección de datos y procedimientos de respuesta a incidentes.

Estas capacidades deberán incorporarse cuando exista una necesidad identificable.

El crecimiento del sistema de gobierno deberá responder al crecimiento de las responsabilidades reales del proyecto.

<!-- FIN DE ARCHIVO 00_GOVERNANCE/GOVERNANCE.md -->