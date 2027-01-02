# Carpetas opcionales en la biblioteca de 0.11.0

El 23 de diciembre de 2026 se comprobó [REQ-0320 y AC-SW-19](../02_REQUIREMENTS/functional/SCIENTIFIC_WORKSPACE.md) con datos sintéticos y directorios temporales. La [biblioteca](../04_DESIGN/WRITING_PROFILES.md) admite carpetas anidadas de nombre libre. Cada cuaderno puede ocupar una ubicación o quedar en la raíz. El mapa mantiene sus propias clasificaciones, incluso cuando hay varias. Se conserva el [informe anterior](TREE_RESULTS.md).

## Recorrido en la aplicación

`tests/folders.py` lanzó dos procesos de Tauri y WebKit en Xvfb. El primero creó y reorganizó la biblioteca. El segundo reabrió la base y recuperó el borrador. Un lector independiente de SQLite comprobó cuatro carpetas, cuatro cuadernos y ninguna colección académica, así como la integridad de la base y las claves foráneas.

| Interacción | Resultado observado |
|---|---|
| Crear «Probabilidades» sin elegir ubicación | Se pudo escribir directamente. El cuaderno permaneció en la raíz tras reabrir. |
| Renombrar «Ciencias» a «Física» y colocar dentro «Electromagnetismo» | Se mostró la ruta «Física / Electromagnetismo». La carpeta vacía «Mecánica» quedó como hermana de «Electromagnetismo». |
| Crear los cuadernos «Electrostática» y «Magnetostática» en «Electromagnetismo» | Ambos aparecieron directamente bajo la carpeta. «Ley de Gauss» y «Potencial eléctrico» quedaron como divisiones de «Electrostática». |
| Mover «Electrostática» a la raíz mientras se escribía y devolverla a su carpeta | El texto se mantuvo en el editor y se recuperó al reiniciar desde «Ley de Gauss». |
| Crear «Sexto ciclo» y el cuaderno «Ciberseguridad» en su interior | Se pudo usar un criterio temporal y guardar directamente el cuaderno en la carpeta. |
| Eliminar «Temporal» y organizar «Física» | Se pidió confirmar el borrado de la carpeta vacía. En «Física» se excluyeron la propia carpeta y sus descendientes de los destinos y se ocultó el borrado por tener contenido. |

## Persistencia y actualización

Las pruebas de `crates/umf-application/src/folder_tests.rs` comprobaron el traslado de una rama con contenido, la conservación del mapa y de las revisiones, la reapertura y la restauración desde copia. También comprobaron reintentos, conflictos, nombres repetidos en una misma ubicación, destinos inexistentes, ciclos y el rechazo de borrar carpetas ocupadas.

La copia de prueba desde SQL v7 agrupó los cuadernos «Electromagnetismo» y «Electrostática» en la carpeta «Electromagnetismo». Los otros dos quedaron en la raíz, uno con varias clasificaciones y el otro sin compañeros con una única clasificación en la misma colección. Se conservaron los cinco vínculos del mapa. Fue posible trasladar la carpeta completa bajo «Física». El archivo original permaneció idéntico byte a byte.

La distribución se instaló en tres contenedores Ubuntu sin red. Pasaron la instalación limpia y las actualizaciones desde 0.10.1 (`folio`) y 0.9.0 (`library`). Se verificaron la exportación Markdown, la integridad y las referencias. En ambas actualizaciones se conservaron R1 y R2 en el origen y se añadió R3 solo en `shelves`. Las dos bases evolucionan de forma independiente desde la primera copia. Consultar la [guía de actualización](../09_OPERATIONS/ENGINEERING_ENVIRONMENT.md).

## Regresión y artefactos

- Pasaron 55 pruebas Rust y 173 del cliente, incluidas las 128 muestras del contrato. Se omitió la prueba de inferencia de pago. Se comprobaron el formato, Clippy, los tipos generados y la compilación de distribución.
- Además de los dos procesos de carpetas, pasaron cuatro de biblioteca, dos de perfiles de escritura y catorce del recorrido general. Se ejercitaron las divisiones, la edición, la publicación, el mapa y la recuperación.
- Se completó una ejecución de depuración de S1 y otra de S2 como comprobación funcional. Estas muestras son insuficientes para estimar percentiles de rendimiento.

El directorio local `implementation/target/shelves/` contiene el paquete, el ejecutable extraído, el manifiesto y las capturas `folders.png`, `subfolder.png` y `create.png`. Desde `implementation/` se comprueba el manifiesto con `sha256sum --check --quiet target/shelves/sources.sha256`.

| Archivo | SHA-256 |
|---|---|
| `U-MindFlow_0.11.0_amd64.deb` | `90b69531ed9dc881fe509ccba1cecfe44dd51db7f1e205c1dc121457b3fa1c0b` |
| `umf-desktop` | `fa9fc620110af047c4e6a5368258c75bd45a361186bbc69b55891f143eb40053` |
| `sources.sha256` con 154 entradas | `4cb98ef1c5409ef018241f008f4bf41d840574e24cc2cb0048ee8f0eb815df75` |

## Límites

Los traslados se realizan mediante un selector de destino. Quedan fuera de esta versión el arrastre y un historial propio de movimientos de carpetas. Las revisiones de contenido son independientes de la ubicación actual. Queda por observar con estudiantes si distinguen con facilidad los controles para crear subcarpetas, cuadernos y divisiones.
