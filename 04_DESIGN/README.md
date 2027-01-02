# Perfil experimental de integración

La [propuesta de inicio y preparación del estudio](study_mockups/README.md) parte de la [auditoría de 0.15.1](../07_VERIFICATION/audits/study_2026_12_30/README.md). Incluye una [maqueta interactiva](study_mockups/index.html) y un [álbum comentado](study_mockups/review.pdf) con materiales sintéticos. Pendiente de validación e implementación en el escritorio.

Decisiones provisionales del 22 de diciembre de 2026. Este documento delimita el laboratorio. Los [ejemplos de intercambio](../03_ARCHITECTURE/application/COMMUNICATION_AND_CONTRACTS.md) describen también operaciones posteriores. El esquema ejecutable local se conserva en el repositorio de implementación, bajo `contracts/schemas/b00.schema.json`, con muestras compartidas y tipos TypeScript generados.

Consultar el [diseño del editor científico](SCIENTIFIC_EDITOR.md) para la interacción y los límites de la versión 0.5.0.

El [diseño del mentor y el mapa](CONVERSATIONAL_MENTOR.md) desarrolla DEC-0019 y DEC-0020. Describe recorridos propuestos para estudiar, conversar y construir relaciones. Los contratos experimentales que siguen conservan su alcance original.

Las [maquetas del cuaderno y del mentor](notebook_mockups/README.md) muestran catorce escenas en claro y oscuro. El [álbum navegable](notebook_mockups/review.pdf) permite comparar ambos temas. Se priorizan el cuaderno, la participación del mentor y la continuidad del historial. El rediseño del mapa queda para el final de las seis capacidades prioritarias.

La [revisión 0.14.1](../07_VERIFICATION/TYPOGRAPHY_RESULTS.md) reúne la reorganización directa, la entrada manual de medidas y la composición de títulos en Typst. Ver el [recorrido de escritura](WRITING_PROFILES.md).

La [revisión 0.14.0](../07_VERIFICATION/STYLE_RESULTS.md) recupera la presentación anterior a 0.13.3 en Visual, añade formato por título y separa la paginación del cuaderno de la prueba de imprenta. Ver el [recorrido de escritura](WRITING_PROFILES.md).

La [revisión 0.13.3](../07_VERIFICATION/LAYOUT_RESULTS.md) acerca las proporciones de Visual a Typst y permite ajustar el espacio de trabajo con el teclado o el ratón.

El [cuaderno 0.13.2](../07_VERIFICATION/PAPER_RESULTS.md) incorpora navegación automática según el contenido y dos vistas de escritura con escala independiente de la publicación.

El [escritorio ajustado a las maquetas](../07_VERIFICATION/DESKTOP_RESULTS.md) se puede probar en 0.13.1. Incluye los tres [perfiles de escritura](WRITING_PROFILES.md), la conversación por texto y la consulta de revisiones. Los estados de voz siguen en las maquetas.

## Frontera y versión

IPC local, operación en `snake_case`, objeto JSON en `camelCase` con `contractVersion` entero 1 y `payload`. Para B00 usar un espacio sintético ya provisionado por el laboratorio. Tras abrirlo, el núcleo vincula el espacio autorizado a la sesión. Nunca confiar en una ruta o permiso enviado por la vista. Exigir `requestId` opaco nuevo para cada mutación o trabajo. Reutilizarlo solo para un reintento idéntico. Las consultas no cambian estado.

El núcleo emite identificadores opacos locales (UUID candidatos) y verifica tipo, espacio y pertenencia. Para altas dentro de una confirmación, el editor usa referencias transitorias únicas con prefijo `local-`. El núcleo devuelve el mapa `assignedIds` y lo conserva con el recibo. Las referencias a altas previas del mismo lote se resuelven en orden. Movimientos conservan identidad. Copiar genera otra. En divisiones y fusiones crear sucesores y conservar precedencia sin redirigir automáticamente evidencias. Si no se puede preservar esa relación, impedir la operación en el prototipo.

## Intercambios mínimos de B00

Las cargas de éxito viajan en `data` junto a `status: success`. Para los errores usar el catálogo del contrato, con código, mensaje, posibilidad de reintento y detalles seguros que indiquen etapa. Validar esquema, tipos, límites, autorización y referencias antes de actuar. Versión desconocida devuelve `INCOMPATIBLE_SCHEMA` sin alterar datos. Un campo obligatorio ausente o una operación desconocida produce `INVALID_INPUT`.

| Operación | Entrada en payload | Resultado en data |
|---|---|---|
| `open_workspace` | `workspaceId` autorizado y `requestId` | `workspaceId`, `schemaVersion`, lista `notebookIds` y `lastJobId` opcional para consultar la última tarea |
| `create_notebook` | `requestId`, `workspaceId`, `title` no vacío | `notebookId`, `headRevisionId` nulo |
| `get_notebook` | `notebookId` | Identidad, título, cabecera y `snapshot` nulo si aún no existe revisión |
| `commit_revision` | `requestId`, `notebookId`, `expectedRevisionId` obligatorio y nullable, `changes` ordenados no vacíos, `message` opcional | `revisionId`, `parentRevisionId`, `notebookId`, `assignedIds` |
| `list_revisions` | `notebookId` | `revisions` ordenadas desde cabecera por parentesco, con identidad, padre, origen y fecha |
| `get_revision` | `notebookId`, `revisionId` | Metadatos y `snapshot` inmutable, sin mover cabecera |
| `restore_revision` | `requestId`, `notebookId`, `expectedRevisionId`, `sourceRevisionId` del mismo cuaderno | Nueva revisión hija de la vigente con `restoredFromRevisionId` y copia de la fuente |
| `start_test_job` | `requestId`, `durationMs` entero de 1 a 30000 | `jobId` y `status` inicial |
| `get_job`, `cancel_job` | `jobId`, además `requestId` para cancelar | `jobId` y `status` actual |

Un cuaderno de laboratorio puede crearse directamente en el espacio. La entrega añade `collectionId` y verifica la colección antes de crear la ubicación. B00 no prueba creación de cursos.

```json
{
  "contractVersion": 1,
  "payload": {
    "requestId": "req-1",
    "notebookId": "nb-1",
    "expectedRevisionId": null,
    "changes": [
      {"operation":"createSection","sectionId":"local-a","title":"Definición","parentSectionId":null,"index":0},
      {"operation":"createSection","sectionId":"local-b","title":"Ejemplo","parentSectionId":null,"index":1},
      {"operation":"insertBlock","sectionId":"local-a","blockId":"local-p","index":0,"newContent":{"type":"paragraph","text":"Primera explicación"}}
    ]
  }
}
```

```json
{"status":"success","data":{"notebookId":"nb-1","revisionId":"r1","parentRevisionId":null,"assignedIds":{"local-a":"s1","local-b":"s2","local-p":"p1"}}}
```

Estas muestras muestran el cuerpo de llamada y el resultado de éxito. Devolver errores con `status` igual a `error` y objeto `error` como en el catálogo. El identificador `req-1` es ilustrativo y la respuesta supone una primera ejecución en N sin cabecera.

Para R2 enviar `moveSection` con `sectionId` s2, `parentSectionId` nulo e `index` 0 y base r1. Los índices empiezan en cero sobre los hermanos tras retirar el elemento movido. Rechazar posición fuera de rango, padre ajeno y ciclos. Para R3 usar `replaceBlock` con `targetBlockId` p1 y `newContent` de párrafo sobre r2. Un lote inválido se rechaza completo.

## Extensión de LAB-03

La interfaz crea subsecciones mediante `createSection` con padre, permite `renameSection` y reordena hermanos. La numeración se obtiene al recorrer el árbol. El orden entre bloques es local a cada sección. `moveBlock` conserva identidad y `removeBlock` afecta a la nueva copia. `splitBlock` recibe un desplazamiento interior en valores escalares Unicode y produce dos párrafos nuevos. `mergeBlocks` concatena dos párrafos consecutivos en orden, sin separador añadido. Los sucesores registran uno o dos antecedentes en `predecessorIds`. El recibo permite identificar los pasos intermedios de un mismo lote.

El formato documental v2 guarda párrafos, títulos de niveles 1 a 3, listas simples y ecuaciones con fuente LaTeX. Las ediciones generan v2. Las consultas y restauraciones conservan la versión de origen. En 0.2.0 el sobre IPC y la base SQL permanecieron en v1. Los validadores de 0.1.0 desconocen las extensiones. En la primera apertura se copia el espacio B00 cerrado a un destino independiente, previa comprobación de integridad y compatibilidad de la copia.

## Propuestas y conflictos en 0.3.0

El [ensayo de LAB-04 y LAB-05](../07_VERIFICATION/LAB04_05_RESULTS.md) conserva el sobre IPC v1 y los documentos v1 y v2. La base SQL v2 se crea en un espacio separado. El cliente y el núcleo se actualizan juntos porque los consumidores anteriores desconocen el origen de revisión `integration` y su `proposalId`.

El estudiante prepara una propuesta manual con reemplazos o retiradas sobre bloques distintos. También puede solicitar una prueba local, continuar editando y recibir después la respuesta calculada sobre los destinos de la base original. Ambas vías conservan procedencia. La simulación lleva un identificador de intervención y se distingue de un proveedor externo. Las propuestas no actualizan valoraciones educativas.

El dominio exige una decisión por cambio y rechaza dependencias ausentes, cíclicas o rechazadas. La vista muestra base, versión vigente y alternativa. Un bloque retirado o dividido queda fuera de la aplicación automática. Se puede rechazar su modificación y continuar con las demás. El rechazo total conserva la cabecera.

Con una base vigente, `preview_merge` calcula sin persistir. Si cambió la cabecera, `reconcile_proposal` exige la base original, la cabecera examinada y todas las decisiones. Registra esta combinación y devuelve una nueva vista previa. `apply_proposal` requiere entonces el identificador de conciliación y verifica de nuevo la coincidencia de cada dato. El núcleo recalcula el contenido y confirma revisión, cabecera, decisiones y recibo de forma atómica. Si vuelve a cambiar el cuaderno se conserva la edición manual y se exige otra conciliación.

La negrita usa delimitadores `**` y los párrafos admiten líneas con viñetas. El índice lateral y su vista ampliada recorren la jerarquía visible, incluidas las revisiones anteriores. La posición del elemento se deriva de sus hermanos. El plegado solo afecta a la vista.

## Copia y recuperación

Usar la [representación de información](../03_ARCHITECTURE/domain/INFORMATION_ARCHITECTURE.md) con secciones ordenadas, padre opcional, títulos y bloques identificados. Markdown UTF-8 admite encabezados con uno a tres signos `#`, párrafos separados por línea vacía, ítems con guion y ecuaciones entre líneas `$$`. Tratar otras construcciones como texto literal si se conserva la fuente, o advertir y detener la conversión. No ejecutar HTML ni instrucciones incrustadas.

En [LAB-03](../07_VERIFICATION/LAB03_RESULTS.md) un comentario `<!-- umf:section N -->` identifica la profundidad de cada sección y `<!-- umf:paragraph N -->` delimita un párrafo literal de N líneas. Un archivo ordinario se añade como sección nueva. Importar es una edición reversible con identidades nuevas. Antes de exportar se comprueban jerarquía, orden, tipos, texto y fuente mediante una segunda lectura. El adaptador Tauri `save_markdown` recibe el texto, genera un nombre nuevo en Descargas y devuelve la ruta. El archivo omite historial e identidades.

Guardar copias completas en SQLite siguiendo el [protocolo de confirmación](../03_ARCHITECTURE/infrastructure/PERSISTENCE_ARCHITECTURE.md). `schemaVersion` del documento evoluciona independientemente de IPC y del esquema de almacenamiento. El arreglo conceptual `parentRevisionIds` se proyecta a cero o un padre en esta fase. Bloquear una apertura incompatible antes de escribir. Probar una migración futura sobre copia recuperable en destino separado, comprobar integridad y conservar el original si se interrumpe.

B00 distingue edición en memoria y confirmación. Advertir antes de cerrar con cambios locales. Como extensión P1 de la entrega (NFR-063), `save_draft` conserva una copia aparte por cuaderno y sesión con base y generación esperada. Una respuesta tardía no sustituye una generación posterior. `get_draft` permite recuperarla tras reinicio. Una base divergente exige reconciliación explícita. Retirar solo el borrador confirmado y de idéntica generación en la misma transacción. Una restauración conserva el estado previo como padre y las referencias históricas siguen apuntando a sus versiones.

## Fallos y consumidores

El trabajo simulado pasa de `queued` a `running` y termina en `completed`, `cancelled` o `failed`. Si se solicita cancelación antes de terminar, marcar `cancelRequested` y descartar resultados tardíos. Si terminó antes, devolver el estado terminal. Tras reinicio marcar la tarea simulada interrumpida como fallida sin reemitirla. Repetir un inicio confirmado devuelve el mismo identificador. No extender esta garantía al cobro de un proveedor.

La definición principal y las 54 muestras de `implementation/contracts/` se comprobaron en ambos consumidores. La extensión opcional `lastJobId` exige actualizar los validadores anteriores que rechazaban propiedades desconocidas. Se verificaron presencia, ausencia y rechazo del identificador transitorio. [B00](../07_VERIFICATION/B00_RESULTS.md) comprobó pertenencia de identidad y reutilización incompatible de solicitudes contra el núcleo y el almacenamiento. Coordinar cambios incompatibles con interfaz, núcleo, almacenamiento y pruebas. Los diagnósticos y las consecuencias requieren sus propios ejemplos positivos y negativos antes de integrar esos módulos.

La comparación de solo lectura solicita dos copias con `get_revision`. Compara las identidades de secciones y bloques dentro del mismo cuaderno, en el sentido elegido. El orden relativo se calcula entre hermanos comunes para evitar marcar desplazamientos causados únicamente por altas o bajas. La vista distingue texto editado, nivel de título, tipo y cambio de posición. Mantiene el borrador aparte y deja intacta la cabecera. La restauración sigue siendo una operación explícita independiente.

## Asistencia y mapa en 0.4.0

El [ensayo de LAB-06 y LAB-07](../07_VERIFICATION/LAB06_07_RESULTS.md) conserva el sobre v1 y documentos v1 y v2. La copia SQL v3 introduce orígenes de propuesta `fixture` y `ai`, desconocidos para el cliente anterior. El núcleo y la interfaz comparten 30 operaciones y 66 muestras.

El estudiante delimita un fragmento de un párrafo guardado, elige explicación o cambio y revisa la instrucción. Para una consulta externa confirma proveedor y posible coste por envío. El núcleo verifica revisión, bloque, posición y texto antes de iniciar el trabajo. El adaptador recibe la operación, el fragmento y la instrucción. Solo devuelve texto y justificación. El núcleo construye la propuesta sobre la revisión de partida y aplica la conciliación de LAB-05 si cambia la cabecera. Cancelar descarta una respuesta posterior. La recuperación marca interrupciones sin reintento automático.

El mapa conserva por separado colecciones, elementos referidos a secciones, ubicaciones y relaciones manuales. La referencia incluye la revisión de alta para abrir el antecedente incluso si una restauración deja la sección fuera de la cabecera. La vista general dibuja las ubicaciones. La ficha de cada elemento permite consultar ambos sentidos de las relaciones, su tipo y su motivo. La búsqueda textual lee las revisiones vigentes. Esta proyección pequeña carga el espacio en memoria.

## Perfil de 0.5.0

El sobre v1 conserva las altas previas sin ubicación y amplía `create_notebook` con `location` opcional. El formulario actual exige una elección. `locate_notebook` y `unlink_notebook` modifican la organización. `get_graph` incluye `locations`. La autoridad de revisión permanece en Documents. El documento v3 conserva los tipos anteriores y añade notas, imágenes y notación matemática Typst. Se consolidan 74 muestras compartidas. El contrato de las operaciones binarias de figuras y publicación se documenta por separado en `implementation/contracts/README.md`. Actualizar los dos consumidores coordinadamente y abrir una copia SQL v4. Véase el [ensayo](../07_VERIFICATION/STUDIO_RESULTS.md).


## Perfil de 0.6.0

El [ensayo de consecuencias y comprobación](../07_VERIFICATION/LAB08_09_RESULTS.md) articula los capítulos 21, 25 y 81 de la [memoria](../000_UMindFlow_v0.4.md). El equipo puede reconstruir qué cambió en el cuaderno y qué actuación se observó en cada momento. Las operaciones comparten el sobre IPC v1, con 47 operaciones, 89 muestras, documentos de lectura v1 a v3 y escritura v3. La copia usa SQL v5. Los consumidores estrictos se actualizan juntos según `implementation/contracts/README.md`.

### Seguir una modificación

1. Abrir **Consecuencias** desde el cuaderno o desde el inspector del mapa. La elección de revisiones contiguas restringe la lista a las secciones que cambiaron y tienen un elemento visible. Si faltan vínculos, el panel permite volver al mapa.
2. Comparar ambas secciones en paralelo. Una lista ordenada explica cada dependencia y su motivo. Las citas informativas se leen aparte. Ampliar los límites si hay truncamiento.
3. **Revisar después** agrega una decisión que reaparece en el panel del cuaderno de origen. **Descartar** conserva la dependencia. **Marcar como revisado** conserva el estado anterior. Una consulta posterior utiliza el mapa actual. El historial muestra la ruta original aunque haya cambiado.

### Poner a prueba una explicación

1. Desde lectura, elegir **Ponerme a prueba** en una sección. Desde el panel del cuaderno se puede elegir otra sección guardada. Mostrar el enunciado y el criterio sin solución. Se ofrece una explicación abierta, con pregunta propia opcional, y cuatro ejercicios fijos.
2. Poder guardar un avance, pedir una pista, solicitar deliberadamente la solución cuando exista o terminar sin envío. Mostrar la ayuda solo al confirmar la escritura. Recuperar el intento sin reemplazar lo anterior. Un borrador sin guardar activa una advertencia al salir.
3. Consultar el envío, su secuencia y la sección original. Ofrecer una valoración voluntaria. Permitir comparar la primera respuesta previa a la pista con la final y cambiar de criterio sobre el mismo envío. Indicar explícitamente qué se examinó, qué quedó sin examinar y qué ayuda se entregó.
4. Registrar una objeción vinculada a una valoración o una autoevaluación razonada en la actividad libre. Ninguna edición del cuaderno cambia el perfil. El diagnóstico posterior deberá mantener estas distinciones.

## Perfil de 0.7.0

### Del intento a una segunda explicación

Desde el resultado, pulsar **Explorar la discrepancia**. La consigna, el paso exacto y la revisión permanecen visibles. La persona puede consultar posibles explicaciones sin tener que aceptar una, reconstruir su procedimiento en dos elecciones y abrir el fundamento. **No lo sé** es una respuesta admisible. En una autoevaluación o con material insuficiente, mostrar qué falta para proponer un contraste.

**Guardar y contrastar** registra las elecciones, la ayuda declarada, la apertura del fundamento, la reflexión y el resultado provisional de la regla. La revisión siguiente se añade al historial. Volver muestra otra vez el intento y conserva la respuesta anterior a la pista. Distinguir explícitamente una diferencia de convención de una posible inversión de la sustitución. La valoración original sigue siendo consultable.

### Conservar la edición y recuperar una copia

El indicador del editor pasa de guardando a protegido cuando SQLite confirma la escritura del borrador. Una revisión y un borrador tienen vidas independientes. Cada escritura compara la revisión base y la generación de borrador con las que abrió la ventana. Si otra ventana ha escrito primero, se conserva su trabajo y se informa del conflicto. La confirmación retira el borrador en la misma transacción. Al reabrir el cuaderno se recupera el último borrador persistido sobre la cabecera correspondiente, con indicación de que sigue sin confirmar.

**Copias y recuperación** se ofrece aunque el espacio principal falle al abrir. El resumen de la copia separa revisiones, figuras, vínculos, intentos, contrastes y borradores. Una restauración crea un espacio distinto, identificable en otra ventana. La comprobación de formato e integridad precede a su publicación. El aviso de privacidad identifica la ausencia de cifrado y el alcance del archivo.

### Navegación y escritura

El catálogo inicia con títulos y cabeceras. La entrada al mapa añade los títulos y el texto de búsqueda de secciones vigentes. Una página trae como máximo 50 relaciones. Se mantienen la pertenencia múltiple y los filtros al paginar. La lectura de párrafos, la asistencia, la edición visual y la composición reconocen fórmulas centradas de varias líneas. La edición conserva los delimitadores originales. Ver [casos y limitaciones](../07_VERIFICATION/LAB10_12_RESULTS.md).

## Cuaderno científico

[Perfiles de escritura, composición y conservación de la fuente](WRITING_PROFILES.md) recoge la dirección posterior a LAB-12, el flujo de creación de volúmenes, el texto libre y la distinción entre archivos, índice y publicación. La versión 0.10.0 incorpora divisiones por cuaderno, columnas por párrafo, plantillas opcionales y vista de páginas junto al texto. En 0.10.1 cada cuaderno despliega sus propias divisiones en la biblioteca. En 0.11.0 la biblioteca incluye carpetas opcionales que el estudiante organiza independientemente del mapa. En 0.12.0 el menú y el arrastre operan sobre carpetas o cuadernos. La papelera permite restaurar ramas completas. El índice del documento y el árbol de archivos conservan sus funciones.
