<!-- INICIO DE ARCHIVO 01_FOUNDATIONS/knowledge/KNOWLEDGE_ORGANIZATION.md -->

# Organización del conocimiento y pensamiento estructurado

| Campo | Valor |
|---|---|
| Identificador | `UMF-KNOWLEDGE-ORGANIZATION` |
| Versión documental | 0.1 |
| Estado | `PROPOSED` |
| Fases relacionadas | A02, A03 y A04 |
| Referencia | Capítulos 12 a 16 y 20 de la memoria fundacional |

## 1. La estructura como resultado de una actividad intelectual

Consideremos a una persona que abre por primera vez un libro universitario.

Antes de leer el primer capítulo puede examinar el índice.

En unos minutos consigue identificar cuáles son los grandes problemas que abordará el libro, qué conceptos se presentan inicialmente, qué temas se desarrollan posteriormente y qué aplicaciones aparecen al final.

El índice proporciona una orientación que sería considerablemente más difícil obtener examinando cientos de páginas sin una organización previa.

Sin embargo, el índice también contiene decisiones intelectuales.

Alguien tuvo que determinar qué conocimientos merecían un capítulo independiente, qué elementos debían agruparse, qué dependencias resultaban importantes y qué profundidad era adecuada para sus lectores.

Esa actividad constituye una de las motivaciones fundamentales de U-MindFlow.

El estudiante debería poder beneficiarse de estructuras elaboradas por otras personas y desarrollar progresivamente la capacidad de construir, examinar y modificar estructuras propias.

## 2. Qué entendemos por estructura

Una estructura de conocimiento es una organización de elementos y relaciones construida conforme a determinados criterios y propósitos.

Puede incluir:

- Selección de elementos.
- Agrupación.
- Jerarquización.
- Secuenciación.
- Dependencias.
- Relaciones transversales.
- Niveles de profundidad.
- Exclusiones.
- Criterios de extensión.
- Formas de representación.

Una colección de elementos adquiere una estructura útil cuando su organización permite realizar alguna actividad con mayor orientación, precisión o comprensión.

## 3. Tres aprendizajes relacionados

Supongamos que una persona debe estudiar un sistema de comunicaciones y dispone de cinco fuentes.

Después de varias sesiones produce un documento organizado.

Podemos formular tres preguntas diferentes.

### 3.1. Aprendizaje del contenido

¿Qué comprende ahora sobre el sistema de comunicaciones?

Podríamos pedirle que explique sus componentes, interprete sus relaciones o analice el comportamiento del sistema bajo determinadas condiciones.

### 3.2. Aprendizaje de la estructura

¿Comprende por qué el documento está organizado de esa manera?

Podríamos pedirle que justifique la posición de determinados temas, identifique dependencias o explique qué parte de la organización cambiaría para otro destinatario.

### 3.3. Aprendizaje del proceso de estructuración

¿Es capaz de construir una organización adecuada cuando recibe materiales sobre un dominio diferente?

Podríamos proporcionarle fuentes nuevas y observar cómo identifica los conceptos centrales, selecciona criterios, reconoce incertidumbres y revisa su propuesta inicial.

Los resultados de las tres actividades podrían ser diferentes.

La plataforma deberá poder contribuir a ellas sin utilizar el éxito de una como demostración automática de las demás.

## 4. La dependencia entre estructura y propósito

Supongamos que deseamos organizar conocimientos sobre sistemas de comunicaciones.

Una primera estructura podría seguir la trayectoria de una señal.

1. Fuente.
2. Representación.
3. Codificación.
4. Transmisión.
5. Canal.
6. Recepción.
7. Recuperación de la información.

Una segunda estructura podría organizarse por recursos y restricciones.

1. Potencia.
2. Ancho de banda.
3. Ruido.
4. Interferencia.
5. Complejidad.
6. Retardo.
7. Fiabilidad.

Una tercera podría organizarse alrededor de decisiones de ingeniería.

1. Requisitos del servicio.
2. Selección del medio.
3. Arquitectura.
4. Selección de técnicas de transmisión.
5. Dimensionamiento.
6. Verificación.
7. Operación.

Las tres estructuras pueden resultar útiles.

La primera favorece una explicación funcional.

La segunda permite examinar compromisos entre recursos.

La tercera orienta un proceso de diseño.

La evaluación de una estructura debe considerar qué actividad pretende facilitar.

## 5. Perspectivas de organización personal

La memoria fundacional considera múltiples perspectivas.

| Perspectiva | Pregunta que facilita |
|---|---|
| Disciplinas | ¿En qué áreas se distribuye mi formación? |
| Cursos | ¿Qué he estudiado en cada asignatura? |
| Conceptos | ¿Qué ideas aparecen en distintos contextos? |
| Capacidades | ¿Qué actividades puedo realizar? |
| Proyectos | ¿Qué conocimientos participan en mis construcciones? |
| Objetivos profesionales | ¿Qué formación contribuye a mis objetivos futuros? |
| Problemas | ¿Qué recursos puedo movilizar para resolver una dificultad? |
| Preguntas | ¿Qué incertidumbres organizan actualmente mi exploración? |
| Tiempo | ¿Cómo ha evolucionado mi formación? |
| Relaciones | ¿Qué conexiones existen entre conocimientos? |
| Evidencia | ¿Qué capacidades cuentan con respaldo observable? |
| Intereses | ¿Qué territorios deseo explorar? |

Se deberá admitir que un estudiante comience utilizando únicamente una de estas perspectivas.

La ausencia de otras clasificaciones no constituirá una deficiencia.

## 6. Primera experiencia de organización

Imaginemos que una persona instala U-MindFlow y decide crear su primer curso.

El curso se denomina «Señales y Sistemas».

En la perspectiva de cursos existe inicialmente un único elemento.

El estudiante todavía no necesita crear una carrera completa, una universidad, un plan curricular ni una red de relaciones.

Puede comenzar a trabajar dentro del curso.

Después crea una estructura preliminar.

1. Representación de señales.
2. Sistemas.
3. Convolución.
4. Representaciones frecuenciales.
5. Muestreo.

Dentro de cada sección incorpora documentos, preguntas o actividades.

Semanas después crea un curso de «Comunicaciones Digitales».

La perspectiva de cursos contiene ahora dos elementos.

Es posible que existan relaciones entre sus contenidos.

La mera existencia de dos cursos no obliga al sistema a establecer una conexión entre ellos.

La plataforma podrá identificar relaciones candidatas utilizando sus materiales y ofrecerlas cuando exista una justificación suficientemente informativa.

## 7. Relaciones entre niveles de organización

Consideremos dos cursos, tres secciones y un concepto compartido.

```mermaid
flowchart TD
    A["Señales y Sistemas"]
    B["Comunicaciones Digitales"]
    C["Representación frecuencial"]
    D["Muestreo"]
    E["Modulación"]
    F["Transformada de Fourier"]

    A --> C
    A --> D
    B --> E
    C --> F
    E --> F
```

El diagrama conserva distintos niveles de organización.

La existencia de una relación entre la transformada de Fourier y una sección de modulación puede justificar mostrar una conexión agregada entre ambos cursos.

Sin embargo, la conexión agregada debe poder explicarse.

El estudiante debería poder descubrir qué contenidos concretos la originan y qué limitaciones posee.

## 8. El problema de la escala

Una representación general de toda la formación universitaria podría contener miles de conceptos y decenas de miles de relaciones.

Mostrar simultáneamente todos esos elementos dificultaría identificar qué resulta relevante para la actividad actual.

La plataforma deberá poder distinguir entre la riqueza de la representación disponible y la cantidad de información que conviene presentar.

Se considerarán mecanismos como los siguientes.

- Selección de perspectivas.
- Agregación.
- Expansión progresiva.
- Filtros.
- Búsqueda.
- Selección de relaciones.
- Navegación por contexto.
- Presentación de antecedentes.
- Límites temporales.
- Selección de objetivos.
- Comparación de alternativas.

El diseño visual concreto corresponderá a `04_DESIGN/`.

## 9. Árboles, grafos y otras representaciones

### 9.1. Árboles

Un árbol puede resultar adecuado para representar una jerarquía de contenidos en la que cada elemento tenga una relación principal de subordinación dentro de esa vista.

Puede facilitar la lectura de un índice y la navegación desde elementos generales hacia contenidos específicos.

Sin embargo, un conocimiento utilizado en varios contextos puede requerir referencias adicionales.

### 9.2. Grafos

Un grafo permite representar relaciones múltiples entre elementos.

Puede utilizarse para explorar dependencias, correspondencias, aplicaciones y conexiones entre estructuras.

Su utilidad dependerá de la calidad de las relaciones y de la posibilidad de interpretarlas.

### 9.3. Secuencias

Una secuencia permite organizar una experiencia de aprendizaje o una explicación progresiva.

El hecho de que un elemento aparezca antes que otro puede responder a una decisión pedagógica.

### 9.4. Matrices

Una matriz puede facilitar la comparación entre cursos y capacidades, entre fuentes y afirmaciones o entre objetivos y conocimientos relevantes.

### 9.5. Representaciones temporales

Una línea temporal puede facilitar la recuperación de acontecimientos, preguntas, actividades y revisiones.

Cada representación proporciona acceso a determinadas relaciones.

La elección dependerá de la actividad que se desea facilitar.

## 10. Modelo auxiliar de perspectiva

Sea \(U\) una colección de elementos identificables.

Una perspectiva puede representarse provisionalmente mediante:

\[
P=(S,C,R,O,L)
\]

Donde:

- \(S\) representa la selección de elementos pertinentes.
- \(C\) representa los criterios de clasificación.
- \(R\) representa las relaciones relevantes.
- \(O\) representa las reglas de organización y presentación.
- \(L\) representa el nivel de detalle.

Dos perspectivas podrán utilizar conjuntos parcialmente coincidentes.

\[
S_1 \cap S_2 \neq \varnothing
\]

La pertenencia de un elemento a ambas selecciones permite compartir su referencia sin exigir una duplicación de contenido.

Cuando las dos perspectivas necesiten interpretaciones distintas de un elemento, deberá conservarse qué parte es común y qué parte depende del contexto.

### 10.1. Perspectivas y versiones

Una perspectiva puede cambiar con el tiempo.

\[
P(t_1) \neq P(t_2)
\]

El cambio puede afectar únicamente a la clasificación.

También puede introducir nuevas relaciones o modificar el propósito de la organización.

La conservación histórica deberá permitir determinar qué organización utilizaba el estudiante en un momento anterior.

### 10.2. Clasificación retrospectiva

Una persona puede crear hoy una perspectiva profesional y aplicarla a materiales de años anteriores.

La vista resultante será una interpretación retrospectiva.

Deberá distinguirse de una reconstrucción de las perspectivas que existían efectivamente en aquel momento.

## 11. Criterios para examinar una estructura

Se proponen los siguientes criterios de trabajo.

| Criterio | Pregunta de revisión |
|---|---|
| Propósito | ¿Qué actividad debe facilitar? |
| Cobertura | ¿Incluye los elementos relevantes para ese propósito? |
| Coherencia | ¿Los criterios de organización se aplican de manera comprensible? |
| Dependencias | ¿Permite reconocer fundamentos y relaciones necesarios? |
| Granularidad | ¿El nivel de detalle corresponde a la actividad? |
| Navegabilidad | ¿Es posible localizar y recuperar elementos pertinentes? |
| Explicabilidad | ¿Pueden justificarse las decisiones de organización? |
| Flexibilidad | ¿Puede modificarse sin destruir innecesariamente el trabajo anterior? |
| Perspectivas alternativas | ¿Admite otras formas legítimas de examinar el mismo material? |
| Dificultades visibles | ¿Permite identificar huecos, inconsistencias o supuestos relevantes? |

Estos criterios no deberán combinarse automáticamente en una puntuación única.

La estructura más adecuada para una lectura introductoria puede resultar insuficiente para una revisión exhaustiva de investigación.

## 12. Cómo se construye una estructura

Se propone analizar la actividad de estructuración mediante las siguientes operaciones.

### 12.1. Delimitar

Determinar qué problema se desea abordar, quién utilizará la estructura y qué profundidad se necesita.

### 12.2. Explorar

Examinar materiales, reconocer vocabulario, identificar fuentes y detectar las grandes divisiones del dominio.

### 12.3. Identificar elementos

Distinguir conceptos, fenómenos, procedimientos, preguntas, recursos y aplicaciones.

### 12.4. Diferenciar funciones

Reconocer qué elementos cumplen funciones de fundamento, explicación, ejemplo, aplicación, restricción o evaluación.

### 12.5. Agrupar

Seleccionar criterios que permitan construir conjuntos significativos.

### 12.6. Relacionar

Identificar dependencias, analogías, correspondencias, diferencias y relaciones de aplicación.

### 12.7. Ordenar

Determinar una secuencia adecuada al propósito.

### 12.8. Examinar alternativas

Construir o comparar organizaciones diferentes.

### 12.9. Justificar

Explicar por qué se ha elegido una organización y qué compromisos introduce.

### 12.10. Revisar

Modificar la estructura cuando aparece información nueva o se identifica una limitación.

Estas operaciones pueden repetirse en distintos órdenes.

Una nueva fuente puede obligar a revisar la delimitación inicial.

Una dificultad para justificar una relación puede revelar un problema de comprensión.

## 13. Modalidades de construcción

| Modalidad | Responsabilidad principal del estudiante |
|---|---|
| Estructura proporcionada | Interpretar, recorrer y cuestionar la organización recibida. |
| Estructura sugerida | Examinar y adaptar una propuesta inicial. |
| Estructura colaborativa | Participar en decisiones compartidas con otra persona o una IA. |
| Estructura guiada | Construir mediante preguntas y criterios orientadores. |
| Estructura independiente | Seleccionar y justificar sus propios criterios. |
| Reconstrucción | Recuperar una organización después de haber trabajado con ella. |
| Reestructuración | Transformar una organización para un propósito diferente. |

La selección de una modalidad deberá considerar la experiencia previa y el objetivo.

Se evitará asumir que la construcción completamente independiente resulte siempre la modalidad educativa más adecuada.

## 14. Ejemplo de intervención progresiva

Un estudiante recibe cinco documentos sobre una tecnología desconocida.

### Primera etapa

Solicita orientación inicial.

La plataforma identifica los grandes temas presentes y señala qué fuentes se han podido examinar.

### Segunda etapa

El estudiante propone una primera agrupación.

La plataforma permite comparar los criterios utilizados y señala elementos que podrían pertenecer a varios grupos.

### Tercera etapa

El estudiante modifica la estructura y explica por qué considera conveniente separar los fundamentos de las aplicaciones.

### Cuarta etapa

Aparece una fuente adicional que utiliza una clasificación incompatible con la anterior.

El estudiante debe decidir si modifica su estructura, conserva ambas perspectivas o cuestiona el criterio de la fuente.

### Quinta etapa

Se introduce un problema distinto y se observa qué parte del procedimiento de estructuración puede utilizar nuevamente.

Las cinco etapas no constituyen una secuencia obligatoria del producto.

Permiten identificar intervenciones cuya contribución deberá estudiarse.

## 15. La diferencia entre organización y apariencia de organización

Una representación puede resultar visualmente ordenada y conservar problemas conceptuales.

Un índice puede agrupar contenidos mediante criterios incompatibles.

Un grafo puede mostrar numerosas conexiones superficiales.

Una jerarquía puede ocultar dependencias circulares.

Una lista muy detallada puede impedir reconocer cuáles son las ideas centrales.

La evaluación deberá considerar la utilidad de la organización y las razones que la sostienen.

La cantidad de nodos, el número de niveles y la densidad de enlaces carecen de interpretación educativa suficiente por sí solos.

## 16. La capacidad de abandonar una estructura

Una persona puede desarrollar una organización que resulte útil durante determinado período y descubrir posteriormente que limita su comprensión.

La plataforma deberá permitir modificarla sin tratar necesariamente esa modificación como una pérdida.

Por ejemplo, un estudiante puede comenzar organizando sus conocimientos mediante cursos porque esa es la estructura que conoce.

Al iniciar una investigación podría reorganizarlos alrededor de problemas y preguntas.

La capacidad de reconocer que una estructura ha dejado de resultar adecuada puede constituir una manifestación relevante de desarrollo intelectual.

## 17. Hipótesis de investigación

H01 examinará si la participación en la construcción y revisión de estructuras contribuye a desarrollar capacidades transferibles de estructuración.

H04 examinará si determinadas representaciones relacionales facilitan el descubrimiento y utilización de conexiones justificadas.

Entre las explicaciones alternativas deberán considerarse las siguientes.

- Mayor tiempo dedicado al material.
- Mayor familiaridad con las fuentes.
- Práctica adicional de recuperación.
- Novedad visual.
- Familiaridad con la interfaz.
- Diferencias de conocimientos previos.

El desarrollo de estas hipótesis corresponderá a `08_RESEARCH/`.

## 18. Invariantes conceptuales propuestos

- INV-0011. Un elemento puede pertenecer a varias perspectivas.
- INV-0012. La eliminación de una ubicación no implica necesariamente la eliminación del elemento.
- INV-0013. Una organización puede cambiar sin modificar el contenido referenciado.
- INV-0014. Una relación agregada debe permitir recuperar sus fundamentos cuando se presente como una conexión justificada.
- INV-0015. Una clasificación retrospectiva debe distinguirse de una estructura histórica.
- INV-0016. La cantidad de relaciones no constituye por sí sola una medida de comprensión.
- INV-0017. Una estructura generada por el sistema no demuestra la capacidad del estudiante para construirla.

<!-- FIN DE ARCHIVO 01_FOUNDATIONS/knowledge/KNOWLEDGE_ORGANIZATION.md -->