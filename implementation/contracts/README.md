# Contratos de escritorio del laboratorio

La fuente única es `schemas/b00.schema.json` (JSON Schema draft-07). Contiene las cargas de petición y respuesta de las 56 operaciones de laboratorio. Las muestras sintéticas de `fixtures/b00.json` se verifican con jsonschema en Rust y Ajv en JavaScript. Los tipos TypeScript se generan en el frontend con `npm run contracts:generate` y se comparan mediante `npm run contracts:check`.

La versión 1 exige el campo de base aunque su valor pueda ser nulo. Las identidades persistentes no usan el prefijo reservado `local-`. Una restauración exige una base existente. Los códigos de conflicto y reutilización están representados en respuestas. La validez estructural se comprueba por esquema. La autorización, pertenencia, idempotencia transaccional, relaciones entre campos y transiciones de estado se comprueban en las pruebas de aplicación de B00.

La respuesta de `open_workspace` puede incluir `lastJobId` para consultar el estado de la última tarea tras reiniciar. Se omite si nunca hubo tareas. Las muestras incluyen la ausencia del campo, una identidad persistente válida y el rechazo de una referencia transitoria. Las comparaciones usan `get_revision` sin crear recibos ni mover la cabecera.

## Extensión del editor en 0.2.0

El sobre IPC mantiene `contractVersion: 1` y las diez operaciones de `exchange`. Los tipos nuevos de `commit_revision` y de sus lecturas requieren actualizar juntos el validador Rust y el cliente. La versión 0.1.0 desconoce estos cambios y los documentos v2. La base de trabajo se separa por versión del editor. En 0.2.0 había 38 muestras compartidas, 27 válidas y 11 inválidas.

- Las ediciones generan documentos con `schemaVersion: 2`. Se leen documentos v1 y v2. Al restaurar se conserva la copia original, incluida su versión.
- `createSection` recibe `parentSectionId` nulo o una referencia a la sección superior. `renameSection` y `moveSection` conservan identidad. Los índices empiezan en cero entre hermanos.
- `insertBlock` y `replaceBlock` aceptan `newContent` con tipo y campos en el mismo nivel. El bloque confirmado guarda esos campos en `content`. Se admiten párrafos, encabezados de nivel 1 a 3, listas y ecuaciones LaTeX. `moveBlock` reordena en la sección y `removeBlock` retira el bloque de la copia nueva.
- `splitBlock` recibe un desplazamiento interior en valores escalares Unicode. `mergeBlocks` concatena dos párrafos consecutivos en el orden indicado. Ambas operaciones crean nuevas identidades con `predecessorIds`. Las referencias transitorias se resuelven en orden mediante `assignedIds`. Un lote inválido se rechaza completo.

El comando Tauri `save_markdown` recibe únicamente `markdown` como cadena y devuelve la ruta del archivo nuevo o un mensaje de error. Es un adaptador local de archivos, separado de `exchange`. El núcleo de revisiones queda fuera de la escritura del archivo. Consultar [límites y formato](../docs/DEVELOPMENT.md).

## Propuestas e integración en 0.3.0

El sobre sigue en v1. Hay 54 muestras, 37 válidas y 17 inválidas. Las lecturas de revisiones incorporan el origen `integration` y la referencia `proposalId`. La apertura nueva devuelve `schemaVersion: 2` del espacio. El validador admite también 1 para reproducir recibos antiguos. Usar juntos interfaz y núcleo de la misma versión.

| Operación | Efecto y comprobación |
|---|---|
| `request_proposal` | Requiere `notebookId` y la base vigente. El origen `manual` aporta cambios por bloque. El origen `simulation` aporta identificadores de destino y queda en espera. |
| `receive_proposal` | Genera una respuesta local para los bloques solicitados de la base original. El núcleo asigna la intervención de prueba. |
| `get_proposal`, `list_proposals` | Consultan por cuaderno, incluidas propuestas pendientes, resueltas, decisiones e identificadores de procedencia. |
| `preview_merge` | Calcula sin escribir sobre la base aún vigente. Exige una decisión por cambio, sin duplicados. |
| `reconcile_proposal` | Si la cabecera cambió, exige la base original y la cabecera vigente. Registra la selección examinada y devuelve una nueva vista previa y `reconciliationId`. |
| `apply_proposal` | Recalcula el resultado. Con base antigua requiere la conciliación exacta del mismo cuaderno, propuesta, cabecera y decisiones. Guarda en una transacción revisión, cabecera, resolución y recibo. |
| `reject_proposal` | Cierra la propuesta o cancela la solicitud. Conserva la cabecera y el historial. |

Las mutaciones requieren `requestId`. Las sugerencias son `replaceBlock` o `removeBlock` sobre destinos distintos. Se rechazan ciclos y dependencias ausentes. Las decisiones son `accept`, `reject` y `edit` con `newContent`. Un cambio aceptado o editado exige que sus dependencias también se integren. Si el bloque se retiró o dividió, solo cabe rechazar esa modificación. El rechazo total usa su propia operación. Se rechaza una integración sin efecto. Las pruebas estructurales y las reglas del dominio complementan el esquema. Las propuestas admiten 32 bloques y sus solicitudes hasta 1 MiB.

## Asistencia y mapa en 0.4.0

El sobre IPC sigue en v1, con 66 muestras compartidas, 46 válidas y 20 inválidas. El espacio devuelve SQL v3 y admite recibos antiguos de v1 y v2. Los documentos conservan v1 y v2. Actualizar interfaz y núcleo juntos por los nuevos orígenes de propuesta y el esquema del espacio.

| Operaciones | Contrato |
|---|---|
| `get_providers` | Catálogo con modelo, capacidades, uso de red y presencia de configuración. Las claves quedan fuera del contrato. |
| `request_assistance` | Exige `authorized` verdadero, proveedor, acción, base vigente, bloque de párrafo, inicio en valores escalares Unicode, fragmento exacto e instrucción. Registra una intervención por solicitud y permite una activa por cuaderno. |
| `list_assistance`, `cancel_assistance` | Historial por cuaderno y cancelación lógica por identidad. El recibo de inicio reproduce el estado inicial. Consultar la lista para el resultado. El reinicio marca como interrumpidas las pendientes sin reenvío. |
| `get_graph` | Proyección de colecciones, elementos, ubicaciones y relaciones activas en una lectura. |
| `create_collection`, `update_collection`, `set_collection_retired` | Curso o proyecto con descripción. Retirada y recuperación exigen confirmación. |
| `create_element`, `link_element` | Un elemento por sección, con revisión de origen verificada y ubicaciones múltiples. Rechaza duplicados y ubicaciones en colecciones retiradas. |
| `create_relation`, `remove_relation` | Dos extremos existentes distintos, tipo y justificación opcional como cadena. La retirada conserva los extremos y la fila histórica. |

Solo el núcleo genera orígenes `ai` y `fixture`. El proveedor devuelve texto y motivo. La aplicación construye un reemplazo del párrafo original con identidad local y conserva base e intervención. La explicación carece de efectos documentales. Los fallos asíncronos se consultan en `errorCode` de la intervención y no exponen respuestas HTTP ni secretos.

## Escritura y organización en 0.5.0

El cliente y el núcleo avanzan juntos. Se leen documentos v1, v2 y v3 y se escriben ediciones v3. SQL v4 mantiene recibos previos. El sobre JSON sigue en v1 y se verifican 74 muestras, 52 válidas y 22 inválidas. La ampliación del resultado de `get_graph` y los nuevos tipos requieren actualizar consumidores estrictos.

| Intercambio | Semántica |
|---|---|
| `create_notebook` | `location` omitida crea un cuaderno independiente. `{collectionId}` exige una colección disponible. `{kind,title}` crea colección y vínculo en la misma transacción. |
| `locate_notebook` | `notebookId` y `location` obligatorios. Admite `course`, `project`, `discipline` y `research`. Retorna `notebookId` y `collectionId`. Un vínculo activo duplicado con otra petición produce `INVALID_RELATION`. |
| `unlink_notebook` | `notebookId` y `collectionId`. Cierra la ubicación actual sin eliminar ninguno de los dos objetos. |
| `get_graph` | Añade `locations` con parejas cuaderno y colección. `placements` sigue representando los elementos conceptuales. |
| `Block` y `NewContent` | `note` usa `role` y `text`. `image` usa `assetId` y `caption`. `equation.format` admite `latex` y `typst`. La escritura de la revisión comprueba que cada imagen pertenezca al cuaderno. |

Los comandos de recursos y composición usan IPC directo de Tauri, separado del sobre y sus recibos. `put_figure(notebookId,data)` recibe un PNG en base64 y devuelve una identidad nueva. `read_figure(notebookId,assetId)` devuelve PNG en base64. La preparación de recursos es independiente de la revisión. La repetición de una incorporación puede producir un segundo recurso.

`compile_book(notebookId,book)` recibe título, autor, subtítulo, resumen y filas estructuradas. Devuelve `token`, `pages` y `warnings` para la última edición correcta. `book_page(token,page)` devuelve una página PNG en base64 con índice desde 1. `save_book(token,source)` guarda el PDF o el proyecto editable y devuelve su ruta. `close_book(token)` descarta el resultado temporal. El cliente no escoge rutas de escritura. La plantilla, los ejecutables admitidos y los nombres de imágenes se deciden en el escritorio.


## Consecuencias y aprendizaje en 0.6.0

Se conserva `contractVersion: 1`. SQL v5 admite documentos v1 a v3 y las escrituras documentales se mantienen en v3. Las 89 muestras incluyen 62 válidas y 27 inválidas. Distribuir núcleo y cliente juntos. Los consumidores anteriores desconocen los nuevos campos de grafo, los errores ampliados de proveedor y el esquema SQL v5.

| Intercambio | Semántica |
|---|---|
| `create_relation`, `get_graph` | `pinnedRevisionId` fija una relación `references` a una revisión que contiene la sección de destino. El grafo también incluye `excludedFromImpact`. |
| `set_impact_visibility` | Modifica la inclusión del elemento en los recorridos. Preserva el mapa y las decisiones. |
| `find_impacts`, `cancel_impact_search` | Raíz, par de revisiones contiguas y límites de profundidad 0–12 y resultados 0–250. Consulta sin escritura. `searchId` identifica la lectura que se puede interrumpir. Las referencias tienen cupo de 250 y señal de truncamiento independiente. |
| `record_impact_review`, `list_impact_reviews` | Comprueban procedencia y acceso. El comando contrasta también cabecera, ruta y decisión anterior. Estados `reviewRequired`, `dismissed` y `resolved`. La consulta se hace por cuaderno de origen. |
| `list_activities`, `start_activity` | El catálogo omite ayudas y soluciones. El inicio fija la plantilla v1, enunciado, sección y revisión actual. Admite `question` propia en `explain`. |
| `get_learning_profile`, `get_attempt`, `get_assessment` | Resúmenes por cuaderno, detalle con secuencia de pasos y consulta de una valoración vinculada al intento. |
| `record_response`, `request_hint` | Guardan respuesta y razonamiento. Una ayuda de tipo `hint` o `solution` puede llevar la respuesta previa en la misma transacción. `performedAt` opcional expresa UTC con milisegundos y se distingue de la fecha de registro. |
| `submit_attempt` | Con respuesta final pasa a `submitted`. Si se omite pasa a `ended`. Conserva declaraciones sobre uso de ayuda interna y ayuda externa. |
| `assess_attempt` | Contrasta `initial` antes de la primera ayuda o `final` al enviar. `sign` contrasta el signo del mismo envío en potencial y señales. En `explain` puede adjuntarse `selfReview` con motivo. Cada valoración es una entrada nueva. |
| `challenge_assessment` | Registra una objeción a una valoración del mismo intento. |

Las escrituras persistentes requieren `requestId`. Después de iniciar un intento se exige `expectedEntries`, el número de pasos observados. Hasta 256 pasos por intento, con 252 como tope de los avances y las ayudas para dejar espacio al cierre y la valoración. Una actuación anterior es inmutable. Las consultas recuperan el detalle vigente y la repetición de un recibo devuelve su resultado original.

La instrucción del proveedor pasa a `umf-text-v2`. Los errores adicionales de intervención son `model`, `parameter`, `context`, `rejected`, `incomplete`, `permission` y `rateLimit`. El código compartido conserva las categorías anteriores para los registros existentes.

## Recuperación, contraste y navegación en 0.7.0

Se mantiene `contractVersion: 1`. El escritorio y el núcleo de esta versión se distribuyen juntos. SQL v6 mantiene la lectura de documentos v1 a v3. Las 102 muestras incluyen casos válidos y rechazos. Las nuevas operaciones de `exchange` se prueban desde Rust y la interfaz TypeScript.

| Operación | Garantía |
|---|---|
| `diagnose_attempt`, `get_diagnosis` | Cuaderno, intento y valoración deben corresponder. Una solicitud explícita ancla la observación a su evidencia y revisión. La lectura admite ausencia. Las valoraciones sin material contrastable conservan una lista vacía de alternativas. |
| `answer_contrast` | Identidad del diagnóstico y cantidad esperada de contrastes. A cada par de elecciones se asocian la ayuda declarada, la apertura del fundamento, la reflexión y una interpretación local. Cada registro queda separado. Máximo de 64 por diagnóstico en esta versión. |
| `get_draft`, `save_draft` | El estado del editor incluye secciones provisionales y operaciones. La base se compara con la cabecera, incluso antes de la primera revisión. La lectura y la escritura devuelven `generation`, nulo cuando no hay borrador. La escritura exige `expectedDraftId`, nulo al crear. `draft: null` retira el borrador. `commit_revision` acepta el mismo identificador esperado. Omitirlo equivale a esperar que no haya borrador. Si cambió la generación se devuelve `REVISION_CONFLICT`. Restaurar una revisión o integrar una propuesta exige que no exista un borrador pendiente. La escritura sustituye el estado transitorio sin generar un recibo por pulsación. |
| `list_notebooks` | Títulos y cabeceras del espacio. Con `withSections` se agrega el índice de secciones y su texto de búsqueda, solo para el mapa. Desde 0.10.1, `withDivisions` añade los rótulos para la biblioteca. Desde 0.11.0, `withFolders` incluye la jerarquía. |
| `list_relations` | Páginas de hasta 50 enlaces con `offset`, filtro de tipo y elemento opcionales. `more` indica continuación. `get_graph` con `overview: true` omite los enlaces del resultado y conserva las pertenencias. La consulta original sigue disponible. |

El adaptador de archivos expone `archive_catalog`, `save_archive`, `restore_archive` y `open_copy` por el puente nativo. La interfaz selecciona identidades UUID. Rust resuelve los directorios y evita sobrescrituras. El archivo contiene la cabecera `UMF-ARCHIVE-1` con salto de línea, 32 bytes de SHA-256 de la copia SQLite y la copia completa. El control detecta daños accidentales. El formato carece de autenticación y cifrado.

La asistencia usa `umf-text-v3`. Los registros anteriores mantienen el modelo y la instrucción de origen. El lector admite expresiones en varias líneas y conserva la fuente que recibe el editor.

## Escritura por perfiles en 0.8.0

Se conservan el sobre v1 y las 54 operaciones. El cliente y Rust se distribuyen juntos. Las 106 muestras incluyen el perfil opcional de creación, cambios de página, contenido de recurso y rechazo de un formato desconocido. Los consumidores antiguos de esquemas cerrados necesitan actualizar sus tipos antes de recibir el nuevo campo o la revisión v4.

- `create_notebook.sourceFormat` selecciona `typst`, `markdown` o `latex`. Se usa Typst por omisión. `get_notebook.sourceFormat` indica la selección inicial. Para la revisión visible manda `snapshot.layout.format` cuando existe.
- `setLayout` conserva formato, una o dos columnas, encabezado, pie y preámbulo. El borrador utiliza la misma estructura. Las revisiones v1 a v3 se siguen leyendo.
- `resource` distingue código, tabla, enlace, audio, video y fragmento de fuente. Las filas de una tabla están separadas por saltos de línea y las celdas por tabuladores. `detail` es el lenguaje, la URL o el identificador local del medio según la clase. El intervalo opcional se expresa en segundos y el fin debe superar al inicio.
- Los comandos de escritorio `put_media` y `read_media` verifican la pertenencia al cuaderno. `export_sources` y `preview_sources` reciben contenido, índices de ruta numéricos y referencias locales. `source_page`, `source_pdf` y `close_sources` operan con el identificador efímero de la composición. Este conjunto pertenece al puente nativo, separado del intercambio de 54 operaciones.

## Biblioteca y proyecto en 0.9.0

El sobre sigue en v1 con 55 operaciones y 110 muestras. Los consumidores del esquema cerrado deben actualizarse juntos. SQL permanece en v7. El editor escribe instantáneas v5 y conserva las revisiones v1 a v4. La restauración conserva la instantánea histórica.

- `rename_notebook` recibe `requestId`, `notebookId`, `expectedTitle` y `title`. Devuelve identidad y nombre. El cambio de nombre comprueba el valor anterior y conserva las colecciones, el borrador y la cabecera. Repetir la solicitud con el mismo identificador devuelve el recibo.
- `createSection.isBody` distingue la zona libre inicial. Solo puede ocupar la primera posición raíz, sin descendientes. Los índices excluyen esa zona y los bloques conservan identidades normales. Un párrafo admite `styles` por línea con alineación, interlineado y sangría. Los marcadores siguen en el texto para los desplazamientos de selección.
- `setLayout` añade `printTitle` y `entries`. Cada entrada contiene `kind`, `path` y `text`. Las carpetas e imágenes usan texto vacío y las imágenes requieren `assetId` del cuaderno. Las revisiones y los borradores incluyen estos datos. Por los textos duplicados en operaciones e instantáneas se permiten peticiones de hasta 20 MiB para confirmar y 40 MiB para el borrador. Se conservan los 512 cambios por revisión.
- El puente nativo de composición y exportación recibe `main`, `format`, `entries`, `images` y `media`. Las rutas son relativas, de hasta 240 bytes y 16 niveles. Se admiten 512 entradas, 1 MiB por archivo de texto y 8 MiB de textos auxiliares en total. El adaptador reserva los nombres de salida y comprueba la pertenencia de imágenes y medios. En la edición de libro, `cover` y `outline` son explícitos.

## Divisiones y publicación en 0.10.0

Se conservan el sobre v1, SQL v7 y las 55 operaciones. Las 113 muestras compartidas incluyen una edición en otra división y rechazos de siete columnas y divisiones anidadas. La escritura produce instantáneas v6 y se leen las v1 a v6. Actualizar juntos cliente, esquema y núcleo. La restauración conserva la versión de la instantánea.

- `PageLayout` admite `baseTab` con nombre y color para el documento inicial y `divisions` con identificador, nombre, color y configuración propia sin anidamiento. `Section.divisionId` y `createSection.divisionId` se omiten para el cuerpo original. Los índices y las posiciones se calculan por división. Los padres de otra división y las referencias sin destino se rechazan. La revisión es atómica para todo el cuaderno.
- `front` configura carátula, datos de autoría, resumen, índices y numeración. El emblema debe coincidir con una imagen del árbol correspondiente. Las comprobaciones de pertenencia a la apertura de una copia y al guardar recorren también los proyectos de las divisiones.
- `LineStyle.columns` opcional acepta de 1 a 6 y se interpreta como una columna si falta. `layout.columns` conserva el alcance documental de una o dos columnas. Se mantienen las rutas antiguas y la identidad de secciones y bloques al recuperar la vista de un recurso Typst reconocido.

## Árbol de cuadernos en 0.10.1

`list_notebooks` admite `withDivisions: true`. Cada cuaderno puede devolver `baseTab` (nombre y color de la división inicial) y `divisions` (lista ordenada de `DivisionSummary` con `id`, `title` y `color`). Si hay divisiones adicionales y falta `baseTab`, el cliente presenta la hoja inicial como «General». El catálogo usa el borrador cuya base coincide con la cabecera o, si falta, la última revisión. Omite la configuración editorial y el contenido de las divisiones.

`withSections` sigue siendo independiente y lee las secciones confirmadas. Las llamadas sin las nuevas opciones conservan su respuesta. Actualizar conjuntamente cliente y núcleo para usar la extensión del esquema cerrado. Se mantienen el sobre v1, las 55 operaciones, SQL v7 y las instantáneas v6. Las 116 muestras incluyen la solicitud del árbol, la respuesta y el rechazo de campos de edición en su resumen.

## Carpetas de biblioteca en 0.11.0

El sobre IPC v1 incorpora `organize_library`. Hay 56 operaciones y 128 muestras. El esquema cerrado requiere actualizar juntos núcleo y cliente. `open_workspace` devuelve la versión SQL 8 y permite leer recibos anteriores. La escritura de documentos permanece en v6. Las copias privadas admiten bases SQL v6 a v8.

- `list_notebooks` con `withFolders: true` devuelve `folders`, incluidas las vacías. Cada `LibraryFolder` contiene `folderId`, `title` y `parentId`, que vale `null` en el primer nivel. Un libro sin carpeta omite `folderId`. La consulta del mapa sigue siendo independiente.
- `create_notebook` admite `folderId`. La creación del libro, su ubicación y la clasificación académica opcional comparten transacción.
- `organize_library` recibe `requestId` y un `change`. `createFolder` y `editFolder` reciben nombre y destino. `moveNotebook` recibe el cuaderno y su destino. `removeFolder` solo admite una carpeta vacía. `parentId: null` permite volver al primer nivel. Para modificar un elemento se exige `expectedParentId` y para las carpetas también `expectedTitle`. La respuesta proporciona `itemId`. Repetir la misma solicitud reproduce su recibo.
- Se rechazan destinos ausentes, ciclos, nombres duplicados entre hermanas y cambios con una ubicación desactualizada. Los nombres se recortan y admiten de 1 a 240 caracteres. Mover conserva los identificadores, las revisiones, los borradores y las asociaciones del mapa.

## Biblioteca y papelera en 0.12.0

Se mantiene el sobre IPC v1 y las 56 operaciones. Hay 138 muestras, 95 válidas y 43 inválidas. La apertura devuelve SQL v9. Los clientes deben actualizarse junto al núcleo porque los esquemas de mensajes son cerrados. Las instantáneas siguen en v6. La recuperación admite archivos de copia de SQL v6 a v9.

- `list_notebooks` devuelve el catálogo activo. La opción `withTrash: true` agrega `trash` con una entrada por acción de eliminación. `itemId` identifica la carpeta o el cuaderno, `trashId` identifica esa eliminación y `parentId` conserva el origen, aunque esté retirado. `folderCount` cuenta las subcarpetas, excluida la raíz. `notebookCount` cuenta los cuadernos del lote. Se omiten textos y revisiones.
- `organize_library` incorpora `trashNotebook` y `trashFolder` con identidad, `expectedTitle` y `expectedParentId`. La segunda solicita además los dos recuentos vistos antes de confirmar. Cambiar esos recuentos produce `REVISION_CONFLICT` sin retirar nada. La operación anterior `removeFolder` sigue exigiendo una carpeta vacía y ahora la envía a la papelera.
- `restoreItem` requiere `trashId` y `parentId` de destino, que puede ser nulo. Para recuperar una carpeta también se proporciona `title`. En caso de colisión se puede reintentar con otro nombre. La recuperación conserva los identificadores y deja intactas las eliminaciones anteriores de otras ramas. Se mantiene la comprobación de recibos por `requestId`.
- Tanto el selector como el arrastre usan `moveNotebook` y `editFolder`. El menú de cambio de nombre de un libro usa `rename_notebook`. Las proyecciones activas del mapa y las búsquedas de consecuencias omiten los cuadernos en la papelera. Las copias completas incluyen su contenido.

## Estilos de títulos y composición en 0.14.0

Se mantienen el sobre IPC v1, las 56 operaciones y SQL v9. Hay 143 muestras, 96 válidas y 47 inválidas. Los clientes y el núcleo se actualizan juntos porque los validadores de versiones anteriores desconocen los campos nuevos y la operación de edición `styleSection`.

- `TitleStyle` permite `size` en puntos enteros de 8 a 72, `color` hexadecimal `#RRGGBB`, `align` (`left`, `center`, `right` o `justify`) y los booleanos `bold`, `italic` y `underline`. Cada atributo omitido hereda el valor predeterminado. Un `false` explícito permite quitar, por ejemplo, la negrita de un encabezado.
- `styleSection` recibe `sectionId` y `style`. Sustituye `titleStyle` de la sección, incluso si se creó antes en el mismo lote con una referencia local. Usar `{}` para restablecer el formato. El cuerpo libre carece de título de sección y rechaza esta operación. Renombrar una sección conserva su estilo.
- Los bloques `heading` guardan `content.style` y aceptan `newContent.style`. Si una propuesta reemplaza un encabezado por otro y omite el estilo o procede de una revisión anterior, se conserva el estilo vigente al integrar el texto.
- `PageLayout` y `DivisionLayout` aceptan `printTitleStyle`, `headerStyle` y `footerStyle` por separado. Los borradores conservan los mismos campos y operaciones que la edición.

El núcleo lee instantáneas v1 a v7. Al editar genera v7 si queda algún estilo de título, encabezado o pie en cualquier división, y v6 en los demás casos. Una restauración conserva la versión de la instantánea original. Al abrir por primera vez `shelves-v3/lab.sqlite` se copia el espacio anterior cerrado, con preferencia por `shelves-v2`. Las ediciones posteriores de cada copia son independientes.

## Retirar secciones y mover bloques en 0.14.1

Se mantienen IPC v1, las 56 operaciones, SQL v9 y las instantáneas v1 a v7. Hay 151 muestras compartidas, 100 válidas y 51 inválidas. Las nuevas variantes de `Change` y `DraftChange` requieren actualizar juntos el cliente y el núcleo. La versión 0.14.0 desconoce estas operaciones de borrador. Guardar una revisión antes de cambiar de versión.

- `removeSection` recibe `sectionId` y retira de la nueva revisión esa sección, sus descendientes y los bloques que aún contienen. La operación sigue las referencias de parentesco en el momento de ejecutarse, incluso tras cambiar de orden o de padre. El cuerpo libre (`isBody`) está protegido. Si se retira la última sección de una división sin cuerpo, se admite una lista vacía. La primera escritura puede crear el cuerpo.
- `moveBlock` conserva `targetBlockId` e `index`. El nuevo `sectionId` opcional identifica la sección de destino dentro de la misma división. Puede ser el cuerpo libre. Si se omite, se reordena dentro de la sección actual. El índice comienza en cero y se calcula después de sacar el bloque del origen. Se conservan identidad, contenido, formato y antecedentes.
- Ambos cambios admiten identidades guardadas y referencias locales creadas antes en el lote. Para conservar un bloque al retirar su sección, moverlo primero a un destino fuera de esa rama. Un índice inválido, un destino de otra división o una referencia posterior a un elemento retirado invalidan la confirmación completa.

Las revisiones anteriores conservan las secciones y se pueden restaurar como nuevas. Los elementos y relaciones del mapa permanecen vinculados a su procedencia. `find_impacts` identifica la retirada como `removed` y la recuperación como `added`. Los intentos de aprendizaje mantienen su revisión de origen. La cabecera sin la sección rechaza nuevas actividades y vínculos a esa sección. Conciliar una propuesta para un bloque ausente devuelve `INVALID_STRUCTURE`.

## Estilo del texto en 0.14.2

Los campos opcionales de `TitleStyle` y `LineStyle` amplían el contrato de lectura, edición, borrador, comparación y restauración. Se mantienen las 56 operaciones de IPC v1 y SQL v9. La muestra válida `style-1` incluye las nuevas propiedades del título.

- `font` acepta Noto Serif, Noto Sans, Lato, DejaVu Serif y DejaVu Sans Mono. Al omitirlo se hereda la fuente de la plantilla.
- Para títulos, `spacing` acepta 1, 1.15, 1.5 y 2. El campo `indent` admite de 0 a 6 pasos de 1.5 em. La ausencia de ambos conserva el diseño anterior.
- Los documentos anteriores siguen siendo válidos. Usar el escritorio y el núcleo actualizados juntos. Las versiones anteriores pueden rechazar estilos nuevos o perder información al guardar. Guardar la revisión antes de actualizar y evitar volver atrás con la misma biblioteca.

## Columnas de página y de texto en 0.15.0

El sobre IPC sigue en v1, con 56 operaciones y SQL v9. El contrato tiene 153 muestras compartidas, 101 válidas y 52 inválidas. Se deben actualizar juntos el escritorio y el núcleo. Los validadores anteriores rechazan los borradores con páginas de más de dos columnas.

- `PageLayout.columns` y `DivisionLayout.columns` aceptan enteros de 1 a 6. Cada división conserva su propio valor general.
- Omitir `LineStyle.columns` hace que el párrafo herede las columnas de la página. Fijar `1` mantiene el ancho completo incluso al cambiar el valor general. Los valores del 2 al 6 también prevalecen sobre el diseño general.
- Aplicar columnas al texto de una hoja identifica los párrafos que comienzan en ella y actualiza sus estilos en una sola edición. Las excepciones acompañan al contenido al moverlo o al cambiar la paginación. El número de hoja depende de la presentación y se omite del contrato.
- El núcleo admite instantáneas v1 a v8. Al confirmar una revisión con más de dos columnas de página en el cuerpo principal o en otra división, genera v8. Para una o dos columnas se mantiene la regla anterior de v6 o v7 según los estilos de títulos. Restaurar conserva la versión y los valores originales. Un escritorio antiguo puede rechazar la apertura de la biblioteca tras guardar la primera revisión v8.
