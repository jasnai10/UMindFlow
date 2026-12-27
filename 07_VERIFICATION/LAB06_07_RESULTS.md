# LAB-06 y LAB-07 · Asistencia y mapa

El 22 de diciembre de 2026 se probó el escritorio experimental 0.4.0 en Ubuntu 24.04 x86_64 con datos sintéticos. Conforme al [alcance de la primera entrega](../02_REQUIREMENTS/management/INITIAL_RELEASE_SCOPE.md), **LAB-06 queda parcialmente verificado** hasta obtener una propuesta real autorizada. **LAB-07 se verificó en el escenario del laboratorio**. La evaluación del aprendizaje y la aceptación integrada siguen abiertas.

## Artefactos

Árbol local de implementación en `main` sobre `41e337442713077ebc15c3e8994964677ad3d9dd`, con archivos modificados y nuevos. En `implementation/target/lab07/` se conservan el inventario de 71 entradas, el paquete, el ejecutable extraído y nueve capturas, incluidas `assistance.png` y `map.png`. El directorio está excluido de Git.

| Elemento | SHA-256 |
|---|---|
| Inventario `sources.sha256` | `62bee1b83f5975aaa27f11dadfb9d8f82a7782525a093b71807c379e901c9943` |
| Paquete `U-MindFlow_0.4.0_amd64.deb` | `f35180a44d1bcf4eccd4273246a5f9658eecf7948c420be8429ffd935004b489` |
| Ejecutable `umf-desktop` | `ff8b3399d658f7599614db4e2d83c1ee6489a00a0d46b51e54a753f4b978227c` |
| Ejecutable temporal con `native-test` | `216f1b07641206d9c07c3ffd465346234940298733890e59432fed1cbe772ba2` |

## LAB-06

| Actividad | Evidencia y resultado |
|---|---|
| Sustitución y contexto | Se seleccionó una palabra en R10. Se verificaron el permiso, su invalidación al cambiar la instrucción y el bloqueo del envío sin clave. La ventana de prueba recibió una variable ficticia sin realizar envíos. El núcleo rechazó texto, posición o base incompatibles, exceso de longitud, falta de permiso y un campo ajeno de credencial. |
| Adaptadores externos | Se construyeron peticiones y procesaron muestras de los tres formatos de respuesta. No se ejecutaron inferencias externas ni se midieron latencias, facturación, disponibilidad ni calidad de una respuesta real. |
| Fallos | Los casos de respuesta inválida, indisponibilidad y operación incompatible dejaron R10 intacta. Las tres incidencias quedaron identificadas en SQLite al reiniciar. |
| Explicación y propuesta | En Rust se generó una explicación sin propuesta ni revisión. En escritorio la prueba determinista generó una propuesta que el usuario de prueba pudo inspeccionar y aceptar. Se observó R11 tras confirmar, con el sufijo original fuera de la selección. |
| Cancelación, reintento y demora | La cancelación impidió crear una propuesta tardía. Una solicitud interrumpida quedó marcada al reabrir. Repetir una misma solicitud con igual identificador conservó un único registro. Otra respuesta llegó después de una edición y conservó su base. La aplicación directa sobre una cabecera diferente produjo conflicto. |

El perfil usa APIs externas opcionales con clave personal. El equipo conserva edición, versiones y mapa sin necesidad de GPU ni conexión. Las respuestas fijas son solo pruebas. El envío expone al proveedor el fragmento, la instrucción y la acción con la consigna de la aplicación. La cancelación local no garantiza interrumpir el procesamiento o el cobro de una solicitud ya enviada. El historial y los recibos se conservan en SQLite sin cifrado adicional.

**Actualización en 0.6.0.** La recomendación de modelo de este informe es histórica. Para pruebas actuales consultar [la sustitución del modelo y sus límites](LAB08_09_RESULTS.md).

Para el primer ensayo se propuso [OpenAI Responses con GPT-5 mini](https://developers.openai.com/api/docs/models/gpt-5-mini), sujeto a saldo y autorización. Los [créditos de API de Pro](https://developers.openai.com/api/docs/guides/chatgpt-api-credits) exigen elegibilidad y activación en la organización. Las alternativas implementadas son [Claude Haiku 5.5](https://platform.claude.com/docs/en/models/overview) y [Gemini 3.1 Flash-Lite](https://ai.google.dev/gemini-api/docs/models/gemini-3.1-flash-lite). Revisar los [términos de uso de datos por nivel de Gemini](https://ai.google.dev/gemini-api/docs/pricing) antes de un ensayo. La clave de un proyecto administrado requiere protección fuera del cliente distribuido.

## LAB-07

| Actividad | Evidencia y resultado |
|---|---|
| Organizaciones | En un mapa vacío se crearon Física I, Cálculo, Historia de la ciencia y el proyecto Laboratorio de movimiento. El tercer curso permaneció aislado y visible. |
| Elemento compartido | Desplazamiento se vinculó a la sección Movimiento. Dos cursos y el proyecto reutilizaron la identidad. Rapidez se vinculó a otra sección. El lector independiente constató dos elementos y cuatro ubicaciones. |
| Relación explícita | Se guardó una dependencia con justificación entre Rapidez y Desplazamiento. Tras reiniciar se recuperó la relación. En Rust se rechazaron duplicados, extremos ausentes y autorrelaciones. Retirarla conservó los elementos. |
| Reorganización y recuperación | La sección Movimiento cambió de posición en R12. Al reabrir, la búsqueda por contenido devolvió la sección y el mapa la enfocó en su nueva posición. En Rust se cambió también el padre y se comprobó el contenido y el acceso a la revisión original. |
| Administración | Se comprobó desde Rust la edición de una colección, su retirada y recuperación sin borrar ubicaciones. La representación HTML y SVG muestra ubicaciones y una lista navegable de relaciones. |

Cada elemento de este laboratorio se refiere a una sección de un cuaderno guardado. La proyección carga el espacio en memoria. Quedan por evaluar documentos extensos, navegación a gran escala, creación directa de cuadernos dentro de una colección y propagación de consecuencias. Los ensayos aportan evidencia a AC-WK-001 a 006 y AC-AI-001 a 005 dentro de sus límites. AC-AI-006 requiere trabajo posterior de evaluación.

## Comprobación y reproducción

Pasaron formato, compilación, tipos, Clippy, 29 pruebas Rust y 82 pruebas JavaScript, incluidas 66 muestras compartidas. Se omitió deliberadamente `lab06_live_synthetic_proposal`. Para activarla con autorización y una clave personal consultar `implementation/docs/DEVELOPMENT.md`.

Se ejecutaron doce procesos de Tauri en Xvfb con SQLite temporal. Una primera ejecución del recorrido del mapa intentó pulsar un botón aún deshabilitado por el formulario. Tras esperar la habilitación efectiva se verificó el recorrido completo dos veces, incluida la compilación final. El entorno virtual informó de falta de aceleración DRI3. En contenedores aislados se observaron también avisos del bus de accesibilidad. No hubo errores de integridad ni de claves foráneas.

Se instaló el paquete en Ubuntu sin red, con un espacio vacío y en otra ejecución con dos revisiones de 0.3.0. El segundo recorrido comprobó que R3 aparece únicamente en la copia y que la base de origen conserva sus dos revisiones y los mismos bytes. Otra prueba migró propuestas, conciliaciones y resoluciones de SQL v2 a SQL v3. Los documentos se mantienen en v1 y v2 y el sobre IPC en v1.

Desde la raíz de implementación, con cachés e imagen de prueba ya preparadas, se usaron estas comprobaciones.

```bash
export CARGO_TARGET_DIR=/tmp/umf-b00-target CARGO_PROFILE_DEV_DEBUG=0 CARGO_NET_OFFLINE=true
cargo fmt --all --check
cargo check --workspace --locked --offline
cargo clippy --workspace --all-targets --all-features --locked --offline -- -D warnings
cargo test --workspace --locked --offline
(cd apps/desktop && npm run format:check && npm test)
(cd apps/desktop && node --experimental-strip-types --test --test-isolation=none scripts/*.test.mjs)
(cd apps/desktop && npm run tauri build -- --debug --features native-test --no-bundle)
GDK_BACKEND=x11 WEBKIT_DISABLE_DMABUF_RENDERER=1 xvfb-run -a python3 tests/native.py "$CARGO_TARGET_DIR/debug/umf-desktop"
(cd apps/desktop && npm run tauri build -- --bundles deb)
package="$CARGO_TARGET_DIR/release/bundle/deb/U-MindFlow_0.4.0_amd64.deb"
sh tests/ubuntu/installed.sh "$package"
sh tests/ubuntu/installed.sh "$package" target/lab05/umf-desktop
sha256sum --check --quiet target/lab07/sources.sha256
```
