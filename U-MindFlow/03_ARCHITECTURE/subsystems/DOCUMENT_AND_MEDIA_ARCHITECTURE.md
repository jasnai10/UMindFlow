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

La primera entrega se concentrará en los dos primeros niveles.

## 7. Typst

Se considera una tecnología especialmente relevante para la composición científica futura.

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
