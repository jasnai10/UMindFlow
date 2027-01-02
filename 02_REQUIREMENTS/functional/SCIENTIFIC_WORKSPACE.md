<!-- INICIO DE ARCHIVO 02_REQUIREMENTS/functional/SCIENTIFIC_WORKSPACE.md -->

# Escritura científica, organización y publicación

**Propuesta de especificación revisada el 23 de diciembre de 2026.** Estado de definición `PROPOSED`. Esta extensión desarrolla la [memoria 0.4](../../000_UMindFlow_v0.4.md), capítulos 15 a 21, 41, 54, 61, 62, 80 a 87 y 91. Las prioridades siguen la [especificación](../REQUIREMENTS_SPECIFICATION.md). Los mínimos P0, como REQ-0058 o REQ-0206, continúan vigentes con su prioridad original. Los casos de aceptación de esta propuesta permiten detectar si los cumple la experiencia real. La [revisión del corpus](../../07_VERIFICATION/SCIENTIFIC_WORKSPACE_REVIEW.md) explica qué falta y el [ensayo](../../07_VERIFICATION/STUDIO_RESULTS.md) registra la realización del subconjunto experimental.

## 1. ¿Qué voy a crear y dónde lo encontraré?

**Problema observado.** Al escribir «Electromagnetismo», el estudiante esperaba encontrar el curso al abrir el mapa. El título solo bastaba para crear el documento. Un curso puede contener apuntes, ejercicios y un informe. Un informe puede servir a la vez al curso y a una investigación. Un concepto puede utilizarse en todos ellos.

| Identificador | Prioridad | Comportamiento observable |
|---|---|---|
| REQ-0290 | P1 | Permitir crear con solo un nombre. Ofrecer clasificación opcional en disciplina, curso, proyecto o investigación. Una colección nueva puede tomar ese nombre. Permitir elegir una existente y distinguir su nombre del de cada cuaderno. |
| REQ-0291 | P1 | Si el estudiante solicita una colección nueva al crear el cuaderno, confirmar todo en una sola operación. Un reintento de la misma solicitud tras perder la respuesta devolverá la creación original. |
| REQ-0292 | P1 | Mostrar en el mapa todo cuaderno del espacio autorizado, incluso sin revisiones, sin colección o sin concepto vinculado. Permitir asignarlo después, abrir su estructura guardada y volver a una sección por identidad. |
| REQ-0293 | P1 | Vincular el mismo cuaderno a varias colecciones y quitar una ubicación sin retirar la colección, cambiar el contenido, sus revisiones ni los vínculos de cada concepto. Indicar la diferencia entre estas acciones. |
| REQ-0294 | P2 | Consultar la organización de una fecha y distinguirla de la clasificación actual aplicada a una revisión antigua. Señalar periodos para los que no existe historia suficiente. |

**AC-SW-01.** Partir de un espacio vacío. Crear «Apuntes» dentro de «Electromagnetismo» y abrir el mapa antes de escribir. Esperar un cuaderno y un curso aislado. Repetir con un destino ya retirado. No debe quedar un segundo cuaderno tras el error. Reintentar la primera petición con el mismo identificador. Debe conservar su identidad.

**AC-SW-02.** Abrir una base anterior con dos revisiones y una sección compartida. Ver el cuaderno independiente. Vincularlo al curso y a «Física» como disciplina. Quitar el primer vínculo y reabrir. Comparar identificadores, cabecera, sección compartida e historial con los originales. Una coincidencia de título nunca autoriza la vinculación. Para REQ-0294 comprobar además la vista de una fecha anterior a la asociación.

## 2. Escribir sin aprender una sintaxis

**Decisión de interacción.** Una rama responde a «¿quiero volver aquí desde el índice?». Un encabezado separa dos partes de la explicación. Una lista agrupa elementos de igual importancia. Una nota expresa cómo se usa un texto en el argumento. Un bloque delimita una operación de edición. El autor tiene libertad para usar solo párrafos.

| Identificador | Prioridad | Comportamiento observable |
|---|---|---|
| REQ-0295 | P1 | Ofrecer escritura visual inicial. Poder aplicar y retirar negrita o cursiva a una selección mediante teclado o botón. La escritura corriente y la lectura formateada deben poder hacerse sin ver delimitadores. |
| REQ-0296 | P1 | Poder aplicar viñetas a varias líneas, escribir otra con Enter y terminar la lista con Enter sobre la viñeta vacía. Conservar el texto anterior, las tildes y las fórmulas adyacentes. |
| REQ-0297 | P1 | Ofrecer por separado subsección numerada y encabezado interno. Una modificación de este último conservará la numeración, destinos del índice y posiciones relativas de los demás apartados. |
| REQ-0298 | P1 | Permitir marcar una nota como definición, ejemplo, pregunta, hipótesis, observación o referencia. Distinguir el cambio de función de la modificación del texto en la comparación. Una nota de pregunta podrá quedar abierta. |
| REQ-0299 | P1 | Cambiar entre representación visual y fuente Markdown sin crear una revisión ni alterar el texto por el solo hecho de cambiar de vista. Cuando no haya traducción fiel, preservar el contenido y comunicar el límite antes de sustituirlo. |
| REQ-0300 | P1 | Insertar matemáticas centradas desde el lugar de escritura, elegir notación LaTeX o Typst, usar una plantilla y obtener una representación o una explicación del fallo. Conservar la notación y el original que se confirmó. |
| REQ-0301 | P1 | Insertar una imagen seleccionada en el equipo, centrarla y editar su pie. Mostrarla sin el archivo de entrada al reabrir y al restaurar una revisión. Impedir que una referencia de otro cuaderno revele su contenido. |
| REQ-0302 | P2 | Poder cambiar, recortar y describir de forma accesible una figura conservando la fuente original, el recorte y los derechos de uso. Explicar tamaño y transformación antes de aceptar una copia reducida. |
| REQ-0303 | P2 | Admitir documentos fuente Typst y LaTeX con límites explícitos por construcción. Identificar dependencias, conservar el original y explicar cómo recuperar ambas versiones si cambia externamente durante la edición. |

**AC-SW-03.** En 1.1 escribir «Operaciones y elementos diferenciales clave», destacarlo y listar «Producto escalar» e «Integrales múltiples». Probar viñetas con y sin selección y dos pulsaciones de Enter. Crear un encabezado interno y después «Aplicaciones» como subsección. Solo esta última crea 1.1.1. Alternar vistas sin cambios adicionales, deshacer, rehacer, guardar y reabrir. Contrastar el índice y la fuente.

**AC-SW-04.** En una sección añadir una ecuación en cada notación y una figura. Introducir después una fórmula incompleta y un archivo inválido. Verificar que el fallo es local, el borrador sigue editable y el último estado confirmado se recupera. Guardar la retirada de la figura, restaurar como nueva la versión anterior y comparar píxeles y pie. Al invocar una transformación sobre una imagen ajena, comprobar que no devuelve bytes ni escribe una revisión.

**AC-SW-05.** Pegar un fragmento con edición en negrita, notación en línea y caracteres fuera del plano básico. Comparar contenido antes y después de alternar modos y tras una edición parcial. Para documentos externos, probar macro desconocida, fuente ausente y divergencia concurrente. Una conversión incompleta no autoriza a descartar el original.

## 3. Investigar con ayuda y seguir siendo autor

**Condiciones.** La unidad de una consulta se puede leer antes de autorizarla. Si se necesita confirmar un borrador, el usuario debe distinguir ese paso del envío y de la posterior integración.

| Identificador | Prioridad | Comportamiento observable |
|---|---|---|
| REQ-0304 | P1 | El botón del párrafo y la entrada lateral deberán abrir una consulta sobre el mismo fragmento. Sin selección, permitir elegir un párrafo con su sección y mostrar el texto íntegro antes del envío. |
| REQ-0305 | P1 | Permitir guardar y preparar una consulta sobre un borrador. Conservar el rango al asignar identidades definitivas. Un fallo del guardado debe impedir la consulta y preservar el trabajo. |
| REQ-0306 | P1 | Permitir revisar supuestos, pedir una pista o solicitar una corrección. Mostrar una instrucción editable. Al preparar un cambio a partir de una explicación, presentar exactamente qué observaciones se incluirán en la siguiente consulta. |
| REQ-0307 | P1 | Renovar la autorización al cambiar proveedor, operación, contexto o instrucción. Diferenciar configuración ausente, espera, fallo y respuesta. Mostrar el riesgo de coste y el efecto de cancelar. Evitar reenvíos implícitos. |
| REQ-0308 | P2 | Para una investigación de varios pasos, proponer objetivos, fuentes autorizadas, operaciones, condiciones de parada y límite acordado. Permitir detener, reanudar o descartar cada paso sin ampliar permisos ni atribuir una conclusión al estudiante. |

**AC-SW-06.** Con una selección posterior a un emoji y un símbolo matemático, abrir desde ambos accesos. Comprobar caracteres y revisión exactos. Cambiar la instrucción tras autorizar y verificar que el botón de envío vuelve a bloquearse. Guardar una revisión mientras se espera, revisar la propuesta antigua y rechazarla. El historial de consultas se mantiene sin modificar el documento. Repetir sin clave y sin red. La edición local sigue disponible.

**AC-SW-07.** Pedir una crítica de «El campo es nulo cuando el potencial vale cero». Examinar si la respuesta distingue valor y gradiente y plantea una comprobación. Preparar una corrección y editar la instrucción. Cerrar antes de autorizar. Debe existir una sola intervención. La evaluación del contenido científico requiere un proveedor efectivo y revisión humana. La simulación permite comprobar los pasos y el conteo.

## 4. Publicar una edición y conservar la investigación

| Identificador | Prioridad | Comportamiento observable |
|---|---|---|
| REQ-0309 | P1 | Identificar el origen de la edición como borrador, revisión actual o histórica. Permitir elegir portada, título impreso, autoría, resumen e índice con páginas. Componer los títulos, ecuaciones numeradas, pies de figura y paginación. Omitir el índice de figuras si está vacío. |
| REQ-0310 | P1 | Renderizar las páginas del mismo PDF que se guarda. Al cambiar metadatos o fallar la composición, distinguir el último resultado de la edición solicitada y bloquear la publicación inadvertida de una edición anterior. |
| REQ-0311 | P1 | Exportar con una lista explícita de inclusiones y pérdidas. La publicación y la fuente editable excluirán consultas, credenciales, estados de evaluación, borradores ajenos y datos internos del historial. Las figuras seleccionadas deberán viajar con su pie. |
| REQ-0312 | P2 | Ofrecer referencias cruzadas estables a secciones, tablas, ecuaciones, figuras y bibliografía. Tras mover una figura, actualizar números y destinos. Si el destino falta, identificar la referencia rota en origen y vista previa. |
| REQ-0313 | P2 | Separar el proyecto editable de un archivo personal restaurable. Este último deberá verificar integridad, manifiesto, revisiones, originales y dependencias elegidas antes de restaurar en un espacio aislado. |

**AC-SW-08.** Publicar el mismo contenido de AC-SW-04 en PDF y en fuente editable. Abrir el PDF con una herramienta independiente, contar páginas, contrastar destinos, revisar cortes, texto pequeño, pie, alineación y posición de cada figura. Cambiar la portada e intentar guardar antes de recomponer. Compilar la fuente exportada en otra carpeta sin la base de datos. Buscar deliberadamente indicios de las consultas y metadatos privados.

**AC-SW-09.** Introducir texto con marcas de programa, ecuación inválida e imagen ausente. Exigir salida literal con aviso localizado o error visible. Retirar el compilador durante una actualización. Mantener la última vista identificada y recuperar la edición sin perder contenido. Probar además referencias rotas y una copia personal incompleta cuando existan esas capacidades.

## 5. Perfiles de escritura y recursos del cuaderno

**Extensión propuesta después de LAB-12.** [Guía de interacción y fidelidad](../../04_DESIGN/WRITING_PROFILES.md). Complementa REQ-0299 y REQ-0303. Elegir un perfil y editar su fuente generada es un alcance más acotado que importar cualquier proyecto preexistente.

| Identificador | Prioridad | Comportamiento observable |
|---|---|---|
| REQ-0314 | P1 | Ofrecer Visual y Código fuente sobre un mismo borrador. Identificar Markdown, Typst y LaTeX en Formato. Recomendar Typst al crear y permitir escoger los otros perfiles independientemente de la ubicación académica. |
| REQ-0315 | P1 | Mantener una barra compartida. Aplicar tamaño, color y subrayado donde el perfil lo admita. Identificar si la inserción añade un recurso o cambia el índice. |
| REQ-0316 | P1 | Ofrecer un archivo principal y una jerarquía de archivos independiente del índice. Permitir editar el texto del archivo activo con el resultado del principal al lado, señalar si se trata de una aproximación y localizar errores sin perder la fuente. |
| REQ-0317 | P1 | Conservar la identidad de las secciones y los bloques no afectados. Mostrar las consecuencias antes de cambiar de perfil, permitir cancelar y deshacer, mantener la fuente libre que no admita reconstrucción visual. |
| REQ-0318 | P1 | Insertar tabla editable, enlace y código legible que se pueda copiar. Adjuntar audio o video local, reproducir una selección temporal y recuperar el recurso al restaurar la copia. El código de los ejemplos queda inerte. |
| REQ-0319 | P1 | Elegir de una a seis columnas en la división o para los párrafos de una hoja, además del encabezado y pie desde Visual. Identificar la edición de libro y el PDF de fuente, verificar el archivo mostrado y separar el proyecto exportado de la copia privada. |

**AC-SW-10.** Crear un cuaderno de Ondas. Resaltar «frecuencia», insertar una tabla de dos columnas y una muestra de código. Ajustar el pie y crear una subsección. Verificar que el cambio de modo no altera el historial, editar una parte de la fuente, deshacer y comprobar las identidades al reabrir.

**AC-SW-11.** Compilar el proyecto Typst con el resultado al lado. Introducir una función inexistente, detectar el diagnóstico, bloquear la publicación obsoleta y conservar la página anterior. Corregir la expresión. Extraer del PDF el pie y la primera sección. Contrastar la lectura de Markdown y la indicación de alcance en LaTeX. Cancelar un cambio y deshacer otro.

**AC-SW-12.** Adjuntar audio y video. Seleccionar inicio y fin, probar límites inválidos y reabrir desde copia. Distinguir el archivo multimedia completo, el intervalo de reproducción y su referencia en el PDF. Comprobar que otro cuaderno no puede consultar esos bytes.

## 6. Biblioteca, texto libre y archivos

| ID | Prioridad | Comportamiento verificable |
|---|---|---|
| REQ-0320 | P1 | Ofrecer carpetas opcionales con nombre libre y subcarpetas. Crear un cuaderno en una carpeta o en el primer nivel sin exigir clasificación académica. Mover y renombrar libros o carpetas conservando identidades, descendientes, borradores, revisiones y asociaciones del mapa. Ofrecer arrastre, menú contextual y acciones de teclado. Excluir destinos circulares y colisiones entre carpetas hermanas. Confirmar la retirada de un cuaderno o una carpeta, incluidos sus descendientes activos, y permitir su recuperación desde la papelera. Permitir volúmenes independientes. |
| REQ-0321 | P1 | Abrir un documento en blanco listo para escribir en Visual o Código fuente. Mantener el índice vacío hasta que el estudiante elija una sección numerada. Excluir nombres de biblioteca y rótulos internos del contenido, encabezado y portada automáticos. |
| REQ-0322 | P1 | Aplicar alineación, justificado, interlineado y sangría a los párrafos seleccionados en los perfiles compatibles. Elegir viñeta o numeración, continuar y salir de la lista con el teclado. Conservar los cambios al reabrir y distinguir las limitaciones de cada salida. |
| REQ-0323 | P1 | Crear carpetas anidadas y archivos auxiliares, importar texto e imágenes, cambiar rutas y confirmar eliminaciones. Conservar carpetas vacías. Distinguir agregar un archivo de incluirlo en la composición. Impedir colisiones, salidas de la raíz y acceso a recursos de otro cuaderno. |
| REQ-0324 | P1 | Reabrir, comparar y recuperar la jerarquía y sus recursos con la revisión correspondiente. Compilar el principal Typst con sus referencias relativas y comprobar la misma composición en el proyecto exportado. |

**AC-SW-13.** Crear un cuaderno con un nombre y pulsar Enter. Escribir y guardar sin sección. Comprobar que el índice sigue vacío y el nombre no aparece en el PDF. Crear el curso «Redes de Computadoras», cambiar el nombre del cuaderno a «Volumen 1», agregar «Volumen 2» con **Nuevo cuaderno** y elegir el curso existente y reabrir. Verificar que ambos tienen la misma ubicación y conservan identidades diferentes.

**AC-SW-14.** Justificar el primer párrafo, aplicar interlineado 1,5 y sangría, crear una lista cuadrada y otra numerada, salir con Enter y guardar. Reabrir y comparar los estilos. Usar Ctrl+A y Ctrl+B sobre un párrafo guardado. Comprobar el texto y la revisión siguiente. Revisar los saltos de línea y la legibilidad del PDF.

**AC-SW-15.** Crear `sec/base/intro.typ` y `figs/enlace.png`. Verificar la ausencia de cambios en el índice y en el documento compuesto antes de incluir. Añadir `#include "sec/base/intro.typ"` en `main.typ`. Verificar texto e imagen, cambiar una ruta y revisar referencias. Probar un destino fuera del proyecto y otro ya usado. Compilar en una carpeta independiente, restaurar la copia privada y contrastar rutas, revisión y recursos.

## 7. Divisiones y composición por párrafo

| ID | Prioridad | Comportamiento verificable |
|---|---|---|
| REQ-0325 | P1 | Volver de Código fuente a Visual conservando los párrafos, tamaños, negritas, listas y disposición reconocibles. Si una instrucción libre excede la conversión verificable, preservar el original y ofrecer acceso al archivo. Mantener visibles los ejemplos de programación. |
| REQ-0326 | P1 | Usar **+** junto a cualquier cuaderno para crear una división con nombre y color en ese mismo cuaderno. Admitirla también sin colección. Mostrar cada división bajo su cuaderno en un árbol desplegable. Distinguir las carpetas de biblioteca, los cuadernos y las divisiones. Permitir explorar varias ramas sin cambiar de documento y abrir una división con una pulsación. Separar texto, índice, archivos y publicación por división y conservar un historial común. Respetar los cuadernos que ya existen. |
| REQ-0327 | P1 | Separar inserción, estructura y formato. Ofrecer carátula, resumen, índices y esquemas de texto opcionales. Antes de insertar secciones presentar la lista resultante. Conservar lo escrito y permitir deshacer el conjunto. Calcular páginas, numeración y referencias desde la composición. |
| REQ-0328 | P1 | Permitir en Typst de una a seis columnas para los párrafos seleccionados, conservando el ancho de los párrafos vecinos y de las tablas independientes. Mostrar las hojas compiladas junto al editor visual. Exportar la composición vigente. |

**AC-SW-16.** Abrir una explicación con «Repaso de Matlab» a 18 puntos, una introducción a 12 y una lista con etiquetas en negrita. Alternar Visual y fuente dos veces, modificar una palabra, guardar y reabrir. Contrastar con un recurso antiguo, una instrucción libre y un ejemplo de programación. Comprobar que cambiar de vista conserva el original y que la edición modifica solo lo elegido.

**AC-SW-17.** Pulsar **+** junto a un cuaderno vacío sin clasificar y junto a un cuaderno de curso ya escrito. Conservar la cantidad de cuadernos. Nombrar y distinguir dos divisiones por color y texto. Desplegar las ramas de dos cuadernos sin alterar la edición activa. Abrir «General» en el cuaderno elegido aunque otro tenga una división homónima. Comprobar el cambio de nombre y el color bajo el padre correcto, también después de cambiar de cuaderno y de sesión. Distinguir una carpeta con dos cuadernos de un cuaderno con dos divisiones. Verificar índices y archivos independientes y restaurar una revisión del conjunto. Rechazar un padre de otra división.

**AC-SW-18.** Preparar una práctica con carátula, resumen, índice y seis secciones. Añadir texto A, B y C y una tabla. Dividir solo B. Comprobar en las páginas y en el PDF el título, las entradas de índice, los folios, la continuidad a todo el ancho y la ausencia de contenido de otras divisiones. Variar el número de columnas con texto suficiente. Deshacer el esquema y contrastar el texto anterior.

**AC-SW-19.** Crear «Probabilidades» sin elegir carpeta. Crear «Física» y dentro «Electromagnetismo», con dos cuadernos independientes, «Electrostática» y «Magnetostática». Insertar dos divisiones en el primero. Crear «Sexto ciclo» con un cuaderno directamente dentro. Trasladar un libro con borrador y devolverlo a su ubicación. Mover una carpeta con su contenido. Verificar al reiniciar la jerarquía y la independencia respecto al mapa. Rechazar mover una carpeta dentro de sí misma o de una descendiente. Eliminar una carpeta vacía previa confirmación.

**AC-SW-20.** Arrastrar un cuaderno en edición sobre una carpeta cerrada y devolverlo al primer nivel. Mover una rama completa y rechazar el intento de soltarla sobre su descendiente. Comprobar el mismo resultado con el selector. Renombrar una carpeta y un cuaderno desde la biblioteca. Cancelar una eliminación. Enviar el último cuaderno a la papelera y recuperar el texto recién escrito. Eliminar una carpeta con contenido después de revisar los recuentos. Tras reiniciar, restaurarla con las mismas identidades, divisiones, revisiones, borradores y vínculos. Respetar las eliminaciones independientes anteriores. Simular un conflicto de nombre o la ausencia del destino original y comprobar que se puede elegir otro sin sobrescribir ningún elemento.

## 8. Estructura y límites del papel

**AC-SW-21.** Abrir un cuaderno vacío y escribir texto libre. La biblioteca sigue disponible y el panel de estructura se mantiene oculto. Crear un encabezado local, navegar hasta él y cambiar su nombre. Comprobar que el árbol sigue el contenido de la división y de la revisión visible. Cambiar de cuaderno y volver. Quitar el último encabezado ocultará el panel cuando tampoco haya secciones. La estructura de navegación es independiente de insertar un índice al publicar.

**AC-SW-22.** Alternar entre papel continuo y paginado en ambos temas. Comprobar el contorno incluso en blanco. Escribir suficientes párrafos para ocupar varias hojas. Acercar, alejar, ajustar el ancho y mostrar la página entera sin perder contenido, cambiar la numeración ni añadir revisiones. Verificar que cada párrafo siga dentro del papel y que deshacer actúe sobre la escritura. Contrastar el resultado editorial mediante la vista de Typst.

**AC-SW-23.** Comparar la misma división de Typst en Visual y en la composición paginada. Al mismo porcentaje las dos hojas tienen el mismo ancho de referencia y los títulos conservan su jerarquía. Seleccionar texto, cambiar su tamaño en puntos y comprobar el resultado en la composición. Cambiar el tamaño de un nivel de títulos, deshacer y comprobar que los demás niveles se conservan. Localizar en la barra las acciones del bloque activo. Cerrar el menú al pulsar fuera o con Esc.

**AC-SW-24.** Aumentar al 200 % y alcanzar los dos extremos horizontales sin bajar hasta el final del cuaderno. Ajustar el ancho y comprobar que la barra desaparece cuando la hoja cabe. Redistribuir el espacio entre biblioteca, cuaderno, vista previa y Mentor con puntero o teclado. Recuperar el reparto inicial y comprobar que estos ajustes conservan el contenido y el historial.

**AC-SW-25.** Hacer clic en un encabezado local y seleccionar después el de una sección. Cambiar el tamaño, la negrita, la cursiva, el subrayado, el color y la alineación de cada uno desde la barra. Mantener el texto, el nivel, la numeración y los demás títulos. Restablecer el estilo heredado, deshacer y revisar los cambios guardados. Poder eliminar un bloque real con una papelera, sin menús superpuestos en el papel.

**AC-SW-26.** Distinguir el nombre de biblioteca del título impreso. Dar formato propio a este, a la cabecera y al pie. Ver el mismo contenido de la división con su tipografía y alineación en el editor y en la vista paginada. Revisar la composición del PDF explícitamente y comprobar que los cambios sobreviven a una restauración.

**AC-SW-27.** En una división que comienza por una sección, insertar texto antes del título sin crear una sección numerada. Repetir con un encabezado que ya existe dentro de la sección, subiéndolo con la flecha. Comprobar que se puede devolver a su lugar, que las secciones se mueven con sus descendientes y que los identificadores, formatos y otras divisiones se conservan.

**AC-SW-28.** Editar un título directamente en la hoja. Mostrar las flechas y la papelera junto a las secciones y los bloques existentes. Informar de la extensión de la rama antes de eliminarla. Cancelar, confirmar y deshacer. Comprobar que se puede seguir escribiendo al retirar el último contenido, recuperar una revisión anterior y consultar la procedencia de los vínculos.

**AC-SW-29.** Escribir tamaños y porcentajes desde el teclado, cancelar una entrada y comprobar que un valor fuera de rango conserva el anterior. Abrir el panel desde la barra superior y cerrarlo con la cruz del visor. Pasar un encabezado generado de 17 a 35 pt en Fuente y volver a Visual sin perder su texto, estilo ni identidad. Contrastar las medidas y los rótulos de la composición normal con el PDF de Typst respetando los estilos explícitos.

**AC-SW-30.** En Visual con Typst, cambiar de párrafo a sección y encabezado sin abrir menús para localizar las cuatro alineaciones, la sangría y el interlineado. Comprobar la indicación de alineación activa. Cambiar la fuente, revisar el resultado en paralelo, guardar y reabrir. Volver a la familia original. Localizar recursos en Insertar. Comprobar que la barra de construcción comienza recogida en el margen entre el árbol y la hoja. Desplegar los accesos en vertical, abrir un panel, recoger la barra y recuperar el panel al desplegarla. Comprobar que el texto conserva los saltos de línea. Verificar el acceso con paneles abiertos y con una ventana estrecha.

**AC-SW-31.** Con una división vacía, comprobar que Insertar y Formato esperan un destino de escritura. Activarlos al entrar en un párrafo. Insertar ofrece figura, tabla, código, ecuación, enlace y multimedia. Al salir del editor, evitar que las herramientas sigan actuando sobre una selección antigua.

**AC-SW-32.** Arrastrar una sección, colocar un encabezado antes de ella, crear una subsección y reordenar bloques conservando su identidad. Cancelar sin modificar el borrador. Plegar por separado las plantillas personales y las de la plataforma. Insertar un ejemplo de índice y un esquema propio sin duplicar apuntes ni adjuntos. Deshacer un esquema completo en un paso, guardar y reabrir.

**AC-SW-33.** Elegir tres columnas generales, una para A y dos para B. Comprobar que C hereda tres. Aplicar una distribución a los párrafos que empiezan en la hoja activa, verificar que las demás hojas conserven sus estilos, deshacer y volver a abrir la revisión. Comprobar que un párrafo pueda volver al ancho completo y después heredar de la división.

## 9. Criterio de utilidad pendiente

Probar con personas que solo conocen un procesador de textos y con personas que ya trabajan en escritura científica. Pedir a cada una organizar el mismo argumento, localizar un supuesto y publicar su explicación sin ayuda del moderador. Registrar la primera acción, retrocesos, pérdidas, aciertos de ubicación, errores de interpretación del envío y decisiones sobre el índice. Repetir con un proyecto experimental. Contrastar resultados por experiencia previa y disciplina antes de recomendar una orientación exclusiva.

<!-- FIN DE ARCHIVO 02_REQUIREMENTS/functional/SCIENTIFIC_WORKSPACE.md -->
