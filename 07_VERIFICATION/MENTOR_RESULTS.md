# Escritorio, escritura científica y mentor en 0.13.0

El 29 de diciembre de 2026 se probó el escritorio en Linux con espacios temporales y datos sintéticos. El recorrido sigue el [diseño del mentor](../04_DESIGN/CONVERSATIONAL_MENTOR.md), los [perfiles de escritura](../04_DESIGN/WRITING_PROFILES.md) y [DEC-0019 y DEC-0020](../00_GOVERNANCE/DECISION_LOG.md). Las [maquetas](../04_DESIGN/notebook_mockups/README.md) contienen escenas adicionales, entre ellas la conversación por voz.

## Qué se ejecutó

| Ensayo | Resultado |
|---|---|
| Cliente de escritorio | 197 pruebas superadas, incluidos los ejemplos del contrato y los casos de participación, selección y exportación. Comprobaciones de tipos, Prettier y compilación correctas. |
| Núcleo Rust | 63 pruebas superadas, una de inferencia real omitida. Formato y Clippy de todo el espacio de trabajo correctos. |
| `tests/writer.py` | Dos procesos. Cambio de tema, reinicio, paneles de historial y propuestas, tabla, audio, vídeo, zoom y diagnóstico Typst, exportación de los tres proyectos, contenido de PDF y reapertura de recursos. |
| `tests/library.py` | Cuatro procesos. Biblioteca, acceso a una división con Ctrl+K en concentración, búsqueda sin tildes, párrafos en columnas, plantillas, archivos, composición y vuelta a Visual. |
| `tests/folders.py` | Tres procesos. Arrastre con ratón, destino inválido, cambio de nombre, papelera, reapertura y recuperación del borrador. |
| `tests/native.py` | Catorce procesos. Borrador interrumpido, comparación, restauración cancelada y confirmada, propuesta, conflicto, selección del mentor, historial, vínculos, actividades y copias. |
| Distribución Ubuntu | Cinco instalaciones del paquete optimizado, sin instrumentación, en contenedores desechables sin red. Se escribió, guardó, reabrió y exportó texto Markdown. |

Las órdenes reproducibles se encuentran en `implementation/docs/DEVELOPMENT.md`. Las ventanas se ejecutaron con Xvfb. Hubo avisos de aceleración gráfica y de disponibilidad del bus de accesibilidad en el entorno virtual. Continúan pendientes las pruebas con tecnología de asistencia y la evaluación educativa.

## Cuaderno y formatos

La vista Visual y el modo de fuente operan sobre la misma división. Alternar el tema conservó el contenido y el estado guardado. El panel derecho permite consultar el historial o las propuestas sin confundirlos con la lista de consultas al mentor. La restauración requiere confirmar una revisión nueva y conserva las anteriores.

- **Typst** compiló localmente. El visor se amplió a 125 % y volvió a 100 %. Ante un error deliberado de fuente se conservó la página previa y se deshabilitó la descarga hasta corregirlo. Se comprobó texto en el PDF con Poppler.
- **LaTeX** mostró el título de sección, negrita y una tabla. Se comprobó el contenido de `main.tex`, incluido el preámbulo, las dos columnas y el pie de página. La vista es estructural. La instalación local de Tectonic carecía de `amsmath.sty` en su caché, por lo que no se verificó un PDF compilado con LaTeX.
- **Markdown** mostró la tabla y la negrita en lectura continua. Los tres proyectos conservaron la sección de resultados al exportar. Los efectos tipográficos específicos y la composición de página tienen límites al cambiar de perfil.

La revisión de capturas detectó problemas de contraste en la carátula, las ecuaciones, el menú de carpetas y la presentación del código. Se ajustaron los estilos y se repitieron los recorridos. También se acotó al árbol la prueba de plegado que confundía el nombre de la división con su rótulo en la cabecera.

## Intervenciones y procedencia

Se utilizaron respuestas controladas. La prueba de autorización comprobó que cambiar la participación o editar la pregunta invalida el permiso anterior. El usuario puede revisar el fragmento, las instrucciones y una cita opcional. Con proveedor sin clave no se habilitó el envío. Se ensayaron respuestas fallidas y una propuesta sobre «Distancia». La respuesta por sí misma mantuvo la revisión 10. Tras aceptar, ver el resultado y confirmar se creó la 11 conservando el resto del párrafo.

En Rust se comprobó el formato al reemplazar una selección, editar varias líneas, unir, rechazar y conciliar una respuesta tardía. Dividir una línea prolonga su estilo. Al unir se toma el estilo de la primera. Si una edición manual extensa incluye líneas repetidas, conviene comprobar la distribución en la vista previa. Una aceptación documenta una decisión editorial. La comprensión se contrasta por separado.

El hilo activo está en memoria. Las consultas individuales se recuperan del historial del cuaderno. Auto y las cuatro preferencias orientan la instrucción de cada turno. La calidad de las respuestas de un modelo real, el diálogo hablado y la continuidad de conversaciones completas entre sesiones siguen pendientes. Este ensayo no usó claves personales ni generó inferencias de pago.

## Datos y actualizaciones

Se conserva IPC v1, el esquema SQL v9 y las instantáneas v6. En la instalación limpia se comprobaron dos revisiones. Desde 0.12.0 se agregó una tercera en la misma base `shelves-v2`, comprobando la integridad, la filiación y las filas previas. En las transiciones desde 0.9.0, 0.10.1 y 0.11.0 se comprobó además que la base anterior permanecía intacta y que la tercera revisión pertenecía a la copia. Todas estas pruebas usaron cuadernos creados para el ensayo.

## Artefactos locales

El directorio `implementation/target/mentor/` conserva el paquete, el ejecutable extraído y las capturas de la aplicación real. Para revisar los perfiles abrir `typst.png` y `latex.png`. Para comparar temas y paneles abrir `light.png`, `dark.png`, `mentor.png`, `cover.png`, `library.png`, `review.png`, `compare.png` y `conflict.png`. El contenido del mentor procede del proveedor de prueba.

| Archivo | SHA-256 |
|---|---|
| `U-MindFlow_0.13.0_amd64.deb` | `23ca7d427c8697360abfd75f594c6335d2cbc7cf55c3928e899f03344dcae74d` |
| `umf-desktop` | `4dab0d0e3eba9c5b6254dc9e71ccba5bc81fc1d6fcbe4084118fa27ffaf798cb` |
| `sources.sha256` con 165 entradas | `3d621bebb451b5d050253ed899635fdbc1d6d0b98ed1f31eb7ada8276fd54d82` |

Desde la raíz de implementación, `sha256sum --check --quiet target/mentor/sources.sha256` contrasta las fuentes del árbol de trabajo, incluidos los archivos nuevos sin seguimiento. La carpeta de distribución está excluida de Git.
