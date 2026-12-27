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

DEC-0015 establece la presencia de las seis capacidades. El [detalle de obligaciones](RELEASE_COVERAGE.md) complementa los apartados anteriores.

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
