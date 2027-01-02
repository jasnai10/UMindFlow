# Cómo probar la participación del mentor

**Hipótesis de diseño · Pendiente de validación.** El [capítulo 13.3](../../000_UMindFlow_v0.4.md#c13) describe cuatro maneras de construir una estructura. Aquí se ensaya su extensión al diálogo del cuaderno. La dirección de experiencia consta en [DEC-0019 y DEC-0020](../../00_GOVERNANCE/DECISION_LOG.md). Falta elegir la estrategia técnica.

El [ensayo de texto en 0.13.0](../../07_VERIFICATION/MENTOR_RESULTS.md) usa las operaciones existentes. La modalidad y la profundidad se incorporan a la instrucción. El historial recupera intervenciones individuales. Queda por especificar la continuidad entre sesiones, la interrupción de voz y el alcance de permisos para varios turnos.

## Qué controla la persona

**Auto** sería la entrada inicial que se somete a prueba. Se adapta a la petición actual. Las preferencias manuales permanecen disponibles. La conversación puede pasar de una pista a varias preguntas seguidas y volver al trabajo en silencio sin abrir el selector.

| Preferencia | Iniciativa del mentor ante «Quiero explicar el dipolo» |
|---|---|
| Asistida | Sugiere un orden razonado, explica para qué sirve cada paso y acepta cambios. |
| Colaborativa | Contrasta empezar por la simetría o por la suma de vectores. Pregunta qué interpretación quiere defender el estudiante. |
| Supervisada | Espera el intento de la persona y a continuación señala una condición que merezca revisión. |
| Independiente | Espera una solicitud explícita. Una pregunta puntual permite atender esa pregunta y después vuelve a esperar. |

La participación regula quién da el siguiente paso. La profundidad de la ayuda se puede acotar por separado. Una persona puede hacer diez preguntas seguidas y seguir queriendo solo pistas. La frecuencia de preguntas, el tiempo sin escribir y la duración de una pausa no bastan para inferir capacidad ni para revelar la solución.

## Caso para ensayar con Auto

| Intervención | Respuesta esperada | Qué permanece bajo control del estudiante |
|---|---|---|
| «Solo una pista» | Preguntar por la dirección de una fuerza. | La conclusión. |
| «¿Y la otra carga? ¿También atrae? ¿Importa la distancia?» | Atender las dudas en conjunto, mantener la ayuda breve y ofrecer recorrerlas en orden. | Aumentar o mantener la profundidad. |
| «Explícame las dos sumas paso a paso» | Comparar el potencial escalar y el campo vectorial. | Interrumpir y volver a un intento propio. |
| «Déjame probar» | Cortar la respuesta y detener la escucha. | Reanudar explícitamente. |
| «Quiero cambiar esta frase» | Preparar una diferencia sobre el fragmento y la revisión exactos. | Editar, aceptar una parte o descartarla. |

**Límites de Auto.** Una petición expresa de silencio o de ayuda limitada tiene prioridad. La modalidad tampoco concede permisos para grabar, enviar otro fragmento, aplicar cambios, iniciar una evaluación o registrar un logro. Las preferencias no implican un nivel de dominio.

## Orden de trabajo sugerido

1. **Revisar las escenas con estudiantes.** Probar una sesión tranquila, una sucesión de dudas, una interrupción y una propuesta equivocada. Preguntar qué esperaban que hiciera el mentor y qué parte les interesaba decidir personalmente.
2. **Ensayar el diálogo por texto.** Definir en el núcleo qué contexto quedó autorizado, quién tiene el turno, qué ayuda se pidió, qué se mostró y qué debe detenerse. Comparar las respuestas a diálogos preparados antes de elegir proveedor. Reutilizar la revisión base y la conciliación con el texto vigente. Comprobar la conservación del formato y la selección dentro de un mismo párrafo antes de ofrecer la integración que muestra la maqueta.
3. **Probar la voz sobre ese diálogo.** Medir la espera desde el fin del turno, el tiempo para detener la respuesta, los errores con signos matemáticos, la recuperación sin red y el coste por sesión. Revisar [REQ-0307](../../02_REQUIREMENTS/functional/SCIENTIFIC_WORKSPACE.md) antes de contemplar permisos continuos. El ejemplo de voz ilustra un solo turno.
4. **Elegir herramientas con evidencia.** Comparar un adaptador directo con una alternativa de orquestación solo si hay una tarea que la justifique. Un ensayo eventual de n8n podría limitarse a preparar material opcional tras una sesión autorizada, con datos sintéticos. Evaluar latencia, privacidad, interrupción, coste y facilidad de operar el sistema. Conservar permisos, historial y escritura del cuaderno en el núcleo. Esta propuesta no incorpora dependencias nuevas.
5. **Retomar el mapa al final** del rediseño de las capacidades prioritarias. Mantener entretanto los vínculos existentes y las pruebas del producto.
