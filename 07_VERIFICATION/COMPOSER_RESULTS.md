# Estructuras, plantillas y columnas en U-MindFlow 0.15

## Barra vertical de 0.15.1

En Visual, pulsar **›** en el margen izquierdo de la hoja. Los accesos a Estructuras, Plantillas y Página aparecen en vertical entre la biblioteca y el papel. La barra se puede usar con la biblioteca oculta. **‹** recoge las herramientas y recuerda el panel elegido en esa vista. **×** cierra únicamente el panel. Al abrir otra división las herramientas vuelven a estar ocultas. En Markdown se ofrecen Estructuras y Plantillas.

Para abrir la versión 0.15.1, cerrar la aplicación anterior y ejecutar `./implementation/target/rail/umf-desktop` desde la raíz documental. La galería de escritorio se encuentra en `implementation/target/rail/index.html`. Los comandos de prueba están en `implementation/docs/DEVELOPMENT.md`.

El cambio afecta a la presentación y a las pruebas. Se mantienen el esquema de revisión, los datos del cuaderno y los contratos de 0.15.0. Pasaron las 279 pruebas del cliente, TypeScript, Prettier y el cotejo de contratos. En WebKitGTK con Xvfb, `composer.py` comprobó el estado inicial recogido, la posición vertical, la reapertura de Página, el arrastre, el guardado y la recuperación. También pasaron `writer.py`, `library.py` y `native.py` antes del ajuste final del selector del visor de lectura.

El recorrido de `workbench.py` verificó la geometría de la barra y el ancho natural del texto en una ventana de 760 × 520. En la comparación de Magnetostática, con 610 y 608 píxeles útiles en los dos paneles, el ajuste automático mostró 73 % en ambos. Se comprobó el desplazamiento horizontal al 200 % y la alineación de las hojas en paralelo.

El ejecutable extraído del paquete Debian amd64 arrancó en una pantalla virtual con un perfil temporal. Se comprobó la creación de la biblioteca SQLite. El empaquetador sigue avisando del tamaño de un paquete JavaScript. Se puede cotejar cada fuente ejecutando `sha256sum --check --quiet target/rail/sources.sha256` en la raíz de implementación.

| Archivo de 0.15.1 | SHA-256 |
|---|---|
| `umf-desktop` | `4bcf9e9ee046e6b4f353e3facad3f5ae9659a28802fa39e96dc98a504753514b` |
| `U-MindFlow_0.15.1_amd64.deb` | `8c239e1f44d81a19b9294486cd3ebb7a5f7afe0c71b5bb044d766089cb7bd517` |
| `sources.sha256` de 218 archivos | `dede3af6c4c648ddb94d7a9a52c8af56ec450f550137564d66227ae518cd2129` |

## Ensayo de 0.15.0

El 30 de diciembre de 2026 se ensayaron [AC-SW-30 a AC-SW-33](../02_REQUIREMENTS/functional/SCIENTIFIC_WORKSPACE.md) sobre cuadernos sintéticos y perfiles temporales en Linux. El [recorrido de escritura](../04_DESIGN/WRITING_PROFILES.md) describe la interacción. Los ensayos verifican comportamiento técnico. Sigue pendiente observar a estudiantes trabajando con sus propios cuadernos.

### Recorrido reproducible de 0.15.0

Guardar y cerrar cualquier versión anterior. Desde la raíz documental ejecutar `./implementation/target/composer/umf-desktop`. Las capturas del escritorio están en `implementation/target/composer/index.html`.

1. Abrir un cuaderno de prueba en Visual con Typst. Sin cursor, comprobar que **Insertar** y **Formato** estén desactivados. Pulsar un párrafo, abrir cada diálogo y hacer clic fuera del área editable al terminar. Comprobar que Insertar ofrece seis tipos de recursos y que la familia de letra se encuentra en **Formato → Estilo de texto**.
2. Junto al árbol, desplegar **Estructuras**. Arrastrar una sección, escribir «Introducción», colocar un encabezado antes de ella y añadirle una subsección. Mover una rama desde el asa de seis puntos. Escribir tres párrafos con Intro. Mantener pulsado el segundo y moverlo antes del primero. Probar el indicador de inserción, la cancelación con Esc y la reversión con Ctrl+Z.
3. En **Página**, elegir tres columnas para la división. Con **Formato → Columnas de la selección** dar una columna a A y dos a B. C hereda tres. En vista paginada probar **Párrafos de esta página**, revisar los de otra hoja y deshacer. Arrastrar **Pie de página** desde Estructuras y completar el campo.
4. Desplegar **Plantillas**, guardar un esquema propio y soltarlo en otra posición. Revisar los títulos y el espacio para escribir. Deshacer una sola vez. Probar **Índice de ejemplo** y **Práctica de laboratorio**. Guardar una revisión, cerrar y abrir. Al eliminar una plantilla personal, las copias ya aplicadas permanecen en el documento.

### Evidencia de 0.15.0

| Área | Resultado |
|---|---|
| Cliente | Pasaron 278 pruebas de Node, el control de tipos de TypeScript, Prettier y el cotejo de contratos generados. Las pruebas de composición utilizaron Typst y Poppler locales. Vite avisó del tamaño de un paquete de JavaScript. |
| Núcleo | Pasaron 71 pruebas Rust. Se omitió una inferencia remota. Pasaron el control de formato y Clippy del núcleo. Se verificaron las 153 muestras del contrato. |
| Posiciones y estilos | Las pruebas del modelo cubren el movimiento entre secciones, los límites de ramas, la separación de párrafos, los estilos y la conservación de antecedentes. En una comprobación adicional se cotejaron con Rust 3070 lotes sintéticos generados en TypeScript, incluidos 928 con división de bloque. |
| Escritorio | En WebKitGTK sobre Xvfb, `tests/composer.py` ejecutó dos arranques. Se combinaron eventos del editor y gestos de ratón con XTest. Se verificaron el arrastre desde la barra, el asa, la pulsación larga, el orden de los párrafos, el pie, el esquema local y su eliminación independiente. SQLite confirmó la integridad, las claves externas, la versión 8 y las columnas tras reabrir. |
| Hojas y navegación | `tests/workbench.py` comprobó las columnas de una hoja en un documento de varias páginas, la reversión, la lectura en paralelo, los diálogos en ventana estrecha, los controles de estilo y el historial. Se capturaron los temas claro y oscuro. |
| Regresión | Pasaron los recorridos de `tests/native.py`, `tests/writer.py` y `tests/library.py`. Se ejercitaron el guardado, la recuperación, los archivos, el cambio de vista, la exportación y la reapertura. Estos recorridos se ejecutaron antes del último ajuste de arrastre dentro de un bloque. |

## Alcance y compatibilidad

- La barra lateral se usa en Visual. Una sección se mueve entre hermanas junto con sus descendientes. Los bloques de texto admiten traslado entre secciones. La cabecera, el pie y los preliminares se configuran para la división.
- Las plantillas propias conservan el esquema de títulos y espacios de escritura por bloque. El catálogo reside en el perfil local de la aplicación y queda fuera del archivo de recuperación. Cada inserción genera contenido independiente con su propia identidad.
- La orden para una hoja actúa sobre los párrafos que empiezan en ella al aplicarla. Si cambia la paginación, el estilo viaja con el texto. En Visual las columnas se equilibran por párrafo. El flujo de una página uniforme de Typst puede diferir. Markdown omite la composición en columnas. Se comprobó el proyecto LaTeX sin compilar un PDF externo.
- Se conserva IPC v1 y SQL v9. El formato de revisión v8 es necesario cuando alguna división tiene de tres a seis columnas generales. Las versiones anteriores pueden rechazar una biblioteca que incluya esas revisiones. Conviene hacer una copia antes de probar este ajuste en un cuaderno de trabajo y usar 0.15.0 para volver a abrirlo.

### Artefactos locales de 0.15.0

Los binarios, la galería y el manifiesto de fuentes se regeneran bajo `implementation/target/composer/`. Los comandos para repetir los ensayos se encuentran en `implementation/docs/DEVELOPMENT.md`.

Se extrajo el ejecutable del paquete Debian amd64 y se abrió en una pantalla virtual con un perfil vacío. Se comprobó la pantalla de creación del primer cuaderno y la creación de la biblioteca SQLite. Se conservaron las instalaciones existentes del equipo.

| Archivo | SHA-256 |
|---|---|
| `umf-desktop` | `aaedfc4a17bf0f9820c88467cbf382379b6c7b94e0331d7348eab5b76fafa903` |
| `U-MindFlow_0.15.0_amd64.deb` | `3cfa4eb20063359c2bb9f55a334e1fa92bdbc5e3adde96b2037b8a6b382cad84` |
| `sources.sha256` de 218 archivos de implementación | `da6c959c12c8c255e14edee3f793e60f63f52bbb590fb8f55df24c9ac7367763` |

Para cotejar las fuentes, ejecutar `sha256sum --check --quiet target/composer/sources.sha256` desde la raíz de implementación.
