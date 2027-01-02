# Secuencia experimental y coordinación

El [alcance de entrega](../02_REQUIREMENTS/management/INITIAL_RELEASE_SCOPE.md) define el resultado. El horizonte de cuatro semanas depende de disponibilidad y experiencia aún desconocidas. B00 es un laboratorio, el prototipo une mecanismos provisionales y la entrega requiere evidencia repetible de las seis capacidades. La arquitectura de referencia admite evolución posterior.

**Límite de alcance.** El sistema económico de créditos y la colaboración simultánea quedan sin implementar y fuera de esta secuencia. Solo podrá reconsiderarse su conveniencia al terminar todo el resto del proyecto. Su desarrollo requeriría una decisión posterior conforme a [DEC-0017](../00_GOVERNANCE/DECISION_LOG.md).

| Momento | Dependencia y trabajo paralelo | Evidencia para avanzar |
|---|---|---|
| Preparación | Verificar Git y prerrequisitos. En paralelo acordar versión, identidades, ejemplos y errores del [perfil](../04_DESIGN/README.md). | Dos raíces distinguibles, plataforma de prueba acordada y consumidores que interpretan igual las muestras |
| Semana 1 | B00 combina LAB-01 y parte de LAB-02. En paralelo LAB-03 ensaya editor, LAB-06 respuesta determinista y LAB-07 datos sintéticos con identidad compartida. | Ventana, sección, revisión y reapertura reales. Revisar cada fallo B00 antes de confiar datos. |
| Semana 2 | LAB-04 requiere bloques estables y comparación. LAB-05 añade base obsoleta y dos escritores. LAB-06 prueba proveedor autorizado. LAB-11 inicia recuperación independiente. | Integración parcial, rechazo, conflicto y restauración demostrables. Identificar simulaciones y dependencias remotas. |
| Semana 3 | LAB-08 depende de LAB-07 y revisiones. LAB-09 requiere intento y asistencia. LAB-10 usa esa evidencia y una actividad de contraste. | Recorrido con mapa, consecuencias y diagnóstico, sin inferencia automática por corrección. |
| Semana 4 | Repetir LAB-11 y medir LAB-12 con volumen declarado. Ejecutar criterios REL, caso alternativo, fallos y distribución limpia. | Informe de versión con resultados por obligación, limitaciones y decisión explícita de entrega. |

La autoridad de escritura sigue los [contextos](../03_ARCHITECTURE/domain/BOUNDED_CONTEXTS.md). El frente de núcleo aporta persistencia y conflictos. Interfaz usa muestras para editar y comparar. Aprendizaje e IA preparan intentos y respuestas válidas, tardías e inválidas. Organización y conocimiento construyen relaciones y recorridos. Son responsabilidades combinables. Compartir en cada integración una muestra, su resultado esperado y los fallos conocidos. Una simulación permite ensayar una interacción, pero el cierre exige repetirla con sus dependencias efectivas.

Elegir el sistema de demostración según los dispositivos del equipo al iniciar B00. Linux es el primer candidato observado. Si la entrega exige Windows, reservar desde el inicio construcción y prueba en ese destino. Revisar recursos al final de cada semana. Simplificar formatos y presentación antes de tocar capacidades. Escalar las incompatibilidades con el mínimo a dirección y registrar brechas.

Consultar los [doce laboratorios](../03_ARCHITECTURE/decisions/ARCHITECTURE_VALIDATION.md) y el [protocolo B00](../07_VERIFICATION/README.md). La hipótesis de utilidad para estudiantes requiere una evaluación posterior independiente.

## Ajuste después de la prueba de Electromagnetismo

La [revisión del corpus](../07_VERIFICATION/SCIENTIFIC_WORKSPACE_REVIEW.md) y el [corte de escritura científica](../07_VERIFICATION/STUDIO_RESULTS.md) introducen recorridos de clasificación, edición visual, consulta y publicación. Se mantienen las seis capacidades y la distinción entre laboratorio y entrega.

El [corte 0.6.0](../07_VERIFICATION/LAB08_09_RESULTS.md) incorpora el análisis de consecuencias y la comprobación de respuestas. Mantener la prueba con ciclos, la conservación de rutas tras un retiro, la evaluación anterior y posterior a una pista y la independencia entre revisión y evidencia como regresiones.

El [corte 0.7.0](../07_VERIFICATION/LAB10_12_RESULTS.md) recorre los tres laboratorios restantes. Los resultados son experimentales. El criterio de entrega se evalúa por separado.

| Laboratorio | Resultado que se conserva como regresión |
|---|---|
| LAB-10 | De una valoración a su respuesta exacta. Contraste de dos pasos, fundamento, interpretación provisional, revisión posterior y regreso. La convención alternativa coherente retira la hipótesis de error de signo. |
| LAB-11 | Protección del borrador, copia del espacio, rechazo de daños y recuperación sin IA en un directorio independiente. Preservación de los activos sin referencia. |
| LAB-12 | Medición en procesos de escritorio con los volúmenes de S1, S2 y S3. Se separan el tiempo de apertura del mapa, la búsqueda y la expansión de dependencias. |

También se probó una propuesta real de GPT en LAB-06. Los recorridos sintéticos de Fourier y unidades verifican R12, R13, selección de cambios, dependencias, evidencia y contraste antes y después de la recuperación. Para aislar la decisión de integración se usaron explicaciones controladas y propuestas manuales de dos cambios. Queda por contrastar la interacción completa con estudiantes.

## Trabajo posterior a los doce laboratorios

El primer incremento aborda [escritura y publicación](../04_DESIGN/WRITING_PROFILES.md). Prioriza el perfil científico Typst, una barra común de edición visual, el proyecto de fuentes y la vista junto al texto. Markdown y LaTeX tienen perfiles propios. Verificar la fidelidad de cada uno y la conservación de los cuadernos anteriores antes de ampliar la compatibilidad.

En [0.9.0](../07_VERIFICATION/LIBRARY_RESULTS.md) se ha ensayado crear con un nombre, organizar por colecciones, comenzar con una página en blanco y componer desde un árbol de archivos propio.

En [0.10.0](../07_VERIFICATION/FOLIO_RESULTS.md) se ensaya mantener el cuaderno al crear divisiones y publicar cada una por separado. El control del párrafo actúa sobre el texto seleccionado y la vista de páginas utiliza Typst.

En [0.10.1](../07_VERIFICATION/TREE_RESULTS.md) cada cuaderno despliega sus divisiones en la biblioteca. En [0.11.0](../07_VERIFICATION/FOLDERS_RESULTS.md) la organización por carpetas es opcional e independiente de la clasificación académica. En [0.12.0](../07_VERIFICATION/TRASH_RESULTS.md) se amplía el ensayo a la reorganización directa y a la recuperación desde la papelera. El siguiente contraste debe observar si un estudiante identifica el alcance de una eliminación y distingue las carpetas, los libros, sus divisiones y los vínculos del mapa al reorganizar sus apuntes. También se comprobará cómo conserva el ancho de una tabla entre regiones de columnas y si anticipa qué contenidos recuperará al restaurar el cuaderno completo.

1. Contrastar el [primer incremento de escritorio](../07_VERIFICATION/MENTOR_RESULTS.md) con las [maquetas del cuaderno, mentor e historial](../04_DESIGN/notebook_mockups/README.md) en claro y oscuro. Observar cómo se pide más o menos ayuda, se reconoce la selección enviada y se decide qué integrar. Usar el [protocolo de escritura científica](../08_RESEARCH/SCIENTIFIC_WRITING_STUDY.md) para distinguir decisiones conceptuales de trámites. Evaluar la continuidad del [diálogo por texto y después la voz](../04_DESIGN/notebook_mockups/AGENT_PLAN.md). Reservar el rediseño del mapa para el final de las seis capacidades prioritarias, conservando sus pruebas actuales.
2. Revisar REL-001 a REL-028 con los [resultados](../07_VERIFICATION/README.md), incluidos teclado, accesibilidad y una sesión completa de trabajo en escritorio con información sintética. Mantener separados la consulta a GPT y los pasos controlados del recorrido integrado.
3. Ensayar documentos muy extensos, concentraciones de enlaces, composición editorial y recuperación entre equipos. Evaluar una estrategia de conservación y protección de las copias antes de confiarles el archivo personal.
4. Mantener el sistema de créditos y la colaboración simultánea sin implementar. Solo se reconsiderarán al terminar todo lo demás y mediante decisión expresa.
