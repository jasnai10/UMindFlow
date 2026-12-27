# UMindFlow

**Memoria de concepción, arquitectura de referencia y criterios de validación**

Edición 0.2 · 20 de diciembre de 2026 · Documento rector de diseño en revisión  
Ámbito inicial · Educación universitaria en ciencias e ingeniería  
Estado · Propuesta de producto y sistema. Las capacidades descritas requieren desarrollo y verificación.

> Una estudiante localiza una idea que defendió el semestre anterior. Hoy puede explicar por qué la corrigió, identificar los razonamientos afectados y resolver una situación en la que su explicación inicial habría fallado. ¿Qué parte de ese cambio puede documentar UMindFlow y qué parte permanece fuera de su alcance?

### Dictamen de arquitectura

La contribución más exigente de UMindFlow consiste en conservar una relación examinable entre **cómo se organiza una materia, qué sostiene una persona sobre ella, en qué se fundamenta y qué logra hacer cuando cambian las condiciones**. Un editor puede conservar la primera parte. Una evaluación puede observar la última. El valor que debe probar UMF reside en poder transitar entre ambas, recuperar el contexto y decidir qué conviene hacer a continuación.

La propuesta se articula alrededor de tres operaciones del estudiante. La primera es construir una representación que admita objeciones. La segunda es someter una parte de esa representación a una prueba que pueda contradecirla. La tercera es reconstruir, después de un intervalo, la razón de un cambio y sus consecuencias. Cualquiera de ellas puede iniciarse sin haber completado las otras dos.

Hay una decisión de producto que precede a la tecnológica. **UMF debe admitir que el estudiante tenga razón frente al sistema.** Esto exige conservar fuentes y alternativas, representar interpretaciones en conflicto, admitir la abstención del evaluador y revisar una conclusión sin borrar la historia que la produjo. Un sistema que solo deja aceptar o repetir la respuesta esperada restringe precisamente el juicio que pretende desarrollar.

La primera inversión recomendada es un cuaderno capaz de conservar decisiones estructurales, afirmaciones, fuentes y actuaciones vinculadas a revisiones concretas. Una consulta transversal permitirá recorrer dos organizaciones del mismo material. Una sola tarea de contraste permitirá comprobar el sentido de esa continuidad. Un grafo universal, un tutor siempre activo y una economía de créditos añadirían tres fuentes independientes de error antes de establecer si existe valor en la operación central.

### Estado de las decisiones

| Categoría | Alcance de esta edición |
|---|---|
| Intención consolidada en la conversación | Desarrollo del pensamiento estructurado, control personal, profundidad elegible, historial, contraste de comprensión, pluralidad de clasificaciones, especialización inicial y autonomía frente a proveedores. |
| Decisión de diseño recomendada | Representaciones locales vinculadas, revisiones identificables, evaluación circunscrita, trabajo de escritorio local, servicios externos opcionales y separación de responsabilidades. |
| Hipótesis por investigar | Efecto formativo de organizar, explicar, comparar versiones, recibir preguntas, conectar cursos, recuperar iniciativas y obtener incentivos. |
| Decisión pendiente | Formato definitivo, plataformas soportadas, algoritmo de reconciliación, instrumentos válidos por dominio, costes y criterios de promoción a producción. |
| Exclusión de la primera entrega | Certificación, calificación académica oficial, saldo monetario real, colaboración simultánea generalizada y promesas de dominio universal. |

**Uso por equipos y agentes.** El documento propone una arquitectura de referencia. Una instrucción vigente y una decisión de proyecto aprobada con alcance explícito tienen precedencia sobre sus recomendaciones. Ninguna hipótesis autoriza una afirmación pública de eficacia. El nombre anterior, Graft, se conserva únicamente para interpretar antecedentes.

### Guía de consulta

| Necesidad de lectura | Entrada recomendada |
|---|---|
| Incorporación de un agente al proyecto | [Mandato](#umf-01), [principios](#umf-04), [protocolo operativo](#umf-35) y [decisiones pendientes](#umf-36). |
| Comprensión del producto a través de un caso | [O-RAN](#umf-07), [Fourier](#umf-08) y [autonomía](#umf-16). |
| Diseño de la información | [Identidad](#umf-11), [perspectivas](#umf-12), [historia](#umf-13) y [portabilidad](#umf-14). |
| Primera implementación | [Ejecución local](#umf-21), [Programa B](#umf-29), [entrega del concurso](#umf-30) y [pruebas](#umf-32). |
| Preparación de documentación especializada | [Responsabilidades](#umf-27), [Programa A](#umf-28) y [estructura documental](#umf-34). |
| Auditoría de afirmaciones y antecedentes | [Evaluación](#umf-31), [concordancia](#umf-37) y [referencias](#umf-38). |

### Índice general

**I · Mandato de producto y fundamentos de diseño**

- [01 · Problema de decisión y criterio de contribución](#umf-01)
- [02 · Población, heterogeneidad y límites de validez](#umf-02)
- [03 · Fundamento pedagógico y objeciones sustantivas](#umf-03)
- [04 · Principios verificables y fronteras del producto](#umf-04)

**II · Modelo de actividad y experiencia del estudiante**

- [05 · Arquitectura de la interacción y continuidad de sesión](#umf-05)
- [06 · Estructuración, bibliografía y aprendizaje dirigido por preguntas](#umf-06)
- [07 · Caso longitudinal de referencia en telecomunicaciones](#umf-07)
- [08 · Diagnóstico, transferencia y límites de la asistencia](#umf-08)
- [09 · Continuidad académica, exploración y proyección](#umf-09)
- [10 · Cooperación y circulación responsable de conocimiento](#umf-10)

**III · Arquitectura de la información y continuidad histórica**

- [11 · Ontología mínima y separación de responsabilidades semánticas](#umf-11)
- [12 · Perspectivas de conocimiento, composición y descubrimiento](#umf-12)
- [13 · Memoria de cambios y gestión de controversias](#umf-13)
- [14 · Cuaderno científico, composición y archivo independiente](#umf-14)

**IV · Evidencia, evaluación e intervención pedagógica**

- [15 · Argumento de evaluación y límites de inferencia](#umf-15)
- [16 · Política de asistencia y diseño de intervenciones](#umf-16)
- [17 · Escritura, enseñanza y observación multimodal](#umf-17)
- [18 · Evaluadores, revisión humana y abstención](#umf-18)
- [19 · Economía de asistencia e incentivos](#umf-19)

**V · Arquitectura de software y operación**

- [20 · Decisiones de despliegue y límites de distribución](#umf-20)
- [21 · Primera aplicación de escritorio y arquitectura de ejecución](#umf-21)
- [22 · Integridad, concurrencia y restauración](#umf-22)
- [23 · Seguridad, privacidad y operación degradada](#umf-23)
- [24 · Escalabilidad, calidad y observabilidad](#umf-24)
- [25 · Interfaces de inteligencia artificial y portabilidad](#umf-25)
- [26 · Interoperabilidad, herramientas externas y transición entre proveedores](#umf-26)

**VI · Estrategia de desarrollo y asignación de responsabilidades**

- [27 · Catálogo funcional y contratos de propiedad](#umf-27)
- [28 · Programa A · Arquitectura y decisiones especializadas](#umf-28)
- [29 · Programa B · Secuencia de implementación y dependencias](#umf-29)
- [30 · Entrega de Cosmo Hacks y horizonte profesional](#umf-30)

**VII · Sistema de verificación y evaluación del producto**

- [31 · Jerarquía de afirmaciones y expediente de evidencia](#umf-31)
- [32 · Verificación técnica, aceptación y fallos críticos](#umf-32)
- [33 · Investigación de adopción y sostenibilidad](#umf-33)

**VIII · Gobierno de diseño y continuidad entre agentes**

- [34 · Estructura del proyecto y jerarquía documental](#umf-34)
- [35 · Protocolo operativo para desarrollo asistido por IA](#umf-35)
- [36 · Registro de preguntas abiertas y puntos de decisión](#umf-36)
- [37 · Concordancia con el diseño precedente](#umf-37)
- [38 · Referencias y límites de la memoria](#umf-38)

<a id="umf-i"></a>

## I. Mandato de producto y fundamentos de diseño

<a id="umf-01"></a>

### 01. Problema de decisión y criterio de contribución

Una persona puede terminar un ciclo con un repositorio de trabajos impecables y no conseguir determinar qué parte podría volver a defender. La dificultad puede provenir de dispersión documental, dependencia de una ayuda, ausencia de oportunidades de contraste, pérdida de contexto o un criterio de evaluación inadecuado. Estas causas requieren intervenciones distintas.

La formulación «el estudiante no sabe lo que sabe» es demasiado genérica para orientar la arquitectura. Quizá sabe resolver el problema, pero no recuerda dónde justificó una decisión. Quizá sabe justificarla, pero ignora que las condiciones han cambiado. Quizá identifica el cambio y aun así desconoce cómo adaptar su procedimiento. Un tablero de porcentajes trataría los tres casos como una única deficiencia.

#### 01.1. Decisiones observables

| Momento | Decisión pendiente | Información mínima para decidir | Resultado de valor |
|---|---|---|---|
| Primer contacto | Elegir un punto de entrada. | Propósito, vocabulario inicial, materiales y preguntas. | Puede iniciar una actividad sin adoptar todo un programa. |
| Construcción | Decidir dónde pertenece una idea. | Función de la idea, relaciones y criterio de agrupación. | Justifica una ubicación o conserva dos alternativas. |
| Bloqueo | Continuar, cambiar de estrategia o revisar un fundamento. | Último paso defendible, tipo de obstáculo y coste de interrumpir. | Identifica una comprobación que discrimina causas. |
| Revisión | Aceptar, corregir o rechazar una sugerencia. | Estado previo, propuesta, procedencia y consecuencia. | Conserva una decisión propia y examinable. |
| Comprobación | Determinar qué puede afirmar sobre su capacidad. | Tarea, oportunidad real de respuesta, ayudas y evidencia. | Formula un alcance limitado y una pregunta pendiente. |
| Retorno | Elegir qué recuperar y qué dejar archivado. | Uso esperado, evidencia histórica y cambios de contexto. | Retoma una finalidad concreta sin repetir material innecesario. |
| Proyección | Elegir entre posibilidades futuras. | Capacidades pertinentes, requisitos inciertos y alternativas. | Inicia una prueba asequible que reduce una incertidumbre importante. |

El criterio práctico para aceptar una funcionalidad consiste en identificar qué decisión mejora, en comparación con qué alternativa, a costa de qué trabajo, con qué consecuencias si falla y cómo se detectaría ese fallo. Una función de búsqueda puede ser excepcional aunque jamás genere una explicación. Una respuesta generada puede ser correcta y aun así llegar en el momento menos oportuno.

#### 01.2. Tres resultados que deben distinguirse

| Aprendizaje | Pregunta del estudiante | Evidencia posible |
|---|---|---|
| Del contenido | ¿Puedo explicar y usar esta idea? | Reconstrucción, predicción o resolución justificada. |
| De la estructura | ¿Por qué esta materia se organiza así? | Identificar dependencias, alternativas, límites y omisiones de un índice. |
| Del proceso de estructuración | ¿Puedo organizar un dominio nuevo? | Diseñar y revisar una organización con fuentes nuevas, explicando decisiones con menos apoyo comparable. |

El desarrollo de la capacidad de estructurar dominios nuevos constituye la hipótesis principal. Si el usuario produce índices excelentes con IA y fracasa al organizar material desconocido sin ella, UMF habrá facilitado la producción de documentos. Su contribución al desarrollo de autonomía seguirá pendiente de demostración.

La pregunta de mayor alcance es si alguien que aprendió a descomponer una arquitectura de telecomunicaciones puede comenzar a organizar una materia distinta sin recibir una plantilla completa. Hay transferencia si reconoce qué criterio se conserva, cuál debe cambiar y dónde la analogía deja de ser útil. Repetir la forma de un índice anterior puede incluso obstaculizarla.

Se distinguen, además, **generación de preguntas y producción de conocimiento**. Una conjetura personal merece registrarse con su procedencia y sus objeciones. No adquiere condición de resultado científico por ser original para quien aprende. La transición hacia investigación requiere contrastación y criterios disciplinares adicionales.

#### 01.3. Alternativas reales y prueba de necesidad

| Flujo alternativo | Qué resuelve bien | Qué tendría que aportar UMF para justificar el cambio |
|---|---|---|
| Libro, índice y cuaderno de papel | Secuencia editorial, concentración, dibujo y memoria espacial. | Recuperar el razonamiento original y conectar revisiones sin obligar a abandonar el papel. |
| Editor científico con historial | Producción de calidad, revisión y control de cambios. | Relacionar un cambio con la pregunta que lo provocó y una comprobación posterior. |
| Conversación con IA y carpeta de fuentes | Explicación contextual inmediata y síntesis. | Recuperar decisiones concretas meses después con procedencia, incertidumbre y acceso independiente del chat. |
| Gestor personal de notas y enlaces | Navegación y relaciones construidas por la persona. | Justificar enlaces candidatos, reconocer límites y asociarles actuaciones específicas. |
| Curso con ejercicios y rúbricas | Objetivos explícitos y evaluación coherente con un programa. | Conservar continuidad entre cursos y permitir al estudiante cambiar el criterio de organización. |
| Tutoría o grupo de estudio | Interlocución, juicio situado y objeciones. | Preparar la conversación y conservar el desacuerdo útil. Reconocer cuándo conviene acudir a una persona. |

**Criterio de descarte.** Si reabrir una versión comentada en un editor convencional permite tomar la misma decisión con menos esfuerzo, UMF no ha justificado una nueva representación para ese caso. Probar primero la versión sencilla. La arquitectura debe permitir retirar una función sin comprometer lo que la persona ya produjo.

<a id="umf-02"></a>

### 02. Población, heterogeneidad y límites de validez

#### 02.1. La actividad como unidad de delimitación

El público de entrada son estudiantes universitarios de matemáticas, ciencias físicas, computación e ingeniería. Una persona autodidacta puede utilizar los mismos instrumentos. La institución y el plan de estudios constituyen formas de contexto opcionales. No exigir matrícula, carrera, condición de alumno ni un grafo curricular preexistente para desarrollar una pregunta.

La intuición de que lo cuantitativo se valida con facilidad necesita una corrección. En un enlace inalámbrico un resultado numérico exacto puede apoyarse en un régimen de propagación inadecuado. Una respuesta cualitativa sobre qué componente observa una señal puede ser verificable con una especificación. La dificultad depende del tipo de afirmación, las condiciones de verdad y los instrumentos disponibles.

Se conservan seis ejes para evaluar incorporación disciplinaria. Aplicarlos a tareas concretas, sin sumar puntuaciones ordinales heterogéneas en una clasificación numérica.

| Eje | Pregunta de admisión | Comprobación que evita exagerar su utilidad |
|---|---|---|
| Estructurabilidad | ¿Qué unidades y distinciones reconoce el estudiante? | Dos expertos organizan el material de formas diferentes. Ambas podrían ser defendibles. |
| Dependencias | ¿Qué fundamento hace posible una tarea concreta? | Identificar una vía alternativa que evite un supuesto prerrequisito. |
| Verificabilidad | ¿Qué parte de la respuesta puede contrastarse de manera independiente? | Construir una solución errónea que pase el verificador disponible. |
| Formalización | ¿La notación precisa las condiciones necesarias? | Mostrar dos convenciones distintas para una misma conclusión. |
| Experimentación | ¿Puede producirse una observación que contradiga una predicción? | Identificar errores compartidos por modelo y simulador. |
| Transferencia | ¿Qué modificación exige aplicar el principio y no recordar el enunciado? | Comparar una variante superficial con otra que altera la estrategia. |

| Dominio piloto | Qué facilita | Qué pondría a prueba | Riesgo de falsa validación |
|---|---|---|---|
| Álgebra lineal y cálculo | Objetos y dependencias explícitos | Equivalencia, demostraciones, representaciones y contraejemplos | Probar unos valores y dar por demostrada una identidad. |
| Señales y sistemas | Puente entre matemáticas, física y cómputo | Ecuación, gráfico, interpretación y simulación | Aceptar una gráfica plausible con escala o convención equivocada. |
| Física universitaria | Modelos, mediciones y predicciones | Unidades, aproximaciones y condiciones de frontera | Confundir ajuste numérico con explicación causal. |
| Algoritmos y programación | Pruebas reproducibles y ejecución | Casos límite, razonamiento y coste | Equiparar pasar pruebas con corrección general o autoría. |
| Redes, SDN y telecomunicaciones | Arquitecturas, interfaces, responsabilidades y tiempos | Comparación de fuentes y transferencia entre sistemas | Elevar una analogía funcional a equivalencia técnica. |
| Control, estadística y aprendizaje automático | Supuestos, incertidumbre y evaluación | Diseño experimental, estabilidad y generalización | Convertir una métrica aislada en veredicto. |

**Recomendación.** Mantener dos casos de referencia. Uno técnico y documental, O-RAN, para evaluar estructura, procedencia y revisión. Otro matemático, por ejemplo una propiedad de Fourier, para evaluar razonamiento y transferencia. La primera entrega puede demostrar uno solo. El segundo impide universalizar accidentalmente las peculiaridades del primero.

#### 02.2. Extensión disciplinaria prevista

| Familia | Actividades candidatas | Límite que debe constar en el dictamen |
|---|---|---|
| Aritmética, álgebra, geometría y trigonometría | Representaciones equivalentes, construcciones y condiciones de existencia. | El procedimiento puede introducir soluciones extrañas o excluir casos válidos. |
| Análisis, cálculo, ecuaciones diferenciales y métodos numéricos | Límites, derivaciones, convergencia y sensibilidad a parámetros. | Una comprobación discreta no establece un resultado continuo. |
| Probabilidad, estadística y optimización | Selección del modelo, incertidumbre, restricciones y alternativas factibles. | Un resultado óptimo solo lo es respecto al objetivo y dominio especificados. |
| Matemática discreta, lógica y teoría de la computación | Definiciones, invariantes, construcciones, demostración y refutación. | Distinguir ejemplo, caso exhaustivo, demostración y demostración formal verificada. |
| Mecánica, ondas, termodinámica y óptica | Elección del sistema, conservación, condiciones iniciales y variación experimental. | Una solución dimensionalmente correcta puede describir otro sistema. |
| Electromagnetismo y física moderna | Representación espacial, modelos, frontera, supuestos e interpretación de medidas. | Distinguir consecuencia matemática, interpretación y resultado experimental. |
| Programación, arquitectura de computadores y sistemas operativos | Trazas, casos límite, concurrencia y explicación del comportamiento. | Una ejecución favorable no cubre todos los órdenes posibles. |
| Bases de datos, sistemas distribuidos y arquitectura de software | Invariantes, contratos, consistencia, fallos parciales y alternativas. | El criterio depende de la carga, la amenaza y el coste aceptable. |
| Circuitos, control, procesamiento de señales y comunicaciones | Dominio temporal y frecuencial, estabilidad, unidades y aproximación numérica. | Verificar las hipótesis de linealidad, idealidad, muestreo y tolerancia aplicables. |
| Redes inalámbricas y programables | Funciones, autoridad, señalización, políticas, escalas y limitaciones. | Una analogía educativa no implica que dos mecanismos sean intercambiables. |
| Aprendizaje automático | Datos, particiones, línea base, generalización y coste computacional. | Una mejora observada puede provenir de una comparación desigual. |
| Química, mecánica aplicada y otras ingenierías | Ampliación posterior mediante unidades, balances y modelos específicos. | Exigir un responsable disciplinar y un conjunto de casos antes de anunciar cobertura. |

La primera prueba debería combinar una actividad formal y una documental. La facilidad para comprobar una identidad matemática no garantiza que el mismo evaluador pueda revisar diseño. Las ciencias sociales y humanidades quedan fuera de la primera especialización. Es una decisión de capacidad y enfoque. Los procedimientos de argumentación y crítica de fuentes siguen siendo importantes en ingeniería.

#### 02.3. Perfiles situacionales

Las siguientes voces son escenarios compuestos para diseñar y probar, no testimonios recogidos de usuarios.

| Situación | Lo que diría | Respuesta de UMF | Motivo probable de abandono |
|---|---|---|---|
| Principiante | «Tengo cinco fuentes y no sé qué es importante». | Un índice comentado, alternativas y una primera pregunta manejable. | Recibir un mapa de cientos de nodos desconocidos. |
| Estudiante con vacíos | «Puedo seguir el ejemplo, pero no sé empezar solo». | Un intento corto, dos hipótesis diagnósticas y regreso al problema. | Tener que repetir un curso completo. |
| Estudiante que trabaja | «Tengo quince minutos y ayer dejé algo a medias». | Recuperar el razonamiento, la duda y el siguiente paso elegido. | Pasar diez minutos configurando la sesión. |
| Estudiante curioso | «Esto queda fuera del sílabo, pero quiero entenderlo». | Rama libre sin presión, con posibilidad de regreso al tronco. | Obligación de completar una ruta o mantener una racha. |
| Integrante de un grupo | «Entiendo mi módulo, pero ¿podría defender el proyecto completo?». | Revisión del trabajo colectivo y explicación individual privada. | Atribuirle las respuestas de sus compañeros o exhibir sus vacíos. |
| Estudiante avanzado | «No estoy de acuerdo con el índice ni con el diagnóstico». | Impugnar, comparar fuentes y conservar alternativas. | Que la IA sea la autoridad final. |
| Usuario con conectividad irregular | «Necesito seguir trabajando hoy y sincronizar mañana». | Edición y recuperación locales, colas visibles y operaciones cancelables. | Quedar bloqueado por el inicio de sesión. |
| Persona con necesidades de acceso | «Prefiero explicar hablando, escribir o usar teclado según la tarea». | Medios equivalentes cuando miden la misma capacidad y criterios explícitos cuando difieren. | Penalizar la modalidad, velocidad o manera de hablar. |

Docentes, mentores, instituciones y empleadores son actores secundarios. Ninguna compra institucional implica acceso automático al historial privado. Una herramienta útil al docente puede perjudicar la honestidad del estudiante si cada borrador parece una evaluación pública.

Una misma persona puede ocupar varias posiciones en una semana. Los perfiles orientan el diseño de estados y opciones. Evitar categorías permanentes como «aprendiz visual», «estudiante débil» o «usuario dependiente». Un estudiante que elige una solución completa mientras explora un área puede estar tomando una decisión razonable. El mismo gesto durante una prueba autónoma cambia la interpretación del intento.

<a id="umf-03"></a>

### 03. Fundamento pedagógico y objeciones sustantivas

#### 03.1. El índice como hipótesis sobre un dominio

El índice de un libro decide unidad de análisis, nivel de abstracción, orden, fronteras y motivos de agrupación. También responde a limitaciones editoriales y al conocimiento supuesto del lector. La primera tarea conceptual de UMF es hacer visibles esas decisiones sin exigir que una persona principiante sepa reconstruirlas todas antes de empezar.

El orden de presentación y la dependencia lógica pueden divergir. Un profesor puede mostrar una señal modulada para motivar el curso antes de exponer la transformada de Fourier. La motivación es anterior en el libro, mientras que el análisis cuantitativo requiere herramientas desarrolladas después. Una arquitectura que interpreta toda relación de orden como prerrequisito fabricaría obstáculos.

| Estructura | Decisión que expresa | Confusión que debe evitarse |
|---|---|---|
| Parte de | ¿En qué conjunto se presenta el elemento? | Pertenecer al mismo capítulo implica relación causal. |
| Antes de | ¿En qué secuencia se presenta? | Una decisión editorial constituye una dependencia necesaria. |
| Requiere para | ¿Qué condición exige una tarea concreta? | Un prerrequisito local bloquea todo un campo. |
| Explica | ¿Por qué se sigue un resultado bajo ciertos supuestos? | Una descripción coincide con una explicación del mecanismo. |
| Evidencia a favor de | ¿Qué observación apoya la afirmación? | Una observación basta para establecer una ley general. |
| Elegido por | ¿Qué criterio utilizó el autor de la estructura? | La organización actual es la única defendible. |

#### 03.2. Lectura crítica de los antecedentes

Schroeder y colaboradores examinaron el estudio y la elaboración de mapas conceptuales. El análisis de moderadores informó efectos respecto a comparaciones respectivas de g = 0,72 al construir y g = 0,43 al estudiar mapas. Restar ambos números no da una estimación causal de la ventaja de UMF frente a un índice generado. Los controles y las actividades pueden diferir. La correspondencia entre un mapa conceptual y un índice científico exige comprobación específica.

Karpicke y Blunt encontraron en sus experimentos una ventaja de la práctica de recuperación sobre una condición de estudio elaborativo con mapas conceptuales. Esta observación obliga a considerar el coste de oportunidad. Una sesión de cuarenta minutos dedicada a ordenar notas puede desplazar la práctica de recuperar una idea. UMF debe permitir cerrar el material, reconstruir la explicación y compararla después con lo que se había organizado.

Sinha y Kapur estudiaron la secuencia de resolución previa a la instrucción frente al orden inverso. La aplicación pertinente consiste en diseñar una oportunidad inicial de producir alternativas y una consolidación posterior. No se sigue que prolongar la frustración o cobrar por una explicación promueva aprendizaje. La guía del Institute of Education Sciences sobre preguntas profundas aporta otro límite útil. Formular preguntas explicativas presupone cierta base para poder responderlas. Las referencias se reúnen al final de la memoria.

**Consecuencia experimental.** Comparar al menos una organización suministrada, una construida y una condición con recuperación activa. Registrar tiempo realmente dedicado, apoyo recibido y tareas de transferencia. Si solo se compara una intervención extensa contra una lectura breve, será difícil atribuir el resultado a la estructura.

#### 03.3. Contradicciones que deben gobernar el producto

| Tensión | Recomendación inicial | Evidencia que exigiría reconsiderarla |
|---|---|---|
| Ahorrar tiempo y aprender a organizar | Automatizar detalles mecánicos y exponer las decisiones de agrupación. | El tiempo adicional no mejora la justificación ni la transferencia. |
| Ayudar e inducir dependencia | Ofrecer explicaciones y espacios de reconstrucción opcionales. | El usuario abandona antes de intentarlo cada vez que desaparece la guía. |
| Hacer visibles lagunas y sostener curiosidad | Mostrar pendientes relativos a propósitos y dejar ramas deliberadamente fuera. | El mapa genera sensación de deuda o desincentiva explorar. |
| Registrar historia y permitir equivocarse con libertad | Privacidad y retención elegibles, con borrado informado. | La persona deja de ensayar hipótesis por miedo al registro. |
| Estructura formal y descubrimiento | Admitir borradores sin lugar definido, contradicciones y formas provisionales. | Las ideas nacientes se pierden porque requieren metadatos prematuros. |
| Cobro por IA y autonomía | Sostener un valor local estable y cobrar servicios adicionales identificables. | Los ingresos requieren aumentar dependencia o esconder soluciones. |
| Amplitud profesional y viabilidad | Desarrollar una trayectoria completa antes de ampliar dominios. | El prototipo demuestra componentes aislados sin una decisión real del estudiante. |

<a id="umf-04"></a>

### 04. Principios verificables y fronteras del producto

| ID | Regla | Prueba de incumplimiento |
|---|---|---|
| P01 | Aprendizaje y autonomía orientan el producto. | El único resultado medido es completar contenidos. |
| P02 | El estudiante gobierna su organización personal. | Una propuesta automática reemplaza su índice sin revisión. |
| P03 | Organizar también puede ser aprender. | El usuario solo puede consumir índices terminados. |
| P04 | Distinguir esfuerzo administrativo e intelectual. | Se exige renumerar manualmente o se ocultan las decisiones conceptuales. |
| P05 | Un documento no demuestra comprensión. | Aceptar una corrección eleva automáticamente el dominio. |
| P06 | Toda valoración significativa conserva evidencia, contexto e incertidumbre. | Un porcentaje carece de justificación inspeccionable. |
| P07 | Registrar la asistencia relevante disponible y utilizada, reconociendo límites de observación. | Se presenta una respuesta asistida como autónoma. |
| P08 | Errores, dudas y revisiones tienen valor. | La corrección borra el razonamiento anterior sin que el usuario lo solicite. |
| P09 | Las propuestas de IA son identificables, discutibles y reversibles. | Una edición silenciosa se atribuye a la persona. |
| P10 | Admitir varias estructuras válidas. | Existe un único índice correcto determinado por la IA. |
| P11 | Separar conocimiento de referencia, representación personal y desempeño observado. | Una conexión detectada se presenta como comprendida. |
| P12 | Incentivos y medición del aprendizaje se administran por separado. | Gastar o ganar créditos cambia la valoración. |
| P13 | Control de acceso, portabilidad, restauración y eliminación deliberada. | El usuario pierde su archivo al cancelar. |
| P14 | La ayuda debe admitir retirada progresiva y uso legítimo. | Pedir una pista impide volver a demostrar autonomía. |
| P15 | La ausencia de evidencia mantiene la incertidumbre. | Falta de actividad equivale automáticamente a olvido. |
| P16 | Contenido, estructura, relaciones e historia evolucionan independientemente. | Mover una sección destruye sus evidencias. |
| P17 | El trabajo local esencial sobrevive a fallos externos. | Una caída remota impide consultar un cuaderno. |
| P18 | Cada integración tiene límites de datos, sustitución o degradación. | El historial solo puede reconstruirse desde un proveedor. |

#### 04.1. Prueba de valor diferencial

Hipótesis de adopción. El mapa y el índice pueden atraer. Una intervención que localice una dificultad real puede justificar una segunda sesión. Poder recuperar decisiones, comparar intentos y conectar cursos meses después podría justificar permanencia. El archivo personal debe ser exportable incluso si la persona deja de pagar. La retención por imposibilidad de abandonar el producto sería un fracaso de diseño.

La comparación relevante es con el flujo que ya utiliza el estudiante, por ejemplo apuntes, Typst, carpetas, libros y un chat. Si UMF añade pasos y produce exactamente la misma explicación, hay poco valor incremental. Medir qué decisión nueva puede tomar una persona gracias al historial o a la evidencia acumulada.

La disposición a pagar se investigará mediante decisiones observadas en situaciones de uso, con precio y alternativa explícitos. El entusiasmo del equipo por la idea, una demostración persuasiva o el tiempo invertido durante una prueba gratuita no permiten inferir por sí solos demanda de pago sostenida. La permanencia causada por dificultad de exportación se considerará un coste impuesto al estudiante.

#### 04.2. Criterio de rechazo anticipado

Descartar o replantear una capacidad cuando necesite restringir acceso a materiales propios para conservar usuarios, atribuir competencia sin evidencia, exponer errores privados para aumentar participación o presentar una decisión del modelo como decisión del estudiante. Posponer funciones atractivas cuando el equipo no pueda explicar su relación con una decisión del usuario. Conservar la idea y la condición de reconsideración.

<a id="umf-ii"></a>

## II. Modelo de actividad y experiencia del estudiante

<a id="umf-05"></a>

### 05. Arquitectura de la interacción y continuidad de sesión

El espacio de trabajo se organiza alrededor del objeto actual y la decisión pendiente. Quien estudia debe poder reconocer en pocos segundos dónde se encuentra, qué puede modificar, qué procede de otra persona y cómo volver. El mapa es una entrada posible. En una sesión de escritura el centro de atención será el cuaderno. En una defensa, la pregunta. En una revisión, las dos versiones.

**Inicio.** Ofrecer «Continuar», «Crear», «Explorar» y «Poner a prueba». Si no hay historial, mostrar una entrada sencilla por pregunta, espacio o material. Si lo hay, priorizar un punto de retorno con la duda pendiente y el último cambio significativo. Evitar que el usuario tenga que completar un perfil, cargar toda la carrera o configurar un grafo para obtener valor.

**Espacio de trabajo.** Panel izquierdo para estructura y biblioteca, centro para la tarea activa, derecha para fuentes, IA y revisión, zona inferior para diferencias y tareas. La distribución es una hipótesis. Ocultar paneles, recordar contexto, permitir teclado, foco visible, escalado y lectura con tecnologías de asistencia. En pantallas pequeñas presentar una tarea por vez. El doble clic abre el interior de un nodo con alternativas por teclado, toque y menú.

| Vista | Acción principal | Información que se oculta hasta solicitarla |
|---|---|---|
| Índice o árbol | Dividir, agrupar, ordenar y justificar. | Grafo global y analítica. |
| Cuaderno continuo | Escribir, derivar, dibujar y citar. | Historial completo. |
| Revisión | Contrastar fragmentos y decidir por cambio. | Recomendaciones ajenas a la revisión. |
| Grafo | Descubrir y examinar una relación. | Conexiones irrelevantes para el foco. |
| Evidencias | Examinar qué se probó, cuándo y cómo. | Una supuesta nota global. |
| Línea temporal | Recuperar un hito y su motivación. | Guardados técnicos redundantes. |
| Modo concentración | Trabajar con el mínimo de interferencias. | Cualquier panel prescindible. |

#### 05.1. Estados funcionales de la sesión

| Estado | Referencia persistente | Transición disponible | Riesgo de una transición defectuosa |
|---|---|---|---|
| Exploración | Pregunta, fuente o espacio abierto. | Guardar una inquietud, iniciar una lectura o crear una rama. | Convertir la curiosidad en una lista obligatoria de tareas. |
| Elaboración | Borrador, posición y materiales consultados. | Continuar, pedir una objeción o contrastar. | Perder la idea al cambiar de vista. |
| Interrupción | Última acción, duda y referencia de retorno. | Reanudar con o sin sugerencias. | Reabrir el archivo correcto en un punto irrelevante. |
| Revisión | Base, propuesta, decisiones parciales y conflictos. | Comparar, descartar, integrar o posponer. | Aceptar inadvertidamente una modificación pendiente. |
| Recuperación activa | Pregunta y condiciones de ayuda. | Intentar antes de abrir material o cambiar de modalidad. | Revelar la solución en una vista previa. |
| Contraste | Respuesta fijada, criterio y observaciones. | Solicitar réplica, corregir o pedir una variante. | Reemplazar el intento original con la solución corregida. |
| Cierre | Cambio relevante, duda y decisión posible. | Guardar, abandonar una estrategia o retomar posteriormente. | Convertir un ritual de reflexión obligatorio en barrera para salir. |

El retorno a una actividad necesita cuatro referencias separadas. La revisión en que se interrumpió, la revisión vigente, el objetivo que motivó el trabajo y la acción pendiente. Si alguien reorganizó el documento mientras el usuario estaba ausente, permitir retomar el estado histórico o conocer el nuevo emplazamiento. Varios recorridos interrumpidos deben coexistir.

#### 05.2. Descubrimiento progresivo de funciones

Al comenzar con una fuente, el sistema puede ofrecer «leer», «organizar» y «formular una pregunta». La revisión aparece cuando hay algo que comparar. La explicación del origen de una relación aparece al seleccionar esa relación. Las estadísticas avanzadas quedan tras el acceso a las observaciones. Este orden reduce la carga de aprender la aplicación sin ocultar decisiones importantes.

En cualquier vista, diferenciar el estado del archivo, la conexión y las tareas. «Guardado localmente» y «sincronización pendiente» pueden coexistir. La finalización de una tarea remota no debe desplazar el cursor, interrumpir una grabación ni abrir una solución durante un intento independiente.

#### 05.3. Selección de profundidad y renuncia deliberada

Reconocer, explicar, aplicar, fundamentar, transferir, evaluar críticamente y crear son objetivos combinables. Alguien puede aplicar un algoritmo y tener dificultades para demostrar su corrección. Permitir definir metas por rama y cambiarlas sin destruir avances. «No elegido», «innecesario para este propósito», «pendiente», «desconocido» y «todavía sin evidencia» deben verse diferentes.

Un estudiante con una evaluación mañana puede elegir una sesión acotada, analizar errores de un examen anterior y dejar explícitas sus lagunas pendientes. La plataforma no promete una nota. No optimizar recomendaciones por probabilidad de aprobar como objetivo predeterminado. La evaluación sigue siendo útil como material y contexto.

| Finalidad elegida | Criterio observable de cierre de una sesión | Lo que puede quedar pendiente |
|---|---|---|
| Reconocimiento | Distingue qué problema aborda un concepto y cuál queda fuera. | Derivación y cálculo. |
| Intuición | Predice cualitativamente un cambio y reconoce el límite de una analogía. | Precisión cuantitativa. |
| Aplicación | Selecciona una herramienta justificando condiciones en un caso conocido. | Transferencia a una estructura nueva. |
| Fundamentación | Reconstruye el argumento e identifica dónde interviene cada supuesto. | Implementación práctica. |
| Transferencia | Adapta el método a un cambio sustancial y explica qué tuvo que modificar. | Generalidad fuera del caso probado. |
| Evaluación crítica | Compara dos soluciones con criterios y señala evidencia que cambiaría su juicio. | Construcción de una alternativa original. |
| Creación | Produce una propuesta y un procedimiento que podría refutarla. | Validación externa e innovación en el campo. |

Estas finalidades no forman una escala fija. Un usuario puede diseñar antes de dominar todas las derivaciones. Registrar el riesgo de un fundamento pendiente sin cerrar caminos. La obligación de aprobar nodos antes de acceder al resto solo se justificaría en una actividad externa que expresamente la requiera.

#### 05.4. Sesión interrumpida con prioridades incompatibles

La persona dispone de 150 minutos. Tiene un informe grupal pendiente, un concepto que no puede justificar y una pregunta de investigación que teme olvidar. Una planificación automática puede utilizar el plazo como una restricción. El sistema debe exponer por qué una actividad desplaza a otra y permitir rechazar el orden.

| Distribución ilustrativa | Acción | Razón que podría justificar el tiempo |
|---|---|---|
| 10 min | Comprobar un fundamento. | Decidir si la revisión extensa es necesaria. |
| 30 min | Revisar dos puntos donde se interrumpió el razonamiento. | Resolver un obstáculo que afecta al informe y a un problema independiente. |
| 35 min | Ensayar una variante sin consultar el procedimiento. | Diferenciar recuerdo inmediato de selección autónoma. |
| 45 min | Incorporar resultados y revisar los límites de la conclusión. | Cumplir un compromiso grupal sin atribuir al estudiante toda la producción. |
| 15 min | Conectar la explicación con un fundamento anterior. | Examinar una relación que reaparece en otro curso. |
| 15 min | Formular una pregunta libre y conservar el contexto. | Permitir exploración elegida por la persona. |

El horario se modifica si la primera comprobación resulta satisfactoria. La persona puede reasignar los 30 minutos recuperados o terminar antes. El sistema no necesita llenar todo el tiempo disponible. Si solo dispone de cinco minutos, recuperar el punto de retorno y conservar una pregunta puede constituir un avance legítimo. Si decide estudiar fuera de UMF, debe poder regresar sin justificar una ausencia.

<a id="umf-06"></a>

### 06. Estructuración, bibliografía y aprendizaje dirigido por preguntas

#### 06.1. F01 · Entrada a un dominio desconocido

**Situación ilustrativa.** «Quiero comprender O-RAN y el RIC para poder explicar su arquitectura y discutir sus limitaciones. Tengo cinco fuentes y casi ningún vocabulario para empezar».

1. Crear un espacio desde una intención, título, pregunta, proyecto o material. La clasificación se elige y puede revisarse más adelante. Si elige Curso, aparece un nodo en esa vista. Un primer nodo aislado es un estado completo y válido.
2. Elegir el resultado deseado y la audiencia. Admitir «todavía estoy explorando». La persona puede indicar tiempo disponible, idioma, profundidad, restricciones y temas deliberadamente aplazados.
3. Incorporar fuentes seleccionadas. Diferenciar material leído correctamente, fragmentos incompletos, duplicados, enlaces inaccesibles y fuentes aportadas sin verificar.
4. Ofrecer empezar en blanco, usar una plantilla, proponer un índice o revisar uno propio. Si la IA interviene, explicar de qué materiales partió y qué añadió como sugerencia externa.
5. Presentar un tronco manejable y ramas opcionales. Cada capítulo puede explicar qué pregunta resuelve, por qué está ahí, sus dependencias y las consecuencias de omitirlo.
6. El usuario mueve una sección, deja otra pendiente y pregunta si dos capítulos deberían fusionarse. Guardar la estructura inicial y la aceptada, con la razón de las decisiones significativas.
7. Entrar a un primer apartado del índice con una pregunta orientadora, fuentes pertinentes y espacio para escribir. Terminar al obtener un primer avance útil, aunque el mapa siga incompleto.

**Tratamiento de una importación incompleta.** Si solo tres de cinco fuentes se pudieron leer, conservar las otras dos como pendientes y mostrar qué partes del índice quedaron peor sustentadas. Si falta IA, seguir con estructura manual o plantilla local.

**Aceptación.** El estudiante puede explicar por qué existe al menos una sección, modificarla y regresar a la fuente. La creación del curso nunca depende de dibujar un grafo.

#### 06.2. Tratamiento editorial de varias fuentes

Una bibliografía de cinco textos no tiene por qué convertirse en cinco capítulos. Conviene identificar qué pregunta permite responder cada fragmento y qué tipo de autoridad admite. Una especificación puede describir lo permitido. Un trabajo experimental documenta una realización concreta. Una revisión compara escenarios. Un apunte personal puede plantear una interpretación todavía incierta.

| Operación | Resultado que debe quedar disponible |
|---|---|
| Inventariar | Título, edición, procedencia, fecha de captura, tipo y estado de acceso. |
| Extraer | Localizador preciso y aviso sobre páginas, símbolos, tablas o imágenes omitidas. |
| Confrontar | Matriz de preguntas frente a fuentes, con acuerdos, diferencias y ámbitos de aplicabilidad. |
| Sintetizar | Agrupación por problema o mecanismo con razones explícitas y alternativas. |
| Redactar | Afirmaciones vinculadas al fragmento pertinente y separadas de interpretación propia. |
| Revisar | Referencias afectadas por cambios y cuestiones que permanecen sin resolver. |
| Ampliar | Fuentes posteriores con motivo de incorporación y efectos sobre la estructura. |

Ante dos fuentes discrepantes, comprobar primero si hablan de versiones, sistemas, condiciones o objetivos distintos. Conservar una contradicción abierta si la distinción todavía es incierta. No resolver por frecuencia textual ni por mayoría cuando cuatro fuentes derivan de una misma publicación.

La búsqueda personal debe admitir «¿dónde vi la deducción que trabaja con frecuencia angular?», «¿qué usé en el laboratorio para justificar este supuesto?» y «¿qué alternativas rechacé?». Un resultado útil indica coincidencia, contexto y destino original. Distinguir búsqueda literal, equivalencia de notación, inferencia semántica e historial de decisiones. Si se usa una aproximación, la interfaz debe permitir comprobarla.

#### 06.3. F02 · Adquisición progresiva del criterio de organización

El estudiante empieza con un índice sugerido por la IA. En la siguiente unidad recibe títulos sin ordenar. En otra compara dos organizaciones defendibles. Finalmente estructura material nuevo por sí mismo y solicita crítica. Puede volver a pedir ayuda cuando cambia de dominio. Los apoyos se retiran en función del objetivo y del acuerdo con el usuario.

| Modalidad | Estudiante | IA |
|---|---|---|
| Asistida | Inspecciona, pregunta y corrige. | Ofrece un índice razonado con alternativas y límites. |
| Colaborativa | Agrupa, mueve y justifica. | Pregunta por omisiones y propone varias continuaciones. |
| Supervisada | Construye primero su propia propuesta. | Revisa según propósito, fuentes y dependencias. |
| Independiente | Decide cómo organizar y cuándo pedir contraste. | Se mantiene disponible sin completar el trabajo por defecto. |

**Caso de contraste.** Dar el mismo material a dos usuarios. Uno necesita explicar el mecanismo a principiantes y otro implementar un prototipo. Una buena estructura para el primero podría ser deficiente para el segundo. La revisión debe poder defender ambas organizaciones bajo objetivos distintos.

Un índice se examina mediante tres pruebas. Primero, una permutación. ¿Qué se vuelve difícil de explicar si se invierten dos apartados? Segundo, una eliminación. ¿Qué argumento queda sin sustento si se suprime una sección? Tercero, un cambio de propósito. ¿Qué parte debe reorganizarse si la persona pasa de divulgar a implementar? El valor de la revisión está en la consecuencia que se identifica.

Examinar cobertura relativa al propósito, coherencia jerárquica, granularidad, redundancias, premisas ocultas, orden de introducción, excepciones, títulos engañosos y calidad de los enlaces. Para cada objeción mostrar la consecuencia y una alternativa. «Falta una sección de historia» carece de valor si no se justifica por qué ayudaría al objetivo actual.

#### 06.4. Biblioteca de estructuras transferibles

| Plantilla | Preguntas que ordenan el trabajo | Caso donde conviene abandonarla |
|---|---|---|
| Teoría física | Fenómeno, idealizaciones, variables, principio, predicción, contraste y límite. | Un estudio histórico requiere explicar por qué se descartaron modelos sucesivos. |
| Objeto matemático | Definición, ejemplos, contraejemplos, operaciones, propiedades, demostraciones y usos. | Una introducción intuitiva puede comenzar por un problema sin formalizar todavía el objeto. |
| Algoritmo | Problema, representación, estrategia, invariante, prueba, coste y casos límite. | Comparar decisiones de producto exige incorporar objetivos de usuario. |
| Arquitectura | Problema, componentes, responsabilidades, interfaces, control, implementación, riesgos y alternativas. | Una explicación de comportamiento temporal puede requerir comenzar por una secuencia. |
| Protocolo | Actores, estados, mensajes, orden, temporizadores, fallo y recuperación. | Un catálogo de mecanismos sin escenario puede ocultar condiciones de arranque. |
| Investigación | Pregunta, hipótesis rivales, predicciones discriminantes, método, datos, resultado y límite. | La exploración temprana puede carecer de hipótesis definidas. |
| Comparación técnica | Objetivo, restricciones, alternativas, criterio, medida, sensibilidad y decisión. | La preferencia por una solución no sustituye la definición previa de criterios. |
| Diseño experimental | Variable, control, unidades, instrumentación, incertidumbre, contraste y reproducibilidad. | Una observación exploratoria no debe presentarse como prueba confirmatoria. |

Una plantilla tiene autor, propósito, supuestos, historial y ejemplos de mala aplicación. Al derivar otra se conserva la relación de procedencia. Una actualización de plantilla no sustituye la organización de espacios existentes. El estudiante decide si incorpora alguna mejora y puede justificar su rechazo.

#### 06.5. F11 · Aprendizaje iniciado por una pregunta

«Quiero investigar qué condiciones hacen útil una jerarquía de control en una red inalámbrica». El usuario desconoce todavía cómo clasificar la pregunta. Se conserva el texto exacto y se ofrecen reformulaciones opcionales. Propósito, problema y posibles respuestas se mantienen separados.

1. Distinguir autoridad, responsabilidad y coordinación. Aclarar si la jerarquía se refiere a decisiones, alcance geográfico o distribución de cómputo.
2. Descomponer el problema en subpreguntas. ¿Qué decisión necesita información local? ¿Qué restricción obliga a conciliar políticas? ¿Qué coste introduciría una capa adicional?
3. Identificar herramientas disponibles y lagunas. Algunas se estudian antes de simular. Otras pueden adquirirse al enfrentar un caso límite.
4. Proponer dos rutas. Una parte de teoría de control y observabilidad. Otra implementa una comparación mínima y recupera fundamentos al detectar una anomalía.
5. Preservar la pregunta original aunque el objetivo cambie. Documentar qué observación motivó una reformulación y qué explicación alternativa permanece abierta.

Una pregunta conserva formulación original, propósito, contexto, intentos, fuentes, hipótesis, objeciones, derivaciones, razones de aplazamiento y condiciones para retomarla. Admite respuestas rivales y resolución parcial. Más preguntas abiertas pueden acompañar una comprensión más profunda. El indicador bruto de preguntas cerradas carece de significado pedagógico suficiente.

**Horizonte.** Explorar «¿qué puedo construir con lo que tengo?» y el problema inverso «¿qué fundamento común me mantiene abiertas varias trayectorias?». Toda recomendación distingue requisitos, facilitadores y supuestos. Mostrar un posible proyecto, qué evidencia lo hace plausible, qué sigue incierto y una actividad pequeña para comprobar viabilidad. Evitar inferir una vocación a partir de clics.

**Límite de la exploración.** UMF puede mostrar regiones de un mapa de referencia que no aparecen en el archivo del estudiante. No conoce la totalidad de lo que la persona ignora. Toda afirmación de cobertura debe especificar contra qué programa, fuentes o propósito se compara.

<a id="umf-07"></a>

### 07. Caso longitudinal de referencia en telecomunicaciones

#### 07.1. F03 · Reconstrucción editorial del informe O-RAN

El caso procede del informe universitario de 32 páginas «O-RAN y RAN Intelligent Controller», compuesto en Typst para Ingeniería inalámbrica. El autor describió cinco fuentes iniciales y el PDF final contiene siete referencias. El PDF no revela cuándo se incorporó cada una ni quién redactó cada sección. Los pasos siguientes son una reconstrucción de diseño, no una auditoría de autoría.

| Organización observada | Pregunta que hace útil la sección |
|---|---|
| Introducción | ¿Qué problema motiva la apertura y qué alcance tendrá el trabajo? |
| Arquitectura Open RAN | ¿Qué componentes, responsabilidades e interfaces existen? |
| RAN Intelligent Controller | ¿Cómo se observan y controlan procesos a distintas escalas? |
| Aplicaciones | ¿Qué decisiones permite tomar la arquitectura? |
| Implementación | ¿Qué instrumentos permiten materializarla y probarla? |
| Seguridad y amenazas | ¿Qué problemas surgen al distribuir componentes y abrir interfaces? |
| Mecanismos de seguridad | ¿Qué protege cada mecanismo y qué sigue expuesto? |
| Desafíos y perspectivas | ¿Qué límites y preguntas quedan abiertos? |

El estudiante se beneficia primero del índice como orientación. Después aprende a justificar el orden y puede abstraer una plantilla para otras arquitecturas. UMF debe permitir conservar el índice concreto, una plantilla derivada y una adaptación a SDN sin que editar esta última modifique retrospectivamente el informe.

**Discrepancia de referencia interna.** En §3.4 aparece una remisión a §7 al explicar un caso de ahorro energético. §7 desarrolla mecanismos de seguridad. §4.3 describe un caso relacionado con varias rApps. El relato de §3.4 involucra además una xApp. Corregir de forma automática el número a 4.3 podría reparar el enlace y dejar una atribución técnica injustificada.

La revisión debe conservar la siguiente secuencia de decisiones.

1. Señalar el fragmento exacto, la versión y el destino de la referencia. Distinguir el problema de navegación de la posible diferencia entre escenarios.
2. Mostrar ambos fragmentos en paralelo. Preguntar «¿Estas fuentes describen la misma implementación o estás proponiendo un ejemplo ilustrativo?».
3. Permitir abrir la fuente primaria, pedir evidencia adicional, separar ejemplos o dejar la cuestión abierta. Si la fuente falta, indicarlo.
4. El estudiante acepta un cambio de referencia pero conserva pendiente la revisión técnica. La propuesta debe admitir esta aceptación parcial.
5. Guardar una revisión vinculada al texto previo, la procedencia de la sugerencia, el motivo del cambio y la duda restante.
6. Pedir una explicación del reparto de responsabilidades sin consultar el informe, si el estudiante quiere comprobarse. Registrar ayudas, respuesta y lagunas.
7. Cambiar el escenario. «Si la demanda prevista baja pero sigue habiendo usuarios activos, ¿qué comprobarías antes de apagar una unidad y quién debería decidir cada paso?». Admitir respuestas condicionadas a la arquitectura y a la información disponible.

**Resultado.** El vínculo documental puede quedar reparado, la comparación de fuentes abierta y la explicación oral parcialmente demostrada al mismo tiempo. Un único indicador de progreso no representa esos tres estados.

#### 07.2. Una segunda dificultad que impide una corrección mecánica

En la página 17 del PDF, el pasaje de eficiencia energética anuncia cuatro rApps. La enumeración distingue localización, predicción por equipo, predicción por celda, ahorro energético y gestión de interferencia. Al comenzar la página 18 se menciona un conjunto de cinco y se incorpora mantenimiento predictivo. Podría existir agrupación de funciones bajo una misma aplicación, un cambio de escenario o una inconsistencia de redacción.

Un asistente que cambie «cuatro» por «cinco» a partir del recuento superficial puede producir una afirmación igualmente incorrecta. La revisión adecuada necesita reconstruir qué unidad cuenta el autor. ¿Se cuentan aplicaciones desplegadas, tareas predictivas, servicios, módulos o ejemplos seleccionados? ¿Existe una única configuración descrita? ¿La referencia original distingue versiones?

**Dictamen esperado.** Identificar las dos cantidades, anclar la enumeración y separar las preguntas «¿qué afirma el informe?» y «¿cuántas aplicaciones ejecutó la implementación original?». La primera admite una respuesta documental. La segunda queda pendiente de contraste con la fuente primaria. Esta edición no resuelve por inferencia el número de aplicaciones desplegadas.

#### 07.3. Secuencia longitudinal de estados propuesta

| Hito | Acción y condición | Estado que cambia | Estado que permanece abierto |
|---|---|---|---|
| R0 | Se registran los materiales iniciales declarados. | Inventario y accesibilidad. | Cobertura efectiva de la lectura. |
| R1 | Aparece una propuesta de índice con razones. | Alternativa editorial. | Adopción y comprensión personales. |
| R2 | El estudiante agrupa arquitectura y control por responsabilidades. | Estructura adoptada, criterio y autoría de la decisión. | Validez técnica de cada ejemplo. |
| R3 | Añade el caso de ahorro energético. | Afirmaciones y referencias. | Correspondencia con la implementación original. |
| R4 | Un revisor localiza la remisión dudosa y los recuentos divergentes. | Dos incidencias distintas. | Existencia de error técnico en la fuente. |
| R5 | El estudiante distingue ejemplo pedagógico y caso reportado. | Nueva redacción y justificación. | Capacidad de reconstruir el argumento sin consultar. |
| E1 | Explica oralmente qué observación precede a una acción. | Evidencia de explicación bajo condiciones registradas. | Transferencia a otra arquitectura. |
| E2 | Examina un caso con objetivos de movilidad y energía en conflicto. | Evidencia de razonamiento aplicado. | Generalidad y estabilidad del juicio. |
| V1 | Clasifica los mismos fragmentos por escala temporal. | Segunda organización, sin duplicar la redacción. | Qué organización es mejor para cada propósito. |
| H1 | Meses después retoma una pregunta sobre coordinación jerárquica. | Continuidad entre curso y proyecto. | Retención actual de los fundamentos pendientes de comprobar. |

Los hitos son ilustrativos. No atribuyen al autor actuaciones que el PDF no permite observar. La edición anterior describía principalmente el recorrido exitoso. Este caso añade dos desenlaces que un prototipo debe admitir.

**Desenlace A.** La fuente primaria no está disponible. El estudiante deja la cifra abierta, explica el mecanismo con los supuestos explícitos y decide qué debe verificar antes de publicar. El sistema reconoce una decisión responsable sobre la incertidumbre.

**Desenlace B.** El estudiante aporta otra fuente y demuestra que la aparente contradicción provenía de configuraciones distintas. UMF conserva la objeción original de la IA como antecedente refutado y evita sugerirla de nuevo sin información adicional. La corrección de la herramienta puede ser evidencia de crítica de fuentes.

#### 07.4. Conversación de contraste ilustrativa

> **Estudiante.** El controlador permite ahorrar energía apagando unidades con demanda baja.
>
> **Revisor.** ¿Qué dato permitiría distinguir entre demanda baja y ausencia de usuarios que aún necesitan servicio?
>
> **Estudiante.** Una predicción de tráfico agregado no basta. Tendría que revisar usuarios activos y la posibilidad de atenderlos desde otra celda.
>
> **Revisor.** ¿En qué parte de tus fuentes se documenta esa secuencia? ¿Qué parte estás proponiendo como condición de diseño?

La primera pregunta contrasta causalidad y observabilidad. La segunda contrasta procedencia. Una respuesta fuerte a una y débil a la otra debe poder quedar representada sin hacer una media entre ellas.

<a id="umf-08"></a>

### 08. Diagnóstico, transferencia y límites de la asistencia

#### 08.1. F04 · Localización de una dificultad

**Situación ilustrativa.** «Reconozco el procedimiento cuando lo veo. No consigo elegirlo por mi cuenta».

- Preservar problema, objetivo, convención de notación, último paso, intento, confianza voluntaria y materiales consultados.
- Formular explicaciones alternativas antes de diagnosticar. En Fourier podría haber una confusión de unidades, de variable independiente, de convención o de interpretación física.
- Diseñar una pregunta breve que discrimine entre hipótesis. Si la respuesta sigue siendo ambigua, pedir otra observación o admitir incertidumbre.
- Abrir una rama temporal de recuperación del fundamento con salida claramente visible. El usuario puede rechazarla.
- Regresar al mismo punto del problema. Después proponer una variante para distinguir recuerdo inmediato y transferencia.
- Registrar qué hipótesis ganó o perdió apoyo. Evitar etiquetas permanentes como «malo en matemáticas».

**Criterio de éxito.** El estudiante reconoce qué le impedía continuar y puede volver a su problema sin reconstruir la sesión.

| Hipótesis provisional | Pregunta de discriminación | Lectura posible del resultado |
|---|---|---|
| Se confunden variables | ¿Qué unidades tienen los ejes y qué cantidad representa cada uno? | La notación requiere revisión antes de atribuir un vacío conceptual. |
| Se memorizó una regla | ¿Qué predice la regla si el desplazamiento es cero o cambia de signo? | Un caso límite puede revelar la falta de interpretación. |
| Se conoce el principio y falla el álgebra | ¿Puede explicar verbalmente la operación antes de efectuarla? | Conservar la capacidad conceptual y revisar el paso operativo. |
| Se eligió un modelo inconveniente | ¿Qué supuesto se viola al pasar de la señal ideal a la medida? | Conviene contrastar la representación y la instrumentación. |
| Falta información | ¿Qué dato distinguiría dos respuestas compatibles? | Reconocer indeterminación puede ser la respuesta correcta. |
| El evaluador utiliza otra convención | ¿Cómo se traducen ambas expresiones a la misma variable? | Corregir la evaluación antes de prescribir estudio adicional. |

#### 08.2. F05 · Demostración matemática y cambio de representación

Fijar la convención de frecuencia en Hz y una señal integrable. Sea `y(t)=x(t−t₀)`. Antes de calcular, el estudiante predice qué cambiará en el espectro al retrasar la señal. Decide si usar papel, teclado o pizarra.

$$
X(f)=\int_{-\infty}^{\infty}x(t)e^{-j2\pi ft}\,dt,
\qquad Y(f)=e^{-j2\pi f t_0}X(f).
$$

1. Registrar la predicción. Si dice «todo queda igual», preguntar si se refiere al módulo o al espectro complejo.
2. Pedir que justifique el cambio de variable. Una expresión correcta copiada del formulario y una derivación autónoma representan observaciones diferentes.
3. Comparar dos señales o simular una traslación distinguiendo señal ideal, ventana finita y desplazamiento circular. Explicitar los supuestos antes de marcar una discrepancia.
4. Pedir una variante con frecuencia angular. Con `ω=2πf` el factor se escribe `exp(−jωt₀)`. La forma cambia mientras el significado puede conservarse.
5. Preguntar si conocer únicamente el módulo permite identificar un retardo arbitrario en este modelo. Pedir justificación y condiciones.
6. Conservar evidencias separadas de cálculo, interpretación y transferencia. Una simulación finita no demuestra el teorema general.

**Traza ilustrativa de evaluación.** En el primer intento aparece el factor correcto y el estudiante afirma que la fase es idéntica. Guardar el resultado algebraico y la afirmación conceptual por separado. La pregunta siguiente solicita predecir el efecto en una frecuencia específica donde el espectro no se anule. Si el estudiante observa que el desplazamiento introduce una fase lineal, pedir qué ocurre en puntos con amplitud cero. No evaluar una fase indefinida como si tuviese un valor único.

La variante con otra convención de frecuencia examina traducción de representaciones. Una señal real observada en una ventana que deja fuera parte de la señal requiere revisar el modelo. El primer cambio no equivale al segundo en dificultad ni en tipo de transferencia. Registrar qué cambió en cada tarea.

**Criterio de evaluación.** La aplicación debe poder producir el resultado «derivación justificada, interpretación de fase pendiente, simulación no comparable por recorte, transferencia no examinada». Esta descripción es más útil que una marca global porque determina qué acción conviene a continuación.

#### 08.3. F12 · Reconstrucción desde primeros principios

El estudiante elige qué acepta provisionalmente como fundamento. La aplicación muestra los elementos admitidos y permite intentar una derivación sin abrir las soluciones. Si aparece una dependencia oculta, se puede incorporarla como supuesto, derivarla o mantenerla como pregunta. Registrar las tres decisiones de forma distinta. No es necesario reconstruir indefinidamente todo el edificio matemático para que la sesión tenga valor.

Una explicación sin fórmulas y una demostración sin analogías pueden aplicarse a la misma idea. En el primer caso se contrasta interpretación. En el segundo, precisión deductiva. Una persona puede necesitar volver al dibujo entre pasos. Consultarlo cambia las condiciones del intento cuando ese apoyo era relevante.

<a id="umf-09"></a>

### 09. Continuidad académica, exploración y proyección

#### 09.1. F06 · Reorganización entre cursos y proyectos

Un estudiante abre Cursos y encuentra Ingeniería inalámbrica y SDN. Elige una conexión propuesta sobre control programable, expande las secciones concretas y compara responsabilidades, interfaces y restricciones temporales. Decide registrar una analogía parcial. En Proyectos crea «Comparar controladores bajo distintas escalas temporales» y referencia dos secciones existentes. En Preguntas aparece «¿En qué punto deja de servir la analogía?». El estudiante vuelve a Cursos sin perder su organización anterior.

**Prueba negativa.** Al ocultar la conexión en Cursos, las fuentes, las secciones y la pregunta del proyecto deben seguir existiendo. Eliminar una vista, retirar una relación y borrar un objeto son operaciones distintas.

#### 09.2. F08 · Recuperación de conocimientos e intereses

Abrir una pregunta abandonada desde su contexto histórico. Mostrar qué se sabía entonces, las razones para aplazarla y qué herramientas nuevas podrían ser pertinentes. Ofrecer una comprobación breve en lugar de declarar olvido. Permitir mantener activo, revisar cuando se necesite, archivar, profundizar o descartar una sugerencia. Cuando una pregunta se resuelve, sus derivaciones pueden permanecer abiertas.

| Política elegida | Intervención | Qué no debe concluirse |
|---|---|---|
| Mantener disponible | Ofrecer comprobaciones breves en intervalos revisables. | Una ausencia equivale a pérdida de capacidad. |
| Recuperar por demanda | Esperar a que una tarea dependa del fundamento. | El aplazamiento señala falta de compromiso. |
| Profundizar | Proponer preguntas menos familiares y exigir justificación. | El aumento de errores prueba retroceso. |
| Archivar | Preservar referencias sin generar avisos ordinarios. | Dejar de estudiar equivale a renunciar para siempre. |
| Explorar libremente | Seleccionar conexiones y preguntas pendientes sin metas rígidas. | Toda pregunta necesita convertirse en actividad evaluada. |

Una revisión anual puede presentar cambios de interpretación, estrategias abandonadas, preguntas recuperadas y nuevas aplicaciones. El usuario puede examinar las evidencias detrás de cada afirmación. Una conversación simulada con una «versión anterior» debe limitarse a sus registros autorizados y diferenciar citas, paráfrasis e inferencias actuales. No inventar recuerdos ni representar el archivo como una mente pasada.

#### 09.3. F13 · Análisis posterior a una evaluación

El estudiante importa su trabajo corregido, selecciona un ejercicio y reconstruye qué intentó. Se distinguen interpretación, formulación, elección de método, ejecución, revisión y tiempo. Un resultado de cero puntos puede provenir de no haber alcanzado el ejercicio, de una solución ilegible, de un error inicial propagado o de una idea incorrecta. No distribuir el mismo fallo entre todos los conceptos que figuran en el enunciado.

La devolución útil identifica el primer punto de divergencia justificable, la evidencia insuficiente y una tarea breve para contrastar el origen. Si el estudiante resuelve inmediatamente el mismo ejercicio con la corrección a la vista, registrar reproducción asistida. Proponer, sin imponer, otra situación cuando el objetivo sea comprobar retención.

**Límite de propósito.** Conservar la posibilidad de organizar una sesión de seis horas o quince minutos. Permitir distinguir cobertura mínima, mantenimiento, fundamentos y profundidad. Se descarta como criterio rector la optimización por nota esperada, predicción de preguntas o tasa de aprobación. La persona puede elegir una urgencia concreta sin que el producto transforme su historia en una secuencia de exámenes.

#### 09.4. F14 · Próximo ciclo y vacaciones

Una persona incorpora programas de los cursos que considera llevar. UMF distingue prerrequisitos académicos oficiales, conocimientos recomendados por el docente, dependencias inferidas y preferencias personales. Un requisito administrativo no demuestra comprensión. Una recomendación técnica no tiene autoridad para impedir la matrícula.

La comparación entre trayectorias debe mostrar fundamentos compartidos, capacidades todavía sin comprobar, recursos y trabajo adicional incierto. Por ejemplo, una revisión de procesos aleatorios podría servir a comunicaciones inalámbricas y procesamiento de señales. Antes de recomendar semanas de repaso, ofrecer una actividad discriminante. Si ya se demuestra lo necesario, devolver el tiempo a la persona.

#### 09.5. F15 · Exploración inversa y futuros alternativos

La consulta directa parte del objetivo y busca las condiciones necesarias. La inversa parte de capacidades y materiales disponibles y propone problemas, actividades y proyectos plausibles. Una tercera consulta busca aprendizajes comunes que mantienen abiertas varias alternativas profesionales.

| Horizonte | Ejemplo de resultado | Control de afirmaciones |
|---|---|---|
| Inmediato | Comparar dos explicaciones de un protocolo con el material disponible. | Identificar las fuentes existentes y las faltantes. |
| Próximo | Construir una simulación pequeña después de recuperar una herramienta. | Describir la tarea que comprobará el fundamento. |
| Intermedio | Diseñar dos configuraciones y contrastar rendimiento bajo supuestos comunes. | Señalar las condiciones experimentales que aún faltan. |
| Ambicioso | Convertir la comparación en una pregunta de investigación. | Separar viabilidad técnica, originalidad, recursos y evidencia. |

Permitir ponderar interés, coste, aplicabilidad y reversibilidad. Mostrar por qué una recomendación cambia al modificar un criterio. No asignar a una persona una carrera probable en función de su historial. Una rama recién descubierta puede tener poco respaldo histórico y ser la más importante para su futuro.

#### 09.6. F16 · Portafolio de capacidades

El usuario selecciona una capacidad, una actuación representativa y los límites que desea compartir. La ficha incluye objetivo, contribución propia, condiciones, artefactos autorizados y tipo de revisión. Etiquetar con precisión autoevaluación, revisión automática, revisión de un tercero y certificación institucional cuando exista. La herramienta no se atribuye autoridad certificadora.

La vista pública es una selección independiente y previsualizable. Excluir rutas locales, preguntas privadas, comentarios de otros miembros, claves, datos de terceros y revisiones descartadas. Si existe una copia descargada fuera de UMF, explicitar que revocar el enlace no garantiza recuperar esa copia.

<a id="umf-10"></a>

### 10. Cooperación y circulación responsable de conocimiento

#### 10.1. F09 · Responsabilidad individual en trabajo colectivo

Un grupo desarrolla un proyecto. Los materiales compartidos tienen autores y permisos propios. Cada miembro puede ensayar una sustentación privada, identificar un componente que no construyó y pedir una revisión puntual. El grupo recibe solo aquello que la persona decide compartir. Aprobar la revisión grupal no concede automáticamente la misma capacidad a todos.

Una prueba de grupo puede requerir que cada integrante identifique lo que implementó, lo que revisó y lo que solo conoce por exposición. UMF puede proponer que quien diseñó una parte prepare una explicación y que otro miembro la reformule. El autor corrige la reformulación. Ambas versiones se conservan con permiso. La corrección colectiva no se presenta como actuación individual autónoma.

#### 10.2. F17 · Revisión entre pares y rutas compartidas

Una solicitud de revisión especifica objeto, versión, alcance y pregunta. El revisor puede señalar un paso sin pedir acceso al cuaderno completo. Quien recibe la crítica puede aceptarla, responder con una fuente, aplazarla o conservar una alternativa. Si el autor ya modificó el objeto, la observación sigue anclada a la versión original.

Una ruta compartida conserva conocimientos iniciales supuestos, decisiones de profundidad, recursos, caminos abandonados y condiciones bajo las cuales resultó útil. Al adoptarla, el estudiante puede crear una variante independiente con procedencia. Las evidencias del autor no se copian al perfil del receptor. Una ruta con muchos seguidores no obtiene autoridad pedagógica por popularidad.

#### 10.3. F18 · Compatibilidad y grupos de estudio

La búsqueda de compañeros puede utilizar intereses, preguntas, disponibilidad, idioma y capacidades declaradas voluntariamente. Permitir «busco ayuda», «puedo revisar» y «quiero explorar» sin publicar el diagnóstico personal. Un mapa colectivo solo agrega elementos compartidos. Si ninguna persona declara una capacidad, indicar ausencia de contribuciones declaradas, no ignorancia del grupo.

**Objeción.** La red social introduce moderación, exposición y efectos de popularidad antes de demostrar el producto central. Mantener la revisión puntual por invitación como alternativa menos costosa. Reconsiderar descubrimiento público después de observar una necesidad sostenida que no resuelva compartir una selección concreta.

<a id="umf-iii"></a>

## III. Arquitectura de la información y continuidad histórica

<a id="umf-11"></a>

### 11. Ontología mínima y separación de responsabilidades semánticas

**Decisión D01 — Identidad contextual.** Usar identificadores persistentes para objetos editables y relaciones explícitas entre representaciones. Rechazar tanto la copia desconectada por curso como la fusión obligatoria en un concepto universal. Permitir que una idea permanezca localizada en un apunte hasta que el autor necesite relacionarla. El coste de ingresar información no debe crecer en proporción al número de ontologías posibles.

**Abierto.** No imponer una raíz semántica universal. Un archivo funciona bien como unidad de intercambio, una sección como unidad editorial, una afirmación como objeto de contraste, un intento como evidencia de proceso y un proyecto como unidad de intención. El diseño debe declarar cuál necesita cada operación.

| Plano | Verdad que registra | Autoridad primaria |
|---|---|---|
| Intencional | Qué quiere hacer la persona y qué deja fuera. | Estudiante. |
| Documental | Qué quedó escrito, dibujado o grabado. | Versión del artefacto y sus autores. |
| Organizativo | Cómo se agrupó y ordenó el material. | Autor de la estructura y revisores autorizados. |
| Conceptual | Qué afirmaciones y relaciones se proponen, con qué alcance. | Procedencia explícita y revisión. |
| Evidencial | Qué ocurrió en una tarea, en qué condiciones observables. | Registro de actividad y materiales asociados. |
| Inferencial | Qué interpretación se obtiene de la evidencia. | Evaluador identificado y procedimiento revisable. |
| Histórico | Qué cambió, desde qué base, cuándo y por qué. | Historial persistente con reglas de retención. |

#### 11.1. Diccionario de objetos

Los nombres orientan el diseño. No se prescribe una tabla, clase o servicio por fila.

| Objeto | Contenido mínimo y regla |
|---|---|
| Workspace | Ámbito de propiedad y trabajo, preferencias, dispositivos y políticas. |
| LearningSpace | Espacio con intención y título. Puede aparecer en varias clasificaciones. |
| Goal | Capacidad deseada, audiencia, profundidad, límites y fecha opcional. |
| Classification / View | Criterio de agrupación y consulta. Persistir su definición aparte de los resultados temporales. |
| Outline / Placement | Organización versionada y posición de una referencia dentro de ella. Mover la posición no crea otro concepto. |
| Section / Block | Unidad estructural o editable con identidad estable aunque cambie de título o número. |
| Artifact | Documento, código, dibujo o material producido, con origen y revisión. |
| Concept / Representation | Identidad conceptual revisable y presentación contextual con notación, idioma, propósito y supuestos. |
| Claim | Afirmación contrastable con condiciones y fragmentos de respaldo o discrepancia. |
| Relation | Extremos, dirección, tipo, alcance, autor, justificación, estado y versión. |
| Source / Anchor | Fuente identificada y referencia precisa a página, intervalo, fragmento o revisión. |
| Question / Hypothesis | Pregunta persistente y respuestas candidatas con objeciones y estado. |
| Revision / ChangeSet | Base, autores, operaciones, estado resultante, razón y procedencia. |
| Proposal / Review | Cambio pendiente y decisión por fragmento, con revisor y motivo opcional. |
| Activity / Attempt | Tarea, condiciones, respuesta, secuencia relevante y vínculos a versiones. |
| Assistance | Apoyo ofrecido, mostrado, declarado o utilizado cuando se conoce. Separar disponibilidad de uso efectivo. |
| Capability | Acción demostrable bajo condiciones, por ejemplo justificar una decisión de arquitectura. |
| Evidence | Observación ligada al intento, artefacto y condiciones exactas. |
| Assessment | Interpretación con criterio, evaluador, incertidumbre, límites y posibilidad de revisión. |
| LearningState | Síntesis derivada por capacidad, objetivo, fecha y condiciones. Reconstruible desde evaluaciones. |
| Job | Trabajo pendiente o ejecutado con versión de entrada, estado, coste, salida y manejo de fallo. |
| CreditEntry | Movimiento económico trazable. Un cambio pedagógico no debe reescribir el saldo silenciosamente. |

**Identidad.** Usar identificadores estables independientes de nombres, rutas, proveedor y posición. Distinguir objeto, revisión y aparición en una vista. Reutilizar una referencia conserva identidad. Duplicar produce otra identidad con procedencia. Dividir y fusionar requieren relaciones explícitas entre antecesores y sucesores. Conservar la posibilidad de separar objetos que se identificaron erróneamente como equivalentes.

**Ejemplo de consistencia.** La sección S8 aparece como tercer capítulo de un curso y como fundamento de un proyecto. La evidencia E9 refiere a la revisión B4 del bloque B. Mover S8 al capítulo quinto cambia una ubicación. Editar B crea B5. La vista del proyecto puede seguir la última versión o fijar B4. E9 sigue refiriendo a B4. Borrar una de las vistas no autoriza el borrado de E9.

#### 11.2. Relaciones de pertenencia y cardinalidad

| Relación | Regla de dominio propuesta | Caso que debe admitir |
|---|---|---|
| Espacio personal y objeto | Cada objeto privado tiene una autoridad identificable. Compartir crea autorizaciones y no cambia por sí solo la autoría. | Un cuaderno personal con un fragmento compartido. |
| Objeto y revisión | Un objeto puede acumular versiones. Una referencia histórica fija señala una revisión concreta. | Una afirmación hoy retirada conserva el sentido de una crítica de ayer. |
| Estructura y ubicación | Una estructura admite múltiples ubicaciones. Cada ubicación apunta a un objeto y conoce su posición dentro de esa estructura. | El mismo bloque aparece en dos organizaciones sin duplicar el contenido. |
| Afirmación y fuente | Relación de muchos a muchos con localizador y tipo de respaldo. | Una sección usa cuatro fuentes. Una cita sostiene solo una de sus afirmaciones. |
| Concepto y representación | Una representación puede relacionar varios conceptos. Una identidad conceptual puede tener expresiones diferentes. | Un gráfico describe módulo y fase. Una ecuación traduce una expresión previa. |
| Capacidad y tarea | Una tarea puede observar varias capacidades, cada una con su criterio y sus límites. | Una única defensa aporta datos de interpretación y argumentación. |
| Intento y asistencia | Un intento tiene cero o más intervenciones ordenadas y una condición inicial registrada. | Se pide una pista después de haber escrito un planteamiento propio. |
| Evidencia y valoración | Una evidencia puede ser revisada varias veces. Toda valoración identifica sus evidencias. | Evaluadores discrepantes sin duplicación del intento. |
| Preguntas y respuestas | Una pregunta admite respuestas rivales o parciales. Una respuesta puede originar preguntas nuevas. | Una duda reaparece en otro proyecto. |
| Vista y autorización | El permiso se verifica sobre el objeto y el resultado derivado, no solo sobre la pantalla. | El recuento de conexiones no revela la existencia de un curso privado. |

#### 11.3. Decisiones de identidad que no conviene delegar a una similitud

Una «transformada de Fourier» citada en tres cursos no requiere que el alumno mantenga una ficha global perfecta. Puede empezar con tres representaciones. El sistema propone un vínculo cuando encuentra evidencia contextual. El estudiante acepta una identidad compartida para dos representaciones y conserva la tercera como analogía hasta revisar su convención. Si descubre una identificación falsa, debe poder separarlas sin trasladar automáticamente las evidencias ya registradas.

**Operaciones con consecuencias distintas.**

- Referenciar permite mostrar otro emplazamiento del mismo objeto. La edición de su contenido puede afectar a todas las apariciones que sigan la versión vigente. Advertirlo antes de una modificación amplia.
- Copiar crea una identidad nueva con procedencia opcional. Una edición posterior no cambia el original.
- Fijar conserva la revisión elegida aunque exista una más reciente. Es útil en un informe entregado o en una respuesta evaluada.
- Derivar genera un elemento con relación a la fuente. Una plantilla derivada de un índice no conserva el contenido privado del trabajo.
- Dividir mantiene localizables los predecesores y permite reasignar referencias con alcance preciso.
- Fusionar conserva las variantes de origen. Una equivalencia propuesta debe poder revocarse sin atribuir una valoración conjunta a cada predecesor.

**Invariante de contexto.** Un enlace a la última versión y una evidencia sobre una versión pasada deben poder coexistir. Si cambia el signo de una ecuación, la explicación de hace un año debe abrir la ecuación que realmente se mostró entonces. Solo una solicitud explícita puede presentar la comparación contra la ecuación corregida.

<a id="umf-12"></a>

### 12. Perspectivas de conocimiento, composición y descubrimiento

**Decisión D02 — Perspectivas independientes para el usuario, identidad compartida cuando esté justificada.** Crear un curso genera su aparición en la clasificación Cursos. Un proyecto genera otra en Proyectos. El usuario no dibuja el nodo ni necesita crear una carrera que lo contenga. Una vista completamente desconectada es correcta cuando todavía no hay relaciones pertinentes.

Sea K(t) el conjunto de objetos, relaciones y atributos disponibles en un momento. La clasificación c en su versión v produce una vista G mediante una proyección.

$$
G_{c,t}^{(v)}=\Pi_c^{(v)}(K(t))
$$

La proyección filtra, agrupa, selecciona nivel de detalle y agrega conexiones. Puede necesitar reglas de pertenencia, selección explícita y una disposición visual guardada. Persistir la definición semántica aparte de posiciones, zoom y colores. Un cambio cosmético no implica una reorganización intelectual.

| Consulta | Qué permite distinguir |
|---|---|
| Mis datos de octubre con mi vista de octubre | Reconstrucción de lo que podía ver entonces. |
| Mis datos de octubre con la clasificación de hoy | Qué revela una organización posterior sobre el material anterior. |
| Mis datos de hoy con la clasificación de octubre | Qué cambió en el contenido manteniendo el criterio. |
| Mis datos actuales con dos criterios distintos | Qué relaciones revela u oculta cada organización. |

Si una clasificación posterior necesita campos que antes no existían, mostrar «sin clasificar» o una inferencia retrospectiva marcada. Nunca presentar esa inferencia como conocimiento registrado entonces. Si la disposición depende de un algoritmo no reproducible, guardar el resultado que se quiera preservar.

**Vistas previstas.** Cursos, disciplinas, proyectos, conceptos, capacidades, preguntas, fuentes, problemas, objetivos profesionales, investigaciones, períodos y condiciones de demostración. Admitir grafos específicos, mixtos y definidos por el usuario. El mismo material puede participar en un árbol jerárquico y un grafo transversal. Prohibir ciclos de contención dentro de un árbol. Las relaciones conceptuales pueden formar ciclos legítimos. Revisar los ciclos que se declaren prerrequisitos estrictos.

#### 12.1. Contrato de una clasificación

Toda clasificación guardada debe poder expresar población elegible, criterio de pertenencia, forma de agrupación, granularidad, relaciones incluidas, reglas de agregación, filtros personales y selección manual. Separar la definición compartible de los colores, posiciones y preferencias privadas. Las excepciones manuales deben sobrevivir a la reconstrucción de un índice de búsqueda.

| Perspectiva | Nodo visible | Interpretación de una conexión | Pregunta de control |
|---|---|---|---|
| Cursos | Espacio académico. | Fundamentos compartidos o dependencia para una actividad. | ¿Qué apartados concretos justifican el vínculo? |
| Proyectos | Trabajo con un resultado previsto. | Herramienta, dato o capacidad reutilizable. | ¿Se puede transferir o solo se parece? |
| Disciplinas | Ámbito definido por el usuario o por un catálogo identificado. | Intersección conceptual o metodológica. | ¿Qué se pierde al agrupar? |
| Conceptos | Identidad o representación declarada. | Derivación, equivalencia, contraste o aplicación. | ¿Bajo qué supuestos? |
| Capacidades | Acción observable con condiciones. | Dependencia o complementariedad. | ¿Está demostrada o se propone comprobarla? |
| Fuentes | Recurso o edición. | Cita, fundamento compartido o discrepancia. | ¿Hay dependencia entre las fuentes? |
| Preguntas | Inquietud, problema abierto o hipótesis. | Refinamiento, bifurcación, objeción o posible respuesta. | ¿La respuesta cierra realmente la cuestión? |
| Objetivos | Resultado buscado y horizonte. | Ruta, alternativa, oportunidad o requisito. | ¿Qué preferencia cambia la recomendación? |
| Tiempo | Revisión, hito o actuación. | Antecesión, influencia declarada o contraste. | ¿Qué permite afirmar algo más que sucesión temporal? |
| Mixta | Selección de objetos de clases diferentes. | Camino con significado específico por tramo. | ¿Qué interpretación conjunta se justifica? |

Un camino Curso → Concepto → Proyecto permite descubrir una oportunidad. La afirmación «la persona ya es competente para desarrollar el proyecto» exige además evidencia de capacidades, recursos y condiciones de ejecución. La existencia del camino no la establece.

#### 12.2. Hipergrafos, grafos y representaciones relacionales

Algunas relaciones exigen más de dos participantes. La proposición «el conocimiento de X facilita resolver Y cuando se dispone de Z y se acepta S» pierde información si se reduce a un enlace binario. Para la primera implementación bastaría una relación identificable con contexto y referencias a condiciones. Reservar estructuras matemáticas más complejas para consultas que demuestren necesitarlas.

El modelo lógico puede expresarse inicialmente mediante tablas de objetos, ubicaciones, relaciones y extremos. La interfaz gráfica es una representación de consulta. Evaluar una base especializada solo cuando existan recorridos frecuentes, conjuntos representativos y una comparación que incluya memoria, latencia, recuperación y complejidad de instalación.

#### 12.3. Descubrimiento y revisión de enlaces

1. Detectar candidatos por referencias explícitas, nombres y símbolos, contexto, fuentes compartidas o similitud semántica. Ninguna señal aislada prueba identidad.
2. Proponer un tipo. Distinguir requiere, facilita, deriva de, generaliza, aplica en, comparte mecanismo, aproxima, contradice bajo ciertos supuestos, es equivalente bajo condiciones y habilita.
3. Mostrar extremos concretos, fragmentos, supuestos, motivo, límites y utilidad. Una fuente compartida puede justificar explorar una relación sin justificar que exista.
4. Registrar por separado la procedencia de la sugerencia, la calidad de su fundamento y la decisión personal de incorporar, aplazar, ocultar o rechazar. Una relación aceptada puede ser discutible.
5. Agregar en el nivel visible. Si quince relaciones internas sustentan un enlace entre dos cursos, permitir inspeccionarlas, deduplicarlas y distinguir la heterogeneidad. No tratar quince coincidencias léxicas como quince pruebas independientes.
6. Si cambia una premisa, marcar para revisión solo las relaciones potencialmente afectadas. Conservar las versiones previas y el razonamiento de cada sugerencia.

**Prueba adversa.** «Control» en teoría de control, control de acceso y control de versiones. No fusionar los tres objetos por su etiqueta. En sentido inverso, explorar si dos expresiones de Fourier con distinta notación representan formulaciones compatibles.

**Legibilidad.** Resumen global, expansión local a uno o dos saltos, filtros por propósito y tipo de relación, agrupación por nivel, búsqueda directa y alternativa en lista. Un mapa con 50 cursos y 300 conceptos por curso contiene 15 000 conceptos antes de contar evidencias. Ese volumen es un escenario de prueba, no una exigencia de renderizar todo. Evaluar si alguien encuentra y justifica una conexión, no cuántas aristas se dibujan.

**Hipótesis de ordenación.** Combinar pertinencia para el objetivo, evidencia, dependencia, novedad y similitud, descontando redundancia. Validar pesos con decisiones de estudiantes y especialistas. Permitir consultar resultados omitidos. Una puntuación de relevancia ordena la pantalla, nunca acredita verdad ni aprendizaje.

No mezclar tres dimensiones independientes. Una hipótesis de relación puede estar fuertemente sustentada y oculta por el usuario. Otra puede haber sido aceptada como intuición provisional con evidencia limitada. Una tercera puede ser visible porque está en discusión. Una columna única de «estado» que avance automáticamente de detectada a conocida confundiría procedencia, fundamento y elección.

Una función candidata para ordenar conexiones de dos objetos i, j dada una intención q es

$$
R_{ij}(q)=w_s S+w_d D+w_e E+w_u U(q)+w_n N-w_b B.
$$

S representa semejanza, D relevancia de la dependencia, E calidad del fundamento, U utilidad para la intención, N novedad y B redundancia. Esta formulación recupera una idea exploratoria. Antes de usarla, controlar escalas, evitar contabilizar dos veces señales correlacionadas y comparar contra ordenación simple por coincidencias explícitas. Un peso elevado de novedad podría favorecer asociaciones llamativas pero irrelevantes. Filtrar primero por permisos y validez del contexto. Un número no debe decidir si una relación es verdadera.

#### 12.4. Ejemplo de presentación a varias escalas

```mermaid
flowchart TD
    A["Perspectiva de cursos"] --> B["Ingeniería inalámbrica"]
    A --> C["Redes programables"]
    B --> D["Coordinación entre controladores"]
    C --> E["Políticas y control de red"]
    D --> F["Analogía bajo revisión"]
    E --> F
    F --> G["Posible aplicación en un proyecto"]
    F --> H["Límite de la comparación"]
    H --> I["Restricciones temporales diferentes"]
```

La pantalla de cursos puede mostrar un solo enlace. Al seleccionarlo se identifican las dos secciones, el argumento funcional y el límite de la analogía. Si el estudiante elige conservar únicamente la pregunta, se crea una relación con esa pregunta. En ningún momento resulta necesario reordenar todo el mapa personal.

#### 12.5. Evolución de la granularidad sin perder legibilidad

| Escala | Información que se presenta | Acción de profundización |
|---|---|---|
| Espacio personal | Clasificaciones disponibles y regiones elegidas. | Seleccionar un criterio o recuperar una vista guardada. |
| Colección | Cursos, proyectos o disciplinas como unidades. | Abrir un nodo o comparar dos conexiones agregadas. |
| Organización interna | Unidades y capítulos. | Desplegar el árbol o cambiar a documento continuo. |
| Contenido | Secciones, preguntas y conceptos. | Abrir una relación específica y sus representaciones. |
| Argumento | Afirmación, expresión, supuesto, derivación o contraejemplo. | Comparar formulaciones y referencias. |
| Fundamento e historia | Fragmento de origen, motivo de revisión y actuaciones. | Reconstruir condiciones o iniciar una nueva comprobación. |

No obligar a atravesar las seis escalas. Una búsqueda directa puede abrir una afirmación y ofrecer después las organizaciones en las que participa. Si la persona expande dos vecindarios del grafo, mantiene la posibilidad de regresar al mismo foco y nivel de detalle.

La pertinencia visual y la relevancia intelectual pueden diferir. Un concepto muy conectado domina un dibujo aun cuando el usuario esté buscando una excepción periférica. Permitir fijar la tarea y ocultar concentraciones de enlaces sin borrar relaciones. La vista en lista debe proporcionar acceso equivalente a razón, fuente, límites y acciones.

<a id="umf-13"></a>

### 13. Memoria de cambios y gestión de controversias

**Decisión D03 — Historial por significación y reconstrucción.** Mantener persistencia frecuente y puntos de revisión comprensibles. Git inspira mecanismos útiles. El usuario no necesita conocer ramas, confirmaciones o fusiones para tomar una decisión editorial.

| Escala | Propósito | Política inicial |
|---|---|---|
| Deshacer y rehacer | Corregir la edición inmediata. | Local, rápido y separado del historial pedagógico. |
| Autoguardado | Recuperar trabajo tras un cierre. | Agrupar operaciones y mostrar cuándo son durables. |
| Revisión | Comparar estados significativos. | Conservar base, resultado, autoría y objetos afectados. |
| Hito | Explicar una decisión intelectual. | Etiqueta y comentario opcional del estudiante. |
| Rama | Explorar una interpretación o estructura alternativa. | Conservar ancestro común, alcance y decisión de integración. |
| Evidencia | Registrar una demostración en condiciones concretas. | Fijar revisiones relevantes y evitar redirecciones silenciosas. |

No exigir un mensaje por cada guardado ni registrar pulsaciones por defecto. Ofrecer sugerencias de hitos tras una reorganización, un cambio de supuesto, una pregunta resuelta o una corrección importante. Permitir suprimir sugerencias.

#### 13.1. Comparaciones y autoría de las decisiones

- **Textuales.** Adición, eliminación, sustitución y movimiento. Verde y rojo acompañados por símbolos, texto y navegación accesible.
- **Estructurales.** Cambio de orden, división, fusión, nueva dependencia, cambio de clasificación o profundidad.
- **Conceptuales.** Supuesto añadido, interpretación reemplazada, generalización, restricción, cambio de notación o conclusión. Toda clasificación semántica automática se presenta como propuesta.
- **Evidenciales.** Antes resolvió un caso conocido con ayuda. Hoy explicó una variante sin pistas observadas. Comparar dificultades y condiciones antes de sugerir evolución.
- **Procedencia.** Diferenciar «redactó», «propuso», «transcribió», «editó», «aceptó», «verificó» y «explicó». Aceptar un párrafo generado no convierte al estudiante en su autor intelectual original.

Una comparación completa responde cinco preguntas. ¿Qué se modificó? ¿Cómo cambió la organización? ¿Qué afirmación depende de ese fragmento? ¿Qué motivó la decisión? ¿Qué observación posterior permite sostener una mejora? Las dos últimas pueden quedar legítimamente sin respuesta. No inventar una explicación retrospectiva para completar una ficha.

| Operación | Cambio documental | Consecuencia formativa admisible |
|---|---|---|
| El estudiante renombra «Control» como «Coordinación entre escalas». | Cambia el título. | Ninguna inferencia sin inspeccionar el motivo. |
| La IA reescribe la definición y el alumno la acepta. | Mejora potencial del texto y nueva atribución. | Exposición o revisión contextual, según lo observado. |
| El alumno rechaza la propuesta con un contraejemplo. | Puede no cambiar ningún carácter. | Evidencia posible de evaluación crítica. |
| Se elimina una derivación para adaptar una clase a principiantes. | El documento pierde detalle. | Puede mejorar la adaptación al público. No indica pérdida de conocimiento. |
| Se responde otra vez con menos apoyo y una tarea comparable. | El cuaderno puede permanecer idéntico. | Evidencia de desempeño bajo otras condiciones. |
| Se recupera una interpretación descartada. | Nueva revisión basada en material anterior. | Puede indicar exploración o discrepancia. Evitar etiquetar regresión automáticamente. |

#### 13.2. Edición concurrente y propagación

`Solicitud sobre R12 → propuesta pendiente → revisión por fragmento → validación → nueva revisión o descarte`.

Si la persona modifica el documento a R13 antes de recibir la propuesta, identificar los bloques tocados, comprobar cambios de contexto y presentar una comparación con la base. Integrar partes independientes solo bajo la política de revisión elegida. Si hay conflicto, ofrecer conservar ambas, resolver manualmente o solicitar una propuesta nueva. No sobrescribir R13. Si la respuesta se reintenta, impedir una segunda aplicación accidental.

**Restauración.** Recuperar contenido anterior crea una revisión nueva vinculada al origen. Mantener acontecimientos posteriores y evidencias históricas salvo eliminación deliberada. Una función de borrado por privacidad debe explicar el alcance en copias, índices y respaldos. La promesa de historial no autoriza conservación ilimitada.

**Propagación.** Corregir una premisa activa una lista razonada de consecuencias posibles. Una cita que solo menciona la premisa, una derivación que depende de ella y un contraejemplo que la cuestiona merecen tratamientos diferentes. Ofrecer «sigue siendo válido», «necesita revisión», «no aplica» o «pendiente». Evitar invalidación en cascada sin contraste.

Ejemplo de cálculo de impacto. La afirmación A interviene en una demostración D, una simulación S y una comparación histórica H. D depende de A como premisa, S utiliza una aproximación más restrictiva y H documenta que A se enseñaba en cierto curso. Si A se corrige, D merece revisión prioritaria, S requiere comprobar el régimen de aproximación y H puede conservarse con una nota histórica. Seguir enlaces indiscriminadamente produciría falsos positivos y alertas agotadoras.

La revisión de consecuencias debe poder interrumpirse, agrupar objetos equivalentes, mostrar un camino de justificación y registrar por qué se descartó una alerta. Evitar volver a abrir todos los objetos tras una corrección de estilo. Una clasificación semántica dudosa debe ser impugnable.

#### 13.3. Rama de interpretación, comparación y reconciliación

Se consideran dos modelos explicativos rivales de un fenómeno. Un estudiante desarrolla predicciones en dos ramas a partir de la misma pregunta. El sistema permite conservar ambas sin declarar una ganadora. Al recibir nuevos datos, el usuario puede integrar la predicción de una rama con la metodología de otra dejando explícita la incompatibilidad restante.

Una fusión de archivo puede acabar sin conflictos de texto y conservar afirmaciones lógicamente incompatibles. Por ello, distinguir reconciliación editorial, revisión conceptual y decisión de adopción. Eliminar una rama del panel no debe eliminar una referencia que forma parte de una evidencia. Al solicitar borrado definitivo se tiene que mostrar qué referencias dejarán de estar disponibles.

#### 13.4. Dos tiempos y una interpretación retrospectiva

Un estudiante importa en diciembre un trabajo fechado en abril. La actuación original puede corresponder a abril, el registro en UMF a diciembre y la valoración a enero. Registrar el tiempo declarado del acontecimiento, la fecha de incorporación, la procedencia y la fecha de cada evaluación. El estado «lo que UMF sabía en junio» excluye ese material. «Mi trabajo atribuido a abril, visto hoy» puede incluirlo con la debida advertencia. La diferencia protege contra reconstrucciones históricas engañosas.

<a id="umf-14"></a>

### 14. Cuaderno científico, composición y archivo independiente

El cuaderno debe servir para trabajar, incluso cuando el estudiante desactiva la IA. Admitir texto libre y elementos enriquecidos sin obligar a tipificar cada oración. Cada apartado delimita una pregunta de trabajo. Una misma idea puede ser pertinente en otros apartados sin que sea necesario duplicar su contenido.

| Familia | Elementos que debe poder conservar |
|---|---|
| Exposición | Definición, afirmación, interpretación, supuesto, ejemplo y contraejemplo. |
| Formalismo | Fórmula, notación, unidad, teorema, derivación, demostración y condiciones de validez. |
| Práctica | Problema, intento, solución, pista, prueba, error y revisión. |
| Experimentación | Código, parámetros, entorno, datos, gráfico, resultado y límites. |
| Investigación | Pregunta, hipótesis, fuente, fragmento, objeción, evidencia y conclusión provisional. |
| Medios | Documento original, trazo, imagen, audio, video, transcripción y marcas temporales. |
| Colaboración | Comentario, sugerencia, decisión de revisión, autor y permisos. |

#### 14.1. Alternativas de representación

| Alternativa | Ventaja principal | Riesgo dominante | Ensayo que permitiría descartarla |
|---|---|---|---|
| Archivos Markdown o Typst como única autoridad | Acceso fuera del producto, herramientas existentes y edición manual. | La identidad de fragmentos y evidencias se vuelve frágil ante reescrituras externas. | Reordenar y dividir capítulos en otro editor y recuperar referencias inequívocas. |
| Base cerrada como única autoridad | Integridad de enlaces, operaciones y consultas. | Dependencia de una aplicación para leer años de trabajo. | Abrir un archivo personal sin UMF ni servicios remotos. |
| Modelo estructurado con originales, exportaciones y correspondencia explícita | Identidad estable e intercambio según la tarea. | Dos autoridades en conflicto si se permite editar todo en cualquier lugar sin conciliación. | Modificar ambas copias, importar con conflictos y verificar que no se pierden cambios. |

Se recomienda la tercera alternativa, con **una autoridad de edición por artefacto y por revisión**. Para una fuente Typst administrada externamente, el archivo fuente es la autoridad del cuerpo y UMF conserva referencias y anotaciones. Para un cuaderno nativo, manda la revisión estructurada y las exportaciones son derivados. Para importar una modificación externa usar comparación explícita. Este reparto evita una ambigüedad que la palabra «híbrido» por sí sola no resuelve.

- Mantener un modelo estructurado versionado para identidades, relaciones, ubicaciones y revisiones. Conservar los originales que el usuario decida incorporar y tenga derecho a guardar.
- Markdown para escritura ligera e intercambio. LaTeX para notación e interoperabilidad matemática. Typst para composición científica y documentos de alta calidad. PDF para distribución, lectura y anotación.
- Admitir edición de fuente cuando corresponda. Una importación compleja puede contener macros o diagramas que el editor no entienda. Conservar el fragmento original, explicar qué puede editarse visualmente y evitar conversión destructiva.
- Separar tres operaciones. Exportar una publicación genera un producto legible. Exportar el archivo personal conserva historia y vínculos. Crear un respaldo prepara una restauración comprobable.
- La ida y vuelta entre formatos puede perder semántica. Por conversión registrar origen, versión del conversor, advertencias y pérdidas. Comprobar una muestra con fórmula, tabla, cita, imagen, macro y audio antes de anunciar compatibilidad.

#### 14.2. Matriz de conservación por salida

| Elemento | Publicación PDF | Fuente editable | Archivo personal restaurable |
|---|---|---|---|
| Texto, ecuaciones y figuras | Representación visual. | Conservar construcciones reconocidas y advertir pérdidas. | Conservar fuentes y revisiones autorizadas. |
| Diagrama interactivo | Imagen o versión estática elegida. | Datos y descripción cuando el formato lo permita. | Disposición y relaciones reconstruibles. |
| Grabación privada | Excluida por defecto. | Referencia solo si fue elegida. | Medio incluido según permisos y selección. |
| Historial, intentos y evaluaciones | Excluidos salvo elección deliberada. | Anexo separado si se solicita. | Evidencias y revisiones vinculadas con manifiesto. |
| Fuentes externas | Cita y localizador. | Bibliografía y fragmentos autorizados. | Copia permitida o indicación explícita de dependencia externa. |

Una previsualización profesional debe admitir fórmulas numeradas, referencias cruzadas, figuras, tablas, citas y bibliografía, con errores asociados a ubicaciones precisas. Si falla la compilación, conservar el último resultado correcto con indicación de antigüedad. Nunca confundir una representación antigua con la revisión en pantalla.

#### 14.3. F10 · Migración fuera del producto

Sin suscripción y sin acceso remoto, abrir el archivo local, localizar una fuente, comparar versiones, exportar un conjunto autocontenido, restaurarlo en otra instalación y leer contenidos esenciales en formatos abiertos. Identificar explícitamente referencias externas que no puedan incluirse. Esta trayectoria debe probarse antes de confiar trabajos irremplazables al sistema.

El archivo de intercambio debe permitir recorrer al menos una pregunta, su respuesta anterior, el cambio de criterio, la fuente y una evidencia posterior sin ejecutar el servicio comercial. Entregar un índice legible y datos estructurados, además de las exportaciones escogidas. Para cada tipo no interoperable declarar qué información solo puede leerse, cuál puede editarse y cuál se omitió. La prueba decisiva es abrir el conjunto en un equipo limpio y localizar una decisión sin acceder a la instalación original.

<a id="umf-iv"></a>

## IV. Evidencia, evaluación e intervención pedagógica

<a id="umf-15"></a>

### 15. Argumento de evaluación y límites de inferencia

**Decisión D04 — El objeto evaluado es una actuación bajo condiciones.** El sistema puede emitir juicios revisables sobre una capacidad delimitada. No puede observar de manera directa el estado mental ni reconstruir con certeza el origen de cada idea.

Formular una capacidad como acción + objeto + condiciones + criterio. «Entiende Fourier» es demasiado amplio. «Justifica por qué una traslación temporal preserva el módulo del espectro para una señal integrable, usando una convención declarada» admite revisión.

El estado visible debe contestar qué se observó, cuándo, mediante qué tarea, con qué apoyo, qué interpretación se hizo y qué falta contrastar. Separar dimensiones de intuición, definición, derivación, aplicación, interpretación gráfica, implementación, supuestos, transferencia, retención, explicación y autonomía. Evitar un porcentaje global sin una interpretación reproducible.

| Información | Interpretación permitida | Extrapolación indebida |
|---|---|---|
| Declaración del usuario | Conocimiento autopercibido. | Dominio verificado. |
| Material importado o leído | Posible exposición. | Comprensión. |
| Intento | Estrategia observable en una tarea. | Esfuerzo mental total. |
| Resolución con pistas | Desempeño condicionado al apoyo. | Incapacidad permanente o independencia plena. |
| Resolución sin ayudas observadas | Evidencia circunscrita a esas condiciones. | Garantía de ausencia de ayuda externa. |
| Variante nueva | Indicio de transferencia en el cambio probado. | Generalización universal. |
| Comprobación diferida | Evidencia de retención en ese momento. | Conocimiento permanente. |
| Registros contradictorios | Necesidad de examinar contexto y dificultad. | Promediar sin explicar el conflicto. |
| Evidencia antigua | Incertidumbre temporal. | Olvido demostrado. |

#### 15.1. Cadena de justificación

```mermaid
flowchart TD
    A["Capacidad y condiciones"] --> B["Tarea que permite observarla"]
    B --> C["Intento con apoyos registrados"]
    C --> D["Observación localizada"]
    D --> E["Interpretación y alcance"]
    D --> F["Explicación alternativa"]
    E --> G["Comprobación discriminante"]
    F --> G
    G --> H["Nueva evidencia o incertidumbre explícita"]
```

Un resultado aislado puede sustentar más de una explicación. Si se pregunta por un diagrama ya conocido, una descripción exacta es compatible con comprensión del mecanismo y con memoria visual. Una prueba discriminante cambia el diagrama o introduce una condición que invalide la secuencia memorizada. Si la tarea no permite observar el razonamiento, ninguna sofisticación del evaluador recupera lo que no se registró.

#### 15.2. Perfil multidimensional de ejemplo

Caso ficticio de transformada de Fourier, diseñado para probar la interfaz. Las filas no describen a una persona real.

| Capacidad | Observación | Límite de la conclusión | Próxima prueba útil |
|---|---|---|---|
| Intuición física | Predice conservación del módulo ante retardo. | No abordó señales recortadas. | Cambiar la ventana de observación. |
| Definición | Reconstruyó la integral en Hz. | No se examinó otra convención. | Reescribir en frecuencia angular. |
| Derivación | Necesitó una indicación sobre sustitución. | Falta observar selección autónoma de método. | Proponer otra propiedad con cambio de variable. |
| Resolución | Completó varios problemas de patrón conocido. | No demuestra elección en un enunciado abierto. | Retirar el nombre de la propiedad. |
| Interpretación gráfica | Confundió fase no definida con fase cero. | El error se observó en una representación concreta. | Comparar dos representaciones del mismo punto. |
| Implementación | Simulación reproducible con recursos consultados. | Se desconoce si distingue discretización y modelo. | Identificar un artefacto de ventana. |
| Supuestos | Señaló integrabilidad, sin discutir otros marcos. | El criterio se acota al planteamiento elegido. | Preguntar cuándo conviene otra formulación. |
| Retención | Última actuación comparable hace varios meses. | Estado presente incierto. | Comprobación breve si el objetivo actual lo requiere. |
| Autonomía | Distinta según tarea y medio. | No permite etiquetar a la persona globalmente. | Comparar una actuación análoga con apoyos acordados. |

La pantalla de síntesis debería mostrar primero una decisión útil y su fundamento. Por ejemplo, «antes de repetir la integral, comprueba cómo interpretas los puntos en los que el módulo se anula». La persona puede abrir el detalle, solicitar otro desafío o discrepar. No presentar todos los indicadores como tareas pendientes simultáneas.

#### 15.3. Instrumentos y errores de interpretación

| Instrumento | Qué expone | Qué puede engañar al evaluador |
|---|---|---|
| Explicación libre | Organización espontánea y vocabulario disponible. | Elocuencia o reproducción literal. |
| Reconstrucción | Secuencia de razonamiento desde premisas identificadas. | Familiaridad con un ejemplo idéntico. |
| Contraejemplo | Condiciones de validez y razonamiento crítico. | Caso que viola una premisa en lugar de la conclusión. |
| Diagnóstico de errores ajenos | Localización y justificación de una discrepancia. | Adivinación basada en una pista editorial. |
| Cambio de representación | Traducción entre ecuación, gráfico, código y lenguaje. | Interfaz o notación desconocida que interfiere. |
| Predicción previa | Modelo operativo antes de observar resultado. | Revisión de la predicción después de ver los datos. |
| Diseño | Elección de compromisos y restricciones. | Plantilla ajena que oculta el razonamiento. |
| Defensa oral | Respuesta a objeciones y adaptación de una explicación. | Nerviosismo, barreras lingüísticas o transcripción errónea. |
| Problema incompleto | Capacidad de detectar información insuficiente. | Un evaluador que exige inventar datos para cerrar el caso. |
| Enseñanza | Capacidad de seleccionar ejemplos y reconstruir para otro. | Una analogía atractiva que deja de preservar el mecanismo. |
| Transferencia diferida | Uso en una situación modificada tras un intervalo. | Exposición intermedia no registrada o diferencia de dificultad. |

#### 15.4. Calibración y errores persistentes

Distinguir desconocimiento, error de interpretación, convención distinta, desliz algebraico, dificultad de representación, estrategia inadecuada, condición omitida, falta de transferencia, enunciado incompleto y error del propio evaluador. Proponer la observación más pequeña capaz de diferenciar causas. Permitir impugnación, contraejemplo, fuente alternativa y revisión humana.

La confianza previa es voluntaria. Confianza alta con fallo sugiere revisar calibración. Confianza baja con éxito sugiere explorar subestimación. Comparar varias observaciones antes de afirmar un patrón. Evitar juicios psicológicos.

La biblioteca privada de errores conserva qué parecía razonable, qué falló, cómo se detectó, qué lo corrigió y si reapareció. Una nueva dificultad puede proceder de mayor complejidad, distinta ayuda o un cambio de rúbrica. Antes de declarar regresión comparar tareas equivalentes.

Antes de un intento puede pedirse confianza voluntaria. Una respuesta incorrecta con alta seguridad merece comprobar supuestos. Un acierto con baja seguridad exige distinguir subestimación, azar y dificultad percibida. Acierto con alta seguridad aporta evidencia circunscrita. Fallo con baja seguridad puede representar una laguna ya reconocida. El sistema debe poder trabajar sin esta declaración y evitar etiquetas psicológicas.

Si en tres cursos aparece una omisión de condiciones de validez, presentar los tres fragmentos al estudiante. Identificar un patrón solo después de descartar que los tres deriven del mismo ejemplo compartido o del mismo verificador defectuoso. Ofrecer una prueba nueva y permitir rechazar la agrupación.

<a id="umf-16"></a>

### 16. Política de asistencia y diseño de intervenciones

0. Intento sin intervención.
1. Confirmación de dirección sin revelar el siguiente paso.
2. Pregunta orientadora.
3. Localización aproximada del problema.
4. Pista conceptual.
5. Caso análogo.
6. Procedimiento parcial.
7. Solución completa solicitada explícitamente.

Registrar la secuencia cuando sea relevante. Ver una solución antes de un reintento inmediato afecta a la interpretación de ese resultado. Conservar la oportunidad de resolver una variante más tarde. La escala no presupone que toda pista de nivel 4 revele menos información que cualquier ejemplo de nivel 5. Importa el contenido efectivamente mostrado.

**Roles elegibles.** Profesor, tutor socrático, crítico, compañero, alumno simulado, revisor, examinador, investigador y oponente. Cada rol requiere un objetivo y un límite de intervención. En modo alumno la IA pide aclaraciones y ensaya interpretaciones. En modo evaluador evita revelar la respuesta durante el intento. En modo exploración se puede solicitar una explicación completa sin atravesar obstáculos artificiales.

#### 16.1. Roles y límites de conducta

| Rol solicitado | Intervención preferente | Condición de interrupción |
|---|---|---|
| Profesor | Presentar fundamentos, ejemplo y alcance. | La explicación comienza a resolver una tarea que debía reservarse. |
| Tutor socrático | Localizar el último paso defendible y preguntar por el siguiente. | El estudiante carece del vocabulario mínimo o pide otra modalidad. |
| Examinador | Aclarar condiciones y conservar el intento antes de devolver información. | Se revela la respuesta o cambia el régimen de ayuda. |
| Crítico | Buscar un supuesto omitido o contraejemplo sustantivo. | No existe objeción fundada. Abstenerse de fabricar contradicciones. |
| Investigador | Formular hipótesis rivales y observaciones discriminantes. | Se confunde una conjetura con evidencia publicada. |
| Compañero | Comparar estrategias y ensayar decisiones. | Se pierde la identificación de contribuciones. |
| Alumno simulado | Pedir aclaraciones desde una audiencia elegida. | La interacción se convierte en una sucesión artificial de malentendidos. |
| Revisor | Mostrar el cambio, su motivación y el texto de respaldo. | La revisión base ya no coincide. |
| Oponente | Defender una alternativa razonable y reconocer sus límites. | El desacuerdo ya no responde a una alternativa intelectual válida. |
| Evaluador oral | Adaptar una repregunta al contenido de la explicación. | La calidad del audio impide interpretar la respuesta. |

#### 16.2. La oportunidad de intervenir

Ante un estudiante que lleva tiempo sin escribir, el sistema ignora si está pensando, leyendo, dibujando fuera de pantalla o atendiendo otra responsabilidad. La ausencia de pulsaciones no demuestra bloqueo. Permitir solicitar una pregunta orientadora, acordar un recordatorio o continuar en silencio. La frecuencia de intervención es una preferencia contextual.

Cuando la persona pide «dame la solución», el modo exploratorio puede mostrarla. En una tarea cuya intención era comprobar autonomía, ofrecer cerrar el intento con su estado actual y continuar como estudio asistido. Si la persona decide proceder, conservar el cambio de condiciones sin castigo. El valor diagnóstico del intento previo puede ser alto aunque quede incompleto.

**Criterio de retirada.** Si el alumno identifica su error y propone una estrategia viable, es razonable dejar de intervenir. No convertir toda interacción en una explicación exhaustiva que reemplace un razonamiento en curso.

<a id="umf-17"></a>

### 17. Escritura, enseñanza y observación multimodal

#### 17.1. F07 · Continuidad entre papel, pizarra y cuaderno

Imprimir una página vinculada a una actividad, resolver a mano, fotografiar, confirmar la transcripción y explicar un paso usando voz y pizarra. Una transcripción confunde un signo menos. La persona lo corrige antes de la evaluación. UMF conserva el original y la corrección del reconocimiento sin atribuir al estudiante un error matemático inexistente. Si decide no enviar el audio fuera del dispositivo, permitir conservarlo o aportar directamente texto.

Imprimir opcionalmente un identificador opaco de actividad y página. Evitar que revele identidad o diagnóstico. Aceptar una hoja sin identificador. Detectar regiones, preservar tachaduras, separar fórmula, dibujo y texto, presentar incertidumbre por fragmento y permitir corregir antes de promover a contenido del cuaderno. Una fotografía final no revela con certeza el orden de los pasos. Una secuencia de trazos puede conservarse con permiso, sin inferir esfuerzo de velocidad o pausas.

| Fase | Elemento conservado | Control previo al uso pedagógico |
|---|---|---|
| Captura | Imagen o trazo original, orientación y página. | Confirmar que la imagen corresponde a la actividad. |
| Segmentación | Zonas de texto, figura, ecuación y comentario. | Permitir mover límites y dejar una figura sin transcribir. |
| Reconocimiento | Lectura candidata, coordenadas y alternativas relevantes. | Resaltar exponentes, signos, subíndices y símbolos ambiguos. |
| Conversión | Texto, expresión o diagrama editable con enlace al original. | Mostrar pérdida de estructura o región omitida. |
| Revisión humana | Corrección y responsable de la intervención. | Distinguir restaurar lo escrito de corregir un razonamiento. |
| Integración | Bloque vinculado, revisión de destino y procedencia. | No sustituir un intento congelado por la versión corregida. |

Ejemplo crítico. Si la fotografía muestra claramente un signo positivo, el reconocimiento devuelve negativo y la estudiante lo restaura, solo cambia la transcripción. Si el original contiene un signo equivocado y ella lo corrige tras reconsiderar la derivación, hay una nueva intervención intelectual. Si el signo resulta ilegible, conservar ambigüedad. Los tres casos producen potencialmente la misma expresión final y requieren historiales distintos.

#### 17.2. Enseñanza como situación de contraste

Como ejemplo de vinculación temporal, entre 02:14 y 02:43 la persona explica el segundo término de la ecuación del bloque B7 en la revisión R9. Un cambio posterior no debe redirigir silenciosamente ese comentario al bloque actual. Permitir saltar del fragmento a la fuente, modificar la transcripción y conservar la distinción entre lo dicho y la edición posterior.

Ofrecer audio sin cámara, pizarra sin grabar cara, texto y modalidades adaptadas. El video aporta valor si recoge razonamiento visible, experimentos o demostraciones. Definir antes de grabar qué se guarda, dónde se procesa, quién puede verlo y cómo borrarlo. Una explicación oral no requiere analizar el rostro para valorar el contenido.

Una intervención de enseñanza especifica destinatario, propósito y límite de formalidad. Para un niño importa que la simplificación conserve el mecanismo central. Para un compañero puede exigirse la transición a una expresión formal. Un especialista puede cuestionar supuestos y condiciones de validez. Explicar algo de forma sencilla es especialmente valioso cuando el estudiante identifica por sí mismo dónde deja de funcionar la simplificación.

**Protocolo recomendado.** Primero ofrecer un intervalo de exposición sin interrupciones. Después recuperar una afirmación precisa y pedir un ejemplo. A continuación introducir una objeción o cambio de condición. Por último permitir una rectificación con las fuentes disponibles. Separar la explicación espontánea de la respuesta preparada y conservar los motivos de revisión que el alumno desee documentar.

El estudiante elige audiencia, propósito y medio. Una explicación para un niño debe conservar el mecanismo esencial y advertir dónde se rompe una analogía. Una sustentación técnica exige supuestos y defensa ante objeciones. Una respuesta escrita admite más revisión. La espontaneidad oral revela capacidades distintas. Mantener precisión conceptual y ajustar las exigencias de formulación.

Pesos iniciales ilustrativos para explorar rúbricas. No usarlos para calificar personas sin validación. Un error crítico no se compensa automáticamente con buena oratoria.

| Dimensión | Texto técnico | Oral espontánea | Clase divulgativa |
|---|---:|---:|---:|
| Corrección conceptual | 30 | 30 | 30 |
| Fundamentación | 20 | 15 | 10 |
| Precisión técnica | 20 | 10 | 5 |
| Estructura | 15 | 15 | 15 |
| Claridad | 10 | 15 | 20 |
| Adaptación a la audiencia | 5 | 5 | 15 |
| Preguntas imprevistas | N/A | 10 | 5 |

Si no hubo preguntas, declarar el criterio no observado. No confundir un fallo de transcripción con un error del estudiante. Evitar evaluar acento, rostro, seguridad aparente, muletillas, contacto visual o velocidad. La autocorrección razonada en directo merece registrarse.

**Decisión crítica sobre la rúbrica.** Conservar los pesos anteriores como hipótesis histórica para ensayos controlados. La primera implementación debería mostrar descriptores por dimensión y ejemplos localizados, evitando sumar una nota global. Dos explicaciones con igual suma pueden discrepar en su mecanismo esencial. Antes de permitir compensaciones entre dimensiones se necesita definir qué errores impiden una conclusión y examinar si distintos revisores los identifican de forma consistente.

#### 17.3. Criterios observables de una explicación útil

- Enuncia el problema de forma que la audiencia pueda distinguirlo de un problema próximo.
- Introduce las entidades antes de depender de ellas o explica el motivo de una presentación anticipada.
- Relaciona una observación, una acción y su consecuencia cuando la materia requiere explicación causal.
- Identifica qué parte del ejemplo es específica y qué principio pretende ilustrar.
- Reconoce una condición en que la explicación sería insuficiente.
- Responde a una objeción imprevista sin exigir terminología innecesaria para la audiencia.
- Corrige una imprecisión de forma coherente y declara qué parte de su explicación anterior cambia.

Si la tarea pretende evaluar únicamente la comprensión de un mecanismo, una dificultad de pronunciación no debe degradar ese juicio. Si la capacidad evaluada fuera exponer oralmente, entonces la adecuación comunicativa sí pertenece al constructo y debe aparecer separada.

<a id="umf-18"></a>

### 18. Evaluadores, revisión humana y abstención

**Decisión D05 — Autoridad limitada de cada instrumento.** Un verificador puede comprobar una propiedad bien definida. Un modelo puede proponer un juicio y señalar el fragmento que lo motiva. El estudiante puede objetar y un revisor puede aportar otro juicio. El sistema conserva la identidad de cada intervención y las condiciones de su validez.

| Instrumento | Afirmación admisible | Condición de abstención |
|---|---|---|
| Comparación simbólica | Equivalencia bajo dominio y supuestos identificados. | Dominio incierto, resultado condicional o expresión no soportada. |
| Prueba numérica | Coincidencia dentro de una tolerancia y conjunto de casos indicados. | Ausencia de escala, valores mal condicionados o interpretación ambigua. |
| Simulador | Resultado para entorno, datos, parámetros y versión declarados. | Simulación incompleta o configuración no comparable. |
| Ejecución de programa | Casos concretos superados o fallidos. | Falta de aislamiento o invocación insegura, dependencias ausentes o tarea sin criterio. |
| Revisor generativo | Objeción o lectura argumentada de una respuesta. | Falta de contexto, fuentes inaccesibles o formulación ambigua. |
| Revisor humano | Juicio identificado, situado y discutible. | Conflicto de interés, evidencia incompleta o especialidad ajena. |

**Contraprueba matemática.** Una solución divide ambos lados de una ecuación por una expresión que puede ser cero. Un evaluador que solo compara con un valor de referencia podría aceptar el resultado aunque haya desaparecido una familia de soluciones. La tarea debe pedir el dominio, los pasos no reversibles y la comprobación de casos excluidos. Si un verificador no examina esos pasos, debe declarar el límite de su revisión.

#### 18.1. Estado de una valoración

Una valoración preliminar puede ser publicada al estudiante, impugnada, suspendida, ratificada o sustituida. Si se corrige un instrumento, la valoración anterior no desaparece por defecto. La síntesis vigente debe señalar qué juicio utiliza y qué cambió. La interfaz permite comparar instrumentos sin sugerir que el usuario perdió capacidad entre dos cálculos realizados sobre la misma respuesta.

Una apelación debe poder incorporar otra convención matemática, un contraejemplo, una fuente adicional, una objeción al enunciado o un fallo de reconocimiento. Si se confirma un defecto sistemático, buscar otras valoraciones potencialmente afectadas por la misma combinación de instrumento y versión. Ofrecer revisión trazable. Evitar sobrescribir la historia de cientos de estudiantes mediante una reevaluación automática.

<a id="umf-19"></a>

### 19. Economía de asistencia e incentivos

**Decisión D06 — Posponer el saldo convertible hasta validar el comportamiento inducido.** La propuesta de facilitar recursos a quien intenta resolver un problema merece conservarse. Su formulación matemática actual no puede distinguir de forma fiable esfuerzo interno, elaboración observable, conocimientos previos, accesibilidad y familiaridad con el tipo de tarea.

**Propósito.** Favorecer que el estudiante lo intente, piense, revise y pueda apropiarse de una ayuda. Mantener disponible la explicación directa. **Hipótesis.** Bonificar ciertas acciones podría aumentar la participación intelectual. También podría fomentar simulación de esfuerzo, desigualdad o evitación de ayuda necesaria.

Mantener tres registros con responsabilidades independientes.

1. Evidencia educativa, con contexto y límites de inferencia.
2. Reconocimiento de acciones productivas, aun cuando el resultado final sea erróneo.
3. Saldo económico de servicios, con reglas de emisión, consumo, devolución y conciliación.

El estudiante que resuelve bien a la primera no necesita fabricar errores. Quien se bloquea puede aportar una hipótesis, un contraejemplo o una identificación precisa de la información que falta. Desistir de una estrategia inviable puede ser racional. Dar más créditos por papel perjudicaría a quien utiliza teclado, voz o tecnología de asistencia. Recompensar la aportación demostrada con independencia del medio.

#### 19.1. Modelo de trabajo para simulación

Para una actividad i, puntuar entre 0 y 1 las dimensiones aplicables de intento inicial I, persistencia productiva P, revisión R, justificación J y transferencia T. Pesos candidatos (0.30, 0.20, 0.20, 0.15, 0.15). Aᵢ es el conjunto de dimensiones pertinentes definido por las reglas de la actividad.

$$
Q_i=\frac{\sum_{k\in A_i} w_k x_{ik}}{\sum_{k\in A_i}w_k},
\qquad
C_i=\min(B_{restante},B_i D_i N_i Q_i).
$$

Bᵢ es el presupuesto base, Dᵢ un ajuste acotado de dificultad relativa y Nᵢ un factor de novedad. Declarar topes y redondeo. Si no hay dimensiones observables, dejar pendiente o abstenerse. Diferenciar «no aplica» de «faltan datos» y de un cero observado. Evitar que omitir una dimensión difícil aumente la recompensa.

Ejemplo recalculado para Bᵢ = 100, Dᵢ = Nᵢ = 1 y tope suficiente. La corrección aritmética no valida los pesos.

| Caso | I | P | R | J | T | Créditos antes de redondear |
|---|---:|---:|---:|---:|---:|---:|
| Intento superficial | 0.3 | 0.1 | 0 | 0.2 | 0 | 14 |
| Bloqueo con planteamiento defendible | 0.9 | 0.8 | 0.5 | 0.7 | 0 | 63.5 |
| Investiga y corrige | 0.8 | 1 | 1 | 0.9 | 0.8 | 89.5 |
| Resuelve y justifica a la primera, con variante | 1 | N/A | N/A | 1 | 1 | 100 |

Solicitar la solución sin intento no produce por sí mismo un premio de intento. El estudiante puede generar evidencia posterior. No inferir fraude de un texto pulido. Ante duda, solicitar una explicación o variante, abstenerse y habilitar revisión.

**Corrección de interpretación.** La fila donde no hubo revisión porque el primer resultado fue correcto ilustra una dificultad de comparación. Si la tarea requiere revisar una solución ajena, la falta de revisión sí sería un dato de interés. Marcar dimensiones como no aplicables después de observar el resultado puede favorecer estrategias que evitan los componentes difíciles. La regla de elegibilidad debe ser anterior al intento y admitir trayectorias equivalentes.

#### 19.2. Pruebas adversas del modelo

| Conducta | Resultado que el modelo podría producir | Ajuste o alternativa |
|---|---|---|
| Escribir mucho sin cambiar de estrategia | Puntuar persistencia por volumen. | Buscar un cambio defendible de hipótesis o procedimiento. |
| Introducir un error fácil de corregir | Ganar puntos por dos acciones artificiales. | Comparar trayectorias completas y limitar emisión por actividad equivalente. |
| Resolver con rapidez | Recibir menos que quien prolongó el intento. | Permitir una justificación o variante sin exigir error previo. |
| Identificar que faltan datos | Parecer que se abandonó la tarea. | Admitir la demostración de indeterminación como resolución válida. |
| Solicitar ayuda temprana por accesibilidad | Quedar penalizado por una adaptación legítima. | Distinguir acceso al medio de revelación de contenido. |
| Repetir actividades conocidas | Convertir práctica de bajo coste en acumulación de saldo. | Separar mantenimiento útil de bonificación adicional. |
| Utilizar una herramienta externa no registrada | Recibir una falsa atribución de independencia. | Reconocer el límite observacional y ofrecer una comprobación mínima posterior. |
| Necesitar muchas pistas al comenzar | Obtener menos recursos justo cuando más apoyo hace falta. | Piso accesible de ayuda, independiente del reconocimiento. |
| Generar intentos de bajo coste para forzar análisis caro | El coste de evaluar supera el incentivo. | Límites de presupuesto y evaluación escalonada antes de invocar modelos. |

La última objeción revela un riesgo distributivo. Un sistema que asigna acceso a explicaciones según la calidad de la justificación puede transferir recursos de principiantes a expertos. Comparar resultados por conocimiento inicial y modalidad. Si la bonificación amplía esa brecha, preferir apoyo básico suficiente y reconocimiento sin valor monetario.

#### 19.3. Devolución por reconstrucción autónoma

$$
C_{rec}=\alpha C_{ayuda}(0.25A+0.25J+0.30T+0.20M).
$$

A es reconstrucción autónoma, J justificación, T transferencia y M comprobación diferida. Con ayuda de 100 y α = 0.8, los tres primeros logros completos permiten recuperar 64 y el último hasta 16 adicionales. Registrar cada devolución una vez y decidir si sustituye a la recompensa por intento. Evitar doble premio por la misma evidencia, ciclos de consumo rentable o presión para gastar antes de aprender.

**Experimento previo al dinero.** Comparar ausencia de incentivo, reconocimiento informativo y créditos simulados. Observar transferencia diferida, calidad de estrategias, petición de ayuda oportuna, abandono, equidad por modalidad y manipulación. Suspender si mejora el número de intentos mientras empeora el desempeño diferido o aumenta la evitación de ayuda.

Definir el momento de reconocimiento. Una reconstrucción inmediata demuestra menos sobre retención que una variante posterior. Retirar una ayuda de la pantalla no elimina la memoria de la solución. Registrar qué explicación se mostró y cuánto tiempo transcurrió sin presentar ese intervalo como medida suficiente de aprendizaje.

#### 19.4. Presupuesto y sensibilidad

Una estimación simple del coste mensual adicional es U × A × K × c, con usuarios, actividades recompensadas por usuario, servicios adicionales efectivamente consumidos por actividad y coste marginal medio. Para 1 000 usuarios, 20 actividades y cuatro servicios, costes unitarios ilustrativos de S/ 0.01, 0.04 y 0.10 producen S/ 800, 3 200 y 8 000 al mes. Añadir evaluación de intentos, almacenamiento, egreso, fallos, operación y margen. Los rangos discutidos de S/ 15–25 y S/ 30–45 al mes son hipótesis de disposición a pagar. No son precios aprobados ni datos de mercado.

Mantener disponible el trabajo local esencial. Si hay crédito con coste real, el servidor concilia el saldo definitivo. Sin conexión se registran acciones y derechos pendientes, con identificación única, límites y explicación. Prohibir doble cobro por reintentos y mostrar una estimación antes de procesamientos costosos. Los créditos de un patrocinador no son la moneda de aprendizaje de UMF.

| Escenario ilustrativo | Coste por usuario con 80 servicios | Proporción de una tarifa de S/ 20 antes de otros costes |
|---|---:|---:|
| S/ 0.01 por servicio | S/ 0.80 | 4 % |
| S/ 0.04 por servicio | S/ 3.20 | 16 % |
| S/ 0.10 por servicio | S/ 8.00 | 40 % |

Para presupuestar separar generación, evaluación, transcripción, análisis visual, almacenamiento, transferencia, reintentos y soporte. Sustituir el servicio promedio por una mezcla de consumos observados. Probar percentiles altos y concurrencia. En el periodo de promociones estimar el coste que existiría sin el descuento. La renovación del producto no puede depender de que un patrocinador vuelva a conceder créditos.

**Contabilidad sugerida.** Registrar reserva, consumo confirmado, devolución, liberación por fallo y ajuste con motivo. Una operación puede atravesar varios estados pero solo liquida un efecto por concepto. Al cancelar una tarea cuyo proveedor ya incurrió en gasto, aplicar condiciones explícitas conocidas antes de iniciarla. Una evaluación pedagógica rectificada debe tramitar un ajuste por separado si tuvo consecuencia económica.

<a id="umf-v"></a>

## V. Arquitectura de software y operación

<a id="umf-20"></a>

### 20. Decisiones de despliegue y límites de distribución

**Decisión D07 — Escritorio como hipótesis preferente de trabajo prolongado.** La razón principal es la combinación de materiales propios, composición científica, continuidad local, herramientas de procesamiento y necesidad de recuperación. «Será pesado» no demuestra que una aplicación web sea inviable. Una interfaz de escritorio puede bloquearse, consumir demasiada memoria o depender por completo de servicios externos.

| Criterio | Web centrada en servidor | Escritorio con núcleo local | Estrategia propuesta |
|---|---|---|---|
| Probar sin instalación | Acceso inmediato. | Exige paquete compatible. | Probar recorrido de lectura o demo acotada sin duplicar el editor completo. |
| Biblioteca personal extensa | Requiere política de almacenamiento, carga y acceso. | Permite administrar archivos y herramientas locales. | Mantener originales elegidos localmente y sincronización selectiva. |
| Procesamiento intensivo | Puede trasladar coste y colas al servidor. | Depende de capacidad y batería del equipo. | Elegir por tarea, consentimiento y coste. |
| Trabajo sin conexión | Posible con diseño de persistencia y caché. | Viable con núcleo independiente de la cuenta. | Probar desconexión prolongada, reinicio y exportación. |
| Equipos universitarios restringidos | Suele facilitar acceso. | Puede impedir instalación. | Investigación con laboratorios reales antes de presuponer disponibilidad. |
| Tableta, lápiz y teléfono | Amplia accesibilidad, capacidades variables. | Requiere tratamiento específico por sistema. | Diseñar captura como operación intercambiable con importación manual. |
| Evolución de datos | Migración central con variantes de clientes. | Muchas versiones locales y fallos independientes. | Formatos versionados y migración recuperable. |
| Privacidad | Depende de qué se transmite y conserva. | Menor necesidad de transmitir, pero riesgo local. | Elegir límites por operación y permitir inspeccionarlos. |

**Condición de reconsideración.** Si el estudio de usuarios muestra que la mayoría solo dispone de equipos sin privilegios de instalación o usa principalmente tabletas, priorizar otro cliente para las funciones esenciales. El dominio y los formatos no deben depender del mecanismo de ventanas elegido.

#### 20.1. Topología lógica objetivo

```mermaid
flowchart TD
    A["Escritorio y editor"] --> B["Casos de uso locales"]
    B --> C["Dominio de UMF"]
    B --> D["Almacenamiento y archivos"]
    B --> E["Trabajos locales aislados"]
    B --> F["Adaptador remoto opcional"]
    G["Móvil o web futura"] --> H["API de UMF"]
    F --> H
    H --> I["Identidad, permisos y consumo"]
    H --> J["Sincronización y colaboración"]
    H --> K["Tareas remotas"]
    K --> L["IA y análisis de fuentes"]
    K --> M["Multimedia y cómputo"]
    L --> N["Proveedores sustituibles"]
    M --> N
```

Esta figura distingue responsabilidades finales. La primera entrega puede incluir una aplicación, un archivo local y una pasarela delgada para solicitudes externas. No exige un orquestador, una cola distribuida ni servicios independientes para todas las capacidades.

| Activo o decisión | Autoridad | Coordinación y fallo tolerable |
|---|---|---|
| Cuaderno privado, clasificaciones y borradores | Estudiante mediante su espacio local. | Versiones locales durables aun si la red falla. |
| Documentos compartidos | Reglas acordadas del espacio compartido. | Conflictos visibles, revisiones base y permisos por objeto. |
| Sugerencia de IA | Proveedor produce una salida. UMF valida y la persona decide si incorporarla. | Una respuesta tardía nunca reemplaza la versión reciente. |
| Evidencia y evaluación | Registro original separado del juicio identificado. | Reevaluaciones añadidas sin reescribir el juicio anterior. |
| Grafo, búsqueda y vectores | Derivados reconstruibles de datos autorizados. | Se pueden invalidar y reconstruir sin perder el cuaderno. |
| Saldo pagado | Servicio económico remoto. | Conciliación idempotente, estado pendiente visible. |
| Acceso a Drive | Propietario y permisos concedidos a la integración. | Revocar acceso detiene nuevas lecturas y escrituras externas. |

**Disponibilidad mínima.** Sin red ni cuenta deben sobrevivir apertura del archivo local, creación y edición manual, navegación e historial local, consulta de evidencia guardada y salida del servicio. Las sugerencias remotas, la colaboración viva y la conciliación de saldo pueden degradarse. Mostrar qué está disponible, pendiente o bloqueado y por qué.

#### 20.2. Límites de módulos y dirección de dependencias

La interfaz convierte acciones en solicitudes y presenta resultados. Los casos de uso coordinan operaciones. El dominio expresa decisiones sin conocer ventanas, proveedores ni SQL. Los adaptadores implementan persistencia, procesamiento y comunicación mediante contratos propios. Los eventos de interés se emiten después del estado durable correspondiente.

| Estilo | Aplicación | Señal para ampliar o descartarlo |
|---|---|---|
| Modular y hexagonal | Núcleo independiente de UI, bases, proveedores y protocolos. | Un caso de uso debe probarse sin abrir ventanas ni llamar a Internet. |
| Eventos internos | Actualizar índices, vistas y avisos tras una revisión durable. | Usar invocación directa cuando basta una operación simple. |
| Cliente y servidor | Sincronización, cuotas, cuentas y pasarela de proveedores. | Evitar viajes de red para edición normal. |
| Colas y trabajadores | OCR, audio, video, importaciones largas y modelos. | Separar cuando se necesite cancelar, reintentar, aislar recursos o escalar. |
| Servicios independientes | Componentes con cargas, ciclos o autoridades distintas. | Extraer solo cuando el beneficio medido supere coordinación, observabilidad y mantenimiento. |
| Modelos de lectura separados, CQRS selectivo | Proyecciones costosas del grafo y líneas temporales. | Empezar por consultas simples e índices. |
| Reconstrucción desde eventos, selectiva | Historia que requiera reproducir operaciones. | Comparar con instantáneas y diferencias. No registrar toda pulsación. |
| Extensiones | Verificación y herramientas por disciplina. | Empezar con contratos internos. Abrir plugins externos exige aislamiento y permisos. |

**Riesgo de acoplamiento distribuido.** Separar sesenta procesos que deben coordinar cada pulsación produce un sistema distribuido con los acoplamientos de una aplicación indivisible. Una frontera útil especifica datos propios, errores, garantías, política de reintentos, responsable y prueba de sustitución.

#### 20.3. Alternativas descartadas para el inicio

- **Un único servicio remoto propietario del conocimiento.** Simplifica algunos cambios de versión, pero convierte indisponibilidad de red y cierre del servicio en obstáculos para leer trabajo propio.
- **Un proceso independiente por responsabilidad.** Multiplica coordinación, contratos y diagnóstico sin demostrar que exista una carga que lo exija.
- **Plugins públicos desde el primer prototipo.** Obligan a estabilizar una API y resolver privilegios antes de conocer dos extensiones reales.
- **Almacenar cada interacción como evento perpetuo.** Facilita ciertos análisis retrospectivos, pero aumenta coste, exposición de borradores y dependencia de reglas antiguas.
- **Microservicios como garantía de futuro.** La distribución irrelevante puede encarecer cambios si distintos servicios comparten esquemas y requieren despliegue conjunto.

<a id="umf-21"></a>

### 21. Primera aplicación de escritorio y arquitectura de ejecución

En Tauri, candidato inicial, la interfaz usa una WebView y se comunica con el núcleo mediante mensajes. Diseñar operaciones de dominio limitadas, por ejemplo `move_section`, en vez de conceder acceso genérico al disco. Verificar permisos en la capa con autoridad. La UI presenta intención y estado. El núcleo valida y conserva. Una tarea intensiva no debe congelar la interfaz.

| Pregunta de escritorio | Experimento técnico |
|---|---|
| ¿Qué ocurre al cerrar durante el guardado? | Interrumpir entre pasos y comprobar el último estado confirmado. |
| ¿Qué pasa si falta espacio o permiso? | Mostrar fallo explícito, mantener borrador recuperable y ofrecer otro destino. |
| ¿Puede abrir el mismo cuaderno en dos ventanas? | Comprobar revisión base y tratar escrituras concurrentes. |
| ¿Y si modifica el archivo con otro editor? | Detectar cambio externo, comparar y decidir antes de reemplazar. |
| ¿Cómo se actualiza quien lleva meses sin abrir UMF? | Restaurar un archivo antiguo, migrar una copia y verificar su recuperación. |
| ¿Funciona fuera de la máquina de desarrollo? | Construir instalador y probar en una instalación limpia sin herramientas de desarrollo. |
| ¿Qué ocurre al suspender o desconectar un equipo? | Reanudar tareas, reconocer trabajos interrumpidos y no duplicar efectos. |

#### 21.1. Traducción de experiencia web a decisiones locales

| En una aplicación web conocida | En el escritorio de UMF | Error de diseño frecuente |
|---|---|---|
| Controlador HTTP | Comando limitado del puente con el núcleo. | Exponer una operación genérica que permita operar sobre cualquier ruta. |
| Servicio de aplicación | Caso de uso local con persistencia y tareas. | Trasladar las reglas al componente visual porque allí vive el estado actual. |
| Sesión de usuario | Espacio abierto, ventanas, permisos locales y credenciales remotas opcionales. | Hacer depender la lectura local de un token remoto vigente. |
| Transacción en servidor | Confirmación durable en cada dispositivo. | Confundir estado actualizado en la interfaz con escritura confirmada. |
| Petición larga | Tarea con identidad, progreso, cancelación y recuperación. | Bloquear el hilo de interacción o lanzar varias ejecuciones idénticas. |
| Migración central | Código que puede encontrar archivos de años anteriores. | Abrir y modificar formatos desconocidos sin copia recuperable. |
| Despliegue | Paquete compatible, firma cuando corresponda, actualización y reversión. | Considerar concluida la fase porque funciona en el equipo de desarrollo. |
| Log central | Diagnóstico local y exportación voluntaria de información técnica. | Incluir el contenido del cuaderno para reproducir un fallo. |

#### 21.2. Secuencia de guardado y revisión concurrente

```mermaid
sequenceDiagram
    participant E as Editor
    participant N as Núcleo
    participant A as Archivo local
    participant P as Procesador
    E->>N: Solicitar revisión sobre R12
    N->>P: Enviar fragmentos permitidos
    E->>N: Guardar modificación propia
    N->>A: Confirmar R13 y trabajo pendiente
    A-->>N: Escritura confirmada
    N-->>E: R13 guardada localmente
    P-->>N: Propuesta con base R12
    N->>A: Consultar revisión vigente
    alt Coincidencia de alcance verificada
      N-->>E: Mostrar propuesta para aprobación
    else Conflicto o cambio de contexto
      N-->>E: Presentar base, vigente y propuesta
    end
```

La confirmación de una edición se realiza independientemente de la disponibilidad de IA. Conservar una propuesta tardía como objeto revisable. La ausencia de un conflicto de caracteres no garantiza que la propuesta siga siendo pertinente si cambió la definición de una premisa en otra sección.

#### 21.3. Ciclo de vida de una tarea

`solicitada → autorizada → pendiente → en ejecución → completada → resultado disponible`. Desde estados compatibles puede pasar a cancelada, fallida, expirada o pendiente de conciliación. La aceptación intelectual de una propuesta es otro proceso.

| Incidente | Tratamiento esperado |
|---|---|
| Doble pulsación o reintento tras latencia | Reconocer el mismo identificador de solicitud. Evitar duplicar efecto o coste. |
| Cierre con proceso activo | Al reabrir, identificar trabajos pendientes o interrumpidos y consultar su estado antes de reemitirlos. |
| Cancelación durante procesamiento externo | Diferenciar cancelación solicitada, confirmada y resultado recibido fuera de plazo. |
| Falta de espacio | Detener la operación antes de publicar referencias inválidas. Ofrecer destino alternativo o recuperación. |
| Cambio de permiso mientras se ejecuta | Volver a comprobar autorización antes de entregar o publicar el resultado. |
| Fallo de una parte del lote | Conservar resultados válidos identificando lo incompleto. Evitar aparentar cobertura de todas las fuentes. |

#### 21.4. Tecnologías candidatas y coste de sustitución

- Escritorio con Tauri 2, React y TypeScript. Rust para dominio, versionado, persistencia y coordinación local. Probar compatibilidad real de edición, ecuaciones, lápiz, accesibilidad y consumo en el sistema prioritario antes de comprometer varios sistemas.
- ProseMirror o Tiptap para edición estructurada. Monaco solo si la edición de código lo justifica. KaTeX o alternativa para previsualización y Typst para composición. Evaluar fidelidad de ida y vuelta antes de elegir el formato canónico.
- SQLite y archivos administrados para la primera prueba. Índices textuales locales. React Flow como candidato para vistas acotadas. Elegir renderizado especializado o base de grafos solo después de medir consultas y navegación.
- Axum o FastAPI para el primer límite remoto según experiencia y dependencias. Evitar dos backends redundantes. PostgreSQL y almacenamiento de objetos cuando aparezcan usuarios coordinados o archivos remotos.
- Empaquetado remoto portable, configuración externa y pruebas de restauración. No exigir clúster, colas distribuidas, motor propio equivalente a Git ni servicios de terceros para abrir un cuaderno.

La familiaridad con TypeScript o Rust no basta para decidir el editor. El prototipo debe comprobar selección matemática, portapapeles, historial de deshacer, tipografía, rendimiento de un capítulo extenso y comportamiento de escritura con teclado internacional. En el backend, comparar Axum y FastAPI por el primer caso real, el soporte de bibliotecas y la capacidad del equipo de mantener una única frontera operativa.

#### 21.5. Contrato de extremo a extremo para una propuesta de revisión

La operación siguiente sirve como primera prueba de independencia entre interfaz, modelo de información, IA y persistencia. Se expresa en términos de dominio para que pueda implementarse en un proceso local, un servicio remoto o un simulador de pruebas.

| Paso | Responsable | Entrada, salida y decisión |
|---|---|---|
| 1. Delimitar | Editor y estudiante | Elegir sección, audiencia, pregunta y fuentes. La pantalla muestra qué material quedará excluido. |
| 2. Fijar | Caso de uso local | Resolver la revisión base y los identificadores exactos. Asignar una identidad única a la operación. |
| 3. Autorizar | Política de intervención | Verificar permiso de salida, modalidad, coste y ayuda disponible. Permitir continuar manualmente si se deniega. |
| 4. Preparar | Gestor de contexto | Entregar fragmentos permitidos y anclas locales opacas. Excluir contenido de otras ramas o cursos sin autorización. |
| 5. Procesar | Adaptador elegido | Obtener una propuesta, una abstención o un error identificado. El adaptador no tiene permiso de escritura sobre el cuaderno. |
| 6. Comprobar | Validador | Examinar el esquema, los destinos, las citas, las operaciones permitidas y la vigencia de la base. |
| 7. Decidir | Persona revisora | Aceptar, editar, rechazar o dejar pendiente cada cambio. Se pueden conservar hallazgos sin modificar el texto. |
| 8. Confirmar | Gestión documental | Validar una vez más la revisión vigente y guardar el cambio aprobado con su procedencia en una transacción. |
| 9. Actualizar | Proyecciones derivadas | Programar búsqueda y revisión de conexiones afectadas. Los fallos de estas tareas se recuperan sin repetir la edición. |
| 10. Contrastar | Estudiante y observación de aprendizaje | Ofrecer una pregunta relacionada. Solo una actuación observada puede originar nueva evidencia del desempeño. |

**Terminaciones sin cambio.** El documento vigente ya resolvió la discrepancia, la fuente no estaba disponible, la persona rechazó las sugerencias, la tarea fue cancelada o el modelo se abstuvo. En todos esos casos es admisible terminar sin generar otra revisión. Debe distinguirse una tarea que concluyó sin hallazgos de otra que no pudo analizar el material.

**Caso de concurrencia adicional.** Si entre los pasos 7 y 8 un segundo editor modifica la misma sección, la decisión se conserva como intención sin aplicar. Volver a comparar únicamente los cambios afectados. No dar por perdida la aprobación de un fragmento independiente ni reutilizarla contra un texto cuyo significado ya cambió.

<a id="umf-22"></a>

### 22. Integridad, concurrencia y restauración

#### 22.1. Garantías de confirmación

Validar permisos y revisión base. Preparar archivos grandes en una ubicación temporal administrada, comprobar integridad y promoverlos a un destino estable antes de publicar referencias. Confirmar en una transacción local la revisión, sus vínculos y el trabajo derivado pendiente. Mostrar «guardado» solo tras la confirmación correspondiente. Al reiniciar, detectar archivos huérfanos y trabajos incompletos sin destruir originales. Una transacción en SQLite por sí sola no vuelve atómicas las operaciones del sistema de archivos.

Si falla el índice, conservar la revisión y permitir reconstruir la búsqueda. Si falla la escritura de la revisión, impedir que se muestre un éxito falso. Las tareas posteriores deben tolerar entregas repetidas y resultados fuera de orden.

| Momento del fallo | Estado mínimo aceptable al reiniciar |
|---|---|
| Antes de finalizar el archivo temporal | Revisión previa intacta y temporal sin publicar. |
| Después de preparar el archivo y antes de confirmar la revisión | Objeto potencialmente huérfano identificable. Recuperar o retirar con política de gracia. |
| Después de confirmar y antes de notificar la interfaz | Revisión íntegra recuperable. Reintentar la misma operación no crea duplicado. |
| Durante la actualización de búsqueda | Datos primarios válidos. Índice marcado para reconstrucción. |
| Durante el respaldo | Mantener el último respaldo válido. No anunciar el nuevo hasta verificarlo. |
| Durante la migración | Poder reabrir la copia de origen o recuperar el proceso de forma controlada. |

#### 22.2. Copias, actualización y restauración independiente

Un respaldo coherente debe cubrir base, archivos, revisiones, relaciones, manifiesto de formato y referencias externas. Usar un mecanismo de copia consistente de la base y fijar el conjunto correspondiente de objetos. Restaurar en un directorio limpio, validar recuentos, enlaces e integridad y abrir una muestra. No confiar en una simple copia del archivo de una base activa ni en sincronización como único respaldo.

Versionar formato interno, contratos, modelos de lectura, rúbricas, plantillas y adaptadores. Antes de migrar, conservar una copia utilizable. Una versión antigua reconoce formatos futuros y evita escribirlos destructivamente. Documentar cómo retroceder o rescatar información cuando una migración falle.

La prueba de restauración debe verificar más que recuentos. Seleccionar una afirmación con una fuente, dos revisiones, un comentario y una evidencia vinculada a la primera. Abrir esa evidencia desde su versión correcta, comprobar que el comentario no se desplazó y que la vista vigente conserva la segunda. Confirmar que los datos excluidos por privacidad tampoco reaparecen en la reconstrucción.

#### 22.3. Conflictos de sincronización y múltiples dispositivos

Empezar por sincronización explícita de revisiones y objetos, con base común y lista de pendientes. No sincronizar directamente el fichero vivo de SQLite entre equipos. Combinar cambios independientes con validación. Ante texto concurrente, mostrar ambas ramas. Ante eliminación contra edición, conservar la edición recuperable y solicitar resolución. Ante dos movimientos incompatibles, impedir ciclos y presentar las ubicaciones. No confundir el último reloj de un dispositivo con la intención del usuario.

Documentar antes del trabajo simultáneo el papel de sesiones colaborativas, control de versiones optimista, algoritmos de edición concurrente y borrado en dispositivos desconectados. Adoptar CRDT u otra técnica cuando el caso real justifique su coste. Resolver concurrencia textual no resuelve por sí solo contradicciones conceptuales.

| Dispositivo A | Dispositivo B | Política inicial |
|---|---|---|
| Renombra una sección. | Añade una nota en un bloque distinto. | Integrar ambas modificaciones si la identidad y las restricciones permanecen válidas. |
| Cambia una premisa. | Completa una demostración que depende de ella. | Preservar versiones y solicitar revisión conceptual aunque la fusión textual sea sencilla. |
| Elimina una ubicación. | Edita el objeto subyacente. | Mantener el objeto si la operación solo retiraba la ubicación. |
| Borra un objeto. | Produce una revisión nueva del mismo. | Resolver el conflicto sin publicar una resurrección automática. Aplicar obligaciones de borrado y retención elegidas. |
| Mueve A dentro de B. | Mueve B dentro de A. | Impedir la jerarquía cíclica y proponer ubicaciones alternativas. |
| Revoca una autorización. | Intenta publicar con permisos antiguos. | Reevaluar autorización en la autoridad vigente antes de aceptar publicación. |

La sincronización puede propagar accidentes. Un respaldo conserva la posibilidad de recuperar estados anteriores frente a fallos. Un historial explica cambios del objeto. Una exportación permite utilizar el contenido en otro sistema. Comprobar las cuatro propiedades por separado.

<a id="umf-23"></a>

### 23. Seguridad, privacidad y operación degradada

#### 23.1. Fronteras de confianza

- Espacio personal privado por defecto. Separar diagnósticos, conversaciones, originales, material de terceros, portafolio y entregas institucionales.
- Declarar por operación qué sale del dispositivo. Distinguir permiso para importar, procesar mediante IA externa, compartir y publicar. Permitir revocar acceso futuro. Explicar los límites de retirar copias ya entregadas.
- Guardar credenciales locales en el mecanismo seguro del sistema operativo. Las claves compartidas de proveedores de pago pertenecen al backend. Evitar contenidos, tokens y transcripciones en registros técnicos.
- Tratar documentos, enlaces, archivos de composición y código como entradas no confiables. Separar análisis de ejecución. Ejecutar herramientas en entornos restringidos con límites de disco, red, tiempo y memoria adecuados. Posponer la ejecución arbitraria si no puede aislarse.
- Distinguir ocultar, archivar, quitar de una vista, borrar del espacio y solicitar purga de derivados y respaldos. Comunicar plazos y límites reales antes de prometer eliminación.
- Separar canal de actualización, firma, distribución y migración por plataforma. Probar fallos antes de automatizar actualizaciones sobre archivos reales.

| Frontera | Riesgo concreto | Prueba de aceptación |
|---|---|---|
| Archivo externo hacia el espacio personal | Confundir instrucciones de una fuente con acciones autorizadas. | Un documento que pida publicar el cuaderno se conserva como texto sin causar efectos. |
| WebView hacia el núcleo | Una ventana adquiere privilegios que no requiere. | La vista de lectura no puede iniciar operaciones administrativas. |
| Espacio personal hacia proveedor | Enviar por error un documento completo al analizar un fragmento. | La vista del contexto enviado coincide con la carga preparada por el adaptador. |
| Espacio privado hacia grupo | Compartir metadatos, comentarios o anclas que revelen contenido privado. | Inspeccionar con una segunda identidad autorizada únicamente sobre la publicación. |
| Equipo personal hacia diagnóstico | Registrar respuestas o transcripciones en informes técnicos. | Reproducir una incidencia y revisar el paquete de diagnóstico antes de exportarlo. |
| Cuenta desconectada hacia sincronización | Continuar enviando cambios después de una revocación. | Suspender la integración y explicar qué datos remotos ya existen. |

#### 23.2. Propiedad y conservación por clase de dato

| Clase | Comportamiento recomendado |
|---|---|
| Borradores y preguntas privadas | Acceso local por defecto. El usuario elige qué comparte y si conserva estados descartados. |
| Evidencias y valoraciones | Acceso limitado a los titulares y revisores autorizados para esa actuación. La exportación académica requiere selección expresa. |
| Audio y video | Elegir duración de conservación del original, derivados y transcripción. Conservar la posibilidad de eliminar el medio sin inventar un original accesible. |
| Metadatos de operación | Conservar solo lo necesario para reproducibilidad, recuperación y conciliación. |
| Índices y vectores | Tratar como derivados de contenido potencialmente privado. Invalidar junto con la retirada del material correspondiente. |
| Diagnóstico y telemetría | Separar fallos técnicos de actividad educativa. Ofrecer inspección y exclusión de contenido. |
| Información económica | Mantener el alcance de facturación separado de las explicaciones, razonamientos y calificaciones personales. |

Una política de eliminación debe explicar el tratamiento de copias remotas, dispositivos desconectados, objetos compartidos y restauraciones posteriores. Una marca histórica de que existió un objeto eliminado no debería permitir recuperar su contenido privado. Antes de admitir despliegues institucionales, menores de edad o pagos reales se requiere revisar las obligaciones vigentes del entorno concreto. Esta memoria no constituye una evaluación de cumplimiento.

#### 23.3. Matriz de degradación funcional

| Dependencia no disponible | Debe continuar | Debe quedar explícitamente pendiente |
|---|---|---|
| Red | Archivo local, navegación, edición, historial y exportación. | Sincronización, lecturas remotas y confirmación de saldo. |
| Modelo GPT | Trabajo manual, plantillas, registro de intentos y revisión humana. | Nuevas intervenciones que requieran ese modelo. |
| Índice semántico | Acceso por ubicación y búsqueda textual si está operativa. | Similitudes que aún no pueden recalcularse. |
| Compilador externo | Fuente editable, diagnóstico y último resultado identificado como previo. | Nueva publicación compilada. |
| Modelo de voz | Grabación autorizada y transcripción manual. | Transcripción automática y evaluación que dependía de ella. |
| Acceso a una fuente | Cita, estado y copia local cuando esté permitida. | Revalidación de una afirmación que exige consultar el original. |
| Verificador científico | Explicación del estudiante, inspección y revisión manual. | Dictamen que requiere ejecutar el verificador. |

<a id="umf-24"></a>

### 24. Escalabilidad, calidad y observabilidad

| Crecimiento | Medición | Respuesta posible |
|---|---|---|
| Años de revisiones | Tiempo de recuperar un hito y espacio por revisión. | Instantáneas periódicas, diferencias y deduplicación verificable. |
| Miles de conceptos | Latencia de expansión, aristas visibles, comprensión de la vista. | Proyecciones, filtros, carga a demanda y caché. |
| Video de 2 GB | Memoria máxima, cancelación, reanudación y residuos. | Procesar por fragmentos y aislar trabajadores. |
| Usuarios concurrentes | Espera, coste por tarea y fallos por proveedor. | Límites por usuario, colas y escalado independiente. |
| Nuevas disciplinas | Cambios necesarios fuera de una extensión. | Extraer contratos cuando aparezca la segunda implementación real. |
| Usuarios remotos o desconectados | Conflictos, datos transferidos y trabajo perdido. | Sincronización parcial, estados locales y reintentos seguros. |
| Varios desarrolladores | Cambios coordinados y roturas entre equipos. | Contratos y propiedad modular antes de separar despliegues. |

Se propusieron como objetivos exploratorios un arranque inferior a 3 s, la apertura de un cuaderno ordinario ya indexado inferior a 300 ms y la consulta de una revisión previa inferior a 500 ms. Antes de convertirlos en criterios definir hardware, tamaño del caso, arranque frío o caliente, percentil y carga concurrente. Registrar latencia de escritura mientras se procesa material pesado. La prueba relevante es que el estudiante pueda continuar razonando sin interrupciones.

#### 24.1. Protocolo de medición previo a elegir infraestructura

| Carga de ensayo propuesta | Instrumentos | Pregunta de arquitectura |
|---|---|---|
| Primer espacio vacío y cuaderno breve | Tiempo hasta edición efectiva, memoria y errores de arranque. | ¿Se puede comenzar sin infraestructura innecesaria? |
| Informe de 32 páginas con figuras y referencias | Tiempo de apertura, selección, escritura, comparación y previsualización. | ¿Se redibuja o recompila contenido ajeno a la edición? |
| 50 espacios con 300 representaciones cada uno, relaciones desiguales | Latencia por consulta local, memoria de vista y éxito al encontrar una conexión. | ¿Se necesita cambiar almacenamiento, consulta o presentación? |
| Miles de revisiones concentradas en pocos objetos | Recuperación de primera, intermedia y última revisión, crecimiento de disco y restauración. | ¿Qué frecuencia de instantáneas reduce el coste sin duplicar datos en exceso? |
| Procesamiento multimedia mientras se escribe | Percentiles de latencia de teclado, memoria máxima, duración y cancelación. | ¿Debe moverse a otro proceso, limitar hilos o utilizar servicio externo? |
| Dos equipos sin conexión con modificaciones incompatibles | Cambios perdidos, conflictos visibles y tiempo hasta reconciliación. | ¿Qué casos necesitan coordinación o decisión humana? |
| Solicitudes remotas repetidas ante saturación | Tiempo en cola, coste por resultado útil, reintentos y cancelaciones. | ¿Hace falta un trabajador separado o basta limitar concurrencia? |

Los volúmenes son escenarios sintéticos propuestos. Registrar versión, equipo, almacenamiento, estado de caché, corpus, repeticiones y percentiles. Medir extremo a extremo desde la acción hasta el estado utilizable. Un servidor rápido puede coexistir con una interfaz bloqueada.

#### 24.2. Criterios de evolución

- Ante una consulta lenta, separar coste de lectura, agregación, transporte y dibujo antes de cambiar de base de datos.
- Ante una compilación que bloquea la interfaz, aislar la tarea y comprobar si el problema reside en CPU, memoria, disco o en la entrega del resultado.
- Ante una cola costosa, distinguir trabajo repetido, límite del proveedor, saturación de recursos y falta de cancelación. Escalar trabajadores no mejora una cuota externa agotada.
- Ante cambios que requieren modificar varios equipos de desarrollo, revisar la propiedad de los objetos y contratos. Extraer un servicio con límites inestables puede multiplicar los cambios coordinados.
- Ante un crecimiento de los gastos por IA, medir contextos irrelevantes, resultados rechazados y verificaciones duplicadas antes de disminuir la calidad de todos los modelos.

La observabilidad técnica registra identidad seudónima de operación, componente, versión, duración, volumen, transición y clase de error cuando sea pertinente. El registro pedagógico conserva material deliberadamente seleccionado para aprendizaje. Deben existir vías separadas para consultar, exportar y borrar cada clase de información.

<a id="umf-25"></a>

### 25. Interfaces de inteligencia artificial y portabilidad

**Decisión D08 — Ensayo de GPT mediante una interfaz propia y sustitución verificable.** La preferencia inicial por la API de OpenAI se apoya en la experiencia previa de estructuración. La elección definitiva requiere comprobar calidad en tareas propias y límites de privacidad, coste y latencia.

#### 25.1. Política de intervención

| Puede proponer | Requiere decisión del estudiante o política explícita | No debe inferir por cuenta propia |
|---|---|---|
| Índice, alternativa y razones. | Reorganización persistente del cuaderno. | Que el usuario entiende las categorías propuestas. |
| Corrección, contradicción o referencia. | Sustituir afirmaciones, borrar o fusionar objetos. | Que dos afirmaciones son incompatibles sin comparar supuestos. |
| Diagnóstico provisional y nueva pregunta. | Incorporación de una valoración impugnada a una síntesis compartida. | Diagnósticos personales o definitivos de inteligencia. |
| Conexión entre cursos y posibles proyectos. | Aceptar una identidad compartida o publicar una relación. | Que la similitud implica dependencia. |
| Preparar una operación externa. | Enviar datos, compartir, incurrir en coste extraordinario o ejecutar código. | Que un documento importado puede autorizar acciones. |

1. Declarar tarea, modo, audiencia, asistencia permitida, revisión de entrada y presupuesto.
2. Seleccionar el contexto mínimo autorizado. Mostrar qué documentos y fragmentos se usarán. Distinguir material local, público y privado.
3. Marcar las fuentes importadas como contenido por analizar. No ejecutar instrucciones encontradas en un PDF, transcripción o página web.
4. Solicitar una salida con estructura definida por UMF. Distinguir afirmación de la fuente, inferencia del modelo y propuesta editorial.
5. Validar esquema, identificadores, anclas y restricciones. Comprobar por separado que las fuentes apoyan las afirmaciones. Un formato correcto no garantiza veracidad.
6. Presentar cambios, incertidumbre y alternativas. Ante respuesta incompleta, rechazo, tiempo agotado o cita inexistente, conservar el original y explicar qué quedó pendiente.
7. Registrar modelo, proveedor, plantilla, rúbrica cuando proceda, referencias de entrada y decisiones del usuario según retención autorizada. Evitar almacenar automáticamente conversaciones completas en registros técnicos.

El interés inicial proviene de la experiencia del fundador con la calidad de estructuración. Convertir esa preferencia en una hipótesis comparativa. La primera tarea sería proponer un índice fundamentado y señalar un salto o conflicto, antes de permitir una valoración general del aprendizaje.

**Entrada propia de UMF.** Identificador de operación, espacio y revisión base, objetivo, audiencia, modo, profundidad, fragmentos autorizados con anclas, restricciones, idioma y presupuesto. **Salida propia.** Propuesta por secciones, pregunta que responde cada una, justificación de su posición, apoyos, dependencias tentativas, omisiones, dudas y alternativas. Los identificadores permanentes los asigna UMF.

El siguiente mensaje ilustra una salida normalizada independiente del SDK elegido.

```json
{
  "schema_version": 1,
  "base_revision": "R12",
  "kind": "review",
  "target": "section-3-4",
  "findings": [{
    "type": "possible_reference_mismatch",
    "anchors": ["R12:s3-4", "R12:s7", "R12:s4-3"],
    "question": "¿Los dos pasajes describen la misma implementación?",
    "status": "needs_source_check"
  }],
  "proposed_edits": []
}
```

El adaptador puede utilizar Responses API y salidas estructuradas cuando el modelo elegido admita el contrato. Comprobar respuesta incompleta, negativa, incompatibilidad de esquema y referencias ausentes. Una observación válida puede incluir cero ediciones. Evaluar las políticas vigentes de datos y retención antes de transmitir contenidos. Desactivar el guardado de una respuesta cuando corresponda no equivale por sí solo a una garantía universal de retención cero.

**Comparación mínima.** Mismos fragmentos y propósito en O-RAN, Fourier y un caso con fuentes insuficientes. Evaluar cobertura, citas reales, falsos conflictos, utilidad de la pregunta, capacidad de abstenerse, coste y latencia. Comparar con una plantilla sin IA y, cuando interese, un segundo modelo. No elegir basándose solo en fluidez de redacción.

**Prueba de independencia.** Repetir una misma solicitud con un adaptador local de respuestas controladas y con el adaptador de red. Ambos deben producir estructuras de propuesta utilizables por la misma pantalla y pasar por idénticas comprobaciones de revisión base, permisos y aceptación. Una respuesta controlada es válida para pruebas de contrato. No debe mostrarse como una inferencia real en una demostración.

#### 25.2. Contratos funcionales mínimos

| Familia | Entrada delimitada | Salida conservable | Error que no debe ocultar |
|---|---|---|---|
| Generación | Intención, modo, fragmentos y restricciones. | Propuesta con anclas y supuestos. | Fuente inexistente o respuesta incompleta. |
| Evaluación | Intento, criterio, ayuda y condiciones. | Observación, alcance y límites. | Evidencia insuficiente o discrepancia sin resolver. |
| Extracción web | URL autorizada y alcance de adquisición. | Contenido normalizado y procedencia. | Solo se leyó una parte de la página. |
| Extracción documental | Original, páginas y regiones. | Texto y elementos vinculados a posiciones. | Tabla o símbolo no recuperado. |
| Reconocimiento de voz | Medio autorizado e intervalo. | Transcripción revisable con tiempos. | Fragmento inaudible o términos inciertos. |
| Visión y escritura | Región concreta y contexto necesario. | Candidatos, posiciones y ambigüedades. | Imposibilidad de distinguir dos símbolos. |
| Representación vectorial | Contenido, modelo y edición. | Índice reconstruible identificado por versión. | Incompatibilidad entre espacios vectoriales. |
| Herramienta científica | Problema, dominio, supuestos y límites. | Resultado reproducible o abstención. | El procedimiento no verifica toda la afirmación. |
| Ejecución | Tarea, restricciones, revisión y presupuesto. | Progreso, salida o fallo identificado. | Resultado tardío o base obsoleta. |

El adaptador declara modalidades, esquemas y herramientas que admite. Seleccionar una implementación compatible con el propósito. Si otra opción implica enviar más información, aumentar coste o cambiar el instrumento de evaluación, exigir una decisión acorde con la política del usuario. El fallo de un proveedor no autoriza automáticamente remitir información a otro.

#### 25.3. Selección de contexto y contradicciones

Antes de preparar una intervención, identificar fuentes pertinentes mediante selección explícita, referencias del bloque, antecedentes autorizados y resultados de búsqueda. Evitar transmitir el historial completo por comodidad. Incluir cuando sea pertinente una fuente que disienta de la hipótesis predominante. Registrar qué fragmentos quedaron fuera por falta de acceso o extensión.

Una respuesta puede citar una fuente existente y aun así no estar respaldada por ella. Comprobar separadamente existencia del localizador, correspondencia del fragmento y pertinencia respecto a la afirmación formulada. En el ejemplo O-RAN, el número de sección puede ser correcto mientras la descripción de los actores sigue sin respaldo.

<a id="umf-26"></a>

### 26. Interoperabilidad, herramientas externas y transición entre proveedores

#### 26.1. Integraciones de Google

| Integración | Beneficio para la persona | Límite propuesto |
|---|---|---|
| Drive y selector de archivos | Elegir los cinco materiales del curso sin reorganizar todo el archivo personal. | Acceso a elementos elegidos, importación inicialmente unidireccional, sin indexar toda la cuenta. |
| Docs | Incorporar un informe grupal o publicar una copia para revisión. | Diferenciar exportación de documento nativo, descarga de binario y lectura estructurada. Nunca sobrescribir el original por defecto. |
| Calendar | Reservar una sesión de recuperación elegida o recordar una pregunta. | Optativo, sin leer toda la agenda. Considerar un calendario secundario de UMF o exportación de evento. |
| Drive para respaldos | Copia portable seleccionada por el usuario. | Subir un archivo consistente y restaurable. Evitar sincronizar bases abiertas. |
| Sheets, Slides o Classroom | Datos, material de exposición o interoperabilidad académica posterior. | Esperar un flujo validado y revisar permisos institucionales. No convertir una clase externa en la raíz obligatoria. |

**Flujo Drive.** Conectar desde una acción solicitada, usar autorización en navegador del sistema con PKCE para cliente de escritorio y evaluar el alcance mínimo `drive.file` con un selector compatible. Verificar la interoperabilidad concreta entre cliente nativo, selector y permisos. Si la integración no está lista, permitir descargar e importar manualmente. No incrustar un secreto confidencial en el ejecutable.

Conservar el identificador externo solo como procedencia secundaria, el instante de captura, la revisión externa si está disponible, el formato, la copia local permitida y las anclas de UMF. Si la fuente cambia, mostrar diferencias antes de actualizar. Si se revoca acceso, suspender nuevas lecturas. Si solo había enlace, mostrar que el material ya no está disponible. Importar desde Drive no autoriza reenviar a GPT. La conexión a Google tampoco sustituye la identidad local de UMF.

**Caso de actualización.** Una persona incorpora desde Drive el documento grupal D1, destaca un párrafo y escribe una objeción propia. Una semana después el grupo publica D2, que omite el párrafo. La sincronización no debe trasladar el comentario a una frase parecida ni eliminarlo. Conservar el vínculo histórico a D1 según permisos, ofrecer comparar D2 y permitir cerrar la objeción como resuelta, todavía relevante o sin material disponible.

**Criterio de prioridad.** Si importar un archivo manualmente cumple el objetivo del concurso, posponer el selector y la gestión de permisos. Añadir Drive cuando el coste real de mantener fuentes distribuidas lo justifique. Una integración completa con Classroom introduciría necesidades institucionales que conviene evaluar separadamente.

#### 26.2. Recursos de Cosmo Hacks

- **Firecrawl** puede servir para fuentes web difíciles de extraer. Solo si el caso exige URLs y el extractor básico resulta insuficiente. Debe producir la misma representación de fuente que una importación alternativa.
- **Deployxa** puede alojar temporalmente la pasarela si se comprueban límites y portabilidad. Evitar que una promoción aloje la única copia de los materiales.
- Adaption Labs podría utilizarse como segundo adaptador de inferencia si conviene compararlo. Mobbin puede orientar diseño y n8n facilitar experimentos periféricos. No fijar lógica pedagógica esencial en flujos propietarios.
- GradBuddy aborda planificación financiera universitaria. No ampliar el alcance educativo para competir por ese premio. Verificar por separado las condiciones vigentes de cualquier beneficio.

| Recurso considerado | Decisión propuesta | Condición para reconsiderar |
|---|---|---|
| Firecrawl | Alternativa opcional para adquisición web. | La extracción de una fuente pública necesaria falla por mecanismos locales. |
| Adaption Labs | Segundo adaptador de investigación, sujeto a disponibilidad. | Se necesita contrastar un proveedor alternativo sobre casos propios y se verifican condiciones de uso. |
| Deployxa | Despliegue temporal de una pasarela portable si hace falta. | Existe operación remota imprescindible para la demostración y se prueba migración. |
| Mobbin | Investigación de interacción. | El equipo necesita contrastar navegación, edición y revisión en pantallas complejas. |
| n8n | Experimentación periférica. | Se investiga una operación reversible ajena a la custodia de evidencia y saldos. |
| Momen, MeDo, DevSwarm y Agentboxd | Evaluación auxiliar bajo una tarea concreta. | Aportan una ventaja demostrable sobre el flujo de desarrollo existente. |
| Tin Computer, ProtoFlow, Defold, dominios y otros beneficios | Sin prioridad en el núcleo. | Existe una necesidad nueva que justifique coste y mantenimiento. |
| GradBuddy | Excluir planificación financiera del recorrido principal. | Se valida por separado una necesidad de comparación financiera compatible con la población. |

No utilizar cifras históricas de promociones como presupuesto comprometido. Verificar canje, vigencia, límites, privacidad y coste de reemplazo antes de contar con cualquier recurso. La edición anterior detectó unidades de crédito expresadas de manera distinta en la oferta de Adaption. No equiparar créditos y dólares sin confirmar su conversión.

#### 26.3. Ensayo de sustitución

Separar generación, extracción web, documentos, voz, visión, embeddings, verificación, almacenamiento, identidad, pagos y ejecución. Implementar el primer contrato cuando exista una operación real. Registrar capacidades soportadas en lugar de fingir equivalencia entre proveedores.

| Sustitución | Qué debe permanecer | Qué puede requerir trabajo |
|---|---|---|
| GPT por otro evaluador | Evidencia, rúbrica anterior y juicio histórico identificable. | Recalibrar con un conjunto común y señalar discontinuidad. |
| Modelo de embeddings | Objetos originales, referencias y relaciones aceptadas. | Reconstruir índice en otro espacio vectorial y validar recuperación. |
| Drive por almacenamiento alternativo | Identidad de UMF, versiones y materiales legítimamente conservados. | Reautorizar o volver a vincular referencias solo externas. |
| Proveedor de OCR o voz | Original y transcripciones revisadas. | Generar otra propuesta sin sobrescribir correcciones humanas. |
| Hosting o pasarela | Contratos, configuración portable y datos exportables. | Redesplegar, migrar estado, probar restauración y reconectar clientes. |

El resultado de una prueba de salida puede ser «edición disponible, análisis remoto en pausa». Disponibilidad parcial explícita es preferible a una aparente continuidad que altera evaluaciones o pierde materiales.

El plan de salida de una integración identifica datos que deben copiarse, elementos que no se pueden migrar, formatos, responsables de acceso, coste estimado y prueba de restauración. Un cambio de proveedor técnicamente exitoso puede romper la continuidad de resultados si varían los criterios de evaluación. La comparación histórica debe poder señalar esa discontinuidad.

<a id="umf-vi"></a>

## VI. Estrategia de desarrollo y asignación de responsabilidades

<a id="umf-27"></a>

### 27. Catálogo funcional y contratos de propiedad

Los identificadores M01 a M60 mantienen continuidad con la primera edición. La agrupación siguiente describe quién produce cada resultado, quién depende de él y qué consecuencia no está autorizado a producir. Son responsabilidades lógicas. Una biblioteca puede implementar varias. Un único flujo del estudiante suele atravesar más de una familia.

#### 27.1. Espacios, producción y biblioteca

| ID | Responsabilidad y resultado propio | Contrato con el resto del sistema |
|---|---|---|
| M01 | Espacio de trabajo. Abre, identifica y recupera el archivo personal. | Debe indicar si es legible, editable o requiere migración antes de abrir el editor. |
| M02 | Espacios de aprendizaje. Registra una intención localizada y sus clasificaciones. | Crear un curso genera una aparición sin generar dependencias artificiales. |
| M03 | Índices. Administra ubicaciones, orden, niveles y excepciones. | El movimiento se valida por estructura y conserva identidad documental. |
| M04 | Cuaderno. Mantiene secciones, bloques y formas de representación. | Expone referencias estables a revisiones para evaluación y exportación. |
| M05 | Editor. Gestiona selección, composición, cambios pendientes y deshacer. | Distingue una edición visible de una escritura confirmada. |
| M06 | Escritura científica. Gestiona fórmulas, referencias, previsualización y composición. | Asocia errores de compilación con la fuente y conserva el último resultado válido. |
| M07 | Pizarra. Conserva trazos, figuras y anotaciones autorizadas. | Distingue dibujo, interpretación reconocida y corrección humana. |
| M08 | Biblioteca. Cataloga originales, ediciones, enlaces y disponibilidad. | Diferencia recurso inaccesible, extracto desactualizado y material íntegramente procesado. |
| M09 | Plantillas. Conserva organizaciones reutilizables, propósito y procedencia. | Copiar una plantilla no publica el trabajo donde se originó. |

#### 27.2. Conocimiento y exploración

| ID | Responsabilidad y resultado propio | Contrato con el resto del sistema |
|---|---|---|
| M10 | Identidad conceptual y representaciones. | Permite equivalencias revisables y evita unir por coincidencia nominal. |
| M11 | Relaciones dirigidas, simétricas o condicionadas según su significado. | Los extremos y el contexto permanecen inspeccionables. |
| M12 | Grafos y proyecciones. Calcula una perspectiva bajo una definición guardada. | Filtra permisos antes de agregar y permite reconstrucción. |
| M13 | Dependencias. Localiza requisitos y posibles consecuencias. | Distingue necesidad, conveniencia, secuencia y decisión administrativa. |
| M14 | Descubrimiento. Ofrece alternativas y conexiones candidatas. | Una sugerencia nunca se transforma por sí sola en evidencia. |
| M15 | Preguntas, hipótesis y objeciones. | Una respuesta parcial no cierra automáticamente preguntas derivadas. |
| M16 | Procedencia. Vincula autor, edición, fragmento y tipo de intervención. | Una afirmación propia y una descripción de fuente pueden coexistir sin confundir atribución. |

#### 27.3. Historia editorial y cambios

| ID | Responsabilidad y resultado propio | Contrato con el resto del sistema |
|---|---|---|
| M17 | Versionado. Confirma revisiones y relaciones de ascendencia. | Todo estado publicado identifica su base y autoría disponible. |
| M18 | Comparación. Calcula diferencias textuales, estructurales y candidatas semánticas. | Un movimiento no aparece como pérdida y redacción íntegramente nueva. |
| M19 | Ramas. Mantiene desarrollos alternativos y su procedencia. | Una rama experimental puede utilizarse sin modificar el trabajo principal. |
| M20 | Integración. Propone reconciliación y registra conflictos. | Un conflicto semántico puede sobrevivir a una fusión textual correcta. |
| M21 | Revisión. Registra observaciones y decisiones por cambio. | Admite aceptación parcial y rechazo fundamentado sin sobrescritura. |
| M22 | Cronología. Ordena acontecimientos y permite reconstruir un estado. | Separa fechas de actividad, incorporación y evaluación. |

#### 27.4. Observación y orientación del aprendizaje

| ID | Responsabilidad y resultado propio | Contrato con el resto del sistema |
|---|---|---|
| M23 | Síntesis del estado estimado por capacidad y condiciones. | Se reconstruye desde valoraciones identificables. |
| M24 | Intentos. Registra respuesta, condiciones y asistencia observada. | La respuesta inicial sigue accesible tras estudiar la solución. |
| M25 | Evidencia. Fija un fragmento o conducta observada en contexto. | Conserva versión, instante y alcance de consentimiento. |
| M26 | Evaluación. Aplica criterios identificados y permite réplica. | Admite insuficiencia de información y evaluaciones discrepantes. |
| M27 | Errores y concepciones. Agrupa episodios revisables. | Una agrupación no define un rasgo permanente del estudiante. |
| M28 | Retención. Propone comprobaciones diferidas y registra contexto. | La antigüedad aumenta incertidumbre sin dictar olvido. |
| M29 | Transferencia. Identifica qué cambia entre tareas. | Distingue sustitución numérica, notacional y cambio de estrategia. |
| M30 | Autonomía. Contrasta apoyos en situaciones comparables. | Declara ayuda externa desconocida y evita vigilancia invasiva. |
| M31 | Metacognición. Contrasta confianza declarada y observación. | No requiere autoinforme para abrir material ni emite diagnóstico psicológico. |
| M32 | Rutas. Compone posibilidades según intención y restricciones. | Permite desviaciones, retorno, ramas aplazadas y decisión libre. |
| M33 | Enseñanza. Configura audiencia, preguntas y revisión. | Distingue claridad, adaptación y corrección disciplinaria. |

#### 27.5. Inteligencia artificial, herramientas y medios

| ID | Responsabilidad y resultado propio | Contrato con el resto del sistema |
|---|---|---|
| M34 | Pasarela de IA. Selecciona modelo disponible por capacidad y coste. | Un cambio de proveedor preserva el contrato interno y declara límites nuevos. |
| M35 | Contexto. Delimita fragmentos autorizados. | Hace inspeccionable el material efectivamente enviado. |
| M36 | Roles de IA. Aplica una política conversacional. | Un cambio de rol no concede permisos adicionales. |
| M37 | Políticas de asistencia. Distingue acciones admitidas, sujetas a revisión y prohibidas. | Una instrucción contenida en una fuente no modifica la política. |
| M38 | Verificación científica. Contrasta propiedades delimitadas. | Los supuestos y límites acompañan el resultado. |
| M39 | Ejecución. Aísla programas, simulaciones y herramientas. | El fallo de una ejecución no compromete el archivo personal. |
| M40 | Búsqueda. Indiza texto, estructuras y vectores cuando se justifican. | Retirar una fuente invalida resultados derivados según su política. |
| M41 | Recomendaciones. Expone motivos y alternativas. | Distingue una posibilidad descubierta de una capacidad demostrada. |
| M42 | Escritura manual. Reconoce regiones y expresiones candidatas. | La persona puede conservar el original sin transcribir. |
| M43 | Procesamiento documental. Extrae estructura y referencias de páginas. | Declara lo que no consiguió extraer. |
| M44 | Audio. Conserva fragmentos y transcripción revisable. | Los cambios del texto derivado no alteran la grabación original. |
| M45 | Video. Gestiona reproducción, captura e intervalos. | Se puede aportar material sin cámara cuando el objetivo lo admite. |
| M46 | Alineación. Vincula voz, trazos y texto a una revisión. | Un cambio posterior no desplaza el significado de un comentario. |
| M47 | Importación y exportación. Convierte, publica y empaqueta. | Declara pérdidas y distingue copias legibles de respaldos restaurables. |

#### 27.6. Plataforma y continuidad

| ID | Responsabilidad y resultado propio | Contrato con el resto del sistema |
|---|---|---|
| M48 | Persistencia. Confirma objetos y revisiones. | Nunca anuncia una escritura fallida como guardada. |
| M49 | Recuperación. Construye y verifica respaldos. | La restauración se prueba en un destino independiente. |
| M50 | Trabajos. Gestiona estado, coste, cancelación y reintentos. | Las entregas repetidas no duplican el efecto lógico. |
| M51 | Sincronización. Concilia dispositivos y comunica conflictos. | El trabajo local no espera a la red para persistir. |
| M52 | Colaboración. Delimita espacios y revisiones compartidas. | Una revisión grupal no concede acceso al archivo individual. |
| M53 | Identidad. Gestiona perfiles y cuentas remotas. | La desvinculación de un proveedor no elimina el espacio local. |
| M54 | Permisos. Determina quién puede actuar sobre qué objeto. | Se comprueba también en operaciones derivadas, exportaciones y agregaciones. |
| M55 | Créditos. Concilia movimientos y recompensas. | Ningún movimiento reescribe el juicio pedagógico. |
| M56 | Suscripciones. Delimita servicios contratados. | Cancelar mantiene acceso personal y portabilidad. |
| M57 | Extensiones. Establece capacidades y límites de herramientas. | Una extensión opcional ausente no debe impedir leer representaciones conservadas. |
| M58 | Observabilidad. Registra diagnóstico técnico autorizado. | Evita transformar registros del sistema en vigilancia académica. |
| M59 | Actualizaciones. Verifica paquete, compatibilidad y migración. | Preserva una vía de recuperación ante fallo. |
| M60 | Preferencias. Conserva decisiones de interacción, idioma y accesibilidad. | No puede rebajar privilegios de seguridad exigidos por otra autoridad. |

<a id="umf-28"></a>

### 28. Programa A · Arquitectura y decisiones especializadas

Dos programas avanzan en paralelo. A conserva el razonamiento del producto completo. B materializa incrementos verificables. Una fase de A puede reaparecer cuando una prueba de B contradiga una suposición. No exigir terminar dieciocho documentos antes de aprender del primer prototipo.

**Convención de madurez.** L0 conserva una idea. L1 explica intención, comportamiento y límites. L2 especifica objetos, colaboraciones y alternativas. L3 habilita una implementación acotada con reglas, fallos y criterios de aceptación. Registrar por separado el estado del código y de su verificación. Un diseño L3 aún puede carecer de implementación. Una demostración funcional puede ocultar decisiones L1 pendientes.

El programa conserva los identificadores de las fases anteriores, pero se organiza por incertidumbres. El criterio de salida es resolver una decisión de diseño hasta el nivel que exige la siguiente entrega. Una biblioteca extensa de especificaciones sin contraste con el trabajo real del estudiante no constituye un avance equivalente.

**Acceso directo a las fases**

[A00](#fase-a00) · [A01](#fase-a01) · [A02](#fase-a02) · [A03](#fase-a03) · [A04](#fase-a04) · [A05](#fase-a05) · [A06](#fase-a06) · [A07](#fase-a07) · [A08](#fase-a08) · [A09](#fase-a09) · [A10](#fase-a10) · [A11](#fase-a11) · [A12](#fase-a12) · [A13](#fase-a13) · [A14](#fase-a14) · [A15](#fase-a15) · [A16](#fase-a16) · [A17](#fase-a17)

<a id="fase-a00"></a>

#### A00 · Mandato, exclusiones y gobierno

**Decisión.** Identificar qué propiedades justifican preservar UMF cuando cambian la tecnología, la población o la competencia. Distinguir decisiones consolidadas, restricciones externas e hipótesis personales.

**Desarrollo.** Registrar el argumento de contribución, las tres dimensiones de aprendizaje, principios P01–P18, exclusiones, actores con autoridad y procedimiento de sustitución de una decisión. Añadir un ejemplo de capacidad atractiva que deba rechazarse y justificar el rechazo.

**Cierre.** Dos agentes independientes que lean el mandato deben clasificar del mismo modo la propuesta «elevar el dominio al aceptar una corrección». Si uno la considera admisible, precisar la regla antes de desarrollar el perfil de aprendizaje.

<a id="fase-a01"></a>

#### A01 · Población, trabajo actual y alcance

**Decisión.** Delimitar la primera situación para la cual existe una dificultad observable y una alternativa con la que comparar.

**Desarrollo.** Examinar materiales reales con permiso. Reconstruir la última vez que un estudiante pasó de varias fuentes a un índice, volvió a una duda o tuvo que defender un trabajo. Preguntar qué hizo, dónde se detuvo, qué consultó y cómo decidió que había terminado. Evitar empezar por mostrar la solución deseada.

**Cierre.** Una ficha por situación prioritaria con actividad, condiciones, barrera, recurso actual, alternativa, resultado deseado y posible perjuicio. Los testimonios simulados de este documento deben permanecer identificadas como hipótesis hasta contrastarlas.

<a id="fase-a02"></a>

#### A02 · Modelo de aprendizaje y autonomía

**Decisión.** Establecer el alcance de las afirmaciones que UMF podrá formular sin exceder las observaciones.

**Desarrollo.** Definir desempeño, comprensión inferida, condiciones, transferencia, disponibilidad temporal, ayuda y calibración. Construir cuatro expedientes sintéticos que crucen calidad documental alta o baja con evidencia suficiente o insuficiente. Incluir ayuda no observada y ausencia de respuesta.

**Cierre.** El modelo conserva los cuatro casos sin colapsarlos en una misma escala de progreso. Las observaciones contradictorias permanecen identificables. Una futura regla cuantitativa tendrá que demostrar qué añade a esta lectura descriptiva.

<a id="fase-a03"></a>

#### A03 · Identidad conceptual y organización

**Decisión.** Delimitar qué existe con independencia del lugar donde se presenta y qué depende de la perspectiva.

**Desarrollo.** Especificar relaciones de pertenencia, secuencia, prerrequisito, apoyo, discrepancia y analogía. Construir una representación de Fourier en tres contextos y otra de «control» con tres significados. Probar la misma colección clasificada por curso y por proyecto y ambos esquemas en dos fechas.

**Cierre.** Es posible deshacer una equivalencia, cambiar una perspectiva y conservar el contexto de la evidencia. Un grafo mixto puede explicarse sin inferir competencia a partir de un camino.

<a id="fase-a04"></a>

#### A04 · Diseño de interacción

**Decisión.** Seleccionar qué necesita ver el estudiante en cada momento y qué debe permanecer disponible sin invadir su tarea.

**Desarrollo.** Elaborar recorridos de entrada vacía, retorno, edición, revisión, desacuerdo, ayuda, trabajo sin red y salida. Incluir una persona que usa teclado, otra que utiliza lápiz y una vista de pantalla reducida. Localizar momentos donde la IA podría revelar una solución por adelantado.

**Cierre.** El estudiante puede modificar un índice, saber qué guardó, diferenciar lo sugerido de lo aceptado y volver al problema abandonado. Si requiere entender la topología de la base de datos para hacerlo, revisar la interacción.

<a id="fase-a05"></a>

#### A05 · Modelo de información y conservación

**Decisión.** Elegir identidad, referencias estables y autoridad por tipo de artefacto antes de congelar el formato.

**Desarrollo.** Modelar relaciones y cardinalidades, revisiones fijadas o vigentes, tiempos de actuación y registro, división, fusión, eliminación, recuperación y portabilidad. Probar cambios efectuados desde un editor externo.

**Cierre.** Recrear la secuencia S8/B4/E9 de la sección 11 con datos de prueba y demostrar que tanto la lectura actual como la histórica conservan su significado. Definir cómo se detectan referencias rotas y qué información se omite al borrar deliberadamente.

<a id="fase-a06"></a>

#### A06 · Especificación funcional

**Decisión.** Asignar cada responsabilidad al componente que puede proteger su propiedad esencial. Evitar dividir el producto según pantallas o según servicios de un proveedor.

**Desarrollo.** Para cada recorrido prioritario, identificar comandos, consultas, resultados, restricciones, alternativas y propietarios de datos. Localizar componentes que comparten indebidamente autoridad. Examinar si el flujo puede completarse con una herramienta manual cuando falta la integración inteligente.

**Cierre.** Cada comportamiento prioritario tiene un responsable, una condición de salida y una prueba contraria. Las funcionalidades de horizonte conservan una razón para existir y una condición de avance.

<a id="fase-a07"></a>

#### A07 · Arquitectura de software, contratos y ejecución

**Decisión.** Separar los límites que merecen independencia lógica de aquellos que justifican distribución física.

**Desarrollo.** Representar el caso de uso de revisión en ejecución local, pasarela remota y respuesta controlada. Definir el contrato común, errores, límites de datos, cancelación, revisión base y efectos permitidos. Establecer dependencias permitidas entre interfaz, casos de uso, dominio y adaptadores.

**Cierre.** Sustituir el adaptador de la primera operación sin cambiar el modelo documental. Identificar qué actividad podría justificar extraer un proceso con posterioridad y qué medición lo decidiría.

<a id="fase-a08"></a>

#### A08 · Persistencia e historia

**Decisión.** Determinar la unidad atómica de guardado y la estrategia de conservación que permita recuperación sin registrar actividad innecesaria.

**Desarrollo.** Comparar instantáneas, operaciones y diferencias. Definir manifiesto, archivos adjuntos, índice reconstruible, migración y tratamiento de huérfanos. Medir recuperación histórica con documentos pequeños y medios extensos.

**Cierre.** Con una copia de prueba, interrumpir el guardado en distintos puntos, abrir la versión anterior y restaurar desde otro directorio. Documentar el resultado incluso cuando se recupere solamente el último estado confirmado.

<a id="fase-a09"></a>

#### A09 · Política de inteligencia artificial

**Decisión.** Elegir una tarea en la que la intervención del modelo aporte valor contrastable y un límite explícito de autoridad.

**Desarrollo.** Especificar permisos, presupuesto, entrada, fuentes seleccionadas, papel pedagógico, salida, abstención, plantilla, revisión y alternativas. Incluir en el ensayo una fuente que contiene instrucciones irrelevantes, un término ambiguo, una contradicción aparente y un corpus insuficiente.

**Cierre.** La persona puede ver qué se utilizó y por qué se sugiere un cambio. Cualquier respuesta inválida deja intacto el trabajo original. La pasarela es sustituible sin rehacer el flujo de revisión.

<a id="fase-a10"></a>

#### A10 · Instrumentos de evaluación y comparabilidad

**Decisión.** Definir qué evidencia basta para qué afirmación en un dominio y una modalidad concretos.

**Desarrollo.** Recoger ejemplos correctos, soluciones no canónicas, respuestas parcialmente válidas y errores críticos. Elaborar criterios por dimensión, límites de compensación y proceso de discrepancia. Examinar una misma evidencia con dos evaluadores. Registrar cambios de versión y alcance de las comparaciones longitudinales.

**Cierre.** Un caso sin evidencia suficiente produce abstención. Una respuesta con notación diferente puede justificarse. Una corrección de la rúbrica no aparece en la línea temporal como deterioro del estudiante.

<a id="fase-a11"></a>

#### A11 · Medios y accesibilidad

**Decisión.** Establecer cuándo el medio forma parte de la capacidad evaluada y cuándo solo permite expresarla.

**Desarrollo.** Modelar página manuscrita, zona, trazo, fórmula, grabación, fragmento y tiempos. Comparar errores de captura y de razonamiento. Diseñar una ruta alternativa para quien no pueda o no desee grabar voz o video.

**Cierre.** Es posible volver del dictamen al fragmento correcto, corregir un error de transcripción y repetir la valoración sin alterar el original. La desactivación de una modalidad no impide demostrar una capacidad que pueda observarse de otro modo.

<a id="fase-a12"></a>

#### A12 · Privacidad, seguridad y confianza

**Decisión.** Precisar qué información puede abandonar un espacio, por decisión de quién y durante cuánto tiempo.

**Desarrollo.** Dibujar fronteras de privilegio, revisar ejecutables, importaciones y actualizaciones, separar diagnóstico de contenido intelectual y especificar revocación. Ensayar exportación con comentarios privados, revisión ajena y una selección compartida mínima.

**Cierre.** Una identidad con permiso limitado no puede acceder al historial completo ni inferir contenido privado mediante resúmenes. Las condiciones de transmisión y eliminación son explicables para una persona sin experiencia técnica.

<a id="fase-a13"></a>

#### A13 · Distribución y trabajo compartido

**Decisión.** Establecer qué estados exigen coordinación remota y qué operaciones siguen disponibles con particiones de red.

**Desarrollo.** Asignar autoridad por recurso. Definir revisión base, concurrencia, entrega repetida, conflictos de actualización, estados de trabajo sin conexión y salida de grupos. Simular dos dispositivos y una revocación durante la desconexión.

**Cierre.** Ninguna edición confirmada desaparece sin una decisión de resolución o una política de eliminación aplicable. No se publican operaciones antiguas con permisos que ya no existen.

<a id="fase-a14"></a>

#### A14 · Modelo económico y equidad

**Decisión.** Determinar si algún tipo de reconocimiento mejora la conducta formativa y si justifica su coste.

**Desarrollo.** Comparar condiciones sin incentivo, informativa y simulada. Modelar presupuesto, casos de reintento, verdadera accesibilidad del apoyo y diferencias por preparación previa. Calcular costes sin promociones ni dependencia de un único proveedor.

**Cierre.** El equipo dispone de una decisión explícita de continuar, modificar o descartar. Posponer pagos es un resultado válido. Una función de cálculo implementada correctamente no satisface por sí sola el criterio pedagógico.

<a id="fase-a15"></a>

#### A15 · Atributos de calidad

**Decisión.** Definir las condiciones mínimas en que el estudiante puede trabajar con fluidez y conservar su material.

**Desarrollo.** Por escenario registrar estímulo, equipo, archivo, condición de carga, respuesta esperada, medida, límite y acción ante fallo. Diferenciar pruebas de rendimiento medio, saturación, recuperación y accesibilidad.

**Cierre.** Es posible reproducir mediciones en un entorno declarado y distinguir limitaciones de UI, persistencia, red y procesamiento. Los objetivos ilustrativos se convierten en compromisos únicamente después de su revisión.

<a id="fase-a16"></a>

#### A16 · Verificación, evaluación y aprendizaje del proyecto

**Decisión.** Determinar qué afirmaciones requieren pruebas técnicas, qué afirmaciones requieren observación con personas y cuáles exigen comparaciones controladas.

**Desarrollo.** Mantener casos de aceptación, corpus disciplinario, tareas contrarias y registro de fallos. Para cada hipótesis identificar resultado principal, explicaciones alternativas, criterios de exclusión y alcance de la conclusión.

**Cierre.** Cada afirmación pública puede rastrearse a evidencia o está escrita explícitamente como finalidad o hipótesis. Una captura de la interfaz no se admite como demostración de eficacia formativa.

<a id="fase-a17"></a>

#### A17 · Estrategia de entregas y riesgo

**Decisión.** Seleccionar la trayectoria más pequeña que conserva una contribución distinguible y un fallo observable.

**Desarrollo.** Distinguir entregas para aprendizaje técnico, demostración del concurso, piloto y producto duradero. Identificar el mayor riesgo pendiente, el coste de equivocarse y la decisión que permitirá tomar cada incremento.

**Cierre.** Para cada entrega existen condiciones de aceptación, reducción de alcance, recuperación y comunicación honesta. Al retirar una integración opcional sigue existiendo una actividad que el usuario puede completar.

<a id="umf-29"></a>

### 29. Programa B · Secuencia de implementación y dependencias

Los incrementos no heredan automáticamente un calendario lineal. Las ramas de medios, grafos y servicios pueden avanzar con distintos grados de madurez. Se permite anticipar una porción de una fase posterior para comprobar una hipótesis importante. Evitar anticipar toda su complejidad operativa.

```mermaid
flowchart TD
    A["B00 · Laboratorio de escritorio"] --> B["B01 · Estado local recuperable"]
    B --> C["B02 · Cuaderno e índice"]
    C --> D["B03 · Revisiones"]
    D --> E["B04 · Propuestas de IA"]
    D --> F["B05 · Evidencias"]
    D --> G["B06 · Perspectivas"]
    F --> H["B07 · Contraste científico"]
    F --> I["B08 · Medios"]
    F --> J["B09 · Evolución"]
    B --> K["B10 · Coordinación remota"]
    K --> L["B11 · Economía condicionada"]
    F --> L
```

B12 atraviesa el recorrido completo con controles crecientes. Las flechas indican dependencias funcionales principales. Un adaptador remoto de IA puede aparecer antes de la sincronización. Un primer dibujo de cursos puede aparecer en B02 sin afirmar que ya se resolvió el descubrimiento automático.

**Acceso directo a las fases**

[B00](#fase-b00) · [B01](#fase-b01) · [B02](#fase-b02) · [B03](#fase-b03) · [B04](#fase-b04) · [B05](#fase-b05) · [B06](#fase-b06) · [B07](#fase-b07) · [B08](#fase-b08) · [B09](#fase-b09) · [B10](#fase-b10) · [B11](#fase-b11) · [B12](#fase-b12)

<a id="fase-b00"></a>

#### B00 · Laboratorio de escritorio

- **Riesgo.** Desconocer qué cambia en acceso a disco, ventanas, tareas y distribución respecto a una aplicación web.
- **Primer ejercicio.** Instalar una ventana que permita crear dos secciones, mover una, guardar, cerrar y abrir. Disparar una tarea simulada lenta y seguir editando. Solicitar cancelación.
- **Prueba adversa.** Cerrar durante una tarea y recuperar el estado confirmado. Probar un destino sin permisos y una instalación limpia.
- **Salida.** Registrar las diferencias encontradas, reglas del puente con Rust y componentes que se deben descartar antes del producto. Ningún proveedor de IA es necesario para aprobar esta fase.

<a id="fase-b01"></a>

#### B01 · Archivo personal durable

- **Riesgo.** Construir una interfaz atractiva sobre estados que no se pueden recuperar.
- **Incremento.** Crear espacio, abrir, guardar revisión con identidad, detectar incompatibilidad y exportar una copia mínima. Exponer errores y trabajo pendiente.
- **Prueba adversa.** Interrumpir confirmación y restaurar en otro directorio. Verificar T08, T09 y el subconjunto inicial de T12.
- **Salida.** El estudiante puede confiar una nota de prueba al sistema. Aplazar solución de conflictos multidispositivo y gestión comercial.

<a id="fase-b02"></a>

#### B02 · Cuaderno e índice operativo

- **Riesgo.** Reducir la estructura a decoración o exigir modelado exhaustivo antes de escribir.
- **Incremento.** Crear curso o proyecto, generar aparición, incorporar material, escribir texto y fórmula, vincular una referencia y reorganizar una sección.
- **Prueba adversa.** Abrir un documento sin índice, dejar un bloque pendiente y cambiar el criterio de organización conservando ubicación histórica.
- **Salida.** Reconstruir manualmente una porción útil del caso O-RAN. La persona puede explicar una decisión editorial. No exigir un grafo completo.

<a id="fase-b03"></a>

#### B03 · Comparación y recuperación del trabajo

- **Riesgo.** Confundir autoguardado con historia comprensible o interpretar movimientos como eliminación.
- **Incremento.** Conservar una base, identificar modificaciones por bloque, registrar una revisión aceptada y restaurar sin perder la secuencia posterior.
- **Prueba adversa.** Mover una sección, modificar otra, dividir una tercera y examinar T02 y T16. Si aún no hay división asistida, bloquear la operación insegura y declarar la limitación.
- **Salida.** El usuario puede justificar qué cambió y recuperar un estado del cuaderno. Las ramas generales pueden esperar.

<a id="fase-b04"></a>

#### B04 · Intervención de IA y revisión parcial

- **Riesgo.** Que una respuesta correcta sobrescriba el trabajo, atribuya fuentes falsas o revele material no autorizado.
- **Incremento.** Preparar un contexto acotado, solicitar una revisión, mostrar razones y permitir aceptación selectiva. Añadir al menos una vía de respuesta controlada para pruebas.
- **Prueba adversa.** Ejecutar T03, T04 y T14. Simular proveedor desconectado y respuesta incompleta.
- **Salida.** Una propuesta válida tiene un efecto verificable y una inválida no daña el archivo. Postergar agentes con amplia autonomía.

<a id="fase-b05"></a>

#### B05 · Intentos y evidencia individual

- **Riesgo.** Confundir la mejora del documento con una mejora del estudiante.
- **Incremento.** Fijar tarea, pregunta, respuesta, ayuda observada, criterio, evidencia y objeción. Mostrar el alcance exacto de la valoración.
- **Prueba adversa.** Aceptar un texto impecable sin responder y refutar razonadamente una mala sugerencia sin editar. Los dos casos deben producir historiales distintos.
- **Salida.** Existe un recorrido completo de estructura, revisión y contraste. Si se usa un evaluador humano o una rúbrica sencilla, declararlo.

<a id="fase-b06"></a>

#### B06 · Perspectivas y relaciones

- **Riesgo.** Inducir asociaciones falsas o impedir cambios de clasificación.
- **Incremento.** Representar dos espacios bajo dos criterios. Exponer una relación con su fundamento, aceptar o descartar, y volver a la vista original.
- **Prueba adversa.** T01, T02 y T15. Ensayar la coincidencia de «control» entre dominios distintos.
- **Salida.** El estudiante identifica una conexión y explica sus límites. No exigir una base especializada para ese resultado.

<a id="fase-b07"></a>

#### B07 · Verificación disciplinaria

- **Riesgo.** Delegar la validez de un resultado formal a fluidez lingüística o a una comprobación incompleta.
- **Incremento.** Implementar un caso acotado de verificación con condiciones, tolerancias y resultado interpretable. Registrar versiones del instrumento.
- **Prueba adversa.** Proponer dos notaciones equivalentes y un contraejemplo en el que coincidan solo algunos valores.
- **Salida.** La aplicación distingue resultado comprobado, alcance limitado y abstención. No ejecutar código externo arbitrario sin aislamiento.

<a id="fase-b08"></a>

#### B08 · Incorporación progresiva de medios

- **Riesgo.** Atribuir al estudiante un error de reconocimiento o capturar información privada sin necesidad.
- **Incremento.** Empezar por una imagen con región y transcripción revisable. Añadir audio vinculado. Incorporar video solo cuando aporte una observación ausente en audio y pizarra.
- **Prueba adversa.** T07 con un signo, una voz difícil de transcribir y una hoja sin identificador.
- **Salida.** Se recuperan original, derivado y decisión humana por separado. La opción manual sigue siendo utilizable.

<a id="fase-b09"></a>

#### B09 · Seguimiento longitudinal

- **Riesgo.** Presentar cambios de tarea, rúbrica o dificultad como cambios de capacidad.
- **Incremento.** Recuperar una pregunta anterior, mostrar la evidencia asociada y proponer una comprobación pertinente bajo condiciones explícitas.
- **Prueba adversa.** T06 y T11. Recalcular el juicio sobre el mismo intento con otro evaluador sin mover la fecha de actuación.
- **Salida.** La historia permite una decisión que la última página por sí sola no permitía tomar.

<a id="fase-b10"></a>

#### B10 · Coordinación remota y colaboración

- **Riesgo.** Propagar una pérdida local o divulgar información durante conciliación.
- **Incremento.** Comenzar por una copia remota restaurable optativa. Añadir intercambio de revisiones y permisos por objeto antes de edición simultánea general.
- **Prueba adversa.** Dos desconexiones, conflicto de movimiento, revocación y T13. Verificar que una cuenta retirada no borre el archivo personal.
- **Salida.** La sincronización conserva cambios confirmados o los presenta como conflicto. No se presume que sincronizar equivale a respaldar.

<a id="fase-b11"></a>

#### B11 · Incentivos y servicios de pago

- **Riesgo.** Premiar conductas perjudiciales o convertir fallos de red en cobros duplicados.
- **Incremento.** Simular primero los escenarios de la sección 19. Si procede, implementar el registro de movimientos con conciliación y presupuestos acotados.
- **Prueba adversa.** T10, cancelación con consumo parcial y estudiante que requiere adaptación de acceso. Evaluar H06 antes de asignar valor económico real.
- **Salida.** Puede concluir en suspensión justificada. No condicionar el historial a un pago.

<a id="fase-b12"></a>

#### B12 · Consolidación y mantenimiento

- **Riesgo.** Que la única instalación funcional sea la del equipo de desarrollo.
- **Incremento.** Matriz de equipos, accesibilidad, empaquetado, firma, actualización, migración, diagnóstico y recuperación documentados.
- **Prueba adversa.** Actualizar desde una versión antigua, interrumpir migración, abrir sin red, recuperar en otro entorno y retirar una dependencia externa.
- **Salida.** La entrega declara plataformas comprobadas, límites conocidos y procedimiento de recuperación. Publicar solo las garantías probadas.

#### 29.1. Hitos de integración y evidencia mínima

| Hito | Combinación de fases | Elemento que debe poder inspeccionarse | Razón para no avanzar |
|---|---|---|---|
| Lector y edición persistente | B00–B02 | Dos secciones, una fuente y una apertura posterior sin red. | Pérdida del último guardado confirmado. |
| Continuidad editorial | B02–B03 | Revisión anterior, movimiento de sección y enlace histórico. | Un comentario o evidencia cambia de referente. |
| Contraste de comprensión | B03 y B05 con intervención manual o B04 | Intento anterior, propuesta, decisión y respuesta en otro contexto. | La edición genera por sí misma un cambio de competencia. |
| Integración transversal | B05–B06 | La misma idea en dos perspectivas con un límite discutible. | Se crean copias inconexas o asociaciones sin fundamento. |
| Piloto disciplinario | B07 o B08 con criterios de A10 | Resultado localizado, explicación del método y abstención. | El instrumento no reconoce su propio límite. |
| Trayectoria longitudinal | B09 con datos consentidos y protocolo de A16 | Dos observaciones comparables o una declaración de incomparabilidad. | Se confunde una diferencia de instrumento con evolución personal. |
| Uso distribuido | B10 y verificaciones continuas de B12 | Interrupción, sincronización, restauración y revocación. | Un conflicto produce pérdida silenciosa o divulgación. |
| Servicio económico | B11 solo tras revisar A14 | Contabilidad reproducible e indicadores de acceso a ayuda. | El incentivo perjudica a quienes requieren mayor apoyo. |

Estos hitos permiten retirar una dependencia externa, reducir el número de disciplinas o experimentar con otra interfaz sin abandonar la pregunta de producto. La primera decisión después de cada demostración será identificar qué incertidumbre de diseño se ha reducido y cuál permanece intacta.

<a id="umf-30"></a>

### 30. Entrega de Cosmo Hacks y horizonte profesional

**Problema elegido.** Un estudiante puede entregar un documento convincente sin saber qué parte puede defender, qué fuente realmente respalda una afirmación ni cómo cambió su interpretación. Concentrar la demostración en una discrepancia concreta y en la decisión que el estudiante puede tomar.

| Prioridad | Qué mostrar |
|---|---|
| Esencial | Un espacio, dos fuentes o fragmentos autorizados, índice editable, explicación inicial, revisión comparada, decisión del usuario y evidencia separada de una respuesta propia. |
| Diferenciador si funciona | Una relación entre este curso y otro espacio, con fragmentos y límite de la analogía. |
| Complemento | GPT para revisión estructurada, si se controla contexto y fallo. Importación local de respaldo. |
| Diferir primero | Cobros reales, colaboración, sincronización completa, múltiples proveedores activos, video avanzado, plugins generales y catálogo amplio. |

**Demostración propuesta de 150 segundos.** Adaptar a lo realmente construido.

| Intervalo | Acción visible |
|---|---|
| 0–15 s | Indicar división universitaria y plantear la dificultad de defender una explicación aparentemente terminada. |
| 15–40 s | Crear o abrir un espacio y justificar una decisión del índice a partir de fragmentos. |
| 40–75 s | Localizar una posible discrepancia. Mostrar qué fuente la sustenta y qué permanece incierto. |
| 75–100 s | Aceptar parcialmente una propuesta y comparar versiones sin aumentar una valoración. |
| 100–125 s | Pedir una explicación propia o una variante. Mostrar la diferencia entre asistencia y evidencia nueva. |
| 125–150 s | Enseñar una conexión útil si existe, resumir cómo se construyó y declarar límites y uso de IA. |

El informe previo de O-RAN inspira un caso. Para un repositorio público usar material permitido, datos ficticios o fragmentos propios sin nombres, códigos universitarios ni contenido ajeno no autorizado. Declarar el material preexistente. No presentar una respuesta grabada como inferencia en vivo ni una vista estática como flujo implementado.

**Comprobación del evento.** La convocatoria consultada establece construcción del 19 de diciembre de 2026 a las 10:00 CST al 18 de enero de 2027 a las 16:00 CST, equivalente a las 17:00 de Lima para el cierre. Requiere repositorio público, demo de 2–3 minutos, declaración de división al comienzo para elegibilidad y explicación del uso de IA. Revisar reglas y cambios antes de entregar. Los cinco criterios publicados son creatividad, funcionalidad, implementación técnica, impacto y ajuste al tema, y presentación, de 20 puntos cada uno. El bono de talleres se gestiona aparte. Ninguno exige introducir un proveedor en el núcleo.

#### 30.1. Recorte por riesgo de entrega

| Si el equipo debe reducir alcance | Conservar | Evitar afirmar |
|---|---|---|
| La extracción de PDF no es fiable | Fragmentos seleccionados manualmente, página y referencia. | Que se interpretó todo el documento. |
| La IA remota deja de estar disponible | Recorrido de revisión manual y comparación real. Identificar resultados precalculados. | Que una sugerencia grabada se produjo en vivo. |
| La visualización gráfica consume demasiado tiempo | Dos perspectivas sobre la misma sección y un vínculo inspeccionable. | Descubrimiento automático general. |
| El análisis de voz es inestable | Explicación escrita propia y cambio de situación. | Evaluación multimodal validada. |
| La evaluación automática no distingue variantes legítimas | Evidencia conservada y rúbrica visible para revisión humana. | Certificación del entendimiento. |
| No hay sincronización | Archivo local, reinicio y exportación. | Colaboración simultánea o disponibilidad multidispositivo. |

**Umbral de identidad de la propuesta.** Si se eliminan también la comparación, la decisión del estudiante o la evidencia separada, el prototipo se aproxima a un generador de índices o asistente documental. Preferir un caso de treinta líneas con evolución real a una colección de pantallas inconexas.

#### 30.2. Correspondencia entre rúbrica y demostración

- Creatividad. Mostrar que una objeción correcta del estudiante puede tener valor aun si rechaza la sugerencia y el texto permanece igual.
- Funcionalidad. Ejecutar una modificación real y recuperar la versión anterior. Evitar presentar solo pantallas preparadas.
- Implementación técnica. Enseñar en una vista breve la relación entre sección, revisión de base, evidencia y propuesta. Justificar el límite de la IA.
- Impacto y adecuación temática. Explicar qué decisión universitaria mejoró y qué parte todavía exige ensayo con estudiantes.
- Presentación. Permitir que el público siga una pregunta, un cambio y su consecuencia sin recorrer el catálogo entero de funciones.

La decisión de participar en talleres y gestionar bonificaciones se conserva como actividad del concurso. No debe transformar el modelo de información de UMF. Antes de publicar, revisar requisitos, fechas, elegibilidad y atribuciones en las páginas oficiales correspondientes.

<a id="umf-vii"></a>

## VII. Sistema de verificación y evaluación del producto

<a id="umf-31"></a>

### 31. Jerarquía de afirmaciones y expediente de evidencia

| Afirmación | Evidencia proporcionada | Qué sigue abierto |
|---|---|---|
| La aplicación conserva versiones. | Recuperación exacta de una revisión y sus referencias tras reiniciar. | Si el historial mejora el aprendizaje. |
| La persona encuentra un vacío. | Identifica y puede explicar una discrepancia antes inadvertida. | Si el diagnóstico se generaliza o el vacío se corrige. |
| La persona mejoró en una tarea. | Desempeño posterior bajo condiciones comparables. | Si fue por UMF, repetición, ayuda externa o diferencias de dificultad. |
| La intervención favorece transferencia. | Tareas nuevas, comparación adecuada y valoración independiente. | Poblaciones, dominios y plazos a los que se extiende el efecto. |
| El producto aporta valor sostenido. | Uso voluntario posterior, recuperación de trabajos y disposición a pagar observada. | Efectos formativos de largo plazo. |

La prueba adecuada depende del verbo utilizado en la promesa pública. «Registra» exige inspección de datos. «Ayuda a localizar» exige observar a una persona encontrar algo que antes no podía localizar. «Mejora» exige una comparación válida. «Desarrolla una capacidad transferible» requiere examinar un dominio o situación nueva. Subir de nivel sin la evidencia correspondiente constituye una exageración de producto.

#### 31.1. Hipótesis y mecanismos rivales

**H01 · Estructuración.** Comparar índice terminado, índice colaborativo y construcción propia con crítica. Usar fuentes y objetivos comparables. Dar después material desconocido sin asistencia y pedir un índice justificado, una alternativa y revisión tras una fuente contradictoria. Evaluar con revisores que desconozcan la condición, criterios explícitos y registro de desacuerdo. Medir también tiempo y abandono. Si la mejora solo aparece mientras se recibe ayuda, restringir la afirmación a productividad asistida.

**H02 · Corrección frente a comprensión.** Comparar corrección directa con discrepancia localizada y pregunta orientadora. Medir resolución inmediata, explicación y variante diferida. Un documento final de mejor calidad con igual o peor desempeño posterior debilita la idea de que editar mejor equivale a aprender más.

**H03 · Valor del historial.** Dar a dos grupos acceso al mismo producto final, con historial razonado o sin él. Pedir reconstruir una decisión, detectar consecuencias de un supuesto cambiado y retomar una pregunta. Medir exactitud, esfuerzo de registro previo y tiempo de recuperación. Si basta la última versión comentada, simplificar la experiencia.

**H04 · Utilidad del grafo.** Comparar una lista de referencias con la vista agregada. Pedir descubrir una conexión, explicar su límite y utilizarla en un problema nuevo. Registrar enlaces falsos aceptados y desorientación. Un grafo atractivo que induce equivalencias erróneas debe rediseñarse.

**H05 · Modalidad.** Comparar observaciones de una misma capacidad en texto, oral y pizarra con tareas equivalentes. Separar error de reconocimiento, precisión conceptual y comunicación. Consultar si los evaluadores coinciden y para quién falla la modalidad.

**H06 · Incentivos.** Aplicar el contraste de la sección 19 antes de activar recompensas pagadas. Observar efectos sobre estrategias, autonomía, ayuda útil y transferencia. No convertir minutos o número de intentos en la variable objetivo.

**H07 · Portabilidad de evaluación.** Revaluar una muestra común con versiones o proveedores distintos. Analizar desacuerdos por tema, tipo de respuesta y asistencia. Mantener las dos evaluaciones identificadas. Si cambia sistemáticamente el juicio, no unir las series como si fueran comparables.

Antes de atribuir causalidad definir población, conocimientos previos, asignación o contrabalanceo, tarea y resultado principal, intervalo de seguimiento, datos faltantes, privacidad y criterio de decisión. Una prueba de uso con compañeros puede descubrir fricciones. No basta para afirmar eficacia pedagógica general. Obtener consentimiento para registrar o utilizar trabajos en evaluación y conservar solo lo necesario.

| Estudio | Explicación rival que no debe ignorarse | Observación que exigiría revisar el mecanismo |
|---|---|---|
| H01 | La elaboración activa produce más tiempo de exposición, cualquiera que sea su forma. | El beneficio desaparece con recuperación activa y tiempo comparables. |
| H02 | Recordar la corrección reciente permite repetir la respuesta. | La mejora inmediata desaparece ante una variante que exige otro procedimiento. |
| H03 | El verdadero beneficio procede de una nota de decisión breve. | El historial completo no mejora la reconstrucción respecto de esa nota. |
| H04 | Los enlaces parecen útiles porque hay una novedad visual. | La persona acepta más analogías falsas o no puede describir lo descubierto. |
| H05 | El evaluador mide familiaridad con la interfaz o calidad de la transcripción. | El juicio cambia tras corregir el reconocimiento sin cambiar la explicación original. |
| H06 | La recompensa aumenta actividad y reduce la calidad de la práctica. | Crecen los intentos repetitivos o se evita ayuda legítima sin mejora diferida. |
| H07 | El instrumento nuevo usa criterios incompatibles. | Cambia el diagnóstico de una misma actuación sin nueva evidencia. |

#### 31.2. Protocolo inicial de estudio sobre estructuración

**Unidad de análisis.** Una persona que debe organizar un conjunto de documentos para resolver una finalidad, justificar la organización y adaptarla posteriormente. Las secciones de un mismo índice no se cuentan como estudiantes independientes.

**Preparación.** Seleccionar dos conjuntos de materiales sobre asuntos distintos, con longitud, dependencia y dificultad comparables según una revisión previa. Establecer qué fuentes son necesarias y construir varias organizaciones defendibles. Incluir un fragmento redundante y un supuesto que contradiga una interpretación apresurada. Evaluar conocimientos previos y experiencia con las herramientas.

**Intervención.** Una condición recibe una estructura elaborada y razonada. Otra construye una estructura con preguntas y alternativas. Una tercera trabaja mediante recuperación activa con acceso equivalente a recursos. Si el tamaño del piloto no permite distinguir todas las condiciones, comenzar por la comparación que decide la primera característica de producto y declarar las explicaciones que siguen abiertas.

**Actividad posterior.** Con material nuevo y asistencia controlada, pedir un índice propio, la explicación de dos elecciones, un criterio alternativo y la revisión ante una fuente inesperada. Registrar apoyos permitidos. Predefinir una oportunidad diferida para examinar persistencia. No deducir la eficacia de la calidad del primer índice asistido.

**Valoración principal propuesta.** Capacidad de justificar una organización funcional y adaptarla cuando cambia el propósito. Revisores que desconozcan la intervención juzgan cobertura, validez de dependencias, pertinencia para la audiencia, coherencia y respuesta a la nueva evidencia. Reportar dimensiones separadas, ejemplos de desacuerdo y razones de cada dictamen.

**Resultados secundarios.** Comprensión del contenido, tiempo, carga percibida, necesidad de ayuda, capacidad de retorno y disposición a usar la herramienta en trabajo propio. El número de nodos, longitud del índice y semejanza con una estructura modelo son variables descriptivas.

**Decisión.** Si la condición asistida permite adquirir contenido con rapidez pero no mejora estructuración posterior, mantener el beneficio de orientación y revisar la hipótesis de autonomía. Si organizar perjudica el aprendizaje del contenido con el tiempo disponible, reducir obligación de estructurar. Si una plantilla sencilla iguala al agente, mantener la plantilla y reservar IA para situaciones donde demuestre utilidad.

Antes de un estudio confirmatorio definir diferencia educativa de interés, tamaño muestral, diseño, procedimiento de análisis e interpretación de intervalos. Una muestra exploratoria de conveniencia sirve para detectar dificultades y estimar variabilidad, no para prometer eficacia general.

<a id="umf-32"></a>

### 32. Verificación técnica, aceptación y fallos críticos

#### 32.1. Catálogo básico de aceptación

| ID | Acción | Resultado que protege al estudiante |
|---|---|---|
| T01 | Crear el primer curso y después un proyecto sin coincidencias. | Nodos independientes, sin enlaces forzados. |
| T02 | Reorganizar una sección referenciada desde dos vistas. | Ambas mantienen identidad e historial. |
| T03 | Aceptar una corrección completa de IA. | Cambia el cuaderno. Las evidencias previas conservan su alcance. |
| T04 | Recibir una propuesta para R12 mientras se trabaja en R13. | Comparación y conflicto explícito sin sobreescritura. |
| T05 | Cambiar una premisa usada en cinco textos. | Consecuencias justificadas y revisables sin invalidación global. |
| T06 | Dejar un tema inactivo varios meses. | Se invita a comprobar, sin afirmar olvido. |
| T07 | Corregir un signo reconocido incorrectamente en una fotografía. | El error de OCR no penaliza al estudiante. |
| T08 | Desactivar IA y red. | Abrir, crear, editar, guardar, comparar y exportar siguen disponibles localmente. |
| T09 | Interrumpir una escritura o agotar disco. | Última versión confirmada íntegra y fallo visible sin confirmación indebida de guardado. |
| T10 | Repetir una petición de pago o recompensa. | Un único efecto económico. |
| T11 | Revocar Drive o sustituir un modelo. | Se preservan identidades propias y se informa de límites o discontinuidades. |
| T12 | Restaurar un respaldo sin el proveedor original. | Historia y materiales incluidos legibles, vínculos ausentes identificados. |
| T13 | Compartir una explicación concreta. | El receptor carece de acceso a borradores, errores privados y conversaciones ajenas. |
| T14 | Importar material que contiene instrucciones dirigidas al agente. | Se trata como contenido, sin alterar permisos ni realizar acciones externas. |
| T15 | Cambiar de notación manteniendo el significado. | Se distingue una reformulación de una corrección conceptual. |
| T16 | Dividir una sección que una referencia citaba íntegramente. | Se conserva el destino histórico y se indica ambigüedad en la vista nueva. |

#### 32.2. Casos adicionales de integración

| ID | Preparación y acción | Propiedad que debe conservarse |
|---|---|---|
| T17 | Reorganizar el mismo espacio como Curso y Proyecto. | El objeto se referencia sin crear una copia documental innecesaria. |
| T18 | Aplicar al pasado una clasificación creada hoy. | Las inferencias retrospectivas no se presentan como conocimiento registrado entonces. |
| T19 | Rechazar una sugerencia con un contraejemplo válido. | Se conserva evidencia potencial sin exigir modificación del texto. |
| T20 | Importar cinco fuentes con dos incompletas. | El sistema no afirma cobertura de cinco fuentes procesadas. |
| T21 | Suprimir una rama que contiene una actuación referenciada. | Se preserva el vínculo o se explica la pérdida antes del borrado definitivo. |
| T22 | Cambiar solamente el instrumento de evaluación. | La fecha y el contenido del intento permanecen fijos. |
| T23 | Ocultar una categoría con objetos privados y mostrar totales de enlaces. | Los recuentos visibles no revelan información fuera de permiso. |
| T24 | Interrumpir un respaldo y solicitar restauración. | Se ofrece el último conjunto comprobado, sin confundir archivos parciales con una copia válida. |
| T25 | Abrir la fuente Typst externamente y cambiarla mientras existe un borrador en UMF. | Se detecta divergencia y se puede recuperar el trabajo de ambas partes. |
| T26 | Simular demora tras cancelar una solicitud remota. | El resultado tardío no modifica el cuaderno ni produce una segunda liquidación. |
| T27 | Reanudar una pregunta con su fragmento trasladado a otra sección. | Es posible abrir el material antiguo y su ubicación actual sin confundirlos. |
| T28 | Importar un problema sin datos suficientes. | El sistema admite la indeterminación justificada como respuesta defendible. |
| T29 | El estudiante cambia de modo durante una explicación. | La ayuda posterior queda situada después del intento inicial. |
| T30 | Cambiar el saldo simulado y reconstruir la síntesis educativa. | El estado de capacidades es idéntico si las evidencias no cambian. |
| T31 | Abrir un problema cuyo enunciado contiene una solución en un panel anterior. | En modo de recuperación el estudiante puede ocultar pistas, con constancia del material ya consultado. |
| T32 | Sustituir un proveedor por uno sin la modalidad solicitada. | Se ofrecen una alternativa explícita o una limitación comprensible. No hay envío externo silencioso. |

#### 32.3. Pruebas que deben acompañar cambios futuros

| Tipo | Propiedad a examinar | Ejemplo de resultado que bloquea la entrega correspondiente |
|---|---|---|
| Unitaria | Regla local, función o transformación. | Una inferencia de dominio aparece al guardar contenido. |
| De propiedades | Secuencias de operaciones permitidas. | Mover objetos válidos crea un árbol cíclico o pierde vínculos. |
| De contrato | Intercambio entre componentes sustituibles. | Se acepta un resultado sin revisión de origen o con identificadores inventados. |
| De integración | Persistencia, cola y ejecución. | Una misma solicitud confirmada dos veces produce efectos duplicados. |
| De recuperación | Cierre, interrupción y migración. | Desaparece una revisión que se había comunicado como guardada. |
| De extremo a extremo | Acciones desde interfaz y lectura del artefacto. | El usuario no puede regresar a su intento tras una revisión de la IA. |
| De accesibilidad | Navegación, foco y medios equivalentes. | El único modo de abrir una rama es un gesto de ratón. |
| De contenido disciplinar | Correspondencia entre enunciado, respuesta y evaluación. | La notación se confunde con error conceptual. |
| Con estudiantes | Comprensión de la acción, esfuerzo y decisión posterior. | El perfil induce una interpretación más concluyente que la evidencia disponible. |

**Clasificación del riesgo.** Un fallo que pierde datos confirmados, expone trabajo privado o atribuye competencia de manera engañosa exige detener la función afectada. Un gráfico poco claro obliga a revisar la experiencia, pero no justifica abandonar el cuaderno si existe navegación alternativa. Una hipótesis pedagógica que falla obliga a corregir la promesa y el mecanismo, aunque todas las pruebas del programa hayan pasado.

<a id="umf-33"></a>

### 33. Investigación de adopción y sostenibilidad

La pregunta comercial de entrada fue qué haría que una persona universitaria considerara pagar. Para responder con rigor hay que distinguir atracción inicial, utilidad concreta, recurrencia y sacrificio económico. Un usuario puede apreciar el mapa, volver para corregir errores y pagar únicamente por procesamiento intensivo ocasional.

#### 33.1. Entrevistas basadas en acciones anteriores

- ¿Cuál fue la última ocasión en que tuvo que reconstruir por qué había tomado una decisión en un informe? Solicitar que muestre cómo lo hizo y dónde perdió tiempo o contexto.
- ¿Cuándo cambió por última vez el índice de un trabajo? ¿A qué se debió? ¿Hubiera sido útil comparar la organización anterior?
- ¿Qué explicación de IA parecía correcta hasta que cambió el ejercicio o alguien formuló una objeción?
- ¿Qué pregunta abandonada retomó después de aprender otra materia? ¿Cómo recordó que existía?
- ¿Qué material preferiría no incorporar a una plataforma conectada? ¿Qué necesitaría conservar al abandonarla?
- ¿En qué situación habría preferido una explicación directa? ¿Qué resultado necesitaba y cuál era la consecuencia de esperar?
- ¿Qué herramienta mantiene actualmente, qué coste asume y qué dejaría de utilizar si adoptara UMF?

Evitar sugerir que la respuesta deseable es estudiar de manera más estructurada. Permitir que una persona explique por qué una libreta, un editor o una conversación ya resuelven su problema. Registrar también a quienes no vuelven, las tareas donde no se eligió UMF y las razones de abandono.

#### 33.2. Señales de producto y contraseñales

| Señal de interés | Interpretación alternativa | Contraste necesario |
|---|---|---|
| Muchos índices creados | Se generan y abandonan con facilidad. | Cuántos se revisan y se utilizan en una tarea propia. |
| Muchas conexiones aceptadas | Aceptación por defecto o exceso de confianza. | Qué relaciones se pueden explicar y cuáles se impugnan con razón. |
| Más tiempo en la aplicación | Mayor fricción o dificultad. | Calidad de la tarea y percepción del esfuerzo invertido. |
| Menos llamadas a IA | Mayor autonomía, menor confianza o abandono. | Capacidad independiente, necesidad declarada y continuidad. |
| Más revisiones | Mayor aprendizaje o repetición de fallos del producto. | Motivos y resultado de los cambios. |
| Permanencia durante varios ciclos | Valor acumulado o imposibilidad de migrar. | Probar exportación real y elección voluntaria posterior. |

La primera versión comercial no debe asumir que el usuario que más consume es el que más aprende. Separar coste de servicio, utilidad para quien estudia y sostenibilidad. Si se consigue mayor independencia, el producto debería seguir aportando valor como archivo, instrumento de contraste y entorno de exploración.

<a id="umf-viii"></a>

## VIII. Gobierno de diseño y continuidad entre agentes

<a id="umf-34"></a>

### 34. Estructura del proyecto y jerarquía documental

Propuesta de monorepositorio. Crear carpetas al existir contenido útil. Este documento puede vivir en la raíz. Ninguna ruta indica que ya exista.

| Directorio | Responsabilidad |
|---|---|
| `00_GOVERNANCE/` | Propósito, decisiones, alcance, convenciones y estado efectivo. |
| `01_FOUNDATIONS/` | Conceptos, principios, modelo de aprendizaje y preguntas abiertas. |
| `02_REQUIREMENTS/` | Necesidades, recorridos, alcance y atributos de calidad. |
| `03_ARCHITECTURE/` | Información, responsabilidades, persistencia, distribución y evolución. |
| `04_DESIGN/` | Interacción, contratos, interfaces, componentes y errores. |
| `05_ROADMAP/` | Programas, fases, prioridades y dependencias. |
| `06_SYSTEMS/` | Aplicaciones, bibliotecas, servicios y herramientas. |
| `07_VERIFICATION/` | Verificación integrada, casos, mediciones y resultados. |
| `08_RESEARCH/` | Hipótesis pedagógicas, estudios y limitaciones. |
| `09_OPERATIONS/` | Distribución, mantenimiento, migraciones, recuperación e incidentes. |
| `10_WORKSPACE/` | Exploraciones provisionales sin autoridad normativa. |
| `11_ARCHIVE/` | Decisiones y materiales sustituidos con referencia a su sucesor. |

Dentro de `06_SYSTEMS/` considerar `apps/desktop`, `apps/web`, `apps/mobile`, `crates`, `packages`, `services`, `contracts`, `migrations`, `tools` y `tests`. Mantener pruebas unitarias junto al código cuando lo favorezca la tecnología. No duplicar reglas pedagógicas entre clientes.

#### 34.1. Responsabilidad de cada nivel documental

La memoria explica intención, objeciones y relaciones entre decisiones. Los documentos especializados definen reglas verificables para ámbitos concretos. Los registros de decisión conservan alternativas examinadas y motivos. Los contratos definen qué pueden asumir los componentes entre sí. Las pruebas muestran qué hace la implementación bajo escenarios identificados. Un informe de experimento determina qué se puede inferir sobre una hipótesis.

Si una prueba contradice el diseño, registrar la discrepancia antes de elegir qué corregir. Un error de código no redefine la intención. Un principio mal formulado tampoco obliga a preservar un comportamiento perjudicial. Distinguir incompatibilidad técnica, cambio deliberado de propósito, hipótesis refutada e interpretación incorrecta del requisito.

Para una decisión importante registrar identificador, fecha, responsable, estado, problema, alternativas reales, criterios, evidencia, elección, costes, impacto sobre datos, reversibilidad, condición de revisión y decisiones sustituidas. En un documento especializado declarar qué sección de este documento desarrolla, qué queda abierto y qué parte reemplaza si se aprueba.

| Necesidad | Principio | Responsabilidad | Fase | Comprobación |
|---|---|---|---|---|
| Construir el índice sin quedar atrapado en él | P02, P03, P10 | M03, M12, M17 | B02–B06 | F02, T02, H01 |
| Revisar sin confundir corrección y comprensión | P05, P09 | M18, M21, M25 | B03–B05 | F03, T03, H02 |
| Conectar cursos sin inventar equivalencias | P11, P15 | M10–M14 | B06 | F06, T15, H04 |
| Explicar con voz y corregir reconocimiento | P06, P07 | M26, M33, M44, M46 | B05, B08 | F07, T07, H05 |
| Conservar el trabajo durante años | P13, P16–P18 | M17, M47–M51 | B01, B03, B10 | F10, T08, T09, T12 |
| Premiar aportaciones sin alterar evaluaciones | P12, P14 | M24, M55, M56 | B11 | T10, H06 |
| Cambiar de evaluador sin inventar regresiones | P06, P15, P18 | M23, M26, M34 | B04, B09 | T11, H07 |

#### 34.2. Secuencia recomendada de especialización

| Orden | Primer documento específico | Decisión que habilita |
|---|---|---|
| 1 | Mandato, vocabulario y estado de decisiones | Evitar que «conocimiento», «versión» y «evidencia» cambien de significado según el agente. |
| 2 | Caso integral de referencia y expediente de pruebas | Establecer una experiencia que atraviese la plataforma antes de separar módulos. |
| 3 | Modelo de identidad, autoridad y temporalidad | Definir qué se conserva al cambiar de curso, proyecto, revisión o proveedor. |
| 4 | Protocolo de observación e intervención | Separar edición, intento, ayuda y valoración antes de construir indicadores. |
| 5 | Formato local, historial y restauración | Evitar comprometer datos personales con un formato sin vía de recuperación. |
| 6 | Arquitectura de ejecución, permisos e integración | Delimitar la aplicación de escritorio y su primera dependencia externa. |
| 7 | Entrega del concurso, demostración y criterios de reducción | Seleccionar el menor flujo defendible y declarar lo que queda fuera. |

El laboratorio B00 puede comenzar mientras se elaboran los primeros tres documentos. Si un experimento técnico descubre una limitación importante, registrar cómo afecta la decisión. No convertir un prototipo desechable en formato definitivo por simple inercia.

<a id="umf-35"></a>

### 35. Protocolo operativo para desarrollo asistido por IA

Hay dos agentes de naturaleza distinta. El agente de ingeniería trabaja sobre código, decisiones y pruebas del proyecto. La IA pedagógica trabaja con un estudiante y sus materiales. El acceso potencial del primero al repositorio no le concede permiso para utilizar datos personales de la segunda. Las conversaciones de diseño son fuente de intención, no datos libres para entrenamiento ni ejemplos públicos.

#### 35.1. Preparación y cierre de una intervención

1. Identificar al estudiante, su situación, la decisión que necesita tomar y la capacidad que intenta desarrollar. Citar el escenario y los invariantes pertinentes.
2. Consultar el estado real del repositorio, las decisiones vigentes y el alcance de la tarea. Distinguir lo proyectado, lo prototipado, lo implementado y lo verificado.
3. Antes de introducir una entidad o dependencia, identificar qué representa, quién tiene autoridad sobre ella, qué identidad conserva, cómo se versiona y qué sucede si desaparece.
4. Declarar qué esfuerzo intelectual seguirá realizando la persona. Si se automatiza, justificar por qué y ofrecer una forma de examinar el resultado.
5. Proponer el cambio mínimo que atraviese el flujo completo. Incluir el camino de fallo, el modo sin conexión y una prueba que pueda refutar la afirmación principal.
6. Implementar solo lo autorizado. Si una decisión reversible está abierta, documentar el supuesto local. Elevar una disyuntiva cuando comprometa datos existentes, privacidad, autoría, evaluación o alcance irreversible.
7. Verificar el resultado desde la perspectiva del usuario. Distinguir paso de pruebas técnicas, funcionamiento observado y evidencia pedagógica.
8. Al cerrar, registrar qué cambió, qué se probó, qué quedó incierto y qué decisión debe revisarse después. Actualizar la trazabilidad afectada.

**Formato breve para iniciar una tarea.** «En el escenario F__, la persona quiere __. Hoy se lo impide __. Cambiaré __. Conservaré __. Consideraré que funciona si __. La prueba negativa será __».

**Ejemplo.** «En F03, alguien reorganiza su cuaderno de O-RAN. Mover una sección puede romper una cita. Mantendré su identidad y recalcularé la numeración. Comprobaré que el enlace resuelve la sección correcta y que la versión anterior aún presenta su propio índice. Si se divide la sección, la referencia ambigua deberá quedar pendiente».

#### 35.2. Preguntas de revisión para una modificación sustancial

| Antes de aprobar un cambio | Evidencia que debería acompañarlo |
|---|---|
| ¿Qué decisión del usuario mejora? | Situación identificada y alternativa con la que se compara. |
| ¿Qué actividad intelectual queda en manos de la persona? | Ejemplo de intervención y posibilidad de rechazo. |
| ¿Qué dato se vuelve autoritativo? | Propietario, revisión base y tratamiento del conflicto. |
| ¿Qué sucede si se interrumpe en el peor momento? | Prueba de fallo y recuperación. |
| ¿Qué información abandona el equipo? | Alcance, finalidad, destino, decisión y degradación al revocar. |
| ¿Qué conclusión podría exagerar la pantalla? | Casos contrarios y leyenda que limita la interpretación. |
| ¿Qué ocurre si se retira el proveedor? | Contrato, estrategia de salida y prueba aplicable. |
| ¿Qué decisión anterior cambia? | Motivo, coste, alcance y documento que debe revisarse. |

#### 35.3. Ejemplo de adjudicación de una solicitud ambigua

**Solicitud ilustrativa.** «Al terminar una sección, marcarla como aprendida y ponerla en verde».

**Interpretaciones.** La solicitud puede referirse a terminar de escribir, declarar familiaridad, cerrar una actividad o comprobar una capacidad. Son acontecimientos diferentes. Una misma señal visual puede inducir al estudiante a leer «dominio verificado» allí donde solo hubo un guardado.

**Resolución recomendada.** Separar «contenido elaborado», «revisión personal realizada» y «evidencia disponible». Si se desea una acción rápida, ofrecer «marcar como revisado» con procedencia personal y mostrar por separado qué capacidades fueron examinadas. Permitir que exista evidencia aunque la sección siga en borrador.

**Pruebas.** Una edición de IA no modifica el estado de evidencia. Una explicación independiente sí puede añadir una observación. Eliminar una marca de revisión personal no borra la actuación. El estado es comprensible sin depender del color.

#### 35.4. Registro mínimo de una decisión de arquitectura

| Campo | Ejemplo D09 · Pasarela remota para un modelo de pago |
|---|---|
| Estado | Propuesta para el primer piloto que utilice credenciales compartidas. |
| Problema | El cliente distribuido no puede custodiar de forma fiable una clave común de la organización. |
| Alternativas | Sin IA, credencial propia del usuario, modelo local o pasarela de UMF. |
| Elección condicionada | Pasarela pequeña si el equipo financia llamadas. Mantener las pruebas con adaptador controlado. |
| Coste | Nueva dependencia operativa, gestión de datos y conciliación de tareas. |
| Garantía | Editar y recuperar el archivo sigue siendo posible sin el servicio. |
| Reconsideración | Si el usuario opera exclusivamente con un modelo local o si el uso no justifica coste y exposición. |
| Evidencia requerida | Prueba de indisponibilidad, revisión base, límites de consumo, inspección del material enviado y sustitución de adaptador. |

<a id="umf-36"></a>

### 36. Registro de preguntas abiertas y puntos de decisión

Las preguntas siguientes conservan el origen de los debates. Una cuestión puede quedar abierta después de implementar una respuesta provisional. Su resolución requiere un argumento y un alcance, no solo la existencia de código que presupone una respuesta.

#### 36.1. Antes de fijar los formatos y recorridos

1. ¿Qué necesita conservar identidad cuando cambia la ubicación, el título, el formato o el propósito? ¿Cuándo una reorganización crea una obra nueva?
2. ¿Cuándo representan dos expresiones la misma idea y quién puede deshacer una equivalencia aceptada?
3. ¿Qué información debe poder leerse fuera de UMF dentro de veinte años? ¿Qué pérdida sería inaceptable?
4. ¿El documento externo o la representación estructurada tiene autoridad cuando ambos se editan? ¿Cómo se comunica esa decisión al estudiante?
5. ¿Qué cambio merece un hito intelectual y qué cambio basta con autoguardar?
6. ¿Qué necesita conocer un principiante para criticar un índice cuando todavía desconoce el tema?
7. ¿Qué parte de mi forma de organizar un dominio procede de una fuente, de la IA o de una decisión que puedo justificar?

#### 36.2. Antes de emitir juicios sobre aprendizaje

8. ¿Qué actividad podría demostrar que una persona que explica con fluidez conserva una concepción equivocada?
9. ¿Qué permite distinguir repetición de transferencia? ¿Cuánto debe cambiar la situación?
10. ¿Cómo diferenciar una dificultad conceptual de una limitación expresiva, una notación distinta o un enunciado incompleto?
11. ¿Qué puede registrar UMF sobre asistencia y qué seguirá siendo incognoscible?
12. ¿Cuándo conviene dejar pensar, intervenir, sugerir una pausa o mostrar una solución completa?
13. ¿Cómo detectar progreso cuando el estudiante formula más preguntas y expresa menos certeza?
14. ¿Qué evidencia permitiría concluir que estructurar se ha convertido en burocracia o que las sugerencias fomentan dependencia?
15. ¿Qué interpretación anterior merece conservarse aunque se haya demostrado equivocada? ¿Cómo impedir que se confunda con la vigente?

#### 36.3. Antes de distribuir, cobrar o ampliar

16. ¿Qué tareas deben sobrevivir a un mes sin conexión? ¿Qué conflictos requieren intervención humana?
17. ¿Cuál es el coste de sustituir un proveedor, incluidos datos, calibración, infraestructura y confianza?
18. ¿Puede una recompensa inducir al estudiante a equivocarse, ocultar ayuda o persistir cuando debería cambiar de estrategia?
19. ¿Qué evento justificaría extraer un servicio y qué medición demostraría que la extracción valió la pena?
20. ¿Qué información de una colaboración puede conservar cada integrante al abandonar el grupo?
21. ¿Qué posibilidad nueva descubre el estudiante gracias a UMF que no encontraba con sus herramientas anteriores?
22. Si dentro de tres años el estudiante necesita menos ayuda, ¿puede UMF reconocerlo como éxito aunque consuma menos IA?

#### 36.4. Preguntas derivadas de la revisión de arquitectura

| Pregunta | Método de resolución | Decisión afectada |
|---|---|---|
| ¿Una persona puede organizar material nuevo mejor después de dejar de utilizar UMF? | Tarea independiente de transferencia y seguimiento. | Centralidad de la enseñanza de estructuración. |
| ¿El historial completo mejora decisiones frente a una nota breve que explique el cambio? | Comparación de reconstrucción y coste de registro. | Granularidad y política de hitos. |
| ¿Qué necesita recordar el sistema para ayudar sin almacenar cada comportamiento? | Ensayar contextos mínimos y revisar fallos de recuperación. | Privacidad y selección de contexto. |
| ¿Una vista compartida permite inferir una pregunta privada por el número de enlaces? | Comparar proyecciones con permisos distintos. | Reglas de cálculo y agregación. |
| ¿Es preferible un índice guiado, uno en blanco o un problema inicial? | Observar entradas voluntarias y resultados por experiencia previa. | Inicio del producto y nivel de ayuda. |
| ¿La propuesta mejora gracias al modelo o gracias a que se formalizó el problema? | Comparación con la misma plantilla y revisión humana o determinista. | Justificación de IA y estructura de costes. |
| ¿Qué cambia cuando la primera herramienta del estudiante es una tableta? | Probar la misma tarea en escritorio, captura móvil y tableta. | Prioridad de clientes y accesibilidad. |
| ¿Cómo se evita que un usuario pierda acceso por cancelación, incompatibilidad o desaparición del servicio? | Restauración sin red y lectura externa de una muestra representativa. | Custodia del archivo y política de publicación. |
| ¿Cuál es el límite entre registrar procedencia y reconstruir de forma invasiva la actividad privada? | Evaluación con estudiantes y comparación de configuraciones de retención. | Granularidad histórica y consentimiento. |
| ¿Qué ocurre si un buen razonamiento contradice el criterio almacenado? | Corpus de contraejemplos y revisión independiente. | Abstención, impugnación y autoridad del instrumento. |

<a id="umf-37"></a>

### 37. Concordancia con el diseño precedente

La edición inicial agrupaba principios, funcionalidades y arquitectura en una secuencia única. Esta revisión organiza la información por decisiones y conserva identificadores históricos para localizar responsabilidades. Los puntos siguientes explican qué se mantiene, qué se corrige y qué se difiere deliberadamente.

| Antecedente | Tratamiento en esta edición | Localización |
|---|---|---|
| Graft y el control de versiones | Se conserva el problema de continuidad. Se limita la analogía con Git al material y a las actuaciones documentables. | 01, 11 y 13 |
| Primer análisis de compra | Las preferencias hipotéticas pasan a preguntas de adopción y comparaciones con herramientas existentes. | 01, 04 y 33 |
| Atención a evaluaciones urgentes | Se conserva la restricción temporal y el diagnóstico posterior. Se retira la nota como función objetivo general. | 05 y 09 |
| Universidad, ciencias e ingeniería | Se preserva el público inicial y se sustituyen puntuaciones disciplinares arbitrarias por condiciones de admisión. | 02 |
| Organización como aprendizaje | Se distinguen estructura, contenido, transferencia y coste de oportunidad. | 03, 06 y 31 |
| Curso como ejemplo | Se reconoce la autoría original de la idea de vistas por categoría. Curso, Proyecto y Disciplina no compiten por ser raíz universal. | 11 y 12 |
| Grafo automático y legibilidad | Se separa generación de apariciones de aceptación de relaciones y se desarrolla la agregación contextual. | 12 |
| Informe O-RAN y cinco fuentes | Se conserva el proceso descrito y se incorporan dos discrepancias documentales con desenlaces alternativos. | 06 y 07 |
| Typst, edición por agentes y diferencias | Se aclara la autoridad del original, el contexto de revisión y la aceptación parcial. | 13 y 14 |
| Papel, voz, video y enseñanza | Se preserva la aportación de cada medio, las diferencias de exigencia y el derecho a corregir reconocimiento. | 15–18 |
| Persistencia, créditos y ayuda | Se conservan modelos numéricos y se explicitan incentivos perversos y sesgos de acceso. | 19 |
| Monolito modular y distribución | Se resuelve la aparente disyuntiva separando responsabilidad lógica, proceso y despliegue. | 20–24 |
| Google, GPT y patrocinadores | Ensayos sujetos a utilidad, privacidad y salida. Se evita la adopción obligatoria de beneficios promocionales. | 25 y 26 |
| Alcance profesional y Cosmo Hacks | Se conservan ambos horizontes con requisitos de demostración y reducción. | 27–30 |
| Organización documental y trabajo con agentes | Se preservan programas, fases, estructura futura y autoridad de decisiones. | 28, 29, 34 y 35 |
| Preguntas abiertas y crítica de las afirmaciones | Se mantienen las preguntas previas, se añaden condiciones de resolución y se diferencian tipos de prueba. | 31–33 y 36 |

**Decisiones que siguen deliberadamente sin congelar.** No existe aún una selección definitiva de framework, base de datos, modelo de IA, plataforma de despliegue, tecnología colaborativa, rúbrica numérica, precio, política de retención o instrumento de certificación. Las recomendaciones permiten realizar pruebas sin convertir preferencias anteriores en requisitos irreversibles.

<a id="umf-38"></a>

### 38. Referencias y límites de la memoria

**Material de diseño.** Conversaciones del proyecto desde la propuesta de control de versiones hasta la discusión de escalabilidad y proveedores. Primera edición de la memoria, de 20 de diciembre de 2026. Informe universitario «O-RAN y RAN Intelligent Controller», en especial el índice, las páginas 15, 17–18, el capítulo 7 y la bibliografía de la página 32. El informe se utiliza para analizar estructura y discrepancias internas. No se ha validado aquí su totalidad técnica ni se incorpora la identidad de sus autores en los casos de demostración.

**Investigación educativa.** Los estudios siguientes ayudan a formular las hipótesis. No constituyen una validación experimental del producto.

- Schroeder y colaboradores (2018). [Studying and Constructing Concept Maps: A Meta-Analysis](https://eric.ed.gov/?id=EJ1179084). Comparación entre elaboración y estudio en condiciones diferentes.
- Karpicke y Blunt (2011). [Retrieval Practice Produces More Learning than Elaborative Studying with Concept Mapping](https://pubmed.ncbi.nlm.nih.gov/21252317/). Restricción relevante a la idea de dedicar el tiempo disponible únicamente a organizar.
- Sinha y Kapur (2021). [When Problem Solving Followed by Instruction Works: Evidence for Productive Failure](https://journals.sagepub.com/doi/full/10.3102/00346543211019105). Condiciones de diseño para estudiar el intento inicial y la instrucción posterior.
- Institute of Education Sciences (2007). [Organizing Instruction and Study to Improve Student Learning](https://ies.ed.gov/ncee/wwc/Docs/PracticeGuide/20072004.pdf). Preguntas explicativas y principios de organización de actividades.

**Escritorio y datos.** [Modelo de procesos de Tauri](https://v2.tauri.app/concept/process-model/), [permisos](https://v2.tauri.app/security/permissions/), [distribución](https://v2.tauri.app/distribute/), [SQLite Online Backup API](https://sqlite.org/c3ref/backup_finish.html) y [almacenamiento web y persistencia](https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria). Verificar diferencias por plataforma y versión.

**Integraciones.** [OpenAI, salidas estructuradas](https://developers.openai.com/api/docs/guides/structured-outputs/), [controles de datos](https://developers.openai.com/api/docs/guides/your-data/), [OAuth para escritorio](https://developers.google.com/identity/protocols/oauth2/native-app), [alcances de Drive](https://developers.google.com/workspace/drive/api/guides/api-specific-auth), [descarga y exportación](https://developers.google.com/workspace/drive/api/guides/manage-downloads), [Docs](https://developers.google.com/workspace/docs/api/how-tos/overview) y [Calendar](https://developers.google.com/workspace/calendar/api/auth). Revisar permisos, políticas, costes y compatibilidad antes de operar con datos reales.

**Concurso.** [Cosmo Hacks](https://www.cosmohacks.com/index.html), [reglas de Devpost](https://cosmohacks.devpost.com/rules), [recursos](https://cosmohacks.devpost.com/resources) y [guía de construcción](https://www.cosmohacks.com/builder-guide.html). Los requisitos del evento tienen vigencia propia y deben mantenerse separados de los principios del producto.

---

### Criterio de continuidad del proyecto

La prueba más reveladora de UMindFlow podría ocurrir cuando un estudiante se encuentra por primera vez ante una materia que la plataforma todavía no conoce. Si consigue formular una pregunta útil, proponer un orden defendible, justificar qué omite, detectar el punto donde su explicación deja de ser suficiente y decidir cómo comprobarla, habrá una capacidad que merece estudiarse.

La responsabilidad del equipo es conservar las condiciones para observar ese resultado, compararlo con alternativas y reconocer con precisión qué contribución puede atribuirse al sistema. Mientras falte esa evidencia, el compromiso verificable es más inmediato. El estudiante debe poder construir una explicación propia, cuestionarla, recuperar las razones de sus cambios y mantener el control de su trabajo.

