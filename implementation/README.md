# U-MindFlow

Cuaderno experimental de escritorio 0.15.1 para escribir desde una página en blanco, organizar cuadernos y editar proyectos de varios archivos, escribir fórmulas, comparar revisiones y recuperar el trabajo confirmado. Las pruebas utilizan datos sintéticos. Permite integrar cambios por bloque y revisar propuestas recibidas después de una edición. Puedes seguir dependencias de una sección y recuperar tus intentos de aprendizaje con las pistas y las valoraciones correspondientes.

## Novedades de 0.15.1

En **Visual**, sitúa el cursor en el texto o en un título para activar **Insertar** y **Formato**. Las cuatro alineaciones, el tamaño, la sangría y el interlineado se mantienen a la vista. La familia de letra queda en **Formato → Estilo de texto**. **Insertar** abre la lista de recursos del cuaderno con figura, tabla, código, ecuación, enlace y audio o vídeo.

La barra vertical de Visual empieza recogida. Pulsa **›** a la izquierda de la hoja para desplegar las herramientas. **‹** recoge toda la barra y conserva el panel elegido mientras continúes en esa vista. **×** cierra solo el panel. En ventanas estrechas verás los iconos con el nombre al pasar el puntero. La biblioteca y su árbol tienen su propio espacio.

- **Estructuras** ofrece secciones, subsecciones, encabezados sin número, párrafos, listas y notas científicas. Arrastra una pieza a la línea violeta o pulsa para añadir. Una sección nueva se puede renombrar directamente en la hoja. La cabecera y el pie se repiten en las páginas de la división y se editan al soltar.
- **Plantillas** separa **Mis plantillas** de **U-MindFlow**. Arrastra un índice de ejemplo editable o un esquema de informe. El índice automático y la carátula se configuran para los preliminares de la división. **Guardar esquema actual** conserva en este equipo los títulos y la disposición de los bloques de texto. Cada aplicación crea una copia independiente con espacio para escribir. La biblioteca personal de plantillas queda en el perfil local, fuera de las revisiones y de la copia de seguridad del cuaderno.
- **Página** permite elegir de una a seis columnas en Typst y LaTeX. **Todas las páginas** fija el valor de la división. **Párrafos de esta página** toma los que empiezan en la hoja del cursor o la más visible en la vista paginada. Si después cambia la paginación, el ajuste acompaña a esos párrafos. Para alternar anchos en la misma hoja, elige **Formato → Columnas de la selección**. Una columna explícita ocupa el ancho disponible incluso cuando el valor general es dos. **Heredar de la página** restablece el valor de la división. Intro empieza un párrafo con ese valor general.

Para mover una sección completa o un bloque, arrastra el asa de seis puntos. Para mover solo uno de los párrafos escritos con Intro dentro del mismo bloque, mantén pulsado el párrafo y arrástralo hasta la línea violeta. El texto se selecciona con el gesto breve habitual. Las secciones se mueven entre hermanas y llevan consigo sus subsecciones. Pulsa Esc para cancelar el arrastre o Ctrl+Z para deshacer el último gesto.

La opción **Original** recupera la familia de la plantilla. Las cinco alternativas se aplican si la fuente está instalada. En PDF de Typst la aplicación busca las fuentes de sistema Noto, Lato y DejaVu. LaTeX exporta la familia equivalente con serifa, sin serifa o monoespaciada. El texto de Markdown conserva su tipografía de lectura.

## Edición del cuaderno

- Para escribir antes de **Introducción**, coloca el cursor al comienzo del título y pulsa **Intro**. También puedes elegir **Estructuras → Párrafo antes de esta sección**. Si insertas un encabezado en ese párrafo vacío, ocupará su sitio.
- Las flechas del margen mueven una sección entre sus hermanas o un bloque dentro de la división. Por ejemplo, si «Magnetostática» es el primer encabezado dentro de «Introducción», pulsa **↑** junto a «Magnetostática» para situarlo antes de esa sección. Si ya hay contenido en el destino, el bloque se coloca al final. Usa **↓** para devolverlo.
- El tacho de un bloque lo retira. El de una sección permite revisar cuántos bloques y subsecciones contiene y confirmar la eliminación de toda la rama. **Ctrl+Z** deshace el cambio. Si ya guardaste, puedes restaurar una revisión anterior desde el historial.
- Escribe un tamaño entero entre 8 y 72 pt o un zoom entre 20 y 400 %. Pulsa **Intro** para aplicar o **Esc** para cancelar. En las hojas de los cuadernos nuevos el encabezado sin número que se inserta desde Estructuras mide 38 pt y la primera sección mide 35 pt. Un valor elegido en una revisión anterior, por ejemplo 17 pt, se respeta.
- Los títulos en sintaxis Typst generada vuelven a ser editables aunque una revisión anterior los haya guardado como fuente. Si un fragmento usa otras instrucciones, queda una referencia breve. El original se edita en **Fuente**. La **×** del panel derecho cierra la vista en paralelo.

- En **Visual**, haz clic en el título de una sección o en un encabezado sin número. Ajusta el tamaño en **pt**, la negrita, la cursiva, el subrayado, la alineación o el color desde la barra superior. El estilo afecta al título completo. Para volver a los valores predeterminados abre **Formato** y pulsa **Tₓ**. En Typst, **Tamaños de títulos** permite cambiar los valores comunes de los tres primeros niveles.
- En un párrafo de Typst o LaTeX, selecciona una frase para darle formato o sitúa el cursor donde vas a escribir. Hay tamaños de 8 a 72 puntos. **Normal** quita el tamaño explícito. La paleta ofrece 32 colores, **Personalizar…** y **Automático** para recuperar el color original. Los estilos de título del cuaderno se conservan en el historial aunque el archivo Markdown omita el formato tipográfico.
- En Typst o LaTeX, abre **Página** y pulsa **Aa** junto al título impreso, al encabezado de página o al pie de página. Puedes ajustar y restablecer cada uno por separado en la división activa.
- En Typst, el botón **Vista paginada en paralelo**, junto al de exportación, abre **Vista paginada** a la derecha. Muestra el contenido y los estilos de Visual en hojas de lectura. Para comparar tamaños elige el mismo porcentaje en ambos paneles. **Ajustar** calcula la escala de cada uno por separado. Si la hoja desborda, usa la barra horizontal inferior.
- Para revisar lo que vas a descargar, cambia **Vista paginada** a **PDF de Typst** en ese panel. El PDF se compone con el proyecto y puede diferir en tipografía, portada, índices y saltos de página.
- El menú de la barra superior reúne las acciones del bloque activo. Haz clic fuera o pulsa **Esc** para cerrarlo. El tacho del margen elimina el bloque. **Ctrl+Z** permite deshacerlo.
- Arrastra el borde de la biblioteca, del panel de Mentor o Historial y de la vista previa. Puedes enfocar el separador con Tab y usar ← o →, con Mayús para un ajuste fino. Doble clic o Intro recuperan el reparto inicial. La aplicación recuerda el ancho de los laterales y la proporción del visor en el equipo.

## Navegar por el documento

- **En este cuaderno** aparece al escribir el primer título de sección o encabezado local. Se actualiza al editar y sigue la división del cuaderno activo. El árbol permite navegar y plegar ramas. Desaparece al quitar el último título. Los índices impresos son opcionales.
- Abajo a la derecha elige **Continua** para una hoja que crece al escribir o **Paginada** para trabajar entre hojas delimitadas. Ajusta el zoom con **−**, **+**, el porcentaje o Ctrl y la rueda sobre el papel. **Ajustar** adapta el ancho. En Paginada también puedes elegir **Página entera**. La aplicación recuerda estas preferencias por cuaderno y división en el equipo.
- La distribución en hojas es una guía de edición. Los saltos se calculan entre párrafos y bloques. Un elemento que por sí solo exceda el área de escritura puede alargar una hoja.

## Controles del escritorio

- La biblioteca, la estructura y los archivos se recorren desde la izquierda. **+** junto al buscador crea un cuaderno. La acción **+** en un cuaderno añade una división. En la barra superior aparecen el nombre del cuaderno y su división. El título impreso se decide por separado.
- **Visual** y **Fuente** comparten la misma barra. El perfil de escritura se elige abajo a la derecha en Visual o junto a Fuente al editar código. Usa **Estructuras** para construir el cuaderno y **Formato** para las opciones del bloque. En **⋯** están la lectura, la importación y la exportación de Markdown.
- **Ctrl+K** busca por nombre de carpeta, cuaderno o división, incluso en concentración. La búsqueda de la biblioteca ignora tildes. El icono de panel pliega la biblioteca.
- La luna y el sol cambian de tema sin editar el cuaderno. Se toma como referencia el sistema hasta que elijas otro tema. El visor de Typst conserva el papel blanco.
- **Historial** abre las revisiones. El menú **⋯ → Propuestas y actividades** reúne las propuestas, la práctica y las consecuencias. El reloj dentro de **Mentor** abre las consultas. En ventanas estrechas, abrir un panel puede plegar la biblioteca.
- Pulsa **Ctrl+S** en el editor para guardar una revisión de todas las divisiones. El disquete aparece cuando puedes guardar. La barra inferior indica la protección del borrador y el resultado de las operaciones. Al restaurar, revisa la revisión de origen y confirma la creación de una nueva.

## Actualizar desde una versión anterior

Si vienes de una versión anterior, guarda una revisión y cierra el escritorio. 0.15.1 abre la misma biblioteca `shelves-v3`. Los diseños generales de tres a seis columnas requieren esta versión para volver a abrir las revisiones v8 y sus borradores. Evita reabrir borradores nuevos con 0.14.0 porque desconoce las operaciones de traslado entre secciones y eliminación de ramas.

Si vienes de 0.13.3 o anterior, sigue estos pasos.

1. Guarda las revisiones pendientes, crea una [copia del espacio](#proteger-y-recuperar-el-espacio) y cierra la aplicación anterior. Deja espacio en disco para una segunda base de datos.
2. Al abrir 0.15.1 por primera vez, si falta `shelves-v3/lab.sqlite`, la aplicación copia el espacio `shelves-v2` de 0.12.0 a 0.13.3. Si falta, busca `shelves` de 0.11.0 y después los [espacios anteriores en orden](docs/DEVELOPMENT.md#datos-y-límites). Si no encuentra ninguno, crea un espacio vacío.
3. Comprueba tus cuadernos y el historial antes de seguir escribiendo. La copia se hace una sola vez. La versión anterior conserva su base y los cambios posteriores de cada versión quedan separados. Si falta contenido, conserva ambas bases y consulta tus copias antes de modificar archivos.

Los **Espacios recuperados** se abren directamente en su ubicación propia. Para proteger los estilos y borradores, usa 0.15.1 al volver a abrir una recuperación que hayas editado con esta versión.

## Probar el cuaderno

En Ubuntu 24.04 x86_64, preparar las [dependencias de escritorio](docs/DEVELOPMENT.md) y ejecutar desde esta raíz.

```bash
cd apps/desktop
npm ci
npm run tauri dev
```

1. Escribe un nombre y pulsa **Crear cuaderno**. Puedes mantener **Sin carpeta** y organizarlo después. En **Clasificación en el mapa** puedes asociarlo a una disciplina, curso, proyecto o investigación.
2. Escribe un párrafo con una expresión como `\(v=d/t\)`. Pulsa **Insertar → Ecuación** y escribe `v = frac(d, t)` en Typst o `v=\frac{d}{t}` en LaTeX. También puedes elegir tres niveles de títulos o una lista con un elemento por línea.
3. Comprueba **Leer** y pulsa **Guardar revisión**. Para dividir un párrafo coloca el cursor entre dos caracteres y pulsa **Párrafo → Dividir**. **Unir al siguiente** concatena dos párrafos adyacentes sin añadir espacios. Guarda una segunda revisión.
4. En **Historial**, pulsa **Comparar revisiones**. Elige dos estados o invierte el sentido. Puedes volver a una edición en curso sin guardarla. **Recuperar como nueva** conserva la versión anterior en el historial.
5. **⋯ → Exportar .md** o **Ctrl+Mayús+M** guarda el contenido visible en Descargas. La importación de Markdown añade secciones con identidades nuevas y se puede deshacer antes de guardar. Consulta el [subconjunto admitido](docs/DEVELOPMENT.md).

Después de dejar de escribir, espera la indicación **Borrador protegido en este equipo**. El editor lo recupera al volver al cuaderno. Puedes conservarlo al cerrar o descartarlo. **Guardar revisión** confirma el contenido y retira el borrador en la misma operación. Antes de que aparezca la indicación aún pueden perderse las últimas pulsaciones. Los formularios sin añadir y el historial de deshacer viven en memoria. Las tareas de diez segundos son simuladas. El servidor web de Vite por sí solo carece del puente nativo.

## Carpetas de la biblioteca

1. Pulsa **Nueva carpeta** y escribe «Física». Con el icono de carpeta y signo más de esa fila, crea «Electromagnetismo» dentro de ella.
2. Usa el icono de libro con signo más de «Electromagnetismo» para crear «Electrostática» y «Magnetostática». También puedes elegir la carpeta en el formulario de **Nuevo cuaderno**.
3. Arrastra el nombre de un cuaderno o una carpeta sobre la carpeta de destino. Si está cerrada, mantén el puntero sobre su nombre para desplegarla. Para sacar algo al primer nivel, suéltalo sobre **Sin carpeta** en la cabecera. **Esc** cancela el arrastre.
4. Abre el menú **•••** o haz clic derecho sobre el nombre y elige **Mover a…**, **Renombrar** o **Eliminar…**. También puedes enfocar el nombre con el teclado y pulsar **F2** o **Supr**. Al mover una carpeta se traslada toda la rama.
5. Revisa el nombre y las cantidades antes de confirmar **Mover a la papelera**. Para recuperar el elemento, abre **Papelera**, pulsa **Restaurar…** y revisa el destino. Si la ubicación original sigue en la papelera, puedes elegir otra. Si el nombre de una carpeta está ocupado, cámbialo al restaurarla. Cada eliminación se recupera por separado.

La papelera conserva las divisiones, borradores, revisiones y recursos. Los vínculos vuelven a aparecer en el mapa al restaurar el cuaderno. Las copias del espacio incluyen la papelera. Esta versión carece de borrado definitivo y los elementos retirados siguen ocupando espacio.

Al actualizar desde versiones anteriores a 0.11.0, se conserva como carpeta cada agrupación anterior de varios libros con una única clasificación activa y un nombre de grupo inequívoco. Los cuadernos con varias clasificaciones aparecen en el primer nivel. Todas las asociaciones académicas se mantienen en **Mapa de conocimientos**. Si ya ves la carpeta «Electromagnetismo», basta con moverla a «Física» mediante **••• → Mover a…**. Cada libro conserva su historial.

## Divisiones de un cuaderno

En **Cuadernos**, pulsa **+** junto al libro, incluso si está sin carpeta. Elige un nombre y un color. Se despliega una rama bajo ese cuaderno. Puedes añadir más divisiones con el mismo **+**. En un cuaderno vacío la primera ocupa la hoja inicial. Si ya hay apuntes, quedan en **General**. Pulsa el lápiz de la división activa para cambiar su nombre o color.

Usa la flecha del cuaderno para ver u ocultar sus divisiones mientras sigues escribiendo. Puedes desplegar varios cuadernos a la vez. Pulsa directamente en una división para abrirla. Cada una tiene su texto, índice, archivos y publicación. **Guardar revisión**, deshacer, recuperar y restaurar afectan al cuaderno completo.

## Un curso con varios volúmenes

Crea una carpeta «Redes de Computadoras». Dentro, crea los cuadernos «Volumen 1» y «Volumen 2». Cada uno tiene su historial. Para asociarlos además al mismo curso usa **Mapa de conocimientos**. La organización de la biblioteca, las clasificaciones académicas y las carpetas de los archivos Typst se gestionan por separado.

## Formato y estructura

Selecciona texto y pulsa **N** o **Ctrl+B**. En **Visual** se aplica la negrita directamente. **Ctrl+I** añade cursiva. **Fuente** muestra los archivos en el perfil elegido. **⋯ → Texto por bloques** permite inspeccionar la representación de edición de cada párrafo. **Concentración** oculta los paneles. **Ctrl+S** guarda la revisión desde el editor. Selecciona varias líneas y pulsa **Viñetas** o **Ctrl+Mayús+8**. Enter continúa la lista y otro Enter sobre una viñeta vacía la termina. En un párrafo también se reconocen líneas que empiezan por `• `, `- ` o `* `.

Puedes escribir directamente. **Estructuras → Encabezado** separa ideas. Para crear una entrada de índice elige **Estructuras → Sección** y, si hace falta, **Estructuras → Subsección**. En **En este cuaderno**, a la izquierda, pulsa una flecha para plegar una rama o un título para ir a esa sección. **Ver estructura completa** muestra la estructura con los títulos completos.

## Dos formas de escribir

**Visual** empieza en vista continua. Selecciona texto y utiliza la barra común. **Insertar** actúa después del bloque activo. En **Formato** puedes cambiar el tipo del bloque activo y consultar sus acciones. En Typst y LaTeX selecciona los párrafos que quieras alinear a la izquierda, centrar, alinear a la derecha o justificar. Usa la barra para ajustar el interlineado y la sangría. En **Formato** elige las columnas. **Listas** permite elegir punto, círculo, cuadrado, guion, marca o numeración. **Página** ajusta el título impreso, las columnas, el encabezado y el pie para la composición. El nombre de biblioteca nunca se imprime por defecto. Los cambios de formato y de página son parte de la revisión. Alternar Visual y Código fuente por sí solo conserva la revisión.

Para componer un artículo deja **Columnas del documento** en una. Sitúa el cursor en un párrafo o selecciona varios dentro del mismo bloque. El control **Formato → Columnas de la selección** permite elegir hasta seis. Un párrafo nuevo con Intro recupera la distribución general. Las tablas independientes pueden ocupar toda la línea. Con muy poco texto pueden quedar columnas sin ocupar.

### Plantillas rápidas

En Visual, abre **Plantillas → Consultar los esquemas** para revisar y añadir de una vez las secciones de un informe, práctica, artículo, guía o revisión bibliográfica. La operación se puede deshacer. En Typst y LaTeX también puedes aplicar una **Carátula** con los datos que elijas, un **Resumen** y los **Índices**. Para incluir el emblema sube primero una imagen al proyecto. Las listas de figuras y tablas se calculan al compilar y se omiten si están vacías.

Para comprobar la carátula o los índices, pulsa **Vista paginada en paralelo** y elige **PDF de Typst** en el selector de la derecha. Usa las flechas para cambiar de hoja y el botón de descarga para guardar la composición visible. **Ocultar páginas** devuelve todo el ancho al editor.

**Formato** admite tres perfiles. Si hay divisiones se aplica solo a la que tienes abierta. Puedes cancelar el cambio o deshacerlo antes de guardar. En Typst y LaTeX, despliega **Preámbulo y configuración** en el principal para consultar el archivo completo que se exporta.

| Perfil | Trabajo en Código fuente |
|---|---|
| Typst, recomendado | Edita el archivo activo en el centro. Comprueba la página de la derecha tras una pausa. Usa **PDF ↓** para guardar la composición que estás viendo. Si falla la compilación se conserva la última página identificada y se bloquea esa descarga. |
| Markdown | Escribe apuntes y consulta la lectura continua con tablas, enlaces, matemáticas y código. Los estilos tipográficos y de página no se trasladan al proyecto Markdown. |
| LaTeX | Edita la fuente y comprueba títulos, fórmulas, párrafos y tablas en la vista estructural. La vista es parcial. Los paquetes, la paginación y los índices definitivos se resuelven al compilar `main.tex` fuera de la aplicación. **Exportar proyecto** permite componer el resultado con una distribución TeX externa. La aplicación no ejecuta un motor TeX. |

En **Fuente** empiezas con un archivo principal editable. En **Archivos** abre **+** para crear una carpeta, crear un archivo o importar un texto UTF-8 o una imagen. Selecciona **Proyecto** para volver a la raíz. En el menú de cada entrada puedes cambiar su ruta o eliminarla con confirmación. La revisión conserva también las carpetas vacías.

Por ejemplo, crea la carpeta `sec` y dentro de ella `intro.typ`. Escribe `= Protocolos` y pulsa **Incluir en main**. La acción añade `#include "sec/intro.typ"` al final de `main.typ`. También puedes escribir la instrucción donde quieras. Añadir un archivo por sí solo deja la página igual. En Typst, el panel derecho compila el principal. Para distribuir la fuente pulsa **Exportar proyecto**. Se guarda una copia en Descargas, con los archivos auxiliares y medios, incluso los que no se imprimen. Los cambios externos a esa carpeta no se sincronizan con el cuaderno. Para recuperar revisiones y consultas utiliza **Copias y recuperación**.

Visual recupera los párrafos de Typst reconocidos, incluso algunos guardados como fuente por 0.9.0. Si la conversión no es exacta se mantiene el original y se ofrece **Abrir fuente**. Los ejemplos de programación siguen mostrando su código. Edita pies y archivos incrustados desde Visual. Al cambiar de perfil, un preámbulo personalizado queda en la revisión anterior y la fuente específica se presenta literalmente.

## Escribir y publicar

Un **Encabezado sin número** aparece en el árbol de navegación y mantiene la numeración de las secciones. **Nota científica** permite identificar una definición, ejemplo, pregunta, hipótesis, observación o referencia. La función de la nota se conserva en el historial.

- **Ecuación** centra una expresión. Elige LaTeX o Typst y pulsa una plantilla para empezar. El selector interpreta la misma fuente en el lenguaje elegido. Los documentos completos de esos lenguajes no se importan.
- **Imagen** guarda una copia local PNG de hasta 2000 píxeles en el lado mayor, a partir de un PNG, JPEG o WebP. Conserva el original si necesitas resolución completa. Edita el pie debajo de la figura.
- **Tabla**, **Enlace** y **Código** admiten edición local. El código se puede copiar y no se ejecuta.
- **Audio o video** conserva un archivo de hasta 32 MiB. Los campos Inicio y Fin delimitan la reproducción en segundos. El proyecto exportado incluye el medio entero. El PDF conserva su referencia textual. La reproducción depende de los códecs instalados.
- **Libro y PDF** abre la composición del proyecto al usar las plantillas de Typst, estilos de títulos, columnas por párrafo, fuente propia o la vista de páginas. Desde allí también puedes elegir la edición alternativa de libro. Esa edición usa sus propios ajustes y puede representar la fuente libre como texto.
- El modo libro requiere Typst y Poppler instalados en el equipo. Consulta [dependencias y límites](docs/DEVELOPMENT.md). Markdown incorpora las figuras PNG en línea y puede crecer rápidamente. Los programas que eliminan comentarios o ignoran imágenes embebidas pueden perder estructura o figuras.

## Revisar propuestas

1. Guarda una revisión con tres bloques. Abre **Propuestas y actividades → Nueva propuesta**, selecciona los tres y escribe alternativas para dos. Marca **Proponer retirada** en el tercero y guarda la propuesta.
2. Acepta el primero, edita el segundo y rechaza la retirada. **Ver resultado** muestra el cuaderno completo. Pulsa **Confirmar integración** y abre la nueva revisión para consultar **Ver procedencia**.
3. Para ensayar un conflicto, elige **Nueva propuesta → Simular respuesta tardía**. Marca un bloque y pulsa **Solicitar prueba local**. Edita el mismo bloque y guarda una nueva revisión antes de abrir **Recibir respuesta**.
4. Compara la base, el texto vigente y el cambio propuesto. Puedes editar el resultado a mano. Pulsa **Conciliar y ver resultado** y después confirma. Rechazar toda la propuesta conserva la revisión vigente.

La simulación produce sugerencias locales reproducibles y se entrega al pedirla. En esta simulación ningún apunte sale del equipo. Las solicitudes, propuestas y decisiones confirmadas sobreviven al reinicio. Los ajustes sin confirmar pueden perderse al cerrar. La aceptación de texto no produce una valoración del aprendizaje.

## Consultar un fragmento

Selecciona texto de un párrafo en Visual y pulsa **Mentor** arriba a la derecha. El fragmento queda señalado en el documento mientras consultas. Si el texto cambia, vuelve a elegirlo. También puedes usar **Párrafo → Asistencia** en la barra superior. Si el texto está pendiente puedes **Guardar revisión y preparar consulta**. Guardar no envía datos. Sin selección se usa todo el párrafo, con un máximo de 4000 caracteres. Puedes pedir una explicación o un cambio. Revisa el fragmento y la instrucción. **Prueba determinista** genera una respuesta fija sin red ni modelo. Las otras tres pruebas simulan fallos.

Para una consulta real configura una clave personal según la [guía de desarrollo](docs/DEVELOPMENT.md). Selecciona GPT, Claude o Gemini y autoriza el envío y su posible coste. Solo el proveedor elegido recibe contenido. Si la consulta falla puedes seguir editando. Cancelar descarta el resultado, pero el envío podría haberse realizado. También puedes elegir otro párrafo, revisar el razonamiento, pedir una pista o preparar un cambio a partir de la respuesta. La instrucción de continuación usa un extracto editable. Revisa el contexto y vuelve a autorizar cada envío. El historial está en el mismo panel. Las propuestas requieren revisión y confirmación independiente.

**Auto** adapta la instrucción según tu pregunta. También puedes elegir **Asistida** para pedir un recorrido, **Colaborativa** para comparar alternativas, **Supervisada** para recibir observaciones sobre tu intento o **Independiente** para limitar la respuesta a tu pregunta. La profundidad de la ayuda se elige por separado. Prueba «Solo una pista», «Paso a paso» o **Déjame probar**. Esta última acción pausa el chat y permite retomarlo.

Al ocultar y reabrir el panel en la misma división se conserva el hilo de trabajo en memoria. Al reiniciar, el reloj del mentor recupera las consultas individuales del cuaderno. Una cita de la respuesta previa es opcional y se puede editar o quitar antes de enviar. El historial completo permanece en el equipo. El mentor de esta versión funciona por texto. Las modalidades orientan la respuesta del proveedor y no implican una valoración del estudiante.

## Organizar el mapa

Usa **Clasificar en el mapa** o **Mapa de conocimientos**. En **Organizar cuadernos** puedes vincularlo a varias colecciones sin duplicarlo, desvincular una ubicación o abrir sus secciones. Una colección puede permanecer sin conceptos. Para añadir un concepto selecciona la colección, elige **Vincular sección** y selecciona una sección guardada. En otra colección pulsa **Compartir existente** para reutilizar ese elemento. Las líneas representan las ubicaciones de cada elemento. Las relaciones entre elementos se muestran debajo, con su dirección y motivo.

Selecciona el elemento para abrir la sección actual, ver su revisión de origen o establecer una relación con otro. El buscador consulta títulos, nombres y texto guardado. Retirar una colección la oculta y conserva sus referencias. Puedes recuperarla en **Retirados**.

## Qué cambia en otra sección

1. Vincula dos secciones al mapa. Por ejemplo, abre «Trabajo eléctrico» y elige **depende de** con destino «Potencial». Explica el motivo y pulsa **Relacionar**.
2. Edita «Potencial», guarda otra revisión y abre **Consecuencias**. Elige el par de revisiones. Compara el antes y el después y examina la ruta hasta «Trabajo eléctrico».
3. Puedes abrir la sección relacionada, **Revisar después** o **Descartar** el caso. El panel del cuaderno de origen conserva las decisiones. La sección dependiente permanece intacta. Si el mapa cambia, consulta el historial para ver la explicación anterior.

Las referencias vigentes aparecen aparte. Puedes fijar una referencia al origen del destino o excluir un elemento del análisis desde el mapa. Las analogías y las referencias fijas no propagan cambios.

## Ponerme a prueba

Desde el panel derecho del cuaderno guardado o una sección en lectura, elige **Ponerme a prueba**. Puedes formular tu pregunta o elegir un ejercicio de potencial, retardo de señales en Hz, frecuencia angular o conversión de unidades. Los ejercicios son ejemplos fijos. El vínculo conserva la sección y revisión elegidas.

- **Guardar avance** permite continuar tras cerrar la aplicación. Al pedir una pista se guarda primero la respuesta escrita. Abrir la solución completa requiere confirmación. Puedes indicar ayuda externa y una fecha anterior en **Condiciones de la respuesta**.
- **Enviar respuesta** conserva el resultado y la explicación por separado. **Terminar sin enviar** conserva el historial previo y deja el intento sin valoración.
- Una vez enviado, puedes valorar el resultado, comparar el primer registro previo a la ayuda y, en los ejercicios con signo, volver a examinar solo ese aspecto. Escribe el número sin unidades en el campo de resultado y desarrolla el razonamiento en el segundo campo. La regla numérica no interpreta el razonamiento. Puedes registrar una objeción. La pregunta libre admite una autoevaluación con fundamento.

El perfil muestra el historial por cuaderno. La edición y la aceptación de propuestas no otorgan una valoración. Las actividades y el mapa funcionan sin conexión y sin modelos de IA locales.

### Entender una diferencia

Pulsa **Explorar la discrepancia** junto a una valoración. A la izquierda verás la consigna y la respuesta de ese paso, incluso si después pediste una pista. Puedes abrir **Explicaciones posibles**, reconstruir dos pasos, marcar **No lo sé**, consultar el fundamento y anotar tu interpretación. Pulsa **Guardar y contrastar** y después **Volver al intento original**. Otra respuesta agrega un contraste y conserva los anteriores. Las causas siguen siendo provisionales. La explicación libre se revisa por separado.

## Proteger y recuperar el espacio

1. Pulsa **Copias y recuperación** en la barra izquierda y **Guardar copia en Descargas**. Comprueba el resumen y conserva el archivo `.umf` en un lugar seguro. Contiene el espacio completo, incluidas las consultas y los borradores del editor. Se guarda sin cifrado.
2. Para recuperar en otra instalación de la misma versión, coloca el archivo en Descargas con su nombre original, abre **Copias y recuperación**, actualiza la lista y elige la copia. Utiliza solo archivos de confianza.
3. Pulsa **Restaurar en un espacio nuevo** y **Abrir en otra ventana**. La ventana de la copia lleva un identificador en el título. Las ediciones de ambos espacios siguen caminos independientes. Para volver a la copia usa **Espacios recuperados**. Las actividades, las figuras, el mapa y el historial se abren sin clave de IA.

## Componentes

- `apps/desktop/` contiene React, TypeScript, la comparación de copias y el puente Tauri.
- `crates/umf-domain/` aplica cambios y conserva identidades. `crates/umf-application/` coordina la sesión y las operaciones.
- `crates/umf-storage/` y `migrations/` gestionan SQLite, revisiones, recibos y tareas.
- `crates/umf-providers/` adapta las tres API externas y las pruebas deterministas.
- [Contratos](contracts/README.md) y `crates/umf-contracts/` comparten esquema y muestras con la interfaz.
- `tests/` incluye un lector independiente, el recorrido nativo y el ensayo del paquete instalado sin red.

Consultar las [reglas locales](AGENTS.md) y la [guía de comprobación](docs/DEVELOPMENT.md). Git excluye datos de trabajo y artefactos de compilación.
