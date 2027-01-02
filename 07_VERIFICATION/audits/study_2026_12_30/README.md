# ¿Qué puedo hacer antes de escribir mi primer párrafo?

**Auditoría de diseño de U-MindFlow 0.15.1 · 30 de diciembre de 2026**

[Recorrer la propuesta](../../../04_DESIGN/study_mockups/index.html) · [Ver el álbum comentado](../../../04_DESIGN/study_mockups/review.pdf) · [28 decisiones de interfaz](SURFACES.md) · [Contraste con requisitos y arquitectura](TRACEABILITY.md) · [Diseño de la experiencia](../../../04_DESIGN/study_mockups/README.md)

## Dictamen

El estudiante puede llegar con una pregunta de clase, tres fotografías de una pizarra y un archivo que le enviaron ayer. La aplicación le pide el nombre de un cuaderno, le muestra opciones de organización y formato, y lo deja frente a una hoja. Para pedir ayuda sobre la foto tendría que averiguar qué copiar, escribirlo y guardar una revisión. **Se le exige haber resuelto parte del problema para el que vino a buscar ayuda.**

La omisión viene de dos decisiones de diseño. Las [catorce escenas anteriores](../../../04_DESIGN/notebook_mockups/README.md) comienzan dentro de un cuaderno ya estructurado. La [implementación](../../../implementation/apps/desktop/src/main.tsx#L1077-L1151) reutiliza el formulario de alta para el primer encuentro. El equipo afinó el editor, el diálogo y el historial sin representar suficientemente el trabajo anterior. La sencillez de esa pantalla es engañosa. Hay pocas opciones útiles para empezar y varias decisiones prematuras.

Recomiendo **recuperar un Inicio al que se pueda volver**. Una pregunta abre un lugar para pensar. Un archivo abre una lectura temporal. Un espacio reúne trabajos relacionados. Un cuaderno independiente requiere solo un nombre. Después de crear el cuaderno, la primera oferta es **Añadir materiales**, con **Ir al cuaderno** disponible desde el primer momento. El estudiante puede saltar la preparación, volver más tarde o desarrollar el cuaderno mientras se procesa una parte del material.

## Lo que enseñan las tres capturas

| Referencia | Qué conservaría | Qué cambiaría y por qué |
|---|---|---|
| Bienvenida oscura | La pregunta como invitación, el libro como identidad, los accesos directos a material y espacio, un ejemplo que se pueda explorar. | Retiraría el selector de destino de la pregunta. Decidir qué se quiere entender puede ocurrir antes de saber dónde guardarlo. Haría explícito si la acción abre una sesión privada o envía una consulta. |
| Crear espacio | La cuadrícula de cuatro opciones, iconos con nombre, un único campo, salida clara y una sola acción principal. | Dejaría «Nombre del espacio» como etiqueta permanente y el campo vacío. Mostraría «Crear también un cuaderno con este nombre» como elección visible y reversible antes de confirmar. Si se desmarca, el espacio puede existir solo. |
| Escritorio actual | El acceso independiente, la identidad del libro violeta, los temas, la biblioteca con búsqueda y la conservación local. | El árbol vacío repite el mensaje, el signo más compite con el formulario, los selectores grises rompen el tema y el título «Biblioteca» coloca al alumno en una tarea de archivo. Aplazar carpeta, mapa y formato libera la atención para estudiar. |

La comparación con [V5 de gteran](../gteran_2026_12_29/README.md#L22-L34) se limita a la evidencia localizada del 29 de diciembre. En aquel corte se documentaron dos imágenes de cuaderno y mapa y un recorrido. Las primeras dos imágenes del encargo actual amplían la referencia visual. Atribuir esas pantallas a un commit específico o afirmar que ya existe el flujo de procesamiento en otra rama excedería esa evidencia.

## Qué haría el estudiante

1. **Llegar con lo que tiene.** Poder abrir un artículo sin archivarlo, anotar una pregunta sin curso o empezar una hoja. Para un curso, proyecto, disciplina o investigación, elegir una tarjeta y escribir un nombre. La ruta independiente sigue visible.
2. **Reunir referencias si le sirven.** Al crear el cuaderno ofrecer adjuntar, arrastrar o reutilizar materiales. Mostrar quién escribió cada cosa, qué edición está disponible y qué falta por leer. Nunca convertir una carpeta en capítulos automáticamente.
3. **Definir una intención cuando ayude.** Poder escribir «quiero justificar el signo» o «necesito preparar la práctica». El objetivo orienta las preguntas y el orden del índice. Si el estudiante solo quiere leer o transcribir, dejarlo continuar.
4. **Resolver dudas de lectura.** Comparar una zona dudosa de la fotografía con la transcripción. Admitir «sin resolver». Un error de reconocimiento se corrige sin anotarlo como falla de comprensión. Ofrecer Typst y LaTeX en primer plano, Markdown como alternativa. Conservar la imagen aunque se edite el texto.
5. **Contrastar las fuentes.** Elegir el alcance del mentor. Recibir primero la objeción con más consecuencias, ver los fragmentos exactos y pedir una pista, discutir, guardar la duda o rechazar. Poder pasar directamente de los materiales al cuaderno.
6. **Probar una estructura.** Partir de una página en blanco, importar un índice, elaborar uno o comparar dos propuestas razonadas. Mover, suprimir o introducir elementos. Preguntar qué explicación depende de cada uno. Se puede conservar una pregunta pendiente sin adoptar cambios.
7. **Escribir con control.** Llevar al borrador solo lo elegido. Mantener las fuentes al lado y los enlaces de procedencia al editar. Guardar una revisión es decisión aparte. La validación de comprensión exige un intento propio con su contexto de ayuda.

**El único paso previo indispensable para abrir una hoja desde «Nuevo cuaderno» en esta propuesta es nombrarlo.** Incluso ese requisito se evita al investigar una pregunta o leer un material temporalmente. Los demás pasos se ofrecen según la tarea. La decisión de estudiar cómo organizar una explicación merece tanto espacio como redactarla.

## Balance frente a los fundamentos

Los [16 principios de la memoria](../../../000_UMindFlow_v0.4.md#c76) admiten decisiones concretas de interfaz. La tabla distingue ventajas reales, brechas y riesgos. El anexo de [trazabilidad](TRACEABILITY.md) separa las prioridades originales del orden recomendado aquí.

| Principios | Lo que ya protege el producto | Qué falta proteger |
|---|---|---|
| P-01, P-02, P-14. Propósito y autonomía | Creación independiente, hoja libre y posibilidad de elegir la ayuda. | Preguntar, leer o escribir sin clasificar. Pedir crítica o más participación sin autorizar envíos adicionales. Retomar el trabajo real después de cerrar. |
| P-03, P-04, P-10. Estructurar y automatizar | Secciones, divisiones, plantillas y ubicaciones múltiples. | Explicar por qué un orden sirve mejor a un objetivo. Comparar alternativas, justificar una tercera y dejar abiertas relaciones discutibles. Reducir datos repetidos y operaciones de archivo. |
| P-05, P-06, P-07, P-11. Evidencia y ayuda | Actividades acotadas separadas de la revisión documental. | Un artículo adjunto, un índice aceptado y una transcripción impecable no acreditan capacidad. Identificar si una afirmación viene del autor, de clase, del estudiante o del mentor. |
| P-08, P-09, P-15. Error y revisión | Revisiones recuperables, propuestas seleccionables y comprobación de cambios posteriores. | Conservar originales, regiones dudosas, objeciones refutadas, decisiones pendientes y qué quedó fuera del análisis. Tratar una crítica incompleta como provisional. |
| P-13, P-16. Control e historias | Persistencia local, copias, comparación y recuperación como nueva revisión. | Distinguir edición de la fuente, lectura corregida, cambio de organización y capacidad observada. Explicar qué se puede exportar, retirar y recuperar. |
| P-12. Incentivos | [DEC-0017](../../../00_GOVERNANCE/DECISION_LOG.md#L548-L553) delimita el alcance. | Sistema de créditos y colaboración simultánea quedan fuera de implementación y planificación. Solo podrán reconsiderarse al terminar todo lo demás y con decisión expresa. |

La [memoria §80](../../../000_UMindFlow_v0.4.md#c80) describe las tres entradas y el derecho a aplazar el índice. El [caso O-RAN y RIC del §14](../../../000_UMindFlow_v0.4.md#c14) enseña algo más sutil. Un buen índice puede permitir que alguien empiece a estudiar un campo desconocido. Puede pedir al mentor una propuesta amplia desde el comienzo. Obligarle a inventar primero su propia estructura también limitaría su autonomía.

## Estado de las seis capacidades

| Capacidad | Observación en el corte | Consecuencia de diseño |
|---|---|---|
| Cuaderno | [Visual, composición y construcción](../../COMPOSER_RESULTS.md) tienen evidencia técnica. La entrada desde recursos sigue fragmentada. | Diferenciar **Materiales**, **Insertar**, **Archivos del proyecto** y **Código fuente**. |
| Versionado e integración | [Comparación y conflictos](../../LAB04_05_RESULTS.md) funcionan en casos acotados. Las operaciones sobre bloques existentes dejan fuera un índice inicial nuevo. | Una propuesta previa a la primera revisión necesita identidad, base de trabajo y decisión por parte. Evitar una revisión vacía inventada. |
| Diagnóstico | [LAB-10](../../LAB10_12_RESULTS.md) contrasta hipótesis en actividades preparadas. | Atribuir primero la objeción al pasaje y sus condiciones. Antes de inferir una dificultad, pedir evidencia adicional y considerar problemas de transcripción. |
| Validación | [LAB-09](../../LAB08_09_RESULTS.md) conserva intentos y ayuda en ejemplos delimitados. | Ofrecer «Ponerme a prueba» en contexto, separado del menú de edición. Permitir aprender sin una evaluación continua. |
| Consecuencias | Se recorren dependencias explícitas entre revisiones y secciones. | Si se sustituye un artículo, mostrar afirmaciones afectadas con motivo y revisión. No declarar que todas se volvieron incorrectas. |
| Mapa | Ya hay colecciones y relaciones. Su clasificación aparece incluso antes de empezar a escribir. | Reutilizar la clasificación por espacio sin exigir entrar al mapa. Su rediseño visual se mantiene al final de estas seis capacidades. |

## Prioridad de intervención

El [inventario](SURFACES.md) detalla 28 decisiones. Diez se consideran prioritarias por afectar al inicio, la autoría, la autorización o la conservación. Diecisiete corresponden al recorrido cotidiano y una al rediseño posterior del mapa. Las prioridades de la auditoría miden obstáculos y riesgos en esta interfaz. Una prioridad de usabilidad alta no modifica por sí misma el compromiso de entrega de un requisito.

| Orden recomendado | Cambio que desbloquea | Prueba para decidir si avanzar |
|---|---|---|
| 1. Entrada y regreso | Inicio, pregunta privada, lector temporal, creación breve, oferta de materiales y acceso directo a la hoja. Unificar etiquetas, temas, diálogos y estados. | Empezar por las tres rutas y por cuaderno independiente. Contar cuadernos antes y después. Crear A y B, volver a A, cerrar y comprobar que se retoma A. |
| 2. Referencias locales | Original, edición, localizadores, cobertura por archivo, vínculo reutilizable, retirar, volver a localizar y recuperar. | Vincular la misma evidencia a dos cuadernos. Probar cinco materiales con dos lecturas parciales. Retirar un vínculo, conservar el otro y reabrir sin red. |
| 3. Apuntes y contraste | Priorizar un ensayo pequeño de fotos con texto y una ecuación, confirmación por zona y transcripción revisable. Empezar el contraste de fuentes con pasajes confirmados manualmente. | Introducir un signo dudoso, una corrección del OCR y un error real. Verificar que producen tres resultados distintos. Probar Typst y LaTeX con el estudiante que no conoce su sintaxis. |
| 4. Mentor y estructura | Revisión crítica con citas, alcance por consulta y propuestas estructurales editables incluso sin revisión previa. | Excluir un recurso, refutar una objeción, defender otra estructura, interrumpir la revisión y recuperarla sin IA. Probar que un cambio posterior del texto impide sobrescribirlo. |
| 5. Continuidad y aprendizaje | Completar los contextos de conversación y versión, intervención por voz o chat y contraste voluntario con problemas nuevos. Revisar al final la experiencia del mapa. | Distinguir el historial del diálogo del documento. Explicar qué ayuda se recibió y comprobar transferencia sin tomar el formato del cuaderno como medida. |

El mayor riesgo sería publicar una bienvenida atractiva que termine en la misma hoja sin acceso a referencias. Probaría el primer recorrido completo con **una foto, una diapositiva y una pregunta** antes de ampliar formatos. Las garantías de procedencia, autorización, accesibilidad y conservación se prueban en cada paso.

## Cómo comprobar si mejora

Extender el [estudio de escritura científica](../../../08_RESEARCH/SCIENTIFIC_WRITING_STUDY.md) con dos tareas equivalentes y alternar el orden entre el escritorio actual y la propuesta para reducir el efecto de haber visto antes la solución. Incluir estudiantes que escriben principalmente a mano, quienes usan un procesador de textos y quienes preparan informes con fuente. Registrar abandonos y contraejemplos.

- **Primera sesión.** «Te han pasado un PDF y unas fotos. Quieres averiguar si la deducción de la clase vale en el laboratorio». Observar la primera acción, si lee antes de guardar y si descubre cómo seguir sin mentor. Repetir con alguien que solo quiere una hoja.
- **Control.** Pedir que señale qué salió del equipo, qué se pegó en la hoja, dónde está el original y cómo descartar una propuesta. Un envío imprevisto, pérdida de la fuente o sustitución silenciosa impide aceptar el recorrido.
- **Juicio.** Dar dos documentos derivados de un mismo original y una discrepancia aparente por cambio de condiciones. Pedir que localice el pasaje, objete al mentor y explique un orden alternativo. Días después, cambiar el objetivo y observar qué relaciones conserva y cuáles reconsidera.
- **Continuidad y acceso.** Interrumpir una revisión a medias, cambiar la versión de una fuente y regresar sin conexión. Repetir tareas con teclado, lector de pantalla, ampliación y ventana pequeña. Verificar retorno de foco, indicadores legibles y que el zoom de la hoja no encoja los controles.

Registrar por separado los pasos mecánicos y el tiempo dedicado a razonar. Examinar si el alumno distingue hecho, interpretación, laguna y propuesta. Un tiempo menor hasta el primer clic, más texto generado o más apartados aceptados no bastan para concluir que aprendió más.

## Alcance de la evidencia

Se examinó el árbol de trabajo local del 30 de diciembre, con cambios pendientes en las dos raíces sobre `9b14e67` y `41e3374`. Se inventariaron los 96 documentos Markdown que había en las áreas 00 a 09 antes de esta intervención. La revisión fue transversal por temas, con lectura focalizada de los capítulos pertinentes de la memoria, fundamentos, recorridos, requisitos, restricciones, decisiones, subsistemas y resultados. Las vistas compiladas de 10 y el archivo histórico 11 no se tomaron como planes activos. Se contrastaron las capturas del encargo, galerías locales, código y contratos. Se comprobaron las 218 entradas del manifiesto de la versión. Las referencias de línea corresponden al corte examinado.

La auditoría es de producto y diseño. No certifica todo el código, todos los casos de accesibilidad ni resultados educativos. Las pruebas de la maqueta se documentan [por separado](../../../04_DESIGN/study_mockups/README.md). Los informes técnicos anteriores conservan sus fechas. Se mantienen las decisiones de gobierno vigentes y el perfil del estudiante intacto.
