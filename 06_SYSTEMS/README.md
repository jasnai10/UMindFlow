# Registro de sistemas

Este directorio conserva correspondencias verificables entre responsabilidades, contratos, versiones y evidencia. El código, las migraciones, las pruebas ejecutables y las herramientas de producto se mantienen en la raíz independiente `implementation/`. Mantener los planes internos en el árbol documental.

## Estado observado al 23 de diciembre de 2026

La revisión inicial `41e337442713077ebc15c3e8994964677ad3d9dd` corresponde a la preparación técnica. El árbol de trabajo posterior generó `U-MindFlow_0.1.0_amd64.deb` para Ubuntu 24.04. El [informe B00](../07_VERIFICATION/B00_RESULTS.md) identifica fuentes, ejecutable, paquete, imagen de prueba y procedimientos. La [preparación del entorno](../09_OPERATIONS/ENGINEERING_ENVIRONMENT.md) conserva la línea base previa.

El [informe LAB-03](../07_VERIFICATION/LAB03_RESULTS.md) identifica la compilación 0.2.0 del mismo árbol local. El espacio de trabajo `lab03/` parte de una copia única de `b00/` si existe al iniciarlo. Mantenerlos separados porque 0.1.0 desconoce los documentos v2.

El [informe LAB-04 y LAB-05](../07_VERIFICATION/LAB04_05_RESULTS.md) identifica 0.3.0, el paso a SQL v2 en `lab05/` y la compatibilidad con los documentos anteriores.

El [informe LAB-06 y LAB-07](../07_VERIFICATION/LAB06_07_RESULTS.md) identifica 0.4.0 con SQL v3 en `lab07/`. Los adaptadores se compilaron y probaron con respuestas de ejemplo. La inferencia autorizada se probó después en 0.7.0.

El [informe de 0.5.0](../07_VERIFICATION/STUDIO_RESULTS.md) registra la edición científica, primera ubicación, figuras y publicación A4. La copia en `studio/` usa SQL v4 y documentos v3. Mantener las anteriores para poder contrastar el paso de versión.

El [informe de 0.6.0](../07_VERIFICATION/LAB08_09_RESULTS.md) identifica la copia en `lab09/`, SQL v5, documentos v3, 47 operaciones de intercambio y dos recorridos adicionales de escritorio.

El [informe de 0.7.0](../07_VERIFICATION/LAB10_12_RESULTS.md) identifica el espacio `lab12/`, SQL v6, documentos v3, el intercambio v1 con 54 operaciones y los adaptadores de respaldo. La ampliación de tipos requiere actualizar juntos escritorio y núcleo.

El [informe de escritura 0.8.0](../07_VERIFICATION/WRITER_RESULTS.md) registra SQL v7, instantáneas v4, CodeMirror y la composición Typst del proyecto por secciones en el espacio `writer/`.

El [informe de biblioteca 0.9.0](../07_VERIFICATION/LIBRARY_RESULTS.md) registra el espacio `library/`, SQL v7, lectura de instantáneas v1 a v5 y nuevas revisiones v5. El contrato v1 incluye 55 operaciones con 110 muestras. Cambian juntos cliente, esquema y núcleo.

El [informe de 0.10.0](../07_VERIFICATION/FOLIO_RESULTS.md) identifica el espacio `folio/`, SQL v7, escritura de instantáneas v6 y lectura desde v1. Las 55 operaciones del sobre v1 se comprueban con 113 muestras. El alta de una división se guarda en una revisión del cuaderno mediante `setLayout`.

El [informe de 0.10.1](../07_VERIFICATION/TREE_RESULTS.md) registra la navegación por divisiones bajo cada cuaderno. `list_notebooks` admite `withDivisions`. Se distribuyen juntos el cliente y el núcleo. Se conservan las 55 operaciones, el espacio `folio/` y las versiones de SQLite e instantánea.

El [informe de 0.11.0](../07_VERIFICATION/FOLDERS_RESULTS.md) identifica la nueva ubicación `shelves/`, SQL v8, instantáneas v6, 56 operaciones y 128 muestras. La copia desde `folio/` conserva la fuente. Se distribuyen juntos el núcleo y el cliente.

El [informe de 0.12.0](../07_VERIFICATION/TRASH_RESULTS.md) identifica `shelves-v2/`, SQL v9, instantáneas v6, 56 operaciones y 138 muestras. Se amplían `list_notebooks` y `organize_library`. El primer arranque puede copiar la base anterior de `shelves/`.

En [0.15.0](../07_VERIFICATION/COMPOSER_RESULTS.md) la aplicación usa IPC v1, 56 operaciones, 153 muestras y SQL v9. Admite instantáneas v1 a v8. El diseño de tres a seis columnas generales en cualquier división requiere v8. Las plantillas personales se guardan en el perfil local. Una plantilla aplicada genera operaciones ordinarias del editor. La versión 0.15.1 cambia la disposición en pantalla y mantiene estos contratos.

En [0.14.2](../07_VERIFICATION/TOOLBAR_RESULTS.md) se amplían los estilos opcionales del cuaderno. El contrato de línea admite `font` y el de títulos admite `font`, `spacing` e `indent`. Se conservan SQL v9, IPC v1 y las 56 operaciones. Los lectores anteriores pueden rechazar los nuevos campos. Mantener juntos cliente y núcleo.

En [0.14.1](../07_VERIFICATION/TYPOGRAPHY_RESULTS.md) se incorporan `removeSection` y el destino opcional de `moveBlock` en los cambios de revisión y borrador. El núcleo limita los movimientos a una división. Se actualizan juntos Rust, el esquema, los tipos de TypeScript y 151 muestras compartidas. Continúan IPC v1 con 56 operaciones, SQL v9 y la biblioteca `shelves-v3`. Los formatos de instantánea permanecen vigentes.

En [0.14.0](../07_VERIFICATION/STYLE_RESULTS.md), la biblioteca principal reside en `shelves-v3/`. El contrato IPC v1 conserva 56 operaciones. Sus 143 muestras incluyen la edición de estilo de sección y los atributos de título, cabecera y pie. SQLite conserva el esquema v9. Las instantáneas con estos atributos usan v7 y las restantes se siguen escribiendo en v6. El cambio de versión exige actualizar cliente y núcleo juntos.

En [0.13.3](../07_VERIFICATION/LAYOUT_RESULTS.md), la división guarda los tamaños en marcas de texto y en reglas de títulos del preámbulo Typst. Las anchuras y el zoom son preferencias locales del cliente. IPC v1, SQL v9 e instantáneas v6 mantienen sus contratos.

En [0.13.2](../07_VERIFICATION/PAPER_RESULTS.md), el cliente deriva la estructura y los saltos de hoja del contenido de la división. Las preferencias locales de vista y escala se mantienen fuera del documento y de las exportaciones. Se conservan IPC v1, SQL v9 e instantáneas v6.

El [escritorio 0.13.1](../07_VERIFICATION/DESKTOP_RESULTS.md) reutiliza el mismo espacio, los contratos y las revisiones de 0.13.0. La barra de escritura y la biblioteca se integran con el mentor contextual, la línea temporal de revisiones y los paneles de comparación. La medición de ventanas y las capturas de `tests/workbench.py` requieren la característica `native-test`. El paquete de uso se construye sin ella.

El [informe de 0.13.0](../07_VERIFICATION/MENTOR_RESULTS.md) conserva `shelves-v2/`, SQL v9, instantáneas v6 y el contrato IPC v1. El escritorio añade `WorkspaceTools.tsx`, `mentor.ts`, el panel de `Assistance.tsx` y la vista estructural de LaTeX. El núcleo conserva los estilos por línea al integrar cambios de texto.

| Responsabilidad | Destino relativo a la raíz de implementación | Correspondencia y evidencia requerida |
|---|---|---|
| Escritorio y puente | `apps/desktop/` | ADR-0002, ventana Tauri, IPC y paquete ejecutados. Comparación de revisiones por identidad en REL-006 |
| Dominio y coordinación | `crates/umf-domain/` y `crates/umf-application/` | ADR-0003 y ADR-0004, edición, autorización, conflictos, restauración y cancelación ensayados |
| Persistencia | `crates/umf-storage/` y `migrations/` | ADR-0005, SQLite 3.55.0 en disco con WAL y FULL. Migraciones hasta v9 y verificación de copia independiente |
| Editor e intercambio documental | `apps/desktop/src/` y `apps/desktop/src-tauri/src/main.rs` | ADR-0007 y ADR-0018. Bloques, KaTeX local, Markdown y escritura mediante `save_markdown` |
| Escritura por perfiles | `WritingTools.tsx`, `CodeEditor.tsx`, `SourcePanel.tsx`, `project.ts`, `Resource.tsx` y `src-tauri/src/project.rs` | REQ-0314 a REQ-0319. Principal editable y archivos auxiliares. Medios en la migración 007. Ensayos propios en `tests/writer.py` |
| Biblioteca, texto libre y archivos | `apps/desktop/src/Library.tsx`, `VisualEditor.tsx`, `ProjectTree.tsx`, `files.ts`, `crates/umf-domain/src/project.rs` | REQ-0320 a REQ-0324. `rename_notebook`, revisión de estilos y árbol relativo. Ensayos en `tests/library.py` y `tests/ubuntu/installed.py` |
| Arrastre y papelera | `apps/desktop/src/LibraryMenu.tsx`, `apps/desktop/src/useLibraryDrag.ts`, `migrations/009_trash.sql` y `crates/umf-storage/src/trash.rs` | REQ-0320 y AC-SW-20. Movimiento de ramas, eliminación reversible, restauración y comprobación del mapa |
| Carpetas opcionales | `migrations/008_folders.sql`, `crates/umf-storage/src/folders.rs`, `apps/desktop/src/FolderDialog.tsx` y `folders.ts` | REQ-0320. Ubicación y movimiento independientes del mapa. Ensayos en `tests/folders.py` y `crates/umf-application/src/folder_tests.rs` |
| Árbol de cuadernos | `apps/desktop/src/Library.tsx`, `Divisions.tsx`, `divisions.ts` y `crates/umf-storage/src/catalog.rs` | REQ-0326. Carpetas y libros diferenciados. Rótulos del borrador vigente o de la cabecera. Navegación por cuaderno y división en `tests/library.py` |
| Divisiones, plantillas y vista de páginas | `divisions.ts`, `Divisions.tsx`, `Templates.tsx`, `publication.ts`, `project.ts` y `umf-domain/src/lib.rs` | REQ-0325 a REQ-0328. Revisión común con índice y salida por división. Ensayos en `scripts/folio.test.mjs` y `tests/library.py` |
| Publicación y figuras | `apps/desktop/src-tauri/src/book.rs`, `book.typ` y módulos `figures.rs` | Copias PNG de trabajo, proyecto Typst y PDF renderizado por página con Poppler |
| Intercambio | `contracts/` y `crates/umf-contracts/` | IPC B00 v1 ampliado, 138 muestras verificadas. Rust y TypeScript coordinados para documentos v1 a v6 |
| Pruebas | `tests/` y `crates/umf-application/src/tests.rs` | Regresión, perfiles de escritura, divisiones, lector SQLite independiente, instalación limpia, transiciones desde 0.9.0 y 0.10.1 y fallos inyectados |
| Integración y conflictos | `apps/desktop/src/ProposalPanel.tsx` y módulos Rust `proposals.rs` de dominio, aplicación y almacenamiento | ADR-0009. Propuestas manuales y simuladas, conciliación de tres estados, decisiones y recibos |
| Adaptadores | `crates/umf-providers/` | ADR-0013. Una propuesta real con OpenAI. Anthropic y Google sin inferencia comprobada |
| Mapa | `apps/desktop/src/KnowledgeMap.tsx` y módulos Rust `graph.rs` | ADR-0010. Colecciones y referencias por identidad de sección en LAB-07 |
| Consecuencias | `apps/desktop/src/Impact.tsx`, `impact.rs` en dominio, aplicación y almacenamiento, migración 005 | ADR-0011, LAB-08. Recorrido acotado, exclusiones, explicación y decisiones independientes |
| Aprendizaje y valoración | `apps/desktop/src/Learning.tsx`, `learning.rs` en las tres capas y migración 005 | ADR-0012, LAB-09. Actividades por revisión, pasos y referencias a evidencia inmutable |
| Contraste | `apps/desktop/src/Diagnosis.tsx` y módulos `diagnosis.rs`, migración 006 | LAB-10. Hipótesis y actividad por valoración, pasos revisables sin mutar el intento |
| Protección del espacio | `useCheckpoint.ts`, `Archive.tsx`, `drafts.rs` y módulos `archive.rs` | LAB-11. Borrador, copia con comprobación de integridad y otra ventana local |
| Rendimiento | `tests/scale.py`, `tests/scale.js`, `catalog.rs` y `graph.rs` | LAB-12. Proyección del contenido vigente al abrir el mapa y relaciones por páginas |

Al incorporar un sistema, registrar la revisión o artefacto exacto, plataforma, rutas comprobadas, versiones de contratos y almacenamiento, consumidores, cambios incompatibles y referencia al informe reproducible. Mantener versiones anteriores y distinguir compilación, ejecución y verificación. Si una referencia no está disponible, declarar la ausencia. Consultar [estado](../00_GOVERNANCE/PROJECT_STATE.md) y [verificación](../07_VERIFICATION/README.md).
