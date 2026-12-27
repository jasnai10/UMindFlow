# LAB-04 y LAB-05 · Integración selectiva y conflictos

El 22 de diciembre de 2026 Codex verificó en Ubuntu 24.04 x86_64 las actividades de [LAB-04 y LAB-05](../03_ARCHITECTURE/decisions/ARCHITECTURE_VALIDATION.md) sobre el cuaderno experimental 0.3.0. Se usaron datos sintéticos, propuestas manuales y respuestas locales reproducibles entregadas a demanda. Se conserva la distinción entre la edición de un documento y la evidencia sobre el aprendizaje. El proveedor externo y la evaluación educativa quedan pendientes.

## Artefactos

El árbol de trabajo de la implementación se encuentra en `main` sobre `41e337442713077ebc15c3e8994964677ad3d9dd` con modificaciones locales y archivos nuevos. La identificación incluye las 60 entradas de compilación y pruebas. El entorno conserva las versiones de [LAB-03](LAB03_RESULTS.md). Se usa el [perfil ampliado](../04_DESIGN/README.md) con el sobre IPC v1, documentos v1 y v2 y SQLite 3.55.0 con esquema SQL v2.

| Elemento | SHA-256 |
|---|---|
| Inventario `sources.sha256` | `c2db9c1412428a29ff9a227a83512ac41ee575dfef9e12116ac6fbe560cdaac5` |
| Paquete `U-MindFlow_0.3.0_amd64.deb` | `908e8ad3be1bb8f3574afd1537bbfc400001b3174413a61826b969f3b16f0289` |
| Ejecutable incluido `umf-desktop` | `6a1734c71a1be6c2b8e69c799322115aae89c8b44da8b20717255b1bf6ff2d15` |
| Ejecutable temporal con `native-test` | `baa9ad6d30fce4c162f0b37da57b1016b709c747e6d514afc0e5eb905f658b73` |

La carpeta local `implementation/target/lab05/` conserva los tres primeros elementos y las capturas `notebook.png`, `comparison.png`, `editor.png`, `outline.png`, `index.png`, `proposal.png` y `conflict.png`. Git excluye este directorio. Limpiar artefactos puede eliminarlo.

## Resultados

| Caso | Acción y observación |
|---|---|
| Formato e índice | En un párrafo se seleccionó el título, se aplicó negrita y se convirtieron otras dos líneas en una lista. Enter continuó las viñetas y permitió salir. Se plegó y desplegó una rama de la vista de solo índice y se comprobó el foco al navegar a la subsección. |
| LAB-04, selección y edición | En R5 del cuaderno sintético de mecánica se propusieron dos reemplazos y retirar una fórmula. Se aceptó el primero, se integró el segundo con texto propio y se rechazó retirar la fórmula. La vista previa completa correspondió a R6. |
| LAB-04, procedencia | Tras reiniciar se consultaron desde R6 la base, los tres cambios y sus decisiones. En una prueba independiente se recuperó la versión anterior, se leyó la integrada y se comprobó la conservación del ejemplo rechazando su retirada. |
| LAB-04, rechazo y dependencias | Rechazar todo y cancelar una solicitud conservaron la cabecera. Una respuesta posterior a la cancelación fue rechazada. Se comprobaron ciclos, dependencias ausentes o rechazadas, selecciones incompletas, repetidas o ajenas y referencias de otro cuaderno. |
| LAB-04, atomicidad | Se terminó el proceso antes y después de insertar la revisión, antes de confirmar y después de la confirmación. En los tres primeros cortes quedaron la revisión previa y la propuesta pendiente. Tras el último se recuperaron revisión, resolución y recibo. Repetir la operación conservó un único efecto. |
| LAB-05, Fourier | En Rust se solicitó una respuesta sobre R12 y se creó R13 manualmente. El intento directo con la cabecera actual devolvió `REVISION_CONFLICT`. La conciliación produjo una vista previa sobre R13 y R14 se confirmó como hija de R13. Permanecieron accesibles la fórmula original, el texto manual y el ejemplo. La corrección del signo corresponde al caso controlado de retraso con convención directa negativa. |
| LAB-05, segundo cambio durante la conciliación | En la ventana se solicitó sobre R6, se guardó R7 y se recibió tras reiniciar. Se mostraron base, vigente y propuesta. Una escritura entre la vista previa y la confirmación creó R8. Se invalidó la conciliación, se conservó el ajuste manual y se exigió revisar R8. R9 conservó el título concurrente y la edición elegida. Después de otro reinicio se rechazó una propuesta completa sin generar revisión y se restauró R7 como R10. |
| LAB-05, exclusión | Dos solicitudes concurrentes de la misma sesión, integración y edición, partieron de la misma base. Solo una confirmó. Se rechazaron una conciliación con texto modificado, una conciliación antigua con cabecera sustituida y el intento de aplicar un cambio a un bloque retirado. |
| Distribución | Se instaló el paquete en dos contenedores Ubuntu sin red. En uno se creó y reabrió un cuaderno. En el otro, 0.2.0 creó dos revisiones y 0.3.0 migró una copia y guardó una tercera. El original conservó sus dos revisiones, cabecera y archivo principal idéntico. En ambos casos se comprobó Ctrl+B desde el teclado y se verificó el texto marcado en SQLite y en Descargas. |

Pasaron 23 pruebas Rust y 70 casos del cliente, incluidos 54 ejemplos estructurales compartidos con Rust, 37 válidos y 17 inválidos. Pasaron los controles de formato, Clippy, tipos generados, TypeScript, Vite y ambas construcciones Tauri. Los nueve procesos de escritorio finalizaron el recorrido. El lector SQLite independiente confirmó las referencias y las decisiones, `integrity_check` correcto y ninguna fila en `foreign_key_check`. Xvfb informó de la falta de DRI3 y los contenedores de la ausencia de AT-SPI. No se evaluó accesibilidad con tecnologías asistivas.

## Reproducción

Desde la raíz de implementación, con dependencias instaladas, caché Cargo preparada, la imagen local de Ubuntu y el ejecutable de LAB-03 identificado en el informe anterior. Ver `docs/DEVELOPMENT.md` para los prerrequisitos y las capturas opcionales.

```bash
export CARGO_TARGET_DIR="$PWD/target" CARGO_NET_OFFLINE=true CARGO_PROFILE_DEV_DEBUG=0
cargo fmt --all --check
cargo check --workspace --locked --offline
cargo clippy --workspace --all-targets --all-features --locked --offline -- -D warnings
cargo test --workspace --locked --offline -- --nocapture
(cd apps/desktop && npm run format:check && npm test)
(cd apps/desktop && npm run tauri build -- --debug --features native-test --no-bundle)
GDK_BACKEND=x11 WEBKIT_DISABLE_DMABUF_RENDERER=1 xvfb-run -a python3 tests/native.py "$CARGO_TARGET_DIR/debug/umf-desktop"
(cd apps/desktop && npm run tauri build -- --bundles deb)
package="$CARGO_TARGET_DIR/release/bundle/deb/U-MindFlow_0.3.0_amd64.deb"
sh tests/ubuntu/installed.sh "$package"
sh tests/ubuntu/installed.sh "$package" target/lab03/umf-desktop
```

Con el inventario local se puede verificar el árbol utilizado mediante `sha256sum --check --quiet target/lab05/sources.sha256`.

## Límites y continuidad

Se comprobaron reemplazos y retiradas en un máximo admitido de 32 bloques distintos, con límite de 1 MiB por solicitud. Las propuestas quedan guardadas. La selección interactiva y los borradores del editor se mantienen en memoria. Una conciliación registra las decisiones examinadas en SQLite antes de confirmar la revisión. Una confirmación posterior vuelve a validarlas. No hay fusión semántica automática ni traslado de evidencia entre bloques.

La evidencia contribuye a los criterios de [cuaderno y versionado](../02_REQUIREMENTS/functional/NOTEBOOK_AND_VERSIONING.md) y a REL-008 a REL-011. La procedencia registrada corresponde a pruebas locales y aportaciones manuales. Falta verificar AC-NV-006 con un proveedor efectivo. Se mantienen abiertos LAB-06, LAB-07, la recuperación independiente, la prueba de volumen y la aceptación integrada de las seis capacidades.
