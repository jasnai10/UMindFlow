<!-- INICIO DE ARCHIVO 00_GOVERNANCE/README.md -->

# Gobierno del proyecto

U-MindFlow es un proyecto orientado a la construcción de un entorno personal de aprendizaje que permita a las personas estructurar, cuestionar, relacionar, demostrar y revisar su conocimiento a lo largo del tiempo.

El desarrollo de una plataforma de estas características exige tomar decisiones sobre cuestiones educativas, conceptuales, tecnológicas, económicas y organizativas.

Algunas de esas decisiones podrán modificarse con relativa facilidad. Otras afectarán directamente a la naturaleza del producto, a la información que confían los estudiantes a la plataforma o a la manera en que interpretamos su aprendizaje.

Este directorio reúne los documentos que permiten distinguir esas situaciones, orientar las decisiones y preservar la continuidad del proyecto.

## 1. Finalidad de este directorio

El sistema de gobierno de U-MindFlow tiene cinco responsabilidades principales.

1. Preservar la identidad y la finalidad del proyecto.
2. Delimitar los problemas que el proyecto pretende abordar.
3. Establecer criterios para tomar y revisar decisiones.
4. Mantener una representación fiel del estado del desarrollo.
5. Facilitar la continuidad del trabajo entre personas y agentes de inteligencia artificial.

Estas responsabilidades adquieren especial importancia cuando el proyecto comienza a crecer.

Una persona que se incorpore dentro de varios años debería poder reconstruir qué problema intentábamos resolver, por qué consideramos determinadas alternativas, qué decisiones siguen vigentes y cuáles son las incertidumbres que todavía condicionan el desarrollo.

También debería poder cuestionar nuestras decisiones sin necesidad de reconstruir todas las conversaciones que precedieron a ellas.

## 2. Documentos que componen el sistema de gobierno

| Documento | Función |
|---|---|
| [CHARTER.md](CHARTER.md) | Define el mandato, los compromisos fundamentales y los criterios de identidad del proyecto. |
| [SCOPE.md](SCOPE.md) | Delimita la población, los dominios, las capacidades y las exclusiones del producto. |
| [GOVERNANCE.md](GOVERNANCE.md) | Regula la autoridad, la toma de decisiones, las modificaciones y la resolución de conflictos. |
| [CONVENTIONS.md](CONVENTIONS.md) | Establece las convenciones de escritura, nomenclatura, organización y trazabilidad. |
| [DECISION_LOG.md](DECISION_LOG.md) | Conserva las decisiones relevantes, sus fundamentos y sus condiciones de revisión. |
| [PROJECT_STATE.md](PROJECT_STATE.md) | Describe la situación efectiva del proyecto y las actividades pendientes. |
| [AGENT_GUIDE.md](AGENT_GUIDE.md) | Orienta el trabajo de los agentes de inteligencia artificial que participen en el proyecto. |

## 3. Relación con el documento fundamental

La memoria fundacional del proyecto se encuentra en la raíz del repositorio.

[000_UMindFlow_v0.4.md](../000_UMindFlow_v0.4.md)

Este documento conserva el proceso de razonamiento que dio lugar a U-MindFlow.

Incluye la perspectiva del estudiante universitario, las necesidades que motivaron el proyecto, las preguntas que surgieron durante su concepción, los argumentos favorables y contrarios a distintas posibilidades y una visión extensa de la plataforma que podría llegar a construirse.

Su valor reside también en las alternativas que examina y en las dudas que conserva.

Los documentos de gobierno desarrollan una función diferente. Permiten determinar qué compromisos deben orientar el trabajo actual y mediante qué procedimientos pueden revisarse.

Cuando una decisión resulte difícil de interpretar, se recomienda regresar a las secciones correspondientes de la memoria fundacional.

Una formulación breve puede conservar una conclusión y perder las circunstancias que justificaban su adopción.

## 4. Rutas de lectura

### 4.1. Primera incorporación al proyecto

Se recomienda comenzar por la memoria fundacional, especialmente por las secciones dedicadas a las motivaciones del estudiante, el entendimiento, la estructuración del conocimiento, las versiones y las objeciones al producto.

Posteriormente, seguir este recorrido.

1. [CHARTER.md](CHARTER.md).
2. [SCOPE.md](SCOPE.md).
3. [PROJECT_STATE.md](PROJECT_STATE.md).
4. [GOVERNANCE.md](GOVERNANCE.md).
5. [CONVENTIONS.md](CONVENTIONS.md).
6. [DECISION_LOG.md](DECISION_LOG.md).

Los documentos especializados deberán consultarse según el ámbito de trabajo.

### 4.2. Reanudación de una actividad

Cuando una persona retome una actividad después de una interrupción, debería poder recuperar su contexto mediante los siguientes elementos.

1. Estado actualizado del proyecto.
2. Últimas decisiones relacionadas con su actividad.
3. Documento especializado que gobierna el trabajo.
4. Implementación efectiva, cuando exista.
5. Resultados de las verificaciones o investigaciones anteriores.
6. Incertidumbres y problemas pendientes.

La memoria fundacional deberá consultarse nuevamente cuando se haya perdido el sentido de una decisión o aparezca una incompatibilidad con la finalidad del proyecto.

### 4.3. Incorporación de un agente de inteligencia artificial

Todo agente que vaya a intervenir de manera sustancial en el proyecto debería comenzar por [AGENT_GUIDE.md](AGENT_GUIDE.md).

El protocolo allí descrito establece qué contexto necesita recuperar antes de realizar cambios y qué responsabilidades conserva durante y después de su intervención.

La existencia de ese archivo no garantiza que una herramienta lo descubra automáticamente. Los mecanismos de inicialización de cada agente deberán dirigirlo explícitamente hacia él cuando corresponda.

### 4.4. Propuesta de una nueva funcionalidad

Una propuesta de funcionalidad debería examinarse siguiendo esta secuencia.

1. Identificar la necesidad del estudiante.
2. Comprobar su compatibilidad con el mandato.
3. Determinar si pertenece al alcance actual o futuro.
4. Examinar las decisiones previas que puedan afectarla.
5. Describir sus consecuencias educativas y técnicas.
6. Determinar qué incertidumbres introduce.
7. Establecer cómo podría comprobarse su contribución.
8. Incorporarla al proceso de planificación correspondiente.

Las ideas exploratorias podrán conservarse en `10_WORKSPACE/` mientras se determina si justifican un desarrollo especializado.

## 5. Distribución de responsabilidades en el repositorio

| Directorio | Responsabilidad |
|---|---|
| `00_GOVERNANCE/` | Identidad, alcance, autoridad, convenciones, decisiones y estado. |
| `01_FOUNDATIONS/` | Fundamentos conceptuales, principios, terminología y modelos de aprendizaje. |
| `02_REQUIREMENTS/` | Necesidades, requisitos, recorridos de usuario y atributos de calidad. |
| `03_ARCHITECTURE/` | Organización del sistema, responsabilidades, información, persistencia y evolución. |
| `04_DESIGN/` | Diseño detallado, interacción, interfaces, contratos y tratamiento de errores. |
| `05_ROADMAP/` | Programas, fases, prioridades, dependencias y entregas. |
| `06_SYSTEMS/` | Registro documental de sistemas, versiones, contratos y referencias al código. |
| `implementation/` | Repositorio separado previsto para código, pruebas y herramientas del producto. |
| `07_VERIFICATION/` | Verificaciones, pruebas integradas, mediciones y resultados técnicos. |
| `08_RESEARCH/` | Hipótesis, estudios, experimentos y evidencia sobre el aprendizaje y el producto. |
| `09_OPERATIONS/` | Distribución, mantenimiento, recuperación, migraciones e incidentes. |
| `10_WORKSPACE/` | Material provisional, exploraciones, conversaciones e ideas en desarrollo. |

El archivo `11_ARCHIVE/` conserva antecedentes históricos y se excluye de la especificación vigente.

La ubicación de un documento indica cuál es su responsabilidad principal.

Un mismo problema puede requerir contribuciones de varios directorios. En esos casos se utilizarán referencias cruzadas y se conservará una fuente principal para cada definición o decisión.

## 6. Cuestiones que este directorio debe permitir resolver

| Pregunta | Documento de referencia |
|---|---|
| ¿Por qué existe U-MindFlow? | `CHARTER.md` y memoria fundacional. |
| ¿Qué propiedades deberíamos preservar si cambia toda la tecnología? | `CHARTER.md`. |
| ¿Deberíamos incorporar una nueva disciplina? | `SCOPE.md`. |
| ¿Quién puede aprobar una modificación de alcance? | `GOVERNANCE.md`. |
| ¿Cómo deben nombrarse los archivos y escribirse los comentarios? | `CONVENTIONS.md`. |
| ¿Por qué se eligió una determinada solución? | `DECISION_LOG.md` y registro especializado correspondiente. |
| ¿Qué existe actualmente? | `PROJECT_STATE.md` y evidencia disponible. |
| ¿Qué debe hacer un agente antes de modificar el proyecto? | `AGENT_GUIDE.md`. |
| ¿Qué hipótesis educativas siguen sin comprobarse? | `08_RESEARCH/`. |
| ¿Qué debería construirse a continuación? | `05_ROADMAP/` y `PROJECT_STATE.md`. |

## 7. Criterio de mantenimiento

El sistema de gobierno debe reducir la incertidumbre sobre el proyecto sin generar una carga administrativa desproporcionada.

Antes de incorporar un documento adicional, deberá identificarse qué decisión, ambigüedad o dificultad de continuidad resolvería.

Cuando dos documentos mantengan información equivalente, se determinará cuál debe conservar la definición principal y cuál debe limitarse a referenciarla.

Cuando una regla deje de aportar valor o produzca una dificultad superior a la que pretendía evitar, podrá revisarse mediante el procedimiento establecido en [GOVERNANCE.md](GOVERNANCE.md).

El propio sistema de gobierno está sujeto a revisión.

<!-- FIN DE ARCHIVO 00_GOVERNANCE/README.md -->