# Cuaderno de escritorio 0.13.1 y contraste con las maquetas

El 29 de diciembre de 2026 se contrastó la aplicación Tauri en Linux con el [diseño de referencia](../04_DESIGN/notebook_mockups/README.md). La [versión anterior](MENTOR_RESULTS.md) ya permitía escribir, conversar por texto y trabajar con versiones. La revisión actual reorganiza la ventana y las acciones sobre esos mismos datos.

## Cómo revisar el resultado

Con la versión anterior cerrada, desde la raíz documental se puede ejecutar `./implementation/target/desk/umf-desktop`. En el mismo directorio, abrir `index.html` en el navegador para ver las referencias y las capturas de la aplicación a tamaño completo. La galería, el ejecutable, el paquete y las huellas son artefactos locales excluidos de Git. La galería usa una copia de las imágenes de referencia. No hace falta iniciar el programa para verla.

Las capturas se obtuvieron con el ejecutable de prueba sobre bases temporales, sin leer los cuadernos del estudiante. El ejemplo de Electromagnetismo contiene una hipótesis deliberadamente incorrecta en R8, una corrección del estudiante en R9 y un archivo auxiliar de ejemplo. La vista paginada compila el principal. Un archivo auxiliar se incorpora al pulsar **Incluir en main** o al referenciarlo desde la fuente. El ejemplo no se instala en la biblioteca del usuario.

| Referencia | Recorrido observable | Diferencias y límites |
|---|---|---|
| 01 | Biblioteca a la izquierda, divisiones bajo su cuaderno, índice activo, columna central de lectura, una barra de herramientas y estado inferior. Tema claro y oscuro. | El orden de los cuadernos procede de la biblioteca. La extensión de los párrafos, las fórmulas y la tipografía pueden variar según las fuentes disponibles. |
| 02 a 04, 06 y 08 | Selección resaltada, cita en el margen, pregunta, niveles de participación, revisión del contexto, pausa y consultas. | El permiso corresponde a texto. La escena 05 de voz y el diálogo guiado de varios turnos de la 07 siguen siendo ejemplos de diseño. Se ensayó un proveedor determinista sin conexión. |
| 09 y 13 | Decisiones por cambio, edición del resultado y conciliación cuando cambia la base. | Se usan datos de Mecánica y una propuesta de prueba. El panel de decisiones depende de las operaciones recibidas. |
| 10 a 12 | Historial al costado, lectura de la versión elegida, dos columnas de comparación y confirmación para recuperar como nueva. | La descripción breve de las últimas revisiones deriva de sus contenidos. El historial conserva la identidad y el origen. Recuperar afecta a todas las divisiones del cuaderno. |
| 14 | Árbol de archivos independiente del índice, editor y composición de Typst en paralelo. Papel blanco en ambos temas. | LaTeX ofrece vista estructural y exportación para compilar externamente. Markdown ofrece lectura continua. La conversión de código arbitrario a Visual conserva los límites de cada perfil. |

El escritorio mantiene accesos a propuestas, plantillas y lectura en **⋯**. Las acciones de una carpeta, cuaderno o división aparecen al apuntar o enfocar la fila. **Insertar** agrupa contenido y estructura. **Párrafo** permite ajustar formato. Los cambios de vista y tema no crean revisiones. La ubicación del selector se explica en [perfiles de escritura](../04_DESIGN/WRITING_PROFILES.md).

## Evidencia técnica

Las órdenes de construcción, capturas y ensayo del paquete están en `implementation/docs/DEVELOPMENT.md`. Se probaron dos binarios separados. El de capturas habilita `native-test`. El de distribución se extrajo del paquete optimizado sin instrumentación.

| Ensayo | Resultado observado |
|---|---|
| Cliente | 198 pruebas superadas. Formato de Prettier, contrato, comprobación de tipos y compilación correctos. Vite advirtió de un paquete JavaScript superior a 500 kB tras la minificación. |
| Rust | 63 pruebas superadas. Una prueba de inferencia real omitida. Formato y Clippy correctos. SQL v9, instantáneas v6 e IPC v1. |
| `tests/workbench.py` | Dos procesos. Verifica ocho revisiones de partida, ancho del documento de 775 px y posición a 162 px del borde superior en la escena inicial de 1536 × 1024. Recorre ambas apariencias, el mentor, Typst, una edición, la comparación y la cancelación de la recuperación. Quedan nueve revisiones y una consulta de prueba. Integridad y claves externas correctas. |
| Ventana de 760 × 520 | Comprobación del ancho de las barras, marca en una sola línea, espacio para el índice, apertura de Insertar, Párrafo, Mentor y creación de cuaderno. |
| `tests/native.py` | Borradores, interrupción, comparación, restauración, propuesta y conflicto, mentor y procedencia, mapa, práctica, documentos, copias y recuperación. |
| `tests/writer.py`, `tests/library.py` y `tests/folders.py` | Tema al reiniciar, exportación de los tres formatos, páginas, zoom, errores de composición, recursos, búsqueda, divisiones, columnas, plantillas, carpetas, arrastre, papelera y recuperación. |
| Ubuntu con el paquete instalado | Tres contenedores desechables sin red. Se probó una biblioteca nueva y una actualización por separado desde 0.12.0 y desde 0.13.0. Tras las actualizaciones se mantuvieron las dos revisiones anteriores, el parentesco y las identidades al guardar R3 en `shelves-v2`. Se verificó el Markdown exportado con negrita y la integridad de SQLite. |

La prueba del paquete detectó que, al guardar, WebKit podía devolver el foco al documento y el atajo del editor dejaba de responder. Se ajustó la recuperación del foco y el alcance de **Ctrl+Mayús+M**. La repetición exportó inmediatamente después de guardar, sin pulsar de nuevo sobre el texto. Las pruebas en pantalla virtual generaron avisos de aceleración gráfica y del bus de accesibilidad. La comparación humana y las medidas de geometría cubren los tamaños indicados. Quedan pendientes las pruebas con usuarios, tecnología de asistencia y escalado de pantalla.

## Identificación local

| Archivo en `implementation/target/desk/` | SHA-256 |
|---|---|
| `umf-desktop` | `99d23747345ee255c5f1d8881243d375135eee74bc1a96ee9f72301d6014be06` |
| `U-MindFlow_0.13.1_amd64.deb` | `358447c23b319830362d897830926a03164535fc94ca1a6eb63e17eb2aad83dd` |
| `sources.sha256` con 171 entradas | `61085e7ee31562988f57b68f4baa007768b5c955383312331bbfa65e84ed71ab` |

Desde la raíz de implementación, `sha256sum --check --quiet target/desk/sources.sha256` permite verificar el árbol de fuentes local, incluidos los archivos nuevos sin seguimiento. La base de la biblioteca es compartida con las versiones anteriores indicadas. Guardar y cerrar la otra ventana antes de cambiar de ejecutable.
