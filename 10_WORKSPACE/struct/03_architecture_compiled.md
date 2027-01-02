# 03_ARCHITECTURE — Compilación auxiliar

Vista generada. Consultar y editar los originales enlazados. Los enlaces se resuelven desde esta compilación.

---

Original [03_ARCHITECTURE/README.md](../../03_ARCHITECTURE/README.md)

<!-- INICIO DE ARCHIVO 03_ARCHITECTURE/README.md -->

# Arquitectura de U-MindFlow

Este directorio establece la arquitectura de referencia para la construcción y evolución de U-MindFlow.

Su propósito consiste en transformar los fundamentos conceptuales y los requisitos del producto en una organización de software que permita construir, utilizar, verificar y mantener la plataforma durante su evolución.

La arquitectura deberá proporcionar una base suficientemente concreta para coordinar el desarrollo actual y conservar las posibilidades de crecimiento que justifican el proyecto.

## 1. Preguntas que debe responder la arquitectura

- ¿Qué responsabilidades existen dentro del sistema?
- ¿Quién posee autoridad sobre cada clase de información?
- ¿Qué componentes pueden modificarla?
- ¿Qué dependencias existen entre componentes?
- ¿Qué operaciones deben permanecer disponibles sin conexión?
- ¿Cómo se conserva el trabajo ante fallos?
- ¿Cómo se representa la evolución de un cuaderno?
- ¿Cómo se relacionan documentos, conocimientos, estructuras y evidencias?
- ¿Cómo se incorpora inteligencia artificial sin comprometer la independencia de los materiales?
- ¿Qué responsabilidades requieren procesamiento remoto?
- ¿Cómo puede evolucionar el sistema cuando aumenten sus capacidades y usuarios?
- ¿Qué decisiones deben adoptarse antes del desarrollo paralelo?
- ¿Qué incertidumbres pueden resolverse mediante prototipos?

## 2. Organización documental

### Documentos generales

- [Descripción general](../../03_ARCHITECTURE/ARCHITECTURE_OVERVIEW.md).
- [Factores determinantes](../../03_ARCHITECTURE/ARCHITECTURE_DRIVERS.md).
- [Selección tecnológica](../../03_ARCHITECTURE/TECHNOLOGY_STACK.md).

### Dominio e información

- [Arquitectura de dominio](../../03_ARCHITECTURE/domain/DOMAIN_ARCHITECTURE.md).
- [Contextos delimitados](../../03_ARCHITECTURE/domain/BOUNDED_CONTEXTS.md).
- [Arquitectura de información](../../03_ARCHITECTURE/domain/INFORMATION_ARCHITECTURE.md).

### Aplicación y ejecución

- [Arquitectura de aplicación](../../03_ARCHITECTURE/application/APPLICATION_ARCHITECTURE.md).
- [Arquitectura de escritorio](../../03_ARCHITECTURE/application/DESKTOP_ARCHITECTURE.md).
- [Comunicación y contratos](../../03_ARCHITECTURE/application/COMMUNICATION_AND_CONTRACTS.md).

### Subsistemas especializados

- [Mapa de conocimientos](../../03_ARCHITECTURE/subsystems/KNOWLEDGE_GRAPH_ARCHITECTURE.md).
- [Versionado](../../03_ARCHITECTURE/subsystems/VERSIONING_ARCHITECTURE.md).
- [Aprendizaje y evaluación](../../03_ARCHITECTURE/subsystems/LEARNING_AND_ASSESSMENT_ARCHITECTURE.md).
- [Inteligencia artificial](../../03_ARCHITECTURE/subsystems/AI_ARCHITECTURE.md).
- [Documentos y medios](../../03_ARCHITECTURE/subsystems/DOCUMENT_AND_MEDIA_ARCHITECTURE.md).

### Infraestructura

- [Persistencia](../../03_ARCHITECTURE/infrastructure/PERSISTENCE_ARCHITECTURE.md).
- [Seguridad y privacidad](../../03_ARCHITECTURE/infrastructure/SECURITY_AND_PRIVACY.md).
- [Arquitectura distribuida](../../03_ARCHITECTURE/infrastructure/DISTRIBUTED_ARCHITECTURE.md).
- [Fiabilidad y rendimiento](../../03_ARCHITECTURE/infrastructure/RELIABILITY_AND_PERFORMANCE.md).

### Decisiones y verificación

- [Registros de decisiones](../../03_ARCHITECTURE/decisions/ARCHITECTURE_DECISION_RECORDS.md).
- [Validación arquitectónica](../../03_ARCHITECTURE/decisions/ARCHITECTURE_VALIDATION.md).

## 3. Dependencias documentales

La arquitectura deberá conservar correspondencia con:

- La memoria fundacional.
- El mandato de `00_GOVERNANCE/`.
- Las resoluciones conceptuales de `01_FOUNDATIONS/`.
- Los requisitos de `02_REQUIREMENTS/`.
- Los diseños detallados de `04_DESIGN/`.
- Las actividades de verificación de `07_VERIFICATION/`.
- Los resultados de investigación de `08_RESEARCH/`.
- Los procedimientos operativos de `09_OPERATIONS/`.

## 4. Horizonte de implementación

Se distinguen tres horizontes.

### H1 — Primera entrega

Aplicación de escritorio funcional, persistencia local, cuaderno, revisiones, integración selectiva, actividades, diagnóstico acotado, mapa y propagación básica.

### H2 — Producto personal consolidado

Herramientas científicas, búsqueda avanzada, estructuras múltiples, medios, recuperación integral, integración externa y evaluación longitudinal.

### H3 — Ecosistema distribuido

Sincronización, colaboración, infraestructura especializada, procesamiento remoto escalable, clientes adicionales y servicios económicos.

La consideración de H2 y H3 deberá evitar incompatibilidades estructurales innecesarias.

Las responsabilidades de H2 y H3 no se consideran automáticamente compromisos de implementación de H1.

## 5. Estado

DEC-0016 autoriza el ensayo local. El [perfil B00](../../04_DESIGN/README.md) selecciona un subconjunto operativo de los ejemplos. Revisar mediante laboratorios antes de estabilizar los ADR. La arquitectura de referencia contempla más capacidades que la entrega.

La presente edición constituye una propuesta de arquitectura.

Los registros de decisión permanecen pendientes de aprobación cuando no exista una decisión expresa previa.

La realización de prototipos y pruebas deberá determinar qué decisiones pueden estabilizarse.

<!-- FIN DE ARCHIVO 03_ARCHITECTURE/README.md -->

---

Original [03_ARCHITECTURE/ARCHITECTURE_DRIVERS.md](../../03_ARCHITECTURE/ARCHITECTURE_DRIVERS.md)

<!-- INICIO DE ARCHIVO 03_ARCHITECTURE/ARCHITECTURE_DRIVERS.md -->

# Factores determinantes de la arquitectura

## 1. Propósito

La arquitectura de U-MindFlow deberá justificarse mediante situaciones que el sistema necesita resolver.

Las decisiones tecnológicas se examinarán considerando los requisitos funcionales, los atributos de calidad y las consecuencias de mantener o modificar cada alternativa.

## 2. Factores principales

| ID | Factor | Consecuencia arquitectónica |
|---|---|---|
| DRV-01 | Continuidad del trabajo | Persistencia local y recuperación. |
| DRV-02 | Conservación de antecedentes | Revisiones y referencias históricas. |
| DRV-03 | Integración selectiva | Representación estructurada de modificaciones. |
| DRV-04 | Organización múltiple | Identidades independientes de ubicaciones. |
| DRV-05 | Propagación de cambios | Relaciones tipificadas y consultas inversas. |
| DRV-06 | Evaluación revisable | Separación entre actuación y valoración. |
| DRV-07 | Autonomía | Control explícito de intervenciones. |
| DRV-08 | Privacidad | Límites de acceso y selección de contexto. |
| DRV-09 | Sustitución tecnológica | Puertos, adaptadores y formatos propios. |
| DRV-10 | Trabajo simultáneo del equipo | Contratos compartidos y módulos independientes. |
| DRV-11 | Disponibilidad limitada de tiempo | Implementación incremental. |
| DRV-12 | Evolución futura | Fronteras estables y migraciones. |
| DRV-13 | Procesamiento especializado | Tareas asíncronas y extracción selectiva. |
| DRV-14 | Portabilidad | Formatos exportables y respaldos verificables. |

## 3. Escenarios que condicionan la arquitectura

### AS-01 — Pérdida de conectividad

El estudiante está editando un cuaderno cuando pierde la conexión.

El sistema deberá conservar las operaciones locales y distinguir las capacidades remotas indisponibles.

### AS-02 — Modificación mientras se procesa una solicitud

Una intervención de IA se solicita sobre R12.

Durante el procesamiento el estudiante crea R13.

La respuesta posterior deberá identificar su base R12 y evitar sustituir R13 sin conciliación.

### AS-03 — Fallo después de confirmar

El almacenamiento confirma una revisión y la aplicación se interrumpe antes de comunicar el resultado.

Al reiniciar, la revisión deberá poder recuperarse.

La repetición de la misma operación identificada no deberá crear automáticamente una segunda revisión equivalente.

### AS-04 — Reorganización

Una sección aparece en un curso y un proyecto.

Su traslado dentro del curso deberá conservar las referencias del proyecto.

### AS-05 — Cambio de interpretación

El estudiante modifica una premisa utilizada en varios documentos.

La plataforma deberá identificar dependencias pertinentes sin clasificar automáticamente todos los documentos como incorrectos.

### AS-06 — Sustitución de proveedor

Un proveedor de IA deja de ofrecer una capacidad.

Los documentos y revisiones anteriores deberán permanecer interpretables.

El sistema podrá seleccionar una alternativa compatible o comunicar la limitación.

### AS-07 — Sustitución de evaluador

Una nueva rúbrica cambia la interpretación de una actividad anterior.

La actuación original deberá conservar su fecha, contenido y condiciones.

### AS-08 — Crecimiento personal

Una persona acumula años de documentos y materiales.

La aplicación deberá evitar cargar simultáneamente todo el historial y todos los medios para abrir un único cuaderno.

### AS-09 — Crecimiento de usuarios

La cantidad de solicitudes remotas aumenta considerablemente.

La infraestructura remota deberá poder crecer sin exigir que todas las operaciones documentales locales se trasladen al servidor.

### AS-10 — Recuperación independiente

El estudiante desea recuperar su archivo personal en una instalación nueva sin disponer del proveedor de IA utilizado originalmente.

Los materiales incluidos en el respaldo deberán permanecer recuperables.

## 4. Conflictos entre atributos de calidad

| Decisión | Beneficio | Coste o riesgo |
|---|---|---|
| Mayor granularidad | Precisión de relaciones y cambios. | Complejidad y almacenamiento. |
| Historial exhaustivo | Reconstrucción detallada. | Volumen, privacidad y navegación. |
| Procesamiento local | Disponibilidad y control. | Recursos del dispositivo. |
| Procesamiento remoto | Acceso a mayor capacidad. | Dependencia, coste y transmisión. |
| Servicios independientes | Escalabilidad diferenciada. | Operación y fallos parciales. |
| Mayor automatización | Reducción de trabajo instrumental. | Sustitución de actividad intelectual. |
| Consistencia inmediata de vistas | Información sincronizada. | Latencia de escritura. |
| Proyecciones asíncronas | Respuesta rápida. | Vista temporalmente desactualizada. |

## 5. Orden inicial de protección

Ante conflictos de alcance se propone preservar especialmente:

1. Integridad de materiales y revisiones.
2. Control del estudiante.
3. Recuperación.
4. Coherencia de identidades y referencias.
5. Separación entre observaciones e interpretaciones.
6. Experiencia integrada.
7. Rendimiento suficiente.
8. Extensibilidad.
9. Capacidades adicionales.

Una mejora estética o una capacidad opcional no justificará comprometer el estado confirmado del cuaderno.

## 6. Restricciones temporales

La primera entrega dispone de un horizonte aproximado de cuatro semanas.

Las decisiones deberán considerar:

- Disponibilidad del equipo.
- Experiencia previa.
- Curva de aprendizaje.
- Complejidad del entorno.
- Coste de integración.
- Capacidad para ejecutar pruebas.
- Tiempo necesario para preparar una distribución utilizable.

## 7. Criterio para introducir complejidad

Antes de incorporar una dependencia, servicio o capa adicional deberán identificarse:

1. El problema concreto.
2. La alternativa más sencilla disponible.
3. El beneficio esperado.
4. El coste presente.
5. El coste de postergar la decisión.
6. La forma de verificar que el mecanismo aporta valor.

<!-- FIN DE ARCHIVO 03_ARCHITECTURE/ARCHITECTURE_DRIVERS.md -->

---

Original [03_ARCHITECTURE/ARCHITECTURE_OVERVIEW.md](../../03_ARCHITECTURE/ARCHITECTURE_OVERVIEW.md)

<!-- INICIO DE ARCHIVO 03_ARCHITECTURE/ARCHITECTURE_OVERVIEW.md -->

# Descripción general de la arquitectura

| Campo | Valor |
|---|---|
| Identificador | `UMF-ARCHITECTURE` |
| Versión | 0.1 |
| Estado | `PROPOSED` |
| Referencias | A05, A07, A08, A09, A10, A12 y A13 |

## 1. Problema arquitectónico

U-MindFlow debe combinar actividades que introducen necesidades tecnológicas considerablemente diferentes.

El estudiante necesita escribir y modificar documentos con una respuesta inmediata.

El sistema debe conservar años de revisiones y permitir recuperar estados anteriores.

La organización del conocimiento requiere relaciones y perspectivas que pueden crecer considerablemente.

Las intervenciones de inteligencia artificial pueden depender de infraestructura remota.

Los instrumentos de evaluación pueden cambiar con el tiempo.

Las futuras actividades de colaboración requerirán resolver permisos, sincronización y conflictos.

Una arquitectura que trate todas estas responsabilidades de manera idéntica introducirá compromisos difíciles de justificar.

## 2. Estrategia general

Se propone una arquitectura híbrida con prioridad local.

El sistema estará constituido inicialmente por:

1. Una aplicación de escritorio.
2. Una interfaz de usuario basada en tecnologías web.
3. Un núcleo de dominio implementado en Rust.
4. Una capa de coordinación de casos de uso.
5. Una infraestructura de persistencia local.
6. Adaptadores para herramientas y servicios externos.
7. Una pasarela remota reducida cuando resulte necesaria para el procesamiento de IA.

La aplicación deberá conservar utilidad cuando se encuentre desconectada.

Los servicios remotos ampliarán las capacidades disponibles en las circunstancias correspondientes.

## 3. Estilos arquitectónicos

### 3.1. Prioridad local

Los materiales personales creados en el dispositivo se conservarán inicialmente bajo control de la aplicación local y del estudiante.

Las operaciones fundamentales comprenderán:

- Apertura.
- Creación.
- Edición.
- Guardado.
- Consulta de revisiones.
- Comparación.
- Organización.
- Consulta de evidencias existentes.
- Exportación básica.

La indisponibilidad de servicios externos deberá afectar únicamente a las capacidades que realmente dependan de ellos.

### 3.2. Núcleo modular

Las responsabilidades locales se organizarán mediante módulos con límites explícitos.

Los módulos podrán compartir un despliegue y determinados mecanismos de infraestructura.

Cada responsabilidad conservará una autoridad identificable sobre sus reglas y operaciones.

### 3.3. Orientación al dominio

La arquitectura utilizará los conceptos del producto para organizar responsabilidades.

Las entidades de almacenamiento, los componentes visuales y las respuestas de los proveedores deberán interpretarse mediante el modelo de dominio aplicable.

### 3.4. Puertos y adaptadores

El dominio y los casos de uso definirán qué operaciones necesitan del exterior.

Las herramientas concretas implementarán esas operaciones mediante adaptadores.

Este mecanismo se aplicará especialmente a:

- Persistencia.
- Inteligencia artificial.
- Sistema de archivos.
- Procesamiento de documentos.
- Exportación.
- Evaluación especializada.
- Identidad y tiempo.
- Búsqueda.

### 3.5. Comunicación mediante acontecimientos

Los acontecimientos importantes podrán desencadenar actividades posteriores.

Una revisión confirmada puede requerir:

- Actualizar un índice.
- Revisar relaciones.
- Invalidar una representación derivada.
- Identificar materiales relacionados.
- Actualizar una línea temporal.

Las consecuencias que puedan realizarse después de confirmar la operación principal podrán procesarse de manera asíncrona.

### 3.6. Separación selectiva de escritura y lectura

Las operaciones que cambian la información deberán aplicar las reglas e invariantes correspondientes.

Las consultas podrán utilizar representaciones adaptadas a su finalidad.

La vista general de un grafo, el historial y una búsqueda pueden utilizar estructuras de lectura diferentes sin alterar el significado de la información principal.

La primera implementación podrá resolver la mayoría de las consultas directamente mediante SQLite.

### 3.7. Distribución selectiva

Una responsabilidad podrá extraerse a un proceso o servicio independiente cuando existan razones relacionadas con aislamiento, seguridad, escalabilidad, recursos, mantenimiento o disponibilidad.

La distribución deberá justificarse mediante necesidades observables.

## 4. Diagrama de contexto

```mermaid
flowchart TD
    Student["Estudiante"]
    Desktop["Aplicación U-MindFlow"]
    Local["Archivo personal"]
    AI["Proveedor de IA"]
    Gateway["Pasarela de IA"]
    Resources["Materiales externos"]
    Science["Herramientas científicas"]
    Remote["Servicios futuros"]

    Student --> Desktop
    Desktop --> Local
    Desktop --> Resources
    Desktop -.->|Credenciales administradas| Gateway
    Gateway -.-> AI
    Desktop -.-> Science
    Desktop -.-> Remote
```

## 5. Contenedores iniciales

| Contenedor | Responsabilidad |
|---|---|
| Desktop WebView | Presentación, edición e interacción. |
| Desktop Core | Coordinación de operaciones y acceso autorizado al sistema operativo. |
| Domain Core | Reglas de conocimiento, documentos, revisiones y aprendizaje. |
| Local Database | Persistencia transaccional estructurada. |
| Local Asset Store | Materiales binarios y archivos administrados. |
| AI Gateway | Intermediación de solicitudes remotas cuando corresponda. |
| AI Provider | Procesamiento automático externo. |

La separación entre Desktop Core y Domain Core representa inicialmente un límite lógico dentro de la aplicación Rust.

## 6. Distribución de autoridad

| Información | Autoridad principal |
|---|---|
| Documento personal | Núcleo documental local. |
| Revisión confirmada | Versioning, con almacenamiento como adaptador. |
| Organización personal | Contexto de organización. |
| Relación aceptada | Contexto de conocimiento y relaciones. |
| Representación visual | Proyección de lectura correspondiente. |
| Propuesta de IA | Assistance conserva procedencia y resultado. Versioning decide la aplicación documental según la selección del estudiante. |
| Intento del estudiante | Contexto de actividades. |
| Valoración | Assessment registra la interpretación y el instrumento identificado. |
| Archivo importado | Copia o referencia definida durante la incorporación. |
| Credenciales de servicio del proyecto | Infraestructura remota autorizada. |
| Datos derivados | Mecanismo de proyección reconstruible. |

## 7. Flujo principal

Una modificación propuesta por inteligencia artificial atravesará las siguientes responsabilidades.

1. La interfaz identifica el contenido seleccionado.
2. El caso de uso recupera una revisión de referencia.
3. Se construye un contexto autorizado.
4. Un adaptador solicita una intervención.
5. El resultado se transforma en una propuesta interna.
6. El estudiante examina las modificaciones.
7. El motor de versionado valida la propuesta seleccionada.
8. La unidad de trabajo registra revisión, decisiones, recibo y trabajos derivados necesarios.
9. Tras confirmar se pueden consultar consecuencias candidatas. Solo una decisión explícita registra un pendiente de revisión.
10. La interfaz presenta el resultado confirmado.
11. Las proyecciones correspondientes se actualizan.

Cada paso deberá conservar su responsabilidad y sus condiciones de fallo.

## 8. Vista de dependencias internas

```mermaid
flowchart TD
    UI["Presentación"]
    IPC["Adaptador de escritorio"]
    APP["Aplicación"]
    DOMAIN["Dominio"]
    PORTS["Puertos"]
    INFRA["Adaptadores de infraestructura"]
    DB["SQLite y archivos"]
    REMOTE["Servicios externos"]

    UI --> IPC
    IPC --> APP
    APP --> DOMAIN
    APP --> PORTS
    INFRA --> PORTS
    INFRA --> DB
    INFRA --> REMOTE
```

Las flechas hacia los puertos representan dependencias de código.

En ejecución, la aplicación utilizará los adaptadores que hayan sido configurados para implementar esos contratos.

## 9. Propiedades arquitectónicas prioritarias

- Integridad del archivo personal.
- Independencia de los proveedores.
- Identidad estable.
- Trazabilidad.
- Versionado recuperable.
- Disponibilidad local.
- Separación entre contenido y aprendizaje.
- Intervenciones revisables.
- Sustitución de mecanismos de evaluación.
- Capacidad de crecimiento progresivo.

## 10. Exclusiones arquitectónicas iniciales

La primera entrega no requiere:

- Un sistema completo de microservicios.
- Un orquestador de contenedores.
- Un intermediario distribuido de eventos.
- Una base de datos especializada en grafos.
- Una infraestructura de colaboración en tiempo real.
- Una base de datos vectorial obligatoria.
- Un motor general de ejecución de extensiones externas.
- Infraestructura de facturación.
- Sincronización multidispositivo completa.
- Una implementación integral de event sourcing.

Estas posibilidades podrán revisarse cuando exista una necesidad técnica suficiente.

<!-- FIN DE ARCHIVO 03_ARCHITECTURE/ARCHITECTURE_OVERVIEW.md -->

---

Original [03_ARCHITECTURE/TECHNOLOGY_STACK.md](../../03_ARCHITECTURE/TECHNOLOGY_STACK.md)

<!-- INICIO DE ARCHIVO 03_ARCHITECTURE/TECHNOLOGY_STACK.md -->

# Selección tecnológica

## 1. Principios de selección

Las tecnologías deberán evaluarse considerando:

- Adecuación funcional.
- Madurez.
- Calidad de las herramientas de desarrollo.
- Facilidad de integración.
- Rendimiento.
- Portabilidad.
- Curva de aprendizaje.
- Capacidad de mantenimiento.
- Costes.
- Licencia y condiciones de distribución.
- Posibilidad de sustitución.

Las selecciones de esta edición constituyen propuestas sujetas a validación técnica.

## 2. Aplicación de escritorio

### Selección propuesta

Tauri 2.

### Justificación

Permite estudiar una arquitectura de aplicación de escritorio que combina una interfaz desarrollada mediante tecnologías web y un núcleo implementado en Rust.

La separación resulta compatible con la experiencia previa del equipo en desarrollo web y con la intención de utilizar Rust para las operaciones centrales.

### Alternativas

- Electron.
- Flutter Desktop.
- Qt.
- Aplicación web progresiva.
- Interfaces nativas específicas de cada sistema.

### Aspectos por comprobar

- Rendimiento del editor.
- Consistencia entre sistemas operativos.
- Interacción con el portapapeles.
- Manejo de archivos.
- Coste de distribución.
- Integración de bibliotecas científicas.
- Accesibilidad.
- Disponibilidad de mecanismos de actualización.

## 3. Núcleo

### Selección propuesta

Rust.

### Responsabilidades

- Identidades.
- Reglas de dominio.
- Validación de operaciones.
- Historial.
- Integración.
- Acceso a información persistente.
- Procesamiento local.
- Comunicación autorizada con servicios externos.

### Criterio de utilización

Rust se concentrará inicialmente en responsabilidades que necesiten integridad, reutilización o acceso a infraestructura local.

La interacción visual permanecerá en la interfaz.

## 4. Frontend

### Selección propuesta

- React.
- TypeScript.
- Vite.
- Tailwind CSS o CSS modular.

La selección definitiva de la estrategia de estilos podrá realizarse dentro del diseño de interacción.

### Estado de interfaz

Se comenzará mediante los mecanismos de estado y contexto disponibles en React.

Una biblioteca especializada podrá incorporarse cuando se identifiquen necesidades compartidas de edición, navegación o sincronización de vistas.

No se introducirán simultáneamente varios mecanismos globales de estado sin una responsabilidad claramente diferenciada.

## 5. Editor científico

### Selección candidata

Tiptap sobre ProseMirror.

### Responsabilidades esperadas

- Edición estructurada.
- Bloques.
- Encabezados.
- Operaciones de selección.
- Extensiones.
- Fórmulas.
- Integración visual de propuestas.

### Prueba de decisión

Antes de estabilizar la elección se deberá demostrar:

1. Conservación de identidades de bloques.
2. Edición de expresiones matemáticas.
3. Recuperación después de guardar y abrir.
4. Comparación de revisiones.
5. Selección parcial de modificaciones.
6. Capacidad de importar y exportar el subconjunto acordado.
7. Tratamiento de contenido no reconocido.
8. Compatibilidad de licencia de las capacidades concretas utilizadas.

### Alternativas

- ProseMirror con integración directa.
- Lexical.
- CodeMirror para edición centrada en texto fuente.
- Editor simplificado propio limitado al alcance inicial.

## 6. Representación matemática

KaTeX constituye la primera herramienta candidata para representar expresiones matemáticas.

Se conservará la expresión fuente de cada fórmula.

Cuando una expresión quede fuera del subconjunto admitido deberá poder recuperarse sin pérdida silenciosa.

MathJax y herramientas adicionales podrán examinarse posteriormente.

## 7. Grafo

React Flow constituye la primera herramienta candidata para representar elementos y relaciones interactivas.

La definición de nodos visuales permanecerá separada de la identidad de los objetos principales.

Para cargas visuales mayores se podrán investigar:

- Sigma.js.
- Renderizado mediante Canvas.
- Renderizado especializado mediante GPU.
- Agregaciones y niveles de detalle.
- Diseños precalculados.

La sustitución del mecanismo gráfico no deberá exigir una migración conceptual de las relaciones.

## 8. Persistencia local

### Selección propuesta

SQLite mediante `rusqlite`.

### Justificación

La primera implementación requiere transacciones locales, consultas estructuradas y persistencia sin un servicio de base de datos independiente.

Se evaluará la utilización de una versión de SQLite incorporada y fijada dentro de la construcción para reducir diferencias entre entornos.

### Decisiones pendientes

- Modo de diario.
- Configuración de durabilidad.
- Estrategia de conexiones.
- Índices.
- Extensiones disponibles.
- Estrategia de migraciones.
- Copias de respaldo.
- Compatibilidad entre versiones.

## 9. Versionado

Se implementará un motor de dominio acotado en Rust.

Podrá utilizar bibliotecas existentes para:

- Diferencias entre secuencias.
- Comparación textual.
- Identificadores.
- Serialización.
- Compresión futura.

La semántica de la revisión, la procedencia, los conflictos y las referencias se mantendrá dentro del dominio de UMF.

## 10. Inteligencia artificial

La primera integración propuesta corresponde a modelos GPT mediante un adaptador.

El modelo específico se seleccionará después de evaluar tareas representativas.

- Corrección matemática.
- Comparación de interpretaciones.
- Generación de modificaciones.
- Preguntas orientadoras.
- Seguimiento de formatos.
- Diagnóstico.
- Tratamiento de incertidumbre.
- Latencia.
- Coste.

La plataforma deberá permitir un adaptador de prueba determinista.

## 11. Infraestructura remota

Para la primera entrega se propone Rust con Axum cuando resulte necesario implementar una pasarela controlada por el proyecto.

Python con FastAPI será una alternativa razonable si la experiencia del equipo o el procesamiento especializado lo justifican.

Se evitará implementar las mismas reglas de dominio en dos lenguajes de manera independiente.

## 12. Herramientas científicas y multimedia

Se considerarán progresivamente:

| Herramienta | Finalidad |
|---|---|
| Typst | Composición científica y generación de documentos. |
| LaTeX | Interoperabilidad académica especializada. |
| Monaco Editor | Edición avanzada de código. |
| FFmpeg | Procesamiento multimedia. |
| Python | Procesamiento científico y experimentación. |
| SQLite FTS5 | Búsqueda textual local. |
| Tantivy | Búsqueda especializada cuando exista una necesidad suficiente. |
| PostgreSQL | Persistencia de servicios remotos futuros. |

## 13. Política de dependencias

Las versiones concretas se fijarán durante la preparación del entorno.

Se conservarán archivos de bloqueo aplicables.

Las dependencias relevantes deberán disponer de una finalidad identificable y condiciones de distribución compatibles con el proyecto.

El equipo deberá revisar las condiciones de las funciones específicas utilizadas, especialmente cuando existan ediciones comerciales o capacidades sujetas a licencias diferenciadas.

## 14. Referencias técnicas iniciales

- https://v2.tauri.app/
- https://doc.rust-lang.org/
- https://react.dev/
- https://www.typescriptlang.org/
- https://www.sqlite.org/
- https://docs.rs/rusqlite/
- https://tiptap.dev/
- https://prosemirror.net/
- https://katex.org/
- https://reactflow.dev/
- https://typst.app/docs/
- https://platform.openai.com/docs/

<!-- FIN DE ARCHIVO 03_ARCHITECTURE/TECHNOLOGY_STACK.md -->

---

Original [03_ARCHITECTURE/application/APPLICATION_ARCHITECTURE.md](../../03_ARCHITECTURE/application/APPLICATION_ARCHITECTURE.md)

<!-- INICIO DE ARCHIVO 03_ARCHITECTURE/application/APPLICATION_ARCHITECTURE.md -->

# Arquitectura de aplicación

## 1. Organización general

La aplicación utilizará una separación entre cuatro responsabilidades principales.

1. Presentación.
2. Aplicación.
3. Dominio.
4. Infraestructura.

El dominio conservará las reglas fundamentales.

La aplicación coordinará casos de uso.

La infraestructura proporcionará mecanismos concretos.

La presentación facilitará la interacción del estudiante.

## 2. Presentación

Responsabilidades:

- Navegación.
- Edición.
- Selección.
- Representación del historial.
- Comparación visual.
- Presentación de mapas.
- Recopilación de respuestas.
- Explicación de errores.
- Estado de operaciones.
- Preferencias de interacción.

La presentación podrá mantener estado local transitorio.

La información persistente confirmada deberá obtenerse mediante los casos de uso correspondientes.

Una representación visual almacenada en memoria no establecerá por sí sola el estado confirmado del sistema.

## 3. Aplicación

Los casos de uso coordinarán las operaciones necesarias para alcanzar un resultado identificable.

Ejemplos:

- `CreateCourse`.
- `CreateNotebook`.
- `SaveDraft`.
- `CommitRevision`.
- `CompareRevisions`.
- `RequestRevisionProposal`.
- `ApplyProposal`.
- `RestoreRevision`.
- `CreateRelation`.
- `FindAffectedMaterials`.
- `CreateQuestion`.
- `StartActivity`.
- `SubmitAttempt`.
- `RequestHint`.
- `AssessAttempt`.
- `ExportNotebook`.

Cada operación deberá identificar:

- Entrada.
- Condiciones.
- Reglas aplicables.
- Información consultada.
- Modificaciones.
- Resultado.
- Errores.
- Consecuencias.

## 4. Puertos

Se definirán contratos de entrada y salida.

### Puertos de entrada

Representan operaciones que otros componentes pueden solicitar.

### Puertos de salida

Representan capacidades externas que la aplicación necesita utilizar.

Ejemplos candidatos:

```rust
pub trait NotebookRepository {
    fn load(
        &self,
        notebook_id: NotebookId,
    ) -> Result<Notebook, RepositoryError>;
}

pub trait RevisionRepository {
    fn load_revision(
        &self,
        revision_id: RevisionId,
    ) -> Result<Revision, RepositoryError>;
}
```

Los fragmentos son ilustrativos.

Los contratos definitivos deberán resolver transacciones, concurrencia, propiedad de datos y ejecución asíncrona según la operación.

## 5. Adaptadores

Ejemplos:

| Puerto | Adaptador inicial |
|---|---|
| Persistencia documental | SQLite. |
| Archivos | Sistema de archivos local. |
| IA | Pasarela de proveedor. |
| IA de prueba | Respuestas sintéticas controladas. |
| Exportación | Markdown. |
| Reloj | Reloj del sistema. |
| Identidad | Generación local de UUID. |
| Búsqueda | Consultas SQLite. |

Los adaptadores deberán transformar los formatos externos a los modelos definidos por la aplicación.

## 6. Transacciones

Los casos de uso que modifiquen varias estructuras relacionadas deberán poder ejecutarse mediante una unidad de trabajo.

Ejemplo de integración:

1. Tras autorizar, comprobar el recibo de solicitud y, solo si es nueva, la revisión vigente.
2. Validar la propuesta, la base, las decisiones y sus dependencias.
3. Crear una revisión.
4. Conservar referencias.
5. Registrar decisiones.
6. Cambiar la referencia vigente.
7. Registrar trabajos posteriores recuperables.
8. Registrar el recibo del resultado y confirmar. Notificar después del éxito.

La transacción deberá coordinarse desde una responsabilidad de aplicación o infraestructura claramente identificada.

Los repositorios no deberán confirmar independientemente operaciones que necesiten conservar consistencia conjunta.

## 7. Operaciones síncronas y asíncronas

### Operaciones de respuesta inmediata

- Modificación visual.
- Selección de elementos.
- Navegación local sencilla.
- Operaciones de edición en memoria.

### Operaciones locales coordinadas

- Guardado.
- Recuperación.
- Creación de revisiones.
- Integración.
- Consultas estructuradas.

### Operaciones potencialmente prolongadas

- Solicitudes de IA.
- Procesamiento de documentos.
- Reconocimiento de imágenes.
- Indexación extensa.
- Análisis de consecuencias a gran escala.
- Exportaciones complejas.

Las operaciones prolongadas deberán permitir informar de su estado sin bloquear innecesariamente la interfaz.

## 8. Acontecimientos internos

Se utilizarán inicialmente dos mecanismos.

### Notificación transitoria

Permite comunicar a la interfaz que debe consultar un estado actualizado.

Su pérdida deberá poder resolverse mediante una nueva consulta.

### Trabajo durable

Permite garantizar que una consecuencia importante permanezca pendiente después de un reinicio.

Ejemplo:

Una revisión que exige actualizar determinadas proyecciones podrá registrar un trabajo pendiente dentro de la misma transacción.

Un trabajador local podrá procesarlo posteriormente.

Se evitará exigir un intermediario externo de mensajes durante la primera fase.

## 9. Estructura propuesta del código

```text
implementation/
├── Cargo.toml
├── apps/
│   └── desktop/
│       ├── package.json
│       ├── src/
│       │   ├── app/
│       │   ├── features/
│       │   │   ├── workspace/
│       │   │   ├── notebook/
│       │   │   ├── history/
│       │   │   ├── knowledge/
│       │   │   ├── learning/
│       │   │   └── assistance/
│       │   ├── components/
│       │   ├── adapters/
│       │   └── shared/
│       └── src-tauri/
│           ├── Cargo.toml
│           ├── capabilities/
│           └── src/
│               ├── commands/
│               ├── bootstrap/
│               ├── state/
│               └── lib.rs
├── crates/
│   ├── umf-domain/
│   ├── umf-application/
│   ├── umf-storage/
│   ├── umf-providers/
│   └── umf-contracts/
├── services/
│   └── ai-gateway/
├── contracts/
│   ├── schemas/
│   ├── examples/
│   └── fixtures/
├── migrations/
├── tools/
└── tests/
    ├── integration/
    ├── recovery/
    └── end_to_end/
```

La estructura representa destinos posibles bajo la raíz independiente. La pasarela solo corresponde a un despliegue que administre credenciales del proyecto o requiera control remoto justificado. B00 funciona sin servicios.

Las carpetas se crearán conforme exista contenido que justifique su presencia.

## 10. Responsabilidades de los paquetes Rust

### `umf-domain`

- Entidades.
- Objetos de valor.
- Invariantes.
- Servicios de dominio.
- Identidades.
- Errores de dominio.

### `umf-application`

- Casos de uso.
- Puertos.
- Coordinación de transacciones.
- Políticas de aplicación.
- Coordinación de acontecimientos.

### `umf-storage`

- Repositorios SQLite.
- Migraciones.
- Persistencia de archivos.
- Implementación de unidades de trabajo.
- Consultas especializadas.

### `umf-providers`

- Clientes de servicios externos.
- Adaptadores de IA.
- Transformación de respuestas.
- Adaptadores de prueba.

### `umf-contracts`

- Tipos de transferencia.
- Errores compartidos.
- Versiones de contratos.
- Mecanismos de generación o comprobación de esquemas.

### `src-tauri`

- Inicialización.
- Registro de comandos.
- Configuración de dependencias.
- Ciclo de vida.
- Integración con el sistema operativo.

El punto de inicialización será responsable de ensamblar las implementaciones concretas.

## 11. Reglas de dependencia

| Componente | Puede depender de |
|---|---|
| Domain | Bibliotecas generales justificadas. |
| Application | Domain y contratos internos de aplicación. |
| Storage | Application y Domain. |
| Providers | Application y tipos pertinentes. |
| Contracts | Tipos de transporte independientes de la interfaz. |
| Desktop Core | Application, Storage, Providers y Contracts. |
| Frontend | Contratos de transporte y adaptadores de interacción. |

Se evitarán ciclos de dependencias entre paquetes.

Las conversiones entre contratos externos y modelos internos se situarán en los límites correspondientes.

## 12. Trabajo paralelo

El equipo podrá comenzar el desarrollo de:

- Editor mediante documentos sintéticos.
- Grafo mediante colecciones y relaciones sintéticas.
- Adaptadores de IA mediante contratos y respuestas de prueba.
- Persistencia mediante casos de uso mínimos.

El primer objetivo de integración será abrir la aplicación, crear un curso, conservar un cuaderno y recuperarlo.

La segunda integración conectará revisiones, propuestas y selección de cambios.

La tercera integrará intentos, intervenciones, diagnósticos y consecuencias.

<!-- FIN DE ARCHIVO 03_ARCHITECTURE/application/APPLICATION_ARCHITECTURE.md -->

---

Original [03_ARCHITECTURE/application/COMMUNICATION_AND_CONTRACTS.md](../../03_ARCHITECTURE/application/COMMUNICATION_AND_CONTRACTS.md)

<!-- INICIO DE ARCHIVO 03_ARCHITECTURE/application/COMMUNICATION_AND_CONTRACTS.md -->

# Comunicación y contratos

## 1. Propósito

Los contratos permiten desarrollar componentes de manera independiente y establecer qué información puede intercambiarse entre ellos.

Una interfaz gráfica y un núcleo de persistencia podrán avanzar simultáneamente cuando compartan una definición suficientemente precisa de sus operaciones.

## 2. Canales de comunicación

| Canal | Finalidad |
|---|---|
| IPC de Tauri | Comunicación entre WebView y núcleo local. |
| Invocación interna | Coordinación entre aplicación y dominio. |
| Puertos | Acceso a capacidades de infraestructura. |
| Acontecimientos locales | Notificación de cambios confirmados. |
| HTTP sobre TLS | Comunicación con servicios remotos. |
| Archivos | Importación, exportación y respaldo. |

## 3. Clases de interacción

### Comando

Solicita una modificación de estado.

Ejemplos:

- `create_course`.
- `commit_revision`.
- `apply_proposal`.

### Consulta

Solicita información sin modificar el estado principal.

Ejemplos:

- `get_notebook`.
- `list_revisions`.
- `get_graph`.
- `get_attempt`.

### Acontecimiento

Comunica un suceso ocurrido.

Ejemplos:

- `revision_committed`.
- `proposal_ready`.
- `assessment_recorded`.

### Trabajo

Representa una operación potencialmente prolongada.

Ejemplos:

- Generar una propuesta.
- Procesar un documento.
- Reconstruir un índice.

## 4. Convenciones

Se propone:

- Nombres de comandos locales en `snake_case`.
- Propiedades JSON en `camelCase`.
- Tipos compartidos en `PascalCase`.
- Identificadores externos representados como cadenas.
- Fechas mediante ISO 8601 cuando correspondan.
- Versión explícita para contratos que puedan evolucionar independientemente.
- Errores identificables mediante códigos estables.

Los modelos de dominio de Rust no deberán utilizarse automáticamente como contratos externos.

El [perfil experimental](../../04_DESIGN/README.md) precisa la versión y el contexto de llamada. Los ejemplos son cargas útiles independientes, sin envoltura de transporte. Los §§7–8 sí forman una pareja. Los identificadores legibles son sintéticos. Las fechas de intercambio incluyen zona. Una respuesta de éxito contiene `status` y `data`, un error contiene `status` y `error`. Un resultado de trabajo se recupera por su identificador.

## 5. Contrato ilustrativo de creación de curso

### Entrada

```json
{
  "requestId": "request-001",
  "workspaceId": "workspace-001",
  "title": "Señales y Sistemas",
  "description": "Fundamentos y representaciones de señales"
}
```

### Resultado

```json
{
  "status": "success",
  "data": {
    "collectionId": "collection-001",
    "type": "course",
    "title": "Señales y Sistemas"
  }
}
```

El núcleo generará la identidad persistente y validará que el espacio sea accesible.

## 6. Contrato ilustrativo de revisión

```json
{
  "requestId": "request-002",
  "notebookId": "notebook-001",
  "expectedRevisionId": "revision-012",
  "changes": [
    {
      "operation": "replaceBlock",
      "targetBlockId": "block-003",
      "newContent": {
        "type": "paragraph",
        "text": "El desplazamiento temporal conserva la magnitud del espectro bajo las condiciones indicadas."
      }
    }
  ],
  "message": "Precisar la propiedad de desplazamiento"
}
```

El núcleo deberá validar:

- Identidad del cuaderno.
- Presencia de `expectedRevisionId`. Aceptar valor nulo solo con cabecera nula y para crear la primera revisión.
- Pertenencia y vigencia de la revisión cuando existe.
- Existencia de los destinos de modificación y novedad de las identidades creadas.
- Compatibilidad de la operación.
- Contenido admitido.
- Posibilidad de confirmar la modificación.

## 7. Contrato de propuesta

```json
{
  "proposalId": "proposal-001",
  "notebookId": "notebook-001",
  "baseRevisionId": "revision-012",
  "origin": "ai",
  "interventionId": "intervention-001",
  "status": "pending",
  "changes": [
    {
      "changeId": "change-001",
      "operation": "replaceBlock",
      "targetBlockId": "block-003",
      "requiredChangeIds": [],
      "reason": "Con la convención directa negativa y un retraso, el exponente lleva signo negativo.",
      "newContent": {
        "type": "equation",
        "source": "X(f)e^{-j2\\pi ft_0}"
      }
    },
    {
      "changeId": "change-002",
      "operation": "removeBlock",
      "targetBlockId": "block-004",
      "requiredChangeIds": [],
      "reason": "Se propone abreviar retirando el ejemplo."
    }
  ]
}
```

La propuesta constituye información pendiente de decisión.

Su recepción no produce una revisión confirmada.

## 8. Contrato de integración

```json
{
  "requestId": "request-003",
  "proposalId": "proposal-001",
  "expectedRevisionId": "revision-012",
  "decisions": [
    {
      "changeId": "change-001",
      "action": "accept"
    },
    {
      "changeId": "change-002",
      "action": "reject"
    }
  ]
}
```

El sistema verificará que las decisiones correspondan a cambios existentes y que sus dependencias sean compatibles.

El resultado preserva `block-004` y reemplaza `block-003`. `preview_merge` calcula sin escribir sobre la misma entrada semántica. `apply_proposal` exige una decisión por cambio, sin repetidos ni referencias ajenas. Para `edit` incluir `newContent` validado de reemplazo. Rechazar ciclos y dependencias ausentes, rechazadas o incompatibles. Si todo se rechaza, usar `reject_proposal` sin nueva revisión. La propuesta permanece inmutable durante la revisión y el núcleo vuelve a calcular el resultado al confirmar. Si la base, cabecera esperada y vigente no coinciden, devolver `REVISION_CONFLICT` y conservar el trabajo manual.

## 9. Contrato de relación

```json
{
  "requestId": "request-004",
  "sourceElementId": "block-020",
  "targetElementId": "block-003",
  "relationType": "dependsOn",
  "status": "accepted",
  "justification": "La derivación utiliza la propiedad indicada."
}
```

Para `dependsOn`, el elemento origen depende del elemento destino.

Esta orientación deberá mantenerse consistente en las consultas de propagación.

## 10. Contrato de intento

```json
{
  "requestId": "request-005",
  "activityId": "activity-001",
  "attemptId": "attempt-001",
  "response": {
    "format": "markdown",
    "content": "La magnitud permanece constante porque el factor complejo tiene módulo uno."
  },
  "submit": true
}
```

La identidad del intento deberá haber sido emitida o reconocida por el núcleo.

Las intervenciones conocidas se recuperarán desde sus registros.

## 11. Contrato de valoración

```json
{
  "assessmentId": "assessment-001",
  "attemptId": "attempt-001",
  "criterionVersion": "1.0",
  "evaluatorType": "automated",
  "status": "completed",
  "claims": [
    {
      "capability": "interpretation",
      "result": "supported",
      "rationale": "La respuesta identifica correctamente el módulo del factor."
    },
    {
      "capability": "independentDerivation",
      "result": "insufficientEvidence",
      "rationale": "No se solicitó una derivación durante esta actividad."
    }
  ]
}
```

### 11.1. Diagnóstico posterior a una actuación

El [perfil de 0.6.0](../../04_DESIGN/README.md) concreta los ejemplos de los §§10 y 11 para el escritorio. El intento nace de `start_activity` con instrumento versionado y revisión fija. Cada actuación posterior comprueba `notebookId`, `attemptId` y `expectedEntries`. La comprobación de una capacidad devuelve una valoración con un único criterio por registro. Las operaciones de pista y valoración usan reglas locales, sin crear una solicitud remota. [LAB-10](../../07_VERIFICATION/LAB10_12_RESULTS.md) añade la consulta y el contraste a petición del estudiante.

En el escritorio 0.7.0, `requestId` pertenece al sobre de escritura. `diagnose_attempt` y `get_diagnosis` relacionan `notebookId`, `attemptId` y `assessmentId`. `answer_contrast` verifica además `diagnosisId` y `expectedContrasts`. Una segunda respuesta conserva la anterior. El ejemplo de diseño que sigue ilustra el significado de los datos. Para implementar un consumidor rigen los [contratos ejecutables](../../implementation/contracts/README.md).

El borrador usa `get_draft` y `save_draft` con control de revisión y generación. El mapa pide secciones vigentes mediante `list_notebooks` con `withSections`, solicita `get_graph` con `overview` y pagina con `list_relations`. Las copias se eligen por identificador en el puente de escritorio. La interfaz carece de acceso directo a rutas de SQLite.

El comando de trabajo `diagnose_attempt` recibe `requestId`, `attemptId` y `assessmentId` de la misma actuación. Validar acceso, respuesta y revisión original. El resultado de ejemplo corresponde a un intento distinto al del §11.

```json
{
  "diagnosisId": "diagnosis-002",
  "status": "awaitingEvidence",
  "attemptId": "attempt-002",
  "assessmentId": "assessment-002",
  "observation": "Aparece un exponente positivo para un retraso.",
  "hypotheses": [
    {"hypothesisId":"h1","status":"hypothesized","reason":"Podría usar otra convención."},
    {"hypothesisId":"h2","status":"hypothesized","reason":"Puede haber invertido la sustitución."}
  ],
  "foundationElementId": "block-003",
  "contrastActivityId": "activity-003",
  "interventionId": "intervention-002"
}
```

Assessment conserva la observación y versiones de interpretación. Learning vincula la actividad de contraste, su nuevo intento y el retorno al original. Si falta evidencia, admitir lista vacía con `status` igual a `inconclusive` y motivo, sin exigir actividad o fundamento inventados. Cada hipótesis puede cambiar de estado independientemente. La revisión del estudiante se registra aparte del grado de respaldo. Ver [semántica educativa](../../03_ARCHITECTURE/subsystems/LEARNING_AND_ASSESSMENT_ARCHITECTURE.md).

## 12. Catálogo mínimo de operaciones

| Operación | Clase | Responsabilidad |
|---|---|---|
| `open_workspace` | Comando | Espacio personal. |
| `create_workspace` | Comando | Espacio personal. |
| `get_workspace_summary` | Consulta | Espacio personal. |
| `create_course` | Comando | Organización. |
| `update_collection`, `retire_collection` | Comando | Organización. |
| `search_materials` | Consulta | Búsqueda. |
| `list_collections` | Consulta | Organización. |
| `create_notebook` | Comando | Documentos. |
| `list_notebooks` | Consulta | Catálogo y proyección opcional de secciones vigentes. |
| `get_notebook` | Consulta | Documentos. |
| `get_draft` | Consulta | Documentos. |
| `save_draft` | Comando | Documentos. |
| `commit_revision` | Comando | Versionado. |
| `list_revisions` | Consulta | Versionado. |
| `get_revision` | Consulta | Versionado. |
| `compare_revisions` | Consulta | Versionado. |
| `restore_revision` | Comando | Versionado. |
| `request_proposal` | Trabajo | Asistencia. |
| `get_proposal` | Consulta | Asistencia y versionado. |
| `preview_merge` | Consulta | Versionado. |
| `apply_proposal` | Comando | Versionado. |
| `reject_proposal` | Comando | Versionado. |
| `create_relation` | Comando | Conocimiento. |
| `remove_relation` | Comando | Conocimiento. |
| `get_graph` | Consulta | Proyección de conocimiento. |
| `list_relations` | Consulta | Enlaces paginados del mapa. |
| `find_impacts` | Consulta | Consecuencias. |
| `record_impact_review` | Comando | Consecuencias. |
| `get_question`, `list_questions` | Consulta | Exploración. |
| `update_question` | Comando | Exploración. |
| `create_question` | Comando | Exploración. |
| `start_activity` | Comando | Aprendizaje. |
| `submit_attempt` | Comando | Aprendizaje. |
| `request_hint` | Trabajo | Asistencia. |
| `assess_attempt` | Trabajo | Evaluación. |
| `get_assessment` | Consulta | Evaluación. |
| `diagnose_attempt` | Comando local en 0.7.0 | Diagnóstico. |
| `answer_contrast` | Comando | Historia de los contrastes. |
| `export_notebook` | Comando | Portabilidad. |
| `get_attempt`, `get_diagnosis` | Consulta | Aprendizaje y evaluación. |
| `get_job` | Consulta | Procesamiento. |
| `start_test_job` | Trabajo | Solo laboratorio B00. |
| `cancel_job` | Comando | Procesamiento. |

Crear, renombrar y mover secciones son operaciones dentro de `commit_revision`. Evitar un segundo comando que modifique la composición fuera de la revisión. `find_impacts` recibe `rootElementId`, `previousRevisionId`, `sourceRevisionId` (nueva), `maxDepth` y `maxResults`. Devuelve `candidates`, `references` informativas y `truncated` según la política del núcleo. `record_impact_review` recibe `requestId`, `sourceRevisionId`, `affectedElementId`, `relationIds` y la decisión `reviewRequired` o `dismissed`. Confirmar con identidad de registro y estado. El rechazo de una sugerencia no elimina la dependencia. En 0.6.0 el registro exige además la raíz, la revisión anterior, la cabecera observada y la identidad de la decisión previa o nulo. También permite cerrar como `resolved` una revisión pendiente. La interfaz consulta el historial con `list_impact_reviews`.

## 13. Errores

Se utilizará una representación estructurada.

```json
{
  "status": "error",
  "error": {
    "code": "REVISION_CONFLICT",
    "message": "El documento cambió después de generar la propuesta.",
    "retryable": false,
    "details": {
      "expectedRevisionId": "revision-012",
      "currentRevisionId": "revision-013"
    }
  }
}
```

Categorías iniciales:

| Código | Significado |
|---|---|
| `INVALID_INPUT` | Entrada incompatible. |
| `ELEMENT_NOT_FOUND` | Elemento inexistente. |
| `ACCESS_DENIED` | Operación sin autorización suficiente. |
| `REVISION_CONFLICT` | Revisión esperada diferente de la vigente. |
| `INVALID_RELATION` | Relación incompatible. |
| `INVALID_STRUCTURE` | Organización inválida. |
| `STORAGE_FAILURE` | Fallo de persistencia. |
| `DISK_SPACE_EXHAUSTED` | Espacio insuficiente identificado. |
| `PROVIDER_UNAVAILABLE` | Servicio externo indisponible. |
| `PROVIDER_RESPONSE_INVALID` | Resultado externo incompatible. |
| `OPERATION_CANCELLED` | Operación cancelada. |
| `UNSUPPORTED_FORMAT` | Formato no admitido. |
| `CONVERSION_LOSS` | Conversión que requiere comunicar pérdidas. |
| `INCOMPATIBLE_SCHEMA` | Esquema incompatible. |
| `REQUEST_ID_REUSED` | Identificador reutilizado con una operación diferente. |

La insuficiencia de evidencia constituirá un resultado educativo válido cuando corresponda.

No deberá tratarse necesariamente como un fallo técnico.

## 14. Idempotencia

Las operaciones que puedan repetirse accidentalmente deberán utilizar una identidad de solicitud cuando su duplicación produzca consecuencias persistentes.

La aplicación deberá poder reconocer una solicitud previamente confirmada y recuperar su resultado.

Una solicitud con el mismo identificador y contenido diferente deberá tratarse como una incompatibilidad.

Para conseguir esta propiedad, el registro de confirmación deberá encontrarse dentro de la misma unidad transaccional que el efecto local correspondiente.

La garantía sobre operaciones remotas dependerá adicionalmente del contrato del proveedor.

## 15. Compatibilidad

Los contratos compartidos deberán disponer de una única definición principal o de mecanismos de generación y verificación de equivalencia.

Se conservarán ejemplos válidos e inválidos.

Una modificación incompatible deberá comunicarse a los consumidores antes de integrarse.

Los campos opcionales nuevos deberán disponer de interpretación documentada.

## 16. Datos sintéticos compartidos

Se propone mantener ejemplos identificados mediante archivos como:

```text
contracts/
├── schemas/
│   ├── notebook.schema.json
│   ├── revision.schema.json
│   ├── proposal.schema.json
│   └── assessment.schema.json
└── fixtures/
    ├── empty_workspace.json
    ├── fourier_notebook.json
    ├── revision_history.json
    ├── partial_merge.json
    ├── stale_proposal.json
    ├── knowledge_graph.json
    ├── assisted_attempt.json
    └── assessment_result.json
```

El frontend y el núcleo deberán poder ejecutar comprobaciones sobre las mismas representaciones de intercambio.

<!-- FIN DE ARCHIVO 03_ARCHITECTURE/application/COMMUNICATION_AND_CONTRACTS.md -->

---

Original [03_ARCHITECTURE/application/DESKTOP_ARCHITECTURE.md](../../03_ARCHITECTURE/application/DESKTOP_ARCHITECTURE.md)

<!-- INICIO DE ARCHIVO 03_ARCHITECTURE/application/DESKTOP_ARCHITECTURE.md -->

# Arquitectura de escritorio

## 1. Propósito

La aplicación de escritorio deberá proporcionar un entorno de trabajo que pueda utilizarse durante sesiones prolongadas, mantenga información personal en el dispositivo y permita acceder a capacidades remotas cuando estén disponibles.

## 2. Modelo de ejecución

La aplicación utilizará inicialmente Tauri 2.

Se distinguirán las siguientes responsabilidades de ejecución.

### WebView

Ejecuta la interfaz React.

Gestiona presentación, interacción, edición y estado visual.

### Proceso central

Coordina el ciclo de vida de la aplicación, las operaciones de sistema, el acceso a almacenamiento y los casos de uso.

### Trabajos internos

Las operaciones prolongadas podrán utilizar tareas asíncronas o trabajadores específicos.

### Procesos especializados futuros

Determinadas herramientas, compiladores y procesadores podrán ejecutarse de manera aislada cuando sus necesidades lo justifiquen.

## 3. Inicio

La secuencia inicial propuesta comprende:

1. Inicializar la configuración mínima.
2. Determinar los directorios administrados.
3. Identificar el espacio seleccionado.
4. Abrir el almacenamiento.
5. Comprobar su versión y compatibilidad.
6. Aplicar las migraciones pertinentes cuando sea seguro.
7. Comprobar el último estado confirmado.
8. Identificar operaciones interrumpidas.
9. Inicializar los adaptadores disponibles.
10. Comunicar a la interfaz el estado de apertura.
11. Recuperar el último contexto utilizable.

La inicialización de un proveedor externo no deberá bloquear la apertura ordinaria del archivo personal.

## 4. Ciclo de vida

```mermaid
stateDiagram-v2
    [*] --> Starting
    Starting --> Ready
    Starting --> Recovery
    Recovery --> Ready
    Recovery --> ReadOnly
    Ready --> Closing
    Ready --> Background
    Background --> Ready
    ReadOnly --> Closing
    Closing --> Closed
    Closed --> [*]
```

La conectividad y la disponibilidad de IA se modelarán como propiedades adicionales.

Una aplicación puede encontrarse preparada para su utilización local mientras determinados servicios remotos permanecen indisponibles.

## 5. Directorios

Se utilizarán directorios apropiados para cada sistema operativo.

El espacio personal administrado podrá adoptar una organización lógica semejante a la siguiente.

```text
workspace/
├── workspace.json
├── data/
│   └── knowledge.db
├── assets/
├── cache/
├── backups/
├── exports/
└── temp/
```

La base de datos conservará la autoridad sobre la información estructurada.

Los archivos originales y materiales binarios se administrarán mediante referencias explícitas.

La caché deberá poder reconstruirse dentro de las capacidades correspondientes.

La ubicación de respaldos externos deberá poder diferenciarse del directorio principal para proteger frente a pérdidas del dispositivo.

## 6. Guardado

Se distinguirán tres estados.

| Estado | Significado |
|---|---|
| Modificado | Existen cambios en memoria. |
| Borrador protegido | Existe una copia recuperable del trabajo en curso. |
| Revisión confirmada | Existe un estado histórico confirmado. |

La política inicial podrá realizar guardados de borradores después de períodos breves de inactividad.

La frecuencia definitiva se establecerá mediante pruebas de rendimiento y recuperación.

La interfaz deberá indicar cuándo persisten cambios todavía no protegidos.

## 7. Cierre ordinario

Antes de cerrar la aplicación se examinarán:

- Borradores pendientes.
- Operaciones de escritura.
- Confirmaciones de integración.
- Tareas remotas.
- Procesamientos locales.
- Recursos abiertos.

Cuando exista trabajo sin proteger se intentará conservarlo o se comunicará la situación antes de una pérdida evitable.

Las tareas externas podrán cancelarse, finalizar o conservar una referencia pendiente según su naturaleza.

## 8. Cierre inesperado

Al reiniciar, el sistema deberá distinguir:

- Última revisión confirmada.
- Borrador recuperable.
- Operación iniciada sin confirmación.
- Trabajo remoto pendiente.
- Archivo temporal.
- Consecuencia pendiente de procesar.

La recuperación de un borrador deberá evitar presentar contenido incompleto como una revisión confirmada.

## 9. Ventanas y concurrencia

La primera implementación podrá utilizar una única ventana principal.

Si se incorporan varias ventanas, todas deberán utilizar la misma autoridad de operaciones del espacio activo.

Una ventana no deberá asumir que la revisión que mantiene en memoria continúa vigente indefinidamente.

Los comandos de modificación deberán indicar la revisión esperada cuando corresponda.

## 10. Instancias simultáneas

La primera implementación deberá evitar que dos instancias independientes modifiquen el mismo espacio personal sin coordinación.

Se podrá utilizar un bloqueo de espacio o política de instancia única, junto con comprobaciones transaccionales de vigencia.

La existencia de un bloqueo técnico no sustituirá los controles de revisión.

## 11. Portapapeles y archivos externos

La incorporación de contenido mediante portapapeles deberá diferenciar:

- Texto.
- Markdown.
- HTML.
- Imágenes.
- Fragmentos de código.
- Formatos desconocidos.

El contenido incorporado se procesará como datos.

Las operaciones de apertura, exportación y selección de archivos deberán utilizar permisos delimitados.

## 12. Actualización

Una actualización futura deberá considerar:

- Compatibilidad del esquema.
- Existencia de respaldos.
- Versión mínima admitida.
- Integridad del paquete distribuido.
- Recuperación ante migraciones incompletas.
- Comunicación de cambios relevantes.

La actualización del ejecutable y la migración del archivo personal constituyen operaciones diferenciadas.

## 13. Plataformas iniciales

Se propone seleccionar un sistema operativo principal para la primera entrega, condicionado a los dispositivos reales del equipo y de demostración.

Windows constituye una opción inicial razonable para distribución universitaria.

Linux deberá considerarse desde el laboratorio técnico si el equipo lo utiliza como entorno principal de desarrollo.

La compatibilidad con un sistema operativo solo se declarará una vez que la aplicación haya sido construida y verificada en él.

## 14. Laboratorio técnico B00

Antes de desarrollar el editor definitivo se realizará un prototipo que permita:

1. Abrir una ventana.
2. Ejecutar una operación Rust desde TypeScript.
3. Crear un archivo de datos local.
4. Guardar tres revisiones.
5. Recuperar una revisión anterior.
6. Consultar la información mediante una herramienta independiente.
7. Cerrar y abrir la aplicación.
8. Simular un fallo de escritura.
9. Construir una distribución ejecutable.

Aplicar también el [protocolo completo de B00](../../07_VERIFICATION/README.md) para traslados, cancelaciones, conflictos y pruebas adversas. La inspección externa puede realizarse con cualquier lector independiente compatible y en modo de solo lectura.

El laboratorio deberá proporcionar información sobre el entorno, las dificultades de instalación y el comportamiento de los mecanismos seleccionados.

<!-- FIN DE ARCHIVO 03_ARCHITECTURE/application/DESKTOP_ARCHITECTURE.md -->

---

Original [03_ARCHITECTURE/decisions/ARCHITECTURE_DECISION_RECORDS.md](../../03_ARCHITECTURE/decisions/ARCHITECTURE_DECISION_RECORDS.md)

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

---

Original [03_ARCHITECTURE/decisions/ARCHITECTURE_VALIDATION.md](../../03_ARCHITECTURE/decisions/ARCHITECTURE_VALIDATION.md)

<!-- INICIO DE ARCHIVO 03_ARCHITECTURE/decisions/ARCHITECTURE_VALIDATION.md -->

# Validación de la arquitectura

## 1. Propósito

Una arquitectura adquiere valor cuando permite realizar los comportamientos requeridos y ofrece medios para reconocer sus propias limitaciones.

Las decisiones propuestas deberán examinarse mediante prototipos, pruebas de integración, escenarios de fallo y mediciones.

Este documento identifica las comprobaciones arquitectónicas prioritarias.

Los [resultados de B00](../../07_VERIFICATION/B00_RESULTS.md) aportan evidencia para los dos primeros laboratorios. El [informe del editor](../../07_VERIFICATION/LAB03_RESULTS.md) cubre el tercero en Ubuntu amd64. Consultar el alcance y los límites antes de reutilizar esta evidencia.

## 2. Laboratorios técnicos

Consultar el [protocolo B00](../../07_VERIFICATION/README.md) y las [dependencias](../../05_ROADMAP/README.md). Los laboratorios pueden compartir evidencia solo si coinciden las condiciones y las observaciones exigidas. El laboratorio de escritorio por sí solo no valida los doce experimentos.

### LAB-01 — Aplicación de escritorio

**Pregunta.** ¿Puede el equipo construir y distribuir una aplicación de escritorio que comunique React y Rust?

Actividades:

1. Crear el entorno.
2. Abrir una ventana.
3. Ejecutar comandos locales.
4. Intercambiar objetos estructurados.
5. Manejar errores.
6. Construir una distribución.
7. Ejecutarla fuera del entorno ordinario de desarrollo.

Resultado esperado:

La aplicación puede realizar un recorrido local reproducible.

### LAB-02 — Persistencia

**Pregunta.** ¿Puede conservar y recuperar historial sin depender de la interfaz?

Actividades:

1. Crear una base local.
2. Crear un cuaderno.
3. Confirmar varias revisiones.
4. Cerrar y abrir el almacenamiento.
5. Consultar una revisión anterior.
6. Interrumpir una operación.
7. Verificar el último estado confirmado.

### LAB-03 — Editor

**Pregunta.** ¿Puede conservar contenido científico y las identidades necesarias para el versionado?

Actividades:

1. Crear un documento con bloques.
2. Incorporar fórmulas.
3. Dividir bloques.
4. Combinar contenido.
5. Reordenar.
6. Guardar.
7. Recuperar.
8. Exportar.
9. Comparar los resultados.

### LAB-04 — Integración selectiva

**Pregunta.** ¿Puede el estudiante combinar aportaciones sin perder contribuciones anteriores?

Actividades:

1. Crear una revisión base.
2. Preparar tres cambios.
3. Aceptar dos.
4. Rechazar uno.
5. Modificar manualmente un fragmento.
6. Confirmar.
7. Recuperar la versión anterior.
8. Examinar procedencia.

### LAB-05 — Conflicto temporal

**Pregunta.** ¿Qué ocurre cuando la respuesta de IA utiliza un antecedente desactualizado?

Actividades:

1. Solicitar una modificación sobre R12.
2. Crear R13 manualmente.
3. Recibir la propuesta.
4. Intentar aplicarla.
5. Resolver el conflicto.
6. Confirmar una revisión posterior.

Resultado esperado:

R13 permanece protegida durante la conciliación.

### LAB-06 — Sustitución de IA

**Pregunta.** ¿Puede cambiar el adaptador sin modificar el modelo documental?

Actividades:

1. Utilizar un adaptador determinista.
2. Incorporar un proveedor real.
3. Simular una respuesta inválida.
4. Simular indisponibilidad.
5. Simular una capacidad no admitida.
6. Comprobar el funcionamiento del editor y las revisiones.

### LAB-07 — Grafo

**Pregunta.** ¿Puede el sistema representar organizaciones y relaciones sin duplicar innecesariamente contenido?

Actividades:

1. Crear dos cursos.
2. Incorporar un elemento compartido.
3. Añadir un curso aislado. Probar un proyecto como extensión opcional de perspectivas.
4. Añadir una relación explícita.
5. Reorganizar una sección.
6. Recuperar referencias.
7. Examinar la representación general.

### LAB-08 — Propagación

**Pregunta.** ¿Puede identificarse una consecuencia sin invalidar automáticamente los materiales relacionados?

Actividades:

1. Crear una premisa.
2. Crear dos dependencias directas.
3. Crear una dependencia indirecta.
4. Incorporar una analogía.
5. Modificar la premisa.
6. Consultar los resultados.
7. Revisar una consecuencia.
8. Descartar otra.
9. Introducir un ciclo y comprobar la terminación.

### LAB-09 — Evaluación independiente del documento

**Pregunta.** ¿Conserva el sistema la separación entre edición y capacidad?

Actividades:

1. Incorporar una corrección completa mediante IA.
2. Consultar el perfil.
3. Comprobar que la aceptación no incrementa automáticamente una valoración.
4. Presentar una actividad.
5. Registrar una respuesta.
6. Solicitar una pista.
7. Finalizar el intento.
8. Consultar la valoración.
9. Como extensión de laboratorio (REQ-0165), revaluar utilizando un criterio alternativo controlado.

### LAB-10 — Diagnóstico

**Pregunta.** ¿Puede distinguirse una discrepancia observada de una hipótesis sobre su causa?

Actividades:

1. Presentar una respuesta con un error de signo.
2. Identificar la discrepancia.
3. Formular hipótesis alternativas.
4. Utilizar una pregunta discriminante.
5. Examinar la respuesta.
6. Conservar una interpretación revisable.
7. Regresar al problema original.

### LAB-11 — Recuperación

**Pregunta.** ¿Es posible recuperar el archivo personal fuera de la instalación inicial?

Actividades:

1. Preparar un espacio con documentos, relaciones, revisiones y evidencias.
2. Producir una copia consistente.
3. Restaurarla en otro directorio.
4. Abrir el material.
5. Consultar referencias históricas.
6. Identificar activos ausentes.
7. Ejecutar la recuperación sin proveedor de IA.

### LAB-12 — Rendimiento

**Pregunta.** ¿Cómo evoluciona la experiencia cuando crece el volumen de información?

Actividades:

1. Preparar los conjuntos S1, S2 y S3.
2. Medir apertura.
3. Medir confirmación.
4. Medir búsqueda.
5. Medir comparación.
6. Medir expansión de relaciones.
7. Registrar memoria.
8. Registrar almacenamiento.
9. Identificar operaciones dominantes.

## 3. Caso integrado prioritario

Se utilizará un ejemplo denominado `FourierLearningJourney`.

### Estado inicial

- Curso de Señales y Sistemas.
- Curso de Comunicaciones Digitales.
- Cuaderno de propiedades de Fourier.
- Explicación con un error deliberado.
- Ejemplo original correcto.
- Informe dependiente.
- Proyecto relacionado.
- Pregunta abierta.

### Desarrollo

1. El estudiante abre el mapa.
2. Accede al curso.
3. Abre la explicación.
4. Solicita una revisión.
5. Examina las modificaciones.
6. Corrige el signo.
7. Conserva el ejemplo original.
8. Confirma una revisión.
9. Consulta el historial.
10. Examina los materiales potencialmente afectados.
11. Inicia una actividad de comprobación.
12. Responde utilizando una convención diferente.
13. Recibe una valoración contextualizada.
14. Examina una posible dificultad.
15. Realiza una actividad discriminante.
16. Recupera la pregunta inicial.
17. Cierra y vuelve a abrir el espacio.

### Propiedades examinadas

- Identidad.
- Organización.
- Edición.
- Versionado.
- Integración.
- Procedencia.
- Propagación.
- Diagnóstico.
- Evidencia.
- Asistencia.
- Recuperación.

## 4. Matriz de verificación arquitectónica

| Propiedad | Laboratorios |
|---|---|
| Ejecución de escritorio | LAB-01 |
| Integridad local | LAB-02, LAB-11 |
| Representación documental | LAB-03 |
| Integración selectiva | LAB-04 |
| Concurrencia | LAB-05 |
| Independencia de proveedores | LAB-06 |
| Identidad y perspectivas | LAB-07 |
| Consecuencias | LAB-08 |
| Separación educativa | LAB-09 |
| Diagnóstico | LAB-10 |
| Recuperación externa | LAB-11 |
| Escalabilidad | LAB-12 |

## 5. Correspondencia con el Programa A

| Fase | Evidencia requerida |
|---|---|
| A05 | Recuperación del caso S8, B4 y E9. |
| A06 | Correspondencia entre comportamientos prioritarios, responsables y comprobaciones. |
| A07 | Sustitución de adaptador y verificación de límites. |
| A08 | Interrupción de escritura y restauración. |
| A09 | Control del contexto y rechazo de respuestas inválidas. |
| A10 | Abstención, revaluación y conservación de condiciones. |
| A11 | Recuperación del medio original cuando se implemente. |
| A12 | Protección de materiales y permisos. |
| A13 | Conciliación futura de réplicas. |
| A14 | Separación entre información educativa y económica. |
| A15 | Mediciones reproducibles. |
| A16 | Relación entre afirmaciones y evidencia. |
| A17 | Entrega integrada y reducción de alcance. |

## 6. Registro de resultados

Cada laboratorio deberá conservar información sobre:

- Identificador.
- Fecha.
- Responsable.
- Pregunta.
- Versión examinada.
- Entorno.
- Datos utilizados.
- Procedimiento.
- Resultado esperado.
- Resultado observado.
- Diferencias.
- Limitaciones.
- Decisión resultante.
- Actividades posteriores.

Los resultados efectivos se conservarán en `07_VERIFICATION/` o en el registro experimental correspondiente.

## 7. Condiciones de incorporación a la arquitectura estable

Una decisión podrá considerarse suficientemente validada para un alcance determinado cuando:

1. Se haya identificado el problema que resuelve.
2. Se hayan examinado alternativas relevantes.
3. Existan contratos y responsabilidades comprensibles.
4. Los recorridos pertinentes puedan ejecutarse.
5. Se hayan examinado los fallos de mayor impacto.
6. Las mediciones disponibles sean compatibles con el alcance.
7. Se conozcan las limitaciones restantes.
8. Exista una decisión registrada sobre su adopción.

La ejecución satisfactoria de laboratorios técnicos no demuestra por sí sola la contribución educativa del producto.

## 8. Estado al 22 de diciembre de 2026

| Laboratorio | Estado |
|---|---|
| LAB-01 | Recorrido local y paquete verificados en Ubuntu 24.04 amd64, B00-01, 02, 10, 11 y 13 |
| LAB-02 | Historial de párrafos, integridad y recuperación ante interrupciones de proceso verificados en B00-03 a 09, 12 y 14 a 16. Recuperación en directorio independiente en LAB-11 |
| LAB-03 | Verificado en 0.2.0 para el subconjunto de bloques y Markdown ensayado. División y unión limitadas a párrafos |
| LAB-04 | [Verificado](../../07_VERIFICATION/LAB04_05_RESULTS.md) en 0.3.0 para reemplazos, retiradas, edición manual y procedencia por bloque |
| LAB-05 | [Verificado](../../07_VERIFICATION/LAB04_05_RESULTS.md) con respuesta local diferida, conflicto de dos escritores y nueva vista previa ante otra escritura |
| LAB-06 | [Pruebas iniciales](../../07_VERIFICATION/LAB06_07_RESULTS.md) en 0.4.0. Sustitución determinista, fallos y edición verificados. Tres adaptadores externos compilados. [Propuesta real de GPT](../../07_VERIFICATION/LAB10_12_RESULTS.md) en 0.7.0. Claude y Gemini sin ensayo remoto |
| LAB-07 | [Verificado](../../07_VERIFICATION/LAB06_07_RESULTS.md) en 0.4.0 para tres cursos, un proyecto, referencia compartida, relación, reorganización y reapertura |
| LAB-08 | [Verificado localmente en 0.6.0](../../07_VERIFICATION/LAB08_09_RESULTS.md) para secciones vinculadas. Dependencias, cita fija, analogía, ciclo, límites, decisiones y reapertura. Sin control de acceso multiusuario |
| LAB-09 | [Verificado localmente en 0.6.0](../../07_VERIFICATION/LAB08_09_RESULTS.md) con corrección controlada, intento, ayuda, perfil y revaloración. Eficacia educativa sin validar |
| LAB-10 | [Verificado en 0.7.0](../../07_VERIFICATION/LAB10_12_RESULTS.md) para discrepancias de los instrumentos numéricos, causa abierta, fundamento y revisión del contraste |
| LAB-11 | [Verificado en 0.7.0](../../07_VERIFICATION/LAB10_12_RESULTS.md) sobre copia independiente. Se rechazaron archivos incompletos, figura ausente y destino ocupado |
| LAB-12 | [Mediciones S1, S2 y S3](../../07_VERIFICATION/LAB10_12_RESULTS.md) con Tauri, SQLite y Typst en pantalla virtual. Falta contraste en otros equipos |

## 9. Pregunta de cierre

La arquitectura deberá permitir que una persona pueda modificar de manera significativa su espacio de conocimiento y regresar posteriormente para comprender qué cambió, por qué cambió y qué consecuencias produjo.

Si el sistema conserva correctamente archivos y pierde la posibilidad de responder a esas preguntas, deberá revisarse la correspondencia entre la arquitectura y la finalidad del proyecto.

<!-- FIN DE ARCHIVO 03_ARCHITECTURE/decisions/ARCHITECTURE_VALIDATION.md -->

---

Original [03_ARCHITECTURE/domain/BOUNDED_CONTEXTS.md](../../03_ARCHITECTURE/domain/BOUNDED_CONTEXTS.md)

<!-- INICIO DE ARCHIVO 03_ARCHITECTURE/domain/BOUNDED_CONTEXTS.md -->

# Contextos delimitados y responsabilidades

## 1. Propósito

Un término puede adquirir significados distintos en partes diferentes del producto.

Una revisión documental representa un estado de contenido.

Una revisión educativa puede representar un nuevo juicio sobre una actuación.

Una revisión entre pares puede representar una interacción entre participantes.

La separación de contextos permitirá trabajar con vocabularios y responsabilidades suficientemente precisos.

## 2. Contextos propuestos

| Contexto | Autoridad principal | Horizonte |
|---|---|---|
| Workspace | Espacios y configuración personal. | H1 |
| Organization | Colecciones, perspectivas y ubicaciones. | H1 |
| Documents | Cuadernos, secciones y contenido editable. | H1 |
| Versioning | Revisiones, comparación e integración. | H1 |
| Knowledge | Conceptos, correspondencias y relaciones. | H1 |
| Impact | Dependencias y consecuencias potenciales. | H1 |
| Inquiry | Preguntas, objetivos e hipótesis. | H1 |
| Learning | Actividades e intentos. | H1 |
| Assessment | Evidencias, criterios y valoraciones. | H1 |
| Assistance | Intervenciones automáticas y control de ayuda. | H1 |
| Library | Fuentes y materiales externos. | H1 reducido |
| Search | Recuperación e índices. | H1 reducido |
| Portability | Exportación, importación y continuidad. | H1 reducido |
| Media | Procesamiento audiovisual. | H2 |
| Planning | Itinerarios y continuidad académica. | H2 |
| Discovery | Descubrimiento y proyección. | H2 |
| Synchronization | Conciliación entre réplicas. | H3 |
| Collaboration | Espacios compartidos y revisiones entre personas. | H3 |
| Economics | Créditos, costes y recompensas. | H3 |

La cantidad de contextos lógicos no determina la cantidad de servicios ni paquetes que deban existir durante la primera entrega.

## 3. Autoridad de escritura

Cada clase de información tendrá una responsabilidad principal de modificación.

| Información | Autoridad |
|---|---|
| Nombre de un curso | Organization |
| Contenido de un bloque | Documents |
| Revisión confirmada | Versioning |
| Relación conceptual | Knowledge |
| Resultado de una intervención | Assistance |
| Intento | Learning |
| Valoración | Assessment |
| Consecuencia pendiente | Impact |
| Pregunta | Inquiry |
| Índice textual | Search |
| Representación exportada | Portability |

Un componente podrá consultar información de otro contexto mediante operaciones definidas.

La modificación deberá pasar por las reglas correspondientes.

### Coordinación de escrituras que cruzan límites

En H1 los contextos son responsabilidades dentro de un proceso. Para un traslado interno Documents valida pertenencia, padre, posición y ausencia de ciclo. Versioning confirma en la misma transacción la composición y la cabecera esperada. Organization lee esa composición para mostrarla y gobierna solo las ubicaciones externas. Una perspectiva adicional tampoco duplica el concepto de Knowledge. Aplazar traslados entre cuadernos hasta acordar atomicidad y procedencia.

Application coordina la unidad de trabajo. Search y otras proyecciones se actualizan después de confirmar y se pueden reconstruir. Assessment gobierna hipótesis y valoraciones, Learning conserva intentos y actividades de contraste, Assistance registra intervenciones. Impact calcula candidatos al consultar y registra decisiones con un comando separado. Ningún adaptador de IA escribe directamente en estos registros.

## 4. Contexto documental y versionado

Documents controla el significado y la estructura del contenido editable.

Versioning controla la continuidad histórica y las operaciones de comparación.

Durante una modificación confirmada ambos participarán en una unidad de trabajo coordinada por la capa de aplicación.

Se evitará que el editor escriba una revisión directamente en el almacenamiento sin aplicar las reglas de versionado.

## 5. Contexto de conocimiento y organización

Organization controla la forma en que se agrupan y ubican los elementos.

Knowledge controla las relaciones conceptuales y sus antecedentes.

Una sección podrá trasladarse a otro capítulo sin modificar automáticamente las relaciones conceptuales asociadas.

## 6. Contexto de aprendizaje y evaluación

Learning conserva la tarea y la actuación.

Assessment interpreta la información disponible mediante criterios determinados.

Una actuación podrá existir sin una valoración.

Una actuación podrá recibir varias valoraciones.

La eliminación o modificación de un mecanismo de evaluación no deberá exigir eliminar las actuaciones originales.

## 7. Contexto de inteligencia artificial

Assistance coordina las solicitudes y transforma las respuestas externas en aportaciones internas.

Podrá generar propuestas destinadas a otros contextos.

La aceptación y aplicación de una propuesta permanecerá bajo responsabilidad del contexto que gobierna el objeto afectado.

Ejemplos:

- Una propuesta documental se aplica mediante Documents y Versioning.
- Una sugerencia de relación se aplica mediante Knowledge.
- Una interpretación educativa se registra mediante Assessment.
- Una propuesta de organización se aplica mediante Organization.

## 8. Contexto de consecuencias

Impact examina acontecimientos y dependencias.

Podrá identificar elementos que requieren revisión.

No dispondrá de autoridad general para modificar documentos, retirar relaciones o cambiar valoraciones automáticamente.

## 9. Mapa de contextos

```mermaid
flowchart TD
    Workspace["Espacio personal"]
    Organization["Organización"]
    Documents["Documentos"]
    Versioning["Versionado"]
    Knowledge["Conocimiento"]
    Impact["Consecuencias"]
    Learning["Actividades"]
    Assessment["Evaluación"]
    Assistance["Asistencia"]
    Inquiry["Preguntas"]

    Workspace --> Organization
    Organization --> Documents
    Documents --> Versioning
    Documents --> Knowledge
    Knowledge --> Impact
    Versioning --> Impact
    Documents --> Learning
    Learning --> Assessment
    Assistance --> Documents
    Assistance --> Assessment
    Inquiry --> Knowledge
```

Las conexiones representan colaboraciones conceptuales.

Las dependencias de código deberán orientarse mediante contratos y coordinación de aplicación.

## 10. Agrupación física inicial

Para reducir la complejidad del repositorio, los contextos iniciales podrán agruparse en cinco módulos principales.

| Módulo | Contextos incluidos |
|---|---|
| `workspace` | Workspace y configuración. |
| `notebook` | Documents, Versioning y Library básica. |
| `knowledge` | Organization, Knowledge, Impact e Inquiry. |
| `learning` | Learning y Assessment. |
| `assistance` | Assistance y coordinación de proveedores. |

Search y Portability podrán comenzar como capacidades de infraestructura y aplicación.

La agrupación podrá modificarse cuando la cohesión, las dependencias o las necesidades de despliegue lo justifiquen.

## 11. Criterios de extracción

La separación física de un contexto deberá considerar:

- Volumen de operaciones.
- Necesidad de aislamiento.
- Recursos especializados.
- Independencia de despliegue.
- Contratos suficientemente estables.
- Coste de coordinación.
- Consecuencias de fallos parciales.
- Necesidades de seguridad.

El crecimiento del número de archivos dentro de un módulo no constituye por sí solo una razón suficiente para convertirlo en un servicio remoto.

<!-- FIN DE ARCHIVO 03_ARCHITECTURE/domain/BOUNDED_CONTEXTS.md -->

---

Original [03_ARCHITECTURE/domain/DOMAIN_ARCHITECTURE.md](../../03_ARCHITECTURE/domain/DOMAIN_ARCHITECTURE.md)

<!-- INICIO DE ARCHIVO 03_ARCHITECTURE/domain/DOMAIN_ARCHITECTURE.md -->

# Arquitectura del dominio

## 1. Propósito

El dominio representa las reglas y conceptos que proporcionan a U-MindFlow su significado como producto.

Deberá poder comprenderse y examinarse sin depender de los componentes de React, de las tablas de SQLite o de las estructuras de respuesta de un proveedor externo.

## 2. Subdominios

### 2.1. Subdominios centrales

Concentran las capacidades que proporcionan a U-MindFlow su diferenciación principal.

- Organización intelectual.
- Versionado e integración.
- Relaciones y consecuencias.
- Evidencia de aprendizaje.
- Diagnóstico y contraste de comprensión.
- Asistencia contextualizada.

### 2.2. Subdominios de soporte

Permiten desarrollar los recorridos centrales.

- Gestión de espacios.
- Bibliotecas y fuentes.
- Edición documental.
- Búsqueda.
- Exportación.
- Preferencias.
- Procesamiento de archivos.
- Gestión de tareas.

### 2.3. Capacidades generales

Pueden apoyarse principalmente en mecanismos existentes.

- Identidad técnica.
- Serialización.
- Almacenamiento.
- Comunicación HTTP.
- Registro técnico.
- Gestión de credenciales.
- Distribución de aplicaciones.

## 3. Entidades

Una entidad posee identidad reconocible a través de modificaciones.

Se consideran inicialmente las siguientes.

| Entidad | Responsabilidad |
|---|---|
| Workspace | Espacio personal administrado. |
| Collection | Curso, proyecto u otra agrupación. |
| Notebook | Cuaderno de elaboración. |
| Section | División identificable del cuaderno. |
| Block | Unidad editable. |
| Concept | Elemento conceptual reconocido. |
| Relation | Vínculo significativo entre elementos. |
| Question | Inquietud identificable. |
| Revision | Manifestación histórica recuperable. |
| Proposal | Modificación pendiente de examen. |
| Activity | Situación de aprendizaje. |
| Attempt | Actuación desarrollada por el estudiante. |
| Assessment | Interpretación realizada sobre una actuación. |
| Intervention | Asistencia identificable. |
| LearningDiagnosis | Interpretación revisable de una discrepancia. |
| Hypothesis | Explicación posible con respaldo delimitado. |
| ReviewItem | Decisión de revisión vinculada a una consecuencia potencial. |

La existencia de una entidad conceptual no obliga a crear una tabla individual para ella.

## 4. Objetos de valor

Un objeto de valor se identifica principalmente por el significado de sus componentes dentro del contexto correspondiente.

Ejemplos candidatos:

- Title.
- RevisionReference.
- SourceReference.
- TimeRange.
- AssistanceLevel.
- RelationType.
- AssessmentCriterion.
- TextRange.
- ContentFormat.
- ConfidenceStatement.

Cuando resulte apropiado se utilizarán tipos que impidan confundir identidades distintas.

Una identidad de revisión no debería aceptarse accidentalmente donde se espera una identidad de intento.

## 5. Agregados y consistencia

Un agregado agrupa información cuya modificación debe mantener determinadas reglas de consistencia.

### 5.1. Notebook

Responsabilidad:

- Identidad del cuaderno.
- Estructura vigente.
- Referencia a la revisión confirmada.
- Reglas para modificar su contenido.

La historia completa no deberá cargarse para ejecutar cada operación ordinaria.

### 5.2. Proposal

Responsabilidad:

- Estado de referencia.
- Modificaciones propuestas.
- Procedencia.
- Decisiones de selección.
- Estado de resolución.

### 5.3. Perspective

Responsabilidad:

- Criterio de organización.
- Ubicaciones.
- Orden.
- Referencias a elementos.
- Versión de la organización.

### 5.4. Activity

Responsabilidad:

- Tarea.
- Objetivo de observación.
- Condiciones de realización.
- Intentos asociados.

Los intentos extensos podrán mantenerse como entidades independientes relacionadas.

### 5.5. Relation

Responsabilidad:

- Participantes.
- Tipo.
- Contexto.
- Estado.
- Procedencia.
- Justificación.

Una relación importante puede evolucionar independientemente del contenido que vincula.

## 6. Invariantes de dominio

### DOM-INV-001

Una revisión confirmada posee una identidad estable.

### DOM-INV-002

Una modificación documental no modifica automáticamente una valoración.

### DOM-INV-003

Una propuesta pendiente carece de autoridad para sustituir el documento vigente.

### DOM-INV-004

Una modificación basada en un estado anterior requiere una comprobación de vigencia.

### DOM-INV-005

La eliminación de una ubicación no implica necesariamente eliminar el objeto.

### DOM-INV-006

Una actuación conserva su identidad aunque reciba valoraciones adicionales.

### DOM-INV-007

La procedencia de una aportación no deberá transformarse silenciosamente al incorporarla.

### DOM-INV-008

Una relación retirada no invalidará automáticamente sus elementos participantes.

### DOM-INV-009

Una consecuencia sugerida identifica una posibilidad de revisión. Solo una decisión explícita crea un pendiente y ninguna consulta invalida contenidos.

### DOM-INV-010

Una valoración deberá poder identificar la actividad o información sobre la cual se fundamenta.

### DOM-INV-011

Un elemento referenciado deberá pertenecer a un espacio autorizado o corresponder a una referencia externa explícita.

### DOM-INV-012

Una jerarquía declarada acíclica no admitirá modificaciones que introduzcan ciclos.

## 7. Servicios de dominio

Se utilizarán servicios de dominio cuando una regla necesite coordinar varios objetos sin pertenecer naturalmente a una única entidad.

Candidatos:

- `RevisionComparison`.
- `MergePlanner`.
- `ImpactAnalyzer`.
- `RelationValidator`.
- `AssessmentInterpreter`.
- `EvidenceClassifier`.
- `StructureValidator`.

Los servicios de dominio no deberán obtener directamente credenciales, realizar llamadas HTTP o manipular componentes visuales.

## 8. Acontecimientos de dominio

Ejemplos iniciales:

- `CourseCreated`.
- `NotebookCreated`.
- `RevisionCommitted`.
- `SectionMoved`.
- `RelationAccepted`.
- `RelationRemoved`.
- `ProposalCreated`.
- `ProposalRejected`.
- `ProposalApplied`.
- `QuestionCreated`.
- `AttemptSubmitted`.
- `AssistanceProvided`.
- `AssessmentRecorded`.
- `ReviewRequested`.

Los acontecimientos expresarán hechos identificables.

Una solicitud de modificación y una modificación confirmada deberán utilizar representaciones distintas.

## 9. Dependencias permitidas

El dominio podrá depender de:

- Tipos propios.
- Bibliotecas generales justificadas.
- Mecanismos de serialización cuando su utilización no imponga el contrato externo.
- Abstracciones básicas de identidad y tiempo.

Deberá mantenerse independiente de:

- Tauri.
- React.
- SQLite.
- Proveedores de IA.
- Formatos particulares de servicios externos.
- Componentes de interfaz.

## 10. Alcance inicial del dominio

La primera implementación priorizará:

- Identidad.
- Cuaderno.
- Bloques.
- Revisión.
- Propuesta.
- Integración.
- Relación.
- Pregunta.
- Actividad.
- Intento.
- Intervención.
- Valoración.
- Hipótesis de diagnóstico y actividad de contraste.
- Candidato de impacto y decisión de revisión.

La representación exhaustiva de teorías, demostraciones, hipótesis y modelos científicos se desarrollará progresivamente.

<!-- FIN DE ARCHIVO 03_ARCHITECTURE/domain/DOMAIN_ARCHITECTURE.md -->

---

Original [03_ARCHITECTURE/domain/INFORMATION_ARCHITECTURE.md](../../03_ARCHITECTURE/domain/INFORMATION_ARCHITECTURE.md)

<!-- INICIO DE ARCHIVO 03_ARCHITECTURE/domain/INFORMATION_ARCHITECTURE.md -->

# Arquitectura de información

## 1. Propósito

El modelo de información deberá preservar el significado de los materiales, relaciones, actividades e interpretaciones durante su evolución.

El sistema deberá admitir que una persona modifique su organización y sus documentos sin perder innecesariamente el contexto histórico de sus actuaciones.

## 2. Capas de información

### Información principal

Comprende los elementos cuya pérdida comprometería directamente el trabajo del estudiante.

- Contenido confirmado.
- Revisiones.
- Relaciones aceptadas.
- Estructuras.
- Preguntas.
- Intentos.
- Intervenciones conocidas.
- Evidencias.
- Valoraciones.
- Procedencia.

### Información derivada

Puede reconstruirse a partir de información principal disponible.

- Índices textuales.
- Representaciones visuales calculadas.
- Agregaciones.
- Miniaturas.
- Resultados de consultas almacenados temporalmente.
- Determinadas sugerencias.
- Representaciones vectoriales.

Una distribución manual del grafo elegida deliberadamente por el estudiante podrá considerarse información principal de presentación.

## 3. Identidades

Se propone utilizar identificadores opacos generados localmente, inicialmente UUID.

Los identificadores deberán poder generarse sin contactar con un servidor central.

Familias principales:

- `WorkspaceId`.
- `CollectionId`.
- `NotebookId`.
- `SectionId`.
- `BlockId`.
- `ConceptId`.
- `RelationId`.
- `RevisionId`.
- `ProposalId`.
- `ActivityId`.
- `AttemptId`.
- `AssessmentId`.
- `InterventionId`.
- `QuestionId`.
- `DiagnosisId`.
- `HypothesisId`.
- `EvidenceId`.
- `SourceId`.

Los nombres y posiciones permanecerán como propiedades modificables.

## 4. Modelo conceptual general

```mermaid
erDiagram
    WORKSPACE ||--o{ COLLECTION : contains
    WORKSPACE ||--o{ NOTEBOOK : owns
    COLLECTION ||--o{ PLACEMENT : organizes
    NOTEBOOK ||--o{ PLACEMENT : appears_in
    NOTEBOOK ||--o{ REVISION : preserves
    NOTEBOOK ||--o{ SECTION : contains
    SECTION ||--o{ BLOCK : currentlyContains
    REVISION ||--o{ REVISION_SECTION : preserves
    SECTION ||--o{ REVISION_SECTION : identifies
    REVISION ||--o{ REVISION_BLOCK : includes
    BLOCK ||--o{ REVISION_BLOCK : identifies
    REVISION ||--o{ PROPOSAL : provides_base
    ACTIVITY ||--o{ ATTEMPT : receives
    ATTEMPT ||--o{ INTERVENTION : records
    ATTEMPT ||--o{ ASSESSMENT : receives
    ATTEMPT ||--o{ DIAGNOSIS : informs
    DIAGNOSIS ||--o{ HYPOTHESIS : considers
```

El diagrama muestra identidades y composición. La pertenencia actual se deriva de la cabecera. Las vistas de sección y bloque por revisión pueden materializarse en la copia estructurada de B00. No mantener dos autoridades persistentes para el orden.

Las relaciones entre múltiples tipos de elementos y las referencias históricas se desarrollarán mediante contratos especializados.

## 5. Catálogo inicial de información persistente

| Estructura candidata | Información |
|---|---|
| `workspaces` | Identidad y metadatos del espacio. |
| `collections` | Cursos, proyectos y otras agrupaciones. |
| `elements` | Registro de identidad y tipo de elementos referenciables. |
| `notebooks` | Metadatos y revisión vigente. |
| `sections` | Identidades de secciones. |
| `blocks` | Identidades de bloques. |
| `revisions` | Revisiones confirmadas y antecedentes. |
| `block_versions` | Manifestaciones históricas de bloques. |
| `revision_blocks` | Composición de cada revisión. |
| `perspectives` | Perspectivas definidas. |
| `placements` | Ubicaciones vigentes dentro de organizaciones. |
| `structure_revisions` | Antecedentes de organizaciones cuando se implementen. |
| `concepts` | Conceptos identificados. |
| `relations` | Relaciones aceptadas o propuestas. |
| `relation_versions` | Evolución de relaciones significativas. |
| `sources` | Fuentes y procedencia. |
| `source_references` | Asociaciones entre contenidos y fuentes. |
| `proposals` | Propuestas de modificación. |
| `proposal_changes` | Cambios individuales propuestos. |
| `merge_decisions` | Decisiones sobre cambios. |
| `questions` | Preguntas y su contexto. |
| `activities` | Tareas y objetivos de observación. |
| `attempts` | Actuaciones del estudiante. |
| `interventions` | Ayudas e intervenciones. |
| `assessments` | Valoraciones identificables. |
| `evidence_links` | Relación entre observaciones y afirmaciones. |
| `diagnoses`, `hypotheses` | Observaciones, alternativas, estados y referencias a pruebas posteriores. |
| `review_items` | Consecuencias pendientes de revisión. |
| `operation_receipts` | Resultados de operaciones identificadas. |
| `pending_jobs` | Trabajos pendientes recuperables. |
| `assets` | Materiales binarios administrados. |
| `schema_migrations` | Evolución del esquema. |

El catálogo constituye una propuesta lógica.

La primera implementación podrá combinar determinadas estructuras siempre que preserve las propiedades requeridas.

## 6. Referencias vigentes e históricas

Se distinguirán dos formas principales de referencia.

### Referencia vigente

Identifica un elemento y resuelve su estado actual.

```json
{
  "kind": "current",
  "elementId": "block-42"
}
```

### Referencia histórica

Identifica un elemento dentro de una revisión concreta.

```json
{
  "kind": "pinned",
  "elementId": "block-42",
  "revisionId": "revision-12"
}
```

Las interfaces deberán comunicar cuándo el estudiante está observando contenido histórico.

## 7. Ejemplo de consistencia S8, B4 y E9

Una sección S8 aparece en un curso y un proyecto.

La evidencia E9 se produjo utilizando una revisión B4 de un bloque B.

Posteriormente se realizan dos cambios.

1. La sección se traslada al capítulo quinto.
2. El contenido del bloque se modifica y produce B5.

Comportamiento requerido:

- S8 conserva su identidad.
- La organización nueva altera únicamente la ubicación correspondiente.
- B4 continúa disponible como antecedente.
- B5 representa una manifestación posterior.
- E9 continúa identificando B4.
- Las referencias vigentes podrán recuperar B5.
- Las referencias históricas permanecerán fijadas hasta que una decisión explícita las modifique.

## 8. Representación del contenido

Se propone una representación estructurada, independiente del editor concreto, basada en bloques identificables y contenido tipificado.

Ejemplo conceptual:

```json
{
  "schemaVersion": 1,
  "notebookId": "notebook-01",
  "sections": [
    {
      "sectionId": "section-01",
      "title": "Transformada de Fourier",
      "blocks": [
        {
          "blockId": "block-01",
          "type": "paragraph",
          "content": {
            "text": "Una señal puede examinarse mediante distintas representaciones."
          }
        },
        {
          "blockId": "block-02",
          "type": "equation",
          "content": {
            "format": "latex",
            "source": "X(f)=\\int_{-\\infty}^{\\infty}x(t)e^{-j2\\pi ft}\\,dt"
          }
        }
      ]
    }
  ]
}
```

En transporte, `newContent` reúne `type` y los campos de `content` sin el identificador del bloque. En la copia persistente el adaptador separa `type` de `content` y conserva `blockId`. Para `equation` la versión 1 usa `latex` si se omite `format`. La posición en los arreglos determina el orden y `parentSectionId` ausente indica nivel superior.

La estructura deberá ampliarse para conservar estilos, marcas, enlaces y elementos admitidos cuando el editor los utilice.

El modelo definitivo deberá evitar pérdidas durante la conversión desde el editor.

## 9. Temporalidad

Los registros podrán distinguir:

- `occurredAt`.
- `recordedAt`.
- `createdAt`.
- `updatedAt`.
- `assessedAt`.
- `validFrom`.
- `validUntil`.

Se conservarán únicamente los tiempos pertinentes para cada categoría.

Las fechas no se utilizarán como único mecanismo de orden causal entre modificaciones concurrentes.

## 10. Procedencia

Una aportación podrá proceder de:

- Escritura directa.
- Importación.
- Fuente externa.
- Inteligencia artificial.
- Integración.
- Restauración.
- Colaboración futura.

La procedencia deberá poder referenciar antecedentes concretos.

Una modificación manual posterior podrá atribuirse al estudiante sin eliminar necesariamente la contribución de una fuente anterior.

## 11. Reglas de eliminación

Se distinguirán operaciones de:

- Retiro de una ubicación.
- Eliminación de una relación.
- Ocultación.
- Eliminación lógica.
- Eliminación de un material.
- Eliminación definitiva solicitada.

Una operación deberá identificar referencias afectadas antes de destruir información requerida por otras capacidades.

Una eliminación definitiva autorizada podrá impedir una reconstrucción histórica completa.

El sistema deberá comunicar esa pérdida cuando resulte pertinente.

## 12. Evolución de esquemas

Se distinguirán versiones de:

- Base de datos.
- Documento.
- Contrato de intercambio.
- Rúbrica.
- Resultado de IA.
- Archivo de respaldo.

La actualización de una de estas versiones no implicará automáticamente la actualización de las demás.

## 13. Preguntas que deberán resolver los prototipos

- ¿Qué granularidad permite integrar cambios sin degradar el editor?
- ¿Qué representación conserva adecuadamente las fórmulas?
- ¿Qué volumen representa conservar estados completos de documentos?
- ¿Qué referencias deben permanecer fijadas?
- ¿Qué operaciones necesitan identidad independiente?
- ¿Qué mecanismos permiten recuperar datos después de una modificación estructural?

<!-- FIN DE ARCHIVO 03_ARCHITECTURE/domain/INFORMATION_ARCHITECTURE.md -->

---

Original [03_ARCHITECTURE/infrastructure/DISTRIBUTED_ARCHITECTURE.md](../../03_ARCHITECTURE/infrastructure/DISTRIBUTED_ARCHITECTURE.md)

<!-- INICIO DE ARCHIVO 03_ARCHITECTURE/infrastructure/DISTRIBUTED_ARCHITECTURE.md -->

# Arquitectura distribuida y evolución del sistema

## 1. Propósito

La arquitectura deberá permitir que U-MindFlow evolucione desde una aplicación personal instalada en un dispositivo hasta un sistema que pueda utilizar servicios remotos, sincronizar información y admitir colaboración.

La distribución se introducirá progresivamente cuando una responsabilidad requiera independencia de ejecución o despliegue.

## 2. Formas de crecimiento

### 2.1. Crecimiento del archivo personal

Una persona puede acumular miles de documentos, revisiones, imágenes y grabaciones.

Este crecimiento puede producirse aunque exista un único usuario.

Requerirá:

- Carga progresiva.
- Índices.
- Recuperación selectiva.
- Gestión de almacenamiento.
- Respaldos.
- Procesamiento en segundo plano.

### 2.2. Crecimiento de la complejidad conceptual

Una colección puede producir numerosas relaciones.

El sistema deberá estudiar:

- Agregación.
- Filtrado.
- Consultas acotadas.
- Representaciones especializadas.
- Proyecciones reconstruibles.
- Explicación de relaciones.

### 2.3. Crecimiento de usuarios

Un aumento de usuarios puede incrementar la demanda de:

- Procesamiento de IA.
- Autenticación.
- Sincronización.
- Almacenamiento remoto.
- Procesamiento audiovisual.
- Soporte.

Las operaciones locales independientes no requerirán necesariamente infraestructura central adicional.

### 2.4. Crecimiento de responsabilidades operativas

La incorporación de colaboración, pagos o servicios institucionales introducirá necesidades de autorización, recuperación y auditoría diferentes.

## 3. Etapa H1

```mermaid
flowchart TD
    Desktop["Aplicación de escritorio"]
    Local["Persistencia local"]
    Gateway["Pasarela de IA"]
    Provider["Proveedor de IA"]

    Desktop --> Local
    Desktop -.->|Credenciales administradas| Gateway
    Gateway -.-> Provider
```

La aplicación podrá utilizar un adaptador determinista durante el desarrollo.

La pasarela real se incorporará cuando corresponda al tratamiento de credenciales y acceso externo.

## 4. Etapa H2

Posibles ampliaciones:

- Procesamiento documental especializado.
- Trabajadores locales.
- Procesamiento multimedia.
- Servicios de búsqueda.
- Evaluadores especializados.
- Integraciones externas.
- Respaldo remoto opcional.

La extracción de estas capacidades dependerá de mediciones.

## 5. Etapa H3

```mermaid
flowchart TD
    Desktop["Escritorio"]
    Web["Cliente web futuro"]
    Mobile["Cliente móvil futuro"]
    API["Acceso remoto"]
    Identity["Identidad"]
    Sync["Sincronización"]
    AI["Orquestación de IA"]
    Jobs["Procesamiento"]
    Storage["Persistencia remota"]
    Assets["Almacenamiento de objetos"]

    Desktop --> API
    Web --> API
    Mobile --> API
    API --> Identity
    API --> Sync
    API --> AI
    API --> Jobs
    Sync --> Storage
    Jobs --> Assets
```

La representación constituye una arquitectura objetivo.

No obliga a desplegar cada responsabilidad como un microservicio independiente.

## 6. Criterios de extracción de servicios

Una responsabilidad podrá extraerse cuando:

1. Necesite escalar independientemente.
2. Requiera hardware especializado.
3. Sus fallos comprometan otros componentes.
4. Su aislamiento mejore la protección del sistema.
5. Tenga un ciclo de despliegue distinto.
6. Disponga de contratos suficientemente estables.
7. El beneficio esperado justifique su coste operativo.

Ejemplos candidatos:

| Responsabilidad | Razón potencial |
|---|---|
| Pasarela de IA | Protección de credenciales y control de utilización. |
| Procesamiento de video | Consumo de recursos especializados. |
| Reconocimiento manuscrito | Modelos especializados y GPU. |
| Sincronización | Coordinación entre dispositivos. |
| Colaboración | Permisos y comunicación simultánea. |
| Ejecución científica | Aislamiento y recursos. |
| Economía | Integridad de operaciones económicas. |

## 7. Autoridad de información distribuida

La futura sincronización deberá establecer qué información se origina y confirma en cada ámbito.

| Información | Estrategia candidata |
|---|---|
| Cuaderno personal | Escritura local y conciliación entre réplicas autorizadas. |
| Revisiones | Identidades globalmente distinguibles y antecedentes. |
| Permisos compartidos | Autoridad del servicio correspondiente. |
| Saldo económico | Registro central cuando exista. |
| Índices locales | Reconstrucción desde información disponible. |
| Valoraciones | Conservación del instrumento y del contexto. |
| Estado visual | Preferencias locales o sincronización opcional. |

## 8. Sincronización futura

Se distinguirán:

- Identidad de usuario.
- Identidad de dispositivo.
- Identidad de operación.
- Revisión base.
- Cambios.
- Antecedentes.
- Estado de autorización.
- Confirmación remota.
- Resolución de conflictos.

La fecha física de un dispositivo no será suficiente para determinar automáticamente qué cambio debe prevalecer.

## 9. Conflictos de sincronización

| Dispositivo A | Dispositivo B | Tratamiento esperado |
|---|---|---|
| Modifica un bloque. | Modifica otro bloque. | Examinar integración compatible. |
| Modifica una fórmula. | Modifica la misma fórmula. | Conservar conflicto explícito. |
| Elimina una sección. | Añade contenido a la sección. | Preservar ambas operaciones hasta su resolución. |
| Cambia una premisa. | Completa una derivación dependiente. | Examinar consecuencias conceptuales. |
| Retira un permiso. | Intenta transmitir una edición pendiente. | Verificar autorización vigente antes de publicar. |

## 10. Alternativas de coordinación futura

Se podrán examinar:

- Revisiones con antecedentes comunes.
- Control optimista de concurrencia.
- Transformación operacional.
- Estructuras de datos replicadas sin conflictos.
- Registros de operaciones.
- Integración manual asistida.

La elección dependerá del comportamiento requerido.

Una estrategia capaz de combinar ediciones textuales concurrentes puede exigir mecanismos adicionales para preservar la coherencia conceptual.

## 11. Capacidad remota y sobrecarga

Si el volumen de solicitudes de IA aumenta se estudiarán:

- Cuotas.
- Límites de concurrencia.
- Colas controladas.
- Priorización.
- Procesamiento asíncrono.
- Selección de modelos.
- Cancelación.
- Límites de presupuesto.
- Reintentos controlados.
- Observabilidad de latencia y coste.

La reutilización de resultados entre usuarios deberá analizarse considerando privacidad, permisos y equivalencia real del contexto.

## 12. Integraciones con Google

Las primeras integraciones candidatas son:

- Selección e incorporación de materiales desde Drive.
- Exportación de documentos.
- Incorporación opcional de eventos académicos.
- Referencias a recursos externos autorizados.

Las identidades internas de UMF no dependerán exclusivamente de identificadores de Google.

Una revocación de permisos deberá permitir distinguir el material ya incorporado legítimamente de una referencia externa que ha dejado de estar disponible.

## 13. Límites de H1

La primera entrega no implementará:

- Sincronización entre dispositivos.
- Colaboración simultánea.
- Servicios económicos.
- Infraestructura distribuida de eventos.
- Coordinación distribuida de transacciones.
- Almacenamiento remoto obligatorio de cuadernos.

Se conservarán decisiones de identidad, referencias y contratos que permitan estudiar estas capacidades posteriormente.

<!-- FIN DE ARCHIVO 03_ARCHITECTURE/infrastructure/DISTRIBUTED_ARCHITECTURE.md -->

---

Original [03_ARCHITECTURE/infrastructure/PERSISTENCE_ARCHITECTURE.md](../../03_ARCHITECTURE/infrastructure/PERSISTENCE_ARCHITECTURE.md)

<!-- INICIO DE ARCHIVO 03_ARCHITECTURE/infrastructure/PERSISTENCE_ARCHITECTURE.md -->

# Arquitectura de persistencia y recuperación

## 1. Propósito

El archivo personal de U-MindFlow deberá conservar información cuyo valor puede aumentar durante años.

La persistencia se diseñará considerando recuperación, integridad, evolución y portabilidad desde las primeras etapas.

## 2. Estrategia inicial

Se propone utilizar:

- SQLite para información estructurada.
- Sistema de archivos administrado para materiales binarios.
- Directorios temporales para operaciones incompletas.
- Mecanismos de respaldo independientes.
- Cachés reconstruibles.

La primera implementación podrá conservar el contenido estructurado de revisiones en SQLite para reducir las dificultades de coordinación entre archivos y transacciones.

## 3. Administración de conexiones

El acceso a SQLite se realizará desde una infraestructura controlada por el núcleo.

La interfaz no recibirá acceso SQL arbitrario.

Se propone comenzar con:

- Una autoridad coordinada de escritura.
- Consultas de lectura con alcance delimitado.
- Transacciones breves.
- Tratamiento explícito de bloqueos.
- Configuración de restricciones referenciales por conexión.
- Ejecución de operaciones bloqueantes fuera de la ruta crítica de interfaz.

La implementación deberá revisar el modelo de concurrencia de la biblioteca concreta.

## 4. Esquema inicial ilustrativo

```sql
PRAGMA foreign_keys = ON;

CREATE TABLE workspaces (
    workspace_id TEXT PRIMARY KEY NOT NULL
);

CREATE TABLE notebooks (
    notebook_id TEXT PRIMARY KEY NOT NULL,
    workspace_id TEXT NOT NULL,
    title TEXT NOT NULL,
    head_revision_id TEXT,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    FOREIGN KEY (workspace_id) REFERENCES workspaces(workspace_id),
    FOREIGN KEY (notebook_id, head_revision_id)
        REFERENCES revisions(notebook_id, revision_id)
);

CREATE TABLE revisions (
    revision_id TEXT PRIMARY KEY NOT NULL,
    notebook_id TEXT NOT NULL,
    parent_revision_id TEXT,
    content_json TEXT NOT NULL,
    schema_version INTEGER NOT NULL,
    origin TEXT NOT NULL,
    created_at TEXT NOT NULL,
    FOREIGN KEY (notebook_id)
        REFERENCES notebooks(notebook_id),
    CHECK (parent_revision_id IS NULL OR parent_revision_id <> revision_id),
    FOREIGN KEY (notebook_id, parent_revision_id)
        REFERENCES revisions(notebook_id, revision_id),
    UNIQUE (notebook_id, revision_id)
);

CREATE UNIQUE INDEX one_root_per_notebook
ON revisions(notebook_id) WHERE parent_revision_id IS NULL;

CREATE TABLE operation_receipts (
    workspace_id TEXT NOT NULL REFERENCES workspaces(workspace_id),
    request_id TEXT NOT NULL,
    operation TEXT NOT NULL,
    canonical_input TEXT NOT NULL,
    result_json TEXT NOT NULL,
    PRIMARY KEY (workspace_id, request_id)
);

CREATE INDEX revisions_by_notebook
ON revisions(notebook_id, created_at);
```

El esquema de laboratorio protege espacio, raíz única y pertenencia de cabecera y padre al mismo cuaderno. Activar y comprobar las claves foráneas en cada conexión antes de iniciar la transacción. Una cabecera nula solo representa el cuaderno aún sin primera revisión. Crear exclusivamente mediante el núcleo, con identidad nueva y padre igual a la cabecera leída bajo bloqueo. Prohibir reescritura de revisiones. Las claves por sí solas no garantizan linealidad, ausencia de ciclos arbitrarios ni autorización.

Los recibos contienen datos privados, sujetos al mismo control de acceso que el documento. Definir una serialización estable por versión para comparar entradas validadas y excluir secretos y metadatos de transporte. Evaluar el coste de duplicar contenido antes de estabilizar la representación. Siguen abiertos retención y supresión segura, activos, migraciones y líneas múltiples. El esquema mínimo no cubre todavía todas las tablas del producto.

## 5. Confirmación transaccional

Una confirmación documental deberá coordinar:

1. Identidad de solicitud.
2. Validación de estado esperado.
3. Inserción de revisión.
4. Actualización de la referencia vigente.
5. Registro de decisiones relacionadas.
6. Registro de consecuencias durables requeridas.
7. Confirmación.

Fragmentos de una operación coordinada por la aplicación. No ejecutar linealmente. El núcleo valida autorización, versión y pertenencia del recurso al espacio antes de devolver datos, incluso al repetir. Adquirir la escritura antes de consultar el recibo.

```sql
BEGIN IMMEDIATE;
SELECT operation, canonical_input, result_json
FROM operation_receipts
WHERE workspace_id = :workspace_id AND request_id = :request_id;
```

Si existe recibo, terminar sin escribir. Devolver el resultado original para la misma operación y entrada, o `REQUEST_ID_REUSED` ante diferencias. Solo si falta, comprobar cuaderno y cabecera antes de insertar. Distinguir cuaderno ausente de cabecera nula. Una base distinta produce `REVISION_CONFLICT` incluso en la primera escritura.

```sql
SELECT head_revision_id FROM notebooks
WHERE workspace_id = :workspace_id AND notebook_id = :notebook_id;
```

Tras validar, usar la revisión esperada como `:parent_revision_id`. En SQLite `IS` admite la primera comparación entre valores nulos.

```sql

INSERT INTO revisions (
    revision_id,
    notebook_id,
    parent_revision_id,
    content_json,
    schema_version,
    origin,
    created_at
) VALUES (
    :revision_id,
    :notebook_id,
    :parent_revision_id,
    :content_json,
    :schema_version,
    :origin,
    :created_at
);

UPDATE notebooks
SET head_revision_id = :revision_id,
    updated_at = :created_at
WHERE workspace_id = :workspace_id AND notebook_id = :notebook_id
  AND head_revision_id IS :parent_revision_id;
```

Exigir exactamente una fila actualizada antes de continuar. Revertir ante conflicto, error o cancelación previa al punto de confirmación. Escribir decisiones, procedencia de restauración y trabajos durables que correspondan en la misma transacción. Para B00, conservar el origen y la referencia restaurada en el contenido estructurado de la revisión, fuera de los bloques editables. Guardar el resultado definitivo del comando antes de cerrar.

```sql
INSERT INTO operation_receipts
    (workspace_id, request_id, operation, canonical_input, result_json)
VALUES (:workspace_id, :request_id, :operation, :canonical_input, :result_json);
COMMIT;
```

Cada sentencia requiere comprobar éxito antes de pasar a la siguiente. Si el cierre falla, revertir cuando la transacción siga abierta. Si se desconoce el desenlace tras perder la conexión, abrir de nuevo y consultar el recibo antes de reintentar con la misma solicitud. Emitir eventos y comunicar éxito solo después de confirmar. Ninguna llamada remota se mantiene dentro de la transacción.

## 6. Trabajo pendiente durable

Determinadas consecuencias podrán conservarse mediante una tabla de trabajos pendientes o una salida transaccional interna.

Ejemplos:

- Actualización de índice.
- Revisión de dependencias.
- Reconstrucción de una proyección.
- Generación de una vista previa.

Un fallo después de confirmar la revisión deberá permitir recuperar posteriormente estos trabajos.

Los consumidores deberán tolerar repeticiones pertinentes.

## 7. Relación entre archivos y base de datos

Una operación que incorpora un activo binario deberá tratar la posibilidad de interrupción entre la escritura del archivo y la confirmación del registro asociado.

Secuencia candidata:

1. Crear un archivo temporal.
2. Escribir y comprobar su contenido.
3. Preparar una ubicación administrada.
4. Publicar el archivo mediante una operación apropiada al sistema.
5. Confirmar las referencias mediante una transacción.
6. Comunicar el resultado.
7. Detectar posteriormente activos huérfanos.

Un fallo anterior a la confirmación puede producir un archivo sin referencia.

La recuperación deberá poder identificarlo sin eliminar automáticamente información todavía necesaria.

## 8. Matriz de fallos

| Momento del fallo | Resultado esperado |
|---|---|
| Antes de comenzar la escritura | Estado confirmado anterior intacto. |
| Durante la preparación | Operación incompleta identificable. |
| Durante una transacción | Recuperación conforme a las garantías de SQLite. |
| Después de confirmar | Nueva revisión recuperable. |
| Antes de responder a la interfaz | Reintento identificado sin duplicación local. |
| Después de generar un archivo | Activo potencialmente huérfano detectable. |
| Durante un trabajo derivado | Trabajo pendiente recuperable. |
| Durante una exportación | Archivo final anterior preservado cuando corresponda. |

## 9. Registro previo de escritura

Se evaluará la utilización del modo WAL de SQLite para permitir escenarios de lectura y escritura compatibles con el funcionamiento del producto.

Su adopción deberá considerar:

- Versión efectiva del motor.
- Concurrencia.
- Durabilidad.
- Crecimiento del archivo auxiliar.
- Puntos de control.
- Copias de respaldo.
- Restricciones del sistema de archivos.

La configuración deberá verificarse en el motor realmente distribuido.

Si se adopta WAL se utilizará una versión que incorpore la corrección oficial del problema de reinicio de WAL documentado por SQLite.

## 10. Respaldos

Una copia del archivo principal de una base de datos abierta puede resultar insuficiente para obtener un respaldo consistente, especialmente cuando existen archivos auxiliares pendientes.

[LAB-11](../../07_VERIFICATION/LAB10_12_RESULTS.md) utiliza la API de respaldo de SQLite para generar una instantánea. El formato `.umf` incluye una cabecera de versión, la suma SHA-256 del contenido y la base. Las figuras administradas están en la base. La suma detecta daños accidentales. Esta versión admite únicamente copias de confianza y carece de cifrado.

El respaldo integral deberá incorporar también los materiales externos administrados y un manifiesto que permita identificar su correspondencia.

## 11. Restauración

Una restauración deberá poder realizarse inicialmente sobre un directorio independiente.

Procedimiento:

1. Identificar el respaldo.
2. Examinar su versión.
3. Preparar una ubicación de restauración.
4. Recuperar la información estructurada.
5. Recuperar activos incluidos.
6. Verificar referencias e integridad.
7. Abrir el espacio restaurado.
8. Comunicar recursos ausentes.
9. Permitir la sustitución del espacio anterior únicamente mediante una decisión apropiada.

En 0.7.0 se comprueban esquema 6, integridad, claves foráneas y referencias a figuras en revisiones y borradores en una ubicación temporal. Las figuras ausentes impiden la publicación. Las sobrantes se cuentan y conservan. El destino es un directorio nuevo dentro de `recovered`. La aplicación puede abrirlo en un proceso independiente sin sustituir el original. No se implementó el paso 9.

La protección de borradores compara en la transacción tanto la revisión base como la generación persistida. El envío de una revisión solo retira el borrador correspondiente. La última edición pendiente de confirmación por SQLite puede perderse en una interrupción.

## 12. Migraciones

Cada migración deberá identificar:

- Versión de origen.
- Versión de destino.
- Transformaciones.
- Condiciones previas.
- Riesgos.
- Procedimiento de recuperación.
- Verificaciones.

Una aplicación que encuentre un esquema posterior incompatible deberá evitar operaciones que puedan destruir información.

Podrá ofrecer un modo de consulta limitado cuando sea posible.

## 13. Escalabilidad histórica

Se medirá el crecimiento asociado a:

- Cantidad de cuadernos.
- Tamaño medio.
- Frecuencia de revisiones.
- Porcentaje de bloques modificados.
- Cantidad de relaciones.
- Volumen multimedia.
- Número de índices.

Una estimación elemental del coste de conservar estados completos es:

\[
S \approx \sum_{i=1}^{n} s_i
\]

Donde \(s_i\) representa el tamaño de cada revisión.

Un cuaderno de 100 KB con 1 000 revisiones completas produciría aproximadamente 100 MB de contenido antes de considerar otros costes o mecanismos de reducción.

La conveniencia de introducir compresión, reutilización o almacenamiento incremental deberá evaluarse utilizando cargas representativas.

## 14. Criterios de aceptación

- Interrumpir una escritura antes de confirmar.
- Interrumpir después de confirmar.
- Simular falta de espacio.
- Repetir una operación.
- Abrir una revisión anterior.
- Restaurar desde otra ubicación.
- Comprobar referencias históricas.
- Ejecutar una migración sobre una copia.
- Intentar abrir un esquema incompatible.
- Conservar materiales cuando una integración externa falle.

## 15. Referencias técnicas

- https://www.sqlite.org/lang_transaction.html
- https://www.sqlite.org/foreignkeys.html
- https://www.sqlite.org/wal.html
- https://www.sqlite.org/backup.html

<!-- FIN DE ARCHIVO 03_ARCHITECTURE/infrastructure/PERSISTENCE_ARCHITECTURE.md -->

---

Original [03_ARCHITECTURE/infrastructure/RELIABILITY_AND_PERFORMANCE.md](../../03_ARCHITECTURE/infrastructure/RELIABILITY_AND_PERFORMANCE.md)

<!-- INICIO DE ARCHIVO 03_ARCHITECTURE/infrastructure/RELIABILITY_AND_PERFORMANCE.md -->

# Fiabilidad, rendimiento y observabilidad

## 1. Propósito

La aplicación deberá permitir sesiones de trabajo prolongadas y conservar el valor del material acumulado.

El rendimiento deberá examinarse desde la experiencia del estudiante y desde el comportamiento de los componentes internos.

## 2. Clases de operación

| Clase | Ejemplos | Estrategia |
|---|---|---|
| Interactiva | Escritura, selección y desplazamiento. | Respuesta local inmediata. |
| Transaccional | Guardado y confirmación. | Operación breve y consistente. |
| Consulta | Historial, búsqueda y navegación. | Índices y carga progresiva. |
| Procesamiento local | Comparación extensa e importación. | Trabajo en segundo plano. |
| Procesamiento remoto | IA y medios especializados. | Solicitudes asíncronas y estados visibles. |

## 3. Objetivos iniciales

Se adoptarán como hipótesis de rendimiento los objetivos definidos en `02_REQUIREMENTS/quality/QUALITY_REQUIREMENTS.md`.

| Operación | Objetivo provisional p95 |
|---|---:|
| Inicio local | 4 segundos |
| Apertura documental | 750 milisegundos |
| Respuesta visual de escritura | 100 milisegundos |
| Búsqueda local | 1 segundo |
| Comparación de dos revisiones de referencia | 2 segundos |
| Cambio de perspectiva acotada | 1 segundo |
| Confirmación documental ordinaria | 1 segundo |

Los objetivos deberán validarse en el equipo y conjunto de datos de referencia.

## 4. Evitar operaciones globales

La aplicación deberá evitar:

- Cargar todas las revisiones para abrir un cuaderno.
- Reconstruir todos los grafos después de modificar un párrafo.
- Enviar el espacio personal completo en cada solicitud de IA.
- Procesar nuevamente todos los adjuntos durante el inicio.
- Revaluar todas las actuaciones después de una edición documental.
- Cargar medios completos para representar una referencia.

## 5. Proyecciones

Las proyecciones especializadas podrán utilizar:

- Índices textuales.
- Relaciones agregadas.
- Resúmenes de historial.
- Últimas actividades.
- Representaciones de capacidades.
- Distribuciones visuales calculadas.

Las proyecciones deberán conservar información suficiente para reconocer cuándo su contenido se encuentra desactualizado.

Una proyección reconstruible no deberá convertirse accidentalmente en la única copia de información principal.

## 6. Procesamiento asíncrono

Un trabajo podrá conservar:

- Identidad.
- Tipo.
- Entrada identificable.
- Estado.
- Progreso cuando sea medible.
- Momento de creación.
- Número de intentos.
- Último error.
- Resultado.
- Política de cancelación.

Los trabajos que puedan repetirse deberán distinguir sus efectos confirmados.

## 7. Fallos

Se identificarán las siguientes categorías.

| Categoría | Tratamiento inicial |
|---|---|
| Entrada inválida | Comunicar la condición. |
| Conflicto | Conservar estados y solicitar conciliación. |
| Fallo de almacenamiento | Evitar confirmación y facilitar recuperación. |
| Falta de espacio | Comunicar la causa y preservar estados previos. |
| Servicio remoto indisponible | Mantener capacidades independientes. |
| Respuesta inválida | Evitar aplicación automática. |
| Cancelación | Interrumpir o descartar resultados según contrato. |
| Migración incompatible | Evitar escritura destructiva. |
| Referencia ausente | Identificar el material que no puede recuperarse. |

## 8. Métricas técnicas

Se considerarán:

- Tiempo de inicio.
- Tiempo de apertura.
- Tiempo de confirmación.
- Tiempo de comparación.
- Tiempo de recuperación.
- Memoria utilizada.
- Tamaño del almacenamiento.
- Cantidad de revisiones.
- Tamaño de índices.
- Trabajos pendientes.
- Latencia de IA.
- Errores por operación.
- Solicitudes canceladas.
- Fallos de validación de respuestas.
- Coste por familia de operación remota cuando esté disponible.

Las métricas de utilización no deberán reinterpretarse automáticamente como resultados educativos.

## 9. Escenarios de crecimiento

### S1 — Archivo pequeño

- Dos cursos.
- Diez secciones.
- Treinta bloques.
- Diez revisiones.

Finalidad: verificar el comportamiento ordinario.

### S2 — Archivo universitario intermedio

- Veinte cursos.
- Quinientas secciones.
- Cinco mil bloques.
- Dos mil revisiones.
- Mil relaciones.

Finalidad: comprobar tiempos de utilización habitual.

### S3 — Archivo longitudinal

- Cien colecciones.
- Cincuenta mil bloques.
- Cincuenta mil revisiones.
- Cien mil relaciones.

Finalidad: identificar limitaciones y necesidades de evolución.

[Mediciones de LAB-12](../../07_VERIFICATION/LAB10_12_RESULTS.md) registra S1 a S3 con veinte procesos por escenario, percentiles, almacenamiento y memoria. Para interpretar los resultados se separan la consulta paginada de relaciones, la búsqueda sobre texto ya cargado y la apertura completa del mapa.

### S4 — Alta concentración de relaciones

Un conjunto reducido de elementos posee miles de conexiones.

Finalidad: comprobar límites de expansión, agregación y capacidad de navegación.

### S5 — Procesamiento externo degradado

Se simulan latencias elevadas, cancelaciones y respuestas incompletas.

Finalidad: examinar la continuidad local.

## 10. Observabilidad

Se utilizarán identificadores de seguimiento de operaciones cuando permitan relacionar etapas sin exponer contenido privado.

La instrumentación distinguirá tiempos asociados con:

- Interfaz.
- Serialización.
- Comunicación local.
- Dominio.
- Persistencia.
- Servicios externos.
- Procesamiento de resultados.
- Representación visual.

La separación permitirá determinar si una dificultad procede del almacenamiento, el editor, el proveedor o la representación.

## 11. Condiciones de revisión arquitectónica

Se reconsiderarán los mecanismos actuales cuando:

- Una operación fundamental exceda repetidamente sus objetivos en condiciones representativas.
- El crecimiento del historial comprometa el almacenamiento.
- Existan bloqueos persistentes de escritura.
- La interfaz pierda capacidad de respuesta.
- Una proyección requiera reconstrucciones globales frecuentes.
- El aislamiento de una tarea reduzca de manera significativa la propagación de fallos.
- El coste de mantener una responsabilidad dentro del núcleo supere los beneficios de su integración.

Las decisiones se fundamentarán en mediciones reproducibles cuando sea posible.

<!-- FIN DE ARCHIVO 03_ARCHITECTURE/infrastructure/RELIABILITY_AND_PERFORMANCE.md -->

---

Original [03_ARCHITECTURE/infrastructure/SECURITY_AND_PRIVACY.md](../../03_ARCHITECTURE/infrastructure/SECURITY_AND_PRIVACY.md)

<!-- INICIO DE ARCHIVO 03_ARCHITECTURE/infrastructure/SECURITY_AND_PRIVACY.md -->

# Arquitectura de seguridad y privacidad

## 1. Contexto

U-MindFlow podrá conservar información especialmente personal.

- Dificultades educativas.
- Errores.
- Preguntas.
- Hipótesis.
- Material privado.
- Historial de aprendizaje.
- Proyectos individuales.
- Información académica.
- Grabaciones.
- Conversaciones.

La confianza del estudiante dependerá de que comprenda y pueda controlar qué información se conserva y cómo se utiliza.

## 2. Activos

| Activo | Propiedades prioritarias |
|---|---|
| Cuadernos | Integridad, disponibilidad y confidencialidad. |
| Historial | Integridad y continuidad. |
| Evidencias | Contexto, atribución y privacidad. |
| Credenciales | Confidencialidad y control de acceso. |
| Materiales externos | Tratamiento autorizado y conservación. |
| Respaldos | Integridad, recuperación y protección. |
| Relaciones | Privacidad y consistencia. |
| Intervenciones de IA | Control de contexto y procedencia. |

## 3. Fronteras de confianza

```mermaid
flowchart TD
    User["Estudiante"]
    Web["Interfaz WebView"]
    Core["Núcleo local"]
    Data["Información personal"]
    Files["Archivos externos"]
    Gateway["Pasarela remota"]
    Provider["Proveedor externo"]

    User --> Web
    Web --> Core
    Core --> Data
    Files --> Core
    Core --> Gateway
    Gateway --> Provider
```

Cada transición deberá considerar qué información se transmite y qué autoridad posee el receptor.

## 4. Interfaz y núcleo

La interfaz gráfica utilizará comandos explícitos para solicitar operaciones.

Se limitarán capacidades como:

- Lectura de archivos.
- Escritura de archivos.
- Ejecución de procesos.
- Acceso a servicios remotos.
- Apertura de recursos externos.
- Administración de credenciales.

Los permisos de Tauri deberán configurarse de acuerdo con la responsabilidad de cada ventana.

El núcleo validará los datos recibidos incluso cuando la operación proceda de la interfaz propia.

## 5. Credenciales

Las claves de servicio administradas por el proyecto permanecerán dentro de infraestructura autorizada.

No se incorporarán de manera fija a:

- Código fuente.
- Repositorios.
- Ejecutables distribuidos.
- Archivos de configuración públicos.
- Variables expuestas al frontend.
- Registros técnicos.

Si posteriormente se admite una credencial personal proporcionada por el usuario, su tratamiento requerirá una política propia de almacenamiento y retirada.

## 6. Privacidad predeterminada

Los materiales personales deberán permanecer privados inicialmente.

La incorporación de un servicio externo requerirá determinar:

- Finalidad.
- Información necesaria.
- Destino.
- Condiciones de transmisión.
- Capacidad de retirada.
- Consecuencias de indisponibilidad.

Una solicitud de revisión sobre un párrafo no deberá incorporar automáticamente todas las conversaciones personales vinculadas.

## 7. Datos locales

La persistencia local reduce determinadas dependencias externas.

Sin embargo, la existencia de una base de datos dentro del dispositivo no garantiza confidencialidad frente a otras personas con acceso al equipo.

Se estudiarán:

- Permisos del sistema operativo.
- Protección del dispositivo.
- Separación entre perfiles.
- Protección de respaldos.
- Opciones de cifrado mediante soluciones establecidas.
- Recuperación de acceso.

La estrategia definitiva deberá considerar las consecuencias de pérdida de credenciales y las necesidades reales del estudiante.

## 8. Materiales incorporados

Los archivos y contenidos externos deberán procesarse como datos no confiables.

Los mecanismos de importación establecerán límites de:

- Tamaño.
- Tipo.
- Recursos.
- Rutas.
- Elementos ejecutables.
- Acceso a recursos externos.

La representación de contenido web deberá controlar elementos activos que puedan ejecutar acciones no previstas.

## 9. Inteligencia artificial

Los textos incluidos como material académico podrán contener instrucciones dirigidas a sistemas automáticos.

El procesamiento deberá conservar la separación entre instrucciones legítimas de la operación y contenido utilizado como fuente.

Las respuestas del proveedor deberán validarse antes de producir efectos.

La IA no dispondrá automáticamente de acceso general al sistema de archivos, a credenciales o a operaciones de publicación.

## 10. Registros

Los registros técnicos deberán limitarse a información operativa necesaria.

Se evitará registrar por defecto:

- Documentos completos.
- Respuestas privadas.
- Credenciales.
- Preguntas personales.
- Contenido de solicitudes externas.
- Fotografías o grabaciones.

La observabilidad deberá poder utilizar identificadores técnicos y categorías de error sin exponer sistemáticamente materiales personales.

## 11. Compartición futura

Los permisos futuros podrán distinguir:

- Consultar.
- Comentar.
- Proponer modificaciones.
- Editar.
- Exportar.
- Administrar acceso.

Una autorización sobre un documento no deberá conceder automáticamente acceso a:

- Sus borradores privados.
- Todas las revisiones anteriores.
- Las conversaciones que lo originaron.
- Las dificultades personales.
- Las actividades educativas relacionadas.
- Elementos privados utilizados indirectamente.

Las consultas agregadas deberán considerar también posibles exposiciones mediante recuentos, títulos o relaciones.

## 12. Eliminación

Las operaciones de eliminación deberán comunicar el alcance sobre:

- Contenido principal.
- Revisiones.
- Activos.
- Índices.
- Copias administradas.
- Respaldos.
- Servicios externos.

No se prometerá eliminación inmediata de información que ya se encuentre fuera del control técnico del producto.

## 13. Seguridad de distribución

Antes de una distribución pública se revisarán:

- Procedencia de los ejecutables.
- Gestión de actualizaciones.
- Dependencias.
- Permisos.
- Instaladores.
- Verificación de integridad de paquetes.
- Configuración de servicios externos.
- Tratamiento de información personal.

## 14. Pruebas prioritarias

1. Importar un documento que contenga instrucciones dirigidas a la IA.
2. Confirmar que el contenido no modifica permisos.
3. Solicitar una revisión de un fragmento.
4. Comprobar el contexto preparado para transmisión.
5. Revisar que no existan claves del servicio dentro de la distribución.
6. Revisar los registros ante fallos de IA.
7. Confirmar que un proveedor indisponible no bloquea materiales locales.
8. Examinar qué información permanece después de retirar una integración.

## 15. Referencias técnicas

- https://v2.tauri.app/security/
- https://v2.tauri.app/security/capabilities/
- https://help.openai.com/en/articles/5112595-best-practices-for-api-key-safety

<!-- FIN DE ARCHIVO 03_ARCHITECTURE/infrastructure/SECURITY_AND_PRIVACY.md -->

---

Original [03_ARCHITECTURE/subsystems/AI_ARCHITECTURE.md](../../03_ARCHITECTURE/subsystems/AI_ARCHITECTURE.md)

<!-- INICIO DE ARCHIVO 03_ARCHITECTURE/subsystems/AI_ARCHITECTURE.md -->

# Arquitectura de inteligencia artificial

## 1. Propósito

La inteligencia artificial proporcionará capacidades de explicación, transformación, revisión, exploración y valoración.

La arquitectura deberá controlar el contexto utilizado, la procedencia de los resultados, su integración con el dominio y las consecuencias de fallos o sustituciones de proveedores.

## 2. Principios

1. El conocimiento personal conservará independencia respecto del proveedor.
2. Las intervenciones deberán realizarse sobre contextos autorizados.
3. Los resultados se tratarán como aportaciones susceptibles de revisión.
4. Las modificaciones persistentes pasarán por los casos de uso correspondientes.
5. La indisponibilidad remota deberá permitir continuar las actividades locales.
6. El contexto de las intervenciones deberá conservarse cuando resulte necesario para interpretar una actuación.

## 3. Arquitectura lógica

```mermaid
flowchart TD
    UseCase["Caso de uso"]
    Policy["Política de intervención"]
    Context["Constructor de contexto"]
    Request["Solicitud interna"]
    Port["Puerto de IA"]
    Adapter["Adaptador"]
    Gateway["Pasarela remota"]
    Provider["Proveedor"]
    Validation["Validación de respuesta"]
    Proposal["Aportación interna"]

    UseCase --> Policy
    Policy --> Context
    Context --> Request
    Request --> Port
    Port --> Adapter
    Adapter -.->|Acceso administrado| Gateway
    Gateway -.-> Provider
    Provider -.-> Validation
    Adapter -->|Prueba determinista| Validation
    Validation --> Proposal
```

El diagrama representa el flujo lógico de información.

Los procesos de validación podrán distribuirse entre pasarela y aplicación local según su responsabilidad.

## 4. Capacidades internas

El núcleo solicitará capacidades identificables.

| Capacidad | Operación |
|---|---|
| Explicación | `ExplainContent` |
| Revisión documental | `ProposeRevision` |
| Generación de estructura | `SuggestOutline` |
| Comparación conceptual | `CompareExplanations` |
| Relación | `SuggestRelation` |
| Actividad | `GenerateTask` |
| Pista | `ProvideHint` |
| Evaluación | `AssessResponse` |
| Diagnóstico | `SuggestDiagnosis` |
| Pregunta discriminante | `GenerateDiagnosticProbe` |
| Resumen histórico | `SummarizeHistory` |

La primera entrega implementará un subconjunto prioritario.

## 5. Selección de contexto

El constructor de contexto deberá determinar:

- Operación solicitada.
- Elementos seleccionados.
- Revisiones.
- Fragmentos.
- Pregunta del estudiante.
- Materiales adicionales autorizados.
- Condiciones de asistencia.
- Formato esperado.

La plataforma evitará incorporar automáticamente todo el historial personal.

Una primera implementación podrá permitir seleccionar un bloque, una sección o un conjunto reducido de fragmentos.

## 6. Procedencia de solicitudes

Una intervención podrá conservar:

```json
{
  "interventionId": "intervention-001",
  "operation": "proposeRevision",
  "provider": "configured-provider",
  "model": "configured-model",
  "instructionVersion": "1.0",
  "sourceRevisionIds": [
    "revision-012"
  ],
  "status": "completed"
}
```

La conservación de solicitudes completas deberá responder a una finalidad justificada y a las preferencias aplicables de privacidad.

Las credenciales nunca formarán parte del registro de una intervención.

## 7. Independencia de proveedores

Se propone un puerto de acceso independiente del contrato particular de cada proveedor.

```rust
pub trait AiProvider {
    fn capabilities(&self) -> ProviderCapabilities;
}
```

El contrato se ampliará mediante operaciones asíncronas según el entorno de implementación.

Entre las capacidades que deberán poder identificarse se encuentran:

- Procesamiento de texto.
- Datos estructurados.
- Imágenes.
- Audio.
- Límites de contexto.
- Cancelación.
- Procesamiento progresivo de resultados.
- Disponibilidad de herramientas.
- Estimación de recursos cuando esté disponible.

El diseño deberá permitir que un proveedor carezca de una modalidad determinada.

## 8. Adaptador inicial

La primera integración utilizará un proveedor de modelos GPT cuando la configuración y disponibilidad lo permitan.

La aplicación trabajará con solicitudes internas de UMF.

El adaptador transformará esas solicitudes al formato externo y convertirá las respuestas en resultados propios del producto.

La representación original del proveedor no deberá convertirse en el formato principal de los documentos o actividades.

## 9. Pasarela remota

Cuando se utilicen credenciales administradas por el proyecto, se empleará una pasarela remota.

Responsabilidades:

- Autenticación del cliente autorizado.
- Control de acceso.
- Protección de credenciales.
- Límites de utilización.
- Comunicación con el proveedor.
- Validación inicial.
- Gestión de errores.
- Medición operativa apropiada.

La pasarela no necesitará inicialmente conservar una copia completa del espacio personal.

El procesamiento deberá limitarse a la información necesaria para la operación autorizada.

## 10. Modalidades de desarrollo

### Adaptador determinista

Utiliza casos preparados para desarrollar y verificar el funcionamiento ordinario del sistema.

Deberá identificarse claramente como mecanismo de prueba.

### Adaptador real

Realiza solicitudes efectivas al proveedor configurado.

Permitirá medir latencia, coste, calidad y compatibilidad.

### Adaptador local futuro

Podrá ejecutar modelos compatibles en el dispositivo.

Su viabilidad dependerá del hardware y de las capacidades requeridas.

## 11. Respuestas estructuradas

Las solicitudes de modificación deberán intentar obtener cambios identificables.

Ejemplo de entrada al adaptador. Antes de construir la propuesta interna, el núcleo resuelve objetivo, identidad del cambio, dependencias, revisión base y procedencia. Solo asignar una lista vacía de dependencias cuando se haya comprobado la independencia. Si falta contexto, solicitar revisión en lugar de adivinar.

```json
{
  "operation": "proposeRevision",
  "changes": [
    {
      "operation": "replaceBlock",
      "targetBlockId": "block-003",
      "reason": "Corregir el signo del factor de fase.",
      "newContent": {
        "type": "equation",
        "source": "X(f)e^{-j2\\pi ft_0}"
      }
    }
  ],
  "warnings": []
}
```

Antes de utilizar la respuesta se comprobará:

- Formato.
- Tipos.
- Límites de tamaño.
- Objetivos existentes.
- Operaciones admitidas.
- Compatibilidad con el contexto autorizado.
- Correspondencia con la revisión de referencia.

Los identificadores de operaciones internas serán generados o validados por la aplicación.

## 12. Tratamiento de respuestas inválidas

Una respuesta inválida deberá:

1. Mantener intacto el contenido original.
2. Conservar un estado técnico de fallo.
3. Proporcionar información comprensible.
4. Permitir una nueva solicitud cuando resulte pertinente.
5. Evitar reintentos ilimitados.

Las respuestas parcialmente válidas podrán presentarse únicamente cuando sea posible distinguir sus partes y comunicar las limitaciones.

## 13. Gestión de solicitudes

Estados orientativos:

- `created`.
- `queued`.
- `running`.
- `completed`.
- `failed`.
- `cancelRequested`.
- `cancelled`.
- `discarded`.

Una respuesta externa puede llegar después de que el estudiante solicite la cancelación.

La aplicación deberá comprobar el estado interno antes de generar o aplicar una propuesta.

La cancelación local no garantiza que un proveedor externo haya dejado de procesar o cobrar una solicitud ya recibida.

## 14. Aislamiento de instrucciones externas

Los materiales utilizados como fuente deberán tratarse como información.

La presencia de una instrucción dentro de un documento, imagen o conversación incorporada no concederá autorización para modificar permisos, publicar materiales ni ejecutar operaciones externas.

Las herramientas futuras que produzcan efectos deberán estar limitadas por contratos y permisos definidos por la aplicación.

## 15. Recuperación contextual futura

Cuando el volumen de información lo justifique podrá incorporarse una estrategia de recuperación de materiales.

Etapas candidatas:

1. Búsqueda textual.
2. Filtrado por permisos y contexto.
3. Búsqueda semántica.
4. Selección de fragmentos.
5. Ordenación por pertinencia.
6. Construcción de contexto.
7. Asociación de referencias.
8. Generación.

Los índices podrán reconstruirse cuando cambie el mecanismo de representación.

La primera entrega no requiere una base de datos vectorial.

## 16. Sustitución de modelos

La sustitución deberá examinar, según corresponda:

- Compatibilidad de formatos.
- Capacidad para conservar referencias.
- Calidad matemática.
- Tratamiento de instrucciones.
- Identificación de incertidumbre.
- Modalidades admitidas.
- Latencia.
- Coste.
- Condiciones de tratamiento de información.
- Cambios de evaluación.

Dos modelos que implementan un mismo contrato pueden producir interpretaciones educativas diferentes.

Las series históricas deberán conservar esas diferencias.

## 17. Prueba de sustitución

El equipo deberá poder ejecutar el recorrido de revisión documental utilizando:

1. Un adaptador determinista.
2. Un proveedor real.
3. Una respuesta inválida controlada.
4. Un proveedor simulado que carece de una capacidad.

El editor, el motor de versionado y las identidades documentales deberán conservar su comportamiento fundamental en los cuatro casos.

<!-- FIN DE ARCHIVO 03_ARCHITECTURE/subsystems/AI_ARCHITECTURE.md -->

---

Original [03_ARCHITECTURE/subsystems/DOCUMENT_AND_MEDIA_ARCHITECTURE.md](../../03_ARCHITECTURE/subsystems/DOCUMENT_AND_MEDIA_ARCHITECTURE.md)

<!-- INICIO DE ARCHIVO 03_ARCHITECTURE/subsystems/DOCUMENT_AND_MEDIA_ARCHITECTURE.md -->

# Arquitectura documental, científica y multimedia

## 1. Responsabilidad

El subsistema documental deberá permitir que el estudiante produzca materiales académicos, los modifique, incorpore fuentes y conserve representaciones compatibles con su evolución histórica.

Se distinguirán:

- Contenido intelectual.
- Representación editable.
- Formato de intercambio.
- Material original.
- Representación visual.
- Información de procedencia.

**Estado experimental.** La [implementación 0.5.0](../../04_DESIGN/SCIENTIFIC_EDITOR.md) explora la edición visual de párrafos y la composición controlada con Typst a partir de datos internos. Sus notas de pregunta y referencia son funciones documentales. Las entidades de indagación y bibliografía requieren identidad y relaciones adicionales. La imagen de trabajo usa un PNG administrado. Los niveles de importación y edición de fuentes externas completas siguen propuestos.

## 2. Representación principal

Se propone una representación estructurada interna que permita preservar:

- Identidades de bloques.
- Tipos de contenido.
- Orden.
- Jerarquía.
- Expresiones fuente.
- Referencias.
- Metadatos pertinentes.
- Versiones de esquema.

La representación interna del editor candidato podrá utilizarse mediante un adaptador.

La selección definitiva deberá considerar el coste de mantener una representación propia y el riesgo de acoplamiento a un editor específico.

## 3. Bloques iniciales

| Tipo | Contenido |
|---|---|
| `heading` | Encabezado. |
| `paragraph` | Texto. |
| `equation` | Expresión matemática. |
| `list` | Lista. |
| `quote` | Cita. |
| `code` | Código fuente. |
| `reference` | Referencia identificable. |
| `question` | Referencia a una pregunta. |
| `image` | Referencia a una imagen. |

La primera entrega podrá limitarse a encabezados, párrafos, listas y expresiones matemáticas, conservando un mecanismo de ampliación.

## 4. Edición

La interfaz administrará el estado inmediato de la sesión.

Las operaciones de edición deberán poder transformar el estado del editor en una representación que la aplicación pueda conservar y examinar.

Las modificaciones estructurales deberán preservar las identidades de los bloques existentes cuando corresponda.

Se estudiarán expresamente las operaciones de:

- División de párrafos.
- Combinación.
- Copia.
- Pegado.
- Movimiento.
- Eliminación.
- Inserción.
- Edición de ecuaciones.
- Conversión de formatos.

Una copia deberá recibir una identidad distinta cuando se convierta en un elemento independiente.

### Proyección experimental por perfil en 0.8.0

El [diseño de escritura](../../04_DESIGN/WRITING_PROFILES.md) separa la revisión almacenada, la selección de vista y la composición. La edición visual y la fuente usan el mismo borrador local. La disposición editorial se conserva por revisión. Al editar una sección, el adaptador reconoce construcciones representables y exige igualdad al regenerar su fuente. La fuente libre queda identificada. En 0.8.0 el árbol de archivos se derivaba del índice. La pertenencia al mapa permanece vinculada a identidades, incluso si cambia el nombre exportado de una sección.

El proceso local de composición prepara una raíz privada y devuelve un identificador de resultado. La vista y el PDF exportado consultan la misma composición. El medio completo se almacena por cuaderno. Inicio y fin pertenecen al bloque de cada revisión. Exportar una referencia temporal no debe interpretarse como anonimización ni como eliminación de los segundos restantes.

### Biblioteca y proyectos en 0.9.0

La biblioteca agrupa ubicaciones del cuaderno. Cambiar el nombre comprueba el nombre esperado y conserva la identidad. Una sección numerada tiene identidad independiente de la ruta de un archivo. Para admitir escritura desde el primer carácter, el editor prepara un cuerpo inicial con `isBody`. Su rótulo interno se excluye del índice y de las salidas. Abrir la hoja vacía no crea una revisión. Las secciones numeradas existentes conservan sus identidades y su contenido.

La instantánea v5 mantiene SQL v7 y admite lectura de v1 a v4. Conserva estilos por línea, título impreso opcional y entradas de proyecto en `layout.entries`. La proyección de los bloques en el principal conserva los límites de las secciones con identidad. Los archivos auxiliares pertenecen al proyecto y las imágenes referencian recursos del cuaderno. Comparación, borradores, composición, copia y recuperación consumen estos datos. El contrato v1 incorpora `rename_notebook` y amplía operaciones existentes. El esquema cerrado, los tipos y los adaptadores deben actualizarse juntos.

El dominio valida padres, rutas relativas únicas, extensiones y nombres reservados. Se admiten 512 entradas, 16 niveles, 240 bytes por ruta y 8 MiB en textos auxiliares con hasta 1 MiB por archivo. El adaptador vuelve a validar antes de materializar la raíz. La compilación Typst parte de `main.typ`. Solo una referencia explícita incorpora un archivo al resultado. La edición de libro se compone desde los bloques visuales. Ver [ensayos y límites](../../07_VERIFICATION/LIBRARY_RESULTS.md).

### Divisiones y composición en 0.10.0

La instantánea v6 amplía el diseño sin cambiar SQL v7. La división inicial se corresponde con las secciones sin `divisionId` y admite un separador opcional `baseTab`. Cada entrada de `layout.divisions` contiene un identificador estable, nombre, color y configuración editorial propia. Un único lote puede crear la división y su primer texto. Al cerrarlo, el dominio exige que cada referencia tenga destino. El orden de hermanos, los padres y el cuerpo libre pertenecen a la misma división. Los identificadores de sección y bloque siguen siendo comunes al cuaderno.

El editor filtra el documento activo, reúne sus operaciones con las de las demás divisiones y guarda el conjunto en un borrador o una revisión. Se conservan las identidades anteriores sin fusionar cuadernos. Las imágenes y los medios se resuelven contra el propietario del cuaderno. La comparación distingue rutas iguales por división. El PDF y la carpeta del proyecto se generan desde la división activa. La recuperación privada abarca el espacio.

En 0.10.1 la lectura opcional `list_notebooks` con `withDivisions` proyecta desde SQLite los rótulos de la división inicial y de las adicionales en su orden documental. Para cada cuaderno se usa el borrador que corresponde a la cabecera o la revisión vigente. El árbol identifica el destino mediante el cuaderno y su división. La hoja inicial se identifica dentro del cuaderno, aunque varios compartan el rótulo «General». La petición del mapa con `withSections` sigue consultando el texto confirmado por separado. El árbol se reconstruye sin guardar otra copia de su contenido.

### Carpetas de biblioteca en 0.11.0

La biblioteca guarda cada carpeta como una identidad, un nombre y una referencia opcional a su padre. Cada cuaderno tiene una ubicación opcional en ese árbol. Las asociaciones académicas continúan en `notebook_locations` y admiten múltiples perspectivas. El proyecto de fuentes pertenece al documento de una división. Ningún nombre de carpeta de biblioteca se interpreta como ruta del equipo.

La consulta `list_notebooks` con `withFolders` incluye carpetas vacías y la referencia de los libros ubicados. `create_notebook` admite una carpeta inicial dentro de la misma transacción que la clasificación académica opcional. `organize_library` comprueba el padre esperado y, al cambiar una carpeta existente, su nombre anterior. Las operaciones conservan los identificadores y el historial de contenido. La consulta de ascendientes impide ciclos. En 0.11.0 solo se retiran carpetas vacías. La apertura comprueba que todas sean alcanzables desde la raíz, también en copias de recuperación.

El espacio `shelves` de SQL v8 parte de una copia del espacio anterior. La migración conserva como carpetas los grupos inequívocos de varios cuadernos. El mapa mantiene sus asociaciones. Una modificación posterior de la biblioteca no altera esas clasificaciones.

### Papelera de la biblioteca en 0.12.0

La primera apertura de `shelves-v2` utiliza la copia verificada de `shelves` si está disponible. SQL v9 conserva los identificadores y separa el retiro de una rama de la edición del contenido. Una fila de `library_trash` identifica cada eliminación por su propia clave, la raíz retirada y la fecha. El campo `trash_id` relaciona los cuadernos y carpetas con esa acción. Una consulta recursiva se detiene ante ramas retiradas con anterioridad. El nombre, la ubicación y los recuentos esperados se comprueban en la transacción que marca la rama y escribe el recibo.

Los catálogos activos, los vínculos visibles del mapa y el análisis de consecuencias omiten los elementos de la papelera. Las copias incluyen tanto los datos como las marcas. La apertura valida la raíz de cada lote y la coherencia de las referencias, además de la comprobación de ciclos. Al restaurar se valida el destino, se comprueban los nombres de carpetas hermanas y se retira únicamente la marca correspondiente a esa eliminación. La recuperación de un cuaderno conserva su historial y el borrador que se protegió antes de retirarlo. El borrado definitivo queda fuera de esta operación.

### Composición del documento

La lectura visual de un recurso Typst exige que la regeneración reproduzca su fuente exacta bajo las convenciones actuales o las de 0.9.0. La proyección no crea una edición. Las instrucciones fuera de cobertura conservan la fuente. Las columnas locales se codifican en el estilo de línea y las páginas preliminares en `front`. Visual y Código fuente comparten el compilador y el control de vigencia del resultado. Ver [pruebas y límites](../../07_VERIFICATION/FOLIO_RESULTS.md).

## 5. Markdown

La primera entrega utilizará un subconjunto documentado de Markdown para importación y exportación.

El [perfil experimental](../../04_DESIGN/README.md) delimita la primera conversión. Para ampliar el formato se deberá definir el comportamiento de estos elementos, incluidos los aún fuera de alcance.

- Encabezados.
- Párrafos.
- Listas.
- Bloques de código.
- Expresiones matemáticas.
- Referencias compatibles.

Los elementos fuera del subconjunto deberán conservarse como contenido original cuando resulte posible o comunicarse como incompatibles.

La exportación Markdown no garantizará la conservación completa de todas las relaciones e historias internas.

## 6. LaTeX

Se diferenciará:

1. Escritura de expresiones matemáticas mediante sintaxis compatible.
2. Representación visual de expresiones.
3. Importación de documentos completos.
4. Edición de documentos completos.
5. Compilación.
6. Exportación.

La primera entrega se concentra en los dos primeros niveles. El [incremento de escritura](../../07_VERIFICATION/WRITER_RESULTS.md) experimenta además con edición de secciones y exportación. No se incluye compilación TeX ni importación arbitraria.

## 7. Typst

Se recomienda Typst para los cuadernos nuevos. El ensayo de 0.8.0 exploró los niveles 2 y 3 y parte del nivel 4 sobre secciones generadas. En 0.9.0 se pueden incorporar archivos sueltos y organizar el proyecto. El nivel 1 para archivos externos y la interoperabilidad general siguen en evaluación.

Su incorporación podrá desarrollarse progresivamente.

### Nivel 1

Conservación y referencia de archivos fuente.

### Nivel 2

Edición de contenido fuente.

### Nivel 3

Previsualización y compilación controlada.

### Nivel 4

Correspondencia entre estructura documental de UMF y contenido Typst.

### Nivel 5

Integración especializada con referencias, medios, plantillas y elementos versionados.

La conversión bidireccional completa requerirá una especificación dedicada.

## 8. Fuentes externas

Los materiales podrán incorporarse mediante dos modalidades.

### Copia administrada

La aplicación conserva una copia de trabajo dentro del espacio personal.

### Referencia externa

La aplicación conserva información que permite localizar un archivo administrado fuera de UMF.

Una referencia externa puede dejar de estar disponible.

La plataforma deberá comunicar si el original utilizado históricamente continúa recuperable.

## 9. Adjuntos

Los materiales binarios podrán almacenarse fuera de la base de datos principal.

Un registro de activo podrá conservar:

- Identidad.
- Tipo de contenido.
- Tamaño.
- Ubicación administrada.
- Procedencia.
- Fecha.
- Estado de disponibilidad.
- Información de integridad.

La modificación de una referencia no deberá provocar una eliminación prematura de un activo utilizado por otra revisión.

## 10. Captura manuscrita futura

La digitalización deberá distinguir:

1. Imagen original.
2. Región examinada.
3. Resultado de reconocimiento.
4. Representación editable.
5. Corrección realizada por el estudiante.
6. Interpretación educativa posterior.

El reconocimiento de una fórmula incorrecta no deberá atribuir automáticamente el error a la persona.

## 11. Audio y video futuros

Se considerará una arquitectura de procesamiento por etapas.

```mermaid
flowchart TD
    Original["Material original"]
    Extract["Extracción"]
    Transcript["Transcripción"]
    Segments["Segmentación temporal"]
    Review["Revisión"]
    Content["Contenido reutilizable"]
    Assessment["Valoración contextual"]

    Original --> Extract
    Extract --> Transcript
    Transcript --> Segments
    Segments --> Review
    Review --> Content
    Review --> Assessment
```

Cada transformación deberá conservar la relación con el material original cuando resulte necesario y esté autorizada su conservación.

## 12. Procesamiento aislado

Los compiladores, conversores y herramientas externas deberán ejecutarse bajo políticas acordes con sus riesgos.

La incorporación de documentos externos no otorgará permisos generales sobre el sistema de archivos.

La primera entrega evitará ejecutar código arbitrario incorporado por materiales académicos.

## 13. Pruebas de fidelidad

Se prepararán documentos de referencia que incluyan:

- Acentos y caracteres científicos.
- Letras griegas.
- Fórmulas.
- Listas anidadas.
- Bloques de código.
- Enlaces.
- Encabezados.
- Contenido incompleto.

Se comprobarán:

- Apertura.
- Edición.
- Guardado.
- Recuperación.
- Comparación.
- Exportación.
- Nueva importación.

Las pérdidas se identificarán por categoría.

<!-- FIN DE ARCHIVO 03_ARCHITECTURE/subsystems/DOCUMENT_AND_MEDIA_ARCHITECTURE.md -->

---

Original [03_ARCHITECTURE/subsystems/KNOWLEDGE_GRAPH_ARCHITECTURE.md](../../03_ARCHITECTURE/subsystems/KNOWLEDGE_GRAPH_ARCHITECTURE.md)

<!-- INICIO DE ARCHIVO 03_ARCHITECTURE/subsystems/KNOWLEDGE_GRAPH_ARCHITECTURE.md -->

# Arquitectura del mapa de conocimientos

## 1. Propósito

El mapa deberá permitir al estudiante explorar cómo se organizan y relacionan sus conocimientos.

También proporcionará parte de la información necesaria para identificar dependencias, oportunidades de aplicación y consecuencias de modificaciones.

## 2. Tres representaciones diferenciadas

### 2.1. Relaciones intelectuales

Son relaciones con significado, procedencia y contexto.

Su conservación forma parte de la información principal.

### 2.2. Grafo de consulta

Es una selección calculada de elementos y relaciones que responde a una pregunta.

Puede limitarse a un curso, proyecto, concepto, período o conjunto de dependencias.

### 2.3. Grafo visual

Es una representación destinada a la interacción.

Incluye posiciones, estilos, agrupaciones, visibilidad y niveles de detalle.

La existencia de una conexión visual deberá poder explicarse cuando represente una relación intelectual.

## 3. Modelo de relaciones

Se utilizará una representación conceptual de la forma:

\[
r=(id,u,\tau,v,c,p,s)
\]

Donde:

- \(id\) identifica la relación.
- \(u\) identifica el origen.
- \(v\) identifica el destino.
- \(\tau\) identifica el tipo.
- \(c\) representa el contexto.
- \(p\) identifica la procedencia.
- \(s\) representa el estado.

## 4. Tipos iniciales

| Tipo | Interpretación | Participa inicialmente en propagación |
|---|---|---|
| `belongsTo` | Pertenencia organizativa. | No. |
| `references` | Referencia directa. | Revisión informativa. |
| `dependsOn` | El origen depende del destino. | Sí. |
| `derivedFrom` | El origen se deriva del destino. | Sí. |
| `appliedIn` | Aplicación en otro contexto. | Según reglas explícitas. |
| `equivalentTo` | Equivalencia contextualizada. | Requiere análisis específico. |
| `analogousTo` | Analogía. | No automáticamente. |
| `contradicts` | Incompatibilidad declarada. | Revisión informativa. |
| `relatedTo` | Relación general. | No automáticamente. |

La propagación deberá utilizar reglas específicas para cada tipo. Recorrer `dependsOn` y `derivedFrom` vigentes en sentido inverso. Mostrar referencias directas vigentes en una lista informativa separada sin expandirlas, dando cumplimiento a REQ-0117. Excluir las históricas de los candidatos. Conservar el camino, la revisión fuente y el significado de las aristas al registrar una decisión. Si se retira una relación, no borrar el contexto histórico autorizado.

## 5. Construcción de perspectivas

Una consulta de grafo incluirá:

- Perspectiva.
- Elementos de partida.
- Tipos de relación.
- Profundidad de expansión.
- Alcance temporal.
- Límite de resultados.
- Permisos aplicables.
- Nivel de agregación.

Ejemplo:

```json
{
  "perspective": "courses",
  "rootElementIds": [],
  "relationTypes": [
    "dependsOn",
    "references"
  ],
  "depth": 1,
  "limit": 100
}
```

## 6. Primer curso

Un espacio con un único curso devolverá un elemento visible.

La ausencia de conexiones resulta válida.

El sistema deberá evitar introducir relaciones artificiales únicamente para completar la representación.

El estudiante podrá abrir el curso y acceder al árbol de sus contenidos.

## 7. Relaciones entre cursos

Dos cursos pueden compartir una propiedad matemática.

La plataforma podrá representar una conexión agregada cuando exista una relación subyacente identificable.

Ejemplo:

- Curso A contiene una explicación sobre Fourier.
- Curso B utiliza esa explicación para estudiar modulación.
- Existe una referencia o dependencia entre contenidos.
- La perspectiva general puede representar una conexión entre ambos cursos.

La conexión agregada conservará una referencia a los fundamentos utilizados para producirla.

Una relación entre cursos no demostrará automáticamente que el estudiante domina los fundamentos compartidos.

## 8. Sugerencia automática de relaciones

Se considerará una secuencia de procesamiento progresiva.

1. Selección de candidatos mediante coincidencias o referencias.
2. Recuperación de los contextos pertinentes.
3. Examen de diferencias terminológicas.
4. Propuesta de relación.
5. Explicación.
6. Revisión del estudiante.
7. Incorporación o rechazo.

Una coincidencia textual podrá generar una candidatura.

Las relaciones aceptadas se distinguirán de las sugeridas.

## 9. Propagación de cambios

La primera implementación utilizará un mecanismo basado en dependencias explícitas.

Consideremos el siguiente caso.

```mermaid
flowchart TD
    P["Propiedad de Fourier"]
    A["Derivación de desplazamiento"]
    B["Análisis de modulación"]
    C["Informe de laboratorio"]
    D["Proyecto de procesamiento"]
    E["Referencia histórica"]

    A --> P
    B --> P
    C --> A
    D --> B
    E -.-> P
```

Las flechas continuas representan dependencias.

La relación discontinua representa una referencia histórica.

Cuando cambia la propiedad P, el sistema podrá examinar qué elementos dependen de ella utilizando las relaciones inversas pertinentes.

## 10. Algoritmo inicial de análisis de impacto

Entrada:

- Elemento modificado.
- Revisión anterior.
- Revisión nueva.
- Política de propagación.
- Profundidad máxima.
- Límite de elementos.
- Contexto de autorización.

Procedimiento:

1. Identificar el tipo de modificación.
2. Localizar relaciones entrantes pertinentes.
3. Excluir relaciones que no admiten propagación automática.
4. Identificar dependencias directas.
5. Continuar hacia dependencias indirectas dentro de los límites.
6. Evitar recorrer repetidamente ciclos.
7. Conservar al menos una trayectoria explicativa por resultado.
8. Identificar resultados truncados.
9. Devolver candidatos en memoria. Registrar decisiones solo mediante `record_impact_review` tras una acción explícita.

Para `dependsOn`, A → B significa que A depende de B. Consultar aristas entrantes aceptadas y vigentes en una vista consistente del espacio autorizado. Validar que la raíz y las revisiones anterior y nueva correspondan al cambio consultado. Rechazar límites negativos. El orden por identificador hace reproducible la selección entre caminos de longitud mínima.

```text
function findImpacts(root, before, after, policy, actor):
    view = authorizedSnapshot(root, before, after, actor)
    queue = [(root, [])]
    seen = {root}
    results = []
    truncated = false
    while queue is not empty:
        node, path = queue.popFront()
        for edge in view.incomingAcceptedDependencies(node).orderedById():
            if edge.isHistorical or not policy.allowsTraversal(edge):
                continue
            candidate = edge.sourceId
            if not view.canReadEdgeAndEndpoints(edge) or candidate in seen:
                continue
            if length(path) >= policy.maxDepth:
                truncated = true
                continue
            if length(results) >= policy.maxResults:
                return (results, true)
            nextPath = path + [edge.id]
            seen.add(candidate)
            results.append((candidate, nextPath, "candidate"))
            queue.pushBack((candidate, nextPath))
    return (results, truncated)
```

La trayectoria enumera aristas desde la raíz hacia los dependientes, en sentido inverso a la flecha almacenada. Un camino por elemento basta inicialmente. Raíz, duplicados, relaciones retiradas y destinos no autorizados quedan excluidos antes de contar. Alcanzar exactamente el cupo no implica truncamiento si no queda otro candidato visible. Limitar también el trabajo de lectura por lotes y permitir cancelación sin persistir resultados parciales. Al registrar una decisión revalidar permisos, revisión origen y trayectoria. Una consulta repetida no crea pendientes ni altera valoraciones.

## 11. Clasificación de impacto

| Estado | Significado |
|---|---|
| `candidate` | Existe una dependencia potencialmente relevante. |
| `reviewRequired` | La modificación requiere una revisión identificada. |
| `confirmed` | Se ha confirmado una consecuencia. |
| `dismissed` | Se examinó y descartó la consecuencia. |
| `resolved` | Se realizó la corrección correspondiente. |
| `unknown` | Falta información para determinar el efecto. |

## 12. Ejemplo de resultado

```json
{
  "sourceRevisionId": "revision-014",
  "affectedElementId": "block-020",
  "status": "candidate",
  "distance": 1,
  "relationIds": [
    "relation-007"
  ],
  "reason": "La explicación utiliza la propiedad que acaba de modificarse."
}
```

## 13. Límites de propagación

El sistema deberá evitar:

- Invalidación indiscriminada.
- Recorridos infinitos.
- Interpretación de todas las conexiones como dependencias.
- Exposición de materiales fuera del contexto autorizado.
- Clasificación automática de deterioro del estudiante.
- Atribución de certeza a una inferencia semántica automática.

Una versión posterior podrá utilizar análisis de contenido para mejorar la identificación de consecuencias.

## 14. Persistencia inicial

Las relaciones podrán almacenarse mediante una estructura relacional con índices sobre:

- Identidad de origen.
- Identidad de destino.
- Tipo.
- Estado.
- Espacio personal.

La primera implementación podrá utilizar consultas recursivas compatibles o recorridos controlados desde Rust.

La adopción de un motor especializado deberá justificarse mediante mediciones.

### Contraste de la implementación 0.6.0

[LAB-08](../../07_VERIFICATION/LAB08_09_RESULTS.md) usa las secciones vinculadas de LAB-07. Una arista `references` puede fijarse a la revisión de origen del destino. La vista de impacto exige una ubicación vigente y que el elemento no se haya excluido. Esta política personal de visibilidad se aplica a la raíz, al recorrido y al historial, sin alterar el mapa editable. Falta probar permisos entre personas.

El núcleo recorre lotes de 64 aristas. Admite profundidad de 0 a 12 y de 0 a 250 candidatos. La lista informativa admite hasta 250 referencias e indica su propio truncamiento. Al guardar se comprueban de nuevo las revisiones y la vigencia de la ruta mínima. Los estados implementados son candidato efímero, por revisar, descartado y revisado. La explicación guardada permite reconstruir una decisión tras retirar la arista. Las decisiones no validan el contenido dependiente.

### Contraste de la implementación 0.7.0

[LAB-12](../../07_VERIFICATION/LAB10_12_RESULTS.md) separa las relaciones paginadas del resumen del grafo. Para abrir el mapa se obtiene una proyección de títulos, jerarquías y texto de búsqueda de las revisiones vigentes. La lista de relaciones se limita a 50 por página y admite filtros por tipo y elemento. La consulta de consecuencias conserva límites propios. Se midieron hasta 100 000 relaciones en el espacio. Siguen pendientes la concentración de enlaces en un único elemento y la facilidad de orientación con estudiantes.

## 15. Validaciones

- Crear un curso sin relaciones.
- Crear otro curso y mantenerlos independientes.
- Incorporar una dependencia explícita.
- Consultar sus fundamentos.
- Modificar un elemento.
- Identificar una consecuencia directa y otra indirecta.
- Introducir una relación circular.
- Comprobar la terminación del recorrido.
- Retirar una relación.
- Reconstruir el resultado.
- Examinar el caso de una referencia histórica fijada.

<!-- FIN DE ARCHIVO 03_ARCHITECTURE/subsystems/KNOWLEDGE_GRAPH_ARCHITECTURE.md -->

---

Original [03_ARCHITECTURE/subsystems/LEARNING_AND_ASSESSMENT_ARCHITECTURE.md](../../03_ARCHITECTURE/subsystems/LEARNING_AND_ASSESSMENT_ARCHITECTURE.md)

<!-- INICIO DE ARCHIVO 03_ARCHITECTURE/subsystems/LEARNING_AND_ASSESSMENT_ARCHITECTURE.md -->

# Arquitectura de aprendizaje, diagnóstico y evaluación

## 1. Responsabilidad

Este subsistema permitirá registrar actividades, conservar sus condiciones, examinar respuestas y formular interpretaciones revisables sobre capacidades concretas.

La primera entrega incluirá diagnóstico conceptual y validación de comprensión dentro de un conjunto acotado de tareas.

## 2. Componentes

| Componente | Responsabilidad |
|---|---|
| Activity Manager | Crear y administrar actividades. |
| Task Catalog | Proporcionar tareas y variantes. |
| Attempt Recorder | Conservar respuestas e intentos. |
| Assistance Tracker | Registrar intervenciones conocidas. |
| Evidence Registry | Relacionar observaciones y afirmaciones. |
| Assessment Engine | Aplicar criterios de valoración. |
| Diagnostic Engine | Formular y contrastar hipótesis de dificultad. |
| Learning Profile | Construir representaciones consultables de capacidades. |
| Review Manager | Gestionar desacuerdos y revaluaciones. |

Inicialmente podrán agruparse dentro del módulo `learning`.

## 3. Modelo general

```mermaid
flowchart TD
    Content["Contenido seleccionado"]
    Task["Actividad"]
    Attempt["Actuación del estudiante"]
    Help["Intervenciones conocidas"]
    Observation["Observaciones"]
    Assessment["Valoración"]
    Diagnosis["Hipótesis de dificultad"]
    Check["Actividad de contraste"]
    Next["Siguiente decisión"]

    Content --> Task
    Task --> Attempt
    Help --> Attempt
    Attempt --> Observation
    Observation --> Assessment
    Assessment --> Diagnosis
    Diagnosis --> Check
    Check --> Observation
    Assessment --> Next
```

La plataforma deberá permitir conservar una actuación aunque todavía carezca de una valoración.

## 4. Actividades iniciales

La primera entrega se concentrará en:

- Explicación breve.
- Identificación de errores.
- Justificación de una propiedad.
- Aplicación sobre una variante.
- Reconocimiento de condiciones de validez.

El diseño deberá permitir incorporar modalidades adicionales posteriormente.

## 5. Modelo de interpretación

Una actividad identificará:

- Contenido de referencia.
- Capacidad examinada.
- Enunciado.
- Condiciones.
- Ayuda disponible.
- Criterios.
- Fecha.
- Versión del instrumento.

Un intento identificará:

- Persona o espacio correspondiente.
- Actividad.
- Respuesta.
- Estado de finalización.
- Intervenciones.
- Condiciones conocidas.
- Momento.

Una valoración identificará:

- Intento.
- Evaluador.
- Criterios.
- Resultado.
- Fundamentos.
- Incertidumbres.
- Fecha de valoración.

## 6. Separación entre evaluación y diagnóstico

La evaluación examina una actuación respecto de determinados criterios.

El diagnóstico intenta explicar las posibles dificultades que contribuyeron al resultado.

Una respuesta incorrecta podrá recibir una valoración desfavorable respecto de un criterio sin que exista información suficiente para determinar su causa.

## 7. Diagnóstico conceptual inicial

Se propone un mecanismo compuesto por cinco etapas.

### Etapa 1. Identificar la discrepancia

Determinar qué parte de la actuación difiere de los criterios o resultados esperados.

### Etapa 2. Formular hipótesis

Identificar explicaciones plausibles.

Ejemplos:

- Condición de validez omitida.
- Confusión entre convenciones.
- Sustitución algebraica incorrecta.
- Interpretación incompleta.
- Error de representación.
- Información insuficiente.

### Etapa 3. Identificar información discriminante

Determinar qué pregunta o actividad podría proporcionar información para distinguir las hipótesis relevantes.

### Etapa 4. Examinar la respuesta adicional

Conservar cuáles de las hipótesis reciben apoyo, cuáles resultan debilitadas y cuáles continúan abiertas.

### Etapa 5. Proponer recuperación

Facilitar una intervención relacionada con la dificultad y permitir regresar al problema original.

## 8. Ejemplo completo

Se solicita determinar la transformada de una señal desplazada temporalmente.

El estudiante proporciona:

\[
X(f)e^{j2\pi ft_0}
\]

La convención de referencia utiliza signo negativo en la transformación directa.

### Observación inicial

El signo del factor de fase difiere de la solución esperada para el desplazamiento indicado.

### Hipótesis

- H1. Utilización de una convención distinta.
- H2. Confusión entre desplazamiento y adelanto.
- H3. Error durante el cambio de variable.
- H4. Error de escritura.

### Actividad discriminante

Solicitar la definición utilizada y el cambio de variable que realizaría para transformar \(x(t-t_0)\).

### Interpretaciones posibles

Si la definición utiliza la convención contraria, deberá examinarse la coherencia completa.

Si el estudiante identifica \(u=t-t_0\) y posteriormente escribe \(t=u-t_0\), existe una dificultad observable en la sustitución.

Si realiza correctamente la derivación y corrige el signo, podrá considerarse la posibilidad de un error circunstancial.

La plataforma conservará el alcance de la inferencia.

## 9. Estados de diagnóstico

| Estado | Interpretación |
|---|---|
| `observed` | Discrepancia identificada. |
| `hypothesized` | Explicaciones plausibles formuladas. |
| `awaitingEvidence` | Se requiere una comprobación adicional. |
| `supported` | La información favorece una hipótesis delimitada. |
| `contradicted` | La nueva información cuestiona la hipótesis. |
| `inconclusive` | La información sigue siendo insuficiente. |
| `reviewed` | El estudiante o revisor examinó el resultado. |

Las hipótesis podrán coexistir. `reviewed` describe el acto de revisión y se conserva como evento independiente del estado de respaldo de cada hipótesis. Si el contraste refuta una explicación, conservar ambas versiones y la referencia a la actuación que motivó el cambio. Consultar el [intercambio de diagnóstico](../../03_ARCHITECTURE/application/COMMUNICATION_AND_CONTRACTS.md).

## 10. Validación de comprensión

La primera implementación podrá combinar tres mecanismos.

### Criterios explícitos

Determinadas capacidades tendrán condiciones identificables de revisión.

Ejemplo:

- Identificación de la convención.
- Cambio de variable.
- Separación del factor.
- Interpretación de su magnitud.

### Comprobaciones deterministas

Se utilizarán cuando la actividad permita verificar propiedades específicas mediante procedimientos conocidos.

La igualdad de dos resultados particulares no establecerá una equivalencia general sin una justificación suficiente.

### Evaluación asistida por IA

Permitirá examinar explicaciones libres, formular observaciones y sugerir preguntas.

La valoración deberá mantenerse identificada como automática y revisable.

## 11. Resultado multidimensional

Ejemplo ilustrativo:

| Dimensión | Estado | Fundamento |
|---|---|---|
| Interpretación | Favorable | Explica el significado del desplazamiento. |
| Derivación | Parcial | Identifica la sustitución y necesita una ayuda posterior. |
| Condiciones | Pendiente | No se examinó otra convención. |
| Transferencia | Sin información | No se presentó una variante nueva. |

Se evitará producir una puntuación global obligatoria.

## 12. Actividades con asistencia

El sistema conservará la secuencia conocida.

```text
AttemptStarted
ResponseRecorded
HintRequested
HintProvided
ResponseUpdated
AttemptSubmitted
AssessmentRecorded
```

Una respuesta previa a una pista conservará su posición temporal.

La plataforma evitará afirmar que la respuesta final se obtuvo de manera completamente independiente cuando exista asistencia relevante registrada.

## 13. Impugnación

Una valoración podrá cuestionarse mediante:

- Explicación alternativa.
- Contraejemplo.
- Corrección del enunciado.
- Revisión de la fuente.
- Corrección de una transcripción.
- Cambio de criterio.

Una revisión posterior conservará la actuación original y los antecedentes pertinentes.

## 14. Perfil de aprendizaje

El perfil constituirá una proyección de las evidencias y valoraciones disponibles.

Podrá reconstruirse mediante criterios revisados.

Deberá distinguir:

- Actividades observadas.
- Evidencia relevante.
- Asistencia.
- Interpretaciones.
- Información insuficiente.
- Resultados contradictorios.
- Disponibilidad temporal.

La primera entrega podrá proporcionar una ficha limitada a un contenido seleccionado.

## 15. Independencia de evaluadores

Se definirá un contrato conceptual `AssessmentPort`.

Sus implementaciones podrán incluir:

- Evaluación mediante reglas.
- Evaluación mediante modelos de IA.
- Revisión humana futura.
- Autoevaluación declarada.

Los resultados deberán identificar su procedencia y sus limitaciones.

## 16. Criterios de aceptación

1. Aceptar una corrección sin generar automáticamente una capacidad.
2. Registrar un intento.
3. Identificar una discrepancia.
4. Presentar al menos dos hipótesis cuando el caso lo permita.
5. Formular una actividad discriminante.
6. Conservar una intervención.
7. Actualizar la interpretación sin alterar el intento previo.
8. Admitir información insuficiente.
9. Presentar una valoración identificable.
10. Regresar al problema original.

### Contraste de la implementación 0.6.0

[LAB-09](../../07_VERIFICATION/LAB08_09_RESULTS.md) cubre la actuación, la asistencia conocida, la valoración y la impugnación del estudiante. La actividad se identifica por su plantilla, versión y consigna fijada en el intento. La secuencia transaccional registra el paso de respuesta previo a la ayuda. Una entrega local combina solicitud y entrega de pista o solución en un paso. El uso y la ayuda externa se declaran al finalizar. Si la escritura falla no se muestra una entrega ni se confirma el paso previo de esa misma operación.

Para un envío numérico se puede evaluar el valor o, cuando procede, solo el signo. También puede contrastarse la primera respuesta registrada antes de una ayuda. Sin observación admisible se expresa insuficiencia. Cada valoración conserva la identidad de su evidencia, o nulo cuando falta, la regla, su versión y sus límites. Las respuestas libres admiten autoevaluación identificada. Las intervenciones de edición quedan fuera del perfil. El diagnóstico se incorporó en la iteración siguiente.

### Contraste de la implementación 0.7.0

[LAB-10](../../07_VERIFICATION/LAB10_12_RESULTS.md) ancla cada observación en una valoración del intento. Conserva la evidencia previa a una pista, la revisión y la consigna. La regla `contrast-v1` ofrece posibles explicaciones, presenta dos preguntas y conserva cada contraste con la ayuda declarada y la reflexión. Ante una convención alternativa coherente se retira la interpretación inicial de error de signo. El retorno al problema permite examinar la respuesta inicial. Una nueva interpretación conserva el historial.

El alcance se limita a consignas numéricas conocidas. Las respuestas libres, la incertidumbre y las combinaciones ambiguas admiten resultado sin conclusión. No hay confianza estadística calibrada ni validación pedagógica con estudiantes. Una recomendación, una mejora editorial o una respuesta posterior con ayuda carecen por sí solas de valor probatorio de dominio independiente.

## 17. Evolución posterior

Se estudiarán progresivamente:

- Evaluaciones diferidas.
- Transferencia entre dominios.
- Calibración.
- Dificultades recurrentes.
- Evaluación oral.
- Enseñanza.
- Rúbricas especializadas.
- Cambios de instrumentos.
- Comparabilidad longitudinal.

Los resultados educativos deberán examinarse mediante investigaciones independientes de la comprobación funcional del software.

<!-- FIN DE ARCHIVO 03_ARCHITECTURE/subsystems/LEARNING_AND_ASSESSMENT_ARCHITECTURE.md -->

---

Original [03_ARCHITECTURE/subsystems/VERSIONING_ARCHITECTURE.md](../../03_ARCHITECTURE/subsystems/VERSIONING_ARCHITECTURE.md)

<!-- INICIO DE ARCHIVO 03_ARCHITECTURE/subsystems/VERSIONING_ARCHITECTURE.md -->

# Arquitectura del motor de versionado

## 1. Propósito

El motor de versionado constituye una de las responsabilidades centrales de U-MindFlow.

Deberá permitir conservar la evolución de los materiales, examinar cambios, integrar aportaciones y recuperar estados anteriores.

El proyecto deberá preservar también la posibilidad de representar acontecimientos conceptuales, organizativos y formativos mediante mecanismos históricos compatibles.

## 2. Problema de referencia

Un estudiante dispone de una explicación inicial.

Solicita una corrección y recibe una segunda explicación que modifica varias partes.

Mientras se procesa la solicitud realiza cambios adicionales.

Posteriormente desea conservar algunas contribuciones de ambas versiones y rechazar otras.

El sistema deberá permitir realizar esa operación sin perder el estado anterior y sin exigir al estudiante reconstruir manualmente toda la historia.

## 3. Conceptos principales

| Concepto | Responsabilidad |
|---|---|
| WorkingCopy | Estado editable actual en memoria. |
| Draft | Estado de trabajo recuperable todavía no consolidado. |
| Revision | Estado histórico confirmado. |
| Head | Referencia a la revisión vigente de una línea de trabajo. |
| Snapshot | Representación completa o reconstruible de un estado. |
| ChangeSet | Conjunto estructurado de modificaciones. |
| Proposal | Aportación pendiente de revisión. |
| MergePlan | Resultado previsto de determinadas decisiones. |
| Conflict | Incompatibilidad que requiere resolución. |
| Milestone | Revisión destacada por su significado. |
| Branch | Línea alternativa de evolución futura. |

## 4. Estrategia de almacenamiento

Se consideran tres alternativas principales.

### Estados completos

Cada revisión conserva una representación completa.

Ventajas:

- Recuperación directa.
- Menor complejidad inicial.
- Comparación independiente.
- Mayor facilidad de verificación.

Costes:

- Repetición de contenido.
- Crecimiento del almacenamiento.

### Diferencias acumuladas

Cada revisión conserva modificaciones respecto de un antecedente.

Ventajas:

- Posible reducción de información repetida.
- Representación explícita de operaciones.

Costes:

- Reconstrucción más compleja.
- Dependencia de antecedentes.
- Mayor sensibilidad a errores de migración.

### Representación híbrida

Se combinan estados recuperables, bloques reutilizables y diferencias.

Ventajas:

- Reducción potencial de duplicación.
- Recuperación acotada.
- Posibilidad de conservar identidad por bloque.

Costes:

- Mayor complejidad estructural.

### Decisión inicial

Comenzar con revisiones completas del documento estructurado o manifiestos completos de bloques identificables.

B00 ensayará copias completas. Medir latencia, espacio y recuperación antes de considerar manifiestos o diferencias.

Se conservará una interfaz que permita modificar la estrategia física sin alterar la semántica del historial.

## 5. Revisión

Una revisión deberá incluir conceptualmente:

```json
{
  "revisionId": "revision-012",
  "notebookId": "notebook-001",
  "parentRevisionIds": [
    "revision-011"
  ],
  "createdAt": "2026-12-22T15:30:00Z",
  "origin": "manual",
  "schemaVersion": 1,
  "message": "Desarrollar el desplazamiento temporal",
  "snapshotId": "snapshot-012"
}
```

La primera implementación podrá utilizar una línea principal de revisiones.

La representación deberá permitir estudiar posteriormente varios antecedentes cuando exista una integración real entre ramas.

## 6. Inmutabilidad lógica

Una revisión confirmada no deberá modificarse silenciosamente mediante una edición ordinaria.

Las modificaciones posteriores producirán nuevas revisiones.

Una política de eliminación autorizada, corrección de información sensible o migración podrá requerir operaciones extraordinarias.

Esas operaciones deberán conservar las garantías y limitaciones apropiadas.

## 7. Creación de una revisión

```mermaid
sequenceDiagram
    participant UI as Interfaz
    participant APP as Aplicación
    participant VER as Versionado
    participant DB as Persistencia

    UI->>APP: Confirmar cambios
    APP->>DB: Iniciar unidad de trabajo
    APP->>DB: Consultar revisión vigente
    DB-->>APP: Estado actual
    APP->>VER: Validar base y modificaciones
    VER-->>APP: Nueva revisión candidata
    APP->>DB: Guardar revisión y referencias
    APP->>DB: Actualizar estado vigente
    APP->>DB: Confirmar transacción
    DB-->>APP: Confirmación durable
    APP-->>UI: Revisión confirmada
```

Si la revisión esperada difiere de la vigente, la operación se detendrá antes de sustituir el estado actual.

## 8. Diferencias

El motor distinguirá entre modificaciones estructurales y textuales.

Operaciones iniciales:

- `InsertBlock`.
- `RemoveBlock`.
- `ReplaceBlock`.
- `MoveBlock`.
- `RenameSection`.
- `MoveSection`.

La identificación por bloques permitirá reconocer movimientos sin tratarlos necesariamente como una eliminación y una incorporación completamente independientes.

La comparación textual se utilizará para presentar diferencias dentro de bloques compatibles.

## 9. Integración selectiva

Cada modificación propuesta podrá poseer:

- Identidad.
- Operación.
- Objetivo.
- Estado esperado.
- Contenido propuesto.
- Justificación.
- Dependencias.
- Procedencia.
- Estado de selección.

Fragmento de una propuesta independiente en la que existe el cambio previo `change-001`:

```json
{
  "changeId": "change-003",
  "operation": "replaceBlock",
  "targetBlockId": "block-007",
  "newContent": {"type":"paragraph","text":"Se utiliza la convención de signo negativo."},
  "requiredChangeIds": [
    "change-001"
  ],
  "reason": "El desarrollo utiliza la notación introducida anteriormente."
}
```

Cuando un cambio dependa de otro que ha sido rechazado, el sistema deberá identificar la incompatibilidad y permitir resolverla.

## 10. Integración de tres estados

Para la primera entrega, una base distinta exige regenerar o reconciliar explícitamente y presentar otra vista previa contra la nueva cabecera. No basta sustituir el identificador esperado. Conservar el borrador local y resolverlo antes de aplicar o restaurar. Revalidar base, dependencias y resultado editado al confirmar. La estrategia general siguiente orienta la revisión, sin autorizar fusiones automáticas.

Cuando existe un antecedente común se distinguirán:

- Base \(B\).
- Estado vigente \(C\).
- Propuesta \(P\).

Para cada unidad comparable:

| Condición | Tratamiento inicial |
|---|---|
| C coincide con B y P introduce un cambio | La modificación puede ofrecerse para incorporación. |
| P coincide con B y C introduce un cambio | Se conserva el cambio vigente. |
| C y P contienen la misma modificación | Se evita duplicar el resultado. |
| C y P modifican incompatiblemente la misma unidad | Se presenta un conflicto. |
| C elimina una unidad que P modifica | Se requiere resolución. |
| C cambia la posición y P cambia el contenido | Se examina si ambas operaciones pueden conservarse. |

Los cambios compatibles localmente podrán introducir contradicciones conceptuales globales.

La primera entrega no garantizará la detección automática de todas esas incompatibilidades.

## 11. Integración sin antecedente común

Dos explicaciones obtenidas independientemente pueden carecer de una revisión base compartida.

En ese caso se realizará una composición explícita.

El sistema deberá:

- Mantener identificadas las dos fuentes.
- Reconocer correspondencias candidatas.
- Permitir seleccionar fragmentos.
- Conservar las contribuciones aceptadas.
- Identificar diferencias de contexto.
- Evitar inventar una historia común inexistente.

## 12. Estados de una propuesta

```mermaid
stateDiagram-v2
    [*] --> Pending
    Pending --> UnderReview
    UnderReview --> Applied
    UnderReview --> PartiallyApplied
    UnderReview --> Rejected
    UnderReview --> Conflict
    Conflict --> UnderReview
    Pending --> Cancelled
    UnderReview --> Cancelled
    Applied --> [*]
    PartiallyApplied --> [*]
    Rejected --> [*]
    Cancelled --> [*]
```

Una propuesta resuelta deberá conservar la información necesaria para interpretar su resultado dentro de la política de conservación.

## 13. Restauración

La recuperación de una revisión anterior se modelará inicialmente como una nueva revisión cuyo contenido procede del estado seleccionado.

Ejemplo:

```text
R1 → R2 → R3 → R4
```

Si el estudiante decide recuperar R2, se genera R5 utilizando su contenido.

```text
R1 → R2 → R3 → R4 → R5
```

R5 conservará una referencia a la procedencia de restauración.

R3 y R4 permanecerán disponibles mientras no exista una decisión independiente de eliminación.

## 14. Historial organizativo

Los cambios estructurales relevantes podrán conservarse mediante operaciones identificables.

- Creación de perspectiva.
- Incorporación de ubicación.
- Traslado.
- Cambio de criterio.
- Retiro de ubicación.
- Modificación de jerarquía.
- Combinación de estructuras.

La primera entrega deberá conservar al menos el orden y la composición histórica necesarios para recuperar una revisión documental completa.

Las perspectivas externas al documento podrán incorporar un historial especializado posteriormente.

## 15. Evolución conceptual y de capacidades

El motor facilitará referencias desde:

- Posiciones conceptuales.
- Preguntas.
- Errores.
- Justificaciones.
- Actividades.
- Evidencias.
- Valoraciones.

La creación de una revisión documental no actualizará automáticamente estas interpretaciones.

## 16. Concurrencia

Cada operación de confirmación deberá identificar su revisión esperada.

La actualización del estado vigente estará condicionada a que dicha revisión continúe siendo válida.

Una implementación SQL podrá utilizar una actualización condicional dentro de una transacción.

```sql
UPDATE notebooks
SET head_revision_id = :new_revision_id
WHERE notebook_id = :notebook_id
  AND workspace_id = :workspace_id
  AND head_revision_id IS :expected_revision_id;
```

La aplicación comprobará el número de registros afectados.

Si no se modifica el registro esperado, deberá tratarse la operación como conflicto y revertir los cambios correspondientes.

Exigir una fila actualizada. Para el primer estado la revisión esperada es explícitamente nula. Aplicar el [protocolo transaccional completo](../../03_ARCHITECTURE/infrastructure/PERSISTENCE_ARCHITECTURE.md), incluida la consulta previa del recibo.

## 17. Versionado y operaciones repetidas

Se registrará la identidad de las operaciones de confirmación cuando una repetición pueda generar resultados duplicados.

Si la aplicación se interrumpe después de confirmar y antes de comunicar el resultado, un reintento identificado podrá recuperar la confirmación original.

## 18. Preguntas de evolución

- ¿Cuándo conviene introducir reutilización física de bloques?
- ¿Cuándo justifican las ramas una estructura histórica no lineal?
- ¿Qué operaciones deben poder aplicarse entre documentos?
- ¿Qué acontecimientos deberían consolidarse visualmente?
- ¿Qué referencias necesitan identidad independiente de la selección textual?
- ¿Cómo tratar modificaciones realizadas mediante editores externos?

## 19. Criterios de aceptación

1. Guardar tres revisiones.
2. Recuperar cada una independientemente.
3. Comparar incorporaciones y eliminaciones.
4. Aplicar dos de tres modificaciones.
5. Conservar una eliminación rechazada.
6. Resolver una propuesta sobre una base anterior.
7. Detectar una modificación incompatible.
8. Restaurar una revisión.
9. Recuperar el estado anterior a la restauración.
10. Interrumpir una escritura y recuperar el último estado confirmado.
11. Repetir una operación confirmada sin duplicar su efecto local.
12. Comprobar que la aceptación documental no modifica automáticamente la valoración educativa.

<!-- FIN DE ARCHIVO 03_ARCHITECTURE/subsystems/VERSIONING_ARCHITECTURE.md -->
