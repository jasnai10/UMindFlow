# Revisión transversal de la experiencia científica

**22 de diciembre de 2026 · Revisión del árbol local previo a 0.5.0.** Se partió de dos fallos reproducibles de 0.4.0. Al elegir un párrafo y abrir la asistencia lateral, el usuario llegaba a un historial vacío. Tras crear Electromagnetismo, podía escribir y guardar revisiones sin que el mapa supiera que se trataba de un curso. Eran problemas de continuidad entre tareas. Una prueba por botón y una prueba por tabla podían pasar sin detectarlos.

## Alcance y método

Se inventariaron 87 documentos de las dos raíces antes de añadir esta revisión, incluidos cuatro derivados, tres versiones históricas de la memoria, un archivo vacío y un PDF. Se recorrieron títulos y texto por secciones para localizar obligaciones, decisiones, discrepancias y antecedentes. La lectura directa se concentró en los pasajes con implicaciones para la experiencia solicitada, sus casos límite, la arquitectura y las comprobaciones. La referencia PDF se contrastó mediante extracción de texto y una vista de las 34 páginas. Este procedimiento deja fuera dependencias de terceros, archivos de compilación de software y bases de usuarios. La lectura temática tiene límites y queda pendiente el contraste con estudiantes.

Las fuentes tienen distinto peso. El mandato y las decisiones aceptadas orientan el trabajo. Los documentos especializados proponen modelos, requisitos y mecanismos. La memoria explica sus motivos y permite detectar reducciones accidentales de alcance. Los resultados de cada laboratorio son evidencia circunscrita a su versión. Las compilaciones y notas auxiliares nunca cuentan como confirmación independiente.

## Qué cambia al leer la memoria completa como un conjunto

| Capítulos de la [memoria 0.4](../000_UMindFlow_v0.4.md) | Consecuencia para el producto |
|---|---|
| 1 a 11 | El estudiante puede tener buenos apuntes y desconocer cómo aplicar una idea. Una portada profesional y una corrección aceptada no aportan por sí mismas evidencia de comprensión. |
| 12 a 16 | La estructura contribuye al razonamiento. Conservar un esquema navegable, permitir organizaciones múltiples, distinguir contención de dependencia y separar la forma del argumento de la carpeta donde se consulta. |
| 17 y 18 | El documento de trabajo, la conversación y la edición para publicar tienen vidas distintas. El usuario debe poder elegir un fragmento, revisar una intervención y seguir escribiendo sin copiar todo a otro editor. Las secciones 17.5 y 17.6 exigen atender a las pérdidas de conversión. |
| 19 a 21 | Distinguir historia documental, explicaciones, organización y capacidades. Conservar la revisión base de una ayuda y la fecha de una ubicación. Una restauración del texto no reescribe las demás historias. |
| 22 a 28 | Una pista sobre un párrafo es una ayuda. Para diagnosticar hace falta un intento, condiciones, evidencia, alternativas y contraste. Sigue abierto en LAB-09 y LAB-10. |
| 29 a 35 | La reanudación debe recuperar cuaderno, selección y objetivo. La versión actual abre el último cuaderno creado. Falta conservar el último contexto real, incluidos borradores tras interrupción. |
| 36 a 40 | El mismo material puede formar parte de un curso y un proyecto. Colocarlo en una colección no autoriza compartirlo, publicar antecedentes ni atribuir una capacidad al equipo. |
| 41 a 52 | Una pregunta puede sobrevivir a cambios de sección. La función de una nota ayuda a iniciar una investigación. Faltan pregunta con identidad propia, procedencia, reapertura por revisión y seguimiento de conclusiones. |
| 53 a 64 | Hay que reducir trabajo administrativo. La escritura debe ser viable sin sintaxis previa ni interrogatorio conceptual obligatorio. Poder rechazar una sugerencia y conservar dudas protege la iniciativa del alumno. |
| 65 a 75 | Explicar el alcance de un envío y que puede consumir saldo. La contabilidad económica y los incentivos quedan aplazados. |
| 76 a 79 | El valor educativo se contrastará observando actuaciones y transferencia. Preservar la posibilidad de cuestionar la herramienta y representar evidencia insuficiente. |
| 80 a 87 | Interfaz de escritorio, estructura durable, adaptadores de edición, proyecciones del mapa, publicación local y asistencia intercambiable. Mantener la fuente, ofrecer exportaciones interpretables y registrar pérdidas. |
| 88 a 92 | Trabajar por recorridos que atraviesen funciones y límites de autoridad. Evaluar resultados de prototipo, utilidad y aprendizaje con pruebas distintas. |
| 93 a 99 | Mantener abierta la posibilidad de formular preguntas nuevas. Una interfaz científica debería facilitar que el estudiante encuentre premisas y dudas propias. La preferencia de científicos frente a ingenieros sigue siendo una hipótesis. |

## Cruce del resto del corpus

Los recuentos incluyen los índices. Cada fila recoge el efecto de la revisión sobre decisiones o comprobaciones, incluidos documentos que permanecen sin cambios.

| Área y cantidad inicial | Documentos contrastados | Hallazgo y tratamiento |
|---|---|---|
| Raíz, 3 | README, AGENTS y memoria 0.4 | Alinear la puerta de entrada con lo ejecutable. Mantener separados gobierno, prototipo y producto verificado. |
| [Gobierno](../00_GOVERNANCE/README.md), 8 | Índice, mandato, alcance, gobierno, convenciones, guía de agente, estado y decisiones | DEC-0014 a DEC-0016 fijan raíces, integración de seis capacidades y el marco experimental. No se eleva un ensayo a decisión aceptada. Hay que conservar los cambios sin commit de ambas raíces. |
| [Fundamentos](../01_FOUNDATIONS/README.md), 14 | Índice, fundamentos, principios, terminología, preguntas y resoluciones. Modelo, organización e historia intelectual. Aprendizaje, asistencia, evidencia e indagación. Casos de referencia | FR-001 a FR-006 distinguen entidad, clasificación, arista y dependencia. FR-007 a FR-010 y FR-015 exigen preservar antecedentes. FR-011 a FR-014 y FR-016 a FR-020 limitan las conclusiones sobre el autor. Aplicar SCN-0001 a 0006 a la revisión asistida, SCN-0007 a 0011 al mapa y SCN-0012 a la temporalidad de la ayuda. |
| [Requisitos](../02_REQUIREMENTS/README.md), 16 | Índice, especificación, participantes, necesidades, recorridos, casos de uso, cinco catálogos funcionales, calidad, restricciones, trazabilidad, alcance y cobertura | Había 289 requisitos funcionales, 76 de calidad y 38 restricciones. Los 110 P0 funcionales y 36 P0 de calidad conservan su prioridad. Se corrigió el estado genérico que los describía a todos sin implementación. Las nuevas obligaciones tienen identificadores y aceptación separados. |
| [Arquitectura](../03_ARCHITECTURE/README.md), 21 | Índice, fuerzas, visión y tecnología. Aplicación, comunicación y escritorio. Contextos, dominio e información. Distribución, persistencia, fiabilidad y seguridad. IA, documentos, grafo, aprendizaje y versiones. Registro de decisiones y validación | Un párrafo visual necesita un adaptador propio. SQLite mantiene la identidad. Una figura requiere pertenencia e historia. El compilador externo recibe una edición acotada. Los permisos de un proveedor, los del escritorio y los de una publicación son independientes. Mantener ADR-0007 y ADR-0018 en contraste experimental. |
| [Diseño](../04_DESIGN/README.md), 1 | Perfil de integración | El perfil previo describía operaciones e identificadores, con poca orientación para elegir subsección, encabezado o nota. Añadir estados y consecuencias perceptibles por quien escribe. |
| [Ruta](../05_ROADMAP/README.md), 1 | Secuencia y dependencias | Se mantiene LAB-08 sobre relaciones explícitas. Adelantar pruebas de portabilidad y recuperación de figuras por el riesgo que supone guardar material nuevo. |
| [Sistemas](../06_SYSTEMS/README.md), 1 | Correspondencia de versiones | Referenciar 0.5.0 con SQL v4 y documentos v3. Conservar la relación de los ensayos anteriores con las versiones que produjeron su evidencia. |
| [Verificación](README.md), 6 | Índice, reconciliación, B00, LAB-03, LAB-04/05 y LAB-06/07 | El recorrido anterior entraba desde un botón dentro del párrafo. Faltaba probar el lateral sobre una selección y la relación de un cuaderno entero con el mapa. Añadir el recorrido antes y después de guardar. |
| Investigación, 0 | `08_RESEARCH/` sin documentos en el corte | Proponer una prueba de comprensión de la interfaz con dos perfiles de escritura. Evitar afirmar ya preferencia de mercado. |
| [Operación](../09_OPERATIONS/ENGINEERING_ENVIRONMENT.md), 1 | Entorno de ingeniería | Identificar el binario comprobado, dependencias de edición adicionales y la dirección de migración. Una copia única de actualización sigue dejando pendiente una restauración independiente. |
| [Trabajo interno](../10_WORKSPACE/README.md), 6 | Índice, preguntas exploratorias y cuatro compilaciones | Reconciliar las preguntas con las resoluciones actuales, regenerar y comprobar las cuatro compilaciones desde originales. |
| Archivo, 5 | Memorias inicial, 0.2 y 0.3, `project.txt` vacío e informe PDF | Tratar las memorias como antecedentes. El informe fue solicitado como referencia visual. Su contenido académico, nombres, logotipo y datos personales quedan fuera del ejemplo y de la plantilla. |
| Implementación, 4 | AGENTS, README, guía de desarrollo y contratos | Explicar el nuevo flujo, conservar pruebas aisladas y distinguir dependencias disponibles en desarrollo de las incluidas en el paquete. |

## Brechas que importan al estudiar

1. **Ubicación.** REQ-0058 y la experiencia del primer curso ya lo exigían. La operación de 0.4.0 solo admitía un título. Vincular una sección después obligaba a reinterpretar parte del contenido como concepto. Se distinguen cuaderno, colección, ubicación y concepto. Ver T01, T02, T17 y T18.
2. **Autoría.** REQ-0059 a 0067 y NFR-025 a 034 dejaban margen para una interfaz donde el resultado se veía en una segunda caja y todos los encabezados parecían secciones. El escenario de Electromagnetismo exige marcar una transición dentro de 1.1 y escribir dos viñetas sin crear 1.1.1.
3. **Ayuda situada.** REQ-0198 a 0209 y CST-026 a 031 requieren saber qué viaja y qué cambia. Preparar, guardar, autorizar un envío e integrar una propuesta son decisiones independientes. El registro de intervenciones no debe ser la única opción de una entrada llamada Asistencia. Ver T03, T04, T14 y T26.
4. **Publicación.** REQ-0071 a 0078 y CST-038 distinguen una edición legible, una fuente reutilizable y una copia restaurable. El último resultado correcto debe identificarse al cambiar la portada. Ver T08, T12, T13, T15, T24 y T25.
5. **Investigación.** Un apartado de hipótesis permite construir una explicación antes de resolverla. Una pregunta escrita como nota carece del ciclo de vida requerido por REQ-0246 a 0249. La siguiente integración debe permitir enlazarla con una revisión, localizarla después de mover el texto y conservar la duda original. Ver T05, T19, T27 y T28.

## Referencia de composición

La memoria menciona un antecedente de 32 páginas. El archivo proporcionado para esta revisión tiene **34 páginas A4**. Se tomó como base el archivo visible. La portada distingue institución, título y autoría. El resumen ocupa una zona diferenciada. El índice general y los índices especializados llevan a páginas concretas. El cuerpo combina márgenes amplios, serif, texto justificado, diagramas centrados con pies y referencias a lo largo del informe. Los encabezados y el total de páginas ayudan a reanudar la lectura.

El ensayo emplea una portada académica propia, un motivo geométrico, una caja de resumen, índice automático con puntos guía, índice de figuras cuando corresponde, pies y numeración. Faltan tablas estructuradas, bibliografía, referencias cruzadas, tratamiento editorial de capítulos largos y revisión con lector de pantalla. Las decisiones de estilo de una publicación deben poder evolucionar sin reescribir la estructura de estudio.

Consultar [requisitos detallados](../02_REQUIREMENTS/functional/SCIENTIFIC_WORKSPACE.md), [diseño](../04_DESIGN/SCIENTIFIC_EDITOR.md) y [resultados](STUDIO_RESULTS.md).
