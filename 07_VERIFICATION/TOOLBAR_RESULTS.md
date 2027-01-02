# Barra de formato de U-MindFlow 0.14.2

El 30 de diciembre de 2026 se verificó la edición visual de [AC-SW-30](../02_REQUIREMENTS/functional/SCIENTIFIC_WORKSPACE.md). El [recorrido de escritura](../04_DESIGN/WRITING_PROFILES.md) detalla las acciones y su alcance. El trabajo se realizó con bibliotecas temporales y documentos sintéticos.

## Cómo probarlo

Guardar el trabajo y cerrar la aplicación anterior. Desde la raíz documental ejecutar `./implementation/target/toolbar/umf-desktop`. La galería `implementation/target/toolbar/index.html` muestra el escritorio en claro y oscuro y los menús en dos anchos de ventana.

1. Escribir en Visual con Typst. Elegir una familia y seleccionar sucesivamente las cuatro alineaciones. Seleccionar varios párrafos para aplicar sangría o interlineado al grupo. Elegir **Original** para volver a la familia del documento.
2. Hacer clic en un encabezado y luego en una sección. Probar los controles visibles con el visor en paralelo. Comprobar que cambian el título activo y su representación en lectura. En **Formato** se encuentran las acciones del bloque y los estilos por nivel.
3. Abrir **Insertar** y distinguir texto, estructura, ciencia y datos, y recursos. En **Título, cabecera y pie de página**, abrir **Aa** para ajustar los elementos impresos.
4. Guardar, cerrar, volver a abrir y revisar los estilos. En **Fuente** inspeccionar la composición de Typst. Los cambios de familia abarcan el párrafo o título completo. Tamaño y énfasis admiten selecciones de palabras dentro del párrafo.

## Comprobaciones

| Área | Evidencia |
|---|---|
| Cliente | Pasaron 255 pruebas, la validación de contratos, los tipos y Prettier. El empaquetador avisa del tamaño de un paquete JavaScript. |
| Núcleo | Pasaron 70 pruebas de Rust y se omitió una inferencia remota. Pasaron formato y Clippy del núcleo. El ejemplo compartido de estilo incluye fuente, interlineado y sangría. El ensayo de títulos cubre borrador, confirmación, restauración y copia. |
| Escritorio | En WebKitGTK con pantalla virtual y compilación de pruebas se comprobó el cambio de una sección a Lato 26 pt, cursiva, interlineado 1,5 y sangría. El recorrido pasó en 1536 × 1024 y 760 × 520. La barra se reorganizó al abrir los paneles. Se verificaron las cuatro alineaciones visibles en paralelo, el historial y diez revisiones. |
| Biblioteca | El recorrido de escritura y reapertura verificó en SQLite un párrafo en Lato con justificación, interlineado 1,5 y un paso de sangría. También pasó la edición de columnas, divisiones y archivos y la generación de PDF. |
| Composición | Un documento generado desde el modelo se compiló con Typst. Poppler identificó Noto Sans, Lato y DejaVu Sans Mono en el PDF. Se comprobó la conservación del estilo al editar el contenido generado en Fuente. |

## Compatibilidad y límites

Se conserva la biblioteca `shelves-v3`. El contrato añade campos opcionales. Evitar abrir documentos modificados con versiones anteriores que desconocen estos atributos. La fuente original sigue siendo la de la plantilla. En otro equipo la disponibilidad de fuentes puede cambiar la composición. Markdown conserva el estilo de lectura para el cuerpo. LaTeX exporta familias genéricas. La cabecera y el pie son de una línea. La comprobación automatizada no sustituye una prueba de usabilidad con estudiantes.
