# LAB-03 · Editor científico y continuidad de las revisiones

El 22 de diciembre de 2026 Codex ejecutó el [laboratorio del editor](../03_ARCHITECTURE/decisions/ARCHITECTURE_VALIDATION.md) con datos sintéticos. El prototipo 0.2.0 permitió conservar el contenido científico ensayado y seguir los antecedentes de los párrafos al dividirlos y reunirlos. Se puede iniciar LAB-04 sobre este conjunto de bloques. La aceptación de la entrega y del editor definitivo sigue abierta.

## Identificación

Se utilizó el árbol local de implementación sobre `41e337442713077ebc15c3e8994964677ad3d9dd`, incluidos archivos sin seguimiento. El directorio local `implementation/target/lab03/` queda excluido de Git. Contiene el inventario de 48 entradas de compilación y pruebas, el paquete, el ejecutable extraído de ese paquete y las capturas `notebook.png`, `comparison.png` y `editor.png`. La limpieza de artefactos puede eliminarlos.

| Elemento | SHA-256 |
|---|---|
| `sources.sha256` | `df7ffda577b47acae52a38356da64580454f294bddb04f99a4b2fff3b0a9920f` |
| `U-MindFlow_0.2.0_amd64.deb` | `f7e613973263057f6a7ee04c56cc209620e2629918a0ec99a7313eef59702a49` |
| `umf-desktop` del paquete | `55cf546a8e79b8b83fde0447514fc859cc5c81d60d126a40cac7d8a009384654` |
| Ejecutable temporal con `native-test` | `22e36850e84e52fb28cd362b0ff6b7ae4a74faa3c6d896808b870e5e9643f838` |

Se conservó el [entorno de B00](B00_RESULTS.md) en Ubuntu 24.04 x86_64, Tauri 2.13.1, WebKitGTK 2.52.6, Xvfb y SQLite integrado 3.55.0. Se añadió KaTeX 0.19.1 empaquetado localmente. El [perfil de diseño](../04_DESIGN/README.md) distingue IPC v1 ampliado, almacenamiento v1 y documentos v1 y v2.

## Resultados observados

| Prueba | Observación |
|---|---|
| Contratos, dominio, persistencia y aplicación | 16 pruebas Rust superadas. Rust y Ajv coincidieron en 38 muestras, 27 válidas y 11 inválidas. El cliente superó esas 38 pruebas, 5 de comparación y 7 de edición. Formato, Clippy, generación de tipos, TypeScript y ambas construcciones Tauri correctos. |
| Crear y ordenar | Se crearon secciones y subsecciones. Se verificó el recorrido con tres niveles, reordenación de hermanos y conservación de las referencias al padre. Se comprobó el cambio de nombre y el orden de los bloques. |
| Fórmulas y bloques | El cuaderno sintético de mecánica mostró una expresión en línea y una fracción en MathML. Se conservó la fuente de una ecuación inválida. Tras corregirla, guardar y reabrir se recuperaron jerarquía, expresión, título y lista. |
| Dividir y combinar | Una división produjo dos identificadores con el mismo antecedente. Después de reiniciar, la unión creó otro con los dos anteriores. El texto original se recuperó exactamente. Se probaron caracteres suplementarios, posición inválida, orden incorrecto y rechazo atómico. |
| Comparar y recuperar | Se comprobaron cambio de tipo y nivel con texto idéntico, orden, altas, bajas y edición separada del historial. Restaurar la primera revisión de mecánica como cuarta reprodujo sus secciones y bloques. |
| Intercambiar Markdown | La conversión de ida y vuelta preservó tipos, jerarquía, orden, listas, párrafos ambiguos y fuente LaTeX. Un archivo incompleto dejó intacta la edición. La importación válida pudo deshacerse y rehacerse. Python leyó el archivo exportado por el editor. El paquete instalado también escribió en Descargas. |
| Regresión de escritorio | Cinco procesos Tauri sucesivos sobre una base temporal. Se conservaron las revisiones ante el fallo de escritura y la interrupción de tarea. En una ejecución la tarea comenzó a los 284 ms, la edición fue visible a los 333 ms, se confirmó a los 372 ms y la tarea terminó a los 10 125 ms. Son observaciones de una ejecución. |
| Paquete instalado | En un contenedor Ubuntu sin red, dpkg instaló el paquete y un usuario sin privilegios creó, reabrió y amplió un párrafo. Se verificaron identidad, parentesco, contenido e integridad. |
| Transición desde 0.1.0 | En otro contenedor, el ejecutable de B00 creó R1 y R2. El paquete 0.2.0 recuperó ambas y guardó R3 solo en su copia. El archivo principal de B00 coincidió byte a byte y conservó R2 como cabecera. En pruebas separadas se rechazaron una base ocupada y una versión futura antes de publicar la copia. |

Las comprobaciones independientes de SQLite devolvieron `integrity_check = ok` y ninguna fila en `foreign_key_check`. Xvfb informó de la falta de aceleración DRI3 y el contenedor de la ausencia del bus AT-SPI. Las pruebas funcionales finalizaron correctamente. La accesibilidad sigue pendiente de evaluación.

## Reproducción

Desde `implementation/`, seguir `docs/DEVELOPMENT.md`. Estas órdenes suponen dependencias en caché, cliente instalado mediante npm, imagen local preparada, Xvfb e ImageMagick disponibles. Las pruebas de Rust requieren un usuario sin privilegios. Para la última orden conservar el ejecutable de [B00](B00_RESULTS.md).

```bash
export CARGO_TARGET_DIR="$PWD/target" CARGO_NET_OFFLINE=true CARGO_PROFILE_DEV_DEBUG=0
cargo fmt --all --check
cargo check --workspace --locked --offline
cargo clippy --workspace --all-targets --all-features --locked --offline -- -D warnings
cargo test --workspace --locked --offline -- --nocapture
(cd apps/desktop && npm run format:check && npm test)
(cd apps/desktop && npm run tauri build -- --debug --features native-test --no-bundle)
GDK_BACKEND=x11 WEBKIT_DISABLE_DMABUF_RENDERER=1 xvfb-run -a python3 tests/native.py "$CARGO_TARGET_DIR/debug/umf-desktop" /tmp/umf-notebook.png /tmp/umf-comparison.png /tmp/umf-editor.png
(cd apps/desktop && npm run tauri build -- --bundles deb)
package="$CARGO_TARGET_DIR/release/bundle/deb/U-MindFlow_0.2.0_amd64.deb"
sh tests/ubuntu/installed.sh "$package"
sh tests/ubuntu/installed.sh "$package" target/b00/umf-desktop
```

Para comparar el inventario ejecutar `sha256sum --check --quiet target/lab03/sources.sha256` desde la raíz de implementación. La huella identifica las entradas locales utilizadas. Las versiones de las herramientas y la imagen de ejecución pueden cambiar.

## Alcance y límites

- La evidencia contribuye a REL-002 a REL-006 y al intercambio básico. El traslado de una sección entre padres desde la interfaz, la creación de cursos y el recorrido de las seis capacidades siguen pendientes.
- Guardar y cerrar 0.1.0 antes de la primera apertura de 0.2.0. La copia inicial conserva el historial confirmado. Los espacios posteriores son independientes. Deshacer y rehacer operan en memoria. Un cierre forzado puede perder un borrador.
- La división y unión se limitan a párrafos. El editor de bloques usa React y KaTeX. Quedan por evaluar otras soluciones de edición y documentos extensos.
- Markdown conserva el subconjunto descrito en el perfil. Los comentarios propios permiten recuperar jerarquía y párrafos literales. La importación crea identidades nuevas. La exportación admite hasta 16 MiB, mientras que importar requiere hasta 1 MiB y una confirmación de hasta 512 cambios y 1 MiB. El archivo de texto carece de historia.
- La transición ensayada entre ejecutables no cubre una migración del esquema SQL, cortes eléctricos, restauración independiente, otros sistemas operativos ni eficacia educativa. La [secuencia experimental](../05_ROADMAP/README.md) mantiene abiertos LAB-06 y LAB-07 en paralelo a la integración selectiva.
