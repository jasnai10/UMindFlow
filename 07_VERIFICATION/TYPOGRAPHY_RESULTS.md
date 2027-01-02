# Edición de títulos y composición de Typst en 0.14.1

El 29 de diciembre de 2026 se comprobó el recorrido de [AC-SW-27 a AC-SW-29](../02_REQUIREMENTS/functional/SCIENTIFIC_WORKSPACE.md) sobre [0.14.0](STYLE_RESULTS.md). Se trabajó con bibliotecas temporales y contenido sintético. No se enviaron consultas a proveedores externos.

## Reproducir el ejemplo

La galería local `implementation/target/typography/index.html` contiene dieciséis capturas. Guardar el trabajo y cerrar la versión anterior antes de ejecutar `./implementation/target/typography/umf-desktop` desde la raíz documental. Consultar las [precauciones de actualización](../09_OPERATIONS/ENGINEERING_ENVIRONMENT.md) y el [recorrido de edición](../04_DESIGN/WRITING_PROFILES.md).

1. Empezar una división por la sección **Introducción**. Hacer clic al principio de su título y pulsar Intro, o usar **Insertar → Párrafo antes de la sección**. Se puede escribir antes del primer título sin numerar ese texto.
2. Como alternativa, escribir **Magnetostática** en un encabezado local dentro de Introducción. Subirlo con la flecha de su margen hasta verlo encima de la sección. Pulsar en el título, escribir 41 en el tamaño de letra y confirmar con Intro.
3. Abrir **Vista paginada en paralelo** desde la barra superior. Comparar a 75 % en ambos lados y cerrar con la cruz del panel. En **Fuente** comprobar que el encabezado contiene `41pt` y que el PDF distingue título, sección y subsección. Volver a **Visual** y editar directamente el texto.
4. Pulsar la papelera de Introducción. Comprobar el alcance de la eliminación, cancelar, volver a abrir y confirmar. Usar Ctrl+Z para recuperar la rama. La papelera de un bloque individual actúa directamente y también admite deshacer.

## Evidencia

Los recorridos de escritorio usaron WebKitGTK en pantalla virtual con la característica `native-test`. El paquete de distribución se probó por separado. Los comandos de desarrollo se documentan en `implementation/docs/DEVELOPMENT.md`.

| Ensayo | Resultado |
|---|---|
| Cliente | Pasaron 254 pruebas, la comprobación de contratos, el formato, los tipos y la compilación. Vite advierte sobre el tamaño de un paquete JavaScript. |
| Núcleo y contratos | Pasaron 70 pruebas de Rust, formato y Clippy. Se omitió una inferencia externa. Se comprobaron 151 ejemplos de contrato, 100 válidos y 51 inválidos. Se mantienen IPC v1, SQL v9 y la lectura de instantáneas v6 y v7. El movimiento admite un destino de sección y se incorporó la eliminación de rama. |
| Edición | Se comprobó la inserción anterior, el movimiento de bloques entre secciones en una división, la conservación de identidad y formato, la confirmación y el deshacer. El caso de Magnetostática conservó los 41 pt al alternar entre Visual y Fuente. |
| Vista y publicación | Se comprobaron las medidas escritas, el cierre del panel y el ajuste de las hojas. Typst 0.15.1 compiló el PDF. Con Poppler se contrastaron las alturas relativas de títulos de 17 y 52 pt y de secciones de 35 y 27 pt. |
| Escritorio | Pasaron los recorridos de edición, escritura y reapertura, biblioteca y carpetas con arrastre. Se probaron diez revisiones, un documento de 84 párrafos y ventanas de 1536 × 1024 y 760 × 520. Pasaron las catorce etapas de regresión nativa. |
| Distribución | En Ubuntu amd64 aislado de la red se instaló el paquete y se guardaron dos revisiones. En la actualización desde 0.14.0 se conservaron R1 y R2 en la biblioteca `shelves-v3` y se añadió R3. Se verificaron integridad, instantáneas y contenido Markdown. |

Una ejecución nativa agotó el tiempo mientras se compilaba en paralelo. La repetición completa terminó correctamente. WebKitGTK rechazó la reproducción automática de vídeo en la prueba de escritura. El recorrido ahora inicia el vídeo mediante la barra espaciadora en la pantalla virtual, sin cambiar los permisos de reproducción del producto.

## Límites

Los títulos con tamaño explícito anterior, por ejemplo 17 pt, conservan ese valor. El editor admite enteros de 8 a 72 pt y los controles de zoom de 20 a 400 %. Una posición vacía para empezar a escribir aún carece de bloque que eliminar. Las flechas de sección mueven la rama entre hermanas y las de bloque respetan el límite de la división.

El encabezado de Typst generado por el editor se recupera como título editable cuando se puede conservar fielmente. El código arbitrario se mantiene en Fuente. La vista paginada comparte el diseño de Visual. El PDF usa el compilador de Typst y puede variar en fuentes, espaciado y saltos de página. Los diseños especiales y las reglas personalizadas pueden sustituir el estilo del cuaderno. Las comprobaciones no constituyen una evaluación de usabilidad con estudiantes.

## Ajuste del margen derecho

La recompilación de 0.14.1 centra las acciones en el margen sin cambiar el ancho del texto. El recorrido de escritorio comprobó las distancias a ambos lados del grupo en un encabezado y tres secciones al 100 %, al 200 % y con el visor en paralelo ajustado al ancho. Pasaron de nuevo las 254 pruebas del cliente y el recorrido de edición. Las pruebas de instalación y actualización corresponden a la compilación anterior al ajuste.

## Identificación de los productos

Los productos generados quedan en `implementation/target/typography/`, fuera de Git. Desde `implementation/`, ejecutar `sha256sum --check --quiet target/typography/sources.sha256` para verificar el código, incluidos los archivos nuevos aún sin seguimiento.

| Archivo | SHA-256 |
|---|---|
| `umf-desktop` | `024c87863f87c66421bb2d7e16b9232c63e9dbb6041f680a25c7ce2aac51d50c` |
| `U-MindFlow_0.14.1_amd64.deb` | `8157c7de30579a3c285b004c3fb862b286fee1e44e998e5b4771f9cc239cb023` |
| `sources.sha256` con 201 entradas | `8906f0ab10d4e94f02756e0c9d3561664c4476f376e27eb49f33c21166b54f93` |
