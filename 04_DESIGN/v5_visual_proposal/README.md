# U-MindFlow · Propuesta visual del cuaderno V5

**Estado** · `PROPOSED` · Diseño para revisión del equipo  
**Alcance** · Interfaz de escritorio con un ejemplo de Señales y Sistemas

El estudiante escribe que la magnitud de la DFT «siempre se conserva» al desplazar una señal. ¿Cómo puede descubrir la condición que falta, corregir solo lo que acepta y comprobar por su cuenta si entendió la diferencia?

## Cuaderno y revisión

![Cuaderno de Fourier en la revisión R3. La frase cuestionada está subrayada, el gráfico muestra el recorte de una muestra y el agente propone precisar el desplazamiento.](notebook.jpg)

| Zona | Decisión de diseño | Qué permite hacer |
| --- | --- | --- |
| Izquierda | Separar el índice del mapa | Organizar cuadernos en cursos, proyectos, disciplinas e investigaciones. Abrir plantillas y consultar archivos. |
| Centro | Mantener la ecuación y el experimento junto al texto | Alternar entre edición visual y Markdown, consultar la fuente LaTeX y ver el equivalente Typst del ejemplo. |
| Derecha | Mostrar una propuesta sobre un fragmento concreto | Revisar la diferencia, consultar fuentes y elegir qué cambios incorporar. |
| Barra superior | Mostrar la revisión actual junto a Historial | Comparar versiones, recuperar una anterior como una revisión nueva y encontrar las salidas de publicación. |

### Recorrido de la revisión R3 a la R4

1. **Contrastar.** Con cuatro muestras `[1, 0, 0, 1]`, un giro circular de una posición da `[1, 1, 0, 0]`. En una ventana fija con recorte y relleno de ceros se obtiene `[0, 1, 0, 0]`. En este último caso la magnitud en `k = 0` baja de 2 a 1. Basta ese dato para cuestionar «siempre».
2. **Decidir.** En **Revisar cambio**, el estudiante puede precisar que el desplazamiento es circular y elegir si incorpora también la justificación. Descartar la propuesta mantiene R3 intacta.
3. **Confirmar.** Al guardar R4, el estudiante puede comparar el resultado con R3 y consultar qué otras secciones dependen de la regla.

## Mapa y consecuencias

![Vista ampliada del mapa con conexiones entre la DFT, el ejercicio y la interpretación. La ficha lateral permite consultar la relación y abrir la sección.](knowledge_map.jpg)

El ejercicio numérico **depende de** la propiedad del desplazamiento. La interpretación del espectro **se deriva del** ejercicio. En **Consecuencias**, el primer vínculo aparece a un paso y el segundo a dos. El estudiante puede abrir cada sección, dejarla para después o descartar el aviso. La decisión conserva el contenido de las demás secciones.

Las líneas discontinuas distinguen referencias o afinidades. Compartir un curso o una palabra no basta para atribuir dependencia entre dos ideas.

## Autonomía del estudiante

La modalidad regula cómo se construye la estructura del cuaderno. En **Asistida**, el agente propone un índice razonado. En **Colaborativa**, ofrece alternativas. En **Supervisada**, revisa primero el trabajo del estudiante. En **Independiente**, espera una solicitud explícita.

**Ponerme a prueba** abre un caso nuevo. Si la última muestra de la señal es cero, ¿se conserva la magnitud al recortar una posición y rellenar con cero? La respuesta y el uso de pistas se registran aparte del historial del documento. Aceptar una corrección deja constancia de una edición, sin acreditar por sí sola la comprensión.

## Qué revisar con el equipo

- ¿Se encuentran la fuente de la fórmula y la comparación de revisiones sin ayuda?
- ¿Se distingue el texto del estudiante de lo que propone el agente antes de confirmar?
- ¿Se entiende por qué se sugiere revisar la interpretación del espectro y qué ocurre al descartar el aviso?

Este aporte contiene dos capturas de la maqueta y su recorrido de uso. La maqueta calcula la DFT en el navegador. Las sugerencias y relaciones proceden de ejemplos preparados. La integración con el modelo y la aplicación de escritorio queda fuera de esta propuesta visual.

## Referencias del proyecto

- [Diseño del cuaderno científico](../SCIENTIFIC_EDITOR.md)
- [Memoria de U-MindFlow, apartado 13.3 sobre modalidades de construcción](../../000_UMindFlow_v0.4.md)
- [Consecuencias y comprobación de respuestas, LAB-08 y LAB-09](../../07_VERIFICATION/LAB08_09_RESULTS.md)
