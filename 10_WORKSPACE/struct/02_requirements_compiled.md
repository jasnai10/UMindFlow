# 02_REQUIREMENTS — Compilación auxiliar

Vista generada. Consultar y editar los originales enlazados. Los enlaces se resuelven desde esta compilación.

---

Original [02_REQUIREMENTS/README.md](../../02_REQUIREMENTS/README.md)

<!-- INICIO DE ARCHIVO 02_REQUIREMENTS/README.md -->

# Requisitos de U-MindFlow

Este directorio establece las necesidades, comportamientos, restricciones y atributos de calidad que deberán orientar la construcción de U-MindFlow.

Los requisitos se desarrollan a partir de la memoria fundacional, el mandato del proyecto y los modelos conceptuales elaborados en `01_FOUNDATIONS/`.

Su finalidad consiste en proporcionar una referencia compartida para producto, diseño, arquitectura, implementación y verificación.

## 1. Documentos principales

| Documento | Responsabilidad |
|---|---|
| [REQUIREMENTS_SPECIFICATION.md](../../02_REQUIREMENTS/REQUIREMENTS_SPECIFICATION.md) | Establecer la interpretación y gestión de los requisitos. |
| [STAKEHOLDERS_AND_USERS.md](../../02_REQUIREMENTS/STAKEHOLDERS_AND_USERS.md) | Identificar participantes, usuarios, responsabilidades y necesidades diferenciadas. |
| [USER_NEEDS.md](../../02_REQUIREMENTS/USER_NEEDS.md) | Conservar los problemas y resultados relevantes para el estudiante. |

## 2. Escenarios

| Documento | Responsabilidad |
|---|---|
| [USER_JOURNEYS.md](../../02_REQUIREMENTS/scenarios/USER_JOURNEYS.md) | Describir experiencias completas desde la perspectiva del estudiante. |
| [USE_CASES.md](../../02_REQUIREMENTS/scenarios/USE_CASES.md) | Especificar interacciones, condiciones y resultados esperados. |

## 3. Requisitos funcionales

| Documento | Responsabilidad |
|---|---|
| [WORKSPACE_AND_KNOWLEDGE.md](../../02_REQUIREMENTS/functional/WORKSPACE_AND_KNOWLEDGE.md) | Espacio personal, organización, perspectivas, relaciones y navegación. |
| [NOTEBOOK_AND_VERSIONING.md](../../02_REQUIREMENTS/functional/NOTEBOOK_AND_VERSIONING.md) | Cuaderno, edición, fuentes, revisiones e integración. |
| [LEARNING_AND_ASSESSMENT.md](../../02_REQUIREMENTS/functional/LEARNING_AND_ASSESSMENT.md) | Actividades, evidencias, diagnóstico y evaluación. |
| [ARTIFICIAL_INTELLIGENCE.md](../../02_REQUIREMENTS/functional/ARTIFICIAL_INTELLIGENCE.md) | Intervenciones, contexto, control y utilización de modelos. |
| [EXPLORATION_AND_COLLABORATION.md](../../02_REQUIREMENTS/functional/EXPLORATION_AND_COLLABORATION.md) | Preguntas, posibilidades, proyectos, colaboración y proyección. |
| [SCIENTIFIC_WORKSPACE.md](../../02_REQUIREMENTS/functional/SCIENTIFIC_WORKSPACE.md) | REQ-0290 a 0328 y AC-SW-01 a 18 para elegir ubicación, escribir, revisar y publicar. |

## 4. Calidad y restricciones

| Documento | Responsabilidad |
|---|---|
| [QUALITY_REQUIREMENTS.md](../../02_REQUIREMENTS/quality/QUALITY_REQUIREMENTS.md) | Rendimiento, integridad, autonomía operativa, usabilidad y demás atributos de calidad. |
| [PRODUCT_CONSTRAINTS.md](../../02_REQUIREMENTS/constraints/PRODUCT_CONSTRAINTS.md) | Restricciones fundamentales y límites de comportamiento. |

## 5. Gestión

| Documento | Responsabilidad |
|---|---|
| [REQUIREMENTS_TRACEABILITY.md](../../02_REQUIREMENTS/management/REQUIREMENTS_TRACEABILITY.md) | Correspondencias entre necesidades, principios, requisitos y comprobaciones. |
| [INITIAL_RELEASE_SCOPE.md](../../02_REQUIREMENTS/management/INITIAL_RELEASE_SCOPE.md) | Selección provisional de capacidades para la primera entrega. |

[Cobertura operativa de P0](../../02_REQUIREMENTS/management/RELEASE_COVERAGE.md) asigna responsables, criterios y comprobaciones.

## 6. Orden de lectura según responsabilidad

### Dirección del proyecto

1. `REQUIREMENTS_SPECIFICATION.md`.
2. `USER_NEEDS.md`.
3. `scenarios/USER_JOURNEYS.md`.
4. `management/INITIAL_RELEASE_SCOPE.md`.
5. `management/REQUIREMENTS_TRACEABILITY.md`.

### Arquitectura

1. Especificación general.
2. Requisitos funcionales.
3. Restricciones.
4. Atributos de calidad.
5. Resoluciones conceptuales prioritarias.

### Diseño de interacción

1. Usuarios.
2. Necesidades.
3. Recorridos.
4. Casos de uso.
5. Requisitos funcionales.
6. Usabilidad y accesibilidad.

### Implementación

1. Alcance de la primera entrega.
2. Requisitos asignados.
3. Casos de uso relacionados.
4. Restricciones pertinentes.
5. Contratos y diseños disponibles.
6. Criterios de verificación.

### Verificación

1. Requisitos.
2. Casos de uso.
3. Restricciones.
4. Atributos de calidad.
5. Casos conceptuales de referencia.
6. Matriz de trazabilidad.

## 7. Estado inicial

Los requisitos contenidos en esta edición constituyen una propuesta inicial de especificación.

Las necesidades se derivan principalmente de la exploración del producto y de la perspectiva simulada del estudiante descrita en la memoria fundacional.

Su identificación no equivale a una validación de mercado.

Las prioridades deberán revisarse conforme se conozcan las capacidades del equipo y los resultados de los primeros prototipos.

<!-- FIN DE ARCHIVO 02_REQUIREMENTS/README.md -->

---

Original [02_REQUIREMENTS/REQUIREMENTS_SPECIFICATION.md](../../02_REQUIREMENTS/REQUIREMENTS_SPECIFICATION.md)

<!-- INICIO DE ARCHIVO 02_REQUIREMENTS/REQUIREMENTS_SPECIFICATION.md -->

# Especificación general de requisitos

| Campo | Valor |
|---|---|
| Identificador | `UMF-REQUIREMENTS` |
| Versión documental | 0.1 |
| Estado | `PROPOSED` |
| Responsabilidad | Especificación y gestión de requisitos |

## 1. Propósito del producto

U-MindFlow deberá proporcionar un entorno personal en el que el estudiante pueda construir, organizar, relacionar, revisar y aprovechar su conocimiento a lo largo del tiempo.

La plataforma deberá permitir que sus materiales, preguntas, estructuras, actividades y capacidades observadas mantengan relaciones identificables.

El producto deberá facilitar la recuperación de antecedentes y la toma de decisiones sobre aquello que el estudiante desea aprender, modificar, investigar o construir.

## 2. Resultado principal esperado

Una persona deberá poder utilizar U-MindFlow para realizar una actividad intelectual significativa y recuperar posteriormente:

- Qué estaba intentando comprender.
- Qué materiales utilizó.
- Qué estructura construyó.
- Qué explicaciones conservó.
- Qué modificaciones realizó.
- Qué preguntas permanecieron abiertas.
- Qué actividades desarrolló.
- Qué ayuda recibió.
- Qué conclusiones puede extraer.
- Qué posibilidades desea explorar a continuación.

La primera entrega abordará un subconjunto coherente de estas capacidades.

## 3. Límites del sistema

El sistema considerado comprende:

- Espacio personal.
- Gestión de materiales.
- Representación de estructuras, mapa navegable y análisis de consecuencias.
- Edición.
- Versionado.
- Integración de aportaciones.
- Registro de actividades.
- Gestión de evidencias, diagnóstico revisable y comprobación de comprensión.
- Asistencia de inteligencia artificial.
- Exploración y recuperación.
- Exportación.
- Configuración personal.

Podrán existir sistemas externos para procesamiento de inteligencia artificial, almacenamiento, importación de materiales, autenticación, colaboración y facturación.

La autoridad sobre los conceptos principales deberá mantenerse dentro del modelo de U-MindFlow.

## 4. Tipos de requisito

### 4.1. Necesidad

Describe una dificultad o resultado de interés para el estudiante.

Identificador orientativo: `NEED-001`.

### 4.2. Recorrido

Describe una experiencia completa que puede involucrar varias capacidades.

Identificador orientativo: `JRN-001`.

### 4.3. Caso de uso

Describe una interacción delimitada entre uno o varios participantes y el sistema.

Identificador orientativo: `UC-0001`.

### 4.4. Requisito funcional

Establece un comportamiento observable que deberá proporcionar el sistema dentro de determinadas condiciones.

Identificador orientativo: `REQ-0001`.

### 4.5. Requisito de calidad

Establece una propiedad que deberá satisfacer el comportamiento del sistema.

Identificador orientativo: `NFR-001`.

### 4.6. Restricción

Delimita las soluciones o comportamientos admisibles.

Identificador orientativo: `CST-001`.

### 4.7. Criterio de aceptación

Establece una condición observable que permitirá determinar si un comportamiento satisface un requisito.

Los identificadores introducidos en esta carpeta complementan las convenciones generales del proyecto.

## 5. Prioridades

| Prioridad | Interpretación |
|---|---|
| P0 | Necesario para completar la primera experiencia integrada. |
| P1 | Candidato adicional de la primera entrega. |
| P2 | Capacidad prevista para evolución posterior. |
| P3 | Investigación o posibilidad de largo plazo. |

La prioridad indica horizonte y necesidad dentro de la entrega. La importancia de una capacidad para la visión se fundamenta en las necesidades y principios. La profundidad operativa, dependencias y límites se fijan en [alcance](../../02_REQUIREMENTS/management/INITIAL_RELEASE_SCOPE.md) y [cobertura P0](../../02_REQUIREMENTS/management/RELEASE_COVERAGE.md). Cada obligación de una fila agrupada debe comprobarse por separado, incluso si comparte escenario. Las restricciones se aplican cuando exista el comportamiento que regulan.

Revisión del 22 de diciembre de 2026 conforme a DEC-0015. REQ-0020 (referencia compartida entre dos cursos exigida por REL-022), REQ-0117 a REQ-0119 y REQ-0170 a REQ-0174 pasan de P1 a P0. REQ-0175 pasa de P2 a P0 para permitir distinguir explicaciones alternativas con una actividad acotada. REQ-0176 y REQ-0177 siguen en P2. Se conservan los identificadores y los 136 P0 anteriores. El mínimo reúne 110 requisitos funcionales y 36 de calidad. Existen resultados parciales por versión en los [informes de verificación](../../07_VERIFICATION/README.md). La aceptación de la experiencia integrada sigue abierta.

El [perfil de escritura científica](../../02_REQUIREMENTS/functional/SCIENTIFIC_WORKSPACE.md) incorpora 39 propuestas P1 y P2. Las quince últimas desarrollan los perfiles, los recursos, la biblioteca, el texto libre, los archivos del proyecto, las divisiones y la composición local. El inventario pasa de 289 a 328 requisitos funcionales, además de 76 de calidad y 38 restricciones. La realización técnica se registra aparte en los ensayos de [0.5.0](../../07_VERIFICATION/STUDIO_RESULTS.md), [0.8.0](../../07_VERIFICATION/WRITER_RESULTS.md), [0.9.0](../../07_VERIFICATION/LIBRARY_RESULTS.md), [0.10.0](../../07_VERIFICATION/FOLIO_RESULTS.md) y [0.11.0](../../07_VERIFICATION/FOLDERS_RESULTS.md). La revisión de REQ-0320 distingue las carpetas libres de las colecciones académicas e incluye el [ensayo de traslado y recuperación de 0.12.0](../../07_VERIFICATION/TRASH_RESULTS.md). El [ensayo de LAB-08 y LAB-09](../../07_VERIFICATION/LAB08_09_RESULTS.md) incorpora evidencia sobre las obligaciones existentes, sin alterar el inventario. Rige la exclusión del sistema de créditos y la colaboración simultánea establecida por [DEC-0017](../../00_GOVERNANCE/DECISION_LOG.md).

Una capacidad P2 puede conservar una importancia estratégica considerable para la visión integral.

Los principios fundamentales relacionados con integridad, procedencia y control de información deberán aplicarse desde el momento en que se incorpore la capacidad correspondiente.

## 6. Estado de los requisitos

Se distinguirán dos dimensiones.

### Estado de definición

- `DRAFT`.
- `PROPOSED`.
- `ACCEPTED`.
- `DEFERRED`.
- `REJECTED`.
- `SUPERSEDED`.

### Estado de realización

- `NOT_STARTED`.
- `IN_PROGRESS`.
- `IMPLEMENTED`.
- `VERIFIED`.
- `PARTIALLY_VERIFIED`.
- `BLOCKED`.

Un requisito aceptado puede permanecer sin implementación.

Un requisito implementado puede permanecer pendiente de verificación.

La verificación de un requisito educativo no demuestra automáticamente la efectividad pedagógica del producto.

## 7. Interpretación normativa

La expresión «el sistema deberá» identifica un comportamiento requerido dentro del alcance y prioridad correspondientes una vez aprobado el requisito.

La expresión «el sistema podrá» identifica una posibilidad admitida o una capacidad opcional.

Las recomendaciones se distinguirán mediante formulaciones explícitas.

Todos los requisitos funcionales de esta edición se encuentran inicialmente en estado `PROPOSED`, salvo que exista una decisión posterior que modifique su estado.

## 8. Plantilla de especificación detallada

```markdown
### REQ-XXXX — Nombre del requisito

| Campo | Valor |
|---|---|
| Estado | `PROPOSED` |
| Prioridad | |
| Necesidad | |
| Principios | |
| Casos de uso | |
| Resoluciones | |

#### Descripción

#### Justificación

#### Condiciones de entrada

#### Comportamiento esperado

#### Resultado observable

#### Casos alternativos

#### Condiciones de error

#### Información que debe conservarse

#### Criterios de aceptación

#### Dependencias

#### Preguntas pendientes
```

Los catálogos iniciales podrán utilizar formulaciones compactas cuando el comportamiento se encuentre desarrollado en los recorridos y casos de uso.

Los requisitos de mayor riesgo deberán ampliarse antes de su implementación definitiva.

## 9. Calidad de un requisito

Un requisito suficientemente desarrollado deberá ser:

- Comprensible.
- Identificable.
- Pertinente.
- Coherente.
- Necesario dentro de su alcance.
- Susceptible de verificación.
- Trazable.
- Independiente de elecciones técnicas innecesarias.
- Explícito respecto de condiciones relevantes.
- Compatible con los principios vigentes.

Cuando un requisito utilice expresiones como «rápido», «inteligente», «adecuado», «completo» o «preciso», deberá examinarse qué comportamiento observable se pretende exigir.

## 10. Gestión de cambios

La modificación de un requisito deberá conservar su identificador cuando mantenga la misma responsabilidad general.

Cuando una capacidad se divida en varias, se conservarán las correspondencias con el requisito anterior.

Las modificaciones que afecten el mandato, los derechos del estudiante o la interpretación de evidencias deberán seguir el procedimiento establecido en `00_GOVERNANCE/`.

## 11. Criterios generales de aceptación

La primera implementación deberá permitir examinar recorridos completos.

Una interfaz visible sin comportamiento asociado no satisfará un requisito funcional.

Una operación simulada podrá utilizarse durante una etapa de prototipo siempre que su naturaleza quede identificada.

Las capacidades que dependan de procesamiento externo deberán verificarse tanto en condiciones de disponibilidad como ante fallos pertinentes.

## 12. Alcance de esta edición

Esta edición establece una primera especificación integral del producto y un alcance inicial de construcción.

Los requisitos especializados podrán ampliarse conforme se desarrollen los contratos, decisiones arquitectónicas, prototipos y comprobaciones.

La precisión requerida para iniciar un trabajo deberá determinarse según las dependencias y consecuencias del componente correspondiente.

<!-- FIN DE ARCHIVO 02_REQUIREMENTS/REQUIREMENTS_SPECIFICATION.md -->

---

Original [02_REQUIREMENTS/STAKEHOLDERS_AND_USERS.md](../../02_REQUIREMENTS/STAKEHOLDERS_AND_USERS.md)

<!-- INICIO DE ARCHIVO 02_REQUIREMENTS/STAKEHOLDERS_AND_USERS.md -->

# Participantes, usuarios y contextos de utilización

## 1. Propósito

El diseño de U-MindFlow deberá considerar las necesidades de las personas que utilizarán la plataforma y las consecuencias que sus decisiones tendrán sobre ellas.

La población primaria corresponde inicialmente a estudiantes universitarios de Matemáticas, Ciencias e Ingeniería.

Los perfiles descritos en este documento son representaciones sintéticas destinadas a formular requisitos y explorar situaciones.

Deberán contrastarse posteriormente con estudiantes reales.

## 2. Usuario principal

El estudiante es la persona que utiliza U-MindFlow para desarrollar y mantener su espacio personal de aprendizaje.

Deberá poder determinar:

- Qué desea estudiar.
- Hasta qué profundidad.
- Qué materiales desea incorporar.
- Qué organización prefiere.
- Qué ayuda desea recibir.
- Qué actividades desea realizar.
- Qué información desea conservar.
- Qué información desea compartir.
- Qué preguntas desea investigar.
- Qué objetivos desea perseguir.

Sus intereses y necesidades podrán cambiar durante su trayectoria.

## 3. Perfiles de referencia

### USR-01 — Estudiante que se enfrenta a un dominio desconocido

Dispone de materiales y una denominación general del tema.

Tiene dificultades para identificar los fundamentos, distinguir conceptos centrales y construir una primera organización.

Necesita orientación, vocabulario inicial, criterios de selección y una estructura que pueda comprender y modificar.

### USR-02 — Estudiante con materiales fragmentados

Conserva documentos, fotografías, conversaciones y apuntes distribuidos entre varias herramientas.

Tiene dificultades para localizar explicaciones anteriores y distinguir cuál constituye su versión vigente.

Necesita integración, recuperación, procedencia e historial.

### USR-03 — Estudiante con dificultades conceptuales

Puede resolver ejercicios familiares y experimenta dificultades cuando cambia la representación o el contexto.

Desconoce qué fundamento necesita recuperar.

Necesita actividades informativas, hipótesis de diagnóstico y continuidad con el problema original.

### USR-04 — Estudiante que utiliza intensivamente inteligencia artificial

Puede producir materiales de alta calidad y necesita reconocer qué parte de los resultados comprende, puede reconstruir o sabe utilizar.

Necesita control de asistencia, comparación de aportaciones y oportunidades de actuación independiente.

### USR-05 — Estudiante que desarrolla proyectos

Integra conocimientos de distintas asignaturas.

Necesita recuperar fundamentos, vincular decisiones con materiales y reconocer qué capacidades adicionales requiere su proyecto.

### USR-06 — Estudiante que inicia una investigación

Posee preguntas personales, hipótesis incompletas y fuentes cuya relación todavía desconoce.

Necesita organizar antecedentes, conservar objeciones, comparar interpretaciones y reconocer problemas abiertos.

### USR-07 — Estudiante que retoma una formación anterior

Necesita recuperar conocimientos adquiridos meses o años atrás.

Desea distinguir qué conserva, qué puede recuperar rápidamente y qué requiere una revisión más profunda.

### USR-08 — Estudiante con recursos limitados

Dispone de condiciones variables de conectividad, capacidad de procesamiento y presupuesto.

Necesita acceso a sus materiales, funcionamiento local y mecanismos transparentes de utilización de recursos externos.

## 4. Perfiles secundarios

### Personas colaboradoras

Podrán participar en revisiones, proyectos, explicaciones compartidas y grupos de estudio dentro de los permisos concedidos.

### Docentes

Podrán contribuir mediante materiales, recomendaciones, actividades y revisiones cuando exista una modalidad de colaboración adecuada.

### Investigadores

Podrán participar en estudios sobre las capacidades del producto mediante procedimientos de autorización y tratamiento de información apropiados.

### Instituciones

Podrán proporcionar acceso, recursos o contextos académicos.

La participación institucional deberá mantener delimitado el espacio personal del estudiante.

### Responsables de mantenimiento

Necesitarán mecanismos para distribuir, actualizar, recuperar y diagnosticar el sistema sin obtener acceso general e injustificado a materiales personales.

## 5. Participantes tecnológicos externos

Se consideran posibles participantes externos:

- Proveedores de inteligencia artificial.
- Servicios de almacenamiento.
- Sistemas de identidad.
- Herramientas de conversión.
- Repositorios.
- Plataformas académicas.
- Servicios de pago.
- Aplicaciones científicas.

Su participación dependerá de las integraciones adoptadas.

Los permisos y consecuencias deberán delimitarse dentro de cada interacción.

## 6. Contextos de utilización

### Sesión prolongada

El estudiante dispone de varias horas para elaborar un cuaderno o desarrollar un problema.

La continuidad, navegación y recuperación de materiales adquieren especial importancia.

### Sesión breve

El estudiante dispone de pocos minutos para recuperar una idea o registrar una pregunta.

La plataforma deberá permitir comenzar sin una preparación administrativa extensa.

### Sesión interrumpida

La persona debe abandonar una actividad antes de finalizarla.

Necesita recuperar posteriormente el punto de trabajo, la pregunta original y sus antecedentes.

### Sesión sin conexión

El estudiante necesita consultar, editar o comparar materiales sin acceso a servicios externos.

### Sesión con asistencia

La persona desea utilizar herramientas de IA dentro de una actividad intelectual.

Necesita controlar el alcance de la intervención.

### Sesión de comprobación

El estudiante desea identificar lo que puede realizar bajo determinadas restricciones de asistencia.

### Sesión exploratoria

La persona desea investigar libremente una pregunta sin necesidad de completar una ruta o evaluación.

## 7. Consideraciones de accesibilidad

Se deberán considerar diferencias de interacción relacionadas con:

- Utilización de teclado.
- Dispositivos apuntadores.
- Lápiz digital.
- Tamaño de pantalla.
- Lectura y contraste.
- Expresión escrita.
- Comunicación oral.
- Necesidades sensoriales.
- Tiempo necesario para completar una actividad.

La primera entrega deberá evitar introducir barreras innecesarias en los recorridos fundamentales.

Las modalidades adicionales se desarrollarán conforme a los requisitos y capacidades disponibles.

## 8. Conflictos entre intereses

| Interés de un participante | Posible conflicto |
|---|---|
| Estudiante que desea privacidad | Institución interesada en observar el progreso. |
| Estudiante que desea asistencia completa | Objetivo de practicar una capacidad independiente. |
| Proveedor interesado en procesamiento remoto | Necesidad de control y minimización de información. |
| Producto interesado en utilización recurrente | Interés del estudiante por desarrollar autonomía. |
| Equipo interesado en una entrega rápida | Necesidad de preservar integridad e historial. |
| Colaborador interesado en un proyecto compartido | Existencia de materiales privados vinculados. |

Los conflictos deberán resolverse mediante los principios y procedimientos de gobierno aplicables.

<!-- FIN DE ARCHIVO 02_REQUIREMENTS/STAKEHOLDERS_AND_USERS.md -->

---

Original [02_REQUIREMENTS/USER_NEEDS.md](../../02_REQUIREMENTS/USER_NEEDS.md)

<!-- INICIO DE ARCHIVO 02_REQUIREMENTS/USER_NEEDS.md -->

# Necesidades del estudiante

## 1. Propósito

Este documento conserva las necesidades que motivan las capacidades de U-MindFlow.

Las formulaciones en primera persona representan situaciones hipotéticas utilizadas para diseñar el producto.

Se mantiene deliberadamente la voz del estudiante para facilitar que los participantes del proyecto puedan examinar el valor de las soluciones desde su perspectiva.

## 2. Orientación

### NEED-001 — Encontrar un punto de partida

Necesito comenzar a aprender un tema aunque todavía desconozca cómo se organiza, qué vocabulario utiliza y cuáles son sus fundamentos.

### NEED-002 — Comprender la estructura de un dominio

Necesito reconocer las grandes divisiones de aquello que estudio y comprender qué relaciones existen entre ellas.

### NEED-003 — Elegir mi profundidad

Necesito decidir qué quiero ser capaz de hacer y hasta dónde deseo estudiar cada contenido.

### NEED-004 — Reconocer los fundamentos pertinentes

Necesito diferenciar los conocimientos indispensables para mi objetivo de aquellos que únicamente facilitarían el recorrido.

### NEED-005 — Decidir qué postergar

Necesito poder decidir conscientemente qué conocimientos quedarán fuera de mis prioridades actuales.

## 3. Construcción

### NEED-006 — Organizar mi conocimiento

Necesito construir organizaciones que respondan a mis objetivos y que pueda modificar conforme aprenda.

### NEED-007 — Aprender a estructurar

Necesito comprender cómo se construye una organización y desarrollar la capacidad de hacerlo en otros dominios.

### NEED-008 — Incorporar materiales existentes

Necesito aprovechar mis documentos, apuntes, conversaciones, ejercicios y recursos anteriores.

### NEED-009 — Elaborar un cuaderno científico

Necesito representar explicaciones, fórmulas, procedimientos, imágenes, referencias y resultados dentro de un espacio coherente.

### NEED-010 — Reconocer la procedencia

Necesito distinguir qué ideas son propias, cuáles proceden de fuentes externas y cuáles han sido generadas o modificadas mediante inteligencia artificial.

## 4. Integración e historia

### NEED-011 — Integrar aportaciones sucesivas

Necesito combinar explicaciones conservando las contribuciones que considero valiosas y corrigiendo únicamente los aspectos necesarios.

### NEED-012 — Comprender las modificaciones

Necesito identificar qué se añadió, eliminó, sustituyó o reorganizó.

### NEED-013 — Recuperar versiones anteriores

Necesito regresar a interpretaciones y materiales anteriores sin perder innecesariamente el trabajo posterior.

### NEED-014 — Conservar alternativas

Necesito explorar explicaciones, estructuras o procedimientos diferentes antes de elegir una posición.

### NEED-015 — Examinar consecuencias

Necesito identificar qué otros materiales podrían verse afectados cuando descubro que una idea anterior era incorrecta.

### NEED-016 — Reconstruir decisiones

Necesito recordar por qué adopté una explicación, seleccioné una estructura o abandoné una alternativa.

## 5. Comprensión y capacidades

### NEED-017 — Reconocer qué puedo hacer

Necesito distinguir entre aquello que he leído, aquello que puedo explicar y aquello que puedo utilizar satisfactoriamente.

### NEED-018 — Comprobar mi entendimiento

Necesito enfrentarme a actividades que permitan examinar mis interpretaciones y sus límites.

### NEED-019 — Localizar mis dificultades

Necesito identificar qué fundamento, procedimiento o interpretación podría explicar una dificultad.

### NEED-020 — Reparar una dificultad y continuar

Necesito revisar un conocimiento específico y regresar al problema que estaba intentando resolver.

### NEED-021 — Conservar mis errores

Necesito poder examinar mis equivocaciones sin convertirlas en una clasificación permanente de mis capacidades.

### NEED-022 — Contrastar mi confianza

Necesito reconocer cuándo sobreestimo o subestimo lo que puedo realizar.

### NEED-023 — Evaluar mi capacidad de transferencia

Necesito comprobar si puedo utilizar conocimientos anteriores cuando cambian el problema, la representación o el contexto.

### NEED-024 — Recuperar conocimientos

Necesito decidir qué conocimientos anteriores conviene revisar y comprobar cuáles continúo utilizando adecuadamente.

## 6. Asistencia y autonomía

### NEED-025 — Controlar la asistencia

Necesito decidir si deseo una pregunta orientadora, una pista, una revisión crítica o una explicación completa.

### NEED-026 — Reconocer mi contribución

Necesito identificar qué parte de una actividad he realizado y qué apoyos han participado.

### NEED-027 — Cuestionar la inteligencia artificial

Necesito rechazar, corregir y discutir las propuestas automáticas cuando encuentre razones para hacerlo.

### NEED-028 — Desarrollar autonomía

Necesito mejorar mi capacidad de dirigir el aprendizaje y seleccionar estrategias pertinentes.

### NEED-029 — Evitar trabajo administrativo innecesario

Necesito que la plataforma conserve información como consecuencia natural de estudiar y reduzca las operaciones instrumentales repetitivas.

## 7. Exploración y proyección

### NEED-030 — Formular y conservar preguntas

Necesito registrar inquietudes incluso cuando todavía desconozca cómo abordarlas.

### NEED-031 — Recuperar preguntas anteriores

Necesito reconocer cuándo cuento con nuevos fundamentos para investigar una pregunta abandonada.

### NEED-032 — Descubrir conexiones

Necesito identificar relaciones entre conocimientos que he estudiado en contextos diferentes.

### NEED-033 — Reconocer posibilidades

Necesito descubrir qué podría construir, comprender o investigar con las capacidades que ya poseo.

### NEED-034 — Explorar alternativas futuras

Necesito comparar recorridos y reconocer qué decisiones mantendrían abiertas varias posibilidades.

### NEED-035 — Conservar mi evolución intelectual

Necesito observar cómo han cambiado mis ideas, capacidades, intereses y objetivos durante períodos prolongados.

## 8. Vida académica

### NEED-036 — Reanudar mi trabajo

Necesito recuperar el contexto de una actividad después de una interrupción.

### NEED-037 — Administrar el tiempo disponible

Necesito decidir qué actividad resulta conveniente cuando dispongo de un tiempo limitado.

### NEED-038 — Aprender de evaluaciones anteriores

Necesito examinar mis errores y reconocer qué conocimientos conviene recuperar después de una evaluación académica.

### NEED-039 — Preparar una nueva etapa

Necesito identificar fundamentos relevantes antes de comenzar un nuevo curso, proyecto o investigación.

## 9. Colaboración

### NEED-040 — Compartir conocimiento selectivamente

Necesito decidir qué parte de mis materiales puedo proporcionar a otras personas.

### NEED-041 — Recibir revisiones

Necesito recibir observaciones sobre afirmaciones, procedimientos y relaciones concretas.

### NEED-042 — Comprender proyectos colectivos

Necesito identificar qué aspectos de un proyecto grupal puedo explicar y cuáles necesito revisar individualmente.

### NEED-043 — Aprender de recorridos ajenos

Necesito poder adaptar organizaciones y experiencias de otras personas a mis conocimientos y objetivos.

## 10. Control y continuidad

### NEED-044 — Conservar mi privacidad

Necesito controlar el acceso a mis preguntas, dificultades, errores, materiales y conversaciones.

### NEED-045 — Mantener acceso a mi trabajo

Necesito recuperar y utilizar mis materiales incluso cuando cambie de proveedor, dispositivo o modalidad de suscripción.

### NEED-046 — Trabajar con conectividad limitada

Necesito consultar y modificar mis materiales cuando no disponga de conexión a servicios externos.

### NEED-047 — Comprender los costes

Necesito conocer las consecuencias económicas de las operaciones que utilizan recursos externos.

### NEED-048 — Conservar libertad de exploración

Necesito aprender por curiosidad sin que toda actividad se convierta en una evaluación, una obligación o una fuente de presión.

## 11. Estado de validación

Las necesidades anteriores proceden de las motivaciones del proyecto y de escenarios hipotéticos.

Su prioridad empírica permanece pendiente de contraste.

Las primeras investigaciones deberán identificar qué problemas aparecen efectivamente, qué alternativas utilizan los estudiantes y qué resultados justificarían adoptar U-MindFlow.

<!-- FIN DE ARCHIVO 02_REQUIREMENTS/USER_NEEDS.md -->

---

Original [02_REQUIREMENTS/constraints/PRODUCT_CONSTRAINTS.md](../../02_REQUIREMENTS/constraints/PRODUCT_CONSTRAINTS.md)

<!-- INICIO DE ARCHIVO 02_REQUIREMENTS/constraints/PRODUCT_CONSTRAINTS.md -->

# Restricciones del producto

## 1. Propósito

Este documento identifica condiciones que delimitan los comportamientos admisibles de U-MindFlow.

Las restricciones proceden del mandato, los fundamentos y las decisiones de alcance.

Deberán distinguirse de las preferencias tecnológicas y de las limitaciones temporales de una entrega.

## 2. Restricciones de identidad y conocimiento

| ID | Restricción |
|---|---|
| CST-001 | La identidad duradera de un elemento no dependerá exclusivamente de su nombre. |
| CST-002 | La ubicación de un elemento deberá distinguirse de su identidad cuando pueda cambiar independientemente. |
| CST-003 | La pertenencia a un curso no establecerá automáticamente una capacidad personal. |
| CST-004 | Una coincidencia terminológica no establecerá automáticamente equivalencia conceptual. |
| CST-005 | Una relación de secuencia no establecerá automáticamente una dependencia lógica. |
| CST-006 | Las relaciones sugeridas deberán distinguirse de las aceptadas. |
| CST-007 | La representación general de un dominio deberá distinguirse de la información disponible sobre el estudiante. |

## 3. Restricciones de historia

| ID | Restricción |
|---|---|
| CST-008 | Una modificación documental no modificará automáticamente una valoración educativa. |
| CST-009 | Una actividad podrá proporcionar evidencia sin modificar el cuaderno. |
| CST-010 | La revisión de una evaluación no alterará la actuación original. |
| CST-011 | Una reorganización no deberá romper silenciosamente referencias históricas vigentes. |
| CST-012 | Una integración no deberá eliminar antecedentes confirmados sin una operación de eliminación identificable. |
| CST-013 | Un resultado basado en una revisión anterior no podrá reemplazar silenciosamente una revisión posterior. |
| CST-014 | Las consecuencias potenciales de una modificación deberán distinguirse de errores confirmados. |
| CST-015 | Una clasificación retrospectiva deberá poder distinguirse de una organización existente históricamente. |

## 4. Restricciones educativas

| ID | Restricción |
|---|---|
| CST-016 | La ausencia de evidencia no será equivalente a una demostración de incapacidad. |
| CST-017 | Una actividad sin respuesta no se clasificará automáticamente como una respuesta incorrecta. |
| CST-018 | El tiempo transcurrido no determinará por sí solo el olvido de una capacidad. |
| CST-019 | La ausencia de asistencia interna registrada no establecerá independencia absoluta. |
| CST-020 | Una solicitud de ayuda no determinará automáticamente una reducción de autonomía. |
| CST-021 | Una recomendación no establecerá que la persona posee todas las capacidades necesarias para completarla. |
| CST-022 | Una valoración automática no se presentará como certificación institucional. |
| CST-023 | Una sugerencia de diagnóstico deberá conservar su carácter revisable. |
| CST-024 | El sistema deberá admitir incertidumbre cuando falte información suficiente. |
| CST-025 | La cantidad de documentos o conexiones no constituirá por sí sola una medida de aprendizaje. |

## 5. Restricciones de inteligencia artificial

| ID | Restricción |
|---|---|
| CST-026 | Una propuesta de IA deberá distinguirse del contenido confirmado. |
| CST-027 | La IA no obtendrá autoridad general para modificar materiales personales por el hecho de analizarlos. |
| CST-028 | El contenido de una fuente no determinará por sí mismo los permisos de una intervención. |
| CST-029 | Los formatos particulares de un proveedor no deberán establecer el único formato de conservación de los materiales principales. |
| CST-030 | La indisponibilidad de IA deberá mantener operativas las capacidades locales independientes. |
| CST-031 | La plataforma deberá evitar presentar como fuente examinada un material cuyo procesamiento haya fallado. |
| CST-032 | Una relación generada automáticamente deberá poder cuestionarse. |

## 6. Restricciones económicas y de control

| ID | Restricción |
|---|---|
| CST-033 | El saldo económico no modificará directamente una valoración de aprendizaje. |
| CST-034 | La utilización de créditos no constituirá una demostración de esfuerzo. |
| CST-035 | El acceso institucional no concederá autoridad automática sobre el historial personal. |
| CST-036 | La compartición de un material no deberá conceder acceso implícito a todos sus antecedentes privados. |
| CST-037 | Las modificaciones de modalidad comercial deberán considerar la continuidad de acceso a los materiales propios. |
| CST-038 | La exportación deberá comunicar limitaciones relevantes sobre la información recuperable. |

## 7. Restricciones de la primera entrega

### CST-039 — Tiempo disponible

La primera entrega se planificará sobre un horizonte aproximado de un mes.

El alcance deberá revisarse según los recursos reales del equipo.

### CST-040 — Integración temprana

Los componentes prioritarios deberán poder integrarse progresivamente sin esperar a que todos estén terminados.

### CST-041 — Dependencias externas

La primera demostración deberá disponer de un recorrido local que conserve valor incluso ante una indisponibilidad temporal del proveedor de IA.

### CST-042 — Alcance disciplinario

Se utilizarán inicialmente ejemplos de Matemáticas, Señales y Sistemas o Telecomunicaciones.

El conjunto podrá reducirse a una situación principal suficientemente desarrollada.

### CST-043 — Restricción de complejidad

Las capacidades futuras no justificarán por sí solas la implementación anticipada de toda su infraestructura.

## 8. Revisión

Las restricciones fundacionales deberán modificarse siguiendo el procedimiento de gobierno.

Las restricciones temporales de una entrega podrán revisarse dentro del proceso de planificación correspondiente.

<!-- FIN DE ARCHIVO 02_REQUIREMENTS/constraints/PRODUCT_CONSTRAINTS.md -->

---

Original [02_REQUIREMENTS/functional/ARTIFICIAL_INTELLIGENCE.md](../../02_REQUIREMENTS/functional/ARTIFICIAL_INTELLIGENCE.md)

<!-- INICIO DE ARCHIVO 02_REQUIREMENTS/functional/ARTIFICIAL_INTELLIGENCE.md -->

# Requisitos funcionales de inteligencia artificial

## 1. Propósito

La inteligencia artificial podrá intervenir como instrumento de construcción, explicación, revisión, exploración y evaluación.

El producto deberá conservar la posibilidad de utilizar proveedores y mecanismos diferentes según la capacidad requerida.

La participación de una IA deberá poder distinguirse de la actuación del estudiante cuando esa diferencia sea relevante.

**Orientación de uso.** DEC-0019 y DEC-0020 sitúan la asistencia en la actividad del estudiante. Los [recorridos del mentor](../../04_DESIGN/CONVERSATIONAL_MENTOR.md) ilustran cómo aprovechar una selección, graduar la ayuda y alternar voz y chat. La conversación continua queda pendiente de diseño técnico y verificación. Siguen vigentes los límites de contexto y autorización de [REQ-0304 a REQ-0307](../../02_REQUIREMENTS/functional/SCIENTIFIC_WORKSPACE.md).

## 2. Contexto de intervención

| ID | Prioridad | Requisito |
|---|---|---|
| REQ-0198 | P0 | El estudiante deberá poder solicitar asistencia sobre contenido seleccionado. |
| REQ-0199 | P0 | El sistema deberá identificar la revisión utilizada como contexto para una intervención de edición. |
| REQ-0200 | P0 | El contenido remitido a un procesamiento externo deberá limitarse al alcance autorizado. |
| REQ-0201 | P0 | El estudiante deberá poder conocer qué materiales participan en una operación externa relevante. |
| REQ-0202 | P1 | El estudiante deberá poder seleccionar varias fuentes como contexto. |
| REQ-0203 | P1 | El sistema deberá informar cuando una fuente solicitada no haya podido incorporarse. |
| REQ-0204 | P2 | El sistema deberá permitir incorporar antecedentes históricos seleccionados como contexto. |
| REQ-0205 | P2 | El estudiante deberá poder excluir explícitamente determinados materiales de una intervención. |

## 3. Generación y explicación

| ID | Prioridad | Requisito |
|---|---|---|
| REQ-0206 | P0 | El sistema deberá permitir solicitar una explicación relacionada con el contenido seleccionado. |
| REQ-0207 | P0 | El estudiante deberá poder solicitar una modificación concreta de un fragmento. |
| REQ-0208 | P0 | Las modificaciones propuestas deberán presentarse de forma revisable. |
| REQ-0209 | P0 | El estudiante deberá poder rechazar una propuesta sin modificar el material original. |
| REQ-0210 | P1 | El estudiante deberá poder solicitar un índice inicial a partir de un objetivo. |
| REQ-0211 | P1 | El estudiante deberá poder solicitar una estructura basada en fuentes seleccionadas. |
| REQ-0212 | P1 | El sistema deberá permitir solicitar una explicación alternativa. |
| REQ-0213 | P1 | El estudiante deberá poder solicitar una revisión crítica de una explicación. |
| REQ-0214 | P2 | El sistema deberá permitir comparar varias organizaciones propuestas. |
| REQ-0215 | P2 | El sistema deberá facilitar la identificación de afirmaciones cuya referencia requiere comprobación. |

## 4. Asistencia educativa

| ID | Prioridad | Requisito |
|---|---|---|
| REQ-0216 | P0 | El sistema deberá permitir solicitar una pista sobre una actividad. |
| REQ-0217 | P0 | El sistema deberá distinguir una pista de una solicitud explícita de solución completa. |
| REQ-0218 | P0 | El estudiante deberá poder iniciar una comprobación sin recibir previamente una solución. |
| REQ-0219 | P0 | Las intervenciones durante una actividad deberán conservarse dentro del contexto conocido de asistencia. |
| REQ-0220 | P0 | El sistema deberá permitir solicitar una valoración sobre una respuesta. |
| REQ-0221 | P1 | La plataforma deberá permitir seleccionar modalidades de asistencia. |
| REQ-0222 | P1 | El sistema deberá permitir solicitar una pregunta orientadora. |
| REQ-0223 | P1 | El sistema deberá permitir solicitar una revisión de errores potenciales. |
| REQ-0224 | P2 | La plataforma deberá poder desarrollar una interacción de enseñanza en la que el estudiante explique un contenido. |
| REQ-0225 | P2 | El sistema deberá permitir simular una sustentación mediante preguntas relacionadas. |

## 5. Relaciones y conocimiento

| ID | Prioridad | Requisito |
|---|---|---|
| REQ-0226 | P1 | El sistema deberá poder sugerir relaciones entre contenidos seleccionados. |
| REQ-0227 | P1 | La sugerencia deberá incluir una explicación de su fundamento. |
| REQ-0228 | P1 | El sistema deberá distinguir una relación sugerida de una relación aceptada. |
| REQ-0229 | P1 | El estudiante deberá poder rechazar o modificar una relación sugerida. |
| REQ-0230 | P2 | La plataforma deberá facilitar la identificación de contradicciones conceptuales potenciales. |
| REQ-0231 | P2 | La plataforma deberá poder sugerir fundamentos relacionados con una dificultad. |
| REQ-0232 | P2 | La plataforma deberá poder identificar preguntas relacionadas con materiales nuevos. |

## 6. Control y recuperación

| ID | Prioridad | Requisito |
|---|---|---|
| REQ-0233 | P0 | El estudiante deberá poder cancelar una intervención remota cuando el mecanismo lo permita. |
| REQ-0234 | P0 | Una respuesta recibida después de una cancelación no deberá modificar automáticamente el documento. |
| REQ-0235 | P0 | El sistema deberá informar sobre fallos del proveedor sin perder el contenido local. |
| REQ-0236 | P0 | La aplicación deberá permanecer utilizable para operaciones locales cuando falle el procesamiento remoto. |
| REQ-0237 | P0 | El sistema deberá rechazar o contener resultados incompatibles con el contrato de la operación solicitada. |
| REQ-0238 | P1 | El estudiante deberá poder repetir una solicitud fallida mediante una operación explícita. |
| REQ-0239 | P2 | El sistema deberá permitir consultar intervenciones anteriores dentro del alcance de conservación establecido. |

## 7. Sustitución de proveedores

| ID | Prioridad | Requisito |
|---|---|---|
| REQ-0240 | P0 | El contenido canónico de los cuadernos y revisiones deberá conservar independencia respecto de las respuestas originales de un proveedor. |
| REQ-0241 | P0 | La intervención deberá poder identificar el proveedor o mecanismo utilizado cuando resulte relevante para su interpretación. |
| REQ-0242 | P1 | El sistema deberá distinguir las capacidades disponibles de cada proveedor configurado. |
| REQ-0243 | P2 | La plataforma deberá permitir sustituir proveedores sin exigir la reconstrucción de todos los materiales personales. |
| REQ-0244 | P2 | El sistema deberá comunicar diferencias de capacidad que afecten una actividad solicitada. |
| REQ-0245 | P2 | Las evaluaciones anteriores deberán conservar sus antecedentes aunque el proveedor haya sido sustituido. |

## 8. Límites de actuación

La IA no deberá adquirir automáticamente autoridad para:

- Sustituir materiales personales sin la intervención o autorización correspondiente.
- Modificar retrospectivamente una actuación.
- Eliminar evidencias.
- Alterar el saldo económico.
- Cambiar permisos.
- Publicar materiales.
- Declarar una certificación institucional.
- Atribuir una capacidad sin indicar sus fundamentos.

Los mecanismos de automatización posteriores deberán definir explícitamente el alcance de las operaciones delegadas.

## 9. Criterios de aceptación

### AC-AI-001 — Contexto delimitado

Seleccionar una sección para revisión no deberá incorporar indiscriminadamente todos los materiales del espacio personal.

### AC-AI-002 — Propuesta

Una respuesta de edición queda disponible para examen antes de incorporarse al documento vigente.

### AC-AI-003 — Fallo externo

Ante un fallo del proveedor, el contenido del estudiante permanece disponible.

### AC-AI-004 — Resultado tardío

Una respuesta recibida después de que el estudiante modifique el documento deberá tratarse como una propuesta basada en un antecedente anterior.

### AC-AI-005 — Independencia

El estudiante puede continuar editando, guardando, comparando y consultando materiales locales cuando la IA se encuentre desactivada.

### AC-AI-006 — Resultado injustificado

Si el mecanismo de evaluación carece de información suficiente, deberá existir una salida que permita expresar esa limitación.

<!-- FIN DE ARCHIVO 02_REQUIREMENTS/functional/ARTIFICIAL_INTELLIGENCE.md -->

---

Original [02_REQUIREMENTS/functional/EXPLORATION_AND_COLLABORATION.md](../../02_REQUIREMENTS/functional/EXPLORATION_AND_COLLABORATION.md)

<!-- INICIO DE ARCHIVO 02_REQUIREMENTS/functional/EXPLORATION_AND_COLLABORATION.md -->

# Requisitos de exploración, proyección y colaboración

## 1. Preguntas

| ID | Prioridad | Requisito |
|---|---|---|
| REQ-0246 | P0 | El estudiante deberá poder registrar una pregunta. |
| REQ-0247 | P0 | Una pregunta podrá conservarse sin disponer de una respuesta. |
| REQ-0248 | P0 | El estudiante deberá poder consultar, modificar y recuperar sus preguntas. |
| REQ-0249 | P0 | El sistema deberá permitir relacionar una pregunta con un material. |
| REQ-0250 | P1 | El estudiante deberá poder distinguir preguntas abiertas, resueltas y postergadas. |
| REQ-0251 | P1 | El estudiante deberá poder conservar intentos de respuesta. |
| REQ-0252 | P2 | El sistema deberá permitir relacionar preguntas derivadas. |
| REQ-0253 | P2 | El estudiante deberá poder recuperar formulaciones anteriores. |
| REQ-0254 | P2 | La plataforma deberá poder sugerir preguntas anteriores relacionadas con nuevos materiales. |

## 2. Exploración

| ID | Prioridad | Requisito |
|---|---|---|
| REQ-0255 | P1 | El estudiante deberá poder explorar elementos mediante relaciones registradas. |
| REQ-0256 | P1 | El estudiante deberá poder consultar qué conocimientos relacionados aparecen en distintos cursos. |
| REQ-0257 | P2 | La plataforma deberá permitir identificar elementos sin relaciones conocidas. |
| REQ-0258 | P2 | El sistema deberá facilitar la comparación de explicaciones sobre un mismo problema. |
| REQ-0259 | P2 | El estudiante deberá poder explorar conocimientos sin activar una evaluación. |
| REQ-0260 | P2 | El estudiante deberá poder limitar el horizonte de exploración visible. |
| REQ-0261 | P2 | El sistema deberá distinguir conocimientos pendientes de aquellos deliberadamente excluidos por el usuario. |

## 3. Proyectos y posibilidades

| ID | Prioridad | Requisito |
|---|---|---|
| REQ-0262 | P1 | El estudiante deberá poder vincular materiales existentes con un proyecto. |
| REQ-0263 | P1 | El estudiante deberá poder identificar fundamentos relacionados con un objetivo. |
| REQ-0264 | P2 | La plataforma deberá poder sugerir proyectos relacionados con conocimientos e intereses seleccionados. |
| REQ-0265 | P2 | Las recomendaciones deberán indicar los fundamentos conocidos que las motivan. |
| REQ-0266 | P2 | Las recomendaciones deberán distinguir restricciones educativas y restricciones externas. |
| REQ-0267 | P2 | El estudiante deberá poder comparar objetivos mediante fundamentos compartidos y requisitos adicionales. |
| REQ-0268 | P2 | La plataforma deberá permitir conservar itinerarios alternativos. |
| REQ-0269 | P3 | El sistema podrá estudiar mecanismos para identificar conocimientos cuya adquisición amplíe varias posibilidades futuras. |

## 4. Continuidad académica

| ID | Prioridad | Requisito |
|---|---|---|
| REQ-0270 | P2 | El estudiante deberá poder incorporar una planificación académica. |
| REQ-0271 | P2 | El sistema deberá facilitar la identificación de fundamentos relacionados con asignaturas futuras. |
| REQ-0272 | P2 | El estudiante deberá poder organizar actividades según el tiempo disponible. |
| REQ-0273 | P2 | La plataforma deberá permitir examinar errores de evaluaciones académicas anteriores. |
| REQ-0274 | P2 | El sistema deberá permitir seleccionar períodos para revisar la evolución de materiales y actividades. |
| REQ-0275 | P2 | El estudiante deberá poder consultar decisiones, preguntas y caminos abandonados. |

## 5. Colaboración

**Límite de alcance.** Los escenarios de intercambio de esta sección no autorizan la colaboración simultánea. Su posible reconsideración queda para después de terminar todo el resto del proyecto según [DEC-0017](../../00_GOVERNANCE/DECISION_LOG.md).

| ID | Prioridad | Requisito |
|---|---|---|
| REQ-0276 | P2 | El estudiante deberá poder compartir elementos seleccionados mediante permisos explícitos. |
| REQ-0277 | P2 | El sistema deberá permitir solicitar una revisión sobre un fragmento determinado. |
| REQ-0278 | P2 | Los comentarios deberán poder conservar su relación con el contenido revisado. |
| REQ-0279 | P2 | El autor deberá poder aceptar, rechazar o discutir una modificación propuesta por otra persona. |
| REQ-0280 | P2 | El estudiante deberá poder adaptar una ruta de aprendizaje compartida conservando su procedencia. |
| REQ-0281 | P2 | El sistema deberá permitir distinguir materiales colectivos de materiales personales. |
| REQ-0282 | P2 | El sistema deberá conservar la distinción entre contribución individual y resultado colectivo. |
| REQ-0283 | P3 | La plataforma podrá facilitar el descubrimiento voluntario de colaboradores con intereses complementarios. |
| REQ-0284 | P3 | El sistema podrá proporcionar espacios colectivos con permisos diferenciados. |

## 6. Portafolio

| ID | Prioridad | Requisito |
|---|---|---|
| REQ-0285 | P2 | El estudiante deberá poder seleccionar evidencias y materiales para elaborar un portafolio. |
| REQ-0286 | P2 | El portafolio deberá distinguir documentación, autoevaluación, revisión humana y evaluación automatizada. |
| REQ-0287 | P2 | El estudiante deberá poder excluir errores privados, borradores y conversaciones del material compartido. |
| REQ-0288 | P2 | Las afirmaciones de capacidad deberán poder remitir a los antecedentes seleccionados. |
| REQ-0289 | P3 | El sistema podrá incorporar mecanismos de acreditación externos cuando su autoridad y condiciones estén establecidas. |

## 7. Criterios de aceptación iniciales

### AC-EC-001 — Pregunta independiente

Una persona puede registrar una pregunta sin proporcionar una respuesta ni iniciar un curso adicional.

### AC-EC-002 — Recuperación

Después de cerrar la aplicación, la pregunta y sus referencias confirmadas permanecen disponibles.

### AC-EC-003 — Relación

Una pregunta vinculada con un material continúa siendo identificable después de trasladar el material dentro de una estructura compatible.

### AC-EC-004 — Recomendación

Cuando una posibilidad se presenta a partir de elementos relacionados, deberán poder identificarse los fundamentos que motivaron la sugerencia.

<!-- FIN DE ARCHIVO 02_REQUIREMENTS/functional/EXPLORATION_AND_COLLABORATION.md -->

---

Original [02_REQUIREMENTS/functional/LEARNING_AND_ASSESSMENT.md](../../02_REQUIREMENTS/functional/LEARNING_AND_ASSESSMENT.md)

<!-- INICIO DE ARCHIVO 02_REQUIREMENTS/functional/LEARNING_AND_ASSESSMENT.md -->

# Requisitos funcionales de aprendizaje y evaluación

## 1. Objetivos y profundidad

| ID | Prioridad | Requisito |
|---|---|---|
| REQ-0131 | P1 | El estudiante deberá poder establecer un objetivo de aprendizaje. |
| REQ-0132 | P1 | El estudiante deberá poder indicar la profundidad o capacidad que desea desarrollar. |
| REQ-0133 | P2 | El sistema deberá permitir mantener objetivos diferentes sobre un mismo contenido. |
| REQ-0134 | P2 | El estudiante deberá poder postergar conocimientos sin clasificarlos automáticamente como deficiencias. |
| REQ-0135 | P2 | El sistema deberá conservar antecedentes de modificaciones relevantes de objetivos. |

## 2. Actividades

| ID | Prioridad | Requisito |
|---|---|---|
| REQ-0136 | P0 | El estudiante deberá poder iniciar una actividad vinculada con un contenido del cuaderno. |
| REQ-0137 | P0 | El sistema deberá conservar el enunciado utilizado. |
| REQ-0138 | P0 | El estudiante deberá poder introducir una respuesta. |
| REQ-0139 | P0 | El sistema deberá distinguir una respuesta enviada de una actividad sin respuesta. |
| REQ-0140 | P0 | El estudiante deberá poder iniciar una actividad sin solicitar asistencia inmediata. |
| REQ-0141 | P0 | El estudiante deberá poder solicitar una ayuda durante la actividad. |
| REQ-0142 | P0 | El sistema deberá conservar las intervenciones internas conocidas. |
| REQ-0143 | P0 | El estudiante deberá poder consultar sus actuaciones anteriores. |
| REQ-0144 | P1 | El estudiante deberá poder conservar un intento parcial. |
| REQ-0145 | P1 | El sistema deberá permitir comparar intentos sobre una actividad. |
| REQ-0146 | P1 | El estudiante deberá poder registrar su confianza antes de una actividad. |
| REQ-0147 | P1 | El sistema deberá permitir utilizar una variante de un problema anterior. |
| REQ-0148 | P2 | El estudiante deberá poder seleccionar distintas modalidades de comprobación. |

## 3. Evidencia

| ID | Prioridad | Requisito |
|---|---|---|
| REQ-0149 | P0 | Cada actuación conservada deberá poder vincularse con su tarea correspondiente. |
| REQ-0150 | P0 | El sistema deberá identificar el momento de la actuación y su registro cuando sean distintos y conocidos. |
| REQ-0151 | P0 | El sistema deberá conservar la relación entre actividad y contenido examinado. |
| REQ-0152 | P0 | La incorporación de contenido al cuaderno no deberá generar por sí sola evidencia de comprensión. |
| REQ-0153 | P0 | El sistema deberá distinguir el resultado documental de una actividad de la interpretación educativa correspondiente. |
| REQ-0154 | P1 | El estudiante deberá poder registrar una actuación producida fuera del sistema con su procedencia. |
| REQ-0155 | P1 | El sistema deberá permitir asociar una actuación relevante con el rechazo fundamentado de una propuesta de IA. |
| REQ-0156 | P2 | El sistema deberá conservar relaciones entre evidencias que proceden de un mismo antecedente cuando puedan identificarse. |
| REQ-0157 | P2 | El estudiante deberá poder revisar los materiales y antecedentes utilizados para interpretar una actividad. |

## 4. Valoración

| ID | Prioridad | Requisito |
|---|---|---|
| REQ-0158 | P0 | El sistema deberá identificar qué capacidad se intenta examinar mediante una valoración. |
| REQ-0159 | P0 | La plataforma deberá proporcionar una valoración delimitada dentro de las actividades admitidas. |
| REQ-0160 | P0 | La valoración deberá incluir una justificación vinculada con la respuesta. |
| REQ-0161 | P0 | El sistema deberá identificar la procedencia de la valoración. |
| REQ-0162 | P0 | La valoración deberá poder distinguirse de la respuesta original. |
| REQ-0163 | P0 | El sistema deberá admitir un resultado indeterminado o información insuficiente. |
| REQ-0164 | P1 | El estudiante deberá poder cuestionar una valoración y proporcionar una justificación. |
| REQ-0165 | P1 | El sistema deberá permitir una valoración posterior sin modificar la actuación original. |
| REQ-0166 | P2 | El sistema deberá identificar versiones de criterios y evaluadores. |
| REQ-0167 | P2 | El sistema deberá permitir conservar valoraciones contradictorias. |
| REQ-0168 | P2 | El estudiante deberá poder acceder a perfiles multidimensionales de capacidades. |
| REQ-0169 | P3 | El sistema podrá incorporar modelos cuantitativos validados dentro de alcances explícitos. |

## 5. Diagnóstico y recuperación

| ID | Prioridad | Requisito |
|---|---|---|
| REQ-0170 | P0 | El estudiante deberá poder solicitar una revisión de una dificultad concreta. |
| REQ-0171 | P0 | El sistema deberá poder presentar hipótesis diferenciadas sobre el origen de una dificultad. |
| REQ-0172 | P0 | La plataforma deberá distinguir una hipótesis de diagnóstico de una causa confirmada. |
| REQ-0173 | P0 | El estudiante deberá poder acceder desde una dificultad a un fundamento relacionado. |
| REQ-0174 | P0 | El sistema deberá permitir regresar al intento original después de revisar un fundamento. |
| REQ-0175 | P0 | La plataforma deberá poder proponer actividades que permitan distinguir hipótesis alternativas. |
| REQ-0176 | P2 | El sistema deberá facilitar la identificación de errores recurrentes. |
| REQ-0177 | P2 | El estudiante deberá poder consultar una colección privada de errores y correcciones. |

## 6. Retención y continuidad

| ID | Prioridad | Requisito |
|---|---|---|
| REQ-0178 | P2 | El sistema deberá permitir identificar capacidades cuya última comprobación pertenece a un período anterior. |
| REQ-0179 | P2 | El estudiante deberá poder establecer políticas personales de mantenimiento de conocimientos. |
| REQ-0180 | P2 | La plataforma deberá permitir comprobaciones diferidas. |
| REQ-0181 | P2 | El sistema deberá evitar interpretar automáticamente el tiempo transcurrido como pérdida de conocimiento. |
| REQ-0182 | P2 | La plataforma deberá conservar resultados anteriores aunque aparezcan observaciones posteriores desfavorables. |
| REQ-0183 | P2 | El estudiante deberá poder identificar conocimientos que consiguió recuperar después de una revisión. |

## 7. Modalidades especializadas

| ID | Prioridad | Requisito |
|---|---|---|
| REQ-0184 | P2 | El estudiante deberá poder realizar explicaciones libres. |
| REQ-0185 | P2 | El sistema deberá permitir actividades de reconstrucción de razonamientos. |
| REQ-0186 | P2 | El sistema deberá permitir actividades de construcción de contraejemplos. |
| REQ-0187 | P2 | El estudiante deberá poder realizar actividades de cambio de representación. |
| REQ-0188 | P2 | El estudiante deberá poder desarrollar una actividad de enseñanza. |
| REQ-0189 | P2 | La plataforma deberá permitir explicaciones orales mediante medios compatibles. |
| REQ-0190 | P2 | El sistema deberá distinguir aspectos conceptuales de aspectos comunicativos cuando se evalúen explicaciones. |
| REQ-0191 | P2 | El estudiante deberá poder revisar una transcripción antes de utilizarla en valoraciones relevantes. |
| REQ-0192 | P3 | El sistema podrá incorporar evaluaciones audiovisuales especializadas después de examinar su validez. |

## 8. Incentivos

**Fuera de implementación.** Los identificadores siguientes se conservan como antecedentes. El sistema de créditos solo podrá reconsiderarse tras terminar el resto del proyecto y conforme a [DEC-0017](../../00_GOVERNANCE/DECISION_LOG.md). Ningún paso de una actividad concede créditos ni los consume.

| ID | Prioridad | Requisito |
|---|---|---|
| REQ-0193 | P3 | El sistema podrá incorporar políticas de reconocimiento de actividades productivas. |
| REQ-0194 | P2 | Cuando existan créditos, el estudiante deberá poder consultar las condiciones que determinan su utilización. |
| REQ-0195 | P2 | Cuando existan recompensas, el sistema deberá identificar las operaciones que las originan. |
| REQ-0196 | P2 | Las modificaciones del saldo económico deberán permanecer independientes de las valoraciones educativas. |
| REQ-0197 | P3 | Las políticas de incentivos deberán poder revisarse sin modificar las actuaciones originales. |

## 9. Criterios de aceptación prioritarios

### AC-LA-001 — Contenido y capacidad

Aceptar una corrección documental no genera automáticamente un resultado favorable sobre la comprensión.

### AC-LA-002 — Actividad

Una actividad finalizada conserva el enunciado, la respuesta, la asociación con el contenido y la asistencia interna conocida.

### AC-LA-003 — Ayuda posterior

Una pista solicitada después de un intento queda diferenciada temporalmente de la respuesta inicial.

### AC-LA-004 — Sin respuesta

Una actividad interrumpida sin respuesta no se registra como una respuesta incorrecta.

### AC-LA-005 — Información insuficiente

El evaluador puede indicar que la actuación disponible resulta insuficiente para formular una conclusión.

### AC-LA-006 — Fundamento de la valoración

El estudiante puede consultar qué se examinó y qué información motivó la valoración.

### AC-LA-007 — Independencia de la actuación

Un cambio del procedimiento de evaluación no modifica retroactivamente el contenido de la actuación conservada.

<!-- FIN DE ARCHIVO 02_REQUIREMENTS/functional/LEARNING_AND_ASSESSMENT.md -->

---

Original [02_REQUIREMENTS/functional/NOTEBOOK_AND_VERSIONING.md](../../02_REQUIREMENTS/functional/NOTEBOOK_AND_VERSIONING.md)

<!-- INICIO DE ARCHIVO 02_REQUIREMENTS/functional/NOTEBOOK_AND_VERSIONING.md -->

# Requisitos funcionales del cuaderno y el versionado

## 1. Propósito

El cuaderno constituye el entorno principal donde el estudiante desarrolla materiales y conserva su evolución.

El versionado deberá proporcionar medios para recuperar antecedentes, examinar modificaciones e integrar aportaciones sin exigir conocimientos previos de herramientas de desarrollo de software.

## 2. Creación y edición

| ID | Prioridad | Requisito |
|---|---|---|
| REQ-0058 | P0 | El estudiante deberá poder crear un cuaderno asociado a una colección. |
| REQ-0059 | P0 | El sistema deberá permitir escribir y modificar contenido textual. |
| REQ-0060 | P0 | El sistema deberá permitir organizar contenido mediante encabezados y bloques. |
| REQ-0061 | P0 | El estudiante deberá poder representar expresiones matemáticas mediante una notación admitida. |
| REQ-0062 | P0 | El sistema deberá permitir copiar e incorporar contenido procedente de otras herramientas. |
| REQ-0063 | P0 | El sistema deberá conservar las modificaciones confirmadas. |
| REQ-0064 | P0 | El estudiante deberá poder identificar si un cambio permanece pendiente de guardado. |
| REQ-0065 | P0 | El editor deberá permitir deshacer y rehacer operaciones ordinarias dentro del alcance admitido. |
| REQ-0066 | P1 | El sistema deberá permitir incorporar imágenes y referencias a archivos. |
| REQ-0067 | P1 | El editor deberá proporcionar una representación previa del contenido científico admitido. |
| REQ-0068 | P2 | El sistema deberá permitir anotaciones y referencias sobre documentos PDF. |
| REQ-0069 | P2 | El sistema deberá admitir diagramas y representaciones gráficas especializadas. |
| REQ-0070 | P2 | El sistema deberá permitir incorporar código fuente como contenido identificable. |

## 3. Formatos e interoperabilidad

| ID | Prioridad | Requisito |
|---|---|---|
| REQ-0071 | P0 | El sistema deberá admitir la incorporación y exportación de contenido Markdown dentro del subconjunto definido por la primera entrega. |
| REQ-0072 | P0 | El sistema deberá conservar el texto fuente de las expresiones matemáticas admitidas. |
| REQ-0073 | P1 | El estudiante deberá poder incorporar documentos Typst como materiales editables o vinculados dentro del alcance establecido. |
| REQ-0074 | P1 | El sistema deberá permitir exportar una representación legible del cuaderno. |
| REQ-0075 | P2 | El sistema deberá admitir importación y exportación especializada de LaTeX. |
| REQ-0076 | P2 | El sistema deberá admitir compilación o previsualización especializada de Typst. |
| REQ-0077 | P2 | El sistema deberá comunicar las pérdidas relevantes durante conversiones entre formatos. |
| REQ-0078 | P2 | El sistema deberá detectar modificaciones externas de materiales vinculados cuando disponga de medios para hacerlo. |

## 4. Fuentes y procedencia

| ID | Prioridad | Requisito |
|---|---|---|
| REQ-0079 | P0 | El estudiante deberá poder asociar una referencia de procedencia a un contenido. |
| REQ-0080 | P0 | El sistema deberá distinguir las aportaciones generadas mediante sus propias herramientas de IA. |
| REQ-0081 | P0 | Las propuestas incorporadas deberán conservar su relación con la intervención que las originó. |
| REQ-0082 | P1 | El estudiante deberá poder vincular un fragmento con una fuente identificable. |
| REQ-0083 | P1 | El sistema deberá conservar información sobre archivos importados y su estado de procesamiento. |
| REQ-0084 | P2 | El sistema deberá facilitar la gestión de referencias bibliográficas. |
| REQ-0085 | P2 | El estudiante deberá poder examinar qué afirmaciones utilizan una fuente concreta. |
| REQ-0086 | P2 | La plataforma deberá distinguir una fuente original de sus representaciones derivadas. |

## 5. Versionado básico

| ID | Prioridad | Requisito |
|---|---|---|
| REQ-0087 | P0 | El sistema deberá conservar revisiones recuperables del cuaderno. |
| REQ-0088 | P0 | Cada revisión deberá disponer de una identidad diferenciable. |
| REQ-0089 | P0 | El estudiante deberá poder consultar el historial disponible. |
| REQ-0090 | P0 | El sistema deberá permitir abrir una revisión anterior sin sustituir el contenido vigente. |
| REQ-0091 | P0 | El estudiante deberá poder comparar dos revisiones disponibles. |
| REQ-0092 | P0 | La comparación deberá distinguir incorporaciones y eliminaciones. |
| REQ-0093 | P0 | El sistema deberá permitir recuperar contenido anterior mediante una operación explícita. |
| REQ-0094 | P0 | La recuperación deberá conservar los antecedentes necesarios para regresar al estado previo a la operación. |
| REQ-0095 | P1 | El estudiante deberá poder proporcionar una descripción a una revisión o hito. |
| REQ-0096 | P1 | El sistema deberá permitir identificar las revisiones generadas por una integración. |
| REQ-0097 | P2 | El sistema deberá permitir conservar ramas independientes de exploración. |
| REQ-0098 | P2 | El estudiante deberá poder comparar ramas y seleccionar aportaciones entre ellas. |

## 6. Integración selectiva

| ID | Prioridad | Requisito |
|---|---|---|
| REQ-0099 | P0 | El sistema deberá permitir incorporar una aportación como propuesta independiente del documento vigente. |
| REQ-0100 | P0 | Cada propuesta deberá identificar el contenido de referencia cuando se haya generado a partir de una revisión existente. |
| REQ-0101 | P0 | El estudiante deberá poder examinar las diferencias entre la propuesta y el contenido de referencia. |
| REQ-0102 | P0 | El estudiante deberá poder aceptar modificaciones individuales dentro de la granularidad admitida. |
| REQ-0103 | P0 | El estudiante deberá poder rechazar modificaciones individuales. |
| REQ-0104 | P0 | El estudiante deberá poder conservar contenido que la propuesta pretendía eliminar. |
| REQ-0105 | P0 | El estudiante deberá poder modificar manualmente el resultado antes de confirmar. |
| REQ-0106 | P0 | El sistema deberá permitir examinar el resultado de la integración. |
| REQ-0107 | P0 | La confirmación deberá producir una revisión recuperable. |
| REQ-0108 | P0 | El rechazo completo de una propuesta deberá conservar el documento vigente. |
| REQ-0109 | P0 | El sistema deberá detectar cambios del documento ocurridos después de generar la propuesta. |
| REQ-0110 | P0 | El sistema deberá impedir la sobreescritura silenciosa del contenido posterior. |
| REQ-0111 | P1 | El estudiante deberá poder conservar propuestas pendientes para otra sesión. |
| REQ-0112 | P1 | El sistema deberá permitir integrar sucesivamente varias aportaciones conservando sus antecedentes. |
| REQ-0113 | P2 | El sistema deberá permitir combinar aportaciones procedentes de ramas diferentes. |
| REQ-0114 | P2 | El sistema deberá facilitar la identificación de incompatibilidades conceptuales potenciales. |
| REQ-0115 | P2 | El estudiante deberá poder conservar alternativas conceptuales sin resolverlas inmediatamente. |

## 7. Historia conceptual y consecuencias

| ID | Prioridad | Requisito |
|---|---|---|
| REQ-0116 | P1 | El estudiante deberá poder registrar el motivo de una modificación relevante. |
| REQ-0117 | P0 | El sistema deberá identificar referencias explícitas a contenidos modificados. |
| REQ-0118 | P0 | El estudiante deberá poder consultar materiales potencialmente afectados por un cambio. |
| REQ-0119 | P0 | El sistema deberá permitir marcar un elemento para revisión posterior. |
| REQ-0120 | P2 | El sistema deberá distinguir modificaciones editoriales, conceptuales y organizativas cuando exista información suficiente. |
| REQ-0121 | P2 | El estudiante deberá poder conservar una posición anterior y su revisión conceptual. |
| REQ-0122 | P2 | El sistema deberá facilitar la recuperación de supuestos utilizados en una decisión. |
| REQ-0123 | P2 | La plataforma deberá permitir reconstrucciones históricas que combinen varias clases de acontecimientos. |

## 8. Medios y digitalización

| ID | Prioridad | Requisito |
|---|---|---|
| REQ-0124 | P2 | El estudiante deberá poder incorporar fotografías de apuntes. |
| REQ-0125 | P2 | El sistema deberá permitir obtener representaciones editables de escritura manuscrita mediante herramientas compatibles. |
| REQ-0126 | P2 | El sistema deberá permitir revisar las expresiones matemáticas reconocidas automáticamente. |
| REQ-0127 | P2 | El estudiante deberá poder conservar el original junto con la transcripción. |
| REQ-0128 | P2 | El sistema deberá permitir asociar fragmentos de audio o video con elementos del cuaderno. |
| REQ-0129 | P2 | El sistema deberá permitir referenciar posiciones temporales dentro de medios audiovisuales. |
| REQ-0130 | P3 | El sistema podrá estudiar la digitalización integrada de procedimientos escritos y explicaciones orales sincronizadas. |

## 9. Especificación prioritaria de la integración

### 9.1. Problema

El estudiante dispone de una versión A.

Recibe una versión B que contiene tres modificaciones independientes.

- Añade una aclaración.
- Corrige una expresión.
- Elimina un ejemplo.

El estudiante desea aceptar las dos primeras y conservar el ejemplo.

### 9.2. Comportamiento requerido

El sistema deberá representar la aportación B como una propuesta.

La versión A permanecerá recuperable.

El estudiante podrá seleccionar las dos primeras modificaciones.

El sistema construirá un resultado C que conserve el ejemplo original.

La confirmación de C generará una revisión identificable.

### 9.3. Criterio de aceptación

El resultado C deberá contener las dos modificaciones aceptadas, conservar el ejemplo y mantener un antecedente recuperable de A.

La operación no deberá producir una valoración automática de aprendizaje.

## 10. Criterios adicionales de aceptación

### AC-NV-001 — Rechazo total

Al rechazar una propuesta completa, el contenido vigente conserva su estado anterior.

### AC-NV-002 — Modificación concurrente

Una propuesta generada sobre R12 llega después de que exista R13.

La plataforma identifica la divergencia y permite una revisión sin reemplazar automáticamente R13.

### AC-NV-003 — Fallo de integración

Si la escritura del resultado falla antes de confirmarse, deberá permanecer disponible el último estado confirmado.

### AC-NV-004 — Comparación accesible

Las diferencias deberán poder identificarse mediante señales adicionales al color.

### AC-NV-005 — Restauración

Después de recuperar una revisión anterior, el estudiante conserva la posibilidad de consultar la revisión vigente antes de la recuperación, salvo una operación de eliminación independiente autorizada.

### AC-NV-006 — Procedencia

Una aportación generada por IA conserva su procedencia después de ser aceptada dentro del mecanismo de integración.

<!-- FIN DE ARCHIVO 02_REQUIREMENTS/functional/NOTEBOOK_AND_VERSIONING.md -->

---

Original [02_REQUIREMENTS/functional/SCIENTIFIC_WORKSPACE.md](../../02_REQUIREMENTS/functional/SCIENTIFIC_WORKSPACE.md)

<!-- INICIO DE ARCHIVO 02_REQUIREMENTS/functional/SCIENTIFIC_WORKSPACE.md -->

# Escritura científica, organización y publicación

**Propuesta de especificación revisada el 23 de diciembre de 2026.** Estado de definición `PROPOSED`. Esta extensión desarrolla la [memoria 0.4](../../000_UMindFlow_v0.4.md), capítulos 15 a 21, 41, 54, 61, 62, 80 a 87 y 91. Las prioridades siguen la [especificación](../../02_REQUIREMENTS/REQUIREMENTS_SPECIFICATION.md). Los mínimos P0, como REQ-0058 o REQ-0206, continúan vigentes con su prioridad original. Los casos de aceptación de esta propuesta permiten detectar si los cumple la experiencia real. La [revisión del corpus](../../07_VERIFICATION/SCIENTIFIC_WORKSPACE_REVIEW.md) explica qué falta y el [ensayo](../../07_VERIFICATION/STUDIO_RESULTS.md) registra la realización del subconjunto experimental.

## 1. ¿Qué voy a crear y dónde lo encontraré?

**Problema observado.** Al escribir «Electromagnetismo», el estudiante esperaba encontrar el curso al abrir el mapa. El título solo bastaba para crear el documento. Un curso puede contener apuntes, ejercicios y un informe. Un informe puede servir a la vez al curso y a una investigación. Un concepto puede utilizarse en todos ellos.

| Identificador | Prioridad | Comportamiento observable |
|---|---|---|
| REQ-0290 | P1 | Permitir crear con solo un nombre. Ofrecer clasificación opcional en disciplina, curso, proyecto o investigación. Una colección nueva puede tomar ese nombre. Permitir elegir una existente y distinguir su nombre del de cada cuaderno. |
| REQ-0291 | P1 | Si el estudiante solicita una colección nueva al crear el cuaderno, confirmar todo en una sola operación. Un reintento de la misma solicitud tras perder la respuesta devolverá la creación original. |
| REQ-0292 | P1 | Mostrar en el mapa todo cuaderno del espacio autorizado, incluso sin revisiones, sin colección o sin concepto vinculado. Permitir asignarlo después, abrir su estructura guardada y volver a una sección por identidad. |
| REQ-0293 | P1 | Vincular el mismo cuaderno a varias colecciones y quitar una ubicación sin retirar la colección, cambiar el contenido, sus revisiones ni los vínculos de cada concepto. Indicar la diferencia entre estas acciones. |
| REQ-0294 | P2 | Consultar la organización de una fecha y distinguirla de la clasificación actual aplicada a una revisión antigua. Señalar periodos para los que no existe historia suficiente. |

**AC-SW-01.** Partir de un espacio vacío. Crear «Apuntes» dentro de «Electromagnetismo» y abrir el mapa antes de escribir. Esperar un cuaderno y un curso aislado. Repetir con un destino ya retirado. No debe quedar un segundo cuaderno tras el error. Reintentar la primera petición con el mismo identificador. Debe conservar su identidad.

**AC-SW-02.** Abrir una base anterior con dos revisiones y una sección compartida. Ver el cuaderno independiente. Vincularlo al curso y a «Física» como disciplina. Quitar el primer vínculo y reabrir. Comparar identificadores, cabecera, sección compartida e historial con los originales. Una coincidencia de título nunca autoriza la vinculación. Para REQ-0294 comprobar además la vista de una fecha anterior a la asociación.

## 2. Escribir sin aprender una sintaxis

**Decisión de interacción.** Una rama responde a «¿quiero volver aquí desde el índice?». Un encabezado separa dos partes de la explicación. Una lista agrupa elementos de igual importancia. Una nota expresa cómo se usa un texto en el argumento. Un bloque delimita una operación de edición. El autor tiene libertad para usar solo párrafos.

| Identificador | Prioridad | Comportamiento observable |
|---|---|---|
| REQ-0295 | P1 | Ofrecer escritura visual inicial. Poder aplicar y retirar negrita o cursiva a una selección mediante teclado o botón. La escritura corriente y la lectura formateada deben poder hacerse sin ver delimitadores. |
| REQ-0296 | P1 | Poder aplicar viñetas a varias líneas, escribir otra con Enter y terminar la lista con Enter sobre la viñeta vacía. Conservar el texto anterior, las tildes y las fórmulas adyacentes. |
| REQ-0297 | P1 | Ofrecer por separado subsección numerada y encabezado interno. Una modificación de este último conservará la numeración, destinos del índice y posiciones relativas de los demás apartados. |
| REQ-0298 | P1 | Permitir marcar una nota como definición, ejemplo, pregunta, hipótesis, observación o referencia. Distinguir el cambio de función de la modificación del texto en la comparación. Una nota de pregunta podrá quedar abierta. |
| REQ-0299 | P1 | Cambiar entre representación visual y fuente Markdown sin crear una revisión ni alterar el texto por el solo hecho de cambiar de vista. Cuando no haya traducción fiel, preservar el contenido y comunicar el límite antes de sustituirlo. |
| REQ-0300 | P1 | Insertar matemáticas centradas desde el lugar de escritura, elegir notación LaTeX o Typst, usar una plantilla y obtener una representación o una explicación del fallo. Conservar la notación y el original que se confirmó. |
| REQ-0301 | P1 | Insertar una imagen seleccionada en el equipo, centrarla y editar su pie. Mostrarla sin el archivo de entrada al reabrir y al restaurar una revisión. Impedir que una referencia de otro cuaderno revele su contenido. |
| REQ-0302 | P2 | Poder cambiar, recortar y describir de forma accesible una figura conservando la fuente original, el recorte y los derechos de uso. Explicar tamaño y transformación antes de aceptar una copia reducida. |
| REQ-0303 | P2 | Admitir documentos fuente Typst y LaTeX con límites explícitos por construcción. Identificar dependencias, conservar el original y explicar cómo recuperar ambas versiones si cambia externamente durante la edición. |

**AC-SW-03.** En 1.1 escribir «Operaciones y elementos diferenciales clave», destacarlo y listar «Producto escalar» e «Integrales múltiples». Probar viñetas con y sin selección y dos pulsaciones de Enter. Crear un encabezado interno y después «Aplicaciones» como subsección. Solo esta última crea 1.1.1. Alternar vistas sin cambios adicionales, deshacer, rehacer, guardar y reabrir. Contrastar el índice y la fuente.

**AC-SW-04.** En una sección añadir una ecuación en cada notación y una figura. Introducir después una fórmula incompleta y un archivo inválido. Verificar que el fallo es local, el borrador sigue editable y el último estado confirmado se recupera. Guardar la retirada de la figura, restaurar como nueva la versión anterior y comparar píxeles y pie. Al invocar una transformación sobre una imagen ajena, comprobar que no devuelve bytes ni escribe una revisión.

**AC-SW-05.** Pegar un fragmento con edición en negrita, notación en línea y caracteres fuera del plano básico. Comparar contenido antes y después de alternar modos y tras una edición parcial. Para documentos externos, probar macro desconocida, fuente ausente y divergencia concurrente. Una conversión incompleta no autoriza a descartar el original.

## 3. Investigar con ayuda y seguir siendo autor

**Condiciones.** La unidad de una consulta se puede leer antes de autorizarla. Si se necesita confirmar un borrador, el usuario debe distinguir ese paso del envío y de la posterior integración.

| Identificador | Prioridad | Comportamiento observable |
|---|---|---|
| REQ-0304 | P1 | El botón del párrafo y la entrada lateral deberán abrir una consulta sobre el mismo fragmento. Sin selección, permitir elegir un párrafo con su sección y mostrar el texto íntegro antes del envío. |
| REQ-0305 | P1 | Permitir guardar y preparar una consulta sobre un borrador. Conservar el rango al asignar identidades definitivas. Un fallo del guardado debe impedir la consulta y preservar el trabajo. |
| REQ-0306 | P1 | Permitir revisar supuestos, pedir una pista o solicitar una corrección. Mostrar una instrucción editable. Al preparar un cambio a partir de una explicación, presentar exactamente qué observaciones se incluirán en la siguiente consulta. |
| REQ-0307 | P1 | Renovar la autorización al cambiar proveedor, operación, contexto o instrucción. Diferenciar configuración ausente, espera, fallo y respuesta. Mostrar el riesgo de coste y el efecto de cancelar. Evitar reenvíos implícitos. |
| REQ-0308 | P2 | Para una investigación de varios pasos, proponer objetivos, fuentes autorizadas, operaciones, condiciones de parada y límite acordado. Permitir detener, reanudar o descartar cada paso sin ampliar permisos ni atribuir una conclusión al estudiante. |

**AC-SW-06.** Con una selección posterior a un emoji y un símbolo matemático, abrir desde ambos accesos. Comprobar caracteres y revisión exactos. Cambiar la instrucción tras autorizar y verificar que el botón de envío vuelve a bloquearse. Guardar una revisión mientras se espera, revisar la propuesta antigua y rechazarla. El historial de consultas se mantiene sin modificar el documento. Repetir sin clave y sin red. La edición local sigue disponible.

**AC-SW-07.** Pedir una crítica de «El campo es nulo cuando el potencial vale cero». Examinar si la respuesta distingue valor y gradiente y plantea una comprobación. Preparar una corrección y editar la instrucción. Cerrar antes de autorizar. Debe existir una sola intervención. La evaluación del contenido científico requiere un proveedor efectivo y revisión humana. La simulación permite comprobar los pasos y el conteo.

## 4. Publicar una edición y conservar la investigación

| Identificador | Prioridad | Comportamiento observable |
|---|---|---|
| REQ-0309 | P1 | Identificar el origen de la edición como borrador, revisión actual o histórica. Permitir elegir portada, título impreso, autoría, resumen e índice con páginas. Componer los títulos, ecuaciones numeradas, pies de figura y paginación. Omitir el índice de figuras si está vacío. |
| REQ-0310 | P1 | Renderizar las páginas del mismo PDF que se guarda. Al cambiar metadatos o fallar la composición, distinguir el último resultado de la edición solicitada y bloquear la publicación inadvertida de una edición anterior. |
| REQ-0311 | P1 | Exportar con una lista explícita de inclusiones y pérdidas. La publicación y la fuente editable excluirán consultas, credenciales, estados de evaluación, borradores ajenos y datos internos del historial. Las figuras seleccionadas deberán viajar con su pie. |
| REQ-0312 | P2 | Ofrecer referencias cruzadas estables a secciones, tablas, ecuaciones, figuras y bibliografía. Tras mover una figura, actualizar números y destinos. Si el destino falta, identificar la referencia rota en origen y vista previa. |
| REQ-0313 | P2 | Separar el proyecto editable de un archivo personal restaurable. Este último deberá verificar integridad, manifiesto, revisiones, originales y dependencias elegidas antes de restaurar en un espacio aislado. |

**AC-SW-08.** Publicar el mismo contenido de AC-SW-04 en PDF y en fuente editable. Abrir el PDF con una herramienta independiente, contar páginas, contrastar destinos, revisar cortes, texto pequeño, pie, alineación y posición de cada figura. Cambiar la portada e intentar guardar antes de recomponer. Compilar la fuente exportada en otra carpeta sin la base de datos. Buscar deliberadamente indicios de las consultas y metadatos privados.

**AC-SW-09.** Introducir texto con marcas de programa, ecuación inválida e imagen ausente. Exigir salida literal con aviso localizado o error visible. Retirar el compilador durante una actualización. Mantener la última vista identificada y recuperar la edición sin perder contenido. Probar además referencias rotas y una copia personal incompleta cuando existan esas capacidades.

## 5. Perfiles de escritura y recursos del cuaderno

**Extensión propuesta después de LAB-12.** [Guía de interacción y fidelidad](../../04_DESIGN/WRITING_PROFILES.md). Complementa REQ-0299 y REQ-0303. Elegir un perfil y editar su fuente generada es un alcance más acotado que importar cualquier proyecto preexistente.

| Identificador | Prioridad | Comportamiento observable |
|---|---|---|
| REQ-0314 | P1 | Ofrecer Visual y Código fuente sobre un mismo borrador. Identificar Markdown, Typst y LaTeX en Formato. Recomendar Typst al crear y permitir escoger los otros perfiles independientemente de la ubicación académica. |
| REQ-0315 | P1 | Mantener una barra compartida. Aplicar tamaño, color y subrayado donde el perfil lo admita. Identificar si la inserción añade un recurso o cambia el índice. |
| REQ-0316 | P1 | Ofrecer un archivo principal y una jerarquía de archivos independiente del índice. Permitir editar el texto del archivo activo con el resultado del principal al lado, señalar si se trata de una aproximación y localizar errores sin perder la fuente. |
| REQ-0317 | P1 | Conservar la identidad de las secciones y los bloques no afectados. Mostrar las consecuencias antes de cambiar de perfil, permitir cancelar y deshacer, mantener la fuente libre que no admita reconstrucción visual. |
| REQ-0318 | P1 | Insertar tabla editable, enlace y código legible que se pueda copiar. Adjuntar audio o video local, reproducir una selección temporal y recuperar el recurso al restaurar la copia. El código de los ejemplos queda inerte. |
| REQ-0319 | P1 | Elegir de una a seis columnas en la división o para los párrafos de una hoja, además del encabezado y pie desde Visual. Identificar la edición de libro y el PDF de fuente, verificar el archivo mostrado y separar el proyecto exportado de la copia privada. |

**AC-SW-10.** Crear un cuaderno de Ondas. Resaltar «frecuencia», insertar una tabla de dos columnas y una muestra de código. Ajustar el pie y crear una subsección. Verificar que el cambio de modo no altera el historial, editar una parte de la fuente, deshacer y comprobar las identidades al reabrir.

**AC-SW-11.** Compilar el proyecto Typst con el resultado al lado. Introducir una función inexistente, detectar el diagnóstico, bloquear la publicación obsoleta y conservar la página anterior. Corregir la expresión. Extraer del PDF el pie y la primera sección. Contrastar la lectura de Markdown y la indicación de alcance en LaTeX. Cancelar un cambio y deshacer otro.

**AC-SW-12.** Adjuntar audio y video. Seleccionar inicio y fin, probar límites inválidos y reabrir desde copia. Distinguir el archivo multimedia completo, el intervalo de reproducción y su referencia en el PDF. Comprobar que otro cuaderno no puede consultar esos bytes.

## 6. Biblioteca, texto libre y archivos

| ID | Prioridad | Comportamiento verificable |
|---|---|---|
| REQ-0320 | P1 | Ofrecer carpetas opcionales con nombre libre y subcarpetas. Crear un cuaderno en una carpeta o en el primer nivel sin exigir clasificación académica. Mover y renombrar libros o carpetas conservando identidades, descendientes, borradores, revisiones y asociaciones del mapa. Ofrecer arrastre, menú contextual y acciones de teclado. Excluir destinos circulares y colisiones entre carpetas hermanas. Confirmar la retirada de un cuaderno o una carpeta, incluidos sus descendientes activos, y permitir su recuperación desde la papelera. Permitir volúmenes independientes. |
| REQ-0321 | P1 | Abrir un documento en blanco listo para escribir en Visual o Código fuente. Mantener el índice vacío hasta que el estudiante elija una sección numerada. Excluir nombres de biblioteca y rótulos internos del contenido, encabezado y portada automáticos. |
| REQ-0322 | P1 | Aplicar alineación, justificado, interlineado y sangría a los párrafos seleccionados en los perfiles compatibles. Elegir viñeta o numeración, continuar y salir de la lista con el teclado. Conservar los cambios al reabrir y distinguir las limitaciones de cada salida. |
| REQ-0323 | P1 | Crear carpetas anidadas y archivos auxiliares, importar texto e imágenes, cambiar rutas y confirmar eliminaciones. Conservar carpetas vacías. Distinguir agregar un archivo de incluirlo en la composición. Impedir colisiones, salidas de la raíz y acceso a recursos de otro cuaderno. |
| REQ-0324 | P1 | Reabrir, comparar y recuperar la jerarquía y sus recursos con la revisión correspondiente. Compilar el principal Typst con sus referencias relativas y comprobar la misma composición en el proyecto exportado. |

**AC-SW-13.** Crear un cuaderno con un nombre y pulsar Enter. Escribir y guardar sin sección. Comprobar que el índice sigue vacío y el nombre no aparece en el PDF. Crear el curso «Redes de Computadoras», cambiar el nombre del cuaderno a «Volumen 1», agregar «Volumen 2» con **Nuevo cuaderno** y elegir el curso existente y reabrir. Verificar que ambos tienen la misma ubicación y conservan identidades diferentes.

**AC-SW-14.** Justificar el primer párrafo, aplicar interlineado 1,5 y sangría, crear una lista cuadrada y otra numerada, salir con Enter y guardar. Reabrir y comparar los estilos. Usar Ctrl+A y Ctrl+B sobre un párrafo guardado. Comprobar el texto y la revisión siguiente. Revisar los saltos de línea y la legibilidad del PDF.

**AC-SW-15.** Crear `sec/base/intro.typ` y `figs/enlace.png`. Verificar la ausencia de cambios en el índice y en el documento compuesto antes de incluir. Añadir `#include "sec/base/intro.typ"` en `main.typ`. Verificar texto e imagen, cambiar una ruta y revisar referencias. Probar un destino fuera del proyecto y otro ya usado. Compilar en una carpeta independiente, restaurar la copia privada y contrastar rutas, revisión y recursos.

## 7. Divisiones y composición por párrafo

| ID | Prioridad | Comportamiento verificable |
|---|---|---|
| REQ-0325 | P1 | Volver de Código fuente a Visual conservando los párrafos, tamaños, negritas, listas y disposición reconocibles. Si una instrucción libre excede la conversión verificable, preservar el original y ofrecer acceso al archivo. Mantener visibles los ejemplos de programación. |
| REQ-0326 | P1 | Usar **+** junto a cualquier cuaderno para crear una división con nombre y color en ese mismo cuaderno. Admitirla también sin colección. Mostrar cada división bajo su cuaderno en un árbol desplegable. Distinguir las carpetas de biblioteca, los cuadernos y las divisiones. Permitir explorar varias ramas sin cambiar de documento y abrir una división con una pulsación. Separar texto, índice, archivos y publicación por división y conservar un historial común. Respetar los cuadernos que ya existen. |
| REQ-0327 | P1 | Separar inserción, estructura y formato. Ofrecer carátula, resumen, índices y esquemas de texto opcionales. Antes de insertar secciones presentar la lista resultante. Conservar lo escrito y permitir deshacer el conjunto. Calcular páginas, numeración y referencias desde la composición. |
| REQ-0328 | P1 | Permitir en Typst de una a seis columnas para los párrafos seleccionados, conservando el ancho de los párrafos vecinos y de las tablas independientes. Mostrar las hojas compiladas junto al editor visual. Exportar la composición vigente. |

**AC-SW-16.** Abrir una explicación con «Repaso de Matlab» a 18 puntos, una introducción a 12 y una lista con etiquetas en negrita. Alternar Visual y fuente dos veces, modificar una palabra, guardar y reabrir. Contrastar con un recurso antiguo, una instrucción libre y un ejemplo de programación. Comprobar que cambiar de vista conserva el original y que la edición modifica solo lo elegido.

**AC-SW-17.** Pulsar **+** junto a un cuaderno vacío sin clasificar y junto a un cuaderno de curso ya escrito. Conservar la cantidad de cuadernos. Nombrar y distinguir dos divisiones por color y texto. Desplegar las ramas de dos cuadernos sin alterar la edición activa. Abrir «General» en el cuaderno elegido aunque otro tenga una división homónima. Comprobar el cambio de nombre y el color bajo el padre correcto, también después de cambiar de cuaderno y de sesión. Distinguir una carpeta con dos cuadernos de un cuaderno con dos divisiones. Verificar índices y archivos independientes y restaurar una revisión del conjunto. Rechazar un padre de otra división.

**AC-SW-18.** Preparar una práctica con carátula, resumen, índice y seis secciones. Añadir texto A, B y C y una tabla. Dividir solo B. Comprobar en las páginas y en el PDF el título, las entradas de índice, los folios, la continuidad a todo el ancho y la ausencia de contenido de otras divisiones. Variar el número de columnas con texto suficiente. Deshacer el esquema y contrastar el texto anterior.

**AC-SW-19.** Crear «Probabilidades» sin elegir carpeta. Crear «Física» y dentro «Electromagnetismo», con dos cuadernos independientes, «Electrostática» y «Magnetostática». Insertar dos divisiones en el primero. Crear «Sexto ciclo» con un cuaderno directamente dentro. Trasladar un libro con borrador y devolverlo a su ubicación. Mover una carpeta con su contenido. Verificar al reiniciar la jerarquía y la independencia respecto al mapa. Rechazar mover una carpeta dentro de sí misma o de una descendiente. Eliminar una carpeta vacía previa confirmación.

**AC-SW-20.** Arrastrar un cuaderno en edición sobre una carpeta cerrada y devolverlo al primer nivel. Mover una rama completa y rechazar el intento de soltarla sobre su descendiente. Comprobar el mismo resultado con el selector. Renombrar una carpeta y un cuaderno desde la biblioteca. Cancelar una eliminación. Enviar el último cuaderno a la papelera y recuperar el texto recién escrito. Eliminar una carpeta con contenido después de revisar los recuentos. Tras reiniciar, restaurarla con las mismas identidades, divisiones, revisiones, borradores y vínculos. Respetar las eliminaciones independientes anteriores. Simular un conflicto de nombre o la ausencia del destino original y comprobar que se puede elegir otro sin sobrescribir ningún elemento.

## 8. Estructura y límites del papel

**AC-SW-21.** Abrir un cuaderno vacío y escribir texto libre. La biblioteca sigue disponible y el panel de estructura se mantiene oculto. Crear un encabezado local, navegar hasta él y cambiar su nombre. Comprobar que el árbol sigue el contenido de la división y de la revisión visible. Cambiar de cuaderno y volver. Quitar el último encabezado ocultará el panel cuando tampoco haya secciones. La estructura de navegación es independiente de insertar un índice al publicar.

**AC-SW-22.** Alternar entre papel continuo y paginado en ambos temas. Comprobar el contorno incluso en blanco. Escribir suficientes párrafos para ocupar varias hojas. Acercar, alejar, ajustar el ancho y mostrar la página entera sin perder contenido, cambiar la numeración ni añadir revisiones. Verificar que cada párrafo siga dentro del papel y que deshacer actúe sobre la escritura. Contrastar el resultado editorial mediante la vista de Typst.

**AC-SW-23.** Comparar la misma división de Typst en Visual y en la composición paginada. Al mismo porcentaje las dos hojas tienen el mismo ancho de referencia y los títulos conservan su jerarquía. Seleccionar texto, cambiar su tamaño en puntos y comprobar el resultado en la composición. Cambiar el tamaño de un nivel de títulos, deshacer y comprobar que los demás niveles se conservan. Localizar en la barra las acciones del bloque activo. Cerrar el menú al pulsar fuera o con Esc.

**AC-SW-24.** Aumentar al 200 % y alcanzar los dos extremos horizontales sin bajar hasta el final del cuaderno. Ajustar el ancho y comprobar que la barra desaparece cuando la hoja cabe. Redistribuir el espacio entre biblioteca, cuaderno, vista previa y Mentor con puntero o teclado. Recuperar el reparto inicial y comprobar que estos ajustes conservan el contenido y el historial.

**AC-SW-25.** Hacer clic en un encabezado local y seleccionar después el de una sección. Cambiar el tamaño, la negrita, la cursiva, el subrayado, el color y la alineación de cada uno desde la barra. Mantener el texto, el nivel, la numeración y los demás títulos. Restablecer el estilo heredado, deshacer y revisar los cambios guardados. Poder eliminar un bloque real con una papelera, sin menús superpuestos en el papel.

**AC-SW-26.** Distinguir el nombre de biblioteca del título impreso. Dar formato propio a este, a la cabecera y al pie. Ver el mismo contenido de la división con su tipografía y alineación en el editor y en la vista paginada. Revisar la composición del PDF explícitamente y comprobar que los cambios sobreviven a una restauración.

**AC-SW-27.** En una división que comienza por una sección, insertar texto antes del título sin crear una sección numerada. Repetir con un encabezado que ya existe dentro de la sección, subiéndolo con la flecha. Comprobar que se puede devolver a su lugar, que las secciones se mueven con sus descendientes y que los identificadores, formatos y otras divisiones se conservan.

**AC-SW-28.** Editar un título directamente en la hoja. Mostrar las flechas y la papelera junto a las secciones y los bloques existentes. Informar de la extensión de la rama antes de eliminarla. Cancelar, confirmar y deshacer. Comprobar que se puede seguir escribiendo al retirar el último contenido, recuperar una revisión anterior y consultar la procedencia de los vínculos.

**AC-SW-29.** Escribir tamaños y porcentajes desde el teclado, cancelar una entrada y comprobar que un valor fuera de rango conserva el anterior. Abrir el panel desde la barra superior y cerrarlo con la cruz del visor. Pasar un encabezado generado de 17 a 35 pt en Fuente y volver a Visual sin perder su texto, estilo ni identidad. Contrastar las medidas y los rótulos de la composición normal con el PDF de Typst respetando los estilos explícitos.

**AC-SW-30.** En Visual con Typst, cambiar de párrafo a sección y encabezado sin abrir menús para localizar las cuatro alineaciones, la sangría y el interlineado. Comprobar la indicación de alineación activa. Cambiar la fuente, revisar el resultado en paralelo, guardar y reabrir. Volver a la familia original. Localizar recursos en Insertar. Comprobar que la barra de construcción comienza recogida en el margen entre el árbol y la hoja. Desplegar los accesos en vertical, abrir un panel, recoger la barra y recuperar el panel al desplegarla. Comprobar que el texto conserva los saltos de línea. Verificar el acceso con paneles abiertos y con una ventana estrecha.

**AC-SW-31.** Con una división vacía, comprobar que Insertar y Formato esperan un destino de escritura. Activarlos al entrar en un párrafo. Insertar ofrece figura, tabla, código, ecuación, enlace y multimedia. Al salir del editor, evitar que las herramientas sigan actuando sobre una selección antigua.

**AC-SW-32.** Arrastrar una sección, colocar un encabezado antes de ella, crear una subsección y reordenar bloques conservando su identidad. Cancelar sin modificar el borrador. Plegar por separado las plantillas personales y las de la plataforma. Insertar un ejemplo de índice y un esquema propio sin duplicar apuntes ni adjuntos. Deshacer un esquema completo en un paso, guardar y reabrir.

**AC-SW-33.** Elegir tres columnas generales, una para A y dos para B. Comprobar que C hereda tres. Aplicar una distribución a los párrafos que empiezan en la hoja activa, verificar que las demás hojas conserven sus estilos, deshacer y volver a abrir la revisión. Comprobar que un párrafo pueda volver al ancho completo y después heredar de la división.

## 9. Criterio de utilidad pendiente

Probar con personas que solo conocen un procesador de textos y con personas que ya trabajan en escritura científica. Pedir a cada una organizar el mismo argumento, localizar un supuesto y publicar su explicación sin ayuda del moderador. Registrar la primera acción, retrocesos, pérdidas, aciertos de ubicación, errores de interpretación del envío y decisiones sobre el índice. Repetir con un proyecto experimental. Contrastar resultados por experiencia previa y disciplina antes de recomendar una orientación exclusiva.

<!-- FIN DE ARCHIVO 02_REQUIREMENTS/functional/SCIENTIFIC_WORKSPACE.md -->

---

Original [02_REQUIREMENTS/functional/WORKSPACE_AND_KNOWLEDGE.md](../../02_REQUIREMENTS/functional/WORKSPACE_AND_KNOWLEDGE.md)

<!-- INICIO DE ARCHIVO 02_REQUIREMENTS/functional/WORKSPACE_AND_KNOWLEDGE.md -->

# Requisitos funcionales del espacio personal y del conocimiento

## 1. Espacio personal

| ID | Prioridad | Requisito |
|---|---|---|
| REQ-0001 | P0 | El sistema deberá proporcionar un espacio personal persistente. |
| REQ-0002 | P0 | El estudiante deberá poder comenzar desde un espacio vacío. |
| REQ-0003 | P0 | El sistema deberá permitir consultar y abrir los materiales disponibles. |
| REQ-0004 | P0 | El sistema deberá recuperar el último contexto de trabajo disponible. |
| REQ-0005 | P1 | El estudiante deberá poder identificar materiales recientes y favoritos. |
| REQ-0006 | P2 | El sistema deberá permitir administrar varios espacios personales cuando exista una necesidad de separación. |

## 2. Colecciones

| ID | Prioridad | Requisito |
|---|---|---|
| REQ-0007 | P0 | El sistema deberá permitir crear cursos sin exigir una estructura institucional previa. |
| REQ-0008 | P0 | El estudiante deberá poder modificar el nombre y la descripción de un curso. |
| REQ-0009 | P0 | El sistema deberá permitir retirar o eliminar una colección mediante una operación que explicite sus consecuencias. |
| REQ-0010 | P1 | El estudiante deberá poder crear proyectos como colecciones diferenciadas. |
| REQ-0011 | P2 | El estudiante deberá poder definir nuevas categorías de organización. |
| REQ-0012 | P2 | El sistema deberá permitir agrupar colecciones mediante estructuras de mayor nivel. |

## 3. Organización interior

| ID | Prioridad | Requisito |
|---|---|---|
| REQ-0013 | P0 | El estudiante deberá poder crear secciones y subsecciones. |
| REQ-0014 | P0 | El estudiante deberá poder modificar la denominación de las secciones. |
| REQ-0015 | P0 | El estudiante deberá poder modificar el orden de una sección. |
| REQ-0016 | P0 | El estudiante deberá poder trasladar una sección entre ubicaciones admitidas. |
| REQ-0017 | P0 | El sistema deberá impedir operaciones que introduzcan ciclos inválidos en una jerarquía. |
| REQ-0018 | P0 | El traslado de una sección deberá conservar su identidad cuando la operación corresponda a un cambio de ubicación. |
| REQ-0019 | P1 | El estudiante deberá poder recuperar antecedentes de una organización anterior. |
| REQ-0020 | P0 | El sistema deberá permitir reutilizar elementos mediante referencias desde varias colecciones. |
| REQ-0021 | P2 | El estudiante deberá poder comparar estructuras alternativas. |
| REQ-0022 | P2 | El sistema deberá permitir conservar una organización alternativa sin sustituir inmediatamente la vigente. |

## 4. Elementos conceptuales

| ID | Prioridad | Requisito |
|---|---|---|
| REQ-0023 | P0 | El sistema deberá permitir identificar elementos conceptuales relacionados con materiales. |
| REQ-0024 | P1 | El estudiante deberá poder introducir definiciones y explicaciones propias asociadas a un concepto. |
| REQ-0025 | P1 | El sistema deberá permitir conservar más de una representación de un concepto. |
| REQ-0026 | P1 | El estudiante deberá poder distinguir conceptos que compartan una misma denominación. |
| REQ-0027 | P2 | El sistema deberá permitir identificar supuestos y condiciones de validez. |
| REQ-0028 | P2 | El estudiante deberá poder revisar equivalencias previamente aceptadas. |
| REQ-0029 | P2 | El sistema deberá permitir dividir y combinar elementos conservando antecedentes pertinentes. |

## 5. Relaciones

**Criterio de interacción de DEC-0019.** Elegir qué elementos conectar y explicar el vínculo puede ser el objetivo del estudio. Conservar la posibilidad de construirlo sin sugerencias. Si el estudiante ya señaló los extremos, aprovechar esa selección y permitir rectificarla sin obligarlo a completar dos fichas. Ver el [recorrido del mapa](../../04_DESIGN/CONVERSATIONAL_MENTOR.md).

| ID | Prioridad | Requisito |
|---|---|---|
| REQ-0030 | P0 | El estudiante deberá poder establecer una relación explícita entre elementos compatibles. |
| REQ-0031 | P0 | El sistema deberá distinguir el tipo de relación. |
| REQ-0032 | P0 | El estudiante deberá poder consultar los elementos relacionados. |
| REQ-0033 | P0 | El sistema deberá permitir retirar una relación sin eliminar automáticamente sus elementos participantes. |
| REQ-0034 | P1 | El estudiante deberá poder incorporar una justificación a una relación. |
| REQ-0035 | P1 | El sistema deberá distinguir relaciones propuestas y aceptadas. |
| REQ-0036 | P1 | El sistema deberá conservar la procedencia de relaciones sugeridas automáticamente. |
| REQ-0037 | P2 | El sistema deberá permitir revisar la historia de una relación conceptual. |
| REQ-0038 | P2 | El sistema deberá admitir relaciones dependientes de objetivos o contextos concretos. |
| REQ-0039 | P2 | El sistema deberá permitir representar dependencias que requieran varios elementos conjuntamente. |

## 6. Grafos y perspectivas

| ID | Prioridad | Requisito |
|---|---|---|
| REQ-0040 | P0 | El sistema deberá proporcionar una representación navegable de los cursos creados. |
| REQ-0041 | P0 | La representación deberá admitir elementos sin conexiones. |
| REQ-0042 | P0 | El estudiante deberá poder acceder desde un elemento visible a su contenido correspondiente. |
| REQ-0043 | P0 | El sistema deberá representar las relaciones explícitas pertinentes para la vista seleccionada. |
| REQ-0044 | P0 | La selección de un elemento deberá permitir examinar su identidad y contenido relacionado. |
| REQ-0045 | P1 | El estudiante deberá poder alternar entre perspectivas de cursos y proyectos. |
| REQ-0046 | P1 | El sistema deberá permitir filtrar relaciones según su tipo. |
| REQ-0047 | P1 | El estudiante deberá poder explorar distintos niveles de detalle. |
| REQ-0048 | P1 | Una conexión agregada deberá poder remitir a las relaciones que justifican su existencia. |
| REQ-0049 | P2 | El sistema deberá permitir crear perspectivas personalizadas. |
| REQ-0050 | P2 | El estudiante deberá poder reconstruir perspectivas correspondientes a períodos anteriores. |
| REQ-0051 | P2 | El sistema deberá distinguir organizaciones históricas de clasificaciones retrospectivas. |

## 7. Búsqueda y recuperación

| ID | Prioridad | Requisito |
|---|---|---|
| REQ-0052 | P0 | El estudiante deberá poder localizar materiales por nombre o contenido textual dentro del alcance admitido. |
| REQ-0053 | P1 | El sistema deberá permitir filtrar resultados por colección y tipo de elemento. |
| REQ-0054 | P1 | El estudiante deberá poder consultar las referencias conocidas de un elemento. |
| REQ-0055 | P2 | El sistema deberá permitir búsquedas conceptuales o semánticas con indicación de sus coincidencias. |
| REQ-0056 | P2 | El sistema deberá facilitar la búsqueda sobre revisiones anteriores. |
| REQ-0057 | P2 | El estudiante deberá poder buscar materiales mediante fuentes, fechas, preguntas y actividades. |

## 8. Criterios de aceptación prioritarios

### AC-WK-001 — Primer curso

Dado un espacio vacío, cuando el estudiante crea un curso, entonces aparece un único elemento navegable sin exigir relaciones adicionales.

### AC-WK-002 — Segundo curso

Dados dos cursos sin relaciones registradas, la plataforma deberá conservarlos como elementos independientes.

### AC-WK-003 — Acceso al contenido

Al seleccionar un curso desde su representación general, el estudiante podrá acceder a su estructura interior mediante una operación identificable.

La operación deberá disponer de una alternativa accesible para usuarios de teclado.

### AC-WK-004 — Reorganización

Dada una sección con contenido y referencias, cuando se modifica su ubicación, entonces deberá conservarse la identidad y el contenido correspondientes.

### AC-WK-005 — Relación

Dados dos elementos compatibles, el estudiante podrá establecer una relación, consultarla y retirarla sin eliminar los elementos.

### AC-WK-006 — Recuperación

Después de cerrar y abrir la aplicación, el sistema deberá recuperar los cursos, estructuras y relaciones confirmados previamente.

<!-- FIN DE ARCHIVO 02_REQUIREMENTS/functional/WORKSPACE_AND_KNOWLEDGE.md -->

---

Original [02_REQUIREMENTS/management/INITIAL_RELEASE_SCOPE.md](../../02_REQUIREMENTS/management/INITIAL_RELEASE_SCOPE.md)

<!-- INICIO DE ARCHIVO 02_REQUIREMENTS/management/INITIAL_RELEASE_SCOPE.md -->

# Alcance de la primera entrega de U-MindFlow

| Campo | Valor |
|---|---|
| Identificador | `UMF-INITIAL-RELEASE` |
| Versión documental | 0.1 |
| Estado | `PROPOSED` |
| Horizonte orientativo | Cuatro semanas |
| Responsabilidad | Delimitar una primera experiencia integrada |

## 1. Propósito

La primera entrega deberá demostrar que los fundamentos de U-MindFlow pueden materializarse en una experiencia que aporte valor a un estudiante.

La visión integral incluye capacidades que requerirán períodos considerablemente mayores de desarrollo.

La primera entrega concentrará sus esfuerzos en aquellas operaciones cuyo funcionamiento conjunto permita reconocer la propuesta diferencial del producto.

## 2. Hipótesis de producto

Se plantea que un estudiante puede encontrar valor en una herramienta que le permita:

1. Organizar un contenido que desea aprender.
2. Construir una explicación personal.
3. Incorporar aportaciones de inteligencia artificial.
4. Examinar y seleccionar modificaciones.
5. Conservar antecedentes recuperables.
6. Contrastar una capacidad relacionada con el contenido.
7. Distinguir la evolución de su cuaderno de la evidencia sobre su aprendizaje.
8. Contrastar hipótesis sobre una dificultad y volver al intento.
9. Navegar por un mapa y revisar consecuencias de una corrección.

El desarrollo inicial deberá permitir observar si esta combinación proporciona una experiencia suficientemente útil y comprensible.

## 3. Experiencia principal

El estudiante inicia una aplicación de escritorio.

Crea un curso denominado «Señales y Sistemas».

Dentro del curso organiza un cuaderno con varias secciones.

Selecciona una explicación sobre el desplazamiento temporal de una señal.

La explicación contiene un error de signo y un ejemplo que el estudiante desea conservar.

Solicita una revisión mediante inteligencia artificial.

La plataforma presenta una propuesta que corrige el signo, modifica la explicación y elimina el ejemplo.

El estudiante acepta la corrección, incorpora parte de la explicación y rechaza la eliminación del ejemplo.

El resultado queda conservado como una nueva revisión.

Posteriormente solicita una actividad para comprobar si puede utilizar la propiedad bajo otra convención.

Resuelve la actividad, solicita una pista cuando la necesita y consulta la valoración correspondiente.

Ante una discrepancia, examina hipótesis alternativas y realiza una comprobación discriminante. Revisa la derivación dependiente desde el mapa y decide si deja una tarea pendiente. Tras cerrar y volver a abrir, regresa a su cuaderno y examina las diferencias entre la explicación anterior, la explicación actual y las actuaciones realizadas.

Esta experiencia deberá poder repetirse con materiales diferentes dentro de los formatos admitidos.

## 4. Capacidades obligatorias

### 4.1. Espacio personal

- Crear un espacio local.
- Crear y abrir un curso.
- Consultar una representación general.
- Acceder al contenido del curso.
- Recuperar el trabajo confirmado.

### 4.2. Organización

- Crear secciones.
- Crear subsecciones.
- Modificar nombres.
- Reordenar elementos.
- Establecer relaciones básicas.
- Navegar entre elementos.

### 4.3. Editor

- Editar contenido textual.
- Trabajar con Markdown dentro de un subconjunto definido.
- Incorporar expresiones matemáticas.
- Guardar modificaciones.
- Recuperar contenido.
- Exportar el material básico.

### 4.4. Versionado

- Crear revisiones recuperables.
- Consultar el historial.
- Comparar revisiones.
- Identificar incorporaciones y eliminaciones.
- Recuperar contenido anterior.
- Conservar la revisión existente antes de una restauración.

### 4.5. Inteligencia artificial

- Seleccionar un contenido.
- Solicitar una explicación o revisión.
- Recibir una propuesta diferenciada.
- Examinar modificaciones.
- Rechazar una propuesta.
- Manejar indisponibilidad del proveedor.
- Conservar procedencia y contexto pertinentes.

### 4.6. Integración selectiva

- Seleccionar modificaciones individuales.
- Conservar fragmentos originales.
- Modificar manualmente el resultado.
- Confirmar una integración.
- Conservar una nueva revisión.
- Reconocer propuestas basadas en revisiones anteriores.

### 4.7. Actividades y evidencia

- Iniciar una actividad relacionada con un contenido.
- Registrar un intento.
- Solicitar una pista.
- Conservar las condiciones conocidas de asistencia.
- Obtener una valoración delimitada.
- Consultar la actuación original.
- Mantener independiente la historia documental.

### 4.8. Preguntas

- Registrar una pregunta.
- Asociarla con contenido.
- Recuperarla posteriormente.
- Mantenerla abierta sin exigir una respuesta.

### 4.9. Profundidad comprometida por capacidad

DEC-0015 establece la presencia de las seis capacidades. El [detalle de obligaciones](../../02_REQUIREMENTS/management/RELEASE_COVERAGE.md) complementa los apartados anteriores.

| Capacidad | Mínimo observable | Depende de | Fuera de esta profundidad |
|---|---|---|---|
| Cuaderno inteligente | Curso, secciones, búsqueda literal, pregunta abierta, bloques, fórmula, exportación y propuesta atribuida | Identidad, editor y contexto autorizado | PDF, Typst y conversión general |
| Versionado e integración | Copias completas, diferencias por bloque, selección, edición manual, conflicto y restauración | Confirmación atómica y procedencia | Fusión semántica automática y ramas distribuidas |
| Diagnóstico | Discrepancia localizada, dos hipótesis plausibles en el caso preparado, actividad discriminante, acceso al fundamento y retorno | Intento, criterios y referencias | Recurrencia longitudinal y clasificación personal |
| Validación de comprensión | Tarea recuperable, respuesta, pista opcional y valoración acotada o indeterminada | Revisión, asistencia y criterio identificados | Certificación y predicción de retención |
| Propagación | Dependencias explícitas directas e indirectas, explicación y decisión de revisión | Relaciones aceptadas y revisiones | Inferencia global de dependencias |
| Mapa | Cursos incluso aislados, elementos compartidos y navegación por relaciones tipadas | Identidad separada de posición | Perspectivas arbitrarias y escala masiva |

La IA atraviesa la experiencia. Probar al menos una propuesta real con material sintético autorizado y distinguir las repeticiones deterministas. Si falta proveedor, registrar la integración real pendiente. La experiencia local conserva edición, versiones, relaciones y consulta de actuaciones sin red.

## 5. Capacidades adicionales de alto valor

Se incorporarán según el avance real de la experiencia principal.

Orden orientativo:

1. Clasificación asistida de cambios más allá del recorrido explícito.
2. Generación asistida de una estructura.
3. Sugerencia justificada de relaciones.
4. Perspectiva adicional de proyectos.
5. Importación de documentos.
6. Ampliación del repertorio de actividades discriminantes.
7. Comparación de intentos.
8. Conservación de hitos y motivos de revisión.
9. Incorporación inicial de Typst.
10. Recuperación de preguntas relacionadas con contenidos nuevos.

La incorporación de una capacidad adicional no deberá comprometer la estabilidad de las operaciones obligatorias.

## 6. Capacidades fuera del compromiso inicial

El [registro DEC-0017](../../00_GOVERNANCE/DECISION_LOG.md) reserva dos decisiones para después de terminar todo lo demás. El **sistema económico de créditos** y la **colaboración simultánea** se excluyen de la implementación y de los criterios de aceptación. Al final se podrá considerar su conveniencia. Ninguna se incorporará automáticamente.

Otras capacidades fuera de la entrega inicial incluyen las siguientes.

- Sincronización multidispositivo integral.
- Mercado o comunidad de rutas.
- Evaluación audiovisual especializada.
- Reconocimiento general de escritura manuscrita.
- Sistemas económicos reales.
- Recompensas monetarias.
- Facturación.
- Integraciones institucionales.
- Evaluaciones predictivas avanzadas.
- Certificaciones.
- Portafolios públicos.
- Representaciones exhaustivas de disciplinas.
- Modelos longitudinales de retención.
- Simulaciones integrales de trayectorias profesionales.
- Ejecución arbitraria de código de estudiantes.
- Soporte completo y bidireccional de todos los formatos científicos.

La arquitectura deberá evitar decisiones innecesariamente incompatibles con su incorporación posterior.

## 7. Prioridad dentro de las capacidades obligatorias

Incluso el conjunto P0 puede resultar ambicioso para un equipo que desarrolla por primera vez una aplicación de estas características.

Se establece una secuencia interna de protección del alcance.

### Núcleo A — Continuidad documental

- Crear.
- Editar.
- Guardar.
- Recuperar.
- Versionar.
- Comparar.

### Núcleo B — Integración inteligente

- Seleccionar contenido.
- Obtener una propuesta.
- Examinar diferencias.
- Aceptar parcialmente.
- Confirmar.
- Recuperar antecedentes.

### Núcleo C — Evidencia de aprendizaje

- Iniciar una actividad.
- Registrar el intento.
- Conservar asistencia.
- Formular una valoración acotada.
- Consultar la actuación.
- Contrastar hipótesis, revisar un fundamento y volver al intento.

### Núcleo D — Organización y descubrimiento

- Estructura jerárquica.
- Representación general.
- Relaciones básicas, mapa navegable y propagación explícita.
- Preguntas.
- Navegación.

Los cuatro núcleos forman parte del objetivo inicial.

Ante dificultades de tiempo deberán reducirse primero la diversidad de representaciones, el número de modalidades y la sofisticación visual de los mecanismos.

La integración selectiva y la integridad del trabajo constituyen propiedades que deben protegerse especialmente.

## 8. Datos de referencia para desarrollo

Se propone construir un conjunto sintético compartido que incluya:

- Dos cursos.
- Un proyecto.
- Dos cuadernos.
- Diez secciones.
- Un mínimo de treinta bloques.
- Cinco expresiones matemáticas.
- Tres revisiones consecutivas.
- Una modificación propuesta por IA.
- Una propuesta rechazada.
- Un ejemplo de modificación conflictiva.
- Cinco relaciones.
- Tres preguntas.
- Dos actividades.
- Una actividad con ayuda.
- Una actividad sin ayuda interna registrada.
- Una actividad interrumpida.

El conjunto permitirá que los integrantes trabajen sobre situaciones compatibles antes de disponer de todas las integraciones.

Los datos sintéticos deberán identificarse como tales.

## 9. Distribución funcional del trabajo

Se proponen cuatro frentes de trabajo lógicos.

La asignación de personas dependerá del tamaño y experiencia efectiva del equipo.

### Frente A — Núcleo y persistencia

Responsabilidades:

- Identidad.
- Almacenamiento.
- Operaciones documentales.
- Revisiones.
- Recuperación.
- Integración de cambios.
- Exportación básica.
- Integridad.

Resultados esperados:

- Operaciones utilizables mediante contratos definidos.
- Pruebas de operaciones fundamentales.
- Datos de referencia persistentes.
- Recuperación después de reinicio.

### Frente B — Experiencia de trabajo

Responsabilidades:

- Estructura principal de la aplicación.
- Navegación.
- Editor.
- Cuaderno.
- Comparación visual.
- Selección de modificaciones.
- Historial.
- Representación de estados de guardado.

Resultados esperados:

- Recorrido completo de edición.
- Experiencia de revisión comprensible.
- Integración con contratos de persistencia.
- Manejo de carga y errores.

### Frente C — Inteligencia artificial y actividades

Responsabilidades:

- Integración con un proveedor.
- Definición de solicitudes y respuestas.
- Generación de propuestas.
- Generación de actividades.
- Pistas.
- Valoraciones delimitadas.
- Hipótesis diagnósticas revisables y comprobación discriminante.
- Registro de intervenciones.
- Tratamiento de fallos.

Resultados esperados:

- Intervenciones reproducibles mediante respuestas de prueba.
- Integración con un proveedor cuando esté configurado.
- Respuestas compatibles con los contratos compartidos.
- Separación entre propuesta y contenido vigente.

### Frente D — Organización y relaciones

Responsabilidades:

- Cursos.
- Secciones.
- Representación general.
- Navegación interior.
- Relaciones.
- Preguntas.
- Búsqueda.
- Identificación de consecuencias básicas y registro de decisiones de revisión.

Resultados esperados:

- Navegación entre elementos.
- Representación de relaciones reales.
- Recuperación de preguntas.
- Integración con las identidades compartidas.

La verificación deberá formar parte de las responsabilidades de todos los frentes.

Los frentes representan una propuesta de distribución del trabajo y no establecen una arquitectura de servicios independientes.

## 10. Dependencias mínimas para el trabajo paralelo

Antes de iniciar desarrollos independientes deberán acordarse los significados y contratos mínimos de:

- Espacio personal.
- Colección.
- Cuaderno.
- Sección.
- Bloque.
- Identidad.
- Revisión.
- Propuesta de modificación.
- Diferencia.
- Relación.
- Pregunta.
- Actividad.
- Intento.
- Intervención.
- Valoración.
- Hipótesis diagnóstica y actividad de contraste.
- Referencia compartida y consecuencia candidata.

La primera versión de estos contratos podrá utilizar datos sintéticos y mecanismos de almacenamiento temporal mientras se completa la integración.

Los contratos deberán indicar qué operaciones modifican el estado y qué participante posee autoridad para confirmarlas.

## 11. Secuencia orientativa de construcción

### Semana 1 — Base integrada

Objetivos:

- Definir contratos compartidos.
- Seleccionar tecnologías para el prototipo.
- Construir la estructura ejecutable.
- Crear y abrir un curso.
- Editar un documento sencillo.
- Conservar contenido local.
- Preparar datos sintéticos.
- Probar una intervención del proveedor de IA de manera aislada.
- Examinar una primera representación de relaciones.

Condición de avance:

El equipo puede ejecutar una aplicación común, crear contenido y recuperarlo después de cerrar y abrir.

### Semana 2 — Versionado e integración

Objetivos:

- Conservar revisiones.
- Consultar historial.
- Comparar contenido.
- Presentar propuestas de modificación.
- Seleccionar cambios.
- Integrar la primera respuesta real del proveedor.
- Conservar una revisión resultante.
- Consolidar navegación entre curso y cuaderno.

Condición de avance:

El estudiante puede editar un material, solicitar una modificación, aceptar parte de ella y recuperar el estado anterior.

### Semana 3 — Aprendizaje y relaciones

Objetivos:

- Registrar preguntas.
- Iniciar actividades.
- Conservar respuestas.
- Incorporar pistas.
- Generar valoraciones acotadas.
- Contrastar hipótesis mediante una actividad y volver al intento.
- Relacionar actuaciones con contenidos.
- Establecer relaciones entre elementos.
- Examinar las primeras consecuencias de cambios.
- Ejecutar pruebas de recuperación.

Condición de avance:

Existe un recorrido que permite distinguir la evolución del cuaderno de la actuación del estudiante.

### Semana 4 — Integración, corrección y presentación

Objetivos:

- Corregir defectos.
- Verificar integridad.
- Revisar la experiencia inicial.
- Comprobar funcionamiento sin servicios remotos.
- Preparar una versión ejecutable reproducible.
- Realizar ensayos con participantes disponibles.
- Revisar el conjunto de datos de demostración.
- Documentar capacidades implementadas y limitaciones.
- Congelar el alcance de entrega.

Condición de finalización:

El recorrido principal puede repetirse sin depender de modificaciones manuales del código o de los datos durante la utilización ordinaria.

## 12. Criterios de aceptación de la entrega

| ID | Comprobación |
|---|---|
| REL-001 | Crear un curso desde un espacio vacío. |
| REL-002 | Crear y reorganizar secciones. |
| REL-003 | Escribir y guardar contenido con expresiones matemáticas admitidas. |
| REL-004 | Recuperar contenido después de reinicio. |
| REL-005 | Crear y consultar revisiones. |
| REL-006 | Comparar dos estados. |
| REL-007 | Solicitar una modificación mediante IA. |
| REL-008 | Rechazar una modificación sin perder contenido. |
| REL-009 | Integrar selectivamente una propuesta. |
| REL-010 | Recuperar el contenido anterior a la integración. |
| REL-011 | Detectar una propuesta basada en una revisión anterior. |
| REL-012 | Registrar una pregunta. |
| REL-013 | Crear una relación básica. |
| REL-014 | Iniciar una actividad sin revelar previamente su solución. |
| REL-015 | Registrar una respuesta y una intervención de asistencia. |
| REL-016 | Consultar una valoración delimitada. |
| REL-017 | Comprobar que aceptar una edición no eleva automáticamente una capacidad. |
| REL-018 | Continuar utilizando funciones locales ante un fallo remoto. |
| REL-019 | Exportar contenido básico. |
| REL-020 | Repetir el recorrido mediante la versión preparada para entrega. |
| REL-021 | Separar observación e hipótesis, contrastar dos alternativas, admitir indeterminación y recuperar el intento desde un fundamento. |
| REL-022 | Navegar desde dos cursos hasta el mismo elemento y mostrar también un curso aislado. |
| REL-023 | Explicar consecuencias directas e indirectas, acotar ciclos, excluir referencias históricas y registrar una revisión solo por decisión explícita. |
| REL-024 | Repetir una confirmación, interrumpir otra y comprobar que se conserva exactamente el historial confirmado. |
| REL-025 | Recuperar, renombrar, buscar y retirar un curso con advertencia sin borrar materiales compartidos. |
| REL-026 | Revisar contexto autorizado, procedencia y contención de instrucciones o resultados incompatibles sin exponer secretos. |
| REL-027 | Completar creación, edición y revisión por teclado, con señales independientes del color y estado de guardado visible. |
| REL-028 | Recorrer el caso integrado y el alternativo, reabrir y reconstruir actuaciones e historial sin atribuir dominio a la corrección. |

Cada comprobación deberá registrar su resultado efectivo durante la verificación.

## 13. Política de reducción de alcance

Si el tiempo disponible resulta insuficiente, se revisarán las capacidades en el siguiente orden.

1. Retirar elementos P3.
2. Retirar elementos P2.
3. Retirar capacidades adicionales P1.
4. Reducir modalidades y formatos.
5. Reducir diversidad de interacciones.
6. Simplificar representaciones generales.
7. Limitar el conjunto de actividades educativas admitidas.
8. Revisar expresamente el alcance P0 si todavía existe una incompatibilidad con los recursos disponibles.

Las primeras tres medidas afectan al trabajo opcional que se hubiera iniciado. Si falta el mínimo de una capacidad, registrar entrega parcial y elevar al responsable cualquier modificación de DEC-0015. Las reducciones deberán conservar la coherencia del recorrido final.

No se considerará aceptable ocultar fallos de persistencia, sustituir resultados reales por afirmaciones no comprobadas o describir funcionalidades futuras como implementadas.

## 14. Resultado esperado después de la primera entrega

Al finalizar el período inicial se espera disponer de:

- Una base de aplicación ejecutable.
- Un modelo de información inicial.
- Un mecanismo de persistencia.
- Un editor utilizable.
- Un mecanismo de revisiones.
- Una primera integración selectiva.
- Una integración inicial de IA.
- Actividades y evidencias básicas.
- Un mapa navegable con consecuencias explicadas.
- Un diagnóstico revisable con contraste y retorno.
- Un conjunto de verificaciones.
- Información sobre las dificultades de utilización encontradas.
- Una lista de decisiones pendientes para continuar el proyecto.

La continuidad posterior deberá conservar los componentes que hayan demostrado resultar adecuados y permitir reconsiderar los mecanismos experimentales.

<!-- FIN DE ARCHIVO 02_REQUIREMENTS/management/INITIAL_RELEASE_SCOPE.md -->

---

Original [02_REQUIREMENTS/management/RELEASE_COVERAGE.md](../../02_REQUIREMENTS/management/RELEASE_COVERAGE.md)

# Cobertura operativa de la primera entrega

Leer junto al [alcance y criterios REL](../../02_REQUIREMENTS/management/INITIAL_RELEASE_SCOPE.md) y las [autoridades de dominio](../../03_ARCHITECTURE/domain/BOUNDED_CONTEXTS.md). Los intervalos son inclusivos. Expandir cada fila por requisito y registrar para cada uno resultado, versión, datos, observación y limitaciones. Una prueba parcial deja abiertos los demás predicados. [B00](../../07_VERIFICATION/B00_RESULTS.md), [LAB-03](../../07_VERIFICATION/LAB03_RESULTS.md) y [LAB-04 y LAB-05](../../07_VERIFICATION/LAB04_05_RESULTS.md) aportan evidencia parcial del cuaderno, las revisiones, la selección y los conflictos. El [informe de LAB-06 y LAB-07](../../07_VERIFICATION/LAB06_07_RESULTS.md) añade evidencia sobre AC-WK-001 a 006 y AC-AI-001 a 005 con pruebas sintéticas. En 0.7.0 se comprobó una inferencia externa y dos recorridos controlados. El dictamen de entrega sigue pendiente.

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

El [ensayo de escritura 0.5.0](../../07_VERIFICATION/STUDIO_RESULTS.md) comprueba REQ-0058 al crear y clasificar de forma atómica. Sus pruebas de edición, selección, reapertura e intercambio aportan evidencia parcial a REQ-0001 a 0003, 0013 a 0015, 0059 a 0065, 0071 a 0072 y 0198 a 0201. Los [nuevos casos](../../02_REQUIREMENTS/functional/SCIENTIFIC_WORKSPACE.md) amplían la verificación de REL-001, 003, 004, 007, 019, 022, 025, 026 y 027. El [ensayo de 0.9.0](../../07_VERIFICATION/LIBRARY_RESULTS.md) aporta evidencia parcial a AC-SW-13 a 15 con dos volúmenes, texto libre, estilos de párrafo, proyecto Typst, actualización y recuperación. El [ensayo de 0.10.0](../../07_VERIFICATION/FOLIO_RESULTS.md) aporta evidencia parcial a AC-SW-16 a 18 sobre recuperación visual, alcance de las divisiones, plantillas y columnas. El [ensayo de 0.11.0](../../07_VERIFICATION/FOLDERS_RESULTS.md) aporta evidencia a AC-SW-19 sobre carpetas opcionales y conservación de los cuadernos. El [ensayo de 0.12.0](../../07_VERIFICATION/TRASH_RESULTS.md) amplía la cobertura de REQ-0320 con AC-SW-20 sobre arrastre, cambio de nombre y recuperación de eliminaciones independientes. La [verificación de 0.13.2](../../07_VERIFICATION/PAPER_RESULTS.md) añade evidencia parcial de AC-SW-21 y AC-SW-22 sobre la estructura automática, los límites del papel y la escala de escritura. El [ensayo de 0.13.3](../../07_VERIFICATION/LAYOUT_RESULTS.md) añade evidencia parcial de AC-SW-23 y AC-SW-24 sobre escala, tipografía y ajuste de paneles. Permanecen abiertos el último contexto efectivo y los estudios de teclado y lectores de pantalla sobre el recorrido completo.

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

---

Original [02_REQUIREMENTS/management/REQUIREMENTS_TRACEABILITY.md](../../02_REQUIREMENTS/management/REQUIREMENTS_TRACEABILITY.md)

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

Los [casos AC-SW-13 a 15](../../02_REQUIREMENTS/functional/SCIENTIFIC_WORKSPACE.md) se contrastan con el [informe de biblioteca](../../07_VERIFICATION/LIBRARY_RESULTS.md). Los [casos AC-SW-10 a 12](../../02_REQUIREMENTS/functional/SCIENTIFIC_WORKSPACE.md) tienen un [informe independiente de escritura](../../07_VERIFICATION/WRITER_RESULTS.md).

Los [casos AC-SW-01 a 09](../../02_REQUIREMENTS/functional/SCIENTIFIC_WORKSPACE.md) desarrollan las cuatro filas anteriores a perfiles. Consultar [resultados por caso](../../07_VERIFICATION/STUDIO_RESULTS.md) y distinguir criterios parcialmente ensayados de requisitos aceptados.

### Necesidades que precisan correspondencia específica

| Necesidad | Referencias | Alcance y límite |
|---|---|---|
| NEED-004 | REQ-0132, REQ-0173, FR-006 | Objetivo y fundamento relacionado. Falta especificar cuándo es imprescindible frente a facilitador. |
| NEED-021 | REQ-0143, REQ-0177, CST-023 | Revisar un intento sin etiquetar a su autor. Colección privada diferida. |
| NEED-027 | REQ-0103, REQ-0105, REQ-0209 | Rechazar y corregir. La discusión razonada persistente queda abierta. |
| NEED-029 | REQ-0142, REQ-0219, NFR-025 | Registro automático de asistencia conocida y entrada sin jerga. Falta medir carga repetitiva en uso real. |

La tabla general asocia familias, sin garantizar cobertura completa de cada necesidad. Para la entrega, consultar [obligaciones, autoridad y criterios](../../02_REQUIREMENTS/management/RELEASE_COVERAGE.md). Las correspondencias a requisitos futuros conservan su prioridad original.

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

---

Original [02_REQUIREMENTS/quality/QUALITY_REQUIREMENTS.md](../../02_REQUIREMENTS/quality/QUALITY_REQUIREMENTS.md)

<!-- INICIO DE ARCHIVO 02_REQUIREMENTS/quality/QUALITY_REQUIREMENTS.md -->

# Requisitos de calidad

## 1. Propósito

Una plataforma destinada a conservar años de formación intelectual deberá proporcionar propiedades que permitan confiar en su utilización prolongada.

La existencia de capacidades funcionales no garantiza que puedan utilizarse de manera satisfactoria.

Un editor puede permitir escribir ecuaciones y resultar demasiado lento.

Un sistema de versiones puede conservar documentos y producir referencias imposibles de recuperar.

Un grafo puede representar miles de relaciones y dificultar la identificación de las pertinentes.

Los requisitos de calidad establecen propiedades adicionales necesarias para examinar esas situaciones.

Los objetivos numéricos de esta edición constituyen propuestas de ingeniería pendientes de contraste mediante prototipos.

## 2. Integridad

| ID | Prioridad | Requisito |
|---|---|---|
| NFR-001 | P0 | Una operación de guardado fallida deberá conservar el último estado confirmado recuperable. |
| NFR-002 | P0 | El sistema deberá evitar confirmar una escritura que haya fallado. |
| NFR-003 | P0 | Una integración interrumpida deberá evitar estados documentales parcialmente confirmados. |
| NFR-004 | P0 | Las revisiones confirmadas deberán conservar referencias identificables. |
| NFR-005 | P0 | Las operaciones de lectura y comparación no deberán modificar los materiales examinados. |
| NFR-006 | P0 | Las operaciones de recuperación deberán conservar los antecedentes necesarios dentro del alcance definido. |
| NFR-007 | P1 | El sistema deberá identificar inconsistencias relevantes entre referencias y elementos existentes. |
| NFR-008 | P2 | Las migraciones deberán disponer de mecanismos de comprobación de integridad y recuperación. |

## 3. Disponibilidad local

| ID | Prioridad | Requisito |
|---|---|---|
| NFR-009 | P0 | La apertura del espacio local deberá permanecer disponible sin conexión a internet. |
| NFR-010 | P0 | La consulta y edición de materiales locales deberán permanecer disponibles ante fallos de IA. |
| NFR-011 | P0 | Las operaciones de guardado y comparación locales no deberán depender de solicitudes remotas. |
| NFR-012 | P0 | La indisponibilidad de una integración deberá comunicarse sin bloquear innecesariamente capacidades independientes. |
| NFR-013 | P1 | Una operación remota prolongada deberá permitir conservar el trabajo local en curso. |

## 4. Rendimiento

### 4.1. Perfil provisional de referencia

Para la primera etapa se propone utilizar un equipo de referencia con características aproximadas de uso universitario.

- Cuatro núcleos de procesamiento disponibles.
- 8 GB de memoria RAM instalada.
- Almacenamiento de estado sólido.
- Sistema operativo de escritorio admitido.
- Ejecución de una versión de distribución cuando esté disponible.

El perfil deberá ajustarse después de identificar los dispositivos reales del equipo y de los participantes.

### 4.2. Conjunto provisional de datos

- 20 cursos.
- 10 proyectos.
- 500 secciones.
- 5 000 bloques.
- 1 000 relaciones.
- 2 000 revisiones.
- Un documento de trabajo de 100 KB.
- Dos revisiones comparables de hasta 100 KB cada una.

Estos valores constituyen cargas sintéticas iniciales.

No representan límites definitivos del producto.

### 4.3. Objetivos iniciales

| ID | Prioridad | Operación | Objetivo propuesto |
|---|---|---|---|
| NFR-014 | P1 | Inicio hasta interacción local | Hasta 4 s en p95. |
| NFR-015 | P1 | Apertura de un documento local de referencia | Hasta 750 ms en p95. |
| NFR-016 | P1 | Respuesta visual a escritura ordinaria | Hasta 100 ms en p95. |
| NFR-017 | P1 | Búsqueda local sobre el conjunto de referencia | Hasta 1 s en p95. |
| NFR-018 | P1 | Comparación textual de revisiones de referencia | Hasta 2 s en p95. |
| NFR-019 | P1 | Cambio de perspectiva con representación acotada | Hasta 1 s en p95. |
| NFR-020 | P1 | Confirmación de una operación local de guardado ordinario | Hasta 1 s en p95. |

El percentil 95 representa un valor por debajo o igual al cual se encuentran aproximadamente el 95 % de las observaciones del conjunto medido, según el procedimiento de cálculo seleccionado.

La evaluación deberá registrar tamaño de muestra, condiciones, versión y procedimiento.

Las operaciones remotas deberán medirse independientemente de la respuesta local de la interfaz.

## 5. Capacidad de respuesta

| ID | Prioridad | Requisito |
|---|---|---|
| NFR-021 | P0 | Las operaciones remotas prolongadas no deberán impedir la utilización ordinaria de capacidades locales independientes. |
| NFR-022 | P0 | El sistema deberá indicar el estado de una operación perceptiblemente prolongada. |
| NFR-023 | P1 | Las operaciones cancelables deberán comunicar la solicitud y resultado de cancelación. |
| NFR-024 | P1 | El sistema deberá evitar representar simultáneamente una cantidad de elementos que comprometa innecesariamente la navegación. |

## 6. Usabilidad

| ID | Prioridad | Requisito |
|---|---|---|
| NFR-025 | P0 | El estudiante deberá poder comenzar sin comprender conceptos internos de arquitectura. |
| NFR-026 | P0 | El mecanismo de integración deberá poder utilizarse sin conocimientos previos de Git. |
| NFR-027 | P0 | La interfaz deberá distinguir contenido vigente, contenido anterior y modificaciones propuestas. |
| NFR-028 | P0 | Las operaciones con consecuencias relevantes deberán comunicar su efecto antes de una confirmación irreversible. |
| NFR-029 | P0 | El estado del guardado deberá resultar identificable. |
| NFR-030 | P1 | La creación del primer curso y de su primera sección deberá poder realizarse sin consultar documentación especializada. |
| NFR-031 | P1 | Los mensajes de error deberán indicar el problema y una acción posible cuando exista. |
| NFR-032 | P1 | La navegación deberá permitir recuperar la ubicación anterior después de consultar un elemento relacionado. |

## 7. Accesibilidad

| ID | Prioridad | Requisito |
|---|---|---|
| NFR-033 | P0 | Las diferencias entre revisiones deberán disponer de señales adicionales al color. |
| NFR-034 | P0 | Las operaciones fundamentales de creación, edición y revisión deberán disponer de acceso mediante teclado dentro de la plataforma objetivo. |
| NFR-035 | P1 | La interfaz deberá admitir ampliación de contenido sin impedir las operaciones principales. |
| NFR-036 | P1 | Los elementos interactivos deberán proporcionar identificación comprensible. |
| NFR-037 | P2 | Las evaluaciones deberán considerar alternativas de expresión cuando la modalidad introduzca dificultades ajenas al objetivo. |
| NFR-038 | P2 | Los materiales audiovisuales deberán contemplar transcripciones o alternativas cuando estén disponibles. |

El cumplimiento de estándares específicos de accesibilidad deberá examinarse posteriormente mediante criterios y verificaciones especializadas.

## 8. Privacidad y seguridad

| ID | Prioridad | Requisito |
|---|---|---|
| NFR-039 | P0 | Los materiales personales deberán conservar una condición privada predeterminada. |
| NFR-040 | P0 | Las credenciales de proveedores no deberán incorporarse de manera fija al código distribuido. |
| NFR-041 | P0 | Los registros técnicos deberán evitar incluir innecesariamente contenido privado y credenciales. |
| NFR-042 | P0 | La transmisión externa de materiales deberá limitarse al alcance permitido. |
| NFR-043 | P0 | Los materiales importados no deberán adquirir autoridad para modificar permisos o ejecutar acciones externas. |
| NFR-044 | P0 | La aplicación deberá distinguir las solicitudes del estudiante de las instrucciones presentes dentro de una fuente. |
| NFR-045 | P1 | La configuración de proveedores deberá poder retirarse sin eliminar los cuadernos asociados. |
| NFR-046 | P2 | La compartición deberá verificar permisos sobre los elementos y sus referencias. |
| NFR-047 | P2 | Los mecanismos de eliminación deberán considerar copias y antecedentes dentro del alcance de conservación definido. |
| NFR-048 | P2 | Las operaciones sensibles deberán disponer de mecanismos de recuperación o confirmación proporcionales al riesgo. |

La arquitectura de seguridad deberá desarrollar posteriormente el modelo de amenazas y las medidas correspondientes.

## 9. Interoperabilidad

| ID | Prioridad | Requisito |
|---|---|---|
| NFR-049 | P0 | Los materiales fundamentales deberán poder exportarse mediante formatos interpretables fuera de la aplicación. |
| NFR-050 | P0 | Las expresiones matemáticas admitidas deberán conservar una representación fuente recuperable. |
| NFR-051 | P1 | Los formatos de intercambio deberán poder identificar su versión cuando exista riesgo de incompatibilidad. |
| NFR-052 | P2 | La exportación integral deberá distinguir referencias incluidas y recursos externos ausentes. |
| NFR-053 | P2 | Una exportación de continuidad deberá poder someterse a una prueba de restauración. |

## 10. Mantenibilidad

| ID | Prioridad | Requisito |
|---|---|---|
| NFR-054 | P0 | Las responsabilidades de edición, persistencia, versionado, IA y evaluación deberán disponer de límites identificables. |
| NFR-055 | P0 | Las reglas fundamentales de identidad y revisión deberán evitar duplicaciones incompatibles entre componentes. |
| NFR-056 | P0 | La integración con un proveedor deberá poder probarse mediante mecanismos controlados. |
| NFR-057 | P1 | Los contratos compartidos deberán conservar una definición identificable. |
| NFR-058 | P1 | Las operaciones fundamentales deberán poder verificarse independientemente de la interfaz gráfica cuando resulte aplicable. |
| NFR-059 | P1 | La modificación de una rúbrica no deberá exigir modificar el contenido original de las actuaciones. |
| NFR-060 | P2 | El sistema deberá permitir introducir nuevas perspectivas sin reconstruir las identidades de todos los elementos. |

## 11. Recuperación

| ID | Prioridad | Requisito |
|---|---|---|
| NFR-061 | P0 | El sistema deberá recuperar el último estado confirmado después de un cierre ordinario. |
| NFR-062 | P0 | El sistema deberá tratar un cierre inesperado sin destruir las revisiones previamente confirmadas dentro de las garantías de almacenamiento disponibles. |
| NFR-063 | P1 | La aplicación deberá contemplar recuperación de trabajo no confirmado cuando exista información suficiente. |
| NFR-064 | P1 | El estudiante deberá poder producir una copia de respaldo de sus materiales dentro del alcance admitido. |
| NFR-065 | P2 | Los respaldos deberán poder verificarse antes de considerarse recuperables. |
| NFR-066 | P2 | Una restauración fallida deberá evitar destruir la última copia íntegra disponible. |

## 12. Observabilidad

| ID | Prioridad | Requisito |
|---|---|---|
| NFR-067 | P0 | Los errores de operaciones fundamentales deberán permitir identificar la etapa en que ocurrió el fallo. |
| NFR-068 | P1 | Las operaciones remotas deberán permitir identificar tiempos de ejecución y categorías de fallo sin exigir registrar materiales completos. |
| NFR-069 | P1 | Los responsables de desarrollo deberán poder distinguir errores de proveedor, procesamiento, representación y persistencia. |
| NFR-070 | P2 | Las mediciones voluntarias de producto deberán distinguirse de los registros educativos personales. |

## 13. Calidad de las interpretaciones educativas

| ID | Prioridad | Requisito |
|---|---|---|
| NFR-071 | P0 | Las valoraciones deberán indicar su objeto de evaluación. |
| NFR-072 | P0 | Las conclusiones deberán permitir identificar limitaciones relevantes de información. |
| NFR-073 | P0 | Las evaluaciones automatizadas deberán identificarse como tales. |
| NFR-074 | P1 | Una actividad deberá poder examinarse bajo criterios explícitos. |
| NFR-075 | P2 | Los cambios de instrumentos deberán permitir identificar posibles discontinuidades históricas. |
| NFR-076 | P2 | Las políticas de recomendación deberán poder explicar los antecedentes principales utilizados. |

## 14. Evaluación posterior

Los objetivos de rendimiento y calidad deberán trasladarse a escenarios verificables en `07_VERIFICATION/`.

Una medición deberá identificar el entorno, la versión del sistema, los datos utilizados y los resultados observados.

El cumplimiento de los objetivos técnicos no establecerá por sí solo la efectividad educativa del producto.

<!-- FIN DE ARCHIVO 02_REQUIREMENTS/quality/QUALITY_REQUIREMENTS.md -->

---

Original [02_REQUIREMENTS/scenarios/USER_JOURNEYS.md](../../02_REQUIREMENTS/scenarios/USER_JOURNEYS.md)

<!-- INICIO DE ARCHIVO 02_REQUIREMENTS/scenarios/USER_JOURNEYS.md -->

# Recorridos de experiencia del estudiante

## 1. Propósito

Los recorridos describen experiencias completas que atraviesan varias capacidades del producto.

Su finalidad es conservar la continuidad de la actividad del estudiante durante el diseño de componentes especializados.

Cada recorrido incluye una motivación, una secuencia de trabajo, alternativas y un resultado esperado.

## 2. JRN-001 — Comenzar desde un espacio vacío

**Prioridad.** P0.

### Contexto

Una estudiante comienza una asignatura de Señales y Sistemas.

Dispone de un sílabo y algunos apuntes.

Todavía desconoce cómo desea organizar sus materiales.

### Recorrido

1. Abre U-MindFlow.
2. Encuentra un espacio personal inicialmente vacío.
3. Decide crear un curso.
4. Introduce su nombre y, opcionalmente, una descripción.
5. El curso aparece en su perspectiva de cursos.
6. Accede al espacio interior.
7. Crea una sección o selecciona un mecanismo de construcción asistida.
8. Comienza a incorporar contenido.
9. Cierra la aplicación.
10. Regresa posteriormente y continúa desde el trabajo conservado.

### Alternativas

La estudiante puede comenzar desde una pregunta, proyecto o cuaderno cuando esas modalidades se encuentren disponibles.

La utilización de IA será opcional.

### Resultado esperado

La estudiante puede comenzar a trabajar sin configurar previamente una carrera, una malla curricular o una colección completa de categorías.

## 3. JRN-002 — Construir una estructura a partir de fuentes

**Prioridad.** P1 para generación asistida. P0 para construcción manual.

### Contexto

Un estudiante debe comprender una tecnología desconocida.

Dispone de varias fuentes y desea elaborar un cuaderno de referencia.

### Recorrido

1. Crea un espacio de trabajo.
2. Incorpora los materiales disponibles.
3. Identifica qué fuentes pudieron procesarse.
4. Establece el objetivo y la profundidad deseada.
5. Decide construir una estructura manualmente o solicitar una propuesta.
6. Examina la organización sugerida.
7. Modifica títulos, dependencias y posiciones.
8. Rechaza contenidos irrelevantes.
9. Conserva la estructura elegida.
10. Comienza a desarrollar las secciones.

### Situación alternativa

Dos de las cinco fuentes presentan problemas de lectura.

La plataforma informa qué materiales quedaron fuera del análisis y permite continuar con las fuentes disponibles.

### Resultado esperado

El estudiante dispone de una estructura modificable y puede distinguir qué parte fue propuesta por el sistema.

## 4. JRN-003 — Integrar explicaciones sucesivas

**Prioridad.** P0.

### Contexto

El estudiante dispone de una explicación sobre una propiedad matemática.

Después de revisar el material identifica una dificultad y solicita una explicación adicional.

La segunda respuesta mejora dos aspectos fundamentales y elimina un ejemplo que el estudiante considera especialmente útil.

### Recorrido

1. Abre la explicación original.
2. Solicita una revisión o incorpora una segunda explicación.
3. El sistema genera una propuesta independiente.
4. La plataforma presenta las diferencias.
5. El estudiante identifica las modificaciones relevantes.
6. Acepta una corrección matemática.
7. Incorpora una aclaración.
8. Rechaza la eliminación de su ejemplo.
9. Modifica manualmente otro fragmento.
10. Examina el resultado integrado.
11. Confirma la operación.
12. Consulta la versión anterior y verifica qué cambió.

### Resultado esperado

El cuaderno conserva una explicación integrada, los antecedentes necesarios y las decisiones realizadas por el estudiante.

La incorporación no modifica automáticamente las valoraciones de capacidad.

## 5. JRN-004 — Cambiar una estructura sin perder conocimiento

**Prioridad.** P0 para reorganización básica. P1 para perspectivas múltiples.

### Contexto

El estudiante comenzó organizando sus materiales mediante cursos.

Posteriormente inicia un proyecto que utiliza conceptos de dos asignaturas.

### Recorrido

1. Crea el proyecto.
2. Busca un elemento anteriormente estudiado.
3. Lo incorpora mediante una referencia.
4. Conserva la ubicación dentro del curso original.
5. Reorganiza la estructura del proyecto.
6. Consulta el material desde ambos contextos.
7. Modifica su contenido o selecciona una revisión concreta.
8. Examina qué perspectivas utilizan el elemento.

### Resultado esperado

El estudiante puede reutilizar conocimientos y materiales sin crear copias independientes innecesarias.

## 6. JRN-005 — Descubrir un error y examinar sus consecuencias

**Prioridad.** P0 dentro del alcance experimental.

### Contexto

Una estudiante descubre que había utilizado una propiedad matemática omitiendo una condición necesaria.

La propiedad aparece en varios documentos.

### Recorrido

1. Localiza la explicación.
2. Corrige la condición de validez.
3. Registra una justificación opcional.
4. Consulta los elementos relacionados.
5. Identifica los documentos que utilizan la explicación.
6. Examina el contexto de cada utilización.
7. Marca aquellos que requieren revisión.
8. Conserva los que permanecen válidos.
9. Regresa al problema que originó la corrección.

### Resultado esperado

La plataforma facilita la identificación de consecuencias sin declarar automáticamente incorrectos todos los elementos relacionados.

## 7. JRN-006 — Comprobar una capacidad

**Prioridad.** P0.

### Contexto

Un estudiante acaba de estudiar una propiedad y desea comprobar si podría utilizarla sin consultar la solución.

### Recorrido

1. Selecciona el contenido.
2. Inicia una actividad de comprobación.
3. Selecciona las condiciones de asistencia disponibles.
4. Recibe una tarea pertinente.
5. Formula una respuesta.
6. Solicita una pista si lo considera necesario.
7. Completa el procedimiento.
8. Recibe una valoración delimitada.
9. Consulta los criterios y observaciones.
10. Guarda la actuación y su contexto.
11. Regresa al cuaderno.

### Resultado esperado

El estudiante puede distinguir la calidad del material que conserva de la actuación que acaba de realizar.

## 8. JRN-007 — Reparar una dificultad y continuar

**Prioridad.** P0 dentro del alcance experimental.

### Contexto

Una estudiante intenta resolver un problema de comunicaciones y se bloquea durante una transformación matemática.

### Recorrido

1. Conserva su intento inicial.
2. Solicita ayuda para localizar la dificultad.
3. La plataforma identifica posibles explicaciones.
4. Elige una actividad breve de contraste.
5. Descubre una dificultad relacionada con un cambio de variable.
6. Revisa el fundamento correspondiente.
7. Realiza una comprobación adicional.
8. Regresa al punto de interrupción.
9. Intenta continuar con el problema original.

### Resultado esperado

La actividad de reparación conserva su relación con la dificultad que la motivó.

## 9. JRN-008 — Aprender mediante una explicación oral

**Prioridad.** P2.

### Contexto

Un estudiante desea comprobar si puede enseñar un concepto a una persona sin conocimientos previos.

### Recorrido

1. Selecciona el conocimiento.
2. Define el destinatario de la explicación.
3. Inicia una sesión oral.
4. Desarrolla su interpretación.
5. Recibe una pregunta aclaratoria.
6. Introduce un ejemplo adicional.
7. Revisa la transcripción.
8. Corrige posibles errores de reconocimiento.
9. Examina una valoración que distingue precisión conceptual y comunicación.
10. Conserva la actividad según sus preferencias.

### Resultado esperado

El estudiante puede utilizar una modalidad oral sin que cada imprecisión de transcripción se atribuya automáticamente a su comprensión.

## 10. JRN-009 — Recuperar una pregunta anterior

**Prioridad.** P2.

### Contexto

Una estudiante registró meses atrás una pregunta que todavía no podía investigar.

Durante ese período ha adquirido conocimientos relacionados.

### Recorrido

1. Consulta su colección de preguntas.
2. Reconoce una pregunta anteriormente postergada.
3. Examina el contexto original.
4. Consulta los nuevos materiales y capacidades relacionadas.
5. Decide si desea retomarla.
6. Modifica su formulación.
7. Conserva el antecedente.
8. Inicia una nueva exploración.

### Resultado esperado

La evolución de la pregunta permanece identificable.

## 11. JRN-010 — Descubrir qué puedo construir

**Prioridad.** P2.

### Contexto

Un estudiante ha finalizado varios cursos y desea desarrollar un proyecto personal.

Todavía desconoce qué opciones son compatibles con sus capacidades.

### Recorrido

1. Selecciona intereses y recursos disponibles.
2. Consulta conocimientos y actividades anteriores.
3. Solicita posibilidades de aplicación.
4. Examina los fundamentos de cada sugerencia.
5. Identifica restricciones.
6. Compara alternativas.
7. Selecciona un proyecto.
8. Define una primera actividad que permita comprobar su viabilidad.

### Resultado esperado

La recomendación permite explorar posibilidades sin atribuir conocimientos que todavía no se han comprobado.

## 12. JRN-011 — Continuar sin conexión

**Prioridad.** P0.

### Contexto

El estudiante pierde acceso a internet mientras trabaja.

### Recorrido

1. La plataforma identifica la indisponibilidad de servicios remotos.
2. El estudiante continúa leyendo y editando sus materiales locales.
3. Consulta versiones anteriores.
4. Conserva preguntas y modificaciones.
5. Intenta utilizar una capacidad remota.
6. Recibe una indicación de indisponibilidad.
7. Recupera posteriormente la conexión.
8. Decide si desea repetir la operación remota.

### Resultado esperado

La indisponibilidad de servicios externos no provoca pérdida de trabajo local confirmado.

## 13. JRN-012 — Recuperar la formación acumulada

**Prioridad.** P2.

### Contexto

Una persona desea examinar cómo ha evolucionado durante el último año.

### Recorrido

1. Selecciona un período.
2. Consulta las organizaciones anteriores.
3. Identifica preguntas formuladas.
4. Examina interpretaciones revisadas.
5. Recupera errores corregidos.
6. Consulta actividades realizadas.
7. Reconoce capacidades nuevas o pendientes de revisión.
8. Examina los objetivos que modificó.
9. Conserva una reflexión personal.

### Resultado esperado

La síntesis permite comprender acontecimientos relevantes y acceder a sus fundamentos.

## 14. JRN-013 — Abandonar o migrar la plataforma

**Prioridad.** P0 para exportación básica. P2 para portabilidad integral.

### Contexto

El estudiante desea trasladar sus materiales a otro entorno o dejar de utilizar UMF.

### Recorrido

1. Selecciona los elementos que desea recuperar.
2. Examina los formatos disponibles.
3. Consulta qué información conservará cada formato.
4. Ejecuta la exportación.
5. Comprueba los archivos obtenidos.
6. Identifica recursos externos cuya disponibilidad depende de terceros.
7. Conserva una copia utilizable.

### Resultado esperado

El estudiante puede recuperar sus materiales mediante un procedimiento comprensible.

<!-- FIN DE ARCHIVO 02_REQUIREMENTS/scenarios/USER_JOURNEYS.md -->

---

Original [02_REQUIREMENTS/scenarios/USE_CASES.md](../../02_REQUIREMENTS/scenarios/USE_CASES.md)

<!-- INICIO DE ARCHIVO 02_REQUIREMENTS/scenarios/USE_CASES.md -->

# Casos de uso de U-MindFlow

## 1. Convenciones

Los casos de uso siguientes especifican interacciones relevantes para el alcance inicial y su evolución.

Los detalles visuales se desarrollarán en `04_DESIGN/`.

Las referencias a actores automáticos describen responsabilidades lógicas.

## 2. UC-0001 — Crear un curso

**Actor principal.** Estudiante.

**Prioridad.** P0.

**Precondición.** Existe un espacio personal disponible.

### Flujo principal

1. El estudiante solicita crear un curso.
2. El sistema solicita una denominación.
3. El estudiante proporciona el nombre.
4. El sistema identifica el nuevo elemento.
5. El sistema lo incorpora a la perspectiva correspondiente.
6. El estudiante accede al curso.

### Alternativas

- Nombre vacío.
- Nombre coincidente con otro curso.
- Cancelación.
- Fallo de almacenamiento.

### Resultado

Existe un curso recuperable.

La coincidencia de nombres deberá manejarse sin provocar una sustitución involuntaria de un elemento existente.

## 3. UC-0002 — Crear y reorganizar una estructura

**Prioridad.** P0.

### Flujo principal

1. El estudiante abre un curso o cuaderno.
2. Crea una sección.
3. Añade una subsección.
4. Modifica su denominación.
5. Cambia su posición.
6. Conserva la organización.
7. Consulta nuevamente el contenido.

### Alternativas

- Movimiento inválido que produciría una jerarquía circular.
- Eliminación de un elemento referenciado.
- Fallo durante la persistencia.

### Resultado

La estructura conserva las referencias y modificaciones pertinentes.

## 4. UC-0003 — Incorporar contenido

**Prioridad.** P0.

### Flujo principal

1. El estudiante selecciona una sección.
2. Introduce contenido manualmente o mediante una importación admitida.
3. El sistema conserva la información de procedencia disponible.
4. El estudiante modifica el contenido.
5. El sistema guarda el resultado.
6. La aplicación permite recuperar el material.

### Alternativas

- Formato incompatible.
- Expresión matemática incompleta.
- Fallo de lectura.
- Cancelación.

### Resultado

El contenido queda asociado al cuaderno y puede modificarse posteriormente.

## 5. UC-0004 — Solicitar una modificación mediante IA

**Prioridad.** P0.

### Precondición

Existe una revisión identificable del contenido que se desea examinar.

### Flujo principal

1. El estudiante selecciona el contenido.
2. Indica la modificación deseada.
3. El sistema determina el contexto que utilizará.
4. El estudiante puede examinar o ajustar el alcance cuando corresponda.
5. Se solicita la intervención al proveedor configurado.
6. El sistema recibe una aportación.
7. La aportación se presenta como propuesta independiente.
8. El documento vigente permanece disponible.

### Alternativas

- Servicio no disponible.
- Solicitud cancelada.
- Respuesta incompleta.
- Respuesta incompatible con el formato admitido.
- Modificación simultánea del documento.

### Resultado

Existe una propuesta atribuible y revisable o una indicación de fallo.

## 6. UC-0005 — Integrar modificaciones seleccionadas

**Prioridad.** P0.

### Precondición

Existe una propuesta y un estado de referencia identificable.

### Flujo principal

1. El sistema compara las aportaciones.
2. Presenta las modificaciones identificadas.
3. El estudiante selecciona los cambios que desea incorporar.
4. Rechaza o conserva pendientes los restantes.
5. El estudiante examina el resultado.
6. Confirma la integración.
7. El sistema conserva una nueva revisión.
8. El estado anterior permanece recuperable.

### Alternativas

- Se rechazan todos los cambios.
- Existe un conflicto entre modificaciones.
- El documento vigente ha cambiado.
- El estudiante edita manualmente el resultado.
- Falla el almacenamiento.

### Resultado

Los cambios aceptados quedan incorporados sin pérdida silenciosa del contenido anterior.

## 7. UC-0006 — Comparar revisiones

**Prioridad.** P0.

### Flujo principal

1. El estudiante consulta el historial.
2. Selecciona dos revisiones.
3. El sistema recupera sus contenidos.
4. Presenta diferencias.
5. El estudiante examina incorporaciones, eliminaciones y modificaciones.
6. Puede regresar a la revisión vigente.

### Resultado

La comparación no modifica por sí sola el contenido seleccionado.

## 8. UC-0007 — Restaurar contenido anterior

**Prioridad.** P0.

### Flujo principal

1. El estudiante selecciona una revisión anterior.
2. Solicita recuperar su contenido.
3. El sistema presenta el efecto de la operación.
4. El estudiante confirma.
5. El sistema registra la recuperación.
6. Se mantiene la posibilidad de consultar los antecedentes posteriores a la revisión recuperada.

### Resultado

Existe un estado vigente basado en el contenido seleccionado sin eliminación automática de las evidencias posteriores.

## 9. UC-0008 — Establecer una relación

**Prioridad.** P0.

### Flujo principal

1. El estudiante selecciona un elemento.
2. Selecciona otro elemento relacionado.
3. Indica el tipo de relación.
4. Puede incorporar una justificación.
5. El sistema conserva la relación.
6. La relación puede consultarse desde los contextos pertinentes.

### Alternativas

- Relación duplicada.
- Relación incompatible con las reglas de una estructura específica.
- Elemento inexistente.
- Relación sugerida pendiente de aceptación.

## 10. UC-0009 — Resolver una actividad

**Prioridad.** P0.

### Flujo principal

1. El estudiante inicia una actividad.
2. El sistema conserva el enunciado correspondiente.
3. El estudiante formula su respuesta.
4. Puede solicitar ayuda.
5. El sistema conserva las intervenciones conocidas.
6. El estudiante finaliza o interrumpe el intento.
7. El resultado queda disponible para revisión.

### Alternativas

- Ausencia de respuesta.
- Respuesta parcial.
- Abandono voluntario.
- Solicitud de solución completa.
- Cancelación de una intervención.

### Resultado

El sistema conserva la actuación sin exigir un resultado correcto.

## 11. UC-0010 — Examinar una valoración

**Prioridad.** P0.

### Flujo principal

1. La plataforma identifica la capacidad examinada.
2. Aplica el procedimiento de valoración disponible.
3. Presenta el resultado.
4. Indica los criterios y limitaciones pertinentes.
5. El estudiante consulta la actuación relacionada.
6. Puede registrar desacuerdo o una observación.
7. El resultado permanece vinculado a su contexto.

### Resultado

La valoración puede distinguirse de la actuación original.

## 12. UC-0011 — Registrar una pregunta

**Prioridad.** P0.

### Flujo principal

1. El estudiante identifica una inquietud.
2. Registra su formulación.
3. Puede relacionarla con un material.
4. La conserva como pregunta abierta.
5. Puede recuperarla y modificarla posteriormente.

### Resultado

La pregunta existe aunque todavía no disponga de una respuesta.

## 13. UC-0012 — Consultar consecuencias de un cambio

**Prioridad.** P0 dentro del alcance experimental.

### Flujo principal

1. El estudiante selecciona una revisión o elemento modificado.
2. El sistema identifica referencias y relaciones pertinentes.
3. Presenta elementos posiblemente afectados.
4. Explica las relaciones utilizadas.
5. El estudiante examina cada caso.
6. Puede registrar una decisión de revisión.

### Resultado

Se dispone de una colección de consecuencias potenciales sin invalidación automática.

## 14. UC-0013 — Exportar un cuaderno

**Prioridad.** P0.

### Flujo principal

1. El estudiante selecciona el cuaderno.
2. Selecciona un formato disponible.
3. El sistema indica las limitaciones relevantes.
4. El estudiante selecciona el destino.
5. Se genera el archivo.
6. El sistema informa del resultado.

### Alternativas

- Destino no disponible.
- Permisos insuficientes.
- Formato incompatible con determinados elementos.
- Cancelación.
- Fallo de escritura.

## 15. UC-0014 — Recuperar una sesión

**Prioridad.** P0.

### Flujo principal

1. El estudiante vuelve a abrir la aplicación.
2. El sistema recupera el espacio personal.
3. Identifica los materiales utilizados anteriormente.
4. Permite acceder al último contexto de trabajo disponible.
5. El estudiante continúa su actividad.

### Resultado

El contenido confirmado previamente permanece íntegro y accesible.

## 16. UC-0015 — Importar una fuente externa

**Prioridad.** P1.

### Flujo principal

1. El estudiante selecciona una fuente.
2. El sistema examina su formato.
3. Procesa los contenidos admitidos.
4. Identifica limitaciones o fallos parciales.
5. Conserva la referencia y los materiales autorizados.
6. Permite utilizar la fuente en actividades posteriores.

### Resultado

La plataforma distingue la fuente original de las representaciones obtenidas durante su procesamiento.

## 17. UC-0016 — Contrastar una dificultad

**Prioridad.** P0. El estudiante solicita revisar un intento conservado. La plataforma muestra el paso observado, alternativas y su fundamento. El estudiante puede discrepar, consultar el fundamento, ensayar una comprobación distinta y regresar al intento. Conservar por separado actuaciones, ayudas y evolución de cada hipótesis. Si faltan contexto o respuesta, indicar la limitación y permitir continuar. Una convención distinta coherente puede descartar el supuesto error.

<!-- FIN DE ARCHIVO 02_REQUIREMENTS/scenarios/USE_CASES.md -->
