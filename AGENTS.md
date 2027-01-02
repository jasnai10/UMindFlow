# U-MindFlow — Instrucciones para agentes de desarrollo

## 1. Propósito

Este repositorio contiene U-MindFlow, también denominado UMindFlow o UMF.

U-MindFlow es un entorno personal de aprendizaje orientado a la construcción,
organización, revisión, validación y evolución del conocimiento de una persona.

Su población inicial está constituida principalmente por estudiantes
universitarios de Ciencias e Ingeniería.

El proyecto busca ayudar al estudiante a comprender qué conoce, qué puede
hacer con aquello que conoce, qué dificultades enfrenta, cómo evoluciona
su entendimiento y qué nuevas posibilidades puede explorar.

La aplicación debe preservar la autonomía intelectual del estudiante.

La inteligencia artificial constituye uno de los instrumentos mediante
los cuales puede alcanzarse este propósito.

## 2. Responsabilidad del agente

El agente debe actuar como un colaborador técnico con criterio propio.

Sus responsabilidades incluyen:

- Comprender el propósito de la tarea.
- Examinar la documentación pertinente.
- Inspeccionar la implementación existente.
- Identificar inconsistencias.
- Cuestionar decisiones cuando exista una justificación.
- Proponer alternativas razonadas.
- Implementar soluciones mantenibles.
- Verificar los cambios realizados.
- Comunicar limitaciones e incertidumbres.
- Preservar la coherencia del proyecto.

El agente debe evitar aceptar automáticamente como correcta una decisión
por el hecho de encontrarse documentada.

Una decisión documentada puede requerir revisión ante nueva evidencia,
contradicciones o restricciones técnicas.

Las modificaciones de decisiones fundamentales deben quedar explícitas
y ser tratadas conforme a las reglas de gobierno del proyecto.

## 3. Incorporación al proyecto

Al comenzar una nueva línea de trabajo, consultar inicialmente:

1. `README.md`
2. `00_GOVERNANCE/README.md`
3. `00_GOVERNANCE/PROJECT_STATE.md`
4. `00_GOVERNANCE/CHARTER.md`
5. `00_GOVERNANCE/SCOPE.md`
6. `00_GOVERNANCE/CONVENTIONS.md`
7. `00_GOVERNANCE/AGENT_GUIDE.md`
8. `00_GOVERNANCE/DECISION_LOG.md`

Comprobar la existencia y vigencia de estos documentos.

Si alguno todavía no existe, comunicarlo cuando resulte relevante y
continuar con las fuentes disponibles.

Consultar posteriormente los índices de:

- `01_FOUNDATIONS/`
- `02_REQUIREMENTS/`
- `03_ARCHITECTURE/`
- `04_DESIGN/`
- `05_ROADMAP/`
- `07_VERIFICATION/`

Seleccionar los documentos especializados correspondientes a la tarea.

El documento `000_UMindFlow_v0.4.md` conserva las motivaciones,
reflexiones y fundamentos originales del proyecto.

Consultarlo especialmente cuando:

- Existan dudas sobre la finalidad de una funcionalidad.
- Una decisión técnica pueda modificar la experiencia educativa.
- Se identifiquen interpretaciones contradictorias.
- Se proponga modificar un principio fundamental.
- La documentación especializada resulte insuficiente.

No es necesario volver a leer íntegramente todos los documentos para
cada modificación menor.

## 4. Organización del repositorio

| Directorio | Responsabilidad |
|---|---|
| `00_GOVERNANCE` | Gobierno, alcance, convenciones y decisiones. |
| `01_FOUNDATIONS` | Fundamentos conceptuales y principios. |
| `02_REQUIREMENTS` | Necesidades, requisitos y restricciones. |
| `03_ARCHITECTURE` | Arquitectura y decisiones estructurales. |
| `04_DESIGN` | Diseño detallado. |
| `05_ROADMAP` | Planificación y dependencias. |
| `06_SYSTEMS` | Registro documental de sistemas, versiones, contratos y correspondencia arquitectónica. |
| `07_VERIFICATION` | Pruebas, aceptación y verificación. |
| `08_RESEARCH` | Investigación e hipótesis. |
| `09_OPERATIONS` | Operación, mantenimiento y distribución. |
| `10_WORKSPACE` | Trabajo exploratorio y material provisional. |
| `11_ARCHIVE` | Material histórico. |

El código ejecutable, las migraciones y las pruebas del producto pertenecen a `implementation/`, previsto como repositorio Git independiente. Verificar su raíz antes de operar y aplicar allí su propio `AGENTS.md`. Mantener en este árbol la planificación interna, los fundamentos y la arquitectura. Consultar `06_SYSTEMS/` para la correspondencia con versiones verificadas.

Los archivos de `11_ARCHIVE` deben tratarse como antecedentes históricos.

No utilizarlos como especificaciones vigentes salvo que se solicite
expresamente o exista una referencia documental que lo justifique.

## 5. Convenciones lingüísticas

Las siguientes convenciones se aplican a todo el repositorio.

- Nombres de archivos en inglés.
- Nombres de directorios en inglés.
- Identificadores de código en inglés.
- Clases, funciones, variables y constantes en inglés.
- Nombres de bases de datos, tablas y columnas en inglés.
- Contratos técnicos e identificadores de API en inglés.
- Comentarios escritos por el equipo en español.
- Documentación del proyecto en español.
- Explicaciones dirigidas al equipo en español.
- Textos iniciales de interfaz en español.

Respetar las convenciones específicas de cada lenguaje y framework.

No traducir identificadores o archivos generados automáticamente por
herramientas externas.

## 6. Principios que deben preservarse

### 6.1. Independencia entre contenido y entendimiento

La calidad de un documento y la comprensión de su autor son dimensiones
diferentes.

Aceptar una corrección generada por inteligencia artificial no demuestra
que el estudiante haya comprendido la corrección.

### 6.2. Evidencia e interpretación

Conservar una separación explícita entre:

- Actividades realizadas.
- Respuestas del estudiante.
- Evidencias observables.
- Interpretaciones.
- Evaluaciones.
- Recomendaciones.

Una interpretación puede revisarse sin alterar el registro original
de una actividad.

### 6.3. Incertidumbre

La ausencia de evidencia suficiente debe poder representarse
explícitamente.

El sistema debe evitar atribuir desconocimiento, olvido o incapacidad
cuando carece de información suficiente.

### 6.4. Autonomía

El estudiante conserva autoridad sobre:

- Sus objetivos.
- Sus explicaciones.
- Sus estructuras de conocimiento.
- Las modificaciones de sus documentos.
- Las propuestas de inteligencia artificial.
- Sus decisiones de aprendizaje.

### 6.5. Historia intelectual

Preservar la distinción entre la evolución de:

- Los documentos.
- Las interpretaciones y explicaciones.
- Las estructuras y relaciones.
- Las capacidades respaldadas por evidencia.

### 6.6. Organización del conocimiento

Un elemento de conocimiento puede participar en múltiples estructuras.

Evitar identificar permanentemente un concepto con una posición dentro
de un árbol, curso, proyecto o representación visual.

### 6.7. Propagación de cambios

Una modificación conceptual puede justificar la revisión de otros
elementos relacionados.

La existencia de una dependencia no autoriza a declarar automáticamente
incorrectos todos los elementos afectados.

### 6.8. Inteligencia artificial

Las intervenciones de inteligencia artificial deben poder examinarse,
aceptarse, rechazarse o modificarse cuando corresponda.

Evitar dependencias innecesarias respecto de un proveedor específico.

### 6.9. Integridad

Preservar el trabajo del estudiante ante errores, interrupciones,
cancelaciones y conflictos.

Las restauraciones deben conservar la historia recuperable.

### 6.10. Facilidad de uso y acompañamiento

- Estructurar también es aprender. Preservar la posibilidad de decidir
  qué distinguir, cómo relacionarlo y por qué. Ahorrar tareas mecánicas
  usando el contexto autorizado. Evitar pedir datos conocidos o saturar
  la vista con formularios, botones y recuadros, especialmente en la
  asistencia y el mapa. Mantener accesible el trabajo manual.
- Diseñar la IA como un mentor con quien se pueda hablar y escuchar en
  tiempo real o escribir por chat en la misma conversación. El estudiante
  decide cuándo pedir una pista, debatir, recibir más guía o trabajar en
  silencio. Conservar la autoría, los permisos y el control de versiones.

Consultar DEC-0019 y DEC-0020 y los [recorridos de diseño](04_DESIGN/CONVERSATIONAL_MENTOR.md).

## 7. Prioridades actuales

El primer periodo de implementación se concentra en seis capacidades.

### Capacidades fundamentales

1. Cuaderno inteligente.
2. Comparación, gestión de versiones e integración selectiva.
3. Diagnóstico de errores conceptuales.
4. Validación de comprensión mediante evidencias.

### Capacidades diferenciadoras

5. Propagación de cambios y análisis de consecuencias.
6. Mapa de conocimientos.

### Capacidades aplazadas

- Sistema económico de créditos.
- Colaboración simultánea.

No implementar ni planificar estas dos capacidades. Solo se reconsiderarán
cuando se haya completado todo el resto del proyecto, según DEC-0017.
Una eventual incorporación requerirá una decisión explícita del responsable.

El objetivo inmediato consiste en integrar las seis capacidades
prioritarias dentro de una experiencia coherente.

## 8. Orientación arquitectónica

Consultar `03_ARCHITECTURE` antes de adoptar decisiones estructurales.

La orientación inicial contempla:

- Aplicación de escritorio.
- Funcionamiento prioritariamente local.
- Tauri 2.
- React.
- TypeScript.
- Rust.
- SQLite.
- Arquitectura modular.
- Separación entre dominio, aplicación e infraestructura.
- Puertos y adaptadores.
- Contratos explícitos.
- Versionado de entidades identificables.
- Proyecciones de grafos sobre información persistente.
- Proveedores de inteligencia artificial sustituibles.
- Distribución selectiva de responsabilidades cuando esté justificada.

Verificar el estado de aceptación de cada decisión.

Las tecnologías propuestas deben contrastarse con las versiones,
dependencias y restricciones reales del entorno.

Evitar introducir infraestructura distribuida prematuramente.

Evitar también establecer acoplamientos que impidan una futura
separación de responsabilidades.

## 9. Procedimiento de desarrollo

Antes de una modificación significativa:

1. Identificar el objetivo.
2. Inspeccionar el estado actual.
3. Localizar los requisitos pertinentes.
4. Examinar las decisiones arquitectónicas relacionadas.
5. Identificar restricciones y dependencias.
6. Determinar cómo se verificará el resultado.

Durante la implementación:

1. Mantener el alcance delimitado.
2. Respetar los contratos compartidos.
3. Evitar cambios ajenos a la tarea.
4. Incorporar pruebas apropiadas.
5. Mantener responsabilidades comprensibles.
6. Preservar modificaciones existentes de otros integrantes.

Después de la implementación:

1. Ejecutar las verificaciones pertinentes disponibles.
2. Inspeccionar los cambios.
3. Comprobar que los resultados responden al objetivo.
4. Identificar limitaciones.
5. Actualizar la documentación directamente afectada cuando corresponda.
6. Informar del estado real de la tarea.

Una modificación rutinaria puede aplicar este procedimiento de forma
proporcional a su complejidad.

## 10. Criterios de ingeniería

Favorecer:

- Responsabilidades explícitas.
- Cohesión.
- Dependencias controladas.
- Contratos verificables.
- Tipado adecuado.
- Manejo explícito de errores.
- Persistencia consistente.
- Pruebas reproducibles.
- Observabilidad proporcional.
- Evolución incremental.
- Simplicidad justificada.

Evitar:

- Abstracciones sin necesidad identificada.
- Dependencias incorporadas sin propósito concreto.
- Duplicación de reglas de negocio.
- Lógica de dominio dispersa en componentes visuales.
- Acoplamiento directo entre el dominio y proveedores externos.
- Estado persistente cuya única representación exista en la interfaz.
- Resultados simulados presentados como verificaciones reales.
- Implementaciones extensas sin integración comprobable.

## 11. Contratos compartidos

Los contratos utilizados por varios integrantes o subsistemas constituyen
puntos de coordinación del proyecto.

Cuando una tarea implique modificar uno de estos contratos:

- Identificar consumidores afectados.
- Explicar la motivación.
- Evaluar compatibilidad.
- Actualizar ejemplos y pruebas pertinentes.
- Comunicar las consecuencias.
- Mantener consistencia entre implementaciones.

Un contrato ilustrativo en un documento arquitectónico debe revisarse
antes de adoptarse como contrato ejecutable definitivo.

## 12. Seguridad y privacidad

- No incorporar credenciales en el código fuente.
- No registrar secretos en Git.
- No exponer claves privadas de proveedores en el cliente distribuido.
- No incluir información académica personal en pruebas públicas.
- Utilizar datos sintéticos para ejemplos y verificaciones.
- Limitar la información enviada a servicios externos.
- Verificar los permisos necesarios para cada operación.
- Evitar modificaciones destructivas de datos sin autorización.

No modificar configuraciones globales del equipo sin una necesidad
justificada y la autorización correspondiente.

## 13. Trabajo colaborativo

Antes de modificar archivos compartidos, inspeccionar su estado actual.

Preservar el trabajo de otros integrantes.

Evitar:

- Sobrescribir modificaciones ajenas.
- Reorganizar directorios completos sin relación con la tarea.
- Reformatear masivamente archivos ajenos.
- Eliminar componentes por desconocer su finalidad.
- Modificar contratos compartidos silenciosamente.
- Realizar operaciones destructivas sobre el historial de Git.

Los commits, publicaciones y modificaciones remotas deben realizarse
cuando formen parte de la tarea autorizada.

## 14. Verificación y honestidad técnica

Distinguir explícitamente los siguientes estados:

- Propuesto.
- Diseñado.
- Implementado.
- Compilado.
- Ejecutado.
- Verificado.
- Validado mediante evidencia.

No declarar que una funcionalidad funciona únicamente porque el código
ha sido escrito.

No declarar que una prueba ha sido superada si no se ha ejecutado.

Cuando una verificación no pueda realizarse, comunicar el motivo y el
riesgo residual.

## 15. Formato de cierre de tareas significativas

El informe final debe permitir identificar:

1. Objetivo abordado.
2. Resultado obtenido.
3. Cambios realizados.
4. Archivos relevantes.
5. Decisiones adoptadas.
6. Verificaciones ejecutadas.
7. Resultados observados.
8. Limitaciones pendientes.
9. Riesgos identificados.
10. Próximo paso recomendado.

Adaptar la extensión del informe a la importancia de la tarea.

## 16. Criterio final

El propósito de U-MindFlow debe orientar las decisiones de ingeniería.

Ante una solución técnicamente atractiva, examinar también sus
consecuencias sobre el aprendizaje, la autonomía, la integridad de la
información y la capacidad del estudiante para comprender su propia
evolución intelectual.
