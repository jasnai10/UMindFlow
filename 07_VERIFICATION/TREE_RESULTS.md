# Árbol de cuadernos y divisiones en 0.10.1

El 23 de diciembre de 2026 se comprobó la navegación solicitada en [REQ-0326 y AC-SW-17](../02_REQUIREMENTS/functional/SCIENTIFIC_WORKSPACE.md) con datos sintéticos y directorios temporales. La [biblioteca](../04_DESIGN/WRITING_PROFILES.md) distingue una colección de varios libros de un libro con varias divisiones. Se conserva el documento de [0.10.0](FOLIO_RESULTS.md).

## Recorridos en la ventana de escritorio

`tests/library.py` ejecutó cuatro procesos de Tauri y WebKit en Xvfb. El lector SQLite independiente contrastó el número de cuadernos, la revisión compartida, el borrador y la integridad de la base.

| Interacción | Resultado observado |
|---|---|
| Desplegar un curso con dos volúmenes | La carpeta muestra el tipo de colección y la cantidad. En cada libro se ven sus propios separadores. Desplegar otro libro conserva la edición activa. Plegar el actual conserva su selección. |
| Crear divisiones en Electromagnetismo | La primera división del libro vacío toma el nombre «Electrostática». Al añadir «Magnetostática» se ven dos separadores bajo el mismo libro. |
| Añadir divisiones en Probabilidades sin clasificar | Los apuntes previos permanecen en «General». «Variables aleatorias» y «Procesos estocásticos» se muestran debajo del mismo cuaderno. El cambio de nombre se refleja en la rama. |
| Cambiar de cuaderno y reiniciar | El árbol muestra el borrador de Probabilidades y las divisiones confirmadas de Electromagnetismo. Al pulsar «Electrostática» dentro del primer volumen se recupera su propio texto a dos columnas, aunque exista otra «Electrostática». |
| Consultar la primera revisión del primer volumen | La rama presenta la revisión previa a los separadores. Las acciones de creación y edición desaparecen. Al volver a la edición reaparecen sus dos divisiones. Se recuperó además el texto de «Procesos estocásticos» desde el borrador. |

Las capturas `divisions.png` y `collection.png` se tomaron de la ventana de pruebas. La distribución, el ejecutable extraído de ella, las capturas y el manifiesto están en `implementation/target/tree/`, fuera de Git. Desde `implementation/` se verifican las fuentes con `sha256sum --check --quiet target/tree/sources.sha256`. Ver [actualización](../09_OPERATIONS/ENGINEERING_ENVIRONMENT.md).

| Archivo | SHA-256 |
|---|---|
| `U-MindFlow_0.10.1_amd64.deb` | `feb78f28d42ecbd8d19d60d651a114a5449ae4dabac07a52269185ef44b3c9ff` |
| `umf-desktop` | `b5bfb754984d6533d887ed7f68a3db07d301c2706047002b6f4090f5ecec8d3a` |
| `sources.sha256` con 146 entradas | `d93b943120c5b693790cb0f98ec0fe0abc67b6de0ca59aa98bb87e2fc6f8d10c` |

## Regresión y compatibilidad

- Se superaron 52 pruebas Rust y 159 del cliente. Se omitió la prueba de inferencia de pago. Pasaron el formato, Clippy, la comprobación de tipos generados y la compilación de distribución. Las 116 muestras de contrato cubren la extensión opcional de `list_notebooks`. Se comprobó que el árbol omite el texto y la configuración de las divisiones y que la búsqueda del mapa sigue consultando las revisiones confirmadas.
- Además de los cuatro procesos de biblioteca, se completaron los dos de perfiles y los catorce del recorrido general. Se probaron la recuperación, las propuestas, el mapa, la publicación y la ayuda con transporte controlado.
- Se actualizó la preparación de los datos de escala al esquema SQL v7. Un recorrido de comprobación por escenario S1 y S2 abrió el primer libro, editó, guardó, comparó, consultó el mapa y compuso el libro. Dos ejecuciones de depuración no permiten estimar percentiles de rendimiento.
- El paquete de distribución se instaló en tres contenedores Ubuntu sin red. Se comprobó una instalación limpia, el paso de 0.10.0 a 0.10.1 en el mismo `folio/lab.sqlite` y la copia desde 0.9.0 en un espacio nuevo. En ambas transiciones se añadió una tercera revisión y se conservaron los identificadores y las dos revisiones anteriores. Se verificaron el texto exportado, la integridad de SQLite y las claves foráneas.

## Alcance

El plegado dura la sesión. La apertura de un cuaderno desde el título puede comenzar en su división inicial. Los libros históricos conservan sus identidades, referencias y revisiones independientes. No se ha efectuado una conversión de libros a divisiones. Queda por contrastar con estudiantes la identificación de los tres niveles y el uso con tecnologías de asistencia.
