# Formato del cuaderno y páginas de lectura en 0.14.0

El 29 de diciembre de 2026 se revisaron [AC-SW-23 a AC-SW-26](../02_REQUIREMENTS/functional/SCIENTIFIC_WORKSPACE.md) sobre [0.13.3](LAYOUT_RESULTS.md). El [recorrido de uso](../04_DESIGN/WRITING_PROFILES.md) explica qué controla cada herramienta. Las pruebas utilizaron bibliotecas temporales y material sintético.

## Cómo revisarlo

En la raíz documental abrir `implementation/target/styles/index.html` para ver doce capturas. Para escribir, guardar los cambios y cerrar el escritorio anterior antes de ejecutar `./implementation/target/styles/umf-desktop`. Leer las [precauciones al cambiar de biblioteca](../09_OPERATIONS/ENGINEERING_ENVIRONMENT.md).

1. En Visual, pulsar sobre el texto de un encabezado local o el título de una sección. La barra señala **Título** o **Sección**. Probar 24 pt, centrar el título y elegir azul con la **A** subrayada. El formato afecta al título completo. **N** cambia el peso aunque el valor inicial ya sea negrita.
2. En un párrafo, seleccionar unas palabras y ajustar el tamaño. Las acciones del bloque activo se encuentran en la barra superior. Enfocar el bloque, usar la papelera del margen y deshacer la eliminación.
3. En un cuaderno Typst, abrir **Insertar → Ver páginas**. Elegir el mismo porcentaje en ambas barras. Verificar los colores, tamaños, alineación y rótulos. Cambiar entre **Continua** y **Paginada** en la barra inferior del editor.
4. En **Insertar → Diseño**, escribir una cabecera y pulsar **Aa** para cambiar sus atributos. El título impreso y el pie tienen ajustes independientes. Elegir **PDF de Typst** en el selector del panel derecho para comprobar la composición que se descargará.

## Evidencia técnica

Los recorridos del cliente se ejecutan con la característica `native-test` en una pantalla virtual y WebKitGTK. Ver los comandos en `implementation/docs/DEVELOPMENT.md`. El paquete de distribución se prueba por separado.

| Ensayo | Resultado |
|---|---|
| Cliente | 231 pruebas aprobadas. Formato, tipos, generación de contratos y compilación correctos. Vite advierte del tamaño de un paquete JavaScript. |
| Núcleo | 66 pruebas Rust aprobadas y una inferencia remota omitida. Formato y Clippy correctos. Rust y JavaScript coinciden sobre 143 muestras de contrato. IPC v1 y SQL v9 se mantienen. |
| Edición | En Ondas se modificó un título local a 24 pt, centrado y azul, con peso normal. La sección Introducción recibió 26 pt y cursiva. Contexto conservó su estilo. Se comprobó la alineación de la cabecera a 12 pt y una selección de párrafo a 18 pt. |
| Historial | La décima revisión guarda un título local a 28 pt y una sección sin negrita en una instantánea v7. Se verificaron borrador, persistencia, recuperación, comparación de estilos y conservación de la identidad al modificar los textos. |
| Hojas | Con 84 párrafos se comparó la posición vertical de cada uno en dos vistas paginadas al 100 %. La diferencia fue inferior a 2 px CSS. Al 200 % se alcanzaron ambos extremos de cada hoja. La barra desapareció al ajustar. |
| Publicación | La prueba de Typst compiló el título Magnetostática con caracteres especiales, portada opcional, cabecera, pie e índice. Poppler verificó el texto y la posición de las palabras. También se comprobó la generación de los proyectos Markdown y LaTeX. |
| Biblioteca | Pasaron los recorridos de escritura, archivos, divisiones, plantillas, recursos, carpetas, arrastre y recuperación desde la papelera. |
| Navegación | En 1536 × 1024 y 760 × 520 se verificaron la barra, el árbol de la división y el salto a la sección. Se probaron el tacho con deshacer, el cierre al pulsar dentro y fuera de la hoja y los cuatro separadores con puntero y teclado. |
| Regresión | Pasaron los catorce procesos de prueba, incluidas la interrupción del guardado, la integración de propuestas, la recuperación de una copia y la composición del libro. Las consultas de mentor usaron respuestas sintéticas. |
| Distribución | Se instaló el paquete en contenedores Ubuntu sin red. En una biblioteca nueva se verificaron dos revisiones, reapertura y exportación Markdown. Al pasar desde 0.13.3, las dos revisiones originales y los bytes del archivo en `shelves-v2` permanecieron intactos. R3 se escribió únicamente en `shelves-v3`. |

## Incidencias y límites

El primer recorrido detectó que el panel del Mentor mantenía su tamaño inicial durante el arrastre. Se corrigió la regla de ancho. El selector de tipo de ecuación pasó a la barra y se actualizó su comprobación. La prueba de ventana estrecha detectó un salto del rótulo bajo la barra durante el ajuste al ancho. Tras corregir el desplazamiento se repitió el recorrido de escritura y navegación. Las pruebas ampliadas concluyeron sin errores.

- La vista paginada del cuaderno comparte los estilos de Visual. Al comparar hojas, las ayudas de escritura aparecen solo en el editor. El ajuste al ancho calcula un porcentaje por panel. Un párrafo indivisible muy largo puede ampliar una hoja.
- El PDF de Typst tiene su propia composición. La plantilla, las cubiertas, los índices, los números y los saltos pueden diferir de la vista de lectura. Markdown pierde los atributos que su formato no representa. La compilación completa de LaTeX queda pendiente porque la caché local de Tectonic carece de `amsmath.sty`.
- Al actualizar, la biblioteca principal se copia una sola vez. Evitar alternar las versiones para continuar un mismo trabajo. Los espacios recuperados conservan su ruta compartida. Usar 0.14.0 si se han guardado allí borradores o revisiones con los nuevos estilos.
- Las pruebas de escritorio usaron pantallas virtuales con avisos de aceleración gráfica y de bus de accesibilidad. Faltan evaluación con estudiantes, lector de pantalla y pruebas en equipos físicos con diferentes escalas.

## Identificación local

En `implementation/target/styles/` se encuentran la galería, el ejecutable y el paquete para Ubuntu amd64. Los productos generados quedan fuera de Git. Desde `implementation/` se puede ejecutar `sha256sum --check --quiet target/styles/sources.sha256`. La relación incluye los archivos de implementación nuevos sin seguimiento.

| Archivo | SHA-256 |
|---|---|
| `umf-desktop` | `546f1486db031e1375ccf44ca3d6aaf2996ef625b606ab69bd54f07054a4edee` |
| `U-MindFlow_0.14.0_amd64.deb` | `3e24bc61dbf77a366b4edb29bd197c2b9bb49af7657c1486001da69f2b0d760f` |
| `sources.sha256` con 198 entradas | `4c0d78837c44cef360b809f0fff011a4c2abf7f86d0cbc628eccaf9273c47096` |
