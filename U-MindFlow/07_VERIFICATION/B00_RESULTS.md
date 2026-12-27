# B00 · Escritorio, historial y recuperación local

El 22 de diciembre de 2026 el agente de desarrollo Codex ejecutó los [16 casos de B00](README.md) con datos sintéticos. Los 16 superaron las comprobaciones descritas abajo. Se puede continuar el laboratorio de edición sobre esta base. La decisión se limita a Ubuntu 24.04 x86_64 y al modelo de párrafos de B00. Los ADR siguen propuestos.

## Configuración examinada

- La implementación procede del árbol de trabajo de `main` sobre `41e337442713077ebc15c3e8994964677ad3d9dd`. El commit inicial por sí solo no contiene estos cambios. El inventario de las 43 entradas de compilación y pruebas tiene SHA-256 `b866d06bf0f14c53e62732748df22674a7882db62e0840bf7dc432b327e2d4a8`.
- Ubuntu 24.04.5 x86_64, GTK 3.24.41, WebKitGTK y JavaScriptCoreGTK 2.52.6, libsoup 3.4.4. Rust y Cargo 1.98.1, Node 24.13.1, npm 11.8.0, Tauri 2.13.1. X11 virtual con Xvfb. Espacio temporal por ensayo.
- IPC B00 v1, documento v1 y almacenamiento v1 mediante `migrations/001_lab.sql`. El núcleo comprobó SQLite 3.55.0, claves foráneas activas, WAL y sincronización FULL. El lector externo usó Python 3.12.3 con SQLite 3.45.1.
- La versión instrumentada de escritorio tiene SHA-256 `62983f9fb0f7e90893a10b73105e27ccbdadcb4dfa65d52538d53530d7c5fe9a`. Se usó exclusivamente con `tests/native.py`.
- El paquete Ubuntu `U-MindFlow_0.1.0_amd64.deb` tiene SHA-256 `a08e95b6c750f7a12c8ccdee86247e35351afc7da994fcc04a8d777a06c65869` y el ejecutable incluido `5218c7c3d2ccc7efb7e51df2d863399d3e3a84248a3d45dc8d18a01d2f70902e`. La imagen local `umf-b00-runtime:local` usada para instalarlo tiene identificador `sha256:f8d9849ce2e480087c6bd25c838d9eee8ea7e601986d3fd6787d88e6577a9b02`. La etiqueta de Ubuntu y los paquetes del Dockerfile pueden evolucionar.
- El directorio local `implementation/target/b00/` conserva el paquete, su ejecutable, `notebook.png`, `comparison.png` y `sources.sha256`. Queda excluido de Git y puede desaparecer al limpiar artefactos.

## Reproducción

Desde `implementation/`, seguir `docs/DEVELOPMENT.md`. Los comandos siguientes suponen dependencias en caché, cliente instalado mediante npm, imagen ya preparada y usuario sin privilegios para las pruebas Rust. La ejecución utilizó un directorio de compilación temporal. Para repetirla en el proyecto se puede emplear el directorio de compilación habitual.

```bash
export CARGO_TARGET_DIR="$PWD/target" CARGO_NET_OFFLINE=true CARGO_PROFILE_DEV_DEBUG=0
cargo fmt --all --check
cargo check --workspace --locked --offline
cargo clippy --workspace --locked --offline --all-targets --all-features -- -D warnings
cargo test --workspace --locked --offline -- --nocapture
(cd apps/desktop && npm test && npm run format:check && npm run build)
(cd apps/desktop && npm run tauri build -- --debug --features native-test --no-bundle)
GDK_BACKEND=x11 WEBKIT_DISABLE_DMABUF_RENDERER=1 xvfb-run -a python3 tests/native.py "$CARGO_TARGET_DIR/debug/umf-desktop"
(cd apps/desktop && npm run tauri build -- --bundles deb)
sh tests/ubuntu/installed.sh "$CARGO_TARGET_DIR/release/bundle/deb/U-MindFlow_0.1.0_amd64.deb"
git ls-files --cached --others --exclude-standard -z -- .cargo Cargo.toml Cargo.lock rustfmt.toml apps contracts/schemas contracts/fixtures crates migrations tests | LC_ALL=C sort -z | xargs -0 sha256sum | sha256sum
```

Las pruebas de Rust suman 13 casos, diez de aplicación y uno por cada componente de dominio, almacenamiento y contratos. Ambos consumidores validaron 32 muestras, 24 válidas y 8 inválidas. El cliente superó además cinco pruebas de comparación. El formato, Clippy, los tipos generados, TypeScript estricto, Vite y las dos construcciones Tauri finalizaron correctamente.

## Observaciones por criterio

Los nombres R1 a R5 son alias locales a cada ensayo. El núcleo construye N con Definición, Ejemplo y un párrafo, mueve Ejemplo y edita el párrafo. Los fallos de almacenamiento emplean copias cerradas independientes. La prueba visual utiliza tres procesos consecutivos sobre un único espacio temporal para observar el reinicio. El ensayo de instalación comienza en otro espacio vacío.

| Caso | Comprobación | Resultado observado |
|---|---|---|
| B00-01 | Inicio del paquete sin red | Ventana utilizable en el contenedor con `--network none`. Se pudo crear y editar sin Vite. |
| B00-02 | IPC y rechazo de versión | Apertura v1 correcta. La ventana recibió `INCOMPATIBLE_SCHEMA` para v2. Un solo recibo de apertura tras el primer proceso. |
| B00-03 | Confirmar desde base nula y reabrir | Una raíz sin padre, misma cabecera R1, identidad y texto recuperados. |
| B00-04 | Reordenar y rechazar un ciclo | Ambas secciones conservaron sus identificadores al invertir el orden. El núcleo rechazó el autoparentesco en copia R3 y el dominio rechazó un descendiente. |
| B00-05 | Leer la cadena sin modificarla | R1 con el texto inicial, R2 con el nuevo orden, R3 con el párrafo revisado. Padres nulo, R1 y R2. La cabecera siguió en R3. |
| B00-06 | Recuperar R1 y regresar a R3 | R4 hija de R3 con fuente R1. R5 hija de R4 con fuente R3. R4 continúa consultable. |
| B00-07 | Permisos y escritura interrumpida | Errores `read_only` y `update_head`. El disparador abortó el cambio de cabecera sin añadir revisión ni recibo. La edición sobrevivió al error y a cancelar el cierre. |
| B00-08 | Respuesta perdida y reutilización | Tras reabrir, repetir la solicitud devolvió el resultado guardado. Cuatro revisiones en total. Una variación recibió `REQUEST_ID_REUSED`. |
| B00-09 | Dos ediciones desde R3 | Dos hilos de una sesión partieron de la misma base. Se creó una sola revisión y la segunda solicitud recibió `REVISION_CONFLICT`. En la ventana se reprodujo el conflicto sobre R6 y se conservó el texto perdedor. |
| B00-10 | Editar durante tarea simulada de 10 s | Desde la pulsación se observó ejecución a 313 ms, edición visible a 367 ms, confirmación a 456 ms y fin a 10 274 ms. Se compararon revisiones durante la tarea. Una medición, sin inferir percentiles. |
| B00-11 | Cancelación, resultado tardío y reinicio | El estado cancelado resistió una finalización tardía inyectada. Otra tarea interrumpida apareció como `failed` al reabrir, con R3 intacta. |
| B00-12 | Lector SQLite externo en modo de solo lectura | Coincidieron cuaderno, bloque, tres revisiones, bases, asignaciones y tres recibos de confirmación. Integridad `ok` y cero infracciones de claves foráneas. |
| B00-13 | Instalar y reiniciar | dpkg instaló el paquete sin instrumentación en un contenedor nuevo. Xdotool escribió «Texto», se terminó el proceso y tras reabrir se añadió « recuperado». R2 conservó sección, bloque y padre R1. Integridad correcta en ambos cierres. |
| B00-14 | Terminar procesos con SIGKILL | Antes de insertar, tras insertar y antes de confirmar se recuperaron tres revisiones y cero recibos del intento. Tras confirmar se recuperaron cuatro y un recibo. El reintento mantuvo cuatro. |
| B00-15 | Aislar N y N2 | SQLite rechazó padre, cabecera y fuente de otro cuaderno. El núcleo rechazó también restauración, base y bloque ajenos. Ambas cabeceras intactas. |
| B00-16 | Base obligatoria y versiones futuras | Base omitida produjo `INVALID_INPUT`, base nula obsoleta produjo conflicto. Las copias con almacenamiento v2 o documento v2 devolvieron incompatibilidad y conservaron los bytes del archivo principal. |

## Comparación y correcciones

La comparación cubre REQ-0091, REQ-0092 y REL-006 para el formato ensayado. Se contrastaron R2 y R3, R1 y R3, dos revisiones anteriores y la equivalencia entre R3 y R5. En R6 se añadió una sección con un párrafo. Al invertir la comparación aparecieron como retirados. El recorrido terminó con siete revisiones y siete recibos de confirmación o restauración, incluida la edición concurrente. La comparación preservó el borrador y no creó revisiones.

El primer ensayo de permisos falló al reabrir con `workspace_busy`. El fallo reapareció en una de 15 repeticiones. Se añadió liberación explícita del bloqueo tras cerrar SQLite, incluso en rutas de error. Una prueba reproduce la retención de un descriptor duplicado y comprueba la exclusión de otra instancia. Después pasaron 30 rondas consecutivas de las diez pruebas de aplicación con 12 hilos de prueba. También se corrigió la pérdida del título pendiente de otro cuaderno al guardar una revisión.

## Decisión y límites

Continuar con LAB-03 sobre los mecanismos ensayados de LAB-01 y LAB-02. Conservar las pruebas de identidad, integridad y compatibilidad al extender los bloques. Falta comprobar fidelidad de Markdown y fórmulas, división y fusión con historia, recuperación independiente y volumen. La comparación resalta una franja por párrafo entre el prefijo y el sufijo comunes. No ofrece integración selectiva.

Xvfb emitió avisos de aceleración DRI3 y el contenedor carecía de bus de accesibilidad AT-SPI. Quedan sin comprobar accesibilidad, aceleración física, Wayland nativo y otras plataformas. El paquete se instaló sobre una imagen con bibliotecas de ejecución preparadas. El ensayo no evalúa resolución de dependencias en un equipo vacío. La tarea es simulada, los borradores viven en memoria y los cortes de proceso no prueban resistencia a pérdida eléctrica. Continuar con datos sintéticos. La entrega de seis capacidades, la validación educativa y la adopción tecnológica formal permanecen abiertas.
