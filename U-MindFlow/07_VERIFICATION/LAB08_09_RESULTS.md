# Consecuencias y comprobación de respuestas en 0.6.0

**22 de diciembre de 2026 · Ubuntu 24.04 amd64 · Datos sintéticos**

Se implementaron y ejecutaron los recorridos locales de [LAB-08 y LAB-09](../03_ARCHITECTURE/decisions/ARCHITECTURE_VALIDATION.md). La corrección completa de LAB-09 utilizó una respuesta controlada en la frontera del proveedor. La prueba de una inferencia externa efectiva sigue abierta en LAB-06. Los resultados técnicos no acreditan la comprensión de una persona ni la eficacia educativa del sistema.

Véanse la [memoria](../000_UMindFlow_v0.4.md) §§21, 25, 81 y B05, la [trazabilidad](../02_REQUIREMENTS/management/REQUIREMENTS_TRACEABILITY.md), el [diseño de escritorio](../04_DESIGN/README.md) y el [registro de sistemas](../06_SYSTEMS/README.md). El sistema de créditos y la colaboración simultánea permanecen sin implementar. [DEC-0017](../00_GOVERNANCE/DECISION_LOG.md) reserva su posible reconsideración para el final de todo el trabajo restante.

## LAB-08 · Consecuencias

**REL-023, REQ-0117 a 0119, UC-0012 y JRN-005.** La unidad ensayada es una sección vinculada al mapa. El origen es un cambio entre revisiones contiguas del mismo cuaderno. Se comparan contenido, título, posición relativa, aparición y retirada. El recorrido consulta las relaciones vigentes en el momento del análisis. Una consulta repetida no crea un aviso, una revisión del documento ni una valoración de aprendizaje.

| Comprobación | Observación |
|---|---|
| Diamante y ciclo | Se prepararon A y B a partir de P, C a partir de A y B, y P a partir de C. Al modificar P se obtuvieron A, B y C una vez cada uno. P quedó fuera. C mostró dos pasos y una ruta mínima reproducible. |
| Exclusiones | La analogía, la cita fijada a una revisión y el elemento excluido quedaron fuera. La referencia vigente apareció aparte. Un extremo oculto dejó de aparecer también en el historial de rutas. Una referencia fijada a la revisión de otro cuaderno fue rechazada. |
| Límites | Profundidad 1 y cupo 2, aplicados por separado, devolvieron dos candidatos con truncamiento. Profundidad 2 y cupo 3 devolvieron los tres sin truncar. Profundidad o cupo cero devolvieron una lista vacía truncada. Se rechazó el límite negativo. |
| Integridad | La consulta repetida y la cancelación inducida en el recorrido conservaron el número de recibos y decisiones. Una sección sin cambio y las revisiones ajenas se rechazaron. La inserción de otro hermano por sí sola no cuenta como movimiento. |
| Decisiones | Se marcó C, se repitió la petición sin duplicar el registro y se descartó un caso directo. Retirar una arista cambió el siguiente recorrido. Se rechazó la confirmación por el camino retirado y la explicación original se recuperó después de reabrir. Otra prueba completó una revisión entre dos cuadernos sin modificar el destino. |
| Ventana de escritorio | En el cuaderno sintético Mecánica, la modificación de Desplazamiento entre R10 y R11 permitió marcar Rapidez. El proceso siguiente recuperó la decisión guardada y la relación. |

El filtro de visibilidad opera en el espacio personal. El mapa editable conserva los elementos excluidos. No se ensayaron permisos multiusuario. El contrato limita la lectura a lotes de 64 aristas, 12 niveles, 250 candidatos y 250 referencias. Las rutas históricas se conservan aunque una retirada impida confirmar esa misma ruta de nuevo. La interfaz ofrece una explicación por candidato. Detectar cambios conceptuales implícitos, medir la escala y reconstruir todo el grafo histórico quedan fuera de este ensayo.

## LAB-09 · Evidencia independiente

**REL-014 a 017, REQ-0136 a 0144, 0149 a 0153, 0158 a 0165 y 0216 a 0220.** Se comprobaron los casos de [aprendizaje y valoración](../02_REQUIREMENTS/functional/LEARNING_AND_ASSESSMENT.md) bajo las condiciones siguientes.

| Caso | Resultado observado |
|---|---|
| AC-LA-001 | Al sustituir por completo un párrafo mediante una propuesta controlada con procedencia de IA, el perfil se mantuvo vacío antes y después de aceptar. Solo iniciar una actividad creó un intento. |
| AC-LA-002 | El inicio fijó sección, revisión, consigna, versión y criterio sin incluir la solución. Se conservaron la respuesta, su explicación, la fecha anterior declarada y los momentos de registro. Una restauración documental posterior conservó el intento y sus valoraciones. |
| AC-LA-003 | En Fourier quedó registrado +1 antes de pedir una pista y −1 en el envío posterior. La primera respuesta discrepa con la convención fijada. La final coincide tras recibir una pista. La misma petición repetida no duplicó la entrega. |
| AC-LA-004 | Un cierre sin envío mantuvo el historial sin calificar como error la ausencia de respuesta. Otra prueba reabrió el intento antes de finalizarlo. |
| AC-LA-005 | Una expresión numérica ambigua, un texto libre o la falta de respuesta anterior a la solución dieron información insuficiente en el criterio respectivo. Se ensayó una autoevaluación razonada con procedencia separada. |
| AC-LA-006 | La ficha identifica el criterio, la versión, la evidencia utilizada, el alcance de la regla y la asistencia entregada. Se pudo guardar una objeción sin modificar la valoración. |
| AC-LA-007 | Con −8 V frente a −12 V, el criterio de resultado y el criterio de signo produjeron discrepancia y coincidencia respectivamente. Ambos señalaron el mismo envío y conservaron el original. |
| Conflictos y fallos | Un intento de otro cuaderno, una fecha futura y una cantidad de pasos obsoleta fueron rechazados. Al fallar la inserción de la pista se revirtió también el registro previo de esa misma operación. El intento y sus pasos rechazaron modificaciones directas de prueba. |
| Ventana de escritorio | En Electromagnetismo se escribió 12 V, se canceló el cierre de un borrador y se pidió una pista. Tras reiniciar se recuperaron respuesta y pista. Se envió −12 V con razonamiento y se consultaron tres valoraciones. SQLite confirmó el orden de los seis pasos. |

Los cuatro ejercicios fijos cubren potencial, retardo de Fourier en Hz, frecuencia angular y unidades. El campo numérico admite un decimal simple sin unidades. Las reglas contrastan exactamente los valores pedidos para esos enunciados. El razonamiento libre se conserva sin atribución automática de validez. La opción de pregunta propia ofrece una pista general y autoevaluación. La entrega de ayuda y el uso declarado son distintos. No se observa el uso de recursos externos. Una regla no determina la causa de una discrepancia.

## Proveedor y privacidad

La versión anterior agrupaba HTTP 400, 404 y 422 bajo un solo mensaje. El [registro de retiros de OpenAI](https://developers.openai.com/api/docs/deprecations) sitúa el de `gpt-5-mini` el 11 de diciembre de 2026. Es una explicación plausible para el fallo comunicado. La captura no contenía el estado HTTP ni el código devuelto.

El adaptador de 0.6.0 usa [GPT-5.4 nano](https://developers.openai.com/api/docs/models/gpt-5.4-nano) para fragmentos breves, `reasoning.effort=none` y formato estricto. Se contrastaron la construcción de la petición y [categorías de error](https://developers.openai.com/api/docs/guides/error-codes) mediante ejemplos locales. Se conserva una categoría controlada, sin el cuerpo HTTP de error. La disponibilidad efectiva del modelo para una organización queda por comprobar. No se envió una consulta real ni se utilizó una clave personal.

## Ejecución y artefactos

- Rust pasó comprobación de formato, compilación, Clippy con advertencias como errores y 41 pruebas. Se omitió exclusivamente la prueba remota de LAB-06.
- El cliente pasó generación y contraste del contrato, TypeScript, Prettier, Vite y 113 pruebas de Node contadas sin aislamiento por archivo. Los validadores procesaron 89 muestras compartidas, 62 válidas y 27 inválidas.
- Se cerraron correctamente trece procesos Tauri de prueba en Xvfb. Se comprobaron integridad y claves foráneas después de cada proceso. Se repitieron las pruebas de edición, historial, conflictos, asistencia, grafo y libro. El ensayo independiente de paginación verificó 39 páginas y 52 subsecciones, incluidas figuras y ecuaciones.
- El paquete de distribución se instaló sin red en dos contenedores desechables. El primero creó R1 y R2. El segundo creó dos revisiones en 0.5.0 y añadió R3 en 0.6.0. El archivo de origen retuvo sus bytes y ambas revisiones. Se comprobó la exportación Markdown. Las pruebas de las funciones nuevas en la interfaz corresponden al binario instrumentado.
- Xvfb emitió avisos de aceleración DRI3 y el contenedor informó de la ausencia del bus de accesibilidad. La prueba de interacción con lectores de pantalla sigue pendiente.

Rutas relativas a `implementation/`. Los archivos compilados se conservan localmente fuera de Git. El manifiesto incluye las fuentes de los árboles de código, contratos, migraciones y pruebas, incluidos archivos nuevos. El estado del árbol local difiere de la última revisión registrada.

| Artefacto | SHA-256 |
|---|---|
| `target/lab09/sources.sha256`, 99 entradas | `6fab6e364a61f53f88dcc06555a3bdc6acf271883b7fd2a526f95e42fcec58f6` |
| `target/lab09/U-MindFlow_0.6.0_amd64.deb` | `b3b33f2bc35342de1651229ea0f0ea326fc6a8e04eedf24ee751b061a17ba508` |
| `target/lab09/umf-desktop` extraído del paquete | `4edd403102ccbba8cef636ab75a02b27eaf5e9f15e6427245d575a7be5c03eba` |
| `/tmp/umf-b00-target/debug/umf-desktop` con instrumentación | `a093b06a9c870a2635cdc8e926567e85c2bd924ff22630d86b7b76cbed7aecd7` |
| `target/lab09/impact.png` | `b1a1adbbf7cd22bd822cc938d9217d3c3172f6c4ec093c6f72413854d907047e` |
| `target/lab09/learning.png` | `b158658b585a3a3017c665e76f2d32389147bde162fc02f0ef2d307a9fe93240` |
| `target/lab09/electromagnetism.pdf` | `5f1bb603930bb5a99f897904ee2deed6c4a78eece26f6f7af1a62c2957da6e9b` |

Las instrucciones de reproducción se mantienen en `implementation/docs/DEVELOPMENT.md`. Ejecutar `sha256sum --check --quiet target/lab09/sources.sha256` en la raíz del producto para cotejar las fuentes. Los ensayos de actualización mantienen separados los directorios `studio/` y `lab09/`. Consultar [operaciones](../09_OPERATIONS/ENGINEERING_ENVIRONMENT.md) antes de cambiar de versión.

Faltan el diagnóstico de LAB-10, la restauración independiente de LAB-11 y las mediciones de LAB-12. La verificación de los casos integrados de Fourier y unidades, incluido el diagnóstico, sigue pendiente en REL-028.
