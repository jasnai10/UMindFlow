# Reconciliación documental del 22 de diciembre de 2026

Este informe conserva el inventario anterior a B00. Los resultados posteriores, incluidos los doce laboratorios, se consultan en el [índice de verificación](README.md) y el [estado actual](../00_GOVERNANCE/PROJECT_STATE.md).

## A. Resultado

La línea de trabajo pasa de preparación de fundamentos a preparación de B00. Se mantienen las seis capacidades y se distingue el permiso de experimentar de la aceptación de una tecnología. La raíz de implementación, los paquetes nativos y la compatibilidad entre consumidores siguen pendientes. No existe un producto verificado. Este informe registra una revisión interna, sin sustituir la autoridad del [registro de decisiones](../00_GOVERNANCE/DECISION_LOG.md).

## B. Inventario

Se crearon 8 archivos, se editaron 40 sin cambio de ruta y se trasladaron o renombraron 7. El inventario protegido pasó de 74 a 82 archivos. Se excluyen metadatos Git.

### Creados

- `02_REQUIREMENTS/management/RELEASE_COVERAGE.md`
- `04_DESIGN/README.md`
- `05_ROADMAP/README.md`
- `06_SYSTEMS/README.md`
- `07_VERIFICATION/README.md`
- `07_VERIFICATION/RECONCILIATION.md`
- `10_WORKSPACE/README.md`
- `10_WORKSPACE/compile_docs.py`

### Modificados en su ruta

- `00_GOVERNANCE/AGENT_GUIDE.md`
- `00_GOVERNANCE/CONVENTIONS.md`
- `00_GOVERNANCE/DECISION_LOG.md`
- `00_GOVERNANCE/GOVERNANCE.md`
- `00_GOVERNANCE/PROJECT_STATE.md`
- `00_GOVERNANCE/README.md`
- `00_GOVERNANCE/SCOPE.md`
- `01_FOUNDATIONS/README.md`
- `01_FOUNDATIONS/TERMINOLOGY.md`
- `02_REQUIREMENTS/README.md`
- `02_REQUIREMENTS/REQUIREMENTS_SPECIFICATION.md`
- `02_REQUIREMENTS/functional/LEARNING_AND_ASSESSMENT.md`
- `02_REQUIREMENTS/functional/NOTEBOOK_AND_VERSIONING.md`
- `02_REQUIREMENTS/functional/WORKSPACE_AND_KNOWLEDGE.md`
- `02_REQUIREMENTS/scenarios/USER_JOURNEYS.md`
- `02_REQUIREMENTS/scenarios/USE_CASES.md`
- `03_ARCHITECTURE/ARCHITECTURE_OVERVIEW.md`
- `03_ARCHITECTURE/README.md`
- `03_ARCHITECTURE/application/APPLICATION_ARCHITECTURE.md`
- `03_ARCHITECTURE/application/COMMUNICATION_AND_CONTRACTS.md`
- `03_ARCHITECTURE/application/DESKTOP_ARCHITECTURE.md`
- `03_ARCHITECTURE/decisions/ARCHITECTURE_DECISION_RECORDS.md`
- `03_ARCHITECTURE/decisions/ARCHITECTURE_VALIDATION.md`
- `03_ARCHITECTURE/domain/BOUNDED_CONTEXTS.md`
- `03_ARCHITECTURE/domain/DOMAIN_ARCHITECTURE.md`
- `03_ARCHITECTURE/domain/INFORMATION_ARCHITECTURE.md`
- `03_ARCHITECTURE/infrastructure/DISTRIBUTED_ARCHITECTURE.md`
- `03_ARCHITECTURE/infrastructure/PERSISTENCE_ARCHITECTURE.md`
- `03_ARCHITECTURE/subsystems/AI_ARCHITECTURE.md`
- `03_ARCHITECTURE/subsystems/DOCUMENT_AND_MEDIA_ARCHITECTURE.md`
- `03_ARCHITECTURE/subsystems/KNOWLEDGE_GRAPH_ARCHITECTURE.md`
- `03_ARCHITECTURE/subsystems/LEARNING_AND_ASSESSMENT_ARCHITECTURE.md`
- `03_ARCHITECTURE/subsystems/VERSIONING_ARCHITECTURE.md`
- `10_WORKSPACE/struct/00_governance_compiled.md`
- `10_WORKSPACE/struct/01_foundations_compiled.md`
- `10_WORKSPACE/struct/03_architecture_compiled.md`
- `AGENTS.md`
- `README.md`
- `implementation/AGENTS.md`
- `implementation/README.md`

### Trasladados o renombrados

- `01_FOUNDATIONS/FOUNDATIONALS_RESOLUTIONS.md` → `01_FOUNDATIONS/FOUNDATIONAL_RESOLUTIONS.md`
- `01_FOUNDATIONS/knowledge/INTELECTUAL_HISTORY.md` → `01_FOUNDATIONS/knowledge/INTELLECTUAL_HISTORY.md`
- `01_FOUNDATIONS/synthesis/REFERENCES_CASES.md` → `01_FOUNDATIONS/synthesis/REFERENCE_CASES.md`
- `02_REQUIREMENTS/constrains/PRODUCT_CONSTRAINTS.md` → `02_REQUIREMENTS/constraints/PRODUCT_CONSTRAINTS.md`
- `10_WORKSPACE/struct/02_requeriments_compiled.md` → `10_WORKSPACE/struct/02_requirements_compiled.md`
- `02_REQUIREMENTS/managment/INITIAL_RELEASE_SCOPE.md` → `02_REQUIREMENTS/management/INITIAL_RELEASE_SCOPE.md`
- `02_REQUIREMENTS/managment/REQUIREMENTS_TRACEABILITY.md` → `02_REQUIREMENTS/management/REQUIREMENTS_TRACEABILITY.md`

Los cambios dentro de una ruta trasladada se contabilizan solo como traslado. Las cuatro vistas de `10_WORKSPACE/struct/` se consolidaron desde los originales, con rutas ajustadas. La memoria, el archivo histórico, las dos políticas de exclusión y las preguntas exploratorias conservan sus bytes. Se preservaron las versiones del índice de Git y del árbol de trabajo por separado. El respaldo local previo incluye un inventario SHA-256 y se contrastó tras extraerlo en otro directorio. Para recuperar, extraer en un destino vacío, verificar allí el inventario y comparar la ruta anterior con su destino actual antes de sustituir documentos. No restaurar metadatos Git desde copias documentales.

## C. Registro de hallazgos

«Documental» significa corregido y comprobado en las fuentes. «Parcial» señala cobertura limitada. Los demás estados identifican el trabajo que aún falta. La columna de evidencia distingue la comprobación realizada de los ensayos propuestos. Los nombres abreviados de las fuentes se localizan en los índices de [gobierno](../00_GOVERNANCE/README.md), [fundamentos](../01_FOUNDATIONS/README.md), [requisitos](../02_REQUIREMENTS/README.md) y [arquitectura](../03_ARCHITECTURE/README.md).

| ID | Problema y causa | Acción | Evidencia o comprobación siguiente | Estado | Riesgo residual |
|---|---|---|---|---|---|
| AUD-001 | Git interno rechaza archivo vacío | Mantener metadatos y documentar comprobación | PROJECT_STATE §3, repetir rev-parse tras investigar origen | Bloqueado | Trabajo compartido sin historial |
| AUD-002 | Faltan cinco paquetes nativos | Identificar prerrequisitos sin instalarlos | Consulta dpkg y protocolo B00 | Bloqueado | Compilación pendiente |
| AUD-003 | Solo ejemplos de contratos | Delimitar perfil, errores y muestras | Diseño y B00-02, falta ejecutar consumidores | Parcial | Divergencia Rust y TypeScript |
| AUD-004 | Documentos fuera del índice y sin commits | Respaldo y verificación independiente | Inventario previo, cuatro entradas Git | Parcial | Copia local temporal, sin historial |
| AUD-005 | Archivo termina dentro de FR-012 | Preservar fragmento y reconstruir continuación | FOUNDATIONAL_RESOLUTIONS §16.4, veinte apartados | Documental | Requiere contraste conceptual |
| AUD-006 | Capacidades relegadas a opcionales | Revisar prioridades y recorridos | Alcance §4.9, REL-021 a REL-023 | Documental | Esfuerzo desconocido |
| AUD-007 | Estado anterior a los documentos | Actualizar inventario y pendientes | PROJECT_STATE §§3–4 y 11 | Documental | Actualizar tras cada laboratorio |
| AUD-008 | Dos ubicaciones para código | Separar fichas y producto | DEC-0014, ambos AGENTS y arquitectura de aplicación §9 | Documental | Independencia Git pendiente |
| AUD-009 | Veinte criterios insuficientes | Añadir ocho comprobaciones | Alcance §12 y matriz P0 | Documental | Sin resultados |
| AUD-010 | Comparación nula de primera raíz | Usar IS, validar base y filas | Persistencia §5 y ensayo en memoria | Documental | Driver real pendiente |
| AUD-011 | Padre o cabecera de otro cuaderno | Claves compuestas, validación adicional de fuente | Persistencia §4, rechazo en memoria y B00-15 | Documental | Falta probar núcleo |
| AUD-012 | P0 sin descomposición verificable | Agrupar 146 obligaciones y condicionar calendario | RELEASE_COVERAGE y plan semanal | Parcial | Sin estimación del equipo |
| AUD-013 | Fidelidad del editor desconocida | Delimitar bloques y conversión | Diseño, LAB-03 | Validación experimental pendiente | Pérdida de formato |
| AUD-014 | Diagnóstico sin intercambio definido | Añadir muestra, estados y retorno | Contratos §11.1, UC-0016 | Parcial | Falta esquema y LAB-10 |
| AUD-015 | Cinco enlaces con nombres divergentes | Ajustar rutas físicas | Comprobación de destinos e índices | Documental | Referencias externas desconocidas |
| AUD-016 | Cuatro necesidades omitidas | Añadir correspondencias y límites | Trazabilidad §2 | Parcial | Falta medir carga y precisar prerrequisitos |
| AUD-017 | Registrar antes de deduplicar | Marcar al encolar, excluir raíz y limitar resultados | Grafo §10, caso cíclico del protocolo | Documental | Coste en grafos densos |
| AUD-018 | Consulta con efecto persistente | Separar decisión y consulta | Contratos §12 y DOM-INV-009 | Documental | Revalidar cambios concurrentes |
| AUD-019 | Traslado con dos autoridades posibles | Coordinar composición y revisión | BOUNDED_CONTEXTS §3, B00-04 | Documental | Traslado entre cuadernos aplazado |
| AUD-020 | Sin plan ejecutable | Preparar protocolo, oráculos y evidencia | B00-01 a B00-16 | Implementación pendiente | Falta automatización |
| AUD-021 | Dispositivo de entrega desconocido | Proponer Linux solo como primer ensayo | Plan, LAB-01 y B00-13 | Decisión pendiente | Destino final sin probar |
| AUD-022 | Credenciales de distribución indefinidas | Condicionar pasarela al uso administrado | Arquitectura de IA §9, REL-026 | Decisión pendiente | Acceso, costes y privacidad |
| AUD-023 | Índices raíz vacíos | Crear entradas independientes | Ambos README con objetivos y límites | Documental | Faltan comandos reales |
| AUD-024 | Compilación incompleta | Regenerar cuatro derivados | compile_docs.py --check | Documental | Ejecutar tras nuevas ediciones |
| AUD-025 | Posible exceso de módulos | Mantener límites lógicos en proceso local | Contextos §3 y aplicación §9 | Validación experimental pendiente | Acoplamiento por observar |
| AUD-026 | Optimización avanzada sin medición | Diferir motor especializado | Grafo §14, LAB-12 | Validación experimental pendiente | Escala por medir |
| AUD-027 | Distribución prematura | Mantener despliegue local y pasarela condicional | DEC-0016 y arquitectura distribuida §3 | Documental | Revisar si cambian credenciales |
| AUD-028 | Sin estudio de efecto educativo | Separar pruebas de uso y aprendizaje | FR-019, contrastes del protocolo | Validación experimental pendiente | Utilidad longitudinal desconocida |
| AUD-029 | Propuesta parcial y decisiones sin correspondencia | Incluir segundo cambio y dependencias | Comparación de identificadores de contratos §§7–8 | Documental | Ejemplos sin esquema ejecutable |
| AUD-030 | Mapa compartido exigía una capacidad P1 | Promover REQ-0020 para dos cursos | REL-022 y matriz P0 | Documental | Perspectivas avanzadas diferidas |
| AUD-031 | Bloque de estructura local sin cierre | Cerrar Markdown y precisar autoridad | implementation/AGENTS.md §§6–7 | Documental | Estructura aún proyectada |

## D. Decisiones sustantivas

| Problema y alternativas | Elección y razón | Consecuencia y estado |
|---|---|---|
| Código junto a planes internos o raíz aparte | Separar para compartir solo material técnico | DEC-0014 expresa. Registrar correspondencia por versión en sistemas. |
| Reducir capacidades o acotar profundidad | Integrar las seis en un caso y contrastar otro | DEC-0015 expresa. Diez prioridades y límites concretos son decisiones operativas revisables. |
| Buscar un texto perdido o completar por inferencia | Conservar original y delimitar reconstrucción basada en fundamentos | FR-012 a FR-020 siguen propuestas. Verificar interpretación con terceros. |
| Implementar de inmediato todas las capas o probar una composición local | Probar tecnologías autorizadas en un proceso para aislar riesgos de escritorio e integridad | DEC-0016 autoriza el ensayo. Ningún ADR pasa a aceptado por esta razón. |
| Diferencias acumuladas o copias completas | Copias completas simplifican restauración y conflicto inicial | Provisional. Medir coste en LAB-02 y LAB-12. |
| Fusión automática o revisión explícita | Exigir nueva vista previa si cambia la base y rechazar dependencias inválidas | Provisional. Menos automatización, mayor protección del trabajo manual. |
| Propagar una corrección o investigar consecuencias | Recorrer dependencias autorizadas y registrar la decisión aparte | Invariante de autonomía. Un camino mínimo por candidato es provisional. |
| Diagnóstico único o hipótesis contrastables | Conservar condiciones, alternativas y resultados inconclusos | Principio vigente. Instrumentos sujetos a LAB-09, LAB-10 y evaluación educativa posterior. |

## E. Comparación

| Indicador | Antes | Después |
|---|---:|---:|
| Originales Markdown en 00 a 03 | 58 | 59 |
| Originales Markdown en 00 a 09 | 58 | 64 |
| Funcionales P0 / P1 / P2 / P3 | 100 / 66 / 114 / 9 | 110 / 57 / 113 / 9 |
| Calidad P0 / P1 / P2 / P3 | 36 / 26 / 14 / 0 | 36 / 26 / 14 / 0 |
| Necesidades con correspondencia explícita en §2 | 44 de 48 | 48 de 48, con límites |
| Restricciones | 43 | 43 |
| Criterios REL | 20 | 28 |
| Pruebas B00 numeradas | 13 en la auditoría | 16 documentadas |
| Destinos locales rotos en 00 a 03 | 5 | 0 |
| Resoluciones con apartado propio | 12, última incompleta | 20 |
| Decisiones generales aceptadas / propuestas | 8 / 5 | 11 / 5 |
| ADR propuestos / laboratorios pendientes | 20 / 12 | 20 / 12 |

## F. Alcance

La [matriz de profundidad](../02_REQUIREMENTS/management/INITIAL_RELEASE_SCOPE.md) establece seis mínimos, dependencias y exclusiones. La [cobertura](../02_REQUIREMENTS/management/RELEASE_COVERAGE.md) vincula cada P0 con autoridad y observación. La primera entrega sigue condicionada a recursos. El [recorrido de Fourier y su contraste](README.md) enlaza fundamentos, intervenciones, revisiones, hipótesis, asistencia, dependencias y recuperación. Las capacidades aplazadas no forman parte del criterio de éxito.

## G. Verificación y límites

En el cierre se revisaron 69 archivos Markdown activos, incluidos ambos pares de instrucciones e índices raíz y el índice auxiliar. Se resolvieron 137 enlaces locales en ese conjunto y 152 en los cuatro derivados, incluida la referencia al ancla de la memoria. Se analizaron 23 ejemplos JSON completos. Las comprobaciones distinguieron definiciones de referencias en matrices y reconocieron tanto filas como listas de invariantes.

Se compararon originales e inventario, índices, enlaces y anclas locales, cierres de bloques, marcadores de archivo, secuencias de identificadores y referencias. Se contrastaron textos y prioridades de las filas REQ y NFR, cobertura de P0, necesidades y criterios REL. Se analizaron los bloques JSON completos y se cotejaron propuesta y selección. Se regeneraron los derivados y se compararon por contenido. La revisión semántica se centró en autoridades, trayectorias, fallos y casos adversos. Estas comprobaciones no garantizan ausencia de toda ambigüedad ni sustituyen una lectura independiente.

En SQLite 3.45.1 en memoria se ejercitaron fragmentos del documento de persistencia con dos cuadernos sintéticos y coordinación de prueba. Se comprobó primera raíz, avance, repetición, identificador reutilizado, base nula obsoleta, conflicto, rechazo de segunda raíz y de padre y cabecera ajenos, integridad y claves foráneas. No se ejecutó una migración del proyecto, el motor distribuido, Rust, IPC, concurrencia real ni fallos físicos. El pseudocódigo y los diagramas se revisaron conceptualmente.

### Comprobación posterior a cada cambio

1. Ejecutar `python3 -B 10_WORKSPACE/compile_docs.py --check` desde la raíz documental.
2. Resolver los enlaces respecto del archivo que los contiene y verificar las anclas contra el destino. Excluir del recuento de definiciones los derivados, ejemplos de convenciones y citas en tablas de correspondencia.
3. Extraer las filas funcionales y de calidad por prioridad. Expandir los intervalos inclusivos de RELEASE_COVERAGE y exigir que cada P0 aparezca una vez como obligación. Comprobar cada criterio citado contra las filas de alcance. Un cambio de prioridad requiere revisar también recorridos y casos de uso.
4. Analizar los ejemplos JSON. Comparar identificador, base y conjunto de cambios de propuesta e integración. Repetir con una dependencia rechazada al preparar pruebas ejecutables.
5. Para repetir el ensayo SQL crear únicamente una base efímera en memoria, aplicar el esquema ilustrativo y orquestar los fragmentos del §5 comprobando cada resultado. Crear dos cuadernos, avanzar el primero, probar una solicitud repetida y otra alterada, luego forzar una raíz duplicada, una cabecera y un padre ajenos. Exigir rechazo y verificar integridad al terminar. No usar datos reales.

## H. Riesgos

Documentales, revisión independiente del texto reconstruido y mantenimiento de referencias externas. Técnicos, pérdida de fidelidad del editor, escritura concurrente y recuperación tras interrupción. Organizativos, historial Git y capacidad del equipo. Experimentales, empaquetado y compatibilidad del proveedor. Educativos, utilidad del diagnóstico, carga administrativa y validez de inferencias con asistencia. Un resultado de laboratorio no prueba aprendizaje.

## I. Siguiente paso

La preparación documental permite iniciar el trabajo acotado de B00 cuando se resuelvan Git y el entorno. Conservar metadatos, identificar el origen del archivo Git vacío y verificar ambas raíces. Comprobar dependencias y destino. La primera integración deberá intercambiar una llamada tipada desde una ventana al núcleo y rechazar una versión incompatible. Después persistir la primera revisión y repetir tras reinicio. No repartir contratos independientes hasta compartir muestras verificables.
