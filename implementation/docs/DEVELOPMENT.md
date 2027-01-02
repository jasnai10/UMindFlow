# Entorno de desarrollo

La base utiliza npm para aprovechar el gestor instalado, un workspace Cargo con miembros de comprobación independientes de la ventana y SQLite compilado mediante rusqlite. Los lockfiles fijan las dependencias transitivas.

## Requisitos probados

| Elemento | Versión |
|---|---|
| Ubuntu | 24.04 LTS x86_64 |
| Rust y Cargo | 1.98.1 |
| rustfmt / Clippy | 1.9.0 / 0.1.98 |
| Node / npm | 24.13.1 / 11.8.0 |
| React / React DOM | 19.3.1 |
| KaTeX | 0.19.1 |
| TypeScript / Vite | 5.9.3 / 7.3.8 |
| Tauri / CLI | 2.13.1 / 2.13.1 |
| rusqlite / SQLite integrado | 0.44.0 / 3.55.0 |
| jsonschema / Ajv | 0.33.0 / 8.20.0 |
| Generador TypeScript / Prettier | 15.0.4 / 3.10.3 |

En Ubuntu instalar los [prerrequisitos oficiales de Tauri 2](https://v2.tauri.app/start/prerequisites/#linux). Si faltan bibliotecas, desde una terminal con acceso administrativo ejecutar lo siguiente.

```bash
sudo apt update
sudo apt install libwebkit2gtk-4.1-dev libxdo-dev libssl-dev libayatana-appindicator3-dev librsvg2-dev
```

También se requieren Rust con rustfmt y Clippy, build-essential, curl, wget, file y pkg-config. Comprobar su disponibilidad antes de compilar.

```bash
rustc --version
cargo --version
rustfmt --version
cargo clippy --version
node --version
npm --version
pkg-config --modversion gtk+-3.0 webkit2gtk-4.1 javascriptcoregtk-4.1 libsoup-3.0
```

## Construcción y verificación

Desde la raíz de implementación, con Python 3 y SQLite disponible en su biblioteca estándar. Ejecutar como usuario sin privilegios para comprobar la denegación de escritura sobre una copia de solo lectura.

```bash
cargo fmt --all --check
cargo check --workspace --locked
cargo clippy --workspace --locked --all-targets --all-features -- -D warnings
cargo test --workspace --locked -- --nocapture
```

Sin bibliotecas de escritorio, `cargo check-core --locked` y `cargo test-core --locked` cubren contratos, dominio, aplicación y almacenamiento. La primera compilación y la instalación npm requieren los paquetes en caché o acceso a los registros. Con caché local se puede añadir `--offline` a Cargo.

Desde `apps/desktop/` ejecutar las comprobaciones del cliente.

```bash
npm ci
npm test
npm run format:check
npm run build
```

Tras modificar el esquema ejecutar `npm run contracts:generate` y revisar tipos y muestras en conjunto. `npm run contracts:check` comprueba que el archivo generado está al día. Rust y JavaScript recorren 153 muestras compartidas, 101 válidas y 52 inválidas. El cliente también prueba la comparación por identidad, el editor, la jerarquía y el intercambio Markdown. Para desarrollo interactivo usar `npm run tauri dev`.

## Escritorio y mentor de texto en 0.15.1

`Construction.tsx` se monta entre la barra superior y el papel, fuera de la biblioteca. El estado de apertura es local a la vista de la división. El asa despliega los accesos verticales y conserva el panel al recogerlos. `PaperFrame.tsx` mide por separado el ancho de composición y el espacio restante para el zoom. Así, abrir una herramienta conserva las líneas de texto. Al elegir un zoom fijo se puede desplazar la hoja horizontalmente. `usePlacement.tsx` escucha el puntero en la superficie editable. El panel de lectura queda fuera de los destinos. `personalTemplates.ts` guarda el catálogo del perfil local en `umf.writing.templates.v1`. Sus entradas incluyen títulos, niveles y marcadores de texto. El archivo de recuperación de la biblioteca contiene el resultado ya insertado en una revisión, no el catálogo. `pageColumns.ts` captura la pertenencia de cada párrafo a la hoja antes de recomponer y genera una única edición. Los estilos locales prevalecen sobre el valor general de la división. En Visual la distribución se equilibra por párrafo. El flujo uniforme de un documento con varias columnas puede variar al compilar el PDF.

Una sección se edita en la hoja con `SectionTitle.tsx`. Pulsar Intro al comienzo del título o elegir «Párrafo antes de esta sección» en Estructuras llama a `beforeSection`. El bloque se añade al final del elemento anterior en el recorrido de lectura. Antes del primer título se materializa el cuerpo libre de la división. `branch` calcula los descendientes mostrados en la confirmación de borrado. Rust valida el movimiento o la retirada al aplicar el lote. Consultar las [operaciones de edición](../contracts/README.md#retirar-secciones-y-mover-bloques-en-0141).

El asa de seis puntos desplaza un bloque completo. Una pulsación de 420 ms sobre un párrafo de un bloque con varias líneas identifica ese párrafo y deja los demás en su sitio. El movimiento rápido del puntero selecciona texto.

El arrastre de Visual usa `placement.ts` sobre la división activa. `canPlace` comprueba el destino e `indicator` sitúa la línea de inserción. Los bloques pueden pasar de una sección a otra con los mismos identificadores, antecedentes y estilos que al usar las flechas. Una rama conserva su padre y sus descendientes. Soltarla sobre un descendiente de una sección hermana la coloca después de toda esa sección. Al crear un título entre dos bloques, los bloques posteriores pasan bajo el título nuevo cuando esa posición respeta la jerarquía. Las secciones principales se insertan en los límites de las ramas principales.

`place` devuelve un solo borrador para deshacer todo el gesto, incluso si aplica una plantilla con varias secciones. Cada aplicación crea identidades nuevas. Un destino inválido, un movimiento sin efecto o un lote que excedería las 512 operaciones de la revisión deja intacto el borrador. Desde `apps/desktop` se puede verificar el modelo con `node --experimental-strip-types --test scripts/placement.test.mjs scripts/sectionActions.test.mjs`.

`MeasureControl.tsx` admite valores enteros y selección de opciones. El tamaño abarca 8 a 72 pt y el zoom 20 a 400 %. `headingSizes.ts` define las escalas. `publication.ts` genera la tipografía y los rótulos del cuaderno en el preámbulo del proyecto Typst. Las plantillas con carátula, índice, listas o resumen, las columnas generales y las reglas propias de encabezados conservan su composición. Si están disponibles se incluyen los directorios de Noto y Lato de `/usr/share/fonts/truetype`. Libertinus Serif está disponible como alternativa. El resto de las fuentes del sistema permanece excluido.

`parseTypstHeading` acepta las envolturas que el programa puede regenerar exactamente. Proyectar una fuente de una revisión antigua en Visual no modifica su almacenamiento hasta que se edita. Una regla de sección incompleta se puede terminar en CodeMirror mientras siga abierto. El borrador solo incorpora la última regla válida.

`WorkspaceTools.tsx` resuelve el buscador sobre los títulos ya cargados y guarda la preferencia de tema en `umf.appearance`. `main.tsx` alterna los paneles y diferencia la división visible de la revisión completa. `Assistance.tsx` conserva el hilo mientras se oculta el panel. `mentor.ts` construye la instrucción y detecta peticiones explícitas de pausa o profundidad. La cita inicial se limita a 350 caracteres y es editable. El fragmento se valida por bloque, posición y contenido. El límite es de 4000 caracteres para el fragmento y 1000 para la instrucción completa.

Los cambios de contexto, modalidad, proveedor, operación o texto invalidan la autorización remota. En la integración, Rust conserva los estilos por línea sobre el contenido vigente. Una respuesta que llega tarde pasa por conciliación. Si una propuesta sustituye un encabezado por otro, se conserva el estilo vigente cuando la propuesta omite el formato o su revisión de origen ha quedado atrás.

La barra de edición, la biblioteca y el documento se componen en `main.tsx`, `WritingTools.tsx` y `notebook.css`. `documentOutline.ts` proyecta las secciones y encabezados de la división en edición o de la revisión inspeccionada. `Outline.tsx` usa esas filas para el árbol y la vista ampliada. Sin destinos, se oculta el panel completo.

`PaperFrame.tsx` conserva el árbol editable al cambiar de vista. El zoom escala el papel compuesto. Las preferencias de vista y escala se guardan en `umf.paper.<cuaderno>:<división>` en el almacenamiento local de la interfaz. `paper.ts` determina dimensiones y cortes a partir de las medidas de `paperLayout.ts`. Las separaciones son reglas de estilo transitorias ajenas al contenido de ProseMirror. Un párrafo o recurso de altura superior a la útil expande su hoja.

En el perfil Typst, **Vista paginada en paralelo** abre `LivePages.tsx`. **Vista paginada** reutiliza `NotebookEditor` y `PaperFrame` para mostrar el borrador con los estilos de Visual en modo de lectura. Para comparar ambas superficies, usar el mismo porcentaje de zoom. El selector del panel permite cambiar a **PDF de Typst**, que compila el proyecto de la división y habilita la descarga tras una compilación válida. La plantilla, el preámbulo, las métricas tipográficas y la composición de carátula, índices y columnas pueden producir diferencias respecto a las hojas del editor.

`PanelDividers.tsx` y `panelSizes.ts` limitan el ancho según el espacio restante. Las preferencias locales `umf.pane.library` y `umf.pane.side` guardan píxeles. `umf.pane.pages` y `umf.pane.source` guardan la proporción del visor. `PaperScrollbar.tsx` sigue el desplazamiento horizontal de cada superficie y queda accesible al pie del área visible cuando hay desborde.

Visual recupera la tipografía y el espaciado de la vista de escritura anterior a 0.13.3. `WritingTools.tsx` aplica marcas al texto seleccionado o al que se escriba a continuación. Al activar una sección en `SectionTitle.tsx` o un encabezado local en `NotebookEditor.tsx`, la misma barra aplica el formato al título entero. `ColorPalette.tsx` ofrece 32 muestras, color personalizado y color automático. Las acciones del bloque activo se abren en la barra superior. El tacho del margen elimina ese bloque y se puede deshacer con Ctrl+Z.

`titleStyle.ts` comparte los estilos de presentación entre ambas vistas. `PageLabels.tsx` permite configurar por separado el título impreso, el encabezado y el pie desde **Página** en Typst y LaTeX. Los ajustes individuales se guardan en la revisión. `headingSizes.ts` conserva las reglas de tamaño por nivel identificadas con `// UMF` en el preámbulo de la división. La exportación Markdown omite los estilos tipográficos. El zoom y la posición de los separadores solo afectan a la interfaz.

`RevisionTimeline.tsx` toma las descripciones de las revisiones locales, `RevisionComparison.tsx` compara estados y `ReviewProposal.tsx` presenta las decisiones de integración. El tema se comparte con el editor de código y los paneles laterales.

Para contrastar las vistas con datos sintéticos desde la raíz de implementación, usar el binario de depuración instrumentado. El recorrido necesita un servidor X virtual de tamaño suficiente y la dependencia de captura de las pruebas nativas. Sustituir el directorio de salida para conservar capturas anteriores.

```bash
export CARGO_TARGET_DIR="${CARGO_TARGET_DIR:-$PWD/target}"
(cd apps/desktop && npm run tauri build -- --debug --features native-test --no-bundle)
mkdir -p target/rail
GDK_BACKEND=x11 WEBKIT_DISABLE_DMABUF_RENDERER=1 xvfb-run -a -s "-screen 0 1720x1120x24" python3 -B tests/workbench.py "$CARGO_TARGET_DIR/debug/umf-desktop" target/rail
GDK_BACKEND=x11 WEBKIT_DISABLE_DMABUF_RENDERER=1 xvfb-run -a -s "-screen 0 1720x1120x24" python3 -B tests/composer.py "$CARGO_TARGET_DIR/debug/umf-desktop" target/rail/gestures
```

El ensayo crea un cuaderno temporal, comprueba la aparición del árbol y su aislamiento entre divisiones y cuadernos, pega 84 párrafos, verifica los límites de las hojas y deshace el pegado. También recorre la edición y el historial, comprueba la selección y la composición de Typst, y mide las barras a 1536 × 1024 y 760 × 520. En Magnetostática se inserta antes de una sección y se mueve un encabezado de 41 pt por encima de Introducción. Se comprueba la ida y vuelta por Fuente y el cierre del visor. En Ondas se recupera un encabezado guardado como código, se elimina y se recupera una rama con Ctrl+Z. El caso de Ondas compara la tipografía de Visual y Vista paginada, el tamaño de un fragmento, el formato individual de títulos, el cierre del menú, la presencia del tacho, la selección del PDF y el desplazamiento horizontal al 200 %. Los cuatro separadores se prueban con eventos de puntero y teclado. Las capturas permiten una comparación humana. La respuesta de prueba se distingue de la inferencia remota. En Ubuntu, el ensayo de instalación usa Ctrl+Mayús+M para exportar Markdown.

El recorrido de `tests/writer.py` usa XTest (`libxtst6`) en Xvfb para reproducir el vídeo de prueba mediante la barra espaciadora y comprueba la persistencia del tema, el visor Typst y el proyecto TeX. `tests/library.py` abre una división con Ctrl+K y prueba las plantillas. `tests/native.py` verifica la autorización, la preparación de la propuesta y la cancelación de una restauración. El binario de pruebas usa proveedores sintéticos. Para revisar los casos de cada modo, ejecutar también `npm test` desde `apps/desktop`.

## Ventana con datos aislados

En Linux hacen falta Xvfb, xauth, el comando `timeout`, Typst y Poppler con `pdfinfo`, `pdftoppm` y `pdftotext`. La captura de pantalla opcional requiere ImageMagick. Desde la raíz de implementación ejecutar las siguientes órdenes.

```bash
export CARGO_TARGET_DIR="$PWD/target"
(cd apps/desktop && npm run tauri build -- --debug --features native-test --no-bundle)
GDK_BACKEND=x11 WEBKIT_DISABLE_DMABUF_RENDERER=1 xvfb-run -a python3 tests/native.py "$CARGO_TARGET_DIR/debug/umf-desktop"
```

Se pueden añadir hasta once rutas PNG al final para capturar en orden el cuaderno, la comparación, la vista previa científica, el formato con índice lateral, las decisiones, la conciliación, el índice completo, la asistencia, el mapa, la edición visual y el libro. Una ruta PDF adicional conserva el ejemplo. A continuación se admiten cuatro rutas PNG adicionales para consecuencias, aprendizaje, contraste y recuperación. El ejecutor crea un directorio temporal, marca el espacio como sintético y abre catorce procesos sucesivos. Inyecta acciones sobre la interfaz desde `tests/native.js` y un fallo de escritura en la base aislada. Verifica historial, fórmulas, jerarquía, archivo exportado, antecedentes de los bloques, integración parcial, rechazo, conflicto repetido, procedencia, integridad y claves foráneas. Con `native-test` se usa la carpeta temporal de exportación. Esta función incorpora instrumentación y solo se debe ejecutar con los lanzadores de prueba. Construir el paquete normal sin ella.

Para probar la paginación independientemente de Tauri, ejecutar `python3 -B tests/book_layout.py`. El script utiliza la plantilla real, una carpeta temporal y un conjunto sintético con 52 subsecciones, ecuaciones y figuras. Comprueba la correspondencia entre índices, páginas de destino y numeración del pie mediante `pdftotext`.

## Paquete para Ubuntu

Desde la misma raíz y con la variable anterior, construir e instalar en un contenedor desechable. La imagen requiere Docker y acceso a los paquetes de Ubuntu durante su preparación inicial. Reutilizar la imagen local si ya está preparada.

```bash
(cd apps/desktop && npm run tauri build -- --bundles deb)
docker build -t umf-b00-runtime:local tests/ubuntu
sh tests/ubuntu/installed.sh "$CARGO_TARGET_DIR/release/bundle/deb/U-MindFlow_0.15.1_amd64.deb"
```

El ensayo desactiva la red del contenedor, instala el paquete mediante dpkg y ejecuta el binario instalado sin privilegios. Xdotool opera la ventana de 1140 × 740 a escala 1. Si se cambia la distribución de controles, revisar las coordenadas en `tests/ubuntu/installed.py`. Se guarda texto, se termina el proceso, se reabre y se amplía el mismo párrafo. El lector comprueba identidad, parentesco, contenido e integridad. La instalación del paquete solo ocurre en el contenedor.

Para ensayar una actualización, el segundo argumento identifica el ejecutable anterior y el tercero el escenario que usa `tests/ubuntu/installed.py`. Elegir la orden correspondiente y ajustar la ruta al binario disponible. Los escenarios `mentor`, `desk`, `paper` y `layout` usan el espacio `shelves-v2` con los controles de las versiones 0.13.0 a 0.13.3. El ensayo guarda dos revisiones en el espacio anterior y una tercera en `shelves-v3`. Comprueba que el archivo anterior conserva su contenido y la segunda revisión sigue siendo su cabecera. Desde 0.14.0 usar el escenario `shelves-v3`. En este caso la tercera revisión se añade en la misma base y se contrastan los originales de las dos primeras.

```bash
package="$CARGO_TARGET_DIR/release/bundle/deb/U-MindFlow_0.15.1_amd64.deb"
sh tests/ubuntu/installed.sh "$package" target/library/umf-desktop library
sh tests/ubuntu/installed.sh "$package" target/tree/umf-desktop folio
sh tests/ubuntu/installed.sh "$package" target/shelves/umf-desktop shelves
sh tests/ubuntu/installed.sh "$package" target/shelves-v2/umf-desktop shelves-v2
sh tests/ubuntu/installed.sh "$package" target/mentor/umf-desktop mentor
sh tests/ubuntu/installed.sh "$package" target/desk/umf-desktop desk
sh tests/ubuntu/installed.sh "$package" target/paper/umf-desktop paper
sh tests/ubuntu/installed.sh "$package" target/layout/umf-desktop layout
sh tests/ubuntu/installed.sh "$package" target/styles/umf-desktop shelves-v3
```

## Datos y límites

En Linux el espacio reside en `$XDG_DATA_HOME/org.umindflow.desktop/shelves-v3/` o, por defecto, en `~/.local/share/org.umindflow.desktop/shelves-v3/`. Usar un directorio temporal independiente para cada ensayo. El archivo `lab.sqlite` utiliza SQLite 3.55.0 integrado, claves foráneas activas, WAL y sincronización FULL. La apertura comprueba las versiones de almacenamiento y documento. La base admite una instancia de la aplicación. Las solicitudes concurrentes de esa sesión se serializan y se comprueba la revisión esperada.

### Primera apertura y compatibilidad de datos

Antes de actualizar, guardar las revisiones, generar una copia `.umf`, cerrar la versión anterior y prever espacio para duplicar la base. Al abrir la aplicación, `Lab::open_directory` selecciona la primera base `lab.sqlite` existente según este orden de carpetas.

1. `shelves-v2` (0.12.0 a 0.13.3), `shelves` (0.11.0), `folio` (0.10.x), `library` (0.9.0) y `writer`.
2. `lab12`, `lab09`, `studio`, `lab07`, `lab05`, `lab03` y `b00`.

`Store::open_from` utiliza esa base solo si falta `shelves-v3/lab.sqlite`. La prioridad depende del nombre de carpeta, con independencia de la fecha de edición. Si falta todo origen se inicializa un espacio vacío. Si la base elegida está abierta por otra instancia o falla la verificación, la apertura devuelve un error y se mantiene el origen elegido. Para diagnosticarlo, comprobar las instancias abiertas, los permisos, el espacio disponible y las copias antes de modificar los archivos.

Durante la copia se bloquean origen y destino. La API de copia de SQLite abre el origen en modo de solo lectura y genera un archivo temporal en el destino. `copy_workspace` comprueba integridad, claves foráneas y versiones antes de publicar la copia mediante un enlace físico local. El destino debe admitir estos enlaces. Al abrir la copia se aplican las migraciones pendientes hasta `009_trash.sql` en una transacción. Si esa fase falla después de publicar la copia, la siguiente apertura vuelve a usar el destino ya existente. Las ediciones posteriores de ambos espacios quedan separadas.

Los espacios recuperados desde `.umf` se abren directamente con `Lab::open` en `recovered/<id>/lab.sqlite`. Conservan la ruta que usaban las versiones anteriores. Usar 0.15.1 para reabrir una recuperación editada allí, incluso si los estilos nuevos siguen en el borrador.

### Versiones y pruebas de persistencia

El [contrato de escritorio](../contracts/README.md#estilos-de-títulos-y-composición-en-0140) mantiene IPC v1, 56 operaciones y SQL v9. El esquema de mensajes es cerrado y requiere actualizar conjuntamente cliente y núcleo. El editor admite instantáneas v1 a v8. Genera v8 cuando el valor general de columnas supera dos en cualquier división. En los demás casos genera v7 cuando algún título de sección, encabezado local, título impreso, encabezado de página o pie conserva estilos individuales en cualquier división. Sin esos estilos genera v6, incluso al restablecer el último. Una restauración conserva la versión original. Los cambios de estilo se guardan en los datos de la revisión y del borrador sin añadir tablas.

SQL v3 preserva las propuestas y sus decisiones, añade intervenciones, colecciones, elementos, ubicaciones y relaciones y comprueba claves foráneas. SQL v4 añade ubicaciones de cuaderno por intervalo y figuras. SQL v5 añade la fijación de referencias, la exclusión de rutas, las decisiones de revisión y las actuaciones por intento. SQL v6 añade diagnósticos, contrastes, borradores e índices. SQL v7 añade perfil inicial y recursos multimedia. SQL v8 incorpora las carpetas y la referencia opcional de cada libro. SQL v9 añade una papelera por lotes y conserva las revisiones y asociaciones.

Las pruebas de `crates/umf-application/src/studio_tests.rs` cubren la preferencia por `shelves-v2`, la exclusión de una segunda instancia, la apertura posterior de la copia y la conservación de estilos al recuperar un borrador, restaurar una revisión y abrir una copia. `proposal_tests.rs` comprueba la conservación del estilo al editar y conciliar una propuesta de texto. Se pueden repetir estos casos desde la raíz de implementación.

```bash
cargo test -p umf-application --locked styles_use_a_private_copy_of_the_latest_workspace
cargo test -p umf-application --locked title_styles_survive_draft_commit_restore_and_backup
cargo test -p umf-application --locked heading_text_proposals_preserve_live_style_on_edit_or_reconciliation
```

Los recibos contienen las cargas y resultados de las mutaciones identificadas. La protección temporal del editor se actualiza por separado. Usar solo datos sintéticos. Un reintento idéntico recupera el resultado almacenado. La deduplicación requiere conservar el identificador de solicitud. Evitar copiar únicamente el archivo principal mientras está en uso. Se ensayó la restauración en otro directorio. Los cortes eléctricos siguen pendientes.

## Carpetas en 0.11.0

`migrations/008_folders.sql` conserva las agrupaciones inequívocas de dos o más libros de una misma colección activa. Primero se excluyen los libros con varias ubicaciones. Los grupos restantes con nombres repetidos se dejan sin carpeta. La copia de actualización conserva todas las ubicaciones académicas y revisiones. A partir de entonces, el árbol se consulta con `list_notebooks` y `withFolders`. El alta de un cuaderno usa `folderId` de forma opcional y `organize_library` gestiona las operaciones posteriores. Ver los [contratos](../contracts/README.md).

### Reorganización y papelera en 0.12.0

En la biblioteca, el arrastre de escritorio y el selector usan las mismas solicitudes. El menú contextual permite renombrar, mover o eliminar. La eliminación requiere confirmación. Una entrada de `library_trash` identifica la raíz retirada y los campos `trash_id` agrupan solo los descendientes activos en ese momento. Recuperar retira el marcador del lote en la misma transacción que la elección de destino. El árbol, el mapa y el análisis de consecuencias excluyen los elementos retirados hasta la restauración. El respaldo conserva todos los lotes.

`tests/folders.py` usa tres procesos con un directorio temporal. Requiere Xvfb, X11, XTest (`libxtst6`), escala 1 e ImageMagick si se piden capturas. Envía eventos de ratón solo en la pantalla de `xvfb-run`. Comprueba traslados desde el menú y por arrastre, cancelación de la eliminación, retirada del último cuaderno, recuperación después del reinicio y apertura del texto de la división. `crates/umf-application/src/folder_tests.rs` cubre la actualización, la copia privada, la integridad de referencias y los conflictos de ubicación.

## Árbol de cuadernos en 0.10.1

La versión 0.10.1 agrupaba los libros según las colecciones académicas. `list_notebooks` con `withDivisions` recupera los rótulos al inicio. Mientras un cuaderno está abierto, su rama usa la edición en memoria o la revisión que se consulta. Al cambiar de cuaderno se protege el borrador y se conservan los rótulos del documento de trabajo. El plegado es temporal. El paso de 0.10.0 a 0.10.1 mantiene el mismo espacio `folio`, SQL v7 e instantáneas v6.

`tests/library.py` comprueba la creación, el plegado independiente, el cambio directo entre divisiones de cuadernos distintos, la reapertura y los datos en SQLite. También cubre el caso de dos divisiones con el mismo nombre en distintos cuadernos, la consulta de una revisión sin separadores y la recuperación de una división que solo existe en el borrador.

## Perfiles de escritura en 0.10.0

La edición visual usa ProseMirror y el proyecto usa CodeMirror 6, con una sola pila de deshacer en el cuaderno. `src/project.ts` conserva la correspondencia entre los bloques y el texto de `main`. Los ajustes editoriales y el preámbulo se aplican antes del texto. Las secciones con identidad y los archivos del proyecto se gestionan por separado. El editor rechaza cruzar títulos protegidos en una sola modificación. Una construcción libre se conserva en el lenguaje de origen. La lectura con react-markdown usa remark-gfm y remark-math sin interpretar HTML ni descargar imágenes externas. LaTeX se exporta como proyecto con un documento `article` y dependencias declaradas en `main.tex`. La vista estructural no expande macros ni compila TeX.

`src/divisions.ts` proyecta la división activa y vuelve a unir los cambios antes de guardar el borrador o la revisión. El primer documento conserva sus identidades históricas. Cada división adicional usa un identificador y su propia configuración. `src/publication.ts` genera las páginas preliminares y la composición local de columnas. En 0.15.0 el control de la selección opera por párrafos de un bloque y permite cambiar la distribución local con cualquier valor general de columnas. La altura se estima con el texto medido, las regiones largas usan el flujo nativo de Typst. La disposición visual del editor puede diferir del PDF.

`scripts/folio.test.mjs` cubre la proyección de la fuente de 0.9.0, la edición de palabras, el alcance de columnas y la composición real cuando se dispone de Typst y Poppler. `tests/library.py` también verifica las divisiones, plantillas y cambios de modo en WebKit. Los datos de prueba se generan fuera del espacio personal.

En Linux la composición de Typst emplea una raíz temporal privada y entorno limpio. El hijo tiene un filtro de creación de sockets, límites de espacio virtual y salida y un plazo de 25 s. Requiere Typst y Poppler. El dominio valida las rutas relativas de las entradas en cada revisión y el adaptador nativo vuelve a comprobarlas antes de escribir en la raíz privada. Las carpetas deben existir en el árbol y las imágenes se resuelven por cuaderno. El proyecto exportado excluye el historial pero incorpora medios completos, incluso al delimitar un clip. La copia de recuperación también incluye medios sin referencia. Los archivos de doce laboratorios previos se preservan.

Prueba adicional después de generar el binario de depuración con `native-test` desde esta raíz.

```bash
GDK_BACKEND=x11 WEBKIT_DISABLE_DMABUF_RENDERER=1 xvfb-run -a python3 -B tests/writer.py "$CARGO_TARGET_DIR/debug/umf-desktop" /tmp/umf-writer-
GDK_BACKEND=x11 WEBKIT_DISABLE_DMABUF_RENDERER=1 xvfb-run -a python3 -B tests/folders.py "$CARGO_TARGET_DIR/debug/umf-desktop" /tmp/umf-folders-
GDK_BACKEND=x11 WEBKIT_DISABLE_DMABUF_RENDERER=1 xvfb-run -a python3 -B tests/library.py "$CARGO_TARGET_DIR/debug/umf-desktop" /tmp/umf-library-
(cd apps/desktop && node --experimental-strip-types --test --test-isolation=none scripts/*.test.mjs)
```

## Edición y Markdown

El editor intenta guardar el borrador local 350 ms después del último cambio. Cada escritura valida la revisión base y la generación del borrador de acuerdo con el [contrato](../contracts/README.md). El estado debe caber en el límite IPC junto con sus operaciones. Los 100 pasos de deshacer se conservan en memoria. La confirmación acepta hasta 512 cambios y 20 MiB por solicitud. El guardado del borrador admite hasta 40 MiB. Las demás operaciones del contrato tienen un límite de 1 MiB. KaTeX dibuja localmente en MathML con `trust` desactivado. El párrafo admite fórmulas en línea entre `\(` y `\)` en una sola línea. Se muestran centradas las expresiones multilínea y las delimitadas con `\[` y `\]` o con `$$`. Una ecuación en bloque guarda la fuente sin delimitadores. Si falla la representación o se exceden 8192 unidades UTF-16, se conserva la fuente.

Se importa Markdown UTF-8 de hasta 16 MiB, con el límite de 1 MiB para las operaciones sin bytes de figuras. Un archivo ordinario se añade como sección con el nombre del archivo. Se reconocen párrafos, encabezados de uno a tres signos `#`, listas con guion y ecuaciones entre líneas `$$`. Las cercas de código y las ecuaciones sin cierre detienen la importación. El HTML se trata como texto. Las exportaciones propias incluyen comentarios `<!-- umf:section N -->` para la profundidad y `<!-- umf:paragraph N -->` para el número de líneas de un párrafo ambiguo. Volver a importar crea identidades nuevas.

Se exporta el contenido visible, incluso una revisión histórica o una edición pendiente. La aplicación vuelve a interpretar el texto para comprobar su equivalencia antes de escribir en Descargas. El archivo `U-MindFlow-<uuid>.md` admite hasta 16 MiB y se publica mediante enlace físico local sin reemplazar archivos. Una exportación puede superar el límite de operaciones al reimportar. Las notas y ecuaciones Typst usan comentarios `umf:note ROLE N` y `umf:typst N`. El marcador `umf:image` precede a una imagen PNG en línea con su descripción. Se rechaza una URL en ese marcador. El importador no descarga imágenes externas. Para recuperar identidades e historial usa la base original o una copia completa `.umf`.

## Pruebas de integración

El cliente permite elegir hasta 32 bloques distintos de una revisión guardada. Las propuestas manuales admiten reemplazo y retirada. La simulación local conserva la base de la solicitud y genera la respuesta al pedirla, incluso tras reiniciar. En la prueba controlada el tercer bloque se propone para retirada. La fuente de la propuesta se muestra al estudiante.

En Rust se prueban selección por identidad, dependencias, recuperación tras terminar el proceso durante una integración, dos escritores y el caso de Fourier de R12 a R14. En la ventana se provoca otra edición entre la conciliación y la confirmación. El lector independiente contrasta las decisiones, sus antecedentes, la restauración y la ausencia de una revisión por rechazo. El ensayo del paquete también envía Ctrl+B al editor y comprueba el resultado en SQLite y en el archivo exportado.

### Consecuencias y aprendizaje

`cargo test -p umf-application --locked lab08` comprueba el recorrido, límites, permisos del espacio, registro explícito y reapertura. `cargo test -p umf-application --locked lab09` prueba una propuesta completa con respuesta controlada, el registro de pasos, cortes y revaloraciones independientes. El ejecutor de ventana marca una revisión en Mecánica y recupera la decisión. Prueba en Electromagnetismo el cierre con borrador, la recuperación del paso previo a una pista y tres valoraciones.

Los instrumentos son locales, versionados y acotados. Antes de cambiar una regla crear otra versión y mantener el acceso a la anterior. Una consigna guardada fija la asociación entre el cuaderno, la revisión y la sección. El texto libre solo admite valoración del estudiante o información insuficiente. SQLite contiene también respuestas, justificaciones, condiciones, solicitudes e historial de la sesión. No incluir bases de trabajo en paquetes de distribución.

## Asistencia externa opcional

Para pruebas personales, Rust lee una variable de entorno al ejecutar la aplicación. Configurar solo la que corresponda y evitar registrarla en archivos, capturas, mensajes o historial del terminal. Cada proveedor gestiona su propio saldo y tratamiento de datos. Usar material sintético autorizado.

| Proveedor | Variable | Modelo elegido en este laboratorio |
|---|---|---|
| OpenAI Responses | `OPENAI_API_KEY` | [GPT-5.4 mini](https://developers.openai.com/api/docs/models/gpt-5.4-mini) |
| Anthropic Messages | `ANTHROPIC_API_KEY` | [Claude Haiku 5.5](https://platform.claude.com/docs/en/models/overview) |
| Google Gemini | `GEMINI_API_KEY` | [Gemini 3.1 Flash-Lite](https://ai.google.dev/gemini-api/docs/models/gemini-3.1-flash-lite) |

Después del [retiro de GPT-5 mini](https://developers.openai.com/api/docs/deprecations), el adaptador solicita `gpt-5.4-mini` con `reasoning.effort=none`, almacenamiento remoto de la respuesta desactivado y el esquema estricto de siempre. Las intervenciones anteriores conservan su identidad. Para [errores HTTP](https://developers.openai.com/api/docs/guides/error-codes), Rust clasifica el estado y campos conocidos de un cuerpo acotado. Los mensajes sin filtrar no llegan al registro local. No se cambia de proveedor ni se reintenta automáticamente.

Para OpenAI consultar la [activación de créditos](https://developers.openai.com/api/docs/guides/chatgpt-api-credits) y crear una [clave del proyecto](https://platform.openai.com/api-keys) en la organización correspondiente. Ejemplo en Bash desde la raíz de implementación, con el ejecutable ya compilado. La lectura oculta la clave y el subshell limita su vigencia.

```bash
(
  read -rsp "Clave personal de OpenAI " OPENAI_API_KEY
  printf '\n'
  export OPENAI_API_KEY
  ./target/rail/umf-desktop
)
```

Las pruebas normales no llaman a proveedores. Solo para una ejecución autorizada con saldo, entorno y clave disponibles, la siguiente orden solicita **una propuesta real** sobre una frase sintética. Puede generar un cargo. Permite cambiar `UMF_PROVIDER` a `anthropic` o `gemini` con la clave correspondiente.

```bash
UMF_ALLOW_API=yes UMF_PROVIDER=openai cargo test -p umf-application lab06_live_synthetic_proposal --locked -- --ignored
```

El catálogo indica únicamente la presencia de la variable. No verifica el saldo ni la validez de la clave. HTTPS con ureq 3.6.0 y rustls, destinos fijos, sin redirecciones ni proxy heredado, tiempo límite de 60 segundos y respuesta limitada a 128 KiB. El formato esperado es un objeto con `text` y `reason`. No se instalan modelos. Las consultas, fragmentos, instrucciones, resultados válidos y recibos se conservan en SQLite local sin cifrado adicional. Cancelar impide incorporar la respuesta. Un proveedor puede procesar y facturar una consulta ya enviada. No distribuir secretos del proyecto en la aplicación. Si el servicio usa una clave común se necesita una frontera de servidor antes de distribuirlo.

## Representación y composición

ProseMirror gestiona párrafos visuales con líneas, marcas simples, viñetas y fórmulas en línea. Se mantiene el borrador estructurado por bloques. El adaptador de edición convierte posiciones UTF-16 a tramos de fuente y el núcleo comprueba el alcance en puntos de código. En las pruebas de interfaz se usa exclusivamente la respuesta determinista o los adaptadores de fallo.

Para figuras se admiten PNG, JPEG y WebP de hasta 16 MiB. La vista prepara una copia PNG con lado máximo de 2000 píxeles. El núcleo decodifica y vuelve a codificar solo los píxeles de una imagen estática de 8 bits y hasta 8 MiB. Una figura preparada sin revisión confirmada puede quedar sin referencias. No borrar archivos de la base ni modificar recursos históricos.

El modo libro requiere Typst (probado con 0.15.1) en `/usr/bin/typst`, `/usr/local/bin/typst` o `~/.local/bin/typst`, y Poppler (24.02.0) con `/usr/bin/pdfinfo` y `/usr/bin/pdftoppm`. Se instalan por separado. Se compone en PDF 2.0 localmente con fuentes integradas, texto en JSON y expresiones matemáticas acotadas. `tex2typst` 0.6.2 convierte las fórmulas para su visualización o composición. Hay diferencias entre ambas notaciones. Revisar la salida y las advertencias antes de publicar. Para reproducir el formato de salida desde el directorio del proyecto exportado, ejecutar `typst compile --root . --ignore-system-fonts --pdf-standard 2.0 book.typ book.pdf` en un destino nuevo. Una edición admite hasta 30 000 filas, 32 MiB de datos y 192 MiB de figuras. Cada proceso externo se limita a 25 segundos. Los temporales son privados y se eliminan al cerrar la edición normalmente. Un cierre forzado puede dejar residuos.

## Recuperación y rendimiento

En el perfil de prueba el directorio de exportación pertenece al espacio temporal. `tests/native.py` compara las tablas de ambos espacios y vuelve a abrir la copia sin credenciales. Las pruebas `archive_tests.rs` cubren errores de escritura, borradores, archivos incompletos, esquemas ajenos, figuras ausentes y destinos ocupados. Las figuras sin referencia se incluyen en la copia y su cantidad aparece en el resumen.

Para medir se necesitan Python con `psutil` y las dependencias de la prueba de ventana. El ejecutable instrumentado de perfil optimizado comparte la ruta de compilación con el normal. Compilar el paquete distribuible después, sin `native-test`.

```bash
(cd apps/desktop && npm run tauri build -- --features native-test --no-bundle)
GDK_BACKEND=x11 WEBKIT_DISABLE_DMABUF_RENDERER=1 xvfb-run -a python3 -B tests/scale.py "$CARGO_TARGET_DIR/release/umf-desktop" /tmp/umf-scale.json 20
```

El último número es la cantidad de procesos por escenario. Se puede añadir `S1`, `S2` o `S3` para limitar la ejecución. Se generan bases sintéticas temporales. Se registra un guardado real por muestra. El percentil usa el rango superior redondeado hacia arriba. Se suma el RSS del proceso y sus descendientes, con posible doble conteo de páginas compartidas.
