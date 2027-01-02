# Cobertura operativa de la primera entrega

Leer junto al [alcance y criterios REL](INITIAL_RELEASE_SCOPE.md) y las [autoridades de dominio](../../03_ARCHITECTURE/domain/BOUNDED_CONTEXTS.md). Los intervalos son inclusivos. Expandir cada fila por requisito y registrar para cada uno resultado, versión, datos, observación y limitaciones. Una prueba parcial deja abiertos los demás predicados. [B00](../../07_VERIFICATION/B00_RESULTS.md), [LAB-03](../../07_VERIFICATION/LAB03_RESULTS.md) y [LAB-04 y LAB-05](../../07_VERIFICATION/LAB04_05_RESULTS.md) aportan evidencia parcial del cuaderno, las revisiones, la selección y los conflictos. El [informe de LAB-06 y LAB-07](../../07_VERIFICATION/LAB06_07_RESULTS.md) añade evidencia sobre AC-WK-001 a 006 y AC-AI-001 a 005 con pruebas sintéticas. En 0.7.0 se comprobó una inferencia externa y dos recorridos controlados. El dictamen de entrega sigue pendiente.

| Obligaciones P0 | Autoridad o participante | Criterios | Operación y observación exigida |
|---|---|---|---|
| REQ-0001 a REQ-0004 | Workspace | REL-001, REL-004 | Abrir vacío, guardar y recuperar materiales y último contexto tras reinicio. |
| REQ-0007 a REQ-0009 | Organization | REL-001, REL-025 | Crear sin institución, cambiar nombre y descripción, retirar con advertencia y conservar materiales compartidos. |
| REQ-0013 a REQ-0018 | Documents | REL-002 | Crear y renombrar subsecciones, reordenar y trasladar sin cambiar identidad, rechazar ciclo. |
| REQ-0020 | Organization | REL-022 | Referenciar el mismo concepto desde dos cursos y verificar una sola identidad al moverlo. |
| REQ-0023, REQ-0030 a REQ-0033 | Knowledge | REL-013, REL-022 | Vincular concepto y material, inspeccionar tipo y extremos, retirar solo la relación. |
| REQ-0040 a REQ-0044 | Organization y Knowledge | REL-022 | Cursos independientes y elemento compartido con identidad, relaciones y navegación correctas. |
| REQ-0052 | Search | REL-025 | Buscar título y texto literal confirmado en el ámbito autorizado. |
| REQ-0058 a REQ-0065 | Documents | REL-003, REL-004, REL-027 | Crear cuaderno, pegar texto, editar encabezado y fórmula, deshacer y rehacer, distinguir pendiente y recuperar confirmado. |
| REQ-0071 a REQ-0072 | Portability | REL-019 | Incorporar y exportar Markdown, abrir externamente y recuperar fuente matemática. |
| REQ-0079 a REQ-0081 | Library y Assistance | REL-009, REL-026 | Asociar fuente, integrar parcialmente, distinguir aportes y localizar intervención. |
| REQ-0087 a REQ-0094 | Versioning | REL-005, REL-006, REL-010 | Abrir historial, comparar altas y bajas sin escritura, restaurar y regresar por identidades distintas. |
| REQ-0099 a REQ-0110 | Versioning | REL-008, REL-009, REL-010, REL-011 | Comparar base, elegir, preservar ejemplo, editar vista previa, confirmar, rechazar sin efecto y repetir con base antigua sin pérdida. |
| REQ-0117 a REQ-0119 | Impact | REL-023 | Consultar trayectoria sin escribir y luego marcar un candidato de forma durable. |
| REQ-0136 a REQ-0143 | Learning | REL-014, REL-015 | Iniciar con y sin pista, enviar o interrumpir y consultar enunciado, respuesta original o ausencia y ayuda fechada. |
| REQ-0149 a REQ-0153 | Learning y Assessment | REL-015, REL-017 | Vincular tarea y revisión, distinguir tiempos en registro tardío y editar sin inferencia. |
| REQ-0158 a REQ-0163 | Assessment | REL-016 | Valorar respuesta suficiente e insuficiente, distinguir capacidad, autor, justificación, límites y original. |
| REQ-0170 a REQ-0175 | Assessment y Learning | REL-021 | Solicitar diagnóstico, contrastar alternativas, revisar fundamento y regresar conservando ambas actuaciones. |
| REQ-0198 a REQ-0201, REQ-0206 a REQ-0209 | Assistance | REL-007, REL-008, REL-026 | Seleccionar fragmento, comprobar envío y base autorizada, solicitar explicación y edición, rechazar sin cambio. |
| REQ-0216 a REQ-0220 | Assistance y Assessment | REL-014, REL-015, REL-016 | Comenzar sin solución, pedir pista y valoración, diferenciar ayuda de solución y conservar contexto. |
| REQ-0233 a REQ-0237, REQ-0240 a REQ-0241 | Assistance | REL-018, REL-026 | Cancelar, recibir respuesta tardía, inválida o fallo, cambiar adaptador y comprobar continuidad, error visible, procedencia y formato propio. |
| REQ-0246 a REQ-0249 | Inquiry | REL-012 | Crear pregunta abierta, asociar, modificar y recuperar sin respuesta. |
| NFR-001 a NFR-006, NFR-061 a NFR-062 | Versioning y almacenamiento | REL-004, REL-010, REL-024 | Interrumpir integración, leer, restaurar y reiniciar sin confirmación falsa, escritura parcial ni pérdida. |
| NFR-009 a NFR-012, NFR-021 a NFR-022 | Aplicación | REL-018 | Abrir sin red, iniciar tarea lenta y provocar fallo, con estado visible y edición, guardado y comparación disponibles. |
| NFR-025 a NFR-029, NFR-033 a NFR-034 | Presentación | REL-027 | Recorrer por teclado sin color ni conocimientos de Git, con estados distinguibles, efecto anticipado y guardado visible. |
| NFR-039 a NFR-044 | Núcleo y Assistance | REL-026 | Inspeccionar permisos iniciales, paquete, envío y registros con fuente adversa, privado por defecto y sin secretos ni autoridad heredada. |
| NFR-049 a NFR-050 | Portability | REL-019 | Abrir exportación externa con contenido y fórmulas recuperables. |
| NFR-054 a NFR-056 | Aplicación y dominio | REL-020, REL-026 | Revisar dependencias y sustituir adaptador con datos controlados, comprobar autoridades únicas, reglas compartidas y reproducción. |
| NFR-067 | Aplicación | REL-018, REL-024 | Forzar fallos local y remoto, identificar etapa y estado confirmado. |
| NFR-071 a NFR-073 | Assessment | REL-016, REL-028 | Examinar valoración automática incompleta con objeto, limitaciones y origen visibles. |

## Evidencia posterior sobre obligaciones vigentes

En [0.6.0](../../07_VERIFICATION/LAB08_09_RESULTS.md) hay evidencia de REL-023 por sección vinculada y de REL-014 a 017 por intento. El servicio de asistencia de actividad usa pistas y soluciones preparadas. Las pruebas de la corrección completa controlan la respuesta del proveedor. El [corte 0.7.0](../../07_VERIFICATION/LAB10_12_RESULTS.md) añade una propuesta real de GPT, REL-021 en instrumentos acotados, NFR-063 a NFR-066 y dos recorridos de REL-028. Se verificó la recuperación de las decisiones tras R13 con una propuesta manual y una explicación controlada. Sigue abierta la integración de una intervención remota sobre varios bloques en una misma solicitud. Los resultados educativos requieren estudio independiente.

El [ensayo de escritura 0.5.0](../../07_VERIFICATION/STUDIO_RESULTS.md) comprueba REQ-0058 al crear y clasificar de forma atómica. Sus pruebas de edición, selección, reapertura e intercambio aportan evidencia parcial a REQ-0001 a 0003, 0013 a 0015, 0059 a 0065, 0071 a 0072 y 0198 a 0201. Los [nuevos casos](../functional/SCIENTIFIC_WORKSPACE.md) amplían la verificación de REL-001, 003, 004, 007, 019, 022, 025, 026 y 027. El [ensayo de 0.9.0](../../07_VERIFICATION/LIBRARY_RESULTS.md) aporta evidencia parcial a AC-SW-13 a 15 con dos volúmenes, texto libre, estilos de párrafo, proyecto Typst, actualización y recuperación. El [ensayo de 0.10.0](../../07_VERIFICATION/FOLIO_RESULTS.md) aporta evidencia parcial a AC-SW-16 a 18 sobre recuperación visual, alcance de las divisiones, plantillas y columnas. El [ensayo de 0.11.0](../../07_VERIFICATION/FOLDERS_RESULTS.md) aporta evidencia a AC-SW-19 sobre carpetas opcionales y conservación de los cuadernos. El [ensayo de 0.12.0](../../07_VERIFICATION/TRASH_RESULTS.md) amplía la cobertura de REQ-0320 con AC-SW-20 sobre arrastre, cambio de nombre y recuperación de eliminaciones independientes. La [verificación de 0.13.2](../../07_VERIFICATION/PAPER_RESULTS.md) añade evidencia parcial de AC-SW-21 y AC-SW-22 sobre la estructura automática, los límites del papel y la escala de escritura. El [ensayo de 0.13.3](../../07_VERIFICATION/LAYOUT_RESULTS.md) añade evidencia parcial de AC-SW-23 y AC-SW-24 sobre escala, tipografía y ajuste de paneles. Permanecen abiertos el último contexto efectivo y los estudios de teclado y lectores de pantalla sobre el recorrido completo.

Los [ensayos de 0.15.0 y 0.15.1](../../07_VERIFICATION/COMPOSER_RESULTS.md) cubren AC-SW-30 a AC-SW-33, incluida la disposición vertical de las herramientas y la conservación del espacio del árbol.

El [ensayo de 0.14.2](../../07_VERIFICATION/TOOLBAR_RESULTS.md) registra la cobertura de AC-SW-30 y los límites de exportación.

El [ensayo de 0.14.1](../../07_VERIFICATION/TYPOGRAPHY_RESULTS.md) cubre AC-SW-27 a AC-SW-29 en el editor de escritorio con material sintético. La comprobación de composición abarca títulos generados y reglas locales reconocidas. Queda pendiente observar su uso sin instrucciones.

El [ensayo de formato 0.14.0](../../07_VERIFICATION/STYLE_RESULTS.md) cubre parcialmente AC-SW-23 a AC-SW-26. Incluye la barra contextual, la comparación de las dos superficies, la publicación y la persistencia en el historial. Queda pendiente comprobar con estudiantes si distinguen la vista del cuaderno del PDF que se publicará.

## Comprobaciones existentes y experimentos

| Área | Casos funcionales reutilizables | Contraste técnico | Criterios adicionales |
|---|---|---|---|
| Espacio, organización y mapa | AC-WK-001 a AC-WK-006 | LAB-01, LAB-07 | REL-022 y REL-025 para referencia compartida y búsqueda |
| Preguntas | AC-EC-001 a AC-EC-003 | Recorrido integrado | REL-012. AC-EC-004 se reserva para recomendaciones futuras. |
| Cuaderno e integración | AC-NV-001 a AC-NV-006 | LAB-02 a LAB-05 y LAB-11 | REL-024 y REL-027 para recuperación e interacción |
| IA transversal | AC-AI-001 a AC-AI-006 | LAB-06 | REL-026 para privacidad y contención |
| Aprendizaje y diagnóstico | AC-LA-001 a AC-LA-007 | LAB-09 y LAB-10 | REL-021 para hipótesis y retorno |
| Consecuencias | UC-0012 y JRN-005 | LAB-08 | REL-023 para ciclos y separación de consulta y decisión |

LAB-12 evalúa objetivos de rendimiento propuestos. Una medición de laboratorio no eleva de prioridad los requisitos asociados.

## Restricciones y controles asociados

| Restricciones | Control y alcance |
|---|---|
| CST-001 a CST-007 | REL-002, REL-013 y REL-022. No inferir equivalencia por nombre ni dependencia por secuencia. Someter sugerencias futuras a aceptación. |
| CST-008 a CST-015 | REL-010, REL-011, REL-017, REL-023 y REL-024. Reconstruir referencias originales y distinguir interpretaciones posteriores. |
| CST-016 a CST-025 | REL-014 a REL-017 y REL-021. Contrastar falta de respuesta, ayuda, tiempo y discrepancia. Recomendaciones futuras requieren examen propio. |
| CST-026 a CST-032 | REL-007 a REL-009, REL-018 y REL-026. Probar fuentes incompatibles, autoridad limitada y rechazo. |
| CST-033 a CST-038 | REL-019 comprueba límites de exportación. Economía, acceso institucional y compartición requieren ensayos futuros cuando entren en alcance. |
| CST-039 a CST-043 | Revisar cada semana plazos, integración temprana, recorrido local y alcance disciplinario con el plan experimental. |

Para la secuencia de ejecución usar el [protocolo](../../07_VERIFICATION/README.md) y los [laboratorios](../../03_ARCHITECTURE/decisions/ARCHITECTURE_VALIDATION.md). Las restricciones CST-001 a CST-043 siguen siendo aplicables según la capacidad y el contexto. Ningún resultado de esta matriz acredita eficacia educativa.
