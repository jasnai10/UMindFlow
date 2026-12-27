# Registro de sistemas

Este directorio conserva correspondencias verificables entre responsabilidades, contratos, versiones y evidencia. El código, las migraciones, las pruebas ejecutables y las herramientas de producto se mantienen en la raíz independiente `implementation/`. Mantener los planes internos en el árbol documental.

## Estado observado el 22 de diciembre de 2026

La revisión inicial `41e337442713077ebc15c3e8994964677ad3d9dd` corresponde a la preparación técnica. El árbol de trabajo posterior generó `U-MindFlow_0.1.0_amd64.deb` para Ubuntu 24.04. El [informe B00](../07_VERIFICATION/B00_RESULTS.md) identifica fuentes, ejecutable, paquete, imagen de prueba y procedimientos. La [preparación del entorno](../09_OPERATIONS/ENGINEERING_ENVIRONMENT.md) conserva la línea base previa.

El [informe LAB-03](../07_VERIFICATION/LAB03_RESULTS.md) identifica la compilación 0.2.0 del mismo árbol local. El espacio de trabajo `lab03/` parte de una copia única de `b00/` si existe al iniciarlo. Mantenerlos separados porque 0.1.0 desconoce los documentos v2.

El [informe LAB-04 y LAB-05](../07_VERIFICATION/LAB04_05_RESULTS.md) identifica 0.3.0, el paso a SQL v2 en `lab05/` y la compatibilidad con los documentos anteriores.

El [informe LAB-06 y LAB-07](../07_VERIFICATION/LAB06_07_RESULTS.md) identifica 0.4.0 con SQL v3 en `lab07/`. Los adaptadores se compilaron y probaron con respuestas de ejemplo. La inferencia autorizada se probó después en 0.7.0.

El [informe de 0.5.0](../07_VERIFICATION/STUDIO_RESULTS.md) registra la edición científica, primera ubicación, figuras y publicación A4. La copia en `studio/` usa SQL v4 y documentos v3. Mantener las anteriores para poder contrastar el paso de versión.

El [informe de 0.6.0](../07_VERIFICATION/LAB08_09_RESULTS.md) identifica la copia en `lab09/`, SQL v5, documentos v3, 47 operaciones de intercambio y dos recorridos adicionales de escritorio.

El [informe de 0.7.0](../07_VERIFICATION/LAB10_12_RESULTS.md) identifica el espacio `lab12/`, SQL v6, documentos v3, el intercambio v1 con 54 operaciones y los adaptadores de respaldo. La ampliación de tipos requiere actualizar juntos escritorio y núcleo.

| Responsabilidad | Destino relativo a la raíz de implementación | Correspondencia y evidencia requerida |
|---|---|---|
| Escritorio y puente | `apps/desktop/` | ADR-0002, ventana Tauri, IPC y paquete ejecutados. Comparación de revisiones por identidad en REL-006 |
| Dominio y coordinación | `crates/umf-domain/` y `crates/umf-application/` | ADR-0003 y ADR-0004, edición, autorización, conflictos, restauración y cancelación ensayados |
| Persistencia | `crates/umf-storage/` y `migrations/` | ADR-0005, SQLite 3.55.0 en disco con WAL y FULL. Migraciones hasta v6 y verificación de copia independiente |
| Editor e intercambio documental | `apps/desktop/src/` y `apps/desktop/src-tauri/src/main.rs` | ADR-0007 y ADR-0018. Bloques, KaTeX local, Markdown y escritura mediante `save_markdown` |
| Publicación y figuras | `apps/desktop/src-tauri/src/book.rs`, `book.typ` y módulos `figures.rs` | Copias PNG de trabajo, proyecto Typst y PDF renderizado por página con Poppler |
| Intercambio | `contracts/` y `crates/umf-contracts/` | IPC B00 v1 ampliado, 102 muestras verificadas. Rust y TypeScript coordinados para documentos v1 a v3 |
| Pruebas | `tests/` y `crates/umf-application/src/tests.rs` | Catorce procesos Tauri, lector SQLite independiente, instalación limpia, transición desde 0.6.0 y fallos inyectados |
| Integración y conflictos | `apps/desktop/src/ProposalPanel.tsx` y módulos Rust `proposals.rs` de dominio, aplicación y almacenamiento | ADR-0009. Propuestas manuales y simuladas, conciliación de tres estados, decisiones y recibos |
| Adaptadores | `crates/umf-providers/` | ADR-0013. Una propuesta real con OpenAI. Anthropic y Google sin inferencia comprobada |
| Mapa | `apps/desktop/src/KnowledgeMap.tsx` y módulos Rust `graph.rs` | ADR-0010. Colecciones y referencias por identidad de sección en LAB-07 |
| Consecuencias | `apps/desktop/src/Impact.tsx`, `impact.rs` en dominio, aplicación y almacenamiento, migración 005 | ADR-0011, LAB-08. Recorrido acotado, exclusiones, explicación y decisiones independientes |
| Aprendizaje y valoración | `apps/desktop/src/Learning.tsx`, `learning.rs` en las tres capas y migración 005 | ADR-0012, LAB-09. Actividades por revisión, pasos y referencias a evidencia inmutable |
| Contraste | `apps/desktop/src/Diagnosis.tsx` y módulos `diagnosis.rs`, migración 006 | LAB-10. Hipótesis y actividad por valoración, pasos revisables sin mutar el intento |
| Protección del espacio | `useCheckpoint.ts`, `Archive.tsx`, `drafts.rs` y módulos `archive.rs` | LAB-11. Borrador, copia con comprobación de integridad y otra ventana local |
| Rendimiento | `tests/scale.py`, `tests/scale.js`, `catalog.rs` y `graph.rs` | LAB-12. Proyección del contenido vigente al abrir el mapa y relaciones por páginas |

Al incorporar un sistema, registrar la revisión o artefacto exacto, plataforma, rutas comprobadas, versiones de contratos y almacenamiento, consumidores, cambios incompatibles y referencia al informe reproducible. Mantener versiones anteriores y distinguir compilación, ejecución y verificación. Si una referencia no está disponible, declarar la ausencia. Consultar [estado](../00_GOVERNANCE/PROJECT_STATE.md) y [verificación](../07_VERIFICATION/README.md).
