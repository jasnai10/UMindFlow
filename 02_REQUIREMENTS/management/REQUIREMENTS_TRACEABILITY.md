<!-- INICIO DE ARCHIVO 02_REQUIREMENTS/management/REQUIREMENTS_TRACEABILITY.md -->

# Trazabilidad de requisitos

## 1. Propósito

La trazabilidad permite reconstruir por qué existe un requisito, qué problema pretende resolver, qué decisiones lo condicionan y cómo se comprobará su cumplimiento.

La primera versión utiliza correspondencias a nivel de grupos funcionales y amplía las relaciones de mayor importancia para la entrega inicial.

Las referencias podrán individualizarse conforme se desarrollen los contratos y casos de prueba.

## 2. Correspondencia general

| Área | Necesidades | Requisitos | Principios |
|---|---|---|---|
| Espacio personal | NEED-001, NEED-006, NEED-036 | REQ-0001 a REQ-0006 | P-01, P-02, P-13 |
| Colecciones | NEED-002, NEED-006 | REQ-0007 a REQ-0012 | P-02, P-10 |
| Organización | NEED-006, NEED-007 | REQ-0013 a REQ-0022 | P-02, P-03, P-04 |
| Elementos conceptuales | NEED-002, NEED-010 | REQ-0023 a REQ-0029 | P-10, P-11 |
| Relaciones | NEED-015, NEED-032 | REQ-0030 a REQ-0039 | P-09, P-10, P-15 |
| Grafos | NEED-002, NEED-006, NEED-032 | REQ-0040 a REQ-0051 | P-02, P-10, P-11 |
| Búsqueda | NEED-008, NEED-024 | REQ-0052 a REQ-0057 | P-01, P-13 |
| Edición | NEED-009 | REQ-0058 a REQ-0070 | P-01, P-02 |
| Formatos | NEED-009, NEED-045 | REQ-0071 a REQ-0078 | P-13 |
| Procedencia | NEED-010, NEED-026 | REQ-0079 a REQ-0086 | P-06, P-07, P-09 |
| Versionado | NEED-012, NEED-013, NEED-014 | REQ-0087 a REQ-0098 | P-08, P-16 |
| Integración | NEED-011, NEED-012 | REQ-0099 a REQ-0115 | P-02, P-09, P-16 |
| Consecuencias | NEED-015, NEED-016 | REQ-0116 a REQ-0123 | P-08, P-15, P-16 |
| Medios | NEED-008, NEED-009 | REQ-0124 a REQ-0130 | P-05, P-06 |
| Objetivos | NEED-003, NEED-005 | REQ-0131 a REQ-0135 | P-01, P-02 |
| Actividades | NEED-017, NEED-018 | REQ-0136 a REQ-0148 | P-05, P-07 |
| Evidencia | NEED-017, NEED-026 | REQ-0149 a REQ-0157 | P-05, P-06, P-16 |
| Valoración | NEED-018, NEED-022 | REQ-0158 a REQ-0169 | P-06, P-15 |
| Diagnóstico | NEED-019, NEED-020 | REQ-0170 a REQ-0177 | P-08, P-15 |
| Retención | NEED-024 | REQ-0178 a REQ-0183 | P-06, P-15 |
| Evaluaciones especializadas | NEED-018, NEED-023 | REQ-0184 a REQ-0192 | P-05, P-06, P-07 |
| Incentivos | NEED-028, NEED-047 | REQ-0193 a REQ-0197 | P-12, P-14 |
| Contexto de IA | NEED-025, NEED-044 | REQ-0198 a REQ-0205 | P-09, P-13 |
| Generación | NEED-007, NEED-011 | REQ-0206 a REQ-0215 | P-03, P-04, P-09 |
| Asistencia | NEED-025, NEED-026 | REQ-0216 a REQ-0225 | P-07, P-14 |
| Relaciones automáticas | NEED-032 | REQ-0226 a REQ-0232 | P-09, P-15 |
| Recuperación de IA | NEED-036, NEED-046 | REQ-0233 a REQ-0239 | P-13 |
| Proveedores | NEED-045 | REQ-0240 a REQ-0245 | P-13, P-16 |
| Preguntas | NEED-030, NEED-031 | REQ-0246 a REQ-0254 | P-01, P-08 |
| Exploración | NEED-032, NEED-048 | REQ-0255 a REQ-0261 | P-01, P-10 |
| Posibilidades | NEED-033, NEED-034 | REQ-0262 a REQ-0269 | P-01, P-14 |
| Continuidad académica | NEED-035 a NEED-039 | REQ-0270 a REQ-0275 | P-01, P-08 |
| Colaboración | NEED-040 a NEED-043 | REQ-0276 a REQ-0284 | P-02, P-13 |
| Portafolio | NEED-017, NEED-040 | REQ-0285 a REQ-0289 | P-06, P-13 |
| Ubicaciones de cuadernos | NEED-002, NEED-006 | REQ-0290 a REQ-0294 | P-02, P-10 |
| Escritura científica | NEED-007 a NEED-010 | REQ-0295 a REQ-0303 | P-01, P-02, P-06, P-13 |
| Consulta y revisión guiadas | NEED-011, NEED-025, NEED-044 | REQ-0304 a REQ-0308 | P-02, P-09, P-13 |
| Edición para publicar | NEED-009, NEED-036, NEED-045 | REQ-0309 a REQ-0313 | P-06, P-13 |
| Perfiles, código y recursos | NEED-007 a NEED-010, NEED-036 | REQ-0314 a REQ-0319 | P-01, P-02, P-06, P-13 |
| Biblioteca, párrafos y archivos | NEED-002, NEED-006 a NEED-010, NEED-036 | REQ-0320 a REQ-0324 | P-01, P-02, P-06, P-10, P-13 |
| Retorno a Visual, divisiones y publicación | NEED-002, NEED-006 a NEED-010, NEED-036 | REQ-0325 a REQ-0328 | P-01, P-02, P-06, P-10, P-13 |

Los [casos AC-SW-13 a 15](../functional/SCIENTIFIC_WORKSPACE.md) se contrastan con el [informe de biblioteca](../../07_VERIFICATION/LIBRARY_RESULTS.md). Los [casos AC-SW-10 a 12](../functional/SCIENTIFIC_WORKSPACE.md) tienen un [informe independiente de escritura](../../07_VERIFICATION/WRITER_RESULTS.md).

Los [casos AC-SW-01 a 09](../functional/SCIENTIFIC_WORKSPACE.md) desarrollan las cuatro filas anteriores a perfiles. Consultar [resultados por caso](../../07_VERIFICATION/STUDIO_RESULTS.md) y distinguir criterios parcialmente ensayados de requisitos aceptados.

### Necesidades que precisan correspondencia específica

| Necesidad | Referencias | Alcance y límite |
|---|---|---|
| NEED-004 | REQ-0132, REQ-0173, FR-006 | Objetivo y fundamento relacionado. Falta especificar cuándo es imprescindible frente a facilitador. |
| NEED-021 | REQ-0143, REQ-0177, CST-023 | Revisar un intento sin etiquetar a su autor. Colección privada diferida. |
| NEED-027 | REQ-0103, REQ-0105, REQ-0209 | Rechazar y corregir. La discusión razonada persistente queda abierta. |
| NEED-029 | REQ-0142, REQ-0219, NFR-025 | Registro automático de asistencia conocida y entrada sin jerga. Falta medir carga repetitiva en uso real. |

La tabla general asocia familias, sin garantizar cobertura completa de cada necesidad. Para la entrega, consultar [obligaciones, autoridad y criterios](RELEASE_COVERAGE.md). Las correspondencias a requisitos futuros conservan su prioridad original.

## 3. Correspondencia con las resoluciones conceptuales

| Resolución | Requisitos especialmente afectados |
|---|---|
| FR-001 | REQ-0023 a REQ-0039 |
| FR-002 | REQ-0018, REQ-0088, REQ-0100 |
| FR-003 | REQ-0060, REQ-0102, REQ-0103 |
| FR-004 | REQ-0020, REQ-0040 a REQ-0051 |
| FR-005 | REQ-0030 a REQ-0039 |
| FR-006 | REQ-0131, REQ-0263, REQ-0271 |
| FR-007 | REQ-0087 a REQ-0098, REQ-0149 a REQ-0157 |
| FR-008 | REQ-0099 a REQ-0115 |
| FR-009 | REQ-0029, REQ-0117 |
| FR-010 | REQ-0117 a REQ-0119 |
| FR-011 | REQ-0158 a REQ-0169 |
| FR-012 | REQ-0149 a REQ-0157 |
| FR-013 | REQ-0140 a REQ-0142, REQ-0216 a REQ-0219 |
| FR-014 | REQ-0158 a REQ-0169 |
| FR-015 | REQ-0150, REQ-0165 |
| FR-016 | REQ-0131 a REQ-0135, REQ-0246 a REQ-0254 |
| FR-017 | REQ-0071 a REQ-0078, NFR-049 a NFR-053 |
| FR-018 | REQ-0198 a REQ-0245 |
| FR-019 | REQ-0140 a REQ-0147, REQ-0216 a REQ-0225 |
| FR-020 | NFR-054 a NFR-060 |

## 4. Correspondencia con casos conceptuales

| Caso conceptual | Comportamiento que debe conservarse | Referencias |
|---|---|---|
| SCN-0001 | Calidad documental y evidencia favorable diferenciadas. | REQ-0153, REQ-0158 |
| SCN-0002 | Aceptación sin demostración automática. | REQ-0152 |
| SCN-0003 | Evidencia favorable con documentos deficientes. | REQ-0153 |
| SCN-0004 | Ausencia de respuesta. | REQ-0139 |
| SCN-0005 | Rechazo fundamentado. | REQ-0108, REQ-0155 |
| SCN-0006 | Corrección aceptada. | REQ-0152 |
| SCN-0007 | Fourier en distintos contextos. | REQ-0020, REQ-0025 |
| SCN-0008 | Homonimia. | REQ-0026 |
| SCN-0009 | Perspectivas compartidas. | REQ-0045, REQ-0050 |
| SCN-0010 | Retirada de equivalencia. | REQ-0028 |
| SCN-0011 | Correspondencia entre notaciones. | REQ-0072, REQ-0147 |
| SCN-0012 | Ayuda posterior. | REQ-0142 |
| SCN-0013 | Asistencia externa desconocida. | CST-019 |
| SCN-0014 | Error de captura. | REQ-0126, REQ-0191 |
| SCN-0015 | Cambio de evaluador. | REQ-0165, REQ-0166 |
| SCN-0016 | Evidencia contradictoria. | REQ-0167 |
| SCN-0017 | Problema incompleto. | REQ-0163 |
| SCN-0018 | Consecuencias. | REQ-0118 |
| SCN-0019 | Identidad histórica. | REQ-0018, REQ-0151 |
| SCN-0020 | Pregunta recuperada. | REQ-0254 |
| SCN-0021 | Autonomía asistida. | CST-020 |
| SCN-0022 | Independencia económica. | REQ-0196 |
| SCN-0023 | Estructuración y transferencia. | REQ-0021, REQ-0147 |
| SCN-0024 | Trabajo grupal. | REQ-0282 |

## 5. Correspondencia prioritaria con la memoria fundacional

| Caso fundacional | Requisito o restricción |
|---|---|
| T01 | REQ-0041 |
| T02 | REQ-0018, REQ-0020 |
| T03 | REQ-0152 |
| T04 | REQ-0109, REQ-0110 |
| T05 | REQ-0118 |
| T06 | REQ-0181 |
| T07 | REQ-0126, REQ-0191 |
| T08 | NFR-009 a NFR-012 |
| T09 | NFR-001 a NFR-003 |
| T10 | REQ-0195 y futura especificación económica |
| T11 | REQ-0243, REQ-0245 |
| T12 | NFR-052, NFR-053 |
| T13 | CST-036 |
| T14 | NFR-043, NFR-044 |
| T15 | REQ-0072 y FR-002 |
| T16 | FR-009 |
| T17 | REQ-0020 |
| T18 | REQ-0051 |
| T19 | REQ-0155 |
| T20 | REQ-0203 |
| T21 | CST-012, REQ-0009 |
| T22 | REQ-0165 |
| T23 | NFR-046 |
| T24 | NFR-065, NFR-066 |
| T25 | REQ-0078 |
| T26 | REQ-0234 y futura especificación económica |
| T27 | REQ-0249, REQ-0018 |
| T28 | REQ-0163 |
| T29 | REQ-0142 |
| T30 | REQ-0196 |
| T31 | REQ-0218 |
| T32 | REQ-0242, REQ-0244 |

Las correspondencias identifican antecedentes y puntos de desarrollo.

Algunas referencias todavía cubren únicamente una parte del caso fundacional. Los requisitos económicos, de permisos avanzados, restauración integral y sincronización necesitarán especificaciones adicionales antes de implementarse.

### Evidencia de LAB-08 y LAB-09 en 0.6.0

La [memoria](../../000_UMindFlow_v0.4.md) conduce a las siguientes verificaciones del [corte local](../../07_VERIFICATION/LAB08_09_RESULTS.md). Los nombres de módulos se resuelven dentro de `implementation/`.

| Motivación y resolución | Requisitos y aceptación | Realización y prueba |
|---|---|---|
| §§20, 21 y 81, FR-005 y FR-010. Una idea utilizada en varios contextos | REQ-0117 a 0119, UC-0012, JRN-005, REL-023 | `Impact.tsx` y `impact.rs`. `impact_tests.rs` verifica el diamante, ciclo, extremos excluidos, cita fija, otra libre, límites y decisiones entre cuadernos |
| §§21, 25 y 81, FR-011 a FR-013. Conservar la actuación antes de recibir ayuda | REQ-0136 a 0144, 0149 a 0153 y 0216 a 0219, AC-LA-001 a 004, REL-014, 015 y 017 | `Learning.tsx` y `learning.rs`. `learning_tests.rs` y la ventana comprueban enunciado, fecha declarada, paso anterior, pista y desenlace. Corrección completa por transporte controlado |
| §25.3 y B05, FR-014 y FR-015. Aplicar dos criterios a la misma respuesta | REQ-0158 a 0165 y 0220, AC-LA-005 a 007, T22, REL-016 | Regla inicial y final, criterio de signo sobre la misma evidencia, objeción y autoevaluación. El contraste posterior queda separado de ambas valoraciones |

### Evidencia de LAB-10 a LAB-12 en 0.7.0

El [informe de diagnóstico, recuperación y medición](../../07_VERIFICATION/LAB10_12_RESULTS.md) documenta el alcance de las observaciones. Se mantienen las prioridades de calidad.

| Antecedente | Criterios | Evidencia y límite |
|---|---|---|
| Memoria §§22 y 25, FR-013 a FR-016 | REQ-0170 a REQ-0175, REL-021 | `Diagnosis.tsx` y `learning_tests.rs`. Se preserva la discrepancia observada y se contrastan hipótesis en señales, potencial y unidades. En texto libre la regla se abstiene. |
| Historia intelectual, FR-015, FR-017 y FR-020 | REL-004, REL-018, REL-024, NFR-061 a NFR-066, REQ-0313 | `archive_tests.rs` y `tests/native.py`. Se comprueban borrador, figuras, relaciones, historial y restauración en otro directorio. Daños accidentales y referencias faltantes. Pendiente cambio físico de equipo. |
| Crecimiento del archivo personal | NFR-014 a NFR-020 | `tests/scale.py` y `tests/scale.js`. Mediciones locales sobre S1, S2 y S3 con gráficos por software. Los tiempos se interpretan con el procedimiento del informe. |
| Selección, ayuda y autonomía | REL-007 a REL-011, REL-017, REL-023, REL-026 y REL-028 | `lab10_11_journey_fourier_and_units` verifica la selección manual y los dos recorridos con intervención controlada. `lab06_live_synthetic_proposal` verifica por separado una propuesta real sin aplicar. |

Las filas de incentivos y colaboración mantienen trazabilidad histórica. El sistema de créditos y la colaboración simultánea quedan sin implementar hasta que se haya terminado todo lo demás y solo podrán reconsiderarse según [DEC-0017](../../00_GOVERNANCE/DECISION_LOG.md).

## 6. Evolución de la trazabilidad

La matriz de entrega cubre el diseño inicial P0. Ampliar las referencias a medida que existan resultados y sistemas identificables.

- Decisiones arquitectónicas.
- Responsabilidades funcionales.
- Contratos.
- Componentes.
- Casos de prueba.
- Resultados de ejecución.
- Incidencias.
- Investigaciones relacionadas.

La existencia de una referencia no constituye una verificación del requisito.

## 7. Identificación de vacíos

Durante las revisiones deberán examinarse las siguientes situaciones.

- Necesidades sin requisitos relacionados.
- Requisitos sin una necesidad o restricción justificable.
- Requisitos incompatibles entre sí.
- Requisitos P0 sin criterios de aceptación suficientes.
- Requisitos que dependen de capacidades postergadas.
- Funcionalidades implementadas sin requisitos identificados.
- Pruebas que no permiten reconocer el comportamiento requerido.

Los vacíos deberán registrarse y priorizarse según su impacto sobre la entrega correspondiente.

<!-- FIN DE ARCHIVO 02_REQUIREMENTS/management/REQUIREMENTS_TRACEABILITY.md -->
