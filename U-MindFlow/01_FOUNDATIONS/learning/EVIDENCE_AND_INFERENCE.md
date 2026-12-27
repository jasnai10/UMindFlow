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