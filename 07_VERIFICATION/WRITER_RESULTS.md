# Edición por perfiles y publicación en 0.8.0

**Corte experimental del 22 de diciembre de 2026.** Ubuntu 24.04 x86_64, Tauri 2, WebKitGTK, procesador local, Typst 0.15.1 y Poppler. Datos sintéticos en directorios temporales. La [propuesta de decisión](../00_GOVERNANCE/DECISION_LOG.md) DEC-0018 y el [diseño](../04_DESIGN/WRITING_PROFILES.md) distinguen el modo de escritura, el perfil y el artefacto que se entrega.

## Identificación

Los repositorios documental y ejecutable permanecen separados. Los archivos están en los árboles de trabajo locales. El paquete se generó con la configuración normal de distribución. Las pruebas nativas de interfaz emplean una compilación aparte con `native-test`. El paquete se probó sin ese acceso de pruebas.

| Artefacto bajo `implementation/target/writer/` | SHA-256 |
|---|---|
| `U-MindFlow_0.8.0_amd64.deb` | `8d2842825a1d6b182d37340765b7e3611f86fd0b9f063e3ca2c2358b795c8302` |
| `umf-desktop` extraído del paquete | `149eabfb266ae70b94de277de161ad147add53924e9ab2424325c764652d3c36` |
| `sources.sha256` con las huellas de fuentes, pruebas y dependencias declaradas | `2fd6502fb03766a70cbad4208da55abd3536e963c601688052b2642c89a2985e` |

El mismo directorio contiene `electromagnetism.png` y `electromagnetism.pdf` para el editor visual y la plantilla de libro. `waves-visual.png`, `waves-source.png` y `waves.pdf` corresponden al ensayo de dos columnas desde el proyecto. Los archivos de `target/` son productos de compilación y no se versionan.

## Resultados observados

| Prueba | Resultado y límites |
|---|---|
| Rust | 48 pruebas correctas, una de proveedor real omitida expresamente. Se comprobó el rechazo de medios ajenos, clase errónea y fin anterior o igual al inicio. Formato Rust y Clippy sin advertencias. |
| Cliente | 138 pruebas en Node sin aislamiento por archivo, con las 106 muestras compartidas y compilación local de un proyecto Typst. Comprobaciones de tipos generados, TypeScript y formato correctas. |
| Regresión | Los 14 procesos de `tests/native.py` completaron sus recorridos en Xvfb. Incluyen edición de Electromagnetismo, recuperación, diagnóstico, mapa, propuestas, conflictos y asistencia controlada. No se consumió una inferencia externa. |
| Publicación | `tests/book_layout.py` verificó 39 páginas con 52 subsecciones, figuras y ecuaciones. Se volvió a compilar el proyecto de libro exportado por el escritorio. |
| Instalación | El paquete se instaló en dos contenedores de Ubuntu 24.04 sin red. En limpio se guardaron y reabrieron dos revisiones. En el segundo se generaron R1 y R2 con el ejecutable 0.7.0 y R3 con 0.8.0. El original en `lab12/` quedó idéntico byte a byte. Se verificaron identidades, relaciones entre revisiones, integridad de SQLite, claves foráneas y Markdown en Descargas. |

## Casos de escritura

El recorrido adicional se reproduce con `tests/writer.py` siguiendo `implementation/docs/DEVELOPMENT.md`. Comprueba la base y la copia recuperada además de observar la pantalla.

- **AC-SW-10.** En Ondas se aplicaron negrita y tamaño, se añadió tabla, código y una subsección y se cambió el encabezado y el pie. Insertar texto desde la fuente conservó el resto de los bloques, incluidos sus identificadores. Se reabrió el cuaderno y se comprobó el resultado. Se corrigió el caso en que borrar un bloque completo podía cambiar la identidad de su vecino. Las pruebas de los tres perfiles cubren la retirada al principio, en medio y al final.
- **AC-SW-11.** Se insertó una función Typst inexistente. La vista conservó la última imagen y bloqueó la descarga. Deshacer y corregir permitieron descargar el PDF. La comprobación textual exige contenido en la primera página incluso con dos columnas. Los tres proyectos incluían el archivo subordinado `sections/01/01` con su extensión. Se verificó la tabla en la lectura Markdown, el entorno `tabular` en LaTeX y el regreso al perfil anterior mediante deshacer. Falta comprobar la cancelación con teclado.
- **AC-SW-12.** Se verificaron la carga del audio WAV y la reproducción de video WebM VP8 entre 0,1 y 0,5 s con retorno al inicio del clip. Se recuperaron los dos medios en una copia independiente y se verificaron la separación entre cuadernos y los límites de intervalo. La prueba de integración usa recursos sintéticos pequeños. Quedan sin caracterizar otros códecs, tamaños y equipos.

## Alcance del resultado

Se corrigió una página de título aislada al usar dos columnas en el proyecto Typst. En Ubuntu sin las fuentes del anfitrión la barra de opciones desplazaba el primer párrafo. Se compactó y se verificó también el acceso por teclado a la exportación. La interfaz de edición sigue conservando unidades internas separadas, con una barra común. Falta validar el uso con estudiantes, la selección que atraviesa varios bloques y el coste de documentos largos con composición automática.

No se importan proyectos arbitrarios ni se garantiza traducción total entre lenguajes. El archivo principal se genera a partir del índice, con un espacio editable para reglas comunes. LaTeX dispone de vista estructural y exportación. El ensayo externo de Tectonic en caché no pudo compilar con `amsmath.sty` ausente. No se atribuye a la aplicación una compilación TeX. La vista de libro transforma el modelo visual con su propia plantilla y presenta literalmente la fuente libre. El PDF obtenido en Código fuente compila el proyecto Typst activo.

Los [criterios de utilidad](../02_REQUIREMENTS/functional/SCIENTIFIC_WORKSPACE.md) continúan abiertos. Estos resultados aportan evidencia técnica y no evalúan comprensión ni aceptación del producto.
