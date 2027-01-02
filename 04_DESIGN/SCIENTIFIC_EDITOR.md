# Diseño del cuaderno científico

**Corte 0.5.0.** Véanse [especificación](../02_REQUIREMENTS/functional/SCIENTIFIC_WORKSPACE.md), [casos de contraste](../07_VERIFICATION/SCIENTIFIC_WORKSPACE_REVIEW.md) y [evidencia](../07_VERIFICATION/STUDIO_RESULTS.md). Las elecciones de implementación son experimentales.

Para la evolución posterior de esta experiencia, consultar [escritura y publicación por perfiles](WRITING_PROFILES.md). Se actualizan la barra de edición, las fuentes, la configuración editorial y los recursos. Las observaciones del ensayo inicial se conservan aquí.

## Una decisión por tarea

Al empezar, una persona puede elegir «Curso» y escribir «Electromagnetismo» una sola vez. Si el título del material es «Ejercicios», puede usar ese título y escribir un nombre de curso distinto. La opción «Cuaderno independiente» evita exigir una clasificación a quien solo quiere empezar a escribir. Los documentos antiguos conservan su posición independiente hasta una decisión explícita.

| Pregunta de quien escribe | Acción | Cambio en el índice |
|---|---|---|
| ¿Necesito volver aquí desde el índice? | Añadir una sección o una subsección | Crea un destino numerado. Reordenar la rama cambia la numeración y conserva el destino. |
| ¿Cambia el tema dentro de 1.1? | Encabezado sin número | El título pertenece al cuerpo de 1.1. |
| ¿Quiero destacar una frase dentro de un párrafo? | Seleccionar y aplicar negrita o cursiva | Ninguno. |
| ¿Son pasos o puntos del mismo argumento? | Seleccionar líneas y pulsar Viñetas, o insertar Lista | Ninguno. Enter continúa, Enter sobre una línea vacía termina la lista. |
| ¿Quiero que dos partes se puedan revisar por separado? | Dividir un párrafo o añadir otro | Ninguno. Dividir crea sucesores con antecedente. |
| ¿Estoy enunciando algo que todavía quiero contrastar? | Nota científica y después Hipótesis o Pregunta | Ninguno. La nota se conserva en la revisión. |
| ¿Quiero reutilizar una idea en dos cursos? | Identificar una sección en el mapa y compartir el elemento existente | La colocación en el mapa es independiente del índice. |

En el ejemplo, «Módulo 1» es la sección 1, «Cálculo vectorial» es 1.1, «Operaciones y elementos diferenciales clave» es un encabezado y «Producto escalar y vectorial» e «Integrales múltiples» son viñetas. Una ecuación centrada puede seguir al primer punto. Para proseguir la enumeración se puede insertar otra lista. El anidamiento de varios bloques dentro de un mismo ítem queda pendiente.

## Identidad y autoridad

| Acción | Autoridad | Información conservada | Qué comprobar al fallar |
|---|---|---|---|
| Crear y clasificar | Aplicación coordina organización, documento y recibo en la misma transacción | Identidades de cuaderno y colección, fecha de la ubicación | Si la colección se retiró, no queda una creación parcial. |
| Reorganizar | Organización | El intervalo de una ubicación termina al desvincular. Las posiciones de los conceptos se administran aparte. | No desaparecen otras ubicaciones, secciones ni revisiones. |
| Editar | La vista conserva el borrador. Documents valida los cambios confirmados. | Identidad de bloque, fuente, función y orden | Una revisión en conflicto mantiene disponible la edición en memoria. |
| Incorporar figura | Aplicación valida la imagen y almacenamiento comprueba pertenencia al confirmar | PNG de trabajo inmutable y pie por revisión | Un recurso incompleto o ajeno no produce una referencia confirmada. |
| Consultar | Assistance registra el objetivo. El adaptador solo recibe la carga autorizada. | Base, rango, instrucción, proveedor, respuesta o fallo | No usar otro proveedor ni reenviar al reabrir. |
| Integrar | Versioning evalúa decisiones contra la base y la cabecera | Propuesta, integración parcial o rechazo, revisión resultante cuando corresponde | Una propuesta obsoleta exige revisar de nuevo las diferencias. |
| Publicar | Adaptador nativo del escritorio | Instantánea de lectura, parámetros temporales, edición identificada y salida elegida | El fallo de composición no muta el cuaderno. La vista anterior queda indicada al editar la portada. |

Un mapa sin conceptos explícitos aún puede contener cuadernos. La lista inicial, los vínculos de organización y el esquema desplegable lo hacen visible. Las líneas del grafo muestran las ubicaciones de los conceptos. No se infiere una dependencia entre dos ideas porque sean contiguas o compartan palabras.

## Representación y selección

ProseMirror trabaja por párrafo. Un adaptador interpreta líneas, viñetas, marcas simples y expresiones en línea. Desde 0.7.0 el lector agrupa también los saltos internos de expresiones centradas. La vista de fuente sigue disponible para corregir una fórmula o una marca que el adaptador no sepa interpretar. El intercambio durable mantiene el formato de los bloques. Los tipos nuevos son `note` e `image`, y `equation` admite `latex` o `typst`. Los identificadores internos de ProseMirror no forman parte de los contratos.

La selección del navegador se expresa en posiciones de nodos y unidades UTF-16. El adaptador obtiene el tramo exacto de la fuente, considerando prefijos, delimitadores y fórmulas atómicas. El cliente cuenta los puntos de código anteriores. Rust vuelve a verificar el fragmento sobre el bloque de la revisión solicitada. Si se guarda antes de consultar, `assignedIds` permite pasar del bloque temporal al definitivo. El cuadro de envío muestra la fuente efectiva. No se interpreta como selección autorizada el resto del cuaderno.

La asistencia ofrece una secuencia guiada. Revisar razonamiento prepara una crítica. Desde la respuesta se puede preparar una corrección sobre el mismo fragmento y revisar la instrucción, de hasta 1000 caracteres. Para una respuesta extensa el texto precargado es un extracto editable. El envío siguiente se autoriza por separado. La integración requiere una decisión ulterior. Quedan pendientes el enlace explícito entre consultas, la elección de varias fuentes, un plan persistente y su interrupción por paso.

## Publicaciones y límites de interpretación

| Destino | Recuperación posible | Pérdidas y límites |
|---|---|---|
| PDF 2.0 | Páginas de la edición observada, índice, texto, fórmulas y figuras | Sin identidades, relaciones de estudio, historial ni materiales privados anexos. Una fórmula fuera del perfil puede aparecer como fuente con aviso. |
| Proyecto Typst | Plantilla `book.typ`, datos, módulo de ecuaciones e imágenes | La estructura se proyecta para componer. Las modificaciones externas no vuelven automáticamente al cuaderno. |
| Markdown | Secciones y bloques admitidos, fuentes, funciones de notas y figuras embebidas | Marcadores propios y datos PNG en línea. Quitar comentarios, bloquear imágenes embebidas o cambiar delimitadores puede afectar la recuperación. Una importación genera identidades nuevas. |
| Archivo personal | Requisito de recuperación integral con manifiesto y selección | Pendiente. Una copia al actualizar de versión y una exportación documental tienen alcances diferentes. |

El proceso de composición escribe contenido como datos. El adaptador limita las expresiones matemáticas a una sola línea sin escapes de código. Los nombres de figura se generan al publicar. La figura utiliza el pie como descripción cuando hay texto. Falta una descripción independiente. Se inicia el compilador con una raíz temporal privada y entorno limpio, y se genera una página por petición a partir del mismo PDF. Toda reproducción fuera de la aplicación depende de las herramientas y versiones disponibles. El conjunto actual carece de evaluación completa de accesibilidad de PDFs, fidelidad de expresiones avanzadas y rendimiento con centenares de páginas.

## Riesgos a resolver

1. El tamaño del historial de imágenes crece. Una figura preparada puede quedar en el espacio aunque se abandone el borrador. Definir un inventario de referencias desde borradores, propuestas y revisiones antes de habilitar limpieza.
2. La copia PNG puede ser inferior al original científico. Diseñar conservación de originales, texto alternativo independiente, fuentes y licencias antes de utilizarla como registro de observación.
3. Cambiar el selector de notación de una ecuación reinterpreta el texto. Presentar una conversión propuesta, mostrar las diferencias y pedir decisión si cambia la semántica.
4. Una pregunta anotada necesita identidad y trayectoria propias para enlazar intentos y evidencia. Conectar con Inquiry y Learning sin alterar retroactivamente documentos.
5. Mantener como regresión la [recuperación comprobada en 0.7.0](../07_VERIFICATION/LAB10_12_RESULTS.md). Verificar también el último contexto, los permisos y las diferencias después de fallos reales.
