# Estudiar con un mentor en el cuaderno

**29 de diciembre de 2026 · Diseño propuesto.** [DEC-0019 y DEC-0020](../00_GOVERNANCE/DECISION_LOG.md) fijan la dirección de la experiencia. El [escritorio con mentor por texto](../07_VERIFICATION/DESKTOP_RESULTS.md) permite probar parte del recorrido. El diálogo por voz y la evaluación con estudiantes continúan pendientes.

**Orden de revisión.** Empezar por las [maquetas claras y oscuras](notebook_mockups/README.md) del cuaderno, el mentor y las versiones. Probar [Auto y las cuatro preferencias de participación](notebook_mockups/AGENT_PLAN.md) sobre una misma duda. El recorrido del mapa se conserva como referencia para el final del rediseño.

## Alcance probado en el escritorio

En 0.13.1, **Mentor** abre el diálogo junto al cuaderno. El usuario puede seleccionar un fragmento en Visual o elegir un párrafo de la división activa. El texto seleccionado se resalta en el documento y queda citado en el margen. Si la selección pierde vigencia se solicita elegir el fragmento otra vez. Puede pedir una pista, una explicación por pasos, una revisión del razonamiento o un cambio del texto. **Déjame probar** pausa el intercambio. Cambiar el contenido, el proveedor o el tipo de intervención obliga a volver a revisar el envío remoto.

Auto y las cuatro preferencias se traducen en instrucciones al proveedor. Las peticiones explícitas de ayuda guían la profundidad. La pausa se resuelve en el cliente. La verificación con respuestas sintéticas cubre los controles y los permisos. Queda por evaluar con personas si la ayuda es proporcionada.

El hilo visible permanece en memoria al plegar el panel dentro de la misma división. El reloj del mentor recupera consultas individuales. La continuación permite incluir una cita editable. La intervención conserva su revisión de partida y la integración exige una decisión del usuario. El historial del cuaderno registra el cambio confirmado. Un hilo persistente con varios turnos, la voz y el consentimiento continuo permanecen abiertos.

## Estructurar también es aprender

Una estudiante de Electromagnetismo dedica veinte minutos a decidir si conviene introducir primero el campo o el potencial. Prueba dos esquemas y descubre que cada uno presupone ideas distintas. Esos veinte minutos pueden ser el resultado más valioso de la sesión. Si después mueve una rama, UMF debería conservar las referencias sin pedirle que reconstruya cada enlace.

Antes de automatizar un paso, preguntar **qué oportunidad de pensar perdería el estudiante si el sistema lo hiciera por él**. Aplicar conjuntamente los capítulos [13](../000_UMindFlow_v0.4.md#c13) y [54](../000_UMindFlow_v0.4.md#c54) de la memoria.

| Situación | Trabajo que puede resolver UMF | Decisión del estudiante |
|---|---|---|
| Preguntar sobre un párrafo | Localizar la selección, su procedencia y su revisión. Mostrar el alcance de la consulta. | Formular la duda, acotar el contexto y elegir cuánta ayuda recibir. |
| Relacionar dos ideas | Recuperar los extremos señalados y mantener los enlaces al reorganizar el mapa. | Decidir si hay relación, en qué sentido, bajo qué condiciones y cómo expresarla. |
| Revisar una explicación | Preparar la comparación con la versión de partida y advertir si cambió. | Conservar su explicación, discutirla o integrar los cambios que elija. |

El estudiante puede pedir una propuesta completa, comparar alternativas con el mentor, solicitar una crítica de su propio esquema o trabajar por su cuenta. Puede cambiar de intención a mitad del trabajo sin rellenar un cuestionario de preferencias. Una petición como «déjame construir el mapa y luego lo revisamos» debe bastar.

## Una misma conversación entre voz y chat

En el cuaderno, la estudiante señala «El campo es nulo cuando el potencial vale cero». Activa la voz y conserva la frase a la vista.

> **Estudiante, por voz** — Creo que me falta algo. Dame solo una pista.
>
> **Mentor, en voz alta** — ¿Qué sabes del potencial en los puntos vecinos?
>
> **Estudiante** — Espera, quiero probarlo yo.
>
> *El mentor se detiene. La estudiante dibuja una recta y continúa por escrito.*
>
> **Estudiante, por chat** — Tomé V(x) = ax con a distinto de cero. En el origen vale cero, pero la pendiente sigue siendo a. ¿Funciona como contraejemplo?
>
> **Mentor** — Sí, en electrostática. ¿Qué signo tendría la componente del campo en esa dirección?

El diálogo puede empezar y terminar por escrito sin activar el micrófono. Al alternar canales se conserva el hilo autorizado, incluida la petición de una pista. El estudiante puede interrumpir la salida de voz, corregir una transcripción, discrepar, pedir una explicación completa o acordar que el mentor le pregunte por sus supuestos mientras avanza. Una pausa al escribir puede significar que está pensando. Respetar el silencio hasta que solicite ayuda o se cumpla una intervención acordada.

Si se pierde un signo al transcribir, permitir corregirlo antes de interpretar el razonamiento. Distinguir lo que dijo el estudiante, lo que entendió el sistema y la ayuda que llegó a recibir. Una conversación de estudio puede terminar sin evaluación y sin cambios en el cuaderno. Ver [capítulos 24](../000_UMindFlow_v0.4.md#c24) y [27](../000_UMindFlow_v0.4.md#c27) y [REQ-0189 a REQ-0191](../02_REQUIREMENTS/functional/LEARNING_AND_ASSESSMENT.md).

## Del cuaderno al mapa y de vuelta

La estudiante señala «potencial» y «campo» y traza una conexión, o elige los extremos con el teclado. Puede escribir su relación con sus propias palabras y volver al texto. UMF conserva la procedencia y las identidades aunque el material cambie de carpeta. La posición en el dibujo tampoco determina por sí sola una dependencia conceptual.

Si pide ayuda, el mentor puede proponer «En electrostática, el campo se obtiene del gradiente negativo del potencial» y señalar qué fragmento respalda la conexión. La estudiante puede preguntar por la condición, cambiar el sentido del enlace, editar el texto o descartarlo. Si existen dos conceptos llamados «campo», mostrar los fragmentos para que elija el correcto. Evitar volver a pedir curso, cuaderno o sección cuando ya se conocen.

Una relación sugerida se distingue de una aceptada. El estudiante puede seguir trabajando con un mapa parcial o sin abrirlo. Confirmar un vínculo, cambiar una explicación y registrar evidencia de comprensión son decisiones independientes. Ver [REQ-0030 a REQ-0038](../02_REQUIREMENTS/functional/WORKSPACE_AND_KNOWLEDGE.md) y [REQ-0226 a REQ-0229](../02_REQUIREMENTS/functional/ARTIFICIAL_INTELLIGENCE.md).

## Qué se ve mientras se estudia

- **Al escribir**, dar prioridad al texto y a la figura en discusión. Mantener una entrada discreta al mentor y acceso al historial. Mostrar las acciones de una selección cuando corresponda. Evitar filas de botones repetidas debajo de cada párrafo.
- **Al conversar**, mantener cerca la selección y la respuesta. Probar un panel que se pueda plegar sin perder el lugar, el borrador ni el hilo. Hacer visibles la escucha y cómo detenerla. Permitir usar el teclado en todo el recorrido.
- **Al decidir**, mostrar el cambio concreto y su motivo. Reservar campos para valores que requieren precisión o decisiones que convenga comparar. Evitar que el chat recite, pregunta por pregunta, un formulario eliminado de la pantalla.

De la [propuesta V5 de gteran](../07_VERIFICATION/audits/gteran_2026_12_29/README.md) interesa ver el razonamiento y la corrección junto al pasaje. Conservar la comparación y la integración selectiva del producto local. Si se edita durante la respuesta, indicar la revisión de partida y resolver la diferencia antes de aplicar. Restaurar como una revisión nueva. Verificar especialmente estilos, decisiones parciales dentro de un párrafo y recuperación tras una interrupción.

## Permisos y límites técnicos

El [prototipo de asistencia](README.md) tramita consultas de texto. El diálogo hablado requiere captura y reproducción, turnos interrumpibles y recuperación. El permiso del micrófono, el procesamiento externo, la conservación de una grabación y la autorización para editar tienen alcances distintos. Se propone activar la escucha expresamente y dejar desactivado por defecto el archivo de audio.

Hoy [REQ-0307](../02_REQUIREMENTS/functional/SCIENTIFIC_WORKSPACE.md) exige renovar la autorización si cambia el proveedor, la operación, el contexto o la instrucción. Hacer visibles el destino, los datos y el posible coste antes del envío. Para conversar de forma continua habrá que resolver cómo autorizar y revocar un alcance acotado sin interrumpir cada turno. Cualquier cambio de esa regla requiere una decisión explícita y pruebas. Mantener el hilo en pantalla tampoco autoriza a enviar todo el historial.

## Cómo saber si mejora

| Ensayo propuesto | Qué observar |
|---|---|
| Preguntar por la frase seleccionada y después enlazar dos conceptos ya señalados. | Cero datos conocidos que haya que volver a escribir. Comprobar que se puede precisar el alcance y corregir una asociación equivocada. |
| Construir dos esquemas sin ayuda y pedir después una objeción. | El sistema espera. La persona puede explicar su criterio, discrepar y conservar ambos esquemas. Distinguir deliberación y trámites según el [protocolo de estudio](../08_RESEARCH/SCIENTIFIC_WRITING_STUDY.md). |
| Pedir una pista por voz, interrumpir y continuar por escrito. Repetir solo con teclado y sin permiso de micrófono. | Conservar el hilo y respetar el límite de ayuda. Medir desde el fin del turno hasta la primera respuesta audible, el tiempo para detenerla y el coste. Los umbrales siguen abiertos. |
| Perder la red, corregir un signo o editar mientras llega una sugerencia. | Conservar el borrador local. Evitar reenvíos implícitos, juicios basados en errores de transcripción y cambios sobre una versión distinta sin revisión. |
| Rechazar una propuesta con un contraejemplo y aceptar otra parcialmente. | El rechazo deja intacto el texto. Se puede conservar el contraejemplo voluntariamente. La integración respeta el resto del documento y sus estilos. Ninguna acción por sí sola acredita comprensión. |
