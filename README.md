# U-MindFlow

Entorno personal de aprendizaje para estudiantes de Ciencias e Ingeniería. El estudiante construye explicaciones, integra aportaciones y contrasta lo que puede hacer. Corregir su cuaderno y demostrar una capacidad son acontecimientos distintos.

## Incorporación

1. Consultar [estado y bloqueos](00_GOVERNANCE/PROJECT_STATE.md), [gobierno](00_GOVERNANCE/README.md) y [decisiones](00_GOVERNANCE/DECISION_LOG.md). La [memoria 0.4](000_UMindFlow_v0.4.md) conserva las motivaciones históricas.
2. Revisar [fundamentos](01_FOUNDATIONS/README.md), [requisitos](02_REQUIREMENTS/README.md) y [alcance experimental](02_REQUIREMENTS/management/INITIAL_RELEASE_SCOPE.md). Seguir la [trazabilidad](02_REQUIREMENTS/management/REQUIREMENTS_TRACEABILITY.md) hasta las comprobaciones.
3. Contrastar [arquitectura propuesta](03_ARCHITECTURE/README.md), [diseño inicial](04_DESIGN/README.md) y [secuencia de laboratorios](05_ROADMAP/README.md).
4. Revisar los resultados de [B00](07_VERIFICATION/B00_RESULTS.md), [LAB-03](07_VERIFICATION/LAB03_RESULTS.md) e [integración y conflictos](07_VERIFICATION/LAB04_05_RESULTS.md). Consultar el [registro de sistemas](06_SYSTEMS/README.md). Consultar también [asistencia y mapa](07_VERIFICATION/LAB06_07_RESULTS.md).
5. Para el corte 0.5.0, consultar la [revisión transversal](07_VERIFICATION/SCIENTIFIC_WORKSPACE_REVIEW.md), los [requisitos de escritura científica](02_REQUIREMENTS/functional/SCIENTIFIC_WORKSPACE.md), el [diseño del editor](04_DESIGN/SCIENTIFIC_EDITOR.md) y el [informe de pruebas](07_VERIFICATION/STUDIO_RESULTS.md).
6. Para 0.6.0, consultar [consecuencias y comprobación de respuestas](07_VERIFICATION/LAB08_09_RESULTS.md).
7. Para 0.7.0, consultar [diagnóstico, recuperación y mediciones](07_VERIFICATION/LAB10_12_RESULTS.md). Incluye la consulta real de LAB-06 y los recorridos sintéticos de Fourier y unidades.

El sistema de créditos y la colaboración simultánea quedan fuera de implementación. Solo se reconsiderarán una vez terminado todo lo demás del proyecto y con decisión expresa de alcance según [DEC-0017](00_GOVERNANCE/DECISION_LOG.md).

## Fronteras

Este árbol contiene documentación interna. El código del producto y sus contratos ejecutables pertenecen al repositorio independiente previsto en `implementation/`. Su presencia local se comprueba por separado. Evitar copiar planes, material académico o compilaciones al árbol compartido. El [procedimiento de compilación documental](10_WORKSPACE/README.md) genera vistas auxiliares. El archivo histórico queda fuera de las especificaciones activas.

El horizonte de cuatro semanas corresponde a una demostración experimental. El prototipo local 0.7.0 permite editar secciones y subsecciones, escribir fórmulas, intercambiar un subconjunto Markdown, comparar y restaurar revisiones e integrar cambios con revisión de conflictos. Permite organizar cuadernos en cursos, proyectos, disciplinas e investigaciones, consultar un fragmento por API, editar párrafos visualmente, añadir figuras y componer una edición A4 en PDF y Typst. También permite seguir dependencias de una revisión, guardar decisiones y contrastar respuestas con el registro de ayuda recibida. Una discrepancia admite más de una explicación y nuevas comprobaciones. Los borradores se protegen en SQLite. Una copia del espacio completo se puede recuperar en otro directorio sin conexión. Se probó el paquete para Ubuntu con datos sintéticos. La entrega integrada sigue pendiente. Consultar el [registro del entorno](09_OPERATIONS/ENGINEERING_ENVIRONMENT.md) y el [informe de reconciliación inicial](07_VERIFICATION/RECONCILIATION.md).
