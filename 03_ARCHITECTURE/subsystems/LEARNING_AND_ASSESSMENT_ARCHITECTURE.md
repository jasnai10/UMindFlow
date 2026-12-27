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

Las hipótesis podrán coexistir. `reviewed` describe el acto de revisión y se conserva como evento independiente del estado de respaldo de cada hipótesis. Si el contraste refuta una explicación, conservar ambas versiones y la referencia a la actuación que motivó el cambio. Consultar el [intercambio de diagnóstico](../application/COMMUNICATION_AND_CONTRACTS.md).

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
