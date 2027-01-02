<!-- INICIO DE ARCHIVO 03_ARCHITECTURE/subsystems/DOCUMENT_AND_MEDIA_ARCHITECTURE.md -->

# Arquitectura documental, científica y multimedia

## 1. Responsabilidad

El subsistema documental deberá permitir que el estudiante produzca materiales académicos, los modifique, incorpore fuentes y conserve representaciones compatibles con su evolución histórica.

Se distinguirán:

- Contenido intelectual.
- Representación editable.
- Formato de intercambio.
- Material original.
- Representación visual.
- Información de procedencia.

**Estado experimental.** La [implementación 0.5.0](../../04_DESIGN/SCIENTIFIC_EDITOR.md) explora la edición visual de párrafos y la composición controlada con Typst a partir de datos internos. Sus notas de pregunta y referencia son funciones documentales. Las entidades de indagación y bibliografía requieren identidad y relaciones adicionales. La imagen de trabajo usa un PNG administrado. Los niveles de importación y edición de fuentes externas completas siguen propuestos.

## 2. Representación principal

Se propone una representación estructurada interna que permita preservar:

- Identidades de bloques.
- Tipos de contenido.
- Orden.
- Jerarquía.
- Expresiones fuente.
- Referencias.
- Metadatos pertinentes.
- Versiones de esquema.

La representación interna del editor candidato podrá utilizarse mediante un adaptador.

La selección definitiva deberá considerar el coste de mantener una representación propia y el riesgo de acoplamiento a un editor específico.

## 3. Bloques iniciales

| Tipo | Contenido |
|---|---|
| `heading` | Encabezado. |
| `paragraph` | Texto. |
| `equation` | Expresión matemática. |
| `list` | Lista. |
| `quote` | Cita. |
| `code` | Código fuente. |
| `reference` | Referencia identificable. |
| `question` | Referencia a una pregunta. |
| `image` | Referencia a una imagen. |

La primera entrega podrá limitarse a encabezados, párrafos, listas y expresiones matemáticas, conservando un mecanismo de ampliación.

## 4. Edición

La interfaz administrará el estado inmediato de la sesión.

Las operaciones de edición deberán poder transformar el estado del editor en una representación que la aplicación pueda conservar y examinar.

Las modificaciones estructurales deberán preservar las identidades de los bloques existentes cuando corresponda.

Se estudiarán expresamente las operaciones de:

- División de párrafos.
- Combinación.
- Copia.
- Pegado.
- Movimiento.
- Eliminación.
- Inserción.
- Edición de ecuaciones.
- Conversión de formatos.

Una copia deberá recibir una identidad distinta cuando se convierta en un elemento independiente.

### Proyección experimental por perfil en 0.8.0

El [diseño de escritura](../../04_DESIGN/WRITING_PROFILES.md) separa la revisión almacenada, la selección de vista y la composición. La edición visual y la fuente usan el mismo borrador local. La disposición editorial se conserva por revisión. Al editar una sección, el adaptador reconoce construcciones representables y exige igualdad al regenerar su fuente. La fuente libre queda identificada. En 0.8.0 el árbol de archivos se derivaba del índice. La pertenencia al mapa permanece vinculada a identidades, incluso si cambia el nombre exportado de una sección.

El proceso local de composición prepara una raíz privada y devuelve un identificador de resultado. La vista y el PDF exportado consultan la misma composición. El medio completo se almacena por cuaderno. Inicio y fin pertenecen al bloque de cada revisión. Exportar una referencia temporal no debe interpretarse como anonimización ni como eliminación de los segundos restantes.

### Biblioteca y proyectos en 0.9.0

La biblioteca agrupa ubicaciones del cuaderno. Cambiar el nombre comprueba el nombre esperado y conserva la identidad. Una sección numerada tiene identidad independiente de la ruta de un archivo. Para admitir escritura desde el primer carácter, el editor prepara un cuerpo inicial con `isBody`. Su rótulo interno se excluye del índice y de las salidas. Abrir la hoja vacía no crea una revisión. Las secciones numeradas existentes conservan sus identidades y su contenido.

La instantánea v5 mantiene SQL v7 y admite lectura de v1 a v4. Conserva estilos por línea, título impreso opcional y entradas de proyecto en `layout.entries`. La proyección de los bloques en el principal conserva los límites de las secciones con identidad. Los archivos auxiliares pertenecen al proyecto y las imágenes referencian recursos del cuaderno. Comparación, borradores, composición, copia y recuperación consumen estos datos. El contrato v1 incorpora `rename_notebook` y amplía operaciones existentes. El esquema cerrado, los tipos y los adaptadores deben actualizarse juntos.

El dominio valida padres, rutas relativas únicas, extensiones y nombres reservados. Se admiten 512 entradas, 16 niveles, 240 bytes por ruta y 8 MiB en textos auxiliares con hasta 1 MiB por archivo. El adaptador vuelve a validar antes de materializar la raíz. La compilación Typst parte de `main.typ`. Solo una referencia explícita incorpora un archivo al resultado. La edición de libro se compone desde los bloques visuales. Ver [ensayos y límites](../../07_VERIFICATION/LIBRARY_RESULTS.md).

### Divisiones y composición en 0.10.0

La instantánea v6 amplía el diseño sin cambiar SQL v7. La división inicial se corresponde con las secciones sin `divisionId` y admite un separador opcional `baseTab`. Cada entrada de `layout.divisions` contiene un identificador estable, nombre, color y configuración editorial propia. Un único lote puede crear la división y su primer texto. Al cerrarlo, el dominio exige que cada referencia tenga destino. El orden de hermanos, los padres y el cuerpo libre pertenecen a la misma división. Los identificadores de sección y bloque siguen siendo comunes al cuaderno.

El editor filtra el documento activo, reúne sus operaciones con las de las demás divisiones y guarda el conjunto en un borrador o una revisión. Se conservan las identidades anteriores sin fusionar cuadernos. Las imágenes y los medios se resuelven contra el propietario del cuaderno. La comparación distingue rutas iguales por división. El PDF y la carpeta del proyecto se generan desde la división activa. La recuperación privada abarca el espacio.

En 0.10.1 la lectura opcional `list_notebooks` con `withDivisions` proyecta desde SQLite los rótulos de la división inicial y de las adicionales en su orden documental. Para cada cuaderno se usa el borrador que corresponde a la cabecera o la revisión vigente. El árbol identifica el destino mediante el cuaderno y su división. La hoja inicial se identifica dentro del cuaderno, aunque varios compartan el rótulo «General». La petición del mapa con `withSections` sigue consultando el texto confirmado por separado. El árbol se reconstruye sin guardar otra copia de su contenido.

### Carpetas de biblioteca en 0.11.0

La biblioteca guarda cada carpeta como una identidad, un nombre y una referencia opcional a su padre. Cada cuaderno tiene una ubicación opcional en ese árbol. Las asociaciones académicas continúan en `notebook_locations` y admiten múltiples perspectivas. El proyecto de fuentes pertenece al documento de una división. Ningún nombre de carpeta de biblioteca se interpreta como ruta del equipo.

La consulta `list_notebooks` con `withFolders` incluye carpetas vacías y la referencia de los libros ubicados. `create_notebook` admite una carpeta inicial dentro de la misma transacción que la clasificación académica opcional. `organize_library` comprueba el padre esperado y, al cambiar una carpeta existente, su nombre anterior. Las operaciones conservan los identificadores y el historial de contenido. La consulta de ascendientes impide ciclos. En 0.11.0 solo se retiran carpetas vacías. La apertura comprueba que todas sean alcanzables desde la raíz, también en copias de recuperación.

El espacio `shelves` de SQL v8 parte de una copia del espacio anterior. La migración conserva como carpetas los grupos inequívocos de varios cuadernos. El mapa mantiene sus asociaciones. Una modificación posterior de la biblioteca no altera esas clasificaciones.

### Papelera de la biblioteca en 0.12.0

La primera apertura de `shelves-v2` utiliza la copia verificada de `shelves` si está disponible. SQL v9 conserva los identificadores y separa el retiro de una rama de la edición del contenido. Una fila de `library_trash` identifica cada eliminación por su propia clave, la raíz retirada y la fecha. El campo `trash_id` relaciona los cuadernos y carpetas con esa acción. Una consulta recursiva se detiene ante ramas retiradas con anterioridad. El nombre, la ubicación y los recuentos esperados se comprueban en la transacción que marca la rama y escribe el recibo.

Los catálogos activos, los vínculos visibles del mapa y el análisis de consecuencias omiten los elementos de la papelera. Las copias incluyen tanto los datos como las marcas. La apertura valida la raíz de cada lote y la coherencia de las referencias, además de la comprobación de ciclos. Al restaurar se valida el destino, se comprueban los nombres de carpetas hermanas y se retira únicamente la marca correspondiente a esa eliminación. La recuperación de un cuaderno conserva su historial y el borrador que se protegió antes de retirarlo. El borrado definitivo queda fuera de esta operación.

### Composición del documento

La lectura visual de un recurso Typst exige que la regeneración reproduzca su fuente exacta bajo las convenciones actuales o las de 0.9.0. La proyección no crea una edición. Las instrucciones fuera de cobertura conservan la fuente. Las columnas locales se codifican en el estilo de línea y las páginas preliminares en `front`. Visual y Código fuente comparten el compilador y el control de vigencia del resultado. Ver [pruebas y límites](../../07_VERIFICATION/FOLIO_RESULTS.md).

## 5. Markdown

La primera entrega utilizará un subconjunto documentado de Markdown para importación y exportación.

El [perfil experimental](../../04_DESIGN/README.md) delimita la primera conversión. Para ampliar el formato se deberá definir el comportamiento de estos elementos, incluidos los aún fuera de alcance.

- Encabezados.
- Párrafos.
- Listas.
- Bloques de código.
- Expresiones matemáticas.
- Referencias compatibles.

Los elementos fuera del subconjunto deberán conservarse como contenido original cuando resulte posible o comunicarse como incompatibles.

La exportación Markdown no garantizará la conservación completa de todas las relaciones e historias internas.

## 6. LaTeX

Se diferenciará:

1. Escritura de expresiones matemáticas mediante sintaxis compatible.
2. Representación visual de expresiones.
3. Importación de documentos completos.
4. Edición de documentos completos.
5. Compilación.
6. Exportación.

La primera entrega se concentra en los dos primeros niveles. El [incremento de escritura](../../07_VERIFICATION/WRITER_RESULTS.md) experimenta además con edición de secciones y exportación. No se incluye compilación TeX ni importación arbitraria.

## 7. Typst

Se recomienda Typst para los cuadernos nuevos. El ensayo de 0.8.0 exploró los niveles 2 y 3 y parte del nivel 4 sobre secciones generadas. En 0.9.0 se pueden incorporar archivos sueltos y organizar el proyecto. El nivel 1 para archivos externos y la interoperabilidad general siguen en evaluación.

Su incorporación podrá desarrollarse progresivamente.

### Nivel 1

Conservación y referencia de archivos fuente.

### Nivel 2

Edición de contenido fuente.

### Nivel 3

Previsualización y compilación controlada.

### Nivel 4

Correspondencia entre estructura documental de UMF y contenido Typst.

### Nivel 5

Integración especializada con referencias, medios, plantillas y elementos versionados.

La conversión bidireccional completa requerirá una especificación dedicada.

## 8. Fuentes externas

Los materiales podrán incorporarse mediante dos modalidades.

### Copia administrada

La aplicación conserva una copia de trabajo dentro del espacio personal.

### Referencia externa

La aplicación conserva información que permite localizar un archivo administrado fuera de UMF.

Una referencia externa puede dejar de estar disponible.

La plataforma deberá comunicar si el original utilizado históricamente continúa recuperable.

## 9. Adjuntos

Los materiales binarios podrán almacenarse fuera de la base de datos principal.

Un registro de activo podrá conservar:

- Identidad.
- Tipo de contenido.
- Tamaño.
- Ubicación administrada.
- Procedencia.
- Fecha.
- Estado de disponibilidad.
- Información de integridad.

La modificación de una referencia no deberá provocar una eliminación prematura de un activo utilizado por otra revisión.

## 10. Captura manuscrita futura

La digitalización deberá distinguir:

1. Imagen original.
2. Región examinada.
3. Resultado de reconocimiento.
4. Representación editable.
5. Corrección realizada por el estudiante.
6. Interpretación educativa posterior.

El reconocimiento de una fórmula incorrecta no deberá atribuir automáticamente el error a la persona.

## 11. Audio y video futuros

Se considerará una arquitectura de procesamiento por etapas.

```mermaid
flowchart TD
    Original["Material original"]
    Extract["Extracción"]
    Transcript["Transcripción"]
    Segments["Segmentación temporal"]
    Review["Revisión"]
    Content["Contenido reutilizable"]
    Assessment["Valoración contextual"]

    Original --> Extract
    Extract --> Transcript
    Transcript --> Segments
    Segments --> Review
    Review --> Content
    Review --> Assessment
```

Cada transformación deberá conservar la relación con el material original cuando resulte necesario y esté autorizada su conservación.

## 12. Procesamiento aislado

Los compiladores, conversores y herramientas externas deberán ejecutarse bajo políticas acordes con sus riesgos.

La incorporación de documentos externos no otorgará permisos generales sobre el sistema de archivos.

La primera entrega evitará ejecutar código arbitrario incorporado por materiales académicos.

## 13. Pruebas de fidelidad

Se prepararán documentos de referencia que incluyan:

- Acentos y caracteres científicos.
- Letras griegas.
- Fórmulas.
- Listas anidadas.
- Bloques de código.
- Enlaces.
- Encabezados.
- Contenido incompleto.

Se comprobarán:

- Apertura.
- Edición.
- Guardado.
- Recuperación.
- Comparación.
- Exportación.
- Nueva importación.

Las pérdidas se identificarán por categoría.

<!-- FIN DE ARCHIVO 03_ARCHITECTURE/subsystems/DOCUMENT_AND_MEDIA_ARCHITECTURE.md -->
