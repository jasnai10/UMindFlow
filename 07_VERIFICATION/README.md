# Verificación experimental

La [auditoría de diseño del 30 de diciembre](audits/study_2026_12_30/README.md) contrasta el escritorio 0.15.1 con la memoria y los planes. Incluye [28 decisiones de interfaz](audits/study_2026_12_30/SURFACES.md), [trazabilidad de fuentes y mentor](audits/study_2026_12_30/TRACEABILITY.md) y [una alternativa navegable](../04_DESIGN/study_mockups/index.html). La propuesta se evalúa aparte del producto.

El [informe de 0.15.0 y 0.15.1](COMPOSER_RESULTS.md) recoge la barra vertical plegable, la construcción por arrastre, los controles contextuales y las columnas por alcance.

El [informe de 0.14.2](TOOLBAR_RESULTS.md) recoge las verificaciones de la barra de formato, Insertar y la tipografía.

El [informe de 0.14.1](TYPOGRAPHY_RESULTS.md) cubre el movimiento entre secciones, la eliminación reversible, la entrada de medidas y la jerarquía del PDF de Typst.

El [informe de 0.14.0](STYLE_RESULTS.md) cubre la edición de títulos y sus estilos, la paleta, la separación entre las páginas de escritura y la composición de Typst y la copia de la biblioteca.

El [informe de 0.13.3](LAYOUT_RESULTS.md) recoge la comparación de tamaños, los controles de párrafo, los separadores móviles y el desplazamiento horizontal.

El [informe de 0.13.2](PAPER_RESULTS.md) recoge el recorrido por la estructura del documento, los bordes, las hojas editables y el zoom.

El [informe de 0.13.1](DESKTOP_RESULTS.md) contrasta las maquetas con ventanas de la aplicación y documenta las pruebas del paquete y las diferencias pendientes.

El [informe de 0.13.0](MENTOR_RESULTS.md) recoge los ensayos del mentor, los dos temas, los tres perfiles de escritura, la conservación de estilos y la compatibilidad con versiones anteriores.

El [informe de ejecución B00](B00_RESULTS.md) registra los 16 resultados y la comparación de revisiones. Ver [hallazgos documentales](RECONCILIATION.md), [criterios de entrega](../02_REQUIREMENTS/management/INITIAL_RELEASE_SCOPE.md), [cobertura](../02_REQUIREMENTS/management/RELEASE_COVERAGE.md) y [laboratorios](../03_ARCHITECTURE/decisions/ARCHITECTURE_VALIDATION.md).

El [informe de LAB-03](LAB03_RESULTS.md) registra la transición desde B00, las subsecciones, las operaciones sobre bloques, el renderizado matemático y el intercambio Markdown. El [informe de LAB-04 y LAB-05](LAB04_05_RESULTS.md) registra la selección, la procedencia y la conciliación ante respuestas tardías. El [informe de LAB-06 y LAB-07](LAB06_07_RESULTS.md) cubre la asistencia determinista, las condiciones de fallo y las perspectivas del mapa.

La [revisión de la experiencia científica](SCIENTIFIC_WORKSPACE_REVIEW.md) cubre las dos raíces, la memoria y el informe de referencia. Los [resultados de 0.5.0](STUDIO_RESULTS.md) identifican los artefactos, los escenarios verificados y las obligaciones pendientes.

El [informe de LAB-08 y LAB-09](LAB08_09_RESULTS.md) documenta el paso a 0.6.0, los resultados por criterio y las limitaciones de las rutas, de la evidencia y de las reglas.

El [informe de LAB-10 a LAB-12](LAB10_12_RESULTS.md) reúne la evidencia de 0.7.0, una inferencia real de LAB-06, los dos casos integrados con transporte controlado, la recuperación sin red y las mediciones en tres volúmenes. La aceptación del producto y su eficacia educativa continúan abiertas.

El [informe de perfiles de escritura](WRITER_RESULTS.md) distingue la edición visual, el proyecto por secciones y la verificación de la salida paginada en 0.8.0.

El [informe de biblioteca y proyectos](LIBRARY_RESULTS.md) registra el inicio sin sección, el formato de párrafos, los volúmenes, los archivos Typst y la actualización de 0.8.0 a 0.9.0.

El [informe de divisiones y publicación](FOLIO_RESULTS.md) registra el retorno a Visual, las columnas locales, las páginas de Typst, las plantillas y el paso de 0.9.0 a 0.10.0.

El [informe del árbol de cuadernos](TREE_RESULTS.md) registra el acceso directo a las divisiones, los borradores y la continuidad del mismo espacio de trabajo de 0.10.0 a 0.10.1.

El [informe de reorganización y papelera](TRASH_RESULTS.md) registra las pruebas de arrastre en el escritorio, recuperación de carpetas y actualización a 0.12.0.

El [informe de carpetas opcionales](FOLDERS_RESULTS.md) comprueba la separación entre biblioteca y mapa, la gestión de subcarpetas y la actualización a 0.11.0.

## B00 — Laboratorio de escritorio

**Hipótesis.** El puente TypeScript–Rust puede coordinar una edición local sin congelar la interfaz. Una cabecera condicionada y un recibo atómico permiten recuperar el historial ante conflicto, interrupción o respuesta perdida. Un paquete puede ejecutarse fuera del entorno de desarrollo. Contrastar cada hipótesis por separado.

**Preparación.** Comprobar raíz Git independiente, plataforma y sesión gráfica, herramientas Rust y Node, gestor elegido y [dependencias nativas](../09_OPERATIONS/ENGINEERING_ENVIRONMENT.md). Fijar versiones y registrar motor SQLite efectivo, claves foráneas, diario y durabilidad. Sincronización, IA, credenciales, editor avanzado y datos personales quedan fuera. Usar una ubicación aislada desechable y una segunda instalación limpia.

**Datos.** Partir de un espacio sintético vacío. Seguir el [perfil de contratos](../04_DESIGN/README.md) para crear N con S1, S2 y P1. R1 conserva el orden inicial. R2 mueve S2 antes de S1. R3 sustituye el texto de P1. Crear N2 con raíz independiente. Usar alias para comparar identidades generadas. Repetir cada fallo desde una copia aislada cerrada en R3, sin mezclar ensayos.

| ID | Acción reproducible | Resultado a comprobar |
|---|---|---|
| B00-01 | Iniciar sin red y abrir el espacio | Ventana utilizable, ninguna dependencia remota |
| B00-02 | Invocar desde TypeScript una operación Rust válida y otra con versión desconocida | Respuesta tipada y error de esquema sin mutación |
| B00-03 | Crear N, confirmar con base nula y reiniciar | Una raíz R1 recuperable, cabecera R1 |
| B00-04 | Mover S2, intentar después asignarle como padre un descendiente o ella misma | R2 conserva identidades, orden nuevo y ninguna revisión por el ciclo |
| B00-05 | Confirmar R3 y consultar R1 a R3 | Contenidos y padres exactos, lectura sin mover cabecera |
| B00-06 | Restaurar R1 desde R3 y recuperar luego R3 | R4 tiene padre R3 y fuente R1, R5 recupera R3 sin perder R4 |
| B00-07 | Forzar destino sin permiso y fallo de escritura controlado | Error identifica etapa, sin éxito falso, R3 intacta y edición aún visible si sigue abierta |
| B00-08 | Perder respuesta después de confirmar, repetir solicitud y alterar luego la carga con igual identificador | Un único efecto y resultado original, después `REQUEST_ID_REUSED` |
| B00-09 | Dos operaciones con solicitudes distintas parten de R3 y modifican P1 | Solo una confirma, la segunda recibe `REVISION_CONFLICT` y conserva su contenido |
| B00-10 | Ejecutar tarea simulada de diez segundos mientras se edita | Registrar orden y latencias, al menos una edición visible antes de terminar |
| B00-11 | Cancelar durante ejecución e inyectar respuesta tardía. Repetir cerrando durante la tarea | Cancelación sin aplicación tardía, reapertura con historial intacto y tarea interrumpida identificable |
| B00-12 | Cerrar y consultar con lector SQLite independiente en solo lectura | Coinciden identidades, contenido y recibos, `integrity_check` devuelve `ok` y `foreign_key_check` ninguna fila |
| B00-13 | Construir paquete y abrirlo en instalación limpia del destino declarado | Repetir creación y reinicio sin servidor de desarrollo |
| B00-14 | Interrumpir antes de insertar, entre inserción y cabecera, antes del cierre transaccional y después de confirmar | En los tres primeros casos solo R3, en el último revisión y recibo recuperables, sin filas parciales |
| B00-15 | Intentar usar como padre, cabecera o fuente de N una revisión de N2 | Rechazo sin cambio en ambos cuadernos, incluida validación de fuente por el núcleo |
| B00-16 | Omitir base, repetir base nula con nueva solicitud tras R1 y abrir copia con versión futura | Entrada inválida, conflicto e incompatibilidad respectivamente, sin sobrescritura |

**Evidencia y decisión.** Por caso conservar fecha, responsable, versión exacta, plataforma, datos iniciales, comandos, punto de interrupción, salida esperada y observada, tiempos, recuentos y diagnóstico depurado. Clasificar como pendiente, bloqueado, fallido o superado. Repetir fallos en una copia nueva y anotar variaciones. Un cierre de proceso no acredita tolerancia a pérdida eléctrica.

Aceptar para el siguiente incremento solo mecanismos con pruebas pertinentes superadas y limitaciones registradas. Si falla integridad, aislamiento o idempotencia, detener la incorporación de datos reales y repetir tras corregir. Revisar el puente si una tarea bloquea edición y el empaquetado si exige el entorno de desarrollo. Descartar una alternativa para ese destino si reproduce el fallo crítico tras una corrección acotada y existe evidencia comparativa. Registrar la decisión en el ADR pertinente. B00 no aprueba automáticamente la arquitectura ni el producto.

## Recorrido integrado posterior — Fourier

Referencia sintética. Con \(X(f)=\int x(t)e^{-j2\pi ft}\,dt\), para \(x(t-t_0)\) el factor es \(e^{-j2\pi ft_0}\). Usar un retraso no nulo. Ver [resoluciones](../01_FOUNDATIONS/FOUNDATIONAL_RESOLUTIONS.md), [contratos](../03_ARCHITECTURE/application/COMMUNICATION_AND_CONTRACTS.md) y [propagación](../03_ARCHITECTURE/subsystems/KNOWLEDGE_GRAPH_ARCHITECTURE.md).

| Paso y antecedente | Operación y resultado exigido | Comprobaciones |
|---|---|---|
| FR-002, FR-004, FR-007 | Preparar R12 con signo positivo en `block-003`, ejemplo en `block-004`, pregunta abierta, concepto compartido y curso aislado. Distinguir ubicación de identidad. | REQ-0018, REQ-0041, REL-012, REL-022 |
| FR-008, FR-018 | Seleccionar ambos bloques, inspeccionar contexto y pedir propuesta. Aceptar `change-001`, rechazar `change-002` y confirmar R13. Preservar ejemplo, base, intervención y decisiones. Repetir con edición manual y con base obsoleta. | REQ-0081, REQ-0102 a REQ-0110, REL-007 a REL-011, LAB-04, LAB-05 |
| FR-011 a FR-014 | La corrección no genera evidencia de dominio. Solicitar derivación sin revelar solución. Conservar intento con signo positivo. Distinguir convención distinta, inversión de sustitución o transcripción. | REQ-0152, REQ-0171, REL-017, LAB-09 |
| FR-013 a FR-016 | Pedir definición y sustitución. Registrar respuesta previa, pista y nuevo intento. Con \(u=t-t_0\) se espera \(t=u+t_0\). Si usa otra convención coherente retirar la imputación de error de signo. Identificar criterio, asistencia y límites, conservar la posibilidad de indeterminación y volver al intento original. | REQ-0142, REQ-0163, REQ-0173 a REQ-0175, REL-014 a REL-016, REL-021, LAB-10 |
| FR-005, FR-010 | P representa `block-003`. A y B dependen de P, C depende de A y B, P depende de C. Preparar las aristas antes de confirmar R13. Añadir referencia histórica, analogía y extremo privado. Consultar el cambio de P entre R12 y R13. Esperar A, B y C una vez, sin P ni excluidos. Probar profundidad 1 y cupos 2 y 3. Aplicar cada límite por separado, con profundidad al menos 2 en las pruebas de cupo y cupo suficiente al probar profundidad. Solo los dos primeros límites truncan. Consultar dos veces y marcar C una vez. | REQ-0117 a REQ-0119, REL-023, LAB-07, LAB-08 |
| FR-015, FR-017, FR-020 | Cerrar, abrir sin red y reconstruir R12, R13, pregunta, propuestas, elecciones, intervenciones, intentos, valoración, hipótesis, caminos y decisión. Restaurar y verificar que la referencia del intento no cambia. | REL-004, REL-010, REL-018, REL-024, REL-028 |

La trayectoria mostrada al tomar una decisión debe quedar referenciada a las versiones de las relaciones empleadas o conservar su explicación autorizada. Si se retira una relación, recalcular la vista actual sin reescribir la decisión histórica.

## Contrastes y casos negativos

- Repetir REL-028 con una conversión de metros a centímetros y un informe dependiente. Corregir el factor, preservar un ejemplo válido y contrastar un posible error de unidad frente a una errata. Pedir transferencia a kilómetros sin presuponer capacidad por el acierto asistido. Reabrir y comparar la historia.
- Sin envío, devolver ausencia de actuación. Con dos evidencias contradictorias conservar ambas, justificar incertidumbre y revaluar con otro criterio sin cambiar respuestas. Admitir un diagnóstico refutado por el estudiante.
- Rechazar el cambio del que depende otro aceptado. La integración se detiene hasta resolver la incompatibilidad. Si llegan instrucciones dentro de una fuente o una respuesta posterior a cancelación, comprobar ausencia de ejecución, transmisión adicional y modificación automática.
- Comparar exportación con respaldo. Abrir Markdown fuera de la aplicación y declarar pérdidas. Para LAB-11 recuperar en otro directorio y verificar referencias. Un archivo legible no acredita reconstrucción del historial.
- Observar con participantes si localizan el fundamento y regresan sin registrar ayudas repetidamente. Anotar acciones instrumentales, confusiones y abandonos. Sin estudio, la utilidad y la autonomía a largo plazo siguen siendo hipótesis.
