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
