<!-- INICIO DE ARCHIVO 02_REQUIREMENTS/functional/SCIENTIFIC_WORKSPACE.md -->

# Escritura científica, organización y publicación

**Propuesta de especificación del 22 de diciembre de 2026.** Estado de definición `PROPOSED`. Esta extensión desarrolla la [memoria 0.4](../../000_UMindFlow_v0.4.md), capítulos 15 a 21, 41, 54, 61, 62, 80 a 87 y 91. Las prioridades siguen la [especificación](../REQUIREMENTS_SPECIFICATION.md). Los mínimos P0, como REQ-0058 o REQ-0206, continúan vigentes con su prioridad original. Los casos de aceptación de esta propuesta permiten detectar si los cumple la experiencia real. La [revisión del corpus](../../07_VERIFICATION/SCIENTIFIC_WORKSPACE_REVIEW.md) explica qué falta y el [ensayo](../../07_VERIFICATION/STUDIO_RESULTS.md) registra la realización del subconjunto experimental.

## 1. ¿Qué voy a crear y dónde lo encontraré?

**Problema observado.** Al escribir «Electromagnetismo», el estudiante esperaba encontrar el curso al abrir el mapa. El título solo bastaba para crear el documento. Un curso puede contener apuntes, ejercicios y un informe. Un informe puede servir a la vez al curso y a una investigación. Un concepto puede utilizarse en todos ellos.

| Identificador | Prioridad | Comportamiento observable |
|---|---|---|
| REQ-0290 | P1 | Al crear, ofrecer una elección explícita entre cuaderno independiente, curso, proyecto, disciplina, investigación y una colección ya creada. Permitir que curso y cuaderno compartan título o que sean distintos. |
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
| REQ-0309 | P1 | Identificar el origen de la edición como borrador, revisión actual o histórica. Componer portada, autoría opcional, resumen opcional, índice con páginas, títulos, ecuaciones numeradas, pies de figura y paginación. Omitir el índice de figuras si está vacío. |
| REQ-0310 | P1 | Renderizar las páginas del mismo PDF que se guarda. Al cambiar metadatos o fallar la composición, distinguir el último resultado de la edición solicitada y bloquear la publicación inadvertida de una edición anterior. |
| REQ-0311 | P1 | Exportar con una lista explícita de inclusiones y pérdidas. La publicación y la fuente editable excluirán consultas, credenciales, estados de evaluación, borradores ajenos y datos internos del historial. Las figuras seleccionadas deberán viajar con su pie. |
| REQ-0312 | P2 | Ofrecer referencias cruzadas estables a secciones, tablas, ecuaciones, figuras y bibliografía. Tras mover una figura, actualizar números y destinos. Si el destino falta, identificar la referencia rota en origen y vista previa. |
| REQ-0313 | P2 | Separar el proyecto editable de un archivo personal restaurable. Este último deberá verificar integridad, manifiesto, revisiones, originales y dependencias elegidas antes de restaurar en un espacio aislado. |

**AC-SW-08.** Publicar el mismo contenido de AC-SW-04 en PDF y en fuente editable. Abrir el PDF con una herramienta independiente, contar páginas, contrastar destinos, revisar cortes, texto pequeño, pie, alineación y posición de cada figura. Cambiar la portada e intentar guardar antes de recomponer. Compilar la fuente exportada en otra carpeta sin la base de datos. Buscar deliberadamente indicios de las consultas y metadatos privados.

**AC-SW-09.** Introducir texto con marcas de programa, ecuación inválida e imagen ausente. Exigir salida literal con aviso localizado o error visible. Retirar el compilador durante una actualización. Mantener la última vista identificada y recuperar la edición sin perder contenido. Probar además referencias rotas y una copia personal incompleta cuando existan esas capacidades.

## 5. Criterio de utilidad pendiente

Probar con personas que solo conocen un procesador de textos y con personas que ya trabajan en escritura científica. Pedir a cada una organizar el mismo argumento, localizar un supuesto y publicar su explicación sin ayuda del moderador. Registrar la primera acción, retrocesos, pérdidas, aciertos de ubicación, errores de interpretación del envío y decisiones sobre el índice. Repetir con un proyecto experimental. Contrastar resultados por experiencia previa y disciplina antes de recomendar una orientación exclusiva.

<!-- FIN DE ARCHIVO 02_REQUIREMENTS/functional/SCIENTIFIC_WORKSPACE.md -->
