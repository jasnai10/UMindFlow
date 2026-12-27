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