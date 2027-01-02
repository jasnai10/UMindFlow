<!-- INICIO DE ARCHIVO 00_GOVERNANCE/DECISION_LOG.md -->

# Registro general de decisiones

| Campo | Valor |
|---|---|
| Identificador | `UMF-DECISION-LOG` |
| Versión documental | 0.3 |
| Estado | Registro actualizado el 2026-12-29 |
| Procedimiento aplicable | `GOVERNANCE.md` |

## 1. Propósito

Este registro conserva las decisiones que modifican de manera relevante la dirección, identidad, alcance u organización de U-MindFlow.

Su finalidad consiste en permitir que una persona futura comprenda qué problema motivó una elección, qué alternativas se consideraron, qué consecuencias se aceptaron y en qué circunstancias resultaría razonable revisarla.

Una decisión puede haber sido adecuada dadas las condiciones de su adopción y dejar de ser conveniente años después.

Conservar sus fundamentos permitirá distinguir una decisión que ha perdido vigencia de una decisión que nunca estuvo suficientemente justificada.

## 2. Criterios de incorporación

Se incorporarán al registro general las decisiones que afecten de manera significativa alguno de los siguientes ámbitos.

- Mandato.
- Alcance.
- Población.
- Principios.
- Gobierno.
- Organización general.
- Política lingüística.
- Protección y control de información.
- Modelo económico.
- Compromisos externos.
- Arquitectura con consecuencias estratégicas.
- Interpretación del aprendizaje.
- Dirección de los programas de desarrollo.

Los detalles estrictamente arquitectónicos, experimentales u operativos podrán conservarse en registros especializados.

Cuando una decisión especializada tenga consecuencias transversales, se incorporará aquí una referencia que permita localizarla.

## 3. Índice de decisiones

Los estados de las primeras entradas distinguen instrucciones expresas del responsable y propuestas adicionales todavía pendientes de aprobación.

Las fechas históricas que no puedan reconstruirse con precisión permanecerán sin determinar.

| Identificador | Decisión | Estado |
|---|---|---|
| DEC-0001 | Adoptar U-MindFlow como denominación del proyecto. | `ACCEPTED` |
| DEC-0002 | Utilizar la edición 0.4 como referencia fundacional de trabajo. | `ACCEPTED` |
| DEC-0003 | Mantener el proyecto con independencia de una competición. | `ACCEPTED` |
| DEC-0004 | Concentrar inicialmente el producto en estudiantes universitarios de dominios estructurados. | `ACCEPTED` |
| DEC-0005 | Mantener el aprendizaje de largo plazo como orientación frente a la preparación inmediata de exámenes. | `ACCEPTED` |
| DEC-0006 | Conservar la estructuración como posible actividad de aprendizaje. | `ACCEPTED` |
| DEC-0007 | Establecer la política lingüística del repositorio. | `ACCEPTED` |
| DEC-0008 | Adoptar la estructura principal actual del repositorio. | `ACCEPTED` |
| DEC-0009 | Organizar el gobierno mediante ocho documentos especializados. | `PROPOSED` |
| DEC-0010 | Separar explícitamente las historias documentales, conceptuales, organizativas y de capacidades. | `PROPOSED` |
| DEC-0011 | Adoptar una estrategia preferente de exploración de escritorio y persistencia local. | `PROPOSED` |
| DEC-0012 | Mantener la independencia respecto de proveedores de inteligencia artificial e integraciones externas. | `PROPOSED` |
| DEC-0013 | Separar el programa de diseño del programa de implementación. | `PROPOSED` |
| DEC-0014 | Separar el repositorio ejecutable del documental. | `ACCEPTED` |
| DEC-0015 | Integrar seis capacidades en una primera experiencia experimental. | `ACCEPTED` |
| DEC-0016 | Autorizar una base experimental local de escritorio. | `ACCEPTED` |
| DEC-0017 | Reservar la posible reconsideración de créditos y colaboración simultánea para el final del proyecto. | `ACCEPTED` |
| DEC-0018 | Separar la forma de escribir, el perfil del documento y la publicación. | `PROPOSED` |
| DEC-0019 | Preservar el aprendizaje al estructurar y reducir las tareas mecánicas de la interfaz. | `ACCEPTED` |
| DEC-0020 | Orientar la asistencia a una conversación con un mentor por voz en tiempo real y por chat. | `ACCEPTED` |

## 4. Decisiones registradas

### DEC-0001 — Denominación del proyecto

| Campo | Valor |
|---|---|
| Estado | `ACCEPTED` |
| Categoría | Estratégica |
| Autoridad | Responsable del proyecto |
| Fecha histórica | Sin determinar con precisión |
| Denominación anterior | Graft |
| Denominación actual | U-MindFlow |
| Abreviatura | UMF |

#### Contexto

La propuesta inicial utilizó la denominación Graft durante sus primeras exploraciones.

La evolución del concepto dio lugar a la adopción de U-MindFlow como nombre de trabajo.

#### Decisión

Utilizar U-MindFlow como denominación principal del proyecto y UMF como abreviatura.

#### Consecuencias

Los documentos nuevos utilizarán la denominación vigente.

Las referencias históricas a Graft podrán conservarse cuando expliquen el origen o evolución de una idea.

La elección del nombre no constituye una comprobación de disponibilidad comercial, registral o jurídica.

#### Condición de revisión

Cambio deliberado de identidad o aparición de una incompatibilidad relevante con su utilización.

---

### DEC-0002 — Referencia fundacional de trabajo

| Campo | Valor |
|---|---|
| Estado | `ACCEPTED` |
| Categoría | Fundacional |
| Autoridad | Responsable del proyecto |
| Referencia | `000_UMindFlow_v0.4.md` |

#### Contexto

Las primeras ediciones del documento integral presentaron dificultades de continuidad argumental, pérdida de motivaciones y excesiva dependencia del contexto compartido durante las conversaciones.

La edición 0.4 se desarrolló recuperando la perspectiva del estudiante, las preguntas originales, las objeciones y la evolución del razonamiento.

El responsable considera que permanecen detalles menores susceptibles de corrección y que estos permiten continuar con el desarrollo.

#### Alternativas

1. Continuar revisando exclusivamente la memoria fundacional.
2. Sustituirla por una especificación técnica.
3. Utilizar la edición 0.4 como referencia y desarrollar documentos especializados.

#### Decisión

Adoptar la tercera alternativa.

#### Consecuencias

La edición 0.4 servirá como referencia inicial para desarrollar los documentos especializados.

Su aceptación como base de trabajo no implica la aprobación individual de todas las tecnologías, hipótesis, modelos económicos o propuestas que contiene.

Las correcciones menores podrán incorporarse mediante revisiones posteriores.

#### Condición de revisión

Identificación de una contradicción fundacional, pérdida importante de contexto o necesidad de actualizar el razonamiento que sustenta el proyecto.

---

### DEC-0003 — Independencia respecto de competiciones

| Campo | Valor |
|---|---|
| Estado | `ACCEPTED` |
| Categoría | Estratégica |
| Autoridad | Responsable del proyecto |

#### Contexto

La idea fue desarrollada inicialmente en un contexto que incluía una competición de innovación.

Las restricciones, fechas y herramientas de una competición pueden resultar útiles para seleccionar una demostración acotada.

También pueden introducir prioridades que pierdan relevancia cuando el producto se considera como un proyecto personal de largo plazo.

#### Decisión

Desarrollar la documentación fundamental y especializada de U-MindFlow como un proyecto independiente de las condiciones de una competición.

#### Consecuencias

Las herramientas externas deberán evaluarse por su contribución al producto.

Los programas y las fases deberán responder a necesidades de aprendizaje, diseño, implementación y validación.

Una entrega futura destinada a una competición podrá disponer de una planificación específica sin modificar automáticamente la dirección general.

#### Condición de revisión

La participación en iniciativas externas podrá evaluarse individualmente cuando resulte pertinente.

---

### DEC-0004 — Población y delimitación disciplinaria inicial

| Campo | Valor |
|---|---|
| Estado | `ACCEPTED` |
| Categoría | Estratégica |
| Autoridad | Responsable del proyecto |

#### Contexto

La visión general admite que distintas personas puedan utilizar un entorno de estas características para aprender.

Sin embargo, desarrollar instrumentos adecuados para cualquier población y disciplina desde la primera implementación supondría una dispersión considerable.

#### Decisión

Concentrar inicialmente la propuesta en estudiantes universitarios y priorizar dominios estructurados de Matemáticas, Ciencias e Ingeniería.

Matemáticas se considera un escenario especialmente favorable para el desarrollo inicial del concepto.

#### Consecuencias

Los casos de referencia, actividades y mecanismos de evaluación deberán estudiarse inicialmente dentro de esos dominios.

Las Humanidades y Ciencias Sociales quedan fuera del alcance inicial.

La delimitación no establece una conclusión científica sobre la posibilidad de evaluar aprendizajes en otros dominios.

#### Condición de revisión

Disponibilidad de necesidades suficientemente identificadas, instrumentos apropiados y recursos para explorar otras poblaciones o disciplinas.

---

### DEC-0005 — Orientación respecto de los exámenes

| Campo | Valor |
|---|---|
| Estado | `ACCEPTED` |
| Categoría | Fundacional y estratégica |
| Autoridad | Responsable del proyecto |

#### Contexto

Durante la primera exploración del producto se identificó la preparación de exámenes como una posibilidad comercialmente atractiva.

El responsable señaló que convertirla en el centro del producto podría alterar su finalidad educativa.

#### Decisión

Conservar las evaluaciones académicas como una circunstancia legítima de utilización, manteniendo el desarrollo del entendimiento, la continuidad y la autonomía como orientación principal.

#### Consecuencias

Las recomendaciones podrán considerar fechas y restricciones de tiempo.

Las calificaciones inmediatas no constituirán por sí solas el indicador principal de éxito educativo del proyecto.

#### Condición de revisión

Cambios en las necesidades de los estudiantes o en las formas de evaluación que justifiquen revisar las capacidades específicas ofrecidas.

---

### DEC-0006 — Valor educativo de la estructuración

| Campo | Valor |
|---|---|
| Estado | `ACCEPTED` |
| Categoría | Fundacional |
| Autoridad | Responsable del proyecto |

#### Contexto

Una primera preocupación consistía en evitar que el estudiante dedicara demasiado tiempo a organizar materiales.

Durante la discusión posterior se identificó que determinadas actividades de organización pueden constituir una parte importante del aprendizaje.

La construcción de un índice, la identificación de dependencias y la comparación de clasificaciones pueden exigir razonamiento y favorecer la comprensión de un dominio.

#### Decisión

Conservar la estructuración del conocimiento como una actividad que el estudiante debe poder realizar y desarrollar progresivamente.

#### Consecuencias

La automatización deberá distinguir operaciones administrativas de actividades potencialmente formativas.

El diseño deberá admitir distintas formas de participación y asistencia.

La contribución educativa de cada modalidad deberá investigarse.

#### Condición de revisión

Evidencia sobre las condiciones en que la intervención manual, colaborativa o automática favorece o perjudica los resultados buscados.

---

### DEC-0007 — Política lingüística

| Campo | Valor |
|---|---|
| Estado | `ACCEPTED` |
| Categoría | Organizativa |
| Autoridad | Responsable del proyecto |

#### Decisión

Aplicar las siguientes reglas generales.

1. Nombres de archivos y directorios en inglés.
2. Código fuente e identificadores en inglés.
3. Comentarios del código en español.
4. Contenido de los documentos en español.

#### Consecuencias

Las convenciones específicas se desarrollarán en `CONVENTIONS.md`.

Las excepciones necesarias para conservar nombres externos, formatos obligatorios, material de terceros o contenidos de usuario deberán mantener el sentido de la decisión.

#### Condición de revisión

Cambio explícito de política lingüística o aparición de necesidades de colaboración e internacionalización que justifiquen una modificación.

---

### DEC-0008 — Estructura principal del repositorio

| Campo | Valor |
|---|---|
| Estado | `ACCEPTED` |
| Categoría | Organizativa |
| Autoridad | Responsable del proyecto |
| Evidencia | Estructura del repositorio comunicada por el responsable |

#### Decisión

Utilizar como referencia la organización actual del repositorio, separando gobierno, fundamentos, requisitos, arquitectura, diseño, planificación, sistemas, verificación, investigación, operaciones y espacio de trabajo.

#### Consecuencias

La memoria fundacional permanecerá en la raíz.

Los documentos especializados se distribuirán de acuerdo con su responsabilidad.

La existencia de un directorio no implica que su contenido se encuentre desarrollado.

#### Condición de revisión

Aparición de responsabilidades que no puedan asignarse con claridad o crecimiento que justifique una reorganización.

---

### DEC-0009 — Organización interna del gobierno

| Campo | Valor |
|---|---|
| Estado | `PROPOSED` |
| Categoría | Organizativa |
| Autoridad pendiente | Responsable del proyecto |

#### Problema

Los documentos de gobierno deben proporcionar continuidad y autoridad sin concentrar responsabilidades incompatibles en un único archivo.

#### Alternativas

1. Mantener un único documento de gobierno.
2. Utilizar exclusivamente mandato, convenciones, decisiones y estado.
3. Separar además alcance, procedimiento de gobierno, orientación de lectura y protocolo para agentes.

#### Propuesta

Adoptar la tercera alternativa mediante ocho documentos.

- `README.md`
- `CHARTER.md`
- `SCOPE.md`
- `GOVERNANCE.md`
- `CONVENTIONS.md`
- `DECISION_LOG.md`
- `PROJECT_STATE.md`
- `AGENT_GUIDE.md`

#### Beneficios esperados

- Diferenciación de responsabilidades.
- Menor necesidad de modificar el mandato.
- Continuidad entre agentes.
- Separación entre decisiones y estado efectivo.
- Posibilidad de ampliar el alcance de manera controlada.

#### Costes

- Mayor número de referencias cruzadas.
- Necesidad de mantener coherencia entre documentos.
- Riesgo de duplicación.

#### Condición de revisión

Detección de responsabilidades redundantes, mantenimiento excesivo o dificultades recurrentes para localizar información.

---

### DEC-0010 — Independencia entre historias

| Campo | Valor |
|---|---|
| Estado | `PROPOSED` |
| Categoría | Fundacional y arquitectónica |
| Referencias | Capítulos 21, 76 y 81 de la memoria fundacional |

#### Problema

Una versión de un cuaderno puede mejorar sin que exista nueva evidencia sobre una capacidad del estudiante.

También puede producirse aprendizaje sin modificar el contenido documental.

#### Propuesta

Conservar la independencia semántica entre la historia documental, conceptual, organizativa y de capacidades.

#### Consecuencias previstas

El modelo de información deberá permitir relacionar acontecimientos sin obligarlos a compartir una misma secuencia de evolución.

La aceptación de una corrección no deberá producir automáticamente un aumento de dominio.

El diseño deberá contemplar actividades intelectualmente relevantes que no generen cambios documentales.

#### Cuestiones pendientes

- Granularidad de los acontecimientos.
- Identidad de los elementos.
- Relación entre las distintas historias.
- Recuperación de estados anteriores.
- Tratamiento de información eliminada.
- Coste de almacenamiento.
- Representación de incertidumbre.

---

### DEC-0011 — Exploración preferente de escritorio y persistencia local

| Campo | Valor |
|---|---|
| Estado | `PROPOSED` |
| Categoría | Arquitectónica y estratégica |

#### Problema

La visión de U-MindFlow incluye materiales extensos, operaciones de edición, archivos locales, procesamiento especializado, funcionamiento parcial sin conexión y conservación longitudinal.

#### Alternativas

1. Aplicación web con persistencia predominantemente remota.
2. Aplicación de escritorio con persistencia local.
3. Arquitectura híbrida con clientes y servicios distribuidos según responsabilidad.

#### Propuesta

Comenzar investigando una experiencia de escritorio con capacidad de persistencia local y estudiar una evolución híbrida cuando exista una necesidad identificada.

#### Consecuencias previstas

Será necesario analizar distribución, actualizaciones, almacenamiento, permisos del sistema operativo, recuperación, sincronización y diferencias entre plataformas.

La decisión definitiva sobre tecnologías permanece abierta.

Rust, Tauri, SQLite y otras herramientas mencionadas durante las exploraciones deberán evaluarse mediante criterios arquitectónicos y prototipos.

#### Condición de revisión

Resultados de prototipos, necesidades de colaboración, restricciones de dispositivos, costes de distribución o requisitos que favorezcan otra estrategia.

---

### DEC-0012 — Independencia de proveedores

| Campo | Valor |
|---|---|
| Estado | `PROPOSED` |
| Categoría | Arquitectónica y estratégica |

#### Problema

Las capacidades de inteligencia artificial, almacenamiento externo y productividad pueden depender de proveedores que cambien sus condiciones, precios, interfaces o disponibilidad.

#### Propuesta

Mantener los conceptos centrales del producto independientes de los modelos particulares de cada proveedor.

Introducir mecanismos de sustitución en los límites donde la dependencia pueda comprometer capacidades relevantes.

#### Consecuencias previstas

Se deberán distinguir las capacidades comunes, las capacidades específicas de un proveedor y la información necesaria para reproducir o revisar una intervención.

Una migración deberá considerar las diferencias reales entre proveedores.

La existencia de una interfaz compartida no garantiza resultados equivalentes.

#### Condición de revisión

Evaluación de capacidades efectivamente necesarias, costes de abstracción y consecuencias de sustitución.

---

### DEC-0013 — Separación de los programas de diseño y construcción

| Campo | Valor |
|---|---|
| Estado | `PROPOSED` |
| Categoría | Estratégica y organizativa |
| Referencias | Capítulos 89 y 90 de la memoria fundacional |

#### Problema

Desarrollar exhaustivamente todas las decisiones antes de construir podría retrasar el aprendizaje sobre la viabilidad del producto.

Construir sin conservar las preguntas de diseño podría introducir restricciones difíciles de corregir posteriormente.

#### Propuesta

Mantener dos programas relacionados.

- Programa A, dedicado a investigación, concepción y diseño.
- Programa B, dedicado a construcción incremental y validación.

#### Consecuencias previstas

Una fase de diseño podrá permanecer abierta durante varios incrementos de implementación.

Los prototipos podrán proporcionar información para resolver incertidumbres de diseño.

Los niveles de madurez deberán permanecer diferenciados del código construido y de sus verificaciones.

#### Condición de revisión

Dificultades para coordinar dependencias, ausencia de resultados observables o sobrecarga de planificación.

### DEC-0014 — Separación de repositorios

**Estado** `ACCEPTED` · 2026-12-22 · Responsable del proyecto, directriz 5.1 de reconciliación.

Precisa DEC-0008. La ubicación anterior mezclaba código y documentación interna. `implementation/` será la raíz Git independiente para el producto. `06_SYSTEMS/` registra sistemas, versiones y correspondencias. Mantener separadas las publicaciones. La decisión organizativa no acredita que Git esté operativo.

### DEC-0015 — Experiencia experimental

**Estado** `ACCEPTED` · 2026-12-22 · Responsable del proyecto, directrices 5.2 y 5.3.

Frente al tratamiento opcional del diagnóstico y las consecuencias, incluir cuaderno inteligente, versionado e integración selectiva, diagnóstico conceptual, validación de comprensión, propagación y mapa. IA transversal. Cuatro semanas orientan la profundidad, sin garantía de fecha. Quedan aplazados créditos y colaboración simultánea. La profundidad indicada en el alcance de entrega es una propuesta operativa revisable. Registrar cualquier desviación y su efecto en la demostración.

### DEC-0016 — Base de laboratorio

**Estado** `ACCEPTED` · 2026-12-22 · Responsable del proyecto, directriz 5.4.

Autoriza ensayar Tauri, React, TypeScript, Rust y SQLite en una aplicación modular local. Permite investigar la preferencia de DEC-0011 sin resolver la adopción definitiva de tecnologías. Diferir distribución de servicios hasta justificarla por necesidades observadas. Revisar tras los laboratorios de escritorio, persistencia y editor. Los ADR mantienen su estado propio.

### DEC-0017 — Última prioridad y reconsideración expresa

**Estado** `ACCEPTED` · 2026-12-22 · Instrucción del responsable al solicitar LAB-08 y LAB-09.

Precisa DEC-0015. El sistema económico de créditos y la colaboración simultánea quedan fuera de implementación. Solo se considerará si conviene incorporar alguna de las dos capacidades cuando se haya terminado todo el resto del proyecto. Completar los laboratorios o la primera entrega es insuficiente para abrir esa revisión. Incluso al final, incorporar cualquiera de las dos requerirá una decisión expresa del responsable.

Mantenerlas fuera de las tareas activas, los experimentos, los criterios de aceptación y las dependencias del producto. Los intentos y las pistas se conservan para interpretar el aprendizaje. Los conflictos de revisión protegen el trabajo individual. La facturación de proveedores externos es independiente del sistema de créditos de U-MindFlow.

### DEC-0018 — Escritura visual y fuente por perfil

**Estado** `PROPOSED` · 2026-12-22 · El responsable autorizó el inicio del prototipo. La aceptación de la solución y su conveniencia educativa siguen abiertas.

**Motivación.** Una estudiante puede necesitar la sencillez de un procesador de textos, el control editorial de un informe y recursos interactivos durante el estudio. Exigir sintaxis para una lista o convertir cualquier cambio tipográfico en una nueva sección perjudica esas tres tareas.

**Propuesta.** Separar Visual y Código fuente de la elección del formato. Recomendar Typst, ofrecer Markdown para lectura continua y LaTeX para intercambio especializado. Mantener identidad e historia en el cuaderno, separar la clasificación de la biblioteca, el índice del texto y la jerarquía de archivos y declarar los límites de ida y vuelta. Evitar que el perfil de escritura decida qué sabe el estudiante o en qué cursos puede reutilizar su explicación.

**Consecuencias.** Se mantienen adaptadores por formato y pruebas de correspondencia. La incorporación de nuevas construcciones depende de que se conserve la fuente ante un error. La interfaz indica cuándo el resultado es estructural y cuándo muestra un PDF compilado. Se descarta por ahora una interfaz independiente por lenguaje que duplicaría la historia de edición. Ver [diseño](../04_DESIGN/WRITING_PROFILES.md) y los ensayos de [perfiles](../07_VERIFICATION/WRITER_RESULTS.md) y [biblioteca y proyectos](../07_VERIFICATION/LIBRARY_RESULTS.md).

**Revisión del prototipo 0.9.0.** El ensayo de Redes de Computadoras mostró el coste de pedir dos nombres, exigir una sección y vincular carpetas al índice. El nombre basta para crear el cuaderno. Clasificarlo, imprimir un título, numerar una sección o incluir otro archivo son acciones independientes. El formato del párrafo pertenece a la revisión. Queda pendiente evaluar esta interacción con estudiantes.

**Revisión del prototipo 0.10.0.** El signo **+** se interpretó como una división interna tanto en un curso como en un cuaderno sin clasificar. Se ensaya un separador con nombre y color por documento, un proyecto e índice propios y un único historial para el cuaderno. Los cuadernos previos se conservan. La creación de otro cuaderno requiere elegir **Nuevo cuaderno**. La revisión sigue abierta a evaluación. El [ensayo de composición](../07_VERIFICATION/FOLIO_RESULTS.md) añade plantillas voluntarias, columnas por párrafo y comprobaciones del retorno a Visual.

**Revisión del prototipo 0.11.0.** El responsable describió dos formas de ordenar sus materiales, por tema («Física» y «Electromagnetismo») o por periodo («Sexto ciclo»). La [prueba](../07_VERIFICATION/FOLDERS_RESULTS.md) separa la carpeta elegida en la biblioteca de las clasificaciones del mapa. Se ensaya una ubicación opcional por cuaderno y múltiples asociaciones académicas. Se mantiene el carácter propuesto de DEC-0018.

**Revisión del prototipo 0.12.0.** La petición de eliminar y arrastrar cuadernos y carpetas amplía el ensayo de biblioteca. El [ensayo de recuperación](../07_VERIFICATION/TRASH_RESULTS.md) trata la eliminación como retirada reversible. Se revisa la limitación de 0.11.0 que exigía vaciar cada carpeta. El estudiante puede comprobar el alcance antes de retirar una rama y volver a elegir destino al restaurarla. El borrado definitivo por privacidad requiere un tratamiento propio de referencias históricas y copias. DEC-0018 sigue propuesta.

### DEC-0019 — Estructurar también es aprender

**Estado** `ACCEPTED` · 2026-12-29 · Directriz de experiencia de uso del responsable tras revisar la asistencia y el mapa.

El responsable precisó que construir, comparar y revisar estructuras puede ser el centro de una sesión de estudio. Leer juntos los capítulos [13](../000_UMindFlow_v0.4.md#c13) y [54](../000_UMindFlow_v0.4.md#c54). El estudiante decide cuánto quiere construir por sí mismo y qué ayuda desea. El tiempo dedicado a razonar sobre una estructura tiene valor propio.

Reducir los pasos que solo exige la interfaz. Aprovechar el contexto autorizado, evitar pedir datos conocidos y mostrar los controles pertinentes a la tarea. Conservar formularios cuando ayuden a comparar opciones o precisar valores. Las sugerencias se pueden discutir, editar o rechazar antes de incorporarlas. Evaluar por separado el esfuerzo de pensar y el de operar la herramienta en los [recorridos de asistencia y mapa](../04_DESIGN/CONVERSATIONAL_MENTOR.md).

### DEC-0020 — Conversar con un mentor por voz y por escrito

**Estado** `ACCEPTED` · 2026-12-29 · Directriz de experiencia de uso del responsable sobre el acompañamiento en el cuaderno.

Facilitar el diálogo hablado en tiempo real para acelerar el intercambio de ideas y ofrecer un chat completo. El estudiante puede alternar ambos canales, cuestionar al mentor, pedir orientación más cercana, interrumpirlo o seguir por su cuenta. Respetar la ayuda solicitada y distinguir la ayuda recibida de lo que hizo por sí mismo, conforme al [capítulo 24](../000_UMindFlow_v0.4.md#c24).

La decisión fija el objetivo de interacción. El [diseño de la conversación](../04_DESIGN/CONVERSATIONAL_MENTOR.md) queda propuesto. Siguen abiertos el proveedor, la gestión del audio, la latencia y el coste. Se mantienen las autorizaciones vigentes para envíos externos y el control del estudiante sobre las revisiones.

## 5. Plantilla para decisiones futuras

```markdown
### DEC-XXXX — Título de la decisión

| Campo | Valor |
|---|---|
| Estado | `PROPOSED` |
| Categoría | |
| Fecha de propuesta | |
| Fecha de resolución | |
| Responsable | |
| Autoridad de aprobación | |
| Referencias | |
| Sustituye a | |
| Sustituida por | |

#### Contexto

#### Problema que debe resolverse

#### Necesidad del estudiante o del proyecto

#### Restricciones

#### Alternativas consideradas

#### Criterios de evaluación

#### Evidencia disponible

#### Incertidumbres

#### Decisión o propuesta

#### Justificación

#### Consecuencias favorables

#### Costes y compromisos aceptados

#### Riesgos

#### Impacto sobre información existente

#### Reversibilidad

#### Documentos y componentes afectados

#### Condiciones de revisión

#### Estado de incorporación
```

La plantilla podrá reducirse cuando algunos campos carezcan de relevancia para una decisión concreta.

## 6. Reglas de mantenimiento

1. Conservar el identificador original de cada decisión.
2. Registrar las decisiones nuevas mediante identificadores disponibles.
3. Mantener visible el estado de cada entrada.
4. Conservar las alternativas rechazadas cuando aporten contexto relevante.
5. Vincular las decisiones sustituidas con sus sucesoras.
6. Distinguir la aprobación de la implementación.
7. Evitar atribuir decisiones al responsable sin una instrucción o aprobación verificable.
8. Actualizar el índice cuando cambie el estado de una entrada.
9. Referenciar resultados de verificación o investigación cuando existan.
10. Preservar los desacuerdos importantes que hayan condicionado una elección.

Cuando el registro alcance una extensión que dificulte su mantenimiento, podrá transformarse en un índice de archivos individuales sin modificar los identificadores existentes.

<!-- FIN DE ARCHIVO 00_GOVERNANCE/DECISION_LOG.md -->
