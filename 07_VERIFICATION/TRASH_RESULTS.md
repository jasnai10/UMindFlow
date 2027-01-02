# Reorganización de la biblioteca y papelera en 0.12.0

El 23 de diciembre de 2026 se comprobó [REQ-0320 y AC-SW-20](../02_REQUIREMENTS/functional/SCIENTIFIC_WORKSPACE.md) sobre cuadernos sintéticos y espacios temporales. El ensayo amplía el [árbol de 0.11.0](FOLDERS_RESULTS.md). La [guía de interacción](../04_DESIGN/WRITING_PROFILES.md) explica cómo se identifican la rama de origen, el destino y el alcance de una eliminación.

## Prueba de escritorio

`tests/folders.py` ejecutó tres procesos de Tauri y WebKit dentro de Xvfb. Los arrastres se realizaron con eventos de ratón de XTest en la pantalla virtual. El ejecutor de ventana activó los otros controles y envió eventos de teclado y menú contextual al árbol. Una consulta independiente de SQLite comprobó la jerarquía, cuatro cuadernos y cuatro carpetas activos, un elemento retirado de forma independiente, integridad y claves foráneas.

| Interacción | Resultado observado |
|---|---|
| Escribir en el único cuaderno y eliminarlo de inmediato | Quedó disponible la creación desde cero. Tras restaurar «Probabilidades» se recuperó la frase recién escrita. |
| Renombrar «Ciencias» y anidar «Electromagnetismo» mediante el selector | Se conservó el destino por identidad. Las rutas se actualizaron en la cabecera. El selector de la carpeta «Física» excluyó la propia rama. |
| Intentar arrastrar «Física» a «Electromagnetismo» | El destino se marcó como inválido. La jerarquía se mantuvo. |
| Arrastrar «Electrostática» a «Mecánica» cerrada, sacarla al primer nivel y devolverla | El destino se abrió al mantener el puntero. Se conservó la división activa y su texto. |
| Arrastrar «Electromagnetismo» bajo «Mecánica» y de vuelta a «Física» | Los cuadernos y sus divisiones acompañaron a la carpeta. |
| Renombrar el cuaderno desde el menú y mediante F2 | El árbol y el título de la edición se actualizaron. |
| Cancelar Supr y luego retirar «Magnetostática» desde el menú | Cancelar conservó el cuaderno. Tras confirmar la eliminación, «Electrostática» siguió abierta. La recuperación propuso el destino original. |
| Enviar «Física» a la papelera | Antes de confirmar se mostraron dos subcarpetas y dos cuadernos. Se cerró la edición afectada y se mantuvieron los demás libros. |
| Reiniciar y recuperar «Física» | Se recuperaron las dos ramas, la división «Ley de Gauss» y su borrador. «Temporal», eliminada antes, permaneció en la papelera. |

## Persistencia y compatibilidad

- Las pruebas de `crates/umf-application/src/folder_tests.rs` cubren el aislamiento de eliminaciones, los conflictos de título, los destinos retirados, la detección de datos incoherentes y la reversión de la transacción al fallar el recibo. Un cambio de recuento invalida la confirmación anterior.
- Se restauró una copia completa con la rama retirada y después se recuperó esa rama en la copia. Se compararon textos, revisiones, borrador, elementos, ubicaciones y relaciones. El espacio de origen conservó la eliminación.
- Se probó un cuaderno con título heredado de más de 240 caracteres. En el contrato de retirada se admite el nombre que ya existía sin truncarlo. El editor limita los nombres nuevos a 240 caracteres.
- La distribución final se instaló en cuatro contenedores Ubuntu sin red. Pasaron la instalación limpia y las transiciones desde 0.11.0 (`shelves`), 0.10.1 (`folio`) y 0.9.0 (`library`). Se comprobaron las revisiones originales, una tercera revisión solo en la copia de actualización, el archivo Markdown, la integridad y las claves foráneas. Ver [instrucciones de actualización](../09_OPERATIONS/ENGINEERING_ENVIRONMENT.md).

## Regresión

Pasaron 59 pruebas Rust y 186 del cliente, incluidas 138 muestras de contrato. Se omitió la inferencia de pago. Se verificaron formato, Clippy, generación de tipos y compilación de distribución. Además de los tres procesos de carpetas, pasaron los cuatro de biblioteca, los dos de escritura y los catorce del recorrido general. Tras ampliar la compatibilidad de nombres se repitieron las pruebas Rust, las del cliente, los tres procesos de carpetas y las cuatro instalaciones. Se completó una ejecución de depuración de S1 y otra de S2 como comprobación funcional, insuficientes para estimar percentiles.

## Artefactos locales

El directorio `implementation/target/shelves-v2/` contiene el paquete, el ejecutable extraído, el manifiesto y las capturas `menu.png`, `drag-notebook.png`, `drag-folder.png`, `confirm.png` y `trash.png`. Desde `implementation/` se verifican las fuentes con `sha256sum --check --quiet target/shelves-v2/sources.sha256`.

| Archivo | SHA-256 |
|---|---|
| `U-MindFlow_0.12.0_amd64.deb` | `45c03a1d816914be221cb38b2efb96766df973b6c6ef8867ea7416665289fd08` |
| `umf-desktop` | `070e9ee37d653802796939d5e7a08ed0809d324dc7ffcae386c12cd5871c3dcf` |
| `sources.sha256` con 158 entradas | `3ddb6c20d775159658caadc0d09c447baa2dc79daecba6c84e712619c0361416` |

## Límites

El arrastre de escritorio cambia la carpeta de destino. El orden entre elementos hermanos sigue siendo el de creación. La papelera conserva datos y ocupa espacio incluso dentro de las copias completas. El vaciado definitivo y el arrastre táctil quedan fuera de esta versión. Queda por evaluar con estudiantes el descubrimiento de los destinos y el uso con tecnologías de asistencia.
