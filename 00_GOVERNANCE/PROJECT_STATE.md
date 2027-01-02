<!-- INICIO DE ARCHIVO 00_GOVERNANCE/PROJECT_STATE.md -->

# Estado actual de U-MindFlow

| Campo | Valor |
|---|---|
| Identificador | `UMF-PROJECT-STATE` |
| Edición | 0.23 |
| Fecha de referencia | 2026-12-30 |
| Base documental | `000_UMindFlow_v0.4.md` |
| Etapa general | Prototipo 0.15.1. Doce laboratorios con evidencia experimental. Aceptación de la entrega pendiente |
| Fuentes | Inspección local, directrices operativas y registro de decisiones |

## 1. Finalidad

Este documento permite recuperar la situación efectiva de U-MindFlow sin reconstruir la totalidad de sus conversaciones y documentos históricos.

Deberá actualizarse cuando ocurra un cambio relevante en el desarrollo, se cierre una incertidumbre, se produzca una verificación importante o se modifique la prioridad del trabajo.

Su información deberá corresponder a hechos identificables.

Cuando un elemento todavía no haya sido inspeccionado o comprobado, se indicará expresamente.

## 2. Situación general

U-MindFlow dispone de una memoria fundacional extensa que desarrolla las motivaciones del producto, la perspectiva del estudiante, la naturaleza del entendimiento, la estructuración del conocimiento, el versionado, la asistencia de inteligencia artificial y las posibilidades de evolución de la plataforma.

El responsable ha considerado que la edición 0.4 constituye una base suficiente para continuar con el desarrollo de los documentos especializados.

El árbol documental se ha inspeccionado directamente. Rigen DEC-0001 a DEC-0008, DEC-0014 a DEC-0017, DEC-0019 y DEC-0020. DEC-0009 a DEC-0013 y DEC-0018 siguen propuestas. Las directrices operativas sobre autonomía, historia e incertidumbre se aplican desde ahora.

## 3. Estado por ámbito

| Ámbito | Situación a la fecha de referencia | Próxima evidencia |
|---|---|---|
| Gobierno | Ocho documentos presentes, aprobación parcial | Revisión de A00 y responsables |
| Fundamentos | Catorce documentos, resoluciones reconstruidas desde el final de FR-012 | Revisión conceptual independiente |
| Requisitos | Diecisiete documentos, 328 requisitos funcionales, 76 de calidad y 38 restricciones | Resultados por criterio |
| Arquitectura | Veinte ADR propuestos y evidencia de LAB-01 a LAB-12 | Revisar límites de escala y experiencia educativa |
| Diseño y planificación | IPC v1, 56 operaciones, 153 muestras, documentos v1 a v8 y SQL v9 | Usabilidad del editor y criterios REL pendientes |
| Sistemas | 0.14.1 permite reorganizar bloques, retirar ramas y conservar la jerarquía de títulos al componer el cuaderno Typst | Prueba de uso en contextos distintos |
| Verificación | Fourier y unidades con datos sintéticos, una consulta real a GPT y mediciones de S1 a S3 | Accesibilidad, fallos físicos y validación educativa |
| Investigación y operaciones | Paquete experimental probado en contenedor. Sin estudios educativos ni publicación | Piloto y pruebas de recuperación posteriores |
| Espacio de trabajo | Preguntas auxiliares y compilaciones regenerables | Comparación con originales tras cada cambio |

La base documental está en `master` sobre `9b14e67`. La implementación independiente está en `main` sobre `41e3374`. El avance hasta 0.15.1 está en los árboles de trabajo locales, incluidos archivos nuevos sin seguimiento. Para recuperar el estado completo conservar ambos árboles. Consultar el [registro operativo](../09_OPERATIONS/ENGINEERING_ENVIRONMENT.md) y la [identificación de 0.14.1](../07_VERIFICATION/TYPOGRAPHY_RESULTS.md).

En 0.14.0, al faltar la base de la biblioteca principal en `shelves-v3`, la aplicación copia primero la de `shelves-v2` si está disponible. Conserva el original. Los cambios que se hagan después en cada biblioteca son independientes. Una revisión que incluye estilos de títulos, encabezado o pie usa una instantánea v7. Sin esos estilos se escribe v6. Ver las [precauciones para el cambio de versión](../09_OPERATIONS/ENGINEERING_ENVIRONMENT.md).

Las versiones 0.12.0, 0.13.0, 0.13.1, 0.13.2 y 0.13.3 comparten `shelves-v2/lab.sqlite`. Si falta ese espacio y hay una base anterior cerrada se copia en orden de preferencia desde `shelves`, `folio`, `library`, `writer`, `lab12`, `lab09`, `studio`, `lab07`, `lab05`, `lab03` o `b00`. En esas versiones el escritorio usa SQL v9 y escribe las revisiones nuevas en instantáneas v6. La copia y su origen anterior a 0.12.0 evolucionan por separado. Almacenamiento local y copias sin cifrado. Las verificaciones se hacen con datos sintéticos.

## 4. Actividad actual

### 4.1. Fase principal

Se revisó el corpus frente a la experiencia de Electromagnetismo. El [informe transversal](../07_VERIFICATION/SCIENTIFIC_WORKSPACE_REVIEW.md) identifica brechas, propuestas y límites del ensayo. El corte 0.7.0 permite volver al intento desde una pregunta de contraste, retomar la edición protegida y abrir una copia en otra ventana. El incremento 0.8.0 desarrolla la [escritura visual y por fuente](../04_DESIGN/WRITING_PROFILES.md), con Typst recomendado y perfiles Markdown y LaTeX. El incremento 0.9.0 separa la biblioteca, el índice y los archivos. La primera página se abre en blanco y el título impreso es opcional. En 0.10.0 cada división del cuaderno admite un proyecto y una publicación propios bajo una revisión común. El panel de plantillas y las páginas compiladas se alternan en Visual. En 0.10.1 se pueden desplegar varios cuadernos a la vez y abrir directamente una división. Los cuadernos anteriores conservan sus historiales independientes. En 0.11.0 las carpetas de la biblioteca admiten nombres libres, subcarpetas y libros. La clasificación académica permanece en el mapa. En 0.12.0 el menú contextual ofrece cambio de nombre, traslado y eliminación. La papelera conserva borradores e historiales y permite restituir una rama sin recuperar elementos retirados en otra operación. El arrastre y el selector comparten las reglas de destino. La vista estructural de LaTeX no equivale a una compilación TeX. Continúan pendientes la evaluación con estudiantes, la importación de proyectos libres y la revisión de fidelidad. A00 conserva pendientes de gobierno.

### 4.2. Objetivo inmediato

El 29 de diciembre se fijaron dos directrices para simplificar la asistencia y el mapa y acompañar al estudiante por voz y chat. El [recorrido del mentor](../04_DESIGN/CONVERSATIONAL_MENTOR.md) cuenta con una primera implementación por texto. La voz y la validación de la experiencia con estudiantes siguen pendientes. La [auditoría de gteran](../07_VERIFICATION/audits/gteran_2026_12_29/README.md) distingue las ideas visuales de V5 del producto local 0.12.0, que aún utiliza consultas de texto individuales.

La revisión visual toma como referencia las [catorce maquetas del cuaderno, mentor y versiones](../04_DESIGN/notebook_mockups/README.md) en dos temas. La participación automática se ensaya como alternativa al cambio manual entre cuatro preferencias. Los ejemplos son simulaciones independientes del producto. Por indicación del responsable, el mapa será el último frente de rediseño entre las seis capacidades prioritarias.

En [0.15.0](../07_VERIFICATION/COMPOSER_RESULTS.md) la construcción del cuaderno se organiza en Estructuras, Plantillas y Página. En 0.15.1 los accesos pasan a una barra vertical que se abre a la izquierda de la hoja y comienza recogida. El editor acepta arrastre y acciones con clic. El diseño por división, hoja o selección distingue herencia de una columna explícita. Las revisiones con más de dos columnas generales requieren un lector compatible con v8.

En [0.14.2](../07_VERIFICATION/TOOLBAR_RESULTS.md) la barra de escritura muestra la distribución del texto y permite cambiar la familia por párrafo y título. Insertar agrupa las acciones de escritura, estructura, ciencia y recursos. La edición de documentos previos conserva los estilos heredados.

En [0.14.1](../07_VERIFICATION/TYPOGRAPHY_RESULTS.md), el estudiante puede escribir antes de la primera sección, mover un bloque entre secciones de la misma división y eliminar una rama con confirmación. Los títulos en la sintaxis generada por el editor recuperan su presentación al volver de Fuente. Las medidas se introducen directamente. La vista paralela se abre en la barra superior y se cierra en el panel. La aplicación comparte `shelves-v3` con 0.14.0. Usar 0.14.1 para reanudar borradores que contengan las operaciones nuevas.

El [escritorio 0.14.0](../07_VERIFICATION/STYLE_RESULTS.md) recupera la jerarquía visual anterior a 0.13.3. El tamaño, color, peso y alineación de un título se pueden cambiar sin afectar a títulos vecinos. Vista paginada refleja el editor y PDF de Typst muestra lo que se va a publicar.

Desde [0.13.3](../07_VERIFICATION/LAYOUT_RESULTS.md) se puede escribir en una hoja continua o en varias páginas y acercar o alejar el documento sin crear una revisión. Al comparar el texto con la prueba de Typst, ambas vistas comparten escala física de referencia. Se pueden ajustar los paneles laterales y cambiar el tamaño de los títulos por nivel en Typst. El árbol se muestra solo cuando hay títulos navegables. Se puede estudiar en claro u oscuro, consultar al mentor al lado del texto y distinguir la conversación del historial del cuaderno. Auto y las cuatro preferencias orientan cada petición. El usuario revisa el fragmento, puede añadir una cita y autoriza cada envío remoto. La siguiente comprobación observará si puede pedir una pista, detenerse, retomar su razonamiento y discutir una propuesta sin perder el hilo. Queda pendiente decidir cómo representar los turnos de una conversación duradera antes de abordar la voz.

LAB-06 incluye una propuesta sintética real con GPT-5.4 mini, pendiente de decisión y sin envío de apuntes del estudiante. Claude y Gemini conservan adaptadores sin prueba externa. La inferencia sigue siendo opcional y externa. La instalación de modelos locales queda excluida. Consultar [operaciones](../09_OPERATIONS/ENGINEERING_ENVIRONMENT.md).

Conservar las regresiones de LAB-10 a LAB-12. Completar el inventario de criterios REL, la revisión de teclado y la prueba de uso con estudiantes. El [estudio comparativo](../08_RESEARCH/SCIENTIFIC_WRITING_STUDY.md) sigue propuesto, sin datos de participantes.

### 4.3. Entregables disponibles

Consultar el [diseño](../04_DESIGN/README.md), la [secuencia](../05_ROADMAP/README.md), el [protocolo](../07_VERIFICATION/README.md) y el [registro de auditoría](../07_VERIFICATION/RECONCILIATION.md). Los ocho documentos de gobierno existen localmente. Su inclusión en una versión distribuida sigue pendiente.

### 4.4. Condiciones pendientes de A00

- [ ] Revisar el mandato.
- [ ] Revisar las fronteras del alcance.
- [ ] Confirmar el tratamiento de los principios P-01 a P-16.
- [ ] Confirmar las responsabilidades de aprobación.
- [ ] Revisar las convenciones adicionales propuestas.
- [ ] Resolver el estado de DEC-0009 a DEC-0013.
- [x] Comprobar los enlaces locales de los documentos especializados.
- [ ] Ejecutar la prueba de interpretación independiente.
- [ ] Registrar el resultado de la prueba.
- [ ] Determinar el nivel de madurez necesario para continuar.

Las decisiones arquitectónicas propuestas podrán permanecer abiertas si su resolución no condiciona el siguiente trabajo conceptual.

Resolver su estado puede consistir en aceptar, rechazar o postergar explícitamente la propuesta.

## 5. Decisiones consolidadas

Se dispone de las siguientes orientaciones expresamente comunicadas por el responsable.

- Denominación U-MindFlow.
- Utilización de la edición 0.4 como referencia de trabajo.
- Desarrollo del proyecto con independencia de condiciones de competición.
- Concentración inicial en estudiantes universitarios.
- Preferencia por dominios estructurados de Ciencias e Ingeniería.
- Especial interés por Matemáticas.
- Reconocimiento de la estructuración como actividad potencialmente educativa.
- Orientación de largo plazo frente a la preparación inmediata de exámenes.
- Nombres de archivos y código en inglés.
- Comentarios y documentación en español.
- Conservación de la estructura principal y separación de documentación interna e implementación.
- Primera experiencia de seis capacidades con IA transversal en un horizonte orientativo de cuatro semanas.
- El sistema económico de créditos y la colaboración simultánea quedan excluidos de implementación. Solo se reconsiderarán una vez terminado todo el resto del proyecto y con decisión expresa del responsable (DEC-0017).
- Autorización para experimentar con escritorio modular local, sin aprobar el conjunto tecnológico definitivo.
- Proteger el valor educativo de construir estructuras y simplificar los pasos mecánicos y la presentación de controles (DEC-0019).
- Ofrecer acompañamiento regulable mediante voz en tiempo real y chat escrito (DEC-0020).

Los fundamentos correspondientes se encuentran en `DECISION_LOG.md`.

## 6. Propuestas e inclinaciones todavía abiertas

### 6.1. Plataforma de escritorio

Existe una preferencia por explorar una aplicación de escritorio.

Todavía deberá determinarse qué capacidades exigen realmente una integración local y cuáles pueden resolverse mediante otras alternativas.

### 6.2. Persistencia local

La conservación y recuperación del trabajo personal favorecen el estudio de una estrategia local.

Permanecen abiertas las decisiones sobre almacenamiento, sincronización, concurrencia, recuperación y formatos.

### 6.3. Arquitectura híbrida

Existe interés por evitar restricciones que dificulten el crecimiento posterior.

Deberán examinarse los límites entre módulos locales, servicios remotos y responsabilidades distribuidas.

La intención de permitir evolución futura deberá contrastarse con el coste de introducir distribución prematuramente.

### 6.4. Tecnologías candidatas

Se han considerado tecnologías como Rust, Tauri, React, TypeScript, SQLite, Python y otras herramientas relacionadas.

Su presencia en la memoria fundacional constituye un antecedente de análisis.

La selección de una tecnología deberá realizarse dentro de las decisiones arquitectónicas correspondientes.

### 6.5. Inteligencia artificial

Existe interés por utilizar inicialmente modelos GPT mediante API y conservar la posibilidad de evaluar alternativas.

Permanecen abiertas las decisiones sobre selección de modelos, límites de asistencia, costes, tratamiento de información y sustitución.

### 6.6. Integraciones con Google

Se consideran potencialmente útiles determinadas integraciones con herramientas de Google.

Todavía deberá establecerse qué necesidad concreta resuelve cada integración y qué permisos requiere.

### 6.7. Incentivos económicos

La propuesta histórica queda aplazada por DEC-0017. No realizar ensayos de incentivos ni vincular saldos al registro de actividades.

### 6.8. Modalidades de evaluación

Se han considerado actividades escritas, orales, audiovisuales, manuscritas, prácticas y de enseñanza.

LAB-09 utiliza criterios acotados de resultado y signo y permite autoevaluación declarada. Quedan por validar sus instrumentos y condiciones de interpretación con estudiantes.

## 7. Incertidumbres prioritarias

### QST-0001 — Unidad de conocimiento

¿Qué identidad debe conservar un elemento cuando cambia su nombre, clasificación, representación o interpretación?

Esta cuestión condicionará el versionado, la búsqueda, la interoperabilidad y la comparación histórica.

### QST-0002 — Unidad de evidencia

¿Qué actividad mínima permite construir una afirmación suficientemente precisa sobre una capacidad?

Deberá examinarse la relación entre actividad, resultado, asistencia, contexto e interpretación.

### QST-0003 — Granularidad de las versiones

¿Qué modificaciones merecen conservarse como operaciones internas y cuáles deben presentarse al estudiante como acontecimientos intelectualmente significativos?

La conservación indiscriminada de cambios puede dificultar la comprensión del historial.

### QST-0004 — Autoridad sobre las estructuras

¿En qué situaciones debería la plataforma proponer una organización completa, ofrecer opciones parciales o dejar al estudiante construirla de manera independiente?

### QST-0005 — Independencia de las representaciones

¿Cómo permitir que una misma idea aparezca en distintas perspectivas sin duplicar innecesariamente su contenido ni forzar una identidad conceptual incorrecta?

### QST-0006 — Diagnóstico de dificultades

¿Qué observaciones permitirían distinguir un error conceptual persistente de un error operativo circunstancial?

### QST-0007 — Asistencia y autonomía

¿Cómo reconocer si una persona desarrolla mayor autonomía cuando la dificultad de sus actividades también cambia con el tiempo?

### QST-0008 — Valor diferencial

¿Qué experiencia concreta justificaría que un estudiante incorpore U-MindFlow a un conjunto de herramientas que ya utiliza?

### QST-0009 — Continuidad histórica

¿Qué información será necesario conservar desde la primera implementación para evitar pérdidas irreparables cuando se incorporen capacidades futuras?

### QST-0010 — Coste de administración

¿Qué actividades de organización contribuyen al aprendizaje y cuáles representan una carga que la plataforma debería reducir?

### QST-0011 — Portabilidad

¿Qué tendría que contener una exportación para que el estudiante pueda recuperar sus materiales, relaciones, interpretaciones y antecedentes fuera de U-MindFlow?

### QST-0012 — Evolución arquitectónica

¿Qué decisiones tempranas permitirían incorporar clientes y servicios adicionales sin introducir desde el comienzo una complejidad distribuida injustificada?

Estas preguntas constituyen un conjunto inicial de continuidad.

Se conservan como antecedentes. Consultar [preguntas abiertas](../01_FOUNDATIONS/OPEN_QUESTIONS.md) para su seguimiento y [resoluciones de trabajo](../01_FOUNDATIONS/FOUNDATIONAL_RESOLUTIONS.md) para las hipótesis adoptadas.

## 8. Riesgos iniciales identificados

| Riesgo | Consecuencia potencial | Tratamiento inicial |
|---|---|---|
| Confundir contenido con comprensión | Valoraciones injustificadas. | Separar los modelos y establecer actividades de contraste. |
| Automatizar todo el proceso de estructuración | Reducción de oportunidades formativas. | Investigar modalidades de asistencia. |
| Sobrecargar al estudiante con administración | Abandono del producto. | Observar recorridos reales y mecanismos de registro natural. |
| Construir grafos ilegibles | Pérdida de utilidad de exploración. | Diseñar perspectivas, niveles de detalle y filtros. |
| Introducir dependencia de un proveedor | Dificultades de migración. | Analizar límites de integración y portabilidad. |
| Distribuir prematuramente el sistema | Complejidad operativa innecesaria. | Exigir una necesidad concreta para cada separación. |
| Diseñar sin contrastar con estudiantes | Construcción de una solución poco utilizada. | Incorporar investigación de necesidades y prototipos. |
| Sobreinterpretar resultados de IA | Falsa confianza o diagnósticos incorrectos. | Conservar evidencia, incertidumbre y revisión. |
| Exponer información intelectual privada | Pérdida de confianza y perjuicio personal. | Diseñar permisos y control de datos desde el inicio. |
| Convertir la documentación en un fin autónomo | Retraso del aprendizaje experimental. | Relacionar cada documento con decisiones que permita resolver. |
| Introducir incentivos manipulables | Actividades artificiales y dependencia económica. | Mantener la exclusión de DEC-0017. |

La tabla contiene riesgos plausibles derivados del análisis inicial.

Su probabilidad y magnitud todavía no han sido estimadas mediante evidencia específica del producto.

## 9. Siguiente frente de trabajo recomendado

Mantener los recorridos hasta LAB-12 como regresiones. Seguir el [perfil de diseño](../04_DESIGN/README.md) y la [secuencia](../05_ROADMAP/README.md) para comprobar los criterios de entrega. Conservar Fourier y la conversión de unidades como casos de referencia.

## 10. Caso inicial de continuidad

Se propone utilizar una página de aprendizaje que permita observar varias dificultades simultáneamente.

Un estudiante incorpora una primera explicación sobre una propiedad matemática.

Posteriormente encuentra una segunda explicación que corrige una condición de validez y añade una interpretación que la primera omitía.

El estudiante desea conservar su ejemplo original, incorporar la condición nueva, rechazar una analogía que considera incorrecta y mantener una pregunta abierta.

Después resuelve una actividad diferente y descubre que todavía tiene dificultades para reconocer cuándo aplicar la propiedad.

El caso deberá permitir distinguir los siguientes elementos.

- Material original.
- Aportación externa.
- Identidad de los contenidos.
- Integración parcial.
- Procedencia.
- Conflicto.
- Pregunta abierta.
- Resultado documental.
- Resultado de la actividad.
- Asistencia.
- Evidencia.
- Interpretación revisable.

La misma página podrá utilizarse para desarrollar decisiones de A01, A02, A03, A04 y A08.

Su utilización compartida facilitará detectar incompatibilidades entre los modelos antes de construir subsistemas independientes.

## 11. Registro de verificaciones

El [informe B00](../07_VERIFICATION/B00_RESULTS.md) registra versiones, resultados por caso, correcciones, límites y reproducción. La entrega de las seis capacidades y los estudios educativos siguen pendientes.

| Verificación | Estado | Evidencia |
|---|---|---|
| Interpretación independiente del mandato | Pendiente | Sin ejecutar |
| Coherencia entre documentos de gobierno | Reconciliación documental interna | Pendiente de revisión independiente |
| Prototipo de escritorio | Ejecutado en Xvfb y paquete instalado sin red | B00-01, 02, 10, 11 y 13 |
| Editor de contenido científico | Verificado en el subconjunto definido con subsecciones, listas, encabezados, fórmulas y Markdown | [LAB-03](../07_VERIFICATION/LAB03_RESULTS.md) |
| Cuaderno científico | Pruebas de clasificación, selección visual, figuras, publicación y recuperación. La prueba posterior de 0.7.0 protege borradores del editor. Las fuentes externas completas siguen abiertas | [0.5.0](../07_VERIFICATION/STUDIO_RESULTS.md) |
| Comparación de revisiones | Verificada por identidad, texto, orden y cambios de tipo | REL-006 en B00 y pruebas de LAB-03 |
| Integración selectiva | Reemplazo y retirada por bloque, edición manual, rechazo y recuperación | [LAB-04](../07_VERIFICATION/LAB04_05_RESULTS.md) |
| Conflicto temporal | Respuesta de prueba sobre R12, edición en R13 y conciliación en R14. Dos escritores ensayados | [LAB-05](../07_VERIFICATION/LAB04_05_RESULTS.md) |
| Asistencia | Prueba determinista, fallos, cancelación y respuesta tardía. Una inferencia real en 0.7.0 | [LAB-06](../07_VERIFICATION/LAB06_07_RESULTS.md) |
| Grafo | Cursos, proyecto, sección compartida y curso aislado, relación, reorganización y reapertura | [LAB-07](../07_VERIFICATION/LAB06_07_RESULTS.md) |
| Consecuencias | Rutas directas e indirectas, límites, retiro, decisión y reapertura | [LAB-08](../07_VERIFICATION/LAB08_09_RESULTS.md) |
| Separación entre documento y evidencia | Corrección controlada, perfil sin inferencias, respuesta, ayuda, objeción y revaloración | [LAB-09](../07_VERIFICATION/LAB08_09_RESULTS.md) |
| Diagnóstico | Contrastes con fundamento y retorno, interpretación revisable e indeterminación | [LAB-10](../07_VERIFICATION/LAB10_12_RESULTS.md) |
| Recuperación | Copia consistente y restauración independiente de datos sintéticos, comprobación de daños y borradores | [LAB-11](../07_VERIFICATION/LAB10_12_RESULTS.md) |
| Rendimiento | Tiempo, memoria y espacio en disco en S1, S2 y S3 | [LAB-12](../07_VERIFICATION/LAB10_12_RESULTS.md) |
| Recuperación después de reinicio | Verificada para revisiones confirmadas y tarea interrumpida | B00-03, 11 a 14 |
| Efectividad educativa | Sin estudio acreditado | Sin informe |

## 12. Protocolo de actualización

Al finalizar una intervención relevante deberá revisarse si cambió alguno de los siguientes aspectos.

- Actividad actual.
- Documentos incorporados.
- Decisiones aprobadas.
- Madurez de diseño.
- Estado de implementación.
- Verificaciones realizadas.
- Incertidumbres resueltas.
- Riesgos nuevos.
- Bloqueos.
- Siguiente actividad recomendada.

Las actividades terminadas dejarán de figurar como pendientes.

Las preguntas resueltas deberán conservar una referencia a su resolución.

La historia detallada de decisiones permanecerá en sus registros correspondientes.

Este documento deberá conservar una extensión que permita recuperar el contexto con rapidez.

<!-- FIN DE ARCHIVO 00_GOVERNANCE/PROJECT_STATE.md -->
