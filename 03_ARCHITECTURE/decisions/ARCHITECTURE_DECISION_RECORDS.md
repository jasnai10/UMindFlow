<!-- INICIO DE ARCHIVO 03_ARCHITECTURE/decisions/ARCHITECTURE_DECISION_RECORDS.md -->

# Registro de decisiones arquitectónicas

## 1. Propósito

Este documento conserva las principales decisiones arquitectónicas propuestas, sus alternativas y condiciones de revisión.

Las entradas se encuentran inicialmente en estado `PROPOSED` salvo indicación expresa.

DEC-0014 fija la raíz independiente, DEC-0015 el alcance operativo y DEC-0016 permite ensayar la base local. La postergación efectiva de créditos y colaboración rige por DEC-0015 y DEC-0017 aunque los razonamientos arquitectónicos de ADR-0019 y ADR-0020 sigan propuestos. Consultar el [plan de contraste](../../05_ROADMAP/README.md) antes de estabilizar cualquier mecanismo.

El registro complementa `00_GOVERNANCE/DECISION_LOG.md`.

## 2. Índice

| ID | Decisión |
|---|---|
| ADR-0001 | Arquitectura con prioridad local. |
| ADR-0002 | Aplicación de escritorio mediante Tauri. |
| ADR-0003 | Núcleo modular en Rust. |
| ADR-0004 | Separación mediante puertos y adaptadores. |
| ADR-0005 | SQLite como persistencia inicial. |
| ADR-0006 | Identidad independiente de ubicación. |
| ADR-0007 | Representación documental estructurada. |
| ADR-0008 | Motor de versionado propio acotado. |
| ADR-0009 | Propuestas e integración selectiva. |
| ADR-0010 | Grafo como representación consultable. |
| ADR-0011 | Propagación mediante dependencias explícitas. |
| ADR-0012 | Separación de actuaciones y valoraciones. |
| ADR-0013 | Proveedores de IA sustituibles. |
| ADR-0014 | Pasarela remota para credenciales administradas. |
| ADR-0015 | Procesamiento asíncrono. |
| ADR-0016 | Proyecciones de lectura selectivas. |
| ADR-0017 | Distribución progresiva. |
| ADR-0018 | Interoperabilidad documental progresiva. |
| ADR-0019 | Posponer mecanismos económicos. |
| ADR-0020 | Posponer colaboración simultánea. |

## ADR-0001 — Prioridad local

**Problema.** El estudiante necesita continuidad y control sobre información acumulada.

**Alternativas.** Persistencia central remota, almacenamiento basado exclusivamente en archivos o aplicación con almacenamiento local administrado.

**Propuesta.** Mantener inicialmente la autoridad de los materiales personales en el dispositivo.

**Consecuencias.** Será necesario resolver respaldos, recuperación, migraciones y sincronización futura.

**Revisión.** Modificaciones demostradas de las necesidades de los estudiantes o restricciones de plataforma.

## ADR-0002 — Tauri

**Problema.** Construir una aplicación instalada aprovechando experiencia web y un núcleo Rust.

**Alternativas.** Electron, Flutter, Qt y aplicación web.

**Propuesta.** Utilizar Tauri 2 como tecnología inicial de escritorio.

**Consecuencias.** Dependencia del comportamiento de las WebView y necesidad de verificar capacidades por sistema operativo.

**Revisión.** Incompatibilidad significativa del editor, distribución, accesibilidad o rendimiento.

**Contraste experimental del 22 de diciembre de 2026.** [B00](../../07_VERIFICATION/B00_RESULTS.md) permite continuar con Tauri para LAB-03 en Ubuntu amd64. Se ejecutaron la ventana, el puente y un paquete instalado sin red. Mantener la propuesta abierta para comprobar edición científica, accesibilidad y otros destinos.

## ADR-0003 — Rust modular

**Problema.** Conservar reglas reutilizables e integridad del núcleo.

**Alternativas.** Núcleo TypeScript, Python, C++ o servicios remotos especializados desde el inicio.

**Propuesta.** Implementar el núcleo principal mediante Rust y módulos delimitados.

**Consecuencias.** Coste inicial de aprendizaje y coordinación de contratos con TypeScript.

**Revisión.** Dificultades demostradas de entrega o integración que justifiquen modificar el reparto de responsabilidades.

## ADR-0004 — Puertos y adaptadores

**Problema.** Evitar que herramientas externas determinen el significado de los conceptos principales.

**Propuesta.** Introducir puertos sobre dependencias relevantes y adaptadores concretos.

**Coste.** Definición de contratos y conversiones.

**Revisión.** Abstracciones que no reduzcan dependencias reales o introduzcan complejidad innecesaria.

## ADR-0005 — SQLite

**Problema.** Persistencia local transaccional sin administrar un servidor independiente.

**Alternativas.** Archivos directos, otras bases embebidas y servidores relacionales.

**Propuesta.** Utilizar SQLite mediante un adaptador Rust.

**Consecuencias.** Gestión de escrituras concurrentes, migraciones y respaldos.

**Revisión.** Mediciones que identifiquen limitaciones relevantes para las cargas previstas.

**Contraste experimental del 22 de diciembre de 2026.** [B00](../../07_VERIFICATION/B00_RESULTS.md) permite continuar los ensayos con SQLite, copias completas, cabecera condicionada y recibos en una sola transacción. Una instancia administra el espacio. Mantener la propuesta abierta hasta contrastar volumen, migración y recuperación externa.

**Contraste 0.7.0.** [LAB-11](../../07_VERIFICATION/LAB10_12_RESULTS.md) recuperó el espacio en otro directorio mediante una instantánea y comprobó la edición posterior con las referencias originales. Quedan la portabilidad entre versiones del archivo y los ensayos de fallo físico.

## ADR-0006 — Identidad estable

**Problema.** Las estructuras y documentos cambiarán a lo largo del tiempo.

**Propuesta.** Separar identidad, revisión, ubicación y representación.

**Consecuencias.** Mayor precisión en referencias y necesidad de gestionar la continuidad de elementos.

**Revisión.** Situaciones de división, integración o sustitución que requieran ampliar las reglas actuales.

## ADR-0007 — Representación documental estructurada

**Problema.** Un documento plano dificulta preservar identidades durante modificaciones parciales.

**Propuesta.** Utilizar una estructura de bloques identificables con formatos definidos.

**Consecuencias.** Necesidad de resolver correspondencia con el editor y formatos externos.

**Revisión.** Pérdidas de fidelidad o complejidad excesiva demostradas mediante prototipos.

**Contraste experimental del 22 de diciembre de 2026.** [LAB-03](../../07_VERIFICATION/LAB03_RESULTS.md) verificó la copia v2 con secciones anidadas, bloques tipados e identidades nuevas con antecedentes al dividir y unir párrafos. La vista React de edición por bloques permite probar LAB-04. Quedan abiertas la selección del editor definitivo y la evaluación de documentos extensos.

**Contraste 0.5.0.** El [adaptador de escritura](../../04_DESIGN/SCIENTIFIC_EDITOR.md) utiliza ProseMirror por párrafo. El documento v3 conserva identidades de dominio, imagen por referencia, pie, nota con función y notación explícita. La capa visual sigue siendo sustituible. Quedan pendientes selección de varios bloques, documentos largos, edición matemática completa y conservación de originales.

## ADR-0008 — Motor de versionado

**Problema.** El versionado requiere semántica propia de documentos, relaciones y evidencias.

**Alternativas.** Git directo, historial simple de archivos y mecanismo propio.

**Propuesta.** Motor propio limitado a las operaciones necesarias, reutilizando bibliotecas existentes.

**Consecuencias.** Responsabilidad sobre consistencia, recuperación y comparación.

**Revisión.** Aparición de un mecanismo existente que satisfaga mejor los requisitos con menor coste.

## ADR-0009 — Integración selectiva

**Problema.** Las explicaciones sucesivas pueden contener correcciones y pérdidas simultáneas.

**Propuesta.** Representar modificaciones como propuestas revisables y conservar una revisión anterior.

**Consecuencias.** Necesidad de identificar cambios, dependencias y conflictos.

**Revisión.** Resultados de usabilidad que exijan modificar la granularidad o presentación.

**Contraste experimental del 22 de diciembre de 2026.** [LAB-04 y LAB-05](../../07_VERIFICATION/LAB04_05_RESULTS.md) conservaron la base, los cambios, las decisiones manuales y la revisión vigente al conciliar. Un segundo cambio de cabecera invalidó la conciliación anterior. La propuesta sigue abierta para evaluar otras operaciones, granularidad y uso con proveedores efectivos.

## ADR-0010 — Grafo consultable

**Problema.** El estudiante necesita examinar diferentes organizaciones del mismo material.

**Propuesta.** Conservar elementos y relaciones independientes de su representación visual.

**Consecuencias.** Necesidad de construir proyecciones y definir límites de consulta.

**Revisión.** Mediciones de escala y complejidad de navegación.

**Contraste experimental del 22 de diciembre de 2026.** [LAB-07](../../07_VERIFICATION/LAB06_07_RESULTS.md) verificó con datos sintéticos la proyección de colecciones y elementos sobre SQLite y la consulta de relaciones entre elementos. La vista pequeña usa controles HTML y conexiones SVG. Quedan por medir la escala y la navegación antes de elegir un motor visual definitivo.

**Contraste 0.7.0.** [LAB-12](../../07_VERIFICATION/LAB10_12_RESULTS.md) paginó las relaciones al consultar el mapa con hasta cien mil enlaces en el espacio. La legibilidad y la interacción con miles de conexiones en un mismo elemento siguen pendientes.

## ADR-0011 — Propagación explícita

**Problema.** Una modificación puede afectar razonamientos anteriores.

**Propuesta.** Utilizar inicialmente relaciones de dependencia identificables y producir solicitudes de revisión.

**Consecuencias.** La calidad de resultados dependerá de las relaciones conservadas.

**Revisión.** Evaluación posterior de mecanismos de inferencia conceptual.

**Contraste 0.6.0.** [LAB-08](../../07_VERIFICATION/LAB08_09_RESULTS.md) distingue la consulta bajo límites de la decisión expresa. Se conserva una ruta mínima por afectado y una copia del motivo por decisión. El ensayo usa el mapa vigente y una sección como unidad de propagación.

## ADR-0012 — Actuación y valoración

**Problema.** Una modificación del instrumento podría confundirse con una transformación del estudiante.

**Propuesta.** Conservar actuaciones y valoraciones mediante identidades diferenciadas.

**Consecuencias.** Posibilidad de revaluar y comparar interpretaciones.

**Revisión.** Necesidades adicionales de evidencia y conservación.

**Contraste 0.6.0.** [LAB-09](../../07_VERIFICATION/LAB08_09_RESULTS.md) fija consigna, revisión y secuencia de actuaciones. Una valoración identifica su paso de evidencia y criterio. Una regla de signo y otra de valor pueden discrepar legítimamente sobre un único envío. La adecuación educativa de los instrumentos sigue pendiente.

**Contraste 0.7.0.** [LAB-10](../../07_VERIFICATION/LAB10_12_RESULTS.md) conserva junto a la valoración una sucesión de contrastes revisables. Una convención coherente de Fourier permite revisar la hipótesis inicial sin reescribir la actuación.

## ADR-0013 — Sustitución de proveedores

**Problema.** Los proveedores pueden modificar capacidades, costes e interfaces.

**Propuesta.** Utilizar contratos de capacidades y adaptadores propios.

**Consecuencias.** Necesidad de validar diferencias entre proveedores.

**Revisión.** Costes de mantenimiento y aparición de modalidades incompatibles.

**Contraste experimental del 22 de diciembre de 2026.** [LAB-06](../../07_VERIFICATION/LAB06_07_RESULTS.md) separa la asistencia externa opcional del funcionamiento local del cuaderno. El responsable descarta exigir aceleración de hardware o ejecutar modelos en los equipos de los estudiantes. La configuración personal se limita al laboratorio. La integración administrada se mantiene sujeta a ADR-0014. La prueba remota queda abierta.

**Contraste 0.6.0.** Ante el [retiro de GPT-5 mini](https://developers.openai.com/api/docs/deprecations) se cambió el modelo del adaptador OpenAI y su opción de razonamiento. La nueva identidad se muestra antes del envío y se conserva en las intervenciones nuevas. Las solicitudes antiguas permanecen intactas. Sin ejecución remota en este corte.

**Contraste 0.7.0.** Se obtuvo [una propuesta real con GPT](../../07_VERIFICATION/LAB10_12_RESULTS.md) a partir de un ejemplo sintético. La asistencia de escritorio emplea `gpt-5.4-mini` y registra el perfil `umf-text-v3`. Falta comparar adaptadores con casos equivalentes y evaluar el resultado con estudiantes.

## ADR-0014 — Pasarela remota

**Problema.** Las credenciales financiadas por el proyecto no deben quedar expuestas en clientes distribuidos.

**Propuesta.** Utilizar infraestructura remota reducida para las solicitudes administradas.

**Consecuencias.** Necesidad de autenticación, autorización, control de costes y operación de un servicio.

**Revisión.** Incorporación de modelos locales o modalidades de credenciales personales gestionadas de manera apropiada.

## ADR-0015 — Procesamiento asíncrono

**Problema.** Algunas operaciones presentan duraciones incompatibles con la interacción inmediata.

**Propuesta.** Separar los trabajos prolongados de las operaciones interactivas y utilizar estados identificables.

**Consecuencias.** Cancelación, recuperación, tratamiento de resultados tardíos e idempotencia.

## ADR-0016 — Proyecciones selectivas

**Problema.** Determinadas consultas pueden exigir representaciones diferentes de las estructuras de escritura.

**Propuesta.** Utilizar consultas ordinarias inicialmente y proyecciones especializadas cuando exista una necesidad demostrada.

**Consecuencias.** Gestión de actualización y reconstrucción de información derivada.

**Contraste 0.7.0.** [LAB-12](../../07_VERIFICATION/LAB10_12_RESULTS.md) midió el coste de cargar documentos completos en el mapa. Una consulta de las secciones vigentes con su texto de búsqueda y páginas de relaciones evitan trasladar todo el historial al cliente. Se mantiene una única fuente persistente.

## ADR-0017 — Distribución progresiva

**Problema.** La plataforma puede requerir procesamiento y despliegue independientes durante su crecimiento.

**Propuesta.** Conservar límites modulares y extraer servicios cuando su independencia se encuentre justificada.

**Consecuencias.** Necesidad de contratos claros desde las primeras etapas.

## ADR-0018 — Interoperabilidad progresiva

**Problema.** Los formatos científicos poseen características cuya equivalencia completa requiere tratamiento especializado.

**Propuesta.** Comenzar con Markdown y expresiones matemáticas dentro de un alcance definido, incorporando Typst y LaTeX progresivamente.

**Consecuencias.** Necesidad de comunicar qué formatos se admiten y con qué fidelidad.

**Contraste experimental del 22 de diciembre de 2026.** [LAB-03](../../07_VERIFICATION/LAB03_RESULTS.md) conservó jerarquía, orden, texto y fuente matemática en el subconjunto Markdown con marcadores propios. Una importación crea identidades nuevas. El intercambio con editores que retiran comentarios y la cobertura de otras sintaxis quedan pendientes.

**Contraste 0.5.0.** El [ensayo de publicación local](../../07_VERIFICATION/STUDIO_RESULTS.md) usa Typst y Poppler sobre una plantilla controlada y datos de la revisión. La salida de distribución, el proyecto editable y Markdown tienen pérdidas distintas. La prueba no decide la adopción definitiva del motor ni resuelve el archivo personal restaurable.

## ADR-0019 — Mecanismos económicos

**Estado de alcance.** Posposición indicada por el responsable.

**Problema.** Las recompensas introducen incertidumbres educativas, económicas y operativas.

**Decisión de alcance.** Excluir el sistema de créditos. Solo se reconsiderará tras completar todo el resto del proyecto y requerirá una decisión expresa según [DEC-0017](../../00_GOVERNANCE/DECISION_LOG.md).

**Consecuencia arquitectónica propuesta.** Mantener la información de actuaciones y valoraciones independiente de cualquier mecanismo económico futuro.

## ADR-0020 — Colaboración simultánea

**Estado de alcance.** Posposición indicada por el responsable.

**Problema.** La edición concurrente distribuida introduce dificultades de sincronización, permisos y resolución de conflictos.

**Decisión de alcance.** Excluir la colaboración simultánea. Solo se reconsiderará tras completar todo el resto del proyecto y requerirá una decisión expresa según [DEC-0017](../../00_GOVERNANCE/DECISION_LOG.md).

**Consecuencia arquitectónica propuesta.** Conservar identidades, revisiones base y operaciones explícitas que protejan ante conflictos locales.

## 3. Evolución del registro

Cuando una decisión requiera mayor desarrollo podrá trasladarse a un archivo independiente conservando su identificador.

Ejemplo:

```text
decisions/
├── ARCHITECTURE_DECISION_RECORDS.md
├── ADR_0001_LOCAL_FIRST_ARCHITECTURE.md
├── ADR_0002_DESKTOP_FRAMEWORK.md
└── ADR_0003_RUST_DOMAIN_CORE.md
```

Las decisiones sustituidas deberán identificar su sucesora y conservar sus antecedentes.

<!-- FIN DE ARCHIVO 03_ARCHITECTURE/decisions/ARCHITECTURE_DECISION_RECORDS.md -->
