# Ensayo del cuaderno científico 0.5.0

**22 de diciembre de 2026 · Ubuntu 24.04 amd64.** Implementado, compilado y ejecutado con datos sintéticos en el árbol de trabajo independiente. Este ensayo complementa LAB-03 a LAB-07. No acredita el recorrido integrado de las seis capacidades, una inferencia real ni la utilidad educativa. Véanse [hallazgos de la revisión](SCIENTIFIC_WORKSPACE_REVIEW.md), [requisitos](../02_REQUIREMENTS/functional/SCIENTIFIC_WORKSPACE.md) y [diseño](../04_DESIGN/SCIENTIFIC_EDITOR.md).

## Artefactos y reproducción

Rutas relativas a `implementation/`. Los resultados locales de compilación están excluidos de Git. La revisión inicial de Git por sí sola es insuficiente para reproducir este estado. El manifiesto incluye los cambios locales y los archivos fuente nuevos.

| Artefacto | SHA-256 |
|---|---|
| `target/studio/sources.sha256`, 87 entradas | `a0fa6fdb9f827a49b0e27f8ba122e32904761065b4f0848eef1486405b9d84ce` |
| `target/studio/U-MindFlow_0.5.0_amd64.deb` | `4d06c7f3dd383eb6b5ba2f8d04ce16c419538da700127437ef2e94f84bf5ee14` |
| `target/studio/umf-desktop`, extraído del paquete | `def30355fbccf2f996635c8ebc013ece58686a7acd9efbe9a6ff9424bdaba97b` |
| Ejecutable de prueba `/tmp/umf-b00-target/debug/umf-desktop` | `426f16aee7e8061000adf12078af8be021f600ae77d1a15b2087d62e81957029` |
| `target/studio/electromagnetism.pdf`, ejemplo sintético | `f3807382698419397d6b505c7fe8084b07df2f6ae0a3c1b96dfe7fb758e0b94a` |

Se conservaron además las capturas `visual.png`, `book.png`, `assistance.png` y `map.png`. La guía de reproducción en `implementation/docs/DEVELOPMENT.md` incluye compilación, prueba gráfica en pantalla virtual y paquete. El ensayo gráfico usa `native-test` y un directorio marcado como sintético. La prueba del paquete usa el binario distribuible, sin instrumentación ni red.

## Resultados observados

- Rust. Formato, comprobación de tipos, Clippy para todos los objetivos y características con advertencias como errores y pruebas del espacio de trabajo en modo bloqueado y sin red. 33 pruebas aprobadas. Se omitió exclusivamente la inferencia que exige autorización y saldo.
- Cliente. Esquema y generación en sincronía, 74 muestras compartidas, TypeScript, Prettier, Vite y 98 casos de Node aprobados, contados sin aislamiento por archivo. Incluyen posiciones Unicode, formato, listas, notas, figuras y composición.
- Escritorio. Trece procesos terminaron con éxito. Se repitieron fallo de escritura, cancelación de cierre, conflicto, restauración, conciliación, procedencia, mapa y asistencia. Se verificaron integridad y claves foráneas de SQLite en cada reapertura.
- Instalación limpia. Paquete instalado sin red en un contenedor Ubuntu 24.04 efímero. Se guardaron «Texto» y «Texto recuperado» en dos revisiones. El texto de la segunda quedó en negrita y se comprobó la exportación Markdown.
- Actualización. En un segundo contenedor se crearon R1 y R2 con 0.4.0 y R3 con 0.5.0. El archivo de origen conservó sus bytes y dos revisiones. Solo la copia SQL v4 recibió R3. Otra prueba migró datos de grafo con una colección retirada y un elemento compartido sin inventar una ubicación para el cuaderno.
- Publicación. Se compuso una edición A4 de tres páginas. Se revisaron la portada, índice general, índice de figuras, título interno, lista, ecuación, hipótesis, figura con pie y subsección. Se extrajo texto mediante Poppler y se recompiló el proyecto exportado con Typst 0.15.1. Se probó por separado una expresión de programa en el campo matemático, con fuente visible y aviso.
- Paginación extensa. `python3 -B tests/book_layout.py` compuso 39 páginas sobre la misma plantilla, con 13 secciones, 52 subsecciones, 52 figuras sintéticas y 52 ecuaciones. Se contrastaron el pie de cada página interior y los números de destino de las 104 entradas de subsecciones y figuras con las páginas del texto extraído. El ensayo trabaja en una carpeta temporal directamente con Typst. La ventana nativa se ensayó por separado con el ejemplo corto.
- Los ensayos de WebKit sobre Xvfb emitieron avisos de aceleración gráfica y del bus de accesibilidad del contenedor. El lector `pdfinfo` de Poppler 24.02.0 advirtió sobre el campo de metadatos `Suspects` en una primera muestra PDF 1.7. La composición final usa PDF 2.0. Ambas pruebas de PDF terminaron sin avisos del lector. Al rasterizar con un lado mayor de 730 píxeles y comparar las tres páginas con la muestra inicial no se detectaron diferencias de píxeles. La conformidad PDF de accesibilidad queda sin certificar.

## Cobertura de los casos propuestos

| Caso | Realización del corte y observación | Límite pendiente |
|---|---|---|
| AC-SW-01 | `PARTIALLY_VERIFIED`. Creación explícita en curso, repetición de la misma petición y rechazo de una colección inexistente sin alta parcial. | Repetir el alta con colección retirada desde otra ventana y fallo en cada paso. |
| AC-SW-02 | `PARTIALLY_VERIFIED`. Reclasificación de un cuaderno antiguo, varias ubicaciones, desvinculación, misma cabecera y reapertura. | Vista de la organización histórica por fecha. |
| AC-SW-03 | `PARTIALLY_VERIFIED`. Negrita real en la ventana, viñetas y continuación en el adaptador. El encabezado interno no creó un destino y la subsección apareció como 1.1. | Estudio de teclado, selección entre bloques y listas con fórmulas intercaladas. |
| AC-SW-04 | `PARTIALLY_VERIFIED`. Expresiones LaTeX y Typst, imagen desde archivo sintético, pie y recuperación. En Rust se rechazaron datos truncados y referencias de otro cuaderno, se retiró una imagen y se restauró la revisión anterior. | Recuperar fuera de la base y probar medios de alta resolución. |
| AC-SW-05 | `PARTIALLY_VERIFIED`. Texto, emoji, viñetas y fórmula atómica preservados en el adaptador. Markdown con PNG incorporado y pie recuperable. | Pegado desde distintas suites, importación de proyectos completos y divergencia externa. |
| AC-SW-06 | `PARTIALLY_VERIFIED`. La selección visual «El campo» sobrevivió al primer guardado y llegó a la entrada lateral. Se ensayaron consentimiento, cambio de instrucción, ausencia de clave, fallo y propuesta. | Proveedor remoto y todas las variantes de selección y conflicto en un solo recorrido. |
| AC-SW-07 | `PARTIALLY_VERIFIED`. La crítica determinista permitió preparar una corrección editable y cerrar sin una segunda intervención. | Contenido científico, calidad del razonamiento y trazabilidad entre pasos. |
| AC-SW-08 | `PARTIALLY_VERIFIED`. Se bloqueó la publicación con portada pendiente. Se guardó el PDF, se examinaron páginas y se recompiló el proyecto exportado. | Recorrido gráfico con un documento extenso, dependencias, accesibilidad y examen completo de información privada. |
| AC-SW-09 | `PARTIALLY_VERIFIED`. Se verificó la salida literal de una fórmula no admitida y el rechazo de construcciones fuera del perfil. | Pruebas durante actualización sin compilador, referencias cruzadas y archivo personal. |

## Restricciones operativas

Guardar y cerrar la versión anterior antes de iniciar el nuevo ejecutable. La base de la versión antigua queda independiente. Los borradores viven en memoria. No hay restauración integral desde PDF, Typst o Markdown. Una figura preparada y posteriormente descartada puede permanecer en SQLite. Los originales de alta resolución, la limpieza de huérfanos, la recuperación de borradores, el tratamiento de temporales tras cierre forzado y los cortes de alimentación siguen abiertos. Se recomienda ensayar LAB-11 antes de confiar al prototipo ejemplares únicos.

La prueba gráfica usó una configuración de prueba sin clave del estudiante ni llamadas remotas. La instalación limpia comprueba el editor y Markdown. El motor de publicación y los lectores de PDF se comprobaron en el equipo de desarrollo, donde están instalados por separado. Ninguna medición permite atribuir competencia académica a alguien por mejorar su documento.
