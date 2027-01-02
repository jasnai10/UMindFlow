# Tipografía y paneles ajustables en U-MindFlow 0.13.3

El 29 de diciembre de 2026 se revisaron los casos [AC-SW-23 y AC-SW-24](../02_REQUIREMENTS/functional/SCIENTIFIC_WORKSPACE.md) sobre la [versión 0.13.2](PAPER_RESULTS.md). Los ensayos usaron documentos sintéticos y espacios temporales. Se mantuvieron IPC v1, SQLite v9 e instantáneas v6.

## Recorrido para revisar el cambio

Abrir `implementation/target/layout/index.html` para ver diez capturas de Tauri. Para escribir, guardar el trabajo y cerrar la versión anterior antes de ejecutar `./implementation/target/layout/umf-desktop` desde la raíz documental. Las versiones desde 0.12.0 comparten la biblioteca local.

1. En un cuaderno Typst, abrir **Insertar → Ver páginas**. Elegir el mismo porcentaje en la barra inferior y en el visor. Al 100 % las dos hojas toman como referencia un A4 de 794 píxeles CSS de ancho. Al ajustar al ancho, cada panel calcula el porcentaje que cabe en su espacio.
2. Seleccionar varias palabras de un párrafo y elegir **18 pt** en la barra. Probar **Párrafo → Tamaños de títulos** para ajustar un nivel completo en la división. El menú **⋯** de cada bloque se reconoce desde el margen y admite Esc.
3. Ampliar al 200 % y usar las barras inferiores. Enfocar una de ellas y probar Inicio y Fin. Volver al ajuste por ancho.
4. Arrastrar los bordes de la biblioteca, del Mentor o Historial y del visor. Con el separador enfocado, ← y → desplazan 16 píxeles y Mayús reduce el paso a uno. Doble clic o Intro recuperan la distribución inicial. El tamaño de letra se conserva en el documento. Las preferencias de paneles y zoom pertenecen al equipo.

## Comprobaciones

Los comandos de reproducción están en `implementation/docs/DEVELOPMENT.md`. La compilación de depuración para los recorridos usa la característica `native-test`. El paquete optimizado se verificó por separado.

| Ensayo | Resultado |
|---|---|
| Cliente | Pasaron 213 pruebas. Se comprobó texto con tamaños mezclados, conservación del tamaño al pulsar Intro, fórmulas, exportación Typst y LaTeX, reglas de títulos, escalas y límites de paneles. Pasaron formato, contratos, tipos y compilación. Vite avisó del tamaño de un paquete JavaScript. |
| Rust | 63 pruebas superadas. Se omitió la inferencia remota. Formato y Clippy correctos. |
| Ondas | En Tauri se midió una diferencia menor de 2 px entre anchos al 100 %. El título de primer nivel superó al de segundo y ambos al texto normal. Se modificó y deshizo un título a 24 pt y se comprobó una selección a 18 pt en la prueba de Typst. Se verificaron los tres puntos visibles y el cierre con Esc. |
| Paneles y zoom | Se comprobaron cuatro separadores con eventos de puntero, teclado y doble clic. Al 200 % se llegó a ambos extremos de las dos superficies. Al ajustar la hoja desaparecieron las barras. Se verificó también un documento de 84 párrafos y una ventana de 760 × 520. |
| Navegación | Al volver de la fuente, la prueba espera la figura del capítulo y verifica que el título recibe el foco, queda entero en el área visible y se selecciona en el árbol. El límite anterior de 320 px daba un falso fallo con secciones compactas. Se recorrieron los dos temas, el Mentor sintético, las revisiones y su comparación. |
| Biblioteca | Pasaron los recorridos de escritura, archivos auxiliares, plantillas, divisiones, recursos y PDF. La primera prueba de carpetas no detectó el texto tras restaurar. En dos repeticiones por separado, una con la compilación final, pasaron la recuperación inmediata, el arrastre y la reapertura del borrador. Queda por descartar una variación de tiempos bajo carga. |
| Regresión nativa | El primer recorrido se interrumpió. Al repetirlo por separado pasaron los catorce procesos de `tests/native.py`, incluidos conflictos al integrar, guardado interrumpido, revisión histórica, autorización del Mentor sintético, exportación, copias y restauración. |
| Ubuntu | En dos contenedores sin red se verificaron una instalación limpia y el paso de 0.13.2 a 0.13.3. La segunda conservó R1 y R2 junto a R3. Se comprobó la exportación Markdown y la integridad de SQLite. |

## Límites observados

La [vista de escritura](../04_DESIGN/WRITING_PROFILES.md) aproxima las proporciones de Typst. Las fuentes disponibles, las reglas de composición personalizadas, las figuras y los saltos pueden cambiar el resultado. El PDF sirve de referencia para imprimir. El lienzo continuo sin visor aprovecha el ancho de la ventana. Markdown usa los tamaños del tema y LaTeX requiere compilación externa.

Las pantallas virtuales emitieron avisos de EGL y del bus de accesibilidad. Falta evaluar la comodidad con estudiantes, lectores de pantalla, paneles táctiles físicos y otras escalas del sistema.

## Identificación local

| Archivo en `implementation/target/layout/` | SHA-256 |
|---|---|
| `umf-desktop` | `10b6629e0b470e531d916157672a38bb96a5ba18d8b9d813cf1de214c0f39c2d` |
| `U-MindFlow_0.13.3_amd64.deb` | `4f4d1a9f3e71dd713acacaf6af4bb3960699ec445a514be18ae84670a37afb53` |
| `sources.sha256` con 189 entradas | `d3016eaa4302e382dbd61b1dedb10fc4bca824f6852ead96fe4832f305749b64` |

El paquete, el ejecutable y las capturas son locales y quedan fuera de Git. En la raíz de implementación, `sha256sum --check --quiet target/layout/sources.sha256` verifica las fuentes, incluidos los archivos nuevos sin seguimiento.
