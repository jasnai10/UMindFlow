# Escritura y publicación del cuaderno científico

**Estado.** Dirección de producto solicitada por el responsable después de LAB-12. Los [perfiles de 0.8.0](../07_VERIFICATION/WRITER_RESULTS.md) evolucionan con la [biblioteca y los archivos de 0.9.0](../07_VERIFICATION/LIBRARY_RESULTS.md), el [ensayo de 0.10.0](../07_VERIFICATION/FOLIO_RESULTS.md), el [árbol de 0.10.1](../07_VERIFICATION/TREE_RESULTS.md) y las [carpetas libres de 0.11.0](../07_VERIFICATION/FOLDERS_RESULTS.md). En 0.12.0 se ensayan el [arrastre y la papelera](../07_VERIFICATION/TRASH_RESULTS.md). [DEC-0018](../00_GOVERNANCE/DECISION_LOG.md) sigue propuesta. Estas decisiones de interacción amplían el [espacio científico](../02_REQUIREMENTS/functional/SCIENTIFIC_WORKSPACE.md). La representación interna conserva el modelo de identidades y revisiones. No se ha acordado sustituirlo por un compilador.

## Experiencia buscada

Una estudiante abre Electromagnetismo, escribe una explicación y marca «Operaciones y elementos diferenciales clave» como encabezado local. Añade una lista y una ecuación centrada. El árbol muestra el encabezado dentro de 1.1. La numeración conserva su sección 1.1. Solo «Subsección» crea otro nivel. Formato y numeración deben poder decidirse por separado.

El cuaderno tiene dos formas de escritura. **Visual** presenta el documento en papel continuo o paginado y una barra común que actúa donde está el cursor. **Código fuente** presenta la fuente del archivo activo con el resultado al lado. El estudiante puede escribir sin conocer la sintaxis ni seleccionar un lenguaje en cada párrafo. Lectura, impresión y exportación son acciones separadas de la escritura. Un cambio de vista por sí solo no modifica la revisión.

| Perfil de documento | Herramientas y finalidad | Resultado esperado |
|---|---|---|
| Básico · Markdown | Apuntes portables, énfasis, listas, enlaces, fórmulas, tablas y código | Lectura continua. Los detalles de página dependen de la publicación |
| Intermedio · Typst, recomendado | Apuntes científicos, informes y libros. Estilos, columnas, figuras, encabezados, pies e índice | Composición paginada con diagnóstico de compilación |
| Avanzado · LaTeX | Intercambio con asignaturas, plantillas o revistas que requieren TeX | Proyecto de fuentes editable y compatibilidad explícita con las herramientas disponibles |

Los nombres describen la finalidad del perfil. La dificultad de la materia y el nivel del estudiante son independientes. Se recomienda Typst para un cuaderno nuevo y se ofrece la misma base de edición visual en los tres perfiles. La elección de formato pertenece al documento, la de vista al espacio de trabajo. Un cambio de perfil debe explicar sus efectos y permitir volver atrás.

## Recorrido en 0.15.1

En **Visual**, sitúa el cursor en el texto o en un título para activar **Insertar** y **Formato**. Las cuatro alineaciones, el tamaño, la sangría y el interlineado se mantienen a la vista. La familia de letra queda en **Formato → Estilo de texto**. **Insertar** abre la lista de recursos del cuaderno con figura, tabla, código, ecuación, enlace y audio o vídeo.

La barra vertical de Visual empieza recogida. Pulsa **›** a la izquierda de la hoja para desplegar las herramientas. **‹** recoge toda la barra y conserva el panel elegido mientras continúes en esa vista. **×** cierra solo el panel. En ventanas estrechas verás los iconos con el nombre al pasar el puntero. La biblioteca y su árbol tienen su propio espacio.

- **Estructuras** ofrece secciones, subsecciones, encabezados sin número, párrafos, listas y notas científicas. Arrastra una pieza a la línea violeta o pulsa para añadir. Una sección nueva se puede renombrar directamente en la hoja. La cabecera y el pie se repiten en las páginas de la división y se editan al soltar.
- **Plantillas** separa **Mis plantillas** de **U-MindFlow**. Arrastra un índice de ejemplo editable o un esquema de informe. El índice automático y la carátula se configuran para los preliminares de la división. **Guardar esquema actual** conserva en este equipo los títulos y la disposición de los bloques de texto. Cada aplicación crea una copia independiente con espacio para escribir. La biblioteca personal de plantillas queda en el perfil local, fuera de las revisiones y de la copia de seguridad del cuaderno.
- **Página** permite elegir de una a seis columnas en Typst y LaTeX. **Todas las páginas** fija el valor de la división. **Párrafos de esta página** toma los que empiezan en la hoja del cursor o la más visible en la vista paginada. Si después cambia la paginación, el ajuste acompaña a esos párrafos. Para alternar anchos en la misma hoja, elige **Formato → Columnas de la selección**. Una columna explícita ocupa el ancho disponible incluso cuando el valor general es dos. **Heredar de la página** restablece el valor de la división. Intro empieza un párrafo con ese valor general.

Para mover una sección completa o un bloque, arrastra el asa de seis puntos. Para mover solo uno de los párrafos escritos con Intro dentro del mismo bloque, mantén pulsado el párrafo y arrástralo hasta la línea violeta. El texto se selecciona con el gesto breve habitual. Las secciones se mueven entre hermanas y llevan consigo sus subsecciones. Pulsa Esc para cancelar el arrastre o Ctrl+Z para deshacer el último gesto.

La opción **Original** recupera la familia de la plantilla. Las cinco alternativas se aplican si la fuente está instalada. En PDF de Typst la aplicación busca las fuentes de sistema Noto, Lato y DejaVu. LaTeX exporta la familia equivalente con serifa, sin serifa o monoespaciada. El texto de Markdown conserva su tipografía de lectura.

El nombre en la biblioteca identifica el cuaderno. Para cambiar la apariencia de un título escrito en la hoja, colocar el cursor en él. El menú Formato identifica el elemento activo y la barra actúa sobre el título entero. Se puede cambiar tamaño, negrita, cursiva, subrayado, color y alineación. La paleta ofrece colores predefinidos, un color personalizado y **Automático**. El botón **Tₓ** del menú contextual permite recuperar el estilo heredado. En Typst, **Tamaños de títulos** sigue disponible para los tres primeros niveles. La elección de un título individual tiene prioridad.

Las secciones se distinguen por el rótulo violeta. Los tres primeros niveles usan 35, 27 y 21 pt. Los encabezados locales usan 42, 38 y 28 pt. Estructuras agrega el segundo nivel. El cuerpo usa 14 pt. Las medidas explícitas prevalecen, también al abrir una revisión antigua. Se puede escribir un entero de 8 a 72 pt para letra o de 20 a 400 % para zoom. Intro aplica el valor, Esc cancela y salir del campo aplica un valor válido. En texto de Typst y LaTeX, el tamaño en puntos afecta a las palabras seleccionadas o a lo que se escriba después. **Normal** elimina la medida explícita y una selección con varios tamaños se señala en el control. En Markdown el cuerpo conserva el tamaño del tema y la exportación pierde propiedades ajenas al formato.

El menú **Formato** reúne las operaciones del bloque activo. Un clic fuera cierra el menú. Las flechas y la papelera permanecen visibles en el margen del editor. Las flechas de sección desplazan la rama entre sus hermanas. Las de bloque siguen el orden de lectura y permiten cruzar los títulos en la misma división. Eliminar una sección requiere confirmar la rama y sus bloques. Se puede deshacer el cambio o restaurar una revisión anterior.

Para escribir antes de un título, pulsar Intro al comienzo o elegir **Estructuras → Párrafo antes de esta sección**. El espacio anterior al primer título corresponde al cuerpo libre. Ante otro título se añade al final de la sección anterior en el recorrido de lectura. Las posiciones de escritura vacías carecen de papelera hasta que tienen un bloque en el documento.

**Página** permite ajustar con **Aa** el título impreso, el encabezado de página o el pie. **Vista paginada en paralelo** en la barra superior del perfil Typst abre un segundo panel de lectura con la misma tipografía, los mismos rótulos y el mismo contenido de Visual. A igual porcentaje en los dos paneles, el ancho de referencia es A4. La vista continua puede seguir creciendo mientras la otra separa hojas. Los controles, la selección y las ayudas para escribir se reservan al editor. Para ver la salida de publicación, seleccionar **PDF de Typst** en el panel. Se aplican entonces la plantilla, las fuentes y el preámbulo del proyecto, que pueden alterar el tamaño, la numeración y los saltos. Consultar las [pruebas de composición](../07_VERIFICATION/TYPOGRAPHY_RESULTS.md).

El estudiante distribuye el espacio entre biblioteca, cuaderno y Mentor o Historial arrastrando sus bordes. El visor de páginas y la prueba en Fuente también se ajustan. Cada superficie que exceda su panel tiene una barra inferior propia. Con el separador enfocado, ← y → ajustan el ancho, Mayús reduce el paso y un doble clic o Intro restablecen la distribución. El [ensayo de 0.13.3](../07_VERIFICATION/LAYOUT_RESULTS.md) cubre los cuatro separadores.

**En este cuaderno** se calcula con las secciones y los encabezados locales con texto de la división activa. El estudiante puede empezar con el papel vacío. En cuanto existen destinos, la raíz identifica el cuaderno o su división. El árbol sigue el desplazamiento y el cursor. Ver otra revisión muestra su estructura. Un encabezado local sirve para volver a un pasaje sin introducir otra sección numerada ni activar el índice de publicación.

En la barra inferior, **Continua** ofrece una superficie delimitada que crece con el contenido. **Paginada** distribuye los bloques entre hojas de proporción A4. Se evita separar un título del bloque siguiente cuando caben juntos. Un párrafo o recurso más alto que la zona útil prolonga la hoja. La composición para imprimir se revisa mediante **Vista paginada en paralelo → PDF de Typst**. La vista y la ampliación se recuerdan localmente por cuaderno y división. Cambiarlas conserva texto, revisión, historial de edición y perfil.

En cada división, **Visual** y **Fuente** conservan el perfil. El selector muestra el nombre del formato actual en la barra inferior de Visual o junto a Fuente al editar código. Cambiar de perfil requiere confirmación. Un proyecto puede tener archivos auxiliares independientes de los títulos del índice. El modo claro u oscuro se aplica también a la fuente y deja el papel de Typst en blanco.

| Proyecto | Resultado disponible en el escritorio | Comprobación al publicar |
|---|---|---|
| `main.typ` | Composición local, páginas, zoom y diagnóstico | Verificar el último resultado correcto antes de guardar el PDF |
| `main.tex` | Lectura parcial de títulos, texto, matemáticas, listas y tablas. Se puede inspeccionar el principal completo | Exportar y compilar en una distribución TeX para comprobar macros, paquetes, referencias y paginación |
| `main.md` | Lectura continua con recursos, fórmulas y bloques de código | Revisar el tratamiento de estilos y página al intercambiarlo |

En Visual, la barra incluye alineación, interlineado y sangría. **Formato** permite cambiar las columnas de la selección. **Página** contiene los ajustes de publicación. **Plantillas** abre el panel de estructura y preliminares. Las [pruebas de 0.13.2](../07_VERIFICATION/PAPER_RESULTS.md) separan lo comprobado en el escritorio de la fidelidad pendiente de evaluación.

## Fidelidad y autonomía

- La unidad persistente es la revisión del cuaderno con sus secciones, contenido, recursos y configuración editorial. Los identificadores sirven al mapa, las propuestas, la comparación y las evidencias. Un nombre de archivo o un número de sección es una proyección.
- En **Archivos**, la jerarquía de carpetas pertenece al proyecto de fuentes. En 0.9.0 el principal reúne el cuerpo y las secciones explícitas sin generar directorios a partir del índice. El estudiante decide cómo nombrar, ubicar e incluir archivos. Se conservan los recursos y las carpetas vacías al guardar.
- La vuelta a Visual se limita a construcciones reconocidas sin pérdida. Una expresión libre se conserva literalmente, identificada con su lenguaje, si no admite edición visual fiel. Nunca se ejecutan programas de los apuntes. Si una fórmula necesita traducción entre dialectos se conserva la original en el cuaderno.
- Una vista aproximada debe identificarse como tal. La última compilación correcta puede seguir visible ante un error, con un aviso. Una exportación no debe hacerse pasar por la compilación de un texto distinto.
- En pantalla se pueden reproducir medios. En papel se conserva una referencia legible. La primera versión usa el pie de figura también como descripción. Un fragmento de código se muestra y se puede copiar. La ausencia de reproductor o compilador no debe impedir recuperar o editar el texto.
- El cuidado visual del resultado no es evidencia de comprensión. Las intervenciones de asistencia siguen siendo propuestas revisables y la edición conserva la historia.

## Carpetas, cuadernos y divisiones

1. Un nombre basta para crear un cuaderno en el primer nivel. La opción **Sin carpeta** permite escribir ahora y organizar después. No se exige un curso ni otra categoría.
2. Una **Carpeta** admite libros y subcarpetas en cualquier combinación. El nombre puede representar un tema, un semestre o el criterio que prefiera el estudiante. El icono de libro con signo más crea un cuaderno dentro de la carpeta. El de carpeta con signo más crea una subcarpeta. **•••** y el clic derecho ofrecen **Renombrar**, **Mover a…** y **Eliminar…** en carpetas y cuadernos. Con el foco en el nombre, **F2** permite renombrar y **Supr** abre la confirmación.
3. Se puede arrastrar el nombre sobre la carpeta elegida. El destino queda resaltado y se despliega tras una pausa. Para volver al primer nivel se suelta sobre **Sin carpeta** en la cabecera. **Esc** cancela el arrastre. **Mover a…** permite escoger una ruta completa. Mover una carpeta traslada toda la rama. Cada libro conserva un historial independiente. Si se necesitan volúmenes con historias distintas, se crean varios cuadernos en la misma carpeta.
4. El nombre de biblioteca identifica el cuaderno. En **Diseño de impresión** se elige el título que se desea imprimir. El encabezado de página y el pie se ajustan por separado. Las plantillas de carátula e índice se aplican solo si se eligen.
5. **+** en una fila de cuaderno abre la creación de una división. Si la primera hoja está vacía, la división la identifica. Si hay trabajo, permanece en **General**. El estudiante puede cambiar el nombre y el color de cada separador. La etiqueta junto al cuaderno permite ver qué división está activa. Los cuadernos ya existentes permanecen separados.
6. El árbol muestra los separadores de color con sangría bajo su libro. La flecha despliega o pliega esa rama sin cambiar de documento. Se pueden comparar varios grupos abiertos. Una pulsación en una división abre su contenido y destaca el libro y la división. El lápiz de la división activa permite editarla. La selección se determina por cuaderno y división aunque se repitan los títulos. El índice queda debajo y corresponde a la división abierta.
7. El cambio de carpeta se guarda en la biblioteca. Guardar o restaurar una revisión del cuaderno abarca todas sus divisiones y conserva su ubicación actual.
8. **Eliminar…** identifica el elemento y, para una carpeta, indica el número de subcarpetas y cuadernos afectados. **Cancelar** recibe el foco al abrir. Antes de retirar el cuaderno activo se protege el borrador. Si el guardado falla, la eliminación se detiene.
9. **Papelera** presenta una entrada por eliminación. Al recuperar una carpeta se restauran sus descendientes, salvo los que se retiraron en operaciones anteriores. Si la carpeta original sigue en la papelera se propone el primer nivel. Es posible cambiar el destino y resolver un conflicto entre nombres de carpetas antes de confirmar.

| Ejemplo de organización | Significado elegido por el estudiante |
|---|---|
| Física → Electromagnetismo → Electrostática → Ley de Gauss | Dos carpetas, un cuaderno y una división |
| Física → Electromagnetismo → Magnetostática | Otro cuaderno con su propio historial |
| Sexto ciclo → Ciberseguridad | Carpeta por periodo con un libro directamente dentro |
| Probabilidades | Cuaderno suelto con la misma capacidad de edición |

**Clasificación en el mapa** ofrece opcionalmente disciplina, curso, proyecto e investigación. El mismo cuaderno puede participar en varias colecciones académicas aunque ocupe una sola posición en la biblioteca. Cambiar una asociación en el mapa conserva esa posición. Las carpetas de **Archivos** pertenecen a la fuente del documento.

## Escritura y publicación en Visual

- **Insertar** añade elementos al texto. **Estructuras** administra la jerarquía. La barra de formato opera sobre la selección o el párrafo del cursor.
- Para mantener una tabla a todo el ancho, dejar una columna en el documento. Seleccionar B entre A y C y elegir de dos a seis columnas. Los párrafos afectados se distribuyen individualmente. Intro recupera la distribución general. Los párrafos de otros bloques conservan su disposición.
- **Plantillas rápidas** ofrece cinco esquemas de secciones que se pueden revisar antes de añadir. Con Typst y LaTeX también hay carátula, resumen e índices independientes. La referencia de composición es el informe de O-RAN y RIC del archivo histórico. Se dejan libres los datos de autoría y la elección de emblema.
- **Vista paginada en paralelo** abre la vista paginada junto a Visual. Su selector da acceso al PDF de Typst. Al cerrar el panel con **×** se recupera el ancho del editor. Plantillas, Historial y Mentor se abren a petición.
- Al volver a Visual, el editor reconoce las construcciones propias verificables, incluso las de 0.9.0. Para instrucciones ajenas muestra una referencia breve y conserva el original en Fuente. Los bloques destinados a enseñar código siguen mostrando el programa.

## De una página a un proyecto

| Intención | Acción | Efecto |
|---|---|---|
| Empezar una explicación | Escribir directamente en Visual o en el principal | El índice puede permanecer vacío |
| Cambiar de idea | Insertar un encabezado sin número | Se conserva la ubicación en el documento |
| Dividir el temario | Crear sección o subsección numerada | Aparece una entrada navegable en el índice |
| Preparar una figura o un apéndice | Crear carpeta y archivo o importar en Archivos | Se guarda el recurso en el proyecto |
| Usar un archivo en Typst | Escribir la referencia o pulsar Incluir en main | Se recompone el principal y se puede descargar su PDF |

Visual aplica los cambios de párrafo a las líneas de la selección dentro del bloque activo. Typst y LaTeX permiten alineación, justificado, sangría e interlineado 1, 1,15, 1,5 o 2. Las listas ofrecen punto, círculo, cuadrado, guion, marca y numeración. Enter continúa la lista y una línea de lista vacía permite salir. Markdown prioriza la estructura y la lectura continua. El PDF de una plantilla puede presentar diferencias de espaciado respecto a la pantalla.

En Código fuente, crear `sec/intro.typ` e incluirlo en `main.typ` permite reutilizarlo sin crear una sección de biblioteca. Para volver a la raíz al crear `figs` se selecciona **Proyecto**. Se puede importar una imagen y usar `#image("figs/enlace.png")` en el principal. Para obtener el resultado de las instrucciones de Typst se utiliza **PDF ↓**. Al usar plantillas Typst, columnas locales o instrucciones libres, **Libro y PDF** ofrece la composición del proyecto. Se puede elegir otra plantilla de libro que puede presentar la fuente libre como texto literal.

## Límites y evaluación

La primera entrega prioriza Typst y la escritura habitual. No se promete conversión perfecta entre tres lenguajes de programación o marcado. Las plantillas externas, la importación de proyectos completos y la sincronización con una carpeta externa siguen abiertas. El preámbulo y la configuración se gestionan aparte del cuerpo. Al modificar varias secciones a la vez se protegen las fronteras con identidad. Conviene revisar referencias dinámicas al mover archivos. Desde 0.15.1 el estudiante puede reutilizar por arrastre esquemas creados en la aplicación.

Probar con una estudiante que nunca ha usado marcado y con otra que mantenga un informe dividido en archivos. Comprobar que distinguen sección, encabezado y párrafo, que encuentran el formato sin instrucciones, que pueden corregir un error de fuente, que reconocen el resultado que se va a imprimir y que pueden recuperar el original. Medir cambios de vista innecesarios, pérdidas de selección y errores de interpretación.
