# UMindFlow · Documento maestro de producto, aprendizaje y arquitectura

**UMF · 000 · v0.1 · 20 de diciembre de 2026 · Propuesta fundacional para revisión**

Destinatarios principales — estudiantes que participan en el diseño, responsables del producto, investigadores, diseñadores, ingenieros y agentes que trabajen sobre el repositorio. Graft es el nombre histórico del proyecto. En el producto, la documentación nueva y los contratos se usará UMindFlow o UMF.

> **Pregunta rectora.** ¿Cómo ayudar a una persona a construir, organizar, cuestionar y poner a prueba lo que aprende, de modo que cada vez esté mejor preparada para abordar por cuenta propia un dominio que hoy desconoce?

Imagina que mañana desaparece el proveedor de IA. Una estudiante abre UMF, recupera el índice que diseñó, compara dos explicaciones propias, descubre por qué abandonó una interpretación, encuentra el problema donde necesitó ayuda y vuelve a intentarlo. Puede llevarse su trabajo. Si esa historia se pierde, la solución ha fallado aunque el tutor conversacional sea extraordinario.

**Índice navegable**

- [00. Cómo leer y mantener este documento](#umf-00)
- [01. Qué construimos y por qué](#umf-01)
- [02. Para quién diseñamos](#umf-02)
- [03. Principios e invariantes propuestos](#umf-03)
- [04. Recorridos que la solución debe soportar](#umf-04)
- [05. Experiencia de trabajo y lenguaje de interacción](#umf-05)
- [06. El cuaderno científico, los medios y la interoperabilidad](#umf-06)
- [07. Modelo de información y múltiples grafos](#umf-07)
- [08. Historial de trabajo, revisiones y evolución](#umf-08)
- [09. Evaluación, incertidumbre y autonomía](#umf-09)
- [10. IA como colaboradora y objeto de control](#umf-10)
- [11. Incentivos y sostenibilidad económica](#umf-11)
- [12. Arquitectura objetivo y evolución](#umf-12)
- [13. Persistencia, sincronización, seguridad y rendimiento](#umf-13)
- [14. Estrategia de integración y sustitución](#umf-14)
- [15. Mapa de responsabilidades y límites](#umf-15)
- [16. Cómo sabremos si UMF funciona](#umf-16)
- [17. Programa A · Diseño integral y documentos especializados](#umf-17)
- [18. Programa B · Implementación incremental](#umf-18)
- [19. Cosmo Hacks · Corte demostrable](#umf-19)
- [20. Organización futura y trazabilidad](#umf-20)
- [21. Preguntas que deben permanecer vivas](#umf-21)
- [22. Fuentes, alcance y criterio de actualización](#umf-22)

<a id="umf-00"></a>

## 00. Cómo leer y mantener este documento

Este documento conserva la intención, los razonamientos, los escenarios y las tensiones de diseño. Describe un producto por construir. Las capacidades descritas no constituyen un inventario de funcionalidades implementadas. La numeración permite citar una decisión o una prueba sin arrastrar el documento completo a cada tarea.

| Si necesitas decidir… | Lee primero | Contrasta después |
|---|---|---|
| Qué problema merece resolverse | 01–03 | 16 y 21 |
| Cómo se siente estudiar en UMF | 04–06 | 09–11 |
| Qué entidades conservar y cómo conectarlas | 07–08 | 12–13 |
| Qué puede inferirse de una respuesta | 09–10 | 11 y 16 |
| Cómo integrar GPT, Google o servicios externos | 14 | 12, 13 y 15 |
| Cómo distribuir y escalar | 12–15 | 17–19 |
| Qué construir para Cosmo Hacks | 19 | 04, 16 y 20 |
| Qué documentar o programar ahora | 17–20 | 00 y 21 |

### 00.1. Autoridad y grado de compromiso

| Marca | Interpretación operacional |
|---|---|
| **Norte** | Intención expresada por el fundador y conservada tras las aclaraciones. Un cambio sustancial requiere explicitar qué propósito se está reconsiderando. |
| **Invariante propuesto** | Regla que protege una propiedad del sistema. Debe ser comprobable y someterse a revisión antes de congelarla. |
| **Recomendación** | Decisión de diseño sugerida con la información actual. Admite alternativas justificadas. |
| **Hipótesis** | Afirmación que requiere contraste. Registrar cómo podría fallar. |
| **Abierto** | Pregunta que aún admite respuestas con consecuencias distintas. Evitar resolverla silenciosamente mediante código. |
| **Horizonte** | Capacidad contemplada para preservar la visión. Su mención no autoriza a ampliar por cuenta propia una entrega. |

Salvo indicación expresa, los detalles técnicos, nombres internos, pesos, umbrales y secuencias de implementación son recomendaciones. La instrucción vigente del responsable del proyecto prevalece sobre esta línea base. Una decisión posterior aprobada puede sustituir una anterior. Conservar la razón del cambio y marcar la sección que quedó obsoleta. Una conversación exploratoria, una dependencia ya instalada o una salida de IA no equivalen por sí solas a una decisión aprobada.

### 00.2. Protocolo para el agente que construye UMF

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

<a id="umf-01"></a>

## 01. Qué construimos y por qué

**Norte.** UMindFlow es un entorno personal de trabajo intelectual. Permite construir y reorganizar conocimiento, contrastar explicaciones con fuentes y experiencias, conservar la historia de las decisiones y examinar qué se ha conseguido hacer bajo condiciones concretas. Aspira a desarrollar la capacidad de aprender y estructurar dominios nuevos.

Un estudiante puede reunir años de documentos y calificaciones sin saber qué puede reconstruir hoy, por qué cometió cierto error, qué parte del trabajo realizó otra persona, qué supuesto sostiene su solución o para qué le sirve algo aprendido dos ciclos atrás. Necesita tomar decisiones con información incompleta acerca de su propia formación.

La metáfora de control de versiones aporta historial, comparación, ramas, integración y recuperación. Tiene un límite fundamental. Es posible recuperar una versión de una explicación. No es posible restaurar el estado mental de quien la escribió. Toda pantalla que sugiera «tu comprensión en octubre» debe remitir a lo que entonces se registró, a sus condiciones y a lo que quedó sin observar.

### 01.1. Tres aprendizajes que deben poder distinguirse

| Aprendizaje | Pregunta del estudiante | Evidencia posible |
|---|---|---|
| Del contenido | ¿Puedo explicar y usar esta idea? | Reconstrucción, predicción o resolución justificada. |
| De la estructura | ¿Por qué esta materia se organiza así? | Identificar dependencias, alternativas, límites y omisiones de un índice. |
| Del proceso de estructuración | ¿Puedo organizar un dominio nuevo? | Diseñar y revisar una organización con fuentes nuevas, explicando decisiones con menos apoyo comparable. |

La tercera fila es una hipótesis central, exigente y falsable. Si el usuario produce índices excelentes con IA y fracasa al organizar material desconocido sin ella, UMF habrá facilitado la producción de documentos. Su contribución al desarrollo de autonomía seguirá pendiente de demostración.

### 01.2. Decisiones que el estudiante debería poder tomar

- **Explorar.** ¿Qué existe por conocer y qué alternativas ni siquiera había considerado?
- **Elegir.** ¿Qué quiero ser capaz de hacer? ¿Qué profundidad requiere? ¿Qué he decidido dejar fuera?
- **Construir.** ¿Cómo descompongo este problema y en qué orden conviene abordarlo?
- **Fundamentar.** ¿De dónde salió esta afirmación? ¿Bajo qué condiciones deja de valer?
- **Contrastar.** ¿Qué creo entender y qué he podido demostrar? ¿Con qué ayuda?
- **Revisar.** ¿Qué cambió, qué motivó el cambio y qué razonamientos podrían verse afectados?
- **Integrar.** ¿Qué conexión entre dos cursos permite explicar o resolver algo que antes se me escapaba?
- **Proyectar.** ¿Qué puedo intentar hoy, qué me lo impide y qué aprendizaje cercano abriría más posibilidades?
- **Generar.** ¿Qué pregunta propia merece convertirse en exploración, proyecto o investigación?

### 01.3. Correcciones de rumbo que no deben perderse

| Tentación inicial | Decisión vigente y su consecuencia |
|---|---|
| Diseñar alrededor de aprobar mañana | Las fechas aportan contexto. Una evaluación es una observación parcial. La urgencia puede ajustar la sesión sin degradar el propósito formativo. |
| Automatizar toda la organización | Automatizar referencias, numeración, guardado y tareas administrativas. Hacer visible el razonamiento que sostiene una estructura. |
| Adoptar Curso como raíz universal | Curso fue un ejemplo. Proyecto, Disciplina, Pregunta y clasificaciones personales son entradas legítimas. |
| Dibujar todos los conceptos a la vez | La vista agrega relaciones y permite inspeccionarlas. La complejidad almacenada puede crecer sin saturar la pantalla. |
| Interpretar una mejora de redacción como aprendizaje | Las revisiones documentales y las evidencias tienen identidades, tiempos y autoridades diferentes. |
| Premiar tiempo, cantidad de intentos o papel | Investigar aportaciones productivas observables, accesibles desde diferentes medios y separadas del crédito económico. |
| Confundir un premio de patrocinador con una necesidad | Cada integración debe justificar su beneficio para el usuario, su coste y su salida. Cero patrocinadores integrados es un resultado válido. |
| Diseñar toda la plataforma según el plazo del concurso | Mantener un horizonte amplio y entregar una trayectoria pequeña, completa y honesta. |

<a id="umf-02"></a>

## 02. Para quién diseñamos

### 02.1. Público inicial y límites

**Norte.** Universitarios de ciencias e ingeniería que necesitan aprender conocimientos con estructura explícita, relaciones entre fundamentos y aplicaciones, y oportunidades de contrastar razonamientos. Conservar una entrada accesible para autodidactas y usuarios futuros sin matrícula, institución ni trayectoria formal.

Prioridad inicial para matemáticas, física, ciencias de la computación, señales, telecomunicaciones y áreas técnicas afines. Humanidades y ciencias sociales quedan fuera de la especialización inicial por alcance y necesidades de validación. El texto libre y la organización personal siguen siendo posibles. La extensión disciplinaria requeriría fuentes, criterios y participación de especialistas propios.

El criterio decisivo es la actividad. Una derivación puede verificarse bajo supuestos expresos. Una demostración original puede resultar difícil de evaluar. La arquitectura de una red puede exigir juicio técnico aunque apenas contenga números. Resolver una cuenta correctamente deja abierta la interpretación del fenómeno.

| Dominio piloto | Qué facilita | Qué pondría a prueba | Riesgo de falsa validación |
|---|---|---|---|
| Álgebra lineal y cálculo | Objetos y dependencias explícitos | Equivalencia, demostraciones, representaciones y contraejemplos | Probar unos valores y dar por demostrada una identidad. |
| Señales y sistemas | Puente entre matemáticas, física y cómputo | Ecuación, gráfico, interpretación y simulación | Aceptar una gráfica plausible con escala o convención equivocada. |
| Física universitaria | Modelos, mediciones y predicciones | Unidades, aproximaciones y condiciones de frontera | Confundir ajuste numérico con explicación causal. |
| Algoritmos y programación | Pruebas reproducibles y ejecución | Casos límite, razonamiento y coste | Equiparar pasar pruebas con corrección general o autoría. |
| Redes, SDN y telecomunicaciones | Arquitecturas, interfaces, responsabilidades y tiempos | Comparación de fuentes y transferencia entre sistemas | Elevar una analogía funcional a equivalencia técnica. |
| Control, estadística y aprendizaje automático | Supuestos, incertidumbre y evaluación | Diseño experimental, estabilidad y generalización | Convertir una métrica aislada en veredicto. |

**Recomendación.** Mantener dos casos de referencia. Uno técnico y documental, O-RAN, para evaluar estructura, procedencia y revisión. Otro matemático, por ejemplo una propiedad de Fourier, para evaluar razonamiento y transferencia. La primera entrega puede demostrar uno solo. El segundo impide universalizar accidentalmente las peculiaridades del primero.

### 02.2. Situaciones de estudiantes que condicionan el diseño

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

### 02.3. Por qué alguien volvería o pagaría

Hipótesis de adopción. El mapa y el índice pueden atraer. Una intervención que localice una dificultad real puede justificar una segunda sesión. Poder recuperar decisiones, comparar intentos y conectar cursos meses después podría justificar permanencia. El archivo personal debe ser exportable incluso si la persona deja de pagar. La retención por imposibilidad de abandonar el producto sería un fracaso de diseño.

La comparación relevante es con el flujo que ya utiliza el estudiante, por ejemplo apuntes, Typst, carpetas, libros y un chat. Si UMF añade pasos y produce exactamente la misma explicación, hay poco valor incremental. Medir qué decisión nueva puede tomar una persona gracias al historial o a la evidencia acumulada.

<a id="umf-03"></a>

## 03. Principios e invariantes propuestos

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

<a id="umf-04"></a>

## 04. Recorridos que la solución debe soportar

Cada flujo comienza con una intención. Puede terminar en una duda mejor formulada, un cambio de estructura, una demostración o una decisión consciente de aplazar. Evitar convertir todos los recorridos en un embudo obligatorio de evaluaciones.

### F01 · Primer contacto con un dominio desconocido

**Voz.** «Quiero comprender O-RAN y el RIC para poder explicar su arquitectura y discutir sus limitaciones. Tengo cinco fuentes y casi ningún vocabulario para empezar».

1. Crear un espacio desde una intención, título, pregunta, proyecto o material. La clasificación es elegible y se puede cambiar. Si elige Curso, aparece un nodo en esa vista. Un primer nodo aislado es un estado completo y válido.
2. Elegir el resultado deseado y la audiencia. Admitir «todavía estoy explorando». La persona puede indicar tiempo disponible, idioma, profundidad, restricciones y temas deliberadamente aplazados.
3. Incorporar fuentes seleccionadas. Diferenciar material leído correctamente, fragmentos incompletos, duplicados, enlaces inaccesibles y fuentes aportadas sin verificar.
4. Ofrecer empezar en blanco, usar una plantilla, proponer un índice o revisar uno propio. Si la IA interviene, explicar de qué materiales partió y qué añadió como sugerencia externa.
5. Presentar un tronco manejable y ramas opcionales. Cada capítulo puede explicar qué pregunta resuelve, por qué está ahí, sus dependencias y las consecuencias de omitirlo.
6. El usuario mueve una sección, deja otra pendiente y pregunta si dos capítulos deberían fusionarse. Guardar la estructura inicial y la aceptada, con la razón de las decisiones significativas.
7. Entrar a una primera «cajita» con una pregunta orientadora, fuentes pertinentes y espacio para escribir. Terminar al obtener un primer avance útil, aunque el mapa siga incompleto.

**Fallo que hay que diseñar.** Si solo tres de cinco fuentes se pudieron leer, conservar las otras dos como pendientes y mostrar qué partes del índice quedaron peor sustentadas. Si falta IA, seguir con estructura manual o plantilla local.

**Aceptación.** El estudiante puede explicar por qué existe al menos una sección, modificarla y regresar a la fuente. La creación del curso nunca depende de dibujar un grafo.

### F02 · Aprender a estructurar

El estudiante empieza con un índice sugerido por la IA. En la siguiente unidad recibe títulos sin ordenar. En otra compara dos organizaciones defendibles. Finalmente estructura material nuevo por sí mismo y solicita crítica. Puede volver a pedir ayuda cuando cambia de dominio. Los apoyos se retiran en función del objetivo y del acuerdo con el usuario.

| Modalidad | Estudiante | IA |
|---|---|---|
| Asistida | Inspecciona, pregunta y corrige. | Ofrece un índice razonado con alternativas y límites. |
| Colaborativa | Agrupa, mueve y justifica. | Pregunta por omisiones y propone varias continuaciones. |
| Supervisada | Construye primero su propia propuesta. | Revisa según propósito, fuentes y dependencias. |
| Independiente | Decide cómo organizar y cuándo pedir contraste. | Se mantiene disponible sin completar el trabajo por defecto. |

**Ejercicio decisivo.** Dar el mismo material a dos usuarios. Uno necesita explicar el mecanismo a principiantes y otro implementar un prototipo. Una buena estructura para el primero podría ser deficiente para el segundo. La revisión debe poder defender ambas organizaciones bajo objetivos distintos.

### F03 · Caso de referencia completo — el informe de O-RAN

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

**Prueba real de lectura crítica.** En §3.4 aparece una remisión a §7 al explicar un caso de ahorro energético. §7 desarrolla mecanismos de seguridad. §4.3 describe un caso relacionado con varias rApps. El relato de §3.4 involucra además una xApp. Corregir de forma automática el número a 4.3 podría reparar el enlace y dejar una atribución técnica injustificada.

Secuencia esperada en UMF:

1. Señalar el fragmento exacto, la versión y el destino de la referencia. Distinguir el problema de navegación de la posible diferencia entre escenarios.
2. Mostrar ambos fragmentos en paralelo. Preguntar «¿Estas fuentes describen la misma implementación o estás proponiendo un ejemplo ilustrativo?».
3. Permitir abrir la fuente primaria, pedir evidencia adicional, separar ejemplos o dejar la cuestión abierta. Si la fuente falta, indicarlo.
4. El estudiante acepta un cambio de referencia pero conserva pendiente la revisión técnica. La propuesta debe admitir esta aceptación parcial.
5. Guardar una revisión vinculada al texto previo, la procedencia de la sugerencia, el motivo del cambio y la duda restante.
6. Pedir una explicación del reparto de responsabilidades sin consultar el informe, si el estudiante quiere comprobarse. Registrar ayudas, respuesta y lagunas.
7. Cambiar el escenario. «Si la demanda prevista baja pero sigue habiendo usuarios activos, ¿qué comprobarías antes de apagar una unidad y quién debería decidir cada paso?». Admitir respuestas condicionadas a la arquitectura y a la información disponible.

**Resultado.** El vínculo documental puede quedar reparado, la comparación de fuentes abierta y la explicación oral parcialmente demostrada al mismo tiempo. Un único indicador de progreso no representa esos tres estados.

### F04 · Diagnóstico y regreso al problema original

**Voz.** «Reconozco el procedimiento cuando lo veo. No consigo elegirlo por mi cuenta».

- Preservar problema, objetivo, convención de notación, último paso, intento, confianza voluntaria y materiales consultados.
- Formular explicaciones alternativas antes de diagnosticar. En Fourier podría haber una confusión de unidades, de variable independiente, de convención o de interpretación física.
- Diseñar una pregunta breve que discrimine entre hipótesis. Si la respuesta sigue siendo ambigua, pedir otra observación o admitir incertidumbre.
- Abrir una rama temporal de recuperación del fundamento con salida claramente visible. El usuario puede rechazarla.
- Regresar al mismo punto del problema. Después proponer una variante para distinguir recuerdo inmediato y transferencia.
- Registrar qué hipótesis ganó o perdió apoyo. Evitar etiquetas permanentes como «malo en matemáticas».

**Criterio de éxito.** El estudiante reconoce qué le impedía continuar y puede volver a su problema sin reconstruir la sesión.

### F05 · Demostración matemática con transferencia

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

### F06 · Cambiar de perspectiva y descubrir una posibilidad

Un estudiante abre Cursos y encuentra Ingeniería inalámbrica y SDN. Elige una conexión propuesta sobre control programable, expande las secciones concretas y compara responsabilidades, interfaces y restricciones temporales. Decide registrar una analogía parcial. En Proyectos crea «Comparar controladores bajo distintas escalas temporales» y referencia dos secciones existentes. En Preguntas aparece «¿En qué punto deja de servir la analogía?». El estudiante vuelve a Cursos sin perder su organización anterior.

**Prueba negativa.** Al ocultar la conexión en Cursos, las fuentes, las secciones y la pregunta del proyecto deben seguir existiendo. Eliminar una vista, retirar una relación y borrar un objeto son operaciones distintas.

### F07 · Del papel a la explicación oral

Imprimir una página vinculada a una actividad, resolver a mano, fotografiar, confirmar la transcripción y explicar un paso usando voz y pizarra. Una transcripción confunde un signo menos. La persona lo corrige antes de la evaluación. UMF conserva el original y la corrección del reconocimiento sin atribuir al estudiante un error matemático inexistente. Si decide no enviar el audio fuera del dispositivo, permitir conservarlo o aportar directamente texto.

### F08 · Reanudar meses después

Abrir una pregunta abandonada desde su contexto histórico. Mostrar qué se sabía entonces, las razones para aplazarla y qué herramientas nuevas podrían ser pertinentes. Ofrecer una comprobación breve en lugar de declarar olvido. Permitir mantener activo, revisar cuando se necesite, archivar, profundizar o descartar una sugerencia. Cuando una pregunta se resuelve, sus derivaciones pueden permanecer abiertas.

### F09 · Trabajo colectivo y defensa individual

Un grupo desarrolla un proyecto. Los materiales compartidos tienen autores y permisos propios. Cada miembro puede ensayar una sustentación privada, identificar un componente que no construyó y pedir una revisión puntual. El grupo recibe solo aquello que la persona decide compartir. Aprobar la revisión grupal no concede automáticamente la misma capacidad a todos.

### F10 · Salida del servicio

Sin suscripción y sin acceso remoto, abrir el archivo local, localizar una fuente, comparar versiones, exportar un conjunto autocontenido, restaurarlo en otra instalación y leer contenidos esenciales en formatos abiertos. Identificar explícitamente referencias externas que no puedan incluirse. Esta trayectoria debe probarse antes de confiar trabajos irremplazables al sistema.

<a id="umf-05"></a>

## 05. Experiencia de trabajo y lenguaje de interacción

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

### 05.1. Profundidad y finalidad

Reconocer, explicar, aplicar, fundamentar, transferir, evaluar críticamente y crear son objetivos combinables. Alguien puede aplicar un algoritmo y tener dificultades para demostrar su corrección. Permitir definir metas por rama y cambiarlas sin destruir avances. «No elegido», «innecesario para este propósito», «pendiente», «desconocido» y «todavía sin evidencia» deben verse diferentes.

Un estudiante con una evaluación mañana puede elegir una sesión acotada, analizar errores de un examen anterior y dejar explícitas sus lagunas pendientes. La plataforma no promete una nota. No optimizar recomendaciones por probabilidad de aprobar como objetivo predeterminado. La evaluación sigue siendo útil como material y contexto.

### 05.2. Cómo revisar una estructura

Examinar cobertura relativa al propósito, coherencia jerárquica, granularidad, redundancias, premisas ocultas, orden de introducción, excepciones, títulos engañosos y calidad de los enlaces. Para cada objeción mostrar la consecuencia y una alternativa. «Falta una sección de historia» carece de valor si no se justifica por qué ayudaría al objetivo actual.

Biblioteca de organizaciones posibles: histórica, deductiva, inductiva, funcional, arquitectónica, experimental, orientada a problemas y orientada a capacidades. Una misma materia admite varias. Al aplicar una plantilla, conservar su versión, separar lo heredado de lo adaptado y dejar que la persona descarte categorías.

### 05.3. Preguntas como objetos duraderos

Una pregunta conserva formulación original, propósito, contexto, intentos, fuentes, hipótesis, objeciones, derivaciones, razones de aplazamiento y condiciones para retomarla. Admite respuestas rivales y resolución parcial. Más preguntas abiertas pueden acompañar una comprensión más profunda. El indicador bruto de preguntas cerradas carece de significado pedagógico suficiente.

**Horizonte.** Explorar «¿qué puedo construir con lo que tengo?» y el problema inverso «¿qué fundamento común me mantiene abiertas varias trayectorias?». Toda recomendación distingue requisitos, facilitadores y supuestos. Mostrar un posible proyecto, qué evidencia lo hace plausible, qué sigue incierto y una actividad pequeña para comprobar viabilidad. Evitar inferir una vocación a partir de clics.

<a id="umf-06"></a>

## 06. El cuaderno científico, los medios y la interoperabilidad

El cuaderno debe servir para trabajar, incluso cuando el estudiante desactiva la IA. Admitir texto libre y elementos enriquecidos sin obligar a tipificar cada oración. Las «cajitas» del índice orientan la producción sin encerrar una idea en una única ubicación.

| Familia | Elementos que debe poder conservar |
|---|---|
| Exposición | Definición, afirmación, interpretación, supuesto, ejemplo y contraejemplo. |
| Formalismo | Fórmula, notación, unidad, teorema, derivación, demostración y condiciones de validez. |
| Práctica | Problema, intento, solución, pista, prueba, error y revisión. |
| Experimentación | Código, parámetros, entorno, datos, gráfico, resultado y límites. |
| Investigación | Pregunta, hipótesis, fuente, fragmento, objeción, evidencia y conclusión provisional. |
| Medios | Documento original, trazo, imagen, audio, video, transcripción y marcas temporales. |
| Colaboración | Comentario, sugerencia, decisión de revisión, autor y permisos. |

### 06.1. Representación híbrida recomendada

- Mantener un modelo estructurado versionado para identidades, relaciones, ubicaciones y revisiones. Conservar los originales que el usuario decida incorporar y tenga derecho a guardar.
- Markdown para escritura ligera e intercambio. LaTeX para notación e interoperabilidad matemática. Typst para composición científica y documentos de alta calidad. PDF para distribución, lectura y anotación.
- Admitir edición de fuente cuando corresponda. Una importación compleja puede contener macros o diagramas que el editor no entienda. Conservar el fragmento original, explicar qué puede editarse visualmente y evitar conversión destructiva.
- Separar tres operaciones. Exportar una publicación genera un producto legible. Exportar el archivo personal conserva historia y vínculos. Crear un respaldo prepara una restauración comprobable.
- La ida y vuelta entre formatos puede perder semántica. Por conversión registrar origen, versión del conversor, advertencias y pérdidas. Comprobar una muestra con fórmula, tabla, cita, imagen, macro y audio antes de anunciar compatibilidad.

### 06.2. Papel y digitalización

Imprimir opcionalmente un identificador opaco de actividad y página. Evitar que revele identidad o diagnóstico. Aceptar una hoja sin identificador. Detectar regiones, preservar tachaduras, separar fórmula, dibujo y texto, presentar incertidumbre por fragmento y permitir corregir antes de promover a contenido del cuaderno. Una fotografía final no revela con certeza el orden de los pasos. Una secuencia de trazos puede conservarse con permiso, sin inferir esfuerzo de velocidad o pausas.

### 06.3. Audio, video y pizarra

Ejemplo de vínculo temporal: entre 02:14 y 02:43 la persona explica el segundo término de la ecuación del bloque B7 en la revisión R9. Un cambio posterior no debe redirigir silenciosamente ese comentario al bloque actual. Permitir saltar del fragmento a la fuente, modificar la transcripción y conservar la distinción entre lo dicho y la edición posterior.

Ofrecer audio sin cámara, pizarra sin grabar cara, texto y modalidades adaptadas. El video aporta valor si recoge razonamiento visible, experimentos o demostraciones. Definir antes de grabar qué se guarda, dónde se procesa, quién puede verlo y cómo borrarlo. Una explicación oral no requiere analizar el rostro para valorar el contenido.

<a id="umf-07"></a>

## 07. Modelo de información y múltiples grafos

### 07.1. ¿Cuál es la unidad fundamental?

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

### 07.2. Vocabulario operativo inicial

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

### 07.3. Perspectivas versionables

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

### 07.4. Descubrir conexiones sin fabricar equivalencias

1. Detectar candidatos por referencias explícitas, nombres y símbolos, contexto, fuentes compartidas o similitud semántica. Ninguna señal aislada prueba identidad.
2. Proponer un tipo. Distinguir requiere, facilita, deriva de, generaliza, aplica en, comparte mecanismo, aproxima, contradice bajo ciertos supuestos, es equivalente bajo condiciones y habilita.
3. Mostrar extremos concretos, fragmentos, supuestos, motivo, límites y utilidad. Una fuente compartida puede justificar explorar una relación sin justificar que exista.
4. Registrar por separado la procedencia de la sugerencia, la calidad de su fundamento y la decisión personal de incorporar, aplazar, ocultar o rechazar. Una relación aceptada puede ser discutible.
5. Agregar en el nivel visible. Si quince relaciones internas sustentan un enlace entre dos cursos, permitir inspeccionarlas, deduplicarlas y distinguir la heterogeneidad. No tratar quince coincidencias léxicas como quince pruebas independientes.
6. Si cambia una premisa, marcar para revisión solo las relaciones potencialmente afectadas. Conservar las versiones previas y el razonamiento de cada sugerencia.

**Prueba adversa.** «Control» en teoría de control, control de acceso y control de versiones. No fusionar los tres objetos por su etiqueta. En sentido inverso, explorar si dos expresiones de Fourier con distinta notación representan formulaciones compatibles.

**Legibilidad.** Resumen global, expansión local a uno o dos saltos, filtros por propósito y tipo de relación, agrupación por nivel, búsqueda directa y alternativa en lista. Un mapa con 50 cursos y 300 conceptos por curso contiene 15 000 conceptos antes de contar evidencias. Ese volumen es un escenario de prueba, no una exigencia de renderizar todo. Evaluar si alguien encuentra y justifica una conexión, no cuántas aristas se dibujan.

**Hipótesis de ordenación.** Combinar pertinencia para el objetivo, evidencia, dependencia, novedad y similitud, descontando redundancia. Validar pesos con decisiones de estudiantes y especialistas. Permitir consultar resultados omitidos. Una puntuación de relevancia ordena la pantalla, nunca acredita verdad ni aprendizaje.

<a id="umf-08"></a>

## 08. Historial de trabajo, revisiones y evolución

### 08.1. Qué merece una versión

| Escala | Propósito | Política inicial |
|---|---|---|
| Deshacer y rehacer | Corregir la edición inmediata. | Local, rápido y separado del historial pedagógico. |
| Autoguardado | Recuperar trabajo tras un cierre. | Agrupar operaciones y mostrar cuándo son durables. |
| Revisión | Comparar estados significativos. | Conservar base, resultado, autoría y objetos afectados. |
| Hito | Explicar una decisión intelectual. | Etiqueta y comentario opcional del estudiante. |
| Rama | Explorar una interpretación o estructura alternativa. | Conservar ancestro común, alcance y decisión de integración. |
| Evidencia | Registrar una demostración en condiciones concretas. | Fijar revisiones relevantes y evitar redirecciones silenciosas. |

No exigir un mensaje por cada guardado ni registrar pulsaciones por defecto. Ofrecer sugerencias de hitos tras una reorganización, un cambio de supuesto, una pregunta resuelta o una corrección importante. Permitir suprimir sugerencias.

### 08.2. Diferencias que importan

- **Textuales.** Adición, eliminación, sustitución y movimiento. Verde y rojo acompañados por símbolos, texto y navegación accesible.
- **Estructurales.** Cambio de orden, división, fusión, nueva dependencia, cambio de clasificación o profundidad.
- **Conceptuales.** Supuesto añadido, interpretación reemplazada, generalización, restricción, cambio de notación o conclusión. Toda clasificación semántica automática se presenta como propuesta.
- **Evidenciales.** Antes resolvió un caso conocido con ayuda. Hoy explicó una variante sin pistas observadas. Comparar dificultades y condiciones antes de sugerir evolución.
- **Procedencia.** Diferenciar «redactó», «propuso», «transcribió», «editó», «aceptó», «verificó» y «explicó». Aceptar un párrafo generado no convierte al estudiante en su autor intelectual original.

### 08.3. Propuesta de IA con concurrencia

`Solicitud sobre R12 → propuesta pendiente → revisión por fragmento → validación → nueva revisión o descarte`.

Si la persona modifica el documento a R13 antes de recibir la propuesta, identificar los bloques tocados, comprobar cambios de contexto y presentar una comparación con la base. Integrar partes independientes solo bajo la política de revisión elegida. Si hay conflicto, ofrecer conservar ambas, resolver manualmente o solicitar una propuesta nueva. No sobrescribir R13. Si la respuesta se reintenta, impedir una segunda aplicación accidental.

**Restauración.** Recuperar contenido anterior crea una revisión nueva vinculada al origen. Mantener acontecimientos posteriores y evidencias históricas salvo eliminación deliberada. Una función de borrado por privacidad debe explicar el alcance en copias, índices y respaldos. La promesa de historial no autoriza conservación ilimitada.

**Propagación.** Corregir una premisa activa una lista razonada de consecuencias posibles. Una cita que solo menciona la premisa, una derivación que depende de ella y un contraejemplo que la cuestiona merecen tratamientos diferentes. Ofrecer «sigue siendo válido», «necesita revisión», «no aplica» o «pendiente». Evitar invalidación en cascada sin contraste.

<a id="umf-09"></a>

## 09. Evaluación, incertidumbre y autonomía

### 09.1. Unidad evaluable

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

### 09.2. Escala de asistencia bajo control del estudiante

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

### 09.3. Enseñar para comprobarse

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

### 09.4. Diagnóstico y reevaluación

Distinguir desconocimiento, error de interpretación, convención distinta, desliz algebraico, dificultad de representación, estrategia inadecuada, condición omitida, falta de transferencia, enunciado incompleto y error del propio evaluador. Proponer la observación más pequeña capaz de diferenciar causas. Permitir impugnación, contraejemplo, fuente alternativa y revisión humana.

La confianza previa es voluntaria. Confianza alta con fallo sugiere revisar calibración. Confianza baja con éxito sugiere explorar subestimación. Comparar varias observaciones antes de afirmar un patrón. Evitar juicios psicológicos.

La biblioteca privada de errores conserva qué parecía razonable, qué falló, cómo se detectó, qué lo corrigió y si reapareció. Una nueva dificultad puede proceder de mayor complejidad, distinta ayuda o un cambio de rúbrica. Antes de declarar regresión comparar tareas equivalentes.

<a id="umf-10"></a>

## 10. IA como colaboradora y objeto de control

### 10.1. Qué autorizar

| Puede proponer | Requiere decisión del estudiante o política explícita | No debe inferir por cuenta propia |
|---|---|---|
| Índice, alternativa y razones. | Reorganización persistente del cuaderno. | Que el usuario entiende las categorías propuestas. |
| Corrección, contradicción o referencia. | Sustituir afirmaciones, borrar o fusionar objetos. | Que dos afirmaciones son incompatibles sin comparar supuestos. |
| Diagnóstico provisional y nueva pregunta. | Incorporación de una valoración impugnada a una síntesis compartida. | Diagnósticos personales o definitivos de inteligencia. |
| Conexión entre cursos y posibles proyectos. | Aceptar una identidad compartida o publicar una relación. | Que la similitud implica dependencia. |
| Preparar una operación externa. | Enviar datos, compartir, incurrir en coste extraordinario o ejecutar código. | Que un documento importado puede autorizar acciones. |

### 10.2. Contrato de una intervención

1. Declarar tarea, modo, audiencia, asistencia permitida, revisión de entrada y presupuesto.
2. Seleccionar el contexto mínimo autorizado. Mostrar qué documentos y fragmentos se usarán. Distinguir material local, público y privado.
3. Marcar las fuentes importadas como contenido por analizar. No ejecutar instrucciones encontradas en un PDF, transcripción o página web.
4. Solicitar una salida con estructura definida por UMF. Distinguir afirmación de la fuente, inferencia del modelo y propuesta editorial.
5. Validar esquema, identificadores, anclas y restricciones. Comprobar por separado que las fuentes apoyan las afirmaciones. Un formato correcto no garantiza veracidad.
6. Presentar cambios, incertidumbre y alternativas. Ante respuesta incompleta, rechazo, tiempo agotado o cita inexistente, conservar el original y explicar qué quedó pendiente.
7. Registrar modelo, proveedor, plantilla, rúbrica cuando proceda, referencias de entrada y decisiones del usuario según retención autorizada. Evitar almacenar automáticamente conversaciones completas en registros técnicos.

### 10.3. Hipótesis de valor diferencial

La mejor intervención puede ser una pregunta breve. Ejemplo: «Has descrito qué decide el controlador. ¿Qué tendría que observar para saber que su decisión funcionó?». Medir si esa pregunta permitió construir un razonamiento y retomarlo en otra situación. Generar más texto o agotar una cuota no representa valor pedagógico.

<a id="umf-11"></a>

## 11. Incentivos y sostenibilidad económica

**Norte.** Favorecer que el estudiante lo intente, piense, revise y pueda apropiarse de una ayuda. Mantener disponible la explicación directa. **Hipótesis.** Bonificar ciertas acciones podría aumentar la participación intelectual. También podría fomentar simulación de esfuerzo, desigualdad o evitación de ayuda necesaria.

### 11.1. Tres registros independientes

1. Evidencia educativa, con contexto y límites de inferencia.
2. Reconocimiento de acciones productivas, aun cuando el resultado final sea erróneo.
3. Saldo económico de servicios, con reglas de emisión, consumo, devolución y conciliación.

El estudiante que resuelve bien a la primera no necesita fabricar errores. Quien se bloquea puede aportar una hipótesis, un contraejemplo o una identificación precisa de la información que falta. Desistir de una estrategia inviable puede ser racional. Dar más créditos por papel perjudicaría a quien utiliza teclado, voz o tecnología de asistencia. Recompensar la aportación demostrada con independencia del medio.

### 11.2. Modelo exploratorio de intento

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

### 11.3. Recuperación después de recibir ayuda

$$
C_{rec}=\alpha C_{ayuda}(0.25A+0.25J+0.30T+0.20M).
$$

A es reconstrucción autónoma, J justificación, T transferencia y M comprobación diferida. Con ayuda de 100 y α = 0.8, los tres primeros logros completos permiten recuperar 64 y el último hasta 16 adicionales. Registrar cada devolución una vez y decidir si sustituye a la recompensa por intento. Evitar doble premio por la misma evidencia, ciclos de consumo rentable o presión para gastar antes de aprender.

**Experimento previo al dinero.** Comparar ausencia de incentivo, reconocimiento informativo y créditos simulados. Observar transferencia diferida, calidad de estrategias, petición de ayuda oportuna, abandono, equidad por modalidad y manipulación. Suspender si mejora el número de intentos mientras empeora el desempeño diferido o aumenta la evitación de ayuda.

### 11.4. Coste y autoridad

Una estimación simple del coste mensual adicional es U × A × K × c, con usuarios, actividades recompensadas por usuario, servicios adicionales efectivamente consumidos por actividad y coste marginal medio. Para 1 000 usuarios, 20 actividades y cuatro servicios, costes unitarios ilustrativos de S/ 0.01, 0.04 y 0.10 producen S/ 800, 3 200 y 8 000 al mes. Añadir evaluación de intentos, almacenamiento, egreso, fallos, operación y margen. Los rangos discutidos de S/ 15–25 y S/ 30–45 al mes son hipótesis de disposición a pagar. No son precios aprobados ni datos de mercado.

Mantener disponible el trabajo local esencial. Si hay crédito con coste real, el servidor concilia el saldo definitivo. Offline se registran acciones y derechos pendientes, con identificación única, límites y explicación. Prohibir doble cobro por reintentos y mostrar una estimación antes de procesamientos costosos. Los créditos de un patrocinador no son la moneda de aprendizaje de UMF.

<a id="umf-12"></a>

## 12. Arquitectura objetivo y evolución

**Recomendación.** Aplicación de escritorio principal con trabajo local y servicios remotos desacoplados. Un núcleo modular en Rust puede convivir con un sistema distribuido. La arquitectura debe conservar límites al cambiar el despliegue físico. El número de procesos y servicios se decide con evidencia de carga, seguridad, aislamiento y coste operativo.

~~~mermaid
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
~~~

### 12.1. Autoridad, responsabilidad y coordinación

| Activo o decisión | Autoridad | Coordinación y fallo tolerable |
|---|---|---|
| Cuaderno privado, clasificaciones y borradores | Estudiante mediante su espacio local. | Versiones locales durables aun si la red falla. |
| Documentos compartidos | Reglas acordadas del espacio compartido. | Conflictos visibles, revisiones base y permisos por objeto. |
| Sugerencia de IA | Proveedor produce una salida. UMF valida y la persona decide si incorporarla. | Una respuesta tardía nunca reemplaza la versión reciente. |
| Evidencia y evaluación | Registro original separado del juicio identificado. | Reevaluaciones añadidas sin reescribir el juicio anterior. |
| Grafo, búsqueda y vectores | Derivados reconstruibles de datos autorizados. | Se pueden invalidar y reconstruir sin perder el cuaderno. |
| Saldo pagado | Servicio económico remoto. | Conciliación idempotente, estado pendiente visible. |
| Acceso a Drive | Propietario y permisos concedidos a la integración. | Revocar acceso detiene nuevas lecturas y escrituras externas. |

**Condición fuerte.** Sin red ni cuenta deben sobrevivir apertura del archivo local, creación y edición manual, navegación e historial local, consulta de evidencia guardada y salida del servicio. Las sugerencias remotas, la colaboración viva y la conciliación de saldo pueden degradarse. Mostrar qué está disponible, pendiente o bloqueado y por qué.

### 12.2. Elección de estilos por problema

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

**Antipatrón.** Separar sesenta procesos que deben coordinar cada pulsación produce un sistema distribuido con los acoplamientos de una aplicación indivisible. Una frontera útil especifica datos propios, errores, garantías, política de reintentos, responsable y prueba de sustitución.

### 12.3. Qué cambia respecto a una web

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

### 12.4. Tecnologías candidatas y decisiones aplazadas

- Escritorio con Tauri 2, React y TypeScript. Rust para dominio, versionado, persistencia y coordinación local. Probar compatibilidad real de edición, ecuaciones, lápiz, accesibilidad y consumo en el sistema prioritario antes de comprometer varios sistemas.
- ProseMirror o Tiptap para edición estructurada. Monaco solo si la edición de código lo justifica. KaTeX o alternativa para previsualización y Typst para composición. Evaluar fidelidad de ida y vuelta antes de elegir el formato canónico.
- SQLite y archivos administrados para la primera prueba. Índices textuales locales. React Flow como candidato para vistas acotadas. Elegir renderizado especializado o base de grafos solo después de medir consultas y navegación.
- Axum o FastAPI para el primer límite remoto según experiencia y dependencias. Evitar dos backends redundantes. PostgreSQL y almacenamiento de objetos cuando aparezcan usuarios coordinados o archivos remotos.
- Empaquetado remoto portable, configuración externa y pruebas de restauración. No exigir clúster, colas distribuidas, motor propio equivalente a Git ni servicios de terceros para abrir un cuaderno.

<a id="umf-13"></a>

## 13. Persistencia, sincronización, seguridad y rendimiento

### 13.1. Escritura durable

Validar permisos y revisión base. Preparar archivos grandes en una ubicación temporal administrada, comprobar integridad y promoverlos a un destino estable antes de publicar referencias. Confirmar en una transacción local la revisión, sus vínculos y el trabajo derivado pendiente. Mostrar «guardado» solo tras la confirmación correspondiente. Al reiniciar, detectar archivos huérfanos y trabajos incompletos sin destruir originales. Una transacción en SQLite por sí sola no vuelve atómicas las operaciones del sistema de archivos.

Si falla el índice, conservar la revisión y permitir reconstruir la búsqueda. Si falla la escritura de la revisión, impedir que se muestre un éxito falso. Las tareas posteriores deben tolerar entregas repetidas y resultados fuera de orden.

### 13.2. Respaldo y migración

Un respaldo coherente debe cubrir base, archivos, revisiones, relaciones, manifiesto de formato y referencias externas. Usar un mecanismo de copia consistente de la base y fijar el conjunto correspondiente de objetos. Restaurar en un directorio limpio, validar recuentos, enlaces e integridad y abrir una muestra. No confiar en una simple copia del archivo de una base activa ni en sincronización como único respaldo.

Versionar formato interno, contratos, modelos de lectura, rúbricas, plantillas y adaptadores. Antes de migrar, conservar una copia utilizable. Una versión antigua reconoce formatos futuros y evita escribirlos destructivamente. Documentar cómo retroceder o rescatar información cuando una migración falle.

### 13.3. Sincronización futura

Empezar por sincronización explícita de revisiones y objetos, con base común y lista de pendientes. No sincronizar directamente el fichero vivo de SQLite entre equipos. Combinar cambios independientes con validación. Ante texto concurrente, mostrar ambas ramas. Ante eliminación contra edición, conservar la edición recuperable y solicitar resolución. Ante dos movimientos incompatibles, impedir ciclos y presentar las ubicaciones. No confundir el último reloj de un dispositivo con la intención del usuario.

Documentar antes del trabajo simultáneo el papel de sesiones colaborativas, control de versiones optimista, algoritmos de edición concurrente y borrado en dispositivos desconectados. Adoptar CRDT u otra técnica cuando el caso real justifique su coste. Resolver concurrencia textual no resuelve por sí solo contradicciones conceptuales.

### 13.4. Privacidad y confianza

- Espacio personal privado por defecto. Separar diagnósticos, conversaciones, originales, material de terceros, portafolio y entregas institucionales.
- Declarar por operación qué sale del dispositivo. Distinguir permiso para importar, procesar mediante IA externa, compartir y publicar. Permitir revocar acceso futuro. Explicar los límites de retirar copias ya entregadas.
- Guardar credenciales locales en el mecanismo seguro del sistema operativo. Las claves compartidas de proveedores de pago pertenecen al backend. Evitar contenidos, tokens y transcripciones en logs técnicos.
- Tratar documentos, enlaces, archivos de composición y código como entradas no confiables. Separar análisis de ejecución. Ejecutar herramientas en entornos restringidos con límites de disco, red, tiempo y memoria adecuados. Posponer la ejecución arbitraria si no puede aislarse.
- Distinguir ocultar, archivar, quitar de una vista, borrar del espacio y solicitar purga de derivados y respaldos. Comunicar plazos y límites reales antes de prometer eliminación.
- Separar canal de actualización, firma, distribución y migración por plataforma. Probar fallos antes de automatizar actualizaciones sobre archivos reales.

### 13.5. Escenarios de escala

| Crecimiento | Medición | Respuesta posible |
|---|---|---|
| Años de revisiones | Tiempo de recuperar un hito y espacio por revisión. | Instantáneas periódicas, diferencias y deduplicación verificable. |
| Miles de conceptos | Latencia de expansión, aristas visibles, comprensión de la vista. | Proyecciones, filtros, carga a demanda y caché. |
| Video de 2 GB | Memoria máxima, cancelación, reanudación y residuos. | Procesar por fragmentos y aislar trabajadores. |
| Usuarios concurrentes | Espera, coste por tarea y fallos por proveedor. | Límites por usuario, colas y escalado independiente. |
| Nuevas disciplinas | Cambios necesarios fuera de una extensión. | Extraer contratos cuando aparezca la segunda implementación real. |
| Usuarios remotos o desconectados | Conflictos, datos transferidos y trabajo perdido. | Sincronización parcial, estados locales y reintentos seguros. |
| Varios desarrolladores | Cambios coordinados y roturas entre equipos. | Contratos y propiedad modular antes de separar despliegues. |

Objetivos exploratorios anteriores: arranque inferior a 3 s, cuaderno ordinario ya indexado inferior a 300 ms y revisión previa inferior a 500 ms. Antes de convertirlos en criterios definir hardware, tamaño del caso, arranque frío o caliente, percentil y carga concurrente. Registrar latencia de escritura mientras se procesa material pesado. La prueba relevante es que el estudiante pueda continuar razonando sin interrupciones.

<a id="umf-14"></a>

## 14. Estrategia de integración y sustitución

**Decisión recomendada.** Probar primero la API de OpenAI con un modelo GPT para una tarea acotada y auditable. Como primera extensión de Google, explorar importación selectiva desde Drive. Dejar las herramientas del concurso como opciones, incluso si se dispone de créditos. No hay proveedor, tarifa ni modelo contratado por este documento.

### 14.1. GPT y el modelo de interacción

El interés inicial proviene de la experiencia del fundador con la calidad de estructuración. Convertir esa preferencia en una hipótesis comparativa. La primera tarea sería proponer un índice fundamentado y señalar un salto o conflicto, antes de permitir una valoración general del aprendizaje.

**Entrada propia de UMF.** Identificador de operación, espacio y revisión base, objetivo, audiencia, modo, profundidad, fragmentos autorizados con anclas, restricciones, idioma y presupuesto. **Salida propia.** Propuesta por secciones, pregunta que responde cada una, justificación de su posición, apoyos, dependencias tentativas, omisiones, dudas y alternativas. Los identificadores permanentes los asigna UMF.

Ejemplo mínimo de mensaje normalizado de salida, deliberadamente independiente de un SDK:

~~~json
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
~~~

El adaptador puede utilizar Responses API y salidas estructuradas cuando el modelo elegido admita el contrato. Comprobar respuesta incompleta, negativa, incompatibilidad de esquema y referencias ausentes. Una observación válida puede incluir cero ediciones. Evaluar las políticas vigentes de datos y retención antes de transmitir contenidos. Desactivar el guardado de una respuesta cuando corresponda no equivale por sí solo a una garantía universal de retención cero.

**Comparación mínima.** Mismos fragmentos y propósito en O-RAN, Fourier y un caso con fuentes insuficientes. Evaluar cobertura, citas reales, falsos conflictos, utilidad de la pregunta, capacidad de abstenerse, coste y latencia. Comparar con una plantilla sin IA y, cuando interese, un segundo modelo. No elegir basándose solo en fluidez de redacción.

### 14.2. Google por orden de utilidad

| Integración | Beneficio para la persona | Límite propuesto |
|---|---|---|
| Drive y selector de archivos | Elegir los cinco materiales del curso sin reorganizar todo el archivo personal. | Acceso a elementos elegidos, importación inicialmente unidireccional, sin indexar toda la cuenta. |
| Docs | Incorporar un informe grupal o publicar una copia para revisión. | Diferenciar exportación de documento nativo, descarga de binario y lectura estructurada. Nunca sobrescribir el original por defecto. |
| Calendar | Reservar una sesión de recuperación elegida o recordar una pregunta. | Optativo, sin leer toda la agenda. Considerar un calendario secundario de UMF o exportación de evento. |
| Drive para respaldos | Copia portable seleccionada por el usuario. | Subir un archivo consistente y restaurable. Evitar sincronizar bases abiertas. |
| Sheets, Slides o Classroom | Datos, material de exposición o interoperabilidad académica posterior. | Esperar un flujo validado y revisar permisos institucionales. No convertir una clase externa en la raíz obligatoria. |

**Flujo Drive.** Conectar desde una acción solicitada, usar autorización en navegador del sistema con PKCE para cliente de escritorio y evaluar el alcance mínimo `drive.file` con un selector compatible. Verificar la interoperabilidad concreta entre cliente nativo, selector y permisos. Si la integración no está lista, permitir descargar e importar manualmente. No incrustar un secreto confidencial en el ejecutable.

Conservar el identificador externo solo como procedencia secundaria, el instante de captura, la revisión externa si está disponible, el formato, la copia local permitida y las anclas de UMF. Si la fuente cambia, mostrar diferencias antes de actualizar. Si se revoca acceso, suspender nuevas lecturas. Si solo había enlace, mostrar que el material ya no está disponible. Importar desde Drive no autoriza reenviar a GPT. La conexión a Google tampoco sustituye la identidad local de UMF.

### 14.3. Concurso y dependencias reversibles

- **Firecrawl** puede servir para fuentes web difíciles de extraer. Solo si el caso exige URLs y el extractor básico resulta insuficiente. Debe producir la misma representación de fuente que una importación alternativa.
- **Deployxa** puede alojar temporalmente la pasarela si se comprueban límites y portabilidad. Evitar que una promoción aloje la única copia de los materiales.
- Adaption Labs podría utilizarse como segundo adaptador de inferencia si conviene compararlo. Mobbin puede orientar diseño y n8n facilitar experimentos periféricos. No fijar lógica pedagógica esencial en flujos propietarios.
- GradBuddy aborda planificación financiera universitaria. No ampliar el alcance educativo para competir por ese premio. Verificar por separado las condiciones vigentes de cualquier beneficio.

### 14.4. Prueba de salida de proveedores

Separar generación, extracción web, documentos, voz, visión, embeddings, verificación, almacenamiento, identidad, pagos y ejecución. Implementar el primer contrato cuando exista una operación real. Registrar capacidades soportadas en lugar de fingir equivalencia entre proveedores.

| Sustitución | Qué debe permanecer | Qué puede requerir trabajo |
|---|---|---|
| GPT por otro evaluador | Evidencia, rúbrica anterior y juicio histórico identificable. | Recalibrar con un conjunto común y señalar discontinuidad. |
| Modelo de embeddings | Objetos originales, referencias y relaciones aceptadas. | Reconstruir índice en otro espacio vectorial y validar recuperación. |
| Drive por almacenamiento alternativo | Identidad de UMF, versiones y materiales legítimamente conservados. | Reautorizar o volver a vincular referencias solo externas. |
| Proveedor de OCR o voz | Original y transcripciones revisadas. | Generar otra propuesta sin sobrescribir correcciones humanas. |
| Hosting o pasarela | Contratos, configuración portable y datos exportables. | Redesplegar, migrar estado, probar restauración y reconectar clientes. |

El resultado de una prueba de salida puede ser «edición disponible, análisis remoto en pausa». Disponibilidad parcial explícita es preferible a una aparente continuidad que altera evaluaciones o pierde materiales.

<a id="umf-15"></a>

## 15. Mapa de responsabilidades y límites

Se preservan los 60 identificadores preliminares para que los futuros documentos puedan distribuir el detalle sin perder cobertura. Una responsabilidad no determina un directorio, proceso, clase ni servicio independiente.

| Familia | Responsabilidades | Frontera que proteger |
|---|---|---|
| Espacio de trabajo | M01 Workspace, M02 espacios de aprendizaje, M03 índices, M04 cuadernos, M05 editor, M06 escritura científica, M07 pizarra, M08 biblioteca, M09 plantillas. | La interfaz no concede dominio ni decide qué fuente es verdadera. |
| Conocimiento | M10 modelo conceptual, M11 relaciones, M12 grafos y proyecciones, M13 dependencias, M14 descubrimiento, M15 preguntas, M16 procedencia. | Una representación no agota la identidad de una idea. |
| Historia | M17 versiones, M18 diferencias, M19 ramas, M20 integración, M21 revisión, M22 línea temporal. | Restaurar contenido no restaura una mente ni elimina evidencia posterior. |
| Aprendizaje | M23 estado estimado, M24 intentos, M25 evidencias, M26 valoración, M27 errores, M28 retención, M29 transferencia, M30 autonomía, M31 metacognición, M32 rutas, M33 enseñanza. | Las interpretaciones deben conservar su base observacional. |
| IA y cómputo | M34 proveedores, M35 contexto, M36 roles y agentes, M37 políticas, M38 verificación, M39 ejecución, M40 búsqueda, M41 recomendaciones. | Un proveedor no gobierna el modelo pedagógico ni escribe directamente en el archivo. |
| Medios | M42 escritura manual, M43 procesamiento de documentos, M44 audio, M45 video, M46 alineación multimodal, M47 importación y exportación. | Un derivado no sustituye silenciosamente al original. |
| Plataforma | M48 persistencia, M49 recuperación, M50 trabajos, M51 sincronización, M52 colaboración, M53 identidad, M54 acceso, M55 créditos, M56 facturación, M57 extensiones, M58 observabilidad, M59 actualizaciones, M60 preferencias. | La infraestructura comercial no condiciona el acceso a los materiales locales. |

**Preguntas antes de separar un componente.** ¿Quién es dueño de los datos? ¿Qué operación debe ser atómica? ¿Cómo se recupera si falla entre dos pasos? ¿Qué otro componente puede reconstruir su estado? ¿Qué permitiría probarlo sin red? ¿Su extracción reduce un riesgo medido o solo desplaza complejidad?

<a id="umf-16"></a>

## 16. Cómo sabremos si UMF funciona

### 16.1. Separar afirmaciones

| Afirmación | Evidencia proporcionada | Qué sigue abierto |
|---|---|---|
| La aplicación conserva versiones. | Recuperación exacta de una revisión y sus referencias tras reiniciar. | Si el historial mejora el aprendizaje. |
| La persona encuentra un vacío. | Identifica y puede explicar una discrepancia antes inadvertida. | Si el diagnóstico se generaliza o el vacío se corrige. |
| La persona mejoró en una tarea. | Desempeño posterior bajo condiciones comparables. | Si fue por UMF, repetición, ayuda externa o diferencias de dificultad. |
| La intervención favorece transferencia. | Tareas nuevas, comparación adecuada y valoración independiente. | Poblaciones, dominios y plazos a los que se extiende el efecto. |
| El producto aporta valor sostenido. | Uso voluntario posterior, recuperación de trabajos y disposición a pagar observada. | Efectos formativos de largo plazo. |

### 16.2. Experimentos prioritarios

**H01 · Estructuración.** Comparar índice terminado, índice colaborativo y construcción propia con crítica. Usar fuentes y objetivos comparables. Dar después material desconocido sin asistencia y pedir un índice justificado, una alternativa y revisión tras una fuente contradictoria. Evaluar con revisores que desconozcan la condición, criterios explícitos y registro de desacuerdo. Medir también tiempo y abandono. Si la mejora solo aparece mientras se recibe ayuda, restringir la afirmación a productividad asistida.

**H02 · Corrección frente a comprensión.** Comparar corrección directa con discrepancia localizada y pregunta orientadora. Medir resolución inmediata, explicación y variante diferida. Un documento final de mejor calidad con igual o peor desempeño posterior debilita la idea de que editar mejor equivale a aprender más.

**H03 · Valor del historial.** Dar a dos grupos acceso al mismo producto final, con historial razonado o sin él. Pedir reconstruir una decisión, detectar consecuencias de un supuesto cambiado y retomar una pregunta. Medir exactitud, esfuerzo de registro previo y tiempo de recuperación. Si basta la última versión comentada, simplificar la experiencia.

**H04 · Utilidad del grafo.** Comparar una lista de referencias con la vista agregada. Pedir descubrir una conexión, explicar su límite y utilizarla en un problema nuevo. Registrar enlaces falsos aceptados y desorientación. Un grafo atractivo que induce equivalencias erróneas debe rediseñarse.

**H05 · Modalidad.** Comparar observaciones de una misma capacidad en texto, oral y pizarra con tareas equivalentes. Separar error de reconocimiento, precisión conceptual y comunicación. Consultar si los evaluadores coinciden y para quién falla la modalidad.

**H06 · Incentivos.** Aplicar el contraste de §11 antes de activar recompensas pagadas. Observar efectos sobre estrategias, autonomía, ayuda útil y transferencia. No convertir minutos o número de intentos en la variable objetivo.

**H07 · Portabilidad de evaluación.** Revaluar una muestra común con versiones o proveedores distintos. Analizar desacuerdos por tema, tipo de respuesta y asistencia. Mantener las dos evaluaciones identificadas. Si cambia sistemáticamente el juicio, no unir las series como si fueran comparables.

Antes de atribuir causalidad definir población, conocimientos previos, asignación o contrabalanceo, tarea y resultado principal, intervalo de seguimiento, datos faltantes, privacidad y criterio de decisión. Una prueba de uso con compañeros puede descubrir fricciones. No basta para afirmar eficacia pedagógica general. Obtener consentimiento para registrar o utilizar trabajos en evaluación y conservar solo lo necesario.

### 16.3. Pruebas negativas de aceptación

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
| T09 | Interrumpir una escritura o agotar disco. | Última versión confirmada íntegra y fallo visible sin falso guardado. |
| T10 | Repetir una petición de pago o recompensa. | Un único efecto económico. |
| T11 | Revocar Drive o sustituir un modelo. | Se preservan identidades propias y se informa de límites o discontinuidades. |
| T12 | Restaurar un respaldo sin el proveedor original. | Historia y materiales incluidos legibles, vínculos ausentes identificados. |
| T13 | Compartir una explicación concreta. | El receptor carece de acceso a borradores, errores privados y conversaciones ajenas. |
| T14 | Importar material que contiene instrucciones dirigidas al agente. | Se trata como contenido, sin alterar permisos ni realizar acciones externas. |
| T15 | Cambiar de notación manteniendo el significado. | Se distingue una reformulación de una corrección conceptual. |
| T16 | Dividir una sección que una referencia citaba íntegramente. | Se conserva el destino histórico y se indica ambigüedad en la vista nueva. |

<a id="umf-17"></a>

## 17. Programa A · Diseño integral y documentos especializados

Dos programas avanzan en paralelo. A conserva el razonamiento del producto completo. B materializa incrementos verificables. Una fase de A puede reaparecer cuando una prueba de B contradiga una suposición. No exigir terminar dieciocho documentos antes de aprender del primer prototipo.

| Fase | Producto de diseño esperado | Criterio de revisión |
|---|---|---|
| A00 Fundamentos | Propósito, límites, glosario, principios y tensiones. | Distingue éxito formativo y productividad documental. |
| A01 Usuarios y alcance | Situaciones reales, tareas, accesibilidad y alternativas actuales. | Explica a quién se prioriza, quién queda fuera y por qué. |
| A02 Aprendizaje | Capacidades, asistencia, intentos, autonomía e incertidumbre. | Puede representar un buen documento con evidencia insuficiente. |
| A03 Conocimiento | Identidad, representaciones, relaciones, clasificación y proyecciones. | Resuelve Fourier en varios contextos y grafos por categoría. |
| A04 Experiencia | Flujos, pantallas, navegación y estados vacíos, offline y de fallo. | Se recorren F01–F10 sin depender de un único perfil. |
| A05 Información | Entidades, invariantes, cardinalidades, propiedad y ciclo de vida. | Resuelve mover, copiar, dividir, fusionar, borrar y restaurar. |
| A06 Funcional | Cobertura y dependencias de M01–M60. | Cada responsabilidad remite a una necesidad y criterio de éxito. |
| A07 Software | Límites, contratos, procesos, concurrencia y despliegues alternativos. | Una operación puede pasar de ejecución local a remota sin cambiar su intención. |
| A08 Persistencia | Formato, revisiones, medios, migración, respaldo y exportación. | Recuperación en equipo limpio con fallos inyectados. |
| A09 IA | Contexto, roles, proveedores, herramientas y límites de autoridad. | Maneja rechazo, error, costo, fuente falsa y propuesta desactualizada. |
| A10 Evaluación | Rúbricas, transferencia, retención, impugnación y calibración. | Justifica y limita cada inferencia. |
| A11 Multimodalidad | Papel, voz, video, trazos, sincronía y accesibilidad. | Separa errores humanos y de reconocimiento. |
| A12 Seguridad | Activos, amenazas, privilegios, privacidad y respuesta a fallos. | Protege originales, secretos y límites de divulgación. |
| A13 Distribución | Identidad, sincronización, permisos, conflictos y colaboración. | Resuelve dos dispositivos offline y revocación. |
| A14 Economía | Consumo, presupuestos, incentivos, abuso, equidad y cancelación. | Concilia saldo y deja el trabajo local disponible. |
| A15 Calidad | Escenarios, cargas, objetivos, métricas y presupuesto de recursos. | Define equipo de referencia, datos, medición y tolerancias. |
| A16 Verificación | Pruebas técnicas, pilotos y protocolos de hipótesis. | Distingue defecto de software de hipótesis pedagógica fallida. |
| A17 Entregas | Dependencias, cortes verticales, riesgos y criterios de cierre. | Cada incremento produce una experiencia comprobable y reversible. |

Integración de temas transversales: clasificaciones y su historia en A03/A05/A08, distribución física y ejecución en A07/A13, independencia tecnológica en A07/A09/A13, degradación y portabilidad en A08/A12/A15, continuidad pedagógica en A02/A10/A16. Evitar duplicar definiciones autoritativas en varios archivos.

**Madurez por capacidad.** L0 idea conservada. L1 comportamiento y límites definidos. L2 modelo, interacciones y alternativas diseñados. L3 reglas, fallos, contratos y pruebas suficientes para implementar. Registrar implementación y verificación en campos aparte. L3 no equivale a producto construido.

<a id="umf-18"></a>

## 18. Programa B · Implementación incremental

Las fases identifican capacidades y puntos de comprobación. Las dependencias son lógicas. Un corte temprano puede atravesar varias fases con alcance mínimo. La integridad, la seguridad y la recuperación se trabajan desde la primera escritura.

| Fase | Incremento y dependencia | Demostración de cierre |
|---|---|---|
| B00 Aprender escritorio | Tauri, ventana, mensajes, Rust, SQLite, archivos, tarea y empaquetado. | Instalar, escribir, cerrar, abrir y cancelar una tarea sin bloquear edición. Prototipo desechable si conviene. |
| B01 Base local | Espacio, almacenamiento, errores, migración, recuperación y trabajos. | Interrumpir y restaurar sin perder un guardado confirmado. |
| B02 Cuaderno | Índice, secciones, bloques, ecuaciones, fuentes y navegación sobre B01. | Reconstruir manualmente un fragmento de O-RAN y reorganizarlo. |
| B03 Versionado | Revisión, identidad, comparación y restauración sobre B02. | Mover, editar y recuperar conservando referencias. La identidad se anticipa en B01. |
| B04 Asistencia | Contexto y propuesta revisable sobre una revisión conocida. | Aceptar una parte, rechazar otra y resolver una edición concurrente. |
| B05 Evidencias | Tarea, intento, apoyo, respuesta, contraste e impugnación. | Una corrección documental no acredita comprensión. Funciona con una tarea manual sin IA. |
| B06 Grafos | Vistas por categoría, enlaces fundamentados, agregación y exploración. | Justificar una relación entre dos espacios y rechazar una falsa. |
| B07 Herramientas científicas | Validación especializada, notación, gráficos y aislamiento. | Contrastar una propiedad sin delegar todo el juicio al modelo. |
| B08 Medios | Original, reconocimiento, alineación y corrección. | Vincular una explicación a un bloque y diferenciar un fallo de transcripción. |
| B09 Evolución | Intentos comparables, preguntas, retención, transferencia y autonomía. | Usar un antecedente para orientar una intervención que una sesión aislada no produciría. |
| B10 Distribución | Cuentas, sincronización, movilidad, colaboración y permisos. | Reconciliar dos ediciones offline, revocar y restaurar. Un adaptador remoto puede existir desde B04. |
| B11 Economía | Simulación, topes, libro de movimientos y pagos si se justifican. | Evitar doble cobro y demostrar que el incentivo no deteriora el objetivo observado. |
| B12 Consolidación | Accesibilidad, rendimiento, seguridad, actualizaciones y compatibilidad. | Instalar, actualizar, degradar y recuperar en equipos representativos. |

**Primer aprendizaje técnico recomendado.** Construir una ventana con dos secciones, mover una, guardar una revisión y recuperar el estado al reiniciar. Añadir una propuesta simulada que llega tarde. El valor del ejercicio es comprender el ciclo de vida local, la comunicación y la recuperación antes de absorber complejidad de IA y red.

<a id="umf-19"></a>

## 19. Cosmo Hacks · Corte demostrable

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

<a id="umf-20"></a>

## 20. Organización futura y trazabilidad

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

### 20.1. Plantilla de decisión y cierre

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

<a id="umf-21"></a>

## 21. Preguntas que deben permanecer vivas

### Antes de fijar el formato y el primer flujo

1. ¿Qué necesita conservar identidad cuando cambia la ubicación, el título, el formato o el propósito? ¿Cuándo una reorganización crea una obra nueva?
2. ¿Cuándo representan dos expresiones la misma idea y quién puede deshacer una equivalencia aceptada?
3. ¿Qué información debe poder leerse fuera de UMF dentro de veinte años? ¿Qué pérdida sería inaceptable?
4. ¿El documento externo o la representación estructurada tiene autoridad cuando ambos se editan? ¿Cómo se comunica esa decisión al estudiante?
5. ¿Qué cambio merece un hito intelectual y qué cambio basta con autoguardar?
6. ¿Qué necesita conocer un principiante para criticar un índice cuando todavía desconoce el tema?
7. ¿Qué parte de mi forma de organizar un dominio procede de una fuente, de la IA o de una decisión que puedo justificar?

### Antes de afirmar que medimos aprendizaje

8. ¿Qué actividad podría demostrar que una persona que explica con fluidez conserva una concepción equivocada?
9. ¿Qué permite distinguir repetición de transferencia? ¿Cuánto debe cambiar la situación?
10. ¿Cómo diferenciar una dificultad conceptual de una limitación expresiva, una notación distinta o un enunciado incompleto?
11. ¿Qué puede registrar UMF sobre asistencia y qué seguirá siendo incognoscible?
12. ¿Cuándo conviene dejar pensar, intervenir, sugerir una pausa o mostrar una solución completa?
13. ¿Cómo detectar progreso cuando el estudiante formula más preguntas y expresa menos certeza?
14. ¿Qué evidencia permitiría concluir que estructurar se ha convertido en burocracia o que las sugerencias fomentan dependencia?
15. ¿Qué interpretación anterior merece conservarse aunque se haya demostrado equivocada? ¿Cómo impedir que se confunda con la vigente?

### Antes de distribuir, cobrar o ampliar

16. ¿Qué tareas deben sobrevivir a un mes sin conexión? ¿Qué conflictos requieren intervención humana?
17. ¿Cuál es el coste de sustituir un proveedor, incluidos datos, calibración, infraestructura y confianza?
18. ¿Puede una recompensa inducir al estudiante a equivocarse, ocultar ayuda o persistir cuando debería cambiar de estrategia?
19. ¿Qué evento justificaría extraer un servicio y qué medición demostraría que la extracción valió la pena?
20. ¿Qué información de una colaboración puede conservar cada integrante al abandonar el grupo?
21. ¿Qué posibilidad nueva descubre el estudiante gracias a UMF que no encontraba con sus herramientas anteriores?
22. Si dentro de tres años el estudiante necesita menos ayuda, ¿puede UMF reconocerlo como éxito aunque consuma menos IA?

<a id="umf-22"></a>

## 22. Fuentes, alcance y criterio de actualización

La fuente principal son las conversaciones de diseño de UMindFlow y el caso aportado por el fundador. Se han integrado las rectificaciones posteriores. Se omiten clasificaciones numéricas de disciplinas sin validación, disponibilidad supuesta de promociones, datos identificables de alumnos y compromisos de implementación no aprobados. Las tecnologías se revisarán al preparar cada decisión especializada.

**Pedagogía.** [Schroeder y colaboradores, Studying and Constructing Concept Maps](https://eric.ed.gov/?id=EJ1179084) motiva investigar construcción activa frente a estudio de mapas. [IES, Organizing Instruction and Study to Improve Student Learning](https://ies.ed.gov/ncee/wwc/Docs/PracticeGuide/20072004.pdf) aporta fundamento para explorar preguntas explicativas. Estos antecedentes no validan las rúbricas, los incentivos, la interfaz ni la eficacia de UMF.

**Escritorio y datos.** [Modelo de procesos de Tauri](https://v2.tauri.app/concept/process-model/), [permisos](https://v2.tauri.app/security/permissions/), [distribución](https://v2.tauri.app/distribute/), [SQLite Online Backup API](https://sqlite.org/c3ref/backup_finish.html) y [almacenamiento web y persistencia](https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria). Verificar diferencias por plataforma y versión.

**Integraciones.** [OpenAI, salidas estructuradas](https://developers.openai.com/api/docs/guides/structured-outputs/), [controles de datos](https://developers.openai.com/api/docs/guides/your-data/), [OAuth para escritorio](https://developers.google.com/identity/protocols/oauth2/native-app), [alcances de Drive](https://developers.google.com/workspace/drive/api/guides/api-specific-auth), [descarga y exportación](https://developers.google.com/workspace/drive/api/guides/manage-downloads), [Docs](https://developers.google.com/workspace/docs/api/how-tos/overview) y [Calendar](https://developers.google.com/workspace/calendar/api/auth). Revisar permisos, políticas, costes y compatibilidad antes de operar con datos reales.

**Concurso.** [Cosmo Hacks](https://www.cosmohacks.com/index.html), [reglas de Devpost](https://cosmohacks.devpost.com/rules), [recursos](https://cosmohacks.devpost.com/resources) y [guía de construcción](https://www.cosmohacks.com/builder-guide.html). Los requisitos del evento tienen vigencia propia y deben mantenerse separados de los principios del producto.

---

**Criterio final para el agente.** Al terminar una tarea, vuelve al lugar del estudiante. ¿Qué puede ahora comprender, cuestionar, organizar, demostrar, recuperar o intentar que antes le resultaba difícil? ¿Qué parte hizo él, qué parte hizo la herramienta y qué evidencia permite distinguirlas? Si todavía no puedes responder, declara qué habilita técnicamente el cambio y qué hipótesis queda por comprobar.

