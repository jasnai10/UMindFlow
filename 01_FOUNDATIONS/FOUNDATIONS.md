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