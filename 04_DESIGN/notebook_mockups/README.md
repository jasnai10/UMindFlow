# El cuaderno y el mentor

**Maquetas de escritorio · 29 de diciembre de 2026 · Propuesta para revisión**

Abre [review.pdf](review.pdf) para comparar temas. El índice permite ir a cualquiera de las 28 imágenes. En cada página hay un enlace a la otra versión de la misma escena.

Abre [index.html](index.html) en un navegador para probar los recorridos. Funciona al abrir el archivo directamente, sin instalar dependencias. Usa **←** y **→** para navegar, **G** para la galería, **T** para cambiar de tema y **Esc** para cerrar un diálogo. El sol y la luna conservan la pantalla actual. Las flechas de recorrido cargan ejemplos independientes con datos preparados.

Las [capturas claras](screens/light) y [oscuras](screens/dark) tienen 1536 × 1024 píxeles. La página impresa de Typst conserva el papel blanco en ambos temas.

**Paso a la aplicación.** La maqueta conserva las escenas originales. En el [escritorio 0.13.1](../../07_VERIFICATION/DESKTOP_RESULTS.md) se elige entre Typst, LaTeX y Markdown desde el perfil de la barra inferior o junto a **Fuente**. Se pueden contrastar la biblioteca, el índice, el documento, el mentor por texto y las versiones con la galería local en `implementation/target/desk/index.html`. La escena 04 se compara con el permiso de envío de texto. La escena de voz sigue siendo una simulación.

## Qué probar

1. **Escribir sin interrupciones.** En la primera pantalla observa cuánto espacio queda para el diagrama y el texto. Pulsa la hipótesis del punto P para abrir el mentor. La frase que afirma que el campo se anula es un error deliberado del ejemplo.
2. **Cambiar la ayuda.** Pulsa **Auto** y elige cualquiera de las cuatro preferencias. Cada una muestra una respuesta de ejemplo a «¿Cómo organizo esta explicación?». Para explorar el recorrido automático vuelve a la segunda vista y usa **Paso a paso** o **Déjame probar**. También puedes escribir «Solo una pista», «Paso a paso» o «Déjame probar» y pulsar **Simular envío** tras preparar el mensaje.
3. **Hablar y continuar por escrito.** Pulsa **Voz**, revisa el alcance y simula un turno. Interrumpe al mentor, corrige la transcripción con el lápiz y vuelve al chat. El reloj del panel abre las conversaciones. El historial superior pertenece al cuaderno.
4. **Revisar sin ceder la autoría.** En la vista 09 prueba elegir uno o ambos cambios, editar el resultado y guardar R9. Selecciona R8 en el historial, compara y recupera como R10. Descartar una propuesta mantiene R8. La vista 13 es una rama alternativa en la que el texto propio ya cambió mientras llegaba la respuesta.
5. **Contrastar la fuente con la publicación.** Abre la vista 14 y alterna entre el capítulo y `main.typ`. Los archivos de la división y los títulos del índice son estructuras diferentes.

| Escena | Claro | Oscuro |
|---|---|---|
| 01 · Escritura visual | [Ver](screens/light/01_notebook.png) | [Ver](screens/dark/01_notebook.png) |
| 02 · Una pista en el margen | [Ver](screens/light/02_mentor.png) | [Ver](screens/dark/02_mentor.png) |
| 03 · Participación del mentor | [Ver](screens/light/03_modes.png) | [Ver](screens/dark/03_modes.png) |
| 04 · Antes de hablar | [Ver](screens/light/04_scope.png) | [Ver](screens/dark/04_scope.png) |
| 05 · Conversación por voz | [Ver](screens/light/05_voice.png) | [Ver](screens/dark/05_voice.png) |
| 06 · Espacio para pensar | [Ver](screens/light/06_pause.png) | [Ver](screens/dark/06_pause.png) |
| 07 · Varias dudas seguidas | [Ver](screens/light/07_guided.png) | [Ver](screens/dark/07_guided.png) |
| 08 · Conversaciones | [Ver](screens/light/08_threads.png) | [Ver](screens/dark/08_threads.png) |
| 09 · Integración selectiva | [Ver](screens/light/09_review.png) | [Ver](screens/dark/09_review.png) |
| 10 · Historial del cuaderno | [Ver](screens/light/10_history.png) | [Ver](screens/dark/10_history.png) |
| 11 · Comparar revisiones | [Ver](screens/light/11_compare.png) | [Ver](screens/dark/11_compare.png) |
| 12 · Recuperar sin sobrescribir | [Ver](screens/light/12_restore.png) | [Ver](screens/dark/12_restore.png) |
| 13 · Una propuesta llega tarde | [Ver](screens/light/13_conflict.png) | [Ver](screens/dark/13_conflict.png) |
| 14 · Fuente y publicación | [Ver](screens/light/14_source.png) | [Ver](screens/dark/14_source.png) |

## Decisiones a revisar

El ejemplo conserva la jerarquía opcional de carpetas, cuadernos y divisiones. De [V5](../../07_VERIFICATION/audits/gteran_2026_12_29/README.md) retoma la revisión identificable, la conversación al lado de la frase y el tema oscuro. Se ensaya una sola superficie lateral para la ayuda o las versiones. El mapa se reserva para la última etapa de diseño de las seis capacidades prioritarias.

La [propuesta para el agente](AGENT_PLAN.md) distingue iniciativa, profundidad de la ayuda y permisos. Conviene probar con estudiantes si una pregunta breve basta para cambiar de ritmo, si distinguen el historial del diálogo del historial del cuaderno y si pueden rechazar una corrección sin perder la discusión.

## Límites

Este material es una simulación local. Los controles de recorrido, temas, preferencias, voz simulada y revisión permiten explorar ejemplos. La edición general, las herramientas de formato, la exportación y los elementos ajenos al ejemplo son ilustrativos. El código de Typst y su página son una representación visual. La simulación se reinicia al recargar y los cambios del recorrido no se guardan. No usa audio real, datos de estudiante, modelos ni servicios externos.

El álbum se puede regenerar con `typst compile --pdf-standard 2.0 review.typ review.pdf` desde esta carpeta con las fuentes Lato y Noto Serif. Las leyendas están en `screens.json`. El navegador usa sus fuentes de sustitución cuando faltan las del diseño.
