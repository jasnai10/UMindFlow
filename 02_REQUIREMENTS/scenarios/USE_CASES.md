<!-- INICIO DE ARCHIVO 02_REQUIREMENTS/scenarios/USE_CASES.md -->

# Casos de uso de U-MindFlow

## 1. Convenciones

Los casos de uso siguientes especifican interacciones relevantes para el alcance inicial y su evolución.

Los detalles visuales se desarrollarán en `04_DESIGN/`.

Las referencias a actores automáticos describen responsabilidades lógicas.

## 2. UC-0001 — Crear un curso

**Actor principal.** Estudiante.

**Prioridad.** P0.

**Precondición.** Existe un espacio personal disponible.

### Flujo principal

1. El estudiante solicita crear un curso.
2. El sistema solicita una denominación.
3. El estudiante proporciona el nombre.
4. El sistema identifica el nuevo elemento.
5. El sistema lo incorpora a la perspectiva correspondiente.
6. El estudiante accede al curso.

### Alternativas

- Nombre vacío.
- Nombre coincidente con otro curso.
- Cancelación.
- Fallo de almacenamiento.

### Resultado

Existe un curso recuperable.

La coincidencia de nombres deberá manejarse sin provocar una sustitución involuntaria de un elemento existente.

## 3. UC-0002 — Crear y reorganizar una estructura

**Prioridad.** P0.

### Flujo principal

1. El estudiante abre un curso o cuaderno.
2. Crea una sección.
3. Añade una subsección.
4. Modifica su denominación.
5. Cambia su posición.
6. Conserva la organización.
7. Consulta nuevamente el contenido.

### Alternativas

- Movimiento inválido que produciría una jerarquía circular.
- Eliminación de un elemento referenciado.
- Fallo durante la persistencia.

### Resultado

La estructura conserva las referencias y modificaciones pertinentes.

## 4. UC-0003 — Incorporar contenido

**Prioridad.** P0.

### Flujo principal

1. El estudiante selecciona una sección.
2. Introduce contenido manualmente o mediante una importación admitida.
3. El sistema conserva la información de procedencia disponible.
4. El estudiante modifica el contenido.
5. El sistema guarda el resultado.
6. La aplicación permite recuperar el material.

### Alternativas

- Formato incompatible.
- Expresión matemática incompleta.
- Fallo de lectura.
- Cancelación.

### Resultado

El contenido queda asociado al cuaderno y puede modificarse posteriormente.

## 5. UC-0004 — Solicitar una modificación mediante IA

**Prioridad.** P0.

### Precondición

Existe una revisión identificable del contenido que se desea examinar.

### Flujo principal

1. El estudiante selecciona el contenido.
2. Indica la modificación deseada.
3. El sistema determina el contexto que utilizará.
4. El estudiante puede examinar o ajustar el alcance cuando corresponda.
5. Se solicita la intervención al proveedor configurado.
6. El sistema recibe una aportación.
7. La aportación se presenta como propuesta independiente.
8. El documento vigente permanece disponible.

### Alternativas

- Servicio no disponible.
- Solicitud cancelada.
- Respuesta incompleta.
- Respuesta incompatible con el formato admitido.
- Modificación simultánea del documento.

### Resultado

Existe una propuesta atribuible y revisable o una indicación de fallo.

## 6. UC-0005 — Integrar modificaciones seleccionadas

**Prioridad.** P0.

### Precondición

Existe una propuesta y un estado de referencia identificable.

### Flujo principal

1. El sistema compara las aportaciones.
2. Presenta las modificaciones identificadas.
3. El estudiante selecciona los cambios que desea incorporar.
4. Rechaza o conserva pendientes los restantes.
5. El estudiante examina el resultado.
6. Confirma la integración.
7. El sistema conserva una nueva revisión.
8. El estado anterior permanece recuperable.

### Alternativas

- Se rechazan todos los cambios.
- Existe un conflicto entre modificaciones.
- El documento vigente ha cambiado.
- El estudiante edita manualmente el resultado.
- Falla el almacenamiento.

### Resultado

Los cambios aceptados quedan incorporados sin pérdida silenciosa del contenido anterior.

## 7. UC-0006 — Comparar revisiones

**Prioridad.** P0.

### Flujo principal

1. El estudiante consulta el historial.
2. Selecciona dos revisiones.
3. El sistema recupera sus contenidos.
4. Presenta diferencias.
5. El estudiante examina incorporaciones, eliminaciones y modificaciones.
6. Puede regresar a la revisión vigente.

### Resultado

La comparación no modifica por sí sola el contenido seleccionado.

## 8. UC-0007 — Restaurar contenido anterior

**Prioridad.** P0.

### Flujo principal

1. El estudiante selecciona una revisión anterior.
2. Solicita recuperar su contenido.
3. El sistema presenta el efecto de la operación.
4. El estudiante confirma.
5. El sistema registra la recuperación.
6. Se mantiene la posibilidad de consultar los antecedentes posteriores a la revisión recuperada.

### Resultado

Existe un estado vigente basado en el contenido seleccionado sin eliminación automática de las evidencias posteriores.

## 9. UC-0008 — Establecer una relación

**Prioridad.** P0.

### Flujo principal

1. El estudiante selecciona un elemento.
2. Selecciona otro elemento relacionado.
3. Indica el tipo de relación.
4. Puede incorporar una justificación.
5. El sistema conserva la relación.
6. La relación puede consultarse desde los contextos pertinentes.

### Alternativas

- Relación duplicada.
- Relación incompatible con las reglas de una estructura específica.
- Elemento inexistente.
- Relación sugerida pendiente de aceptación.

## 10. UC-0009 — Resolver una actividad

**Prioridad.** P0.

### Flujo principal

1. El estudiante inicia una actividad.
2. El sistema conserva el enunciado correspondiente.
3. El estudiante formula su respuesta.
4. Puede solicitar ayuda.
5. El sistema conserva las intervenciones conocidas.
6. El estudiante finaliza o interrumpe el intento.
7. El resultado queda disponible para revisión.

### Alternativas

- Ausencia de respuesta.
- Respuesta parcial.
- Abandono voluntario.
- Solicitud de solución completa.
- Cancelación de una intervención.

### Resultado

El sistema conserva la actuación sin exigir un resultado correcto.

## 11. UC-0010 — Examinar una valoración

**Prioridad.** P0.

### Flujo principal

1. La plataforma identifica la capacidad examinada.
2. Aplica el procedimiento de valoración disponible.
3. Presenta el resultado.
4. Indica los criterios y limitaciones pertinentes.
5. El estudiante consulta la actuación relacionada.
6. Puede registrar desacuerdo o una observación.
7. El resultado permanece vinculado a su contexto.

### Resultado

La valoración puede distinguirse de la actuación original.

## 12. UC-0011 — Registrar una pregunta

**Prioridad.** P0.

### Flujo principal

1. El estudiante identifica una inquietud.
2. Registra su formulación.
3. Puede relacionarla con un material.
4. La conserva como pregunta abierta.
5. Puede recuperarla y modificarla posteriormente.

### Resultado

La pregunta existe aunque todavía no disponga de una respuesta.

## 13. UC-0012 — Consultar consecuencias de un cambio

**Prioridad.** P0 dentro del alcance experimental.

### Flujo principal

1. El estudiante selecciona una revisión o elemento modificado.
2. El sistema identifica referencias y relaciones pertinentes.
3. Presenta elementos posiblemente afectados.
4. Explica las relaciones utilizadas.
5. El estudiante examina cada caso.
6. Puede registrar una decisión de revisión.

### Resultado

Se dispone de una colección de consecuencias potenciales sin invalidación automática.

## 14. UC-0013 — Exportar un cuaderno

**Prioridad.** P0.

### Flujo principal

1. El estudiante selecciona el cuaderno.
2. Selecciona un formato disponible.
3. El sistema indica las limitaciones relevantes.
4. El estudiante selecciona el destino.
5. Se genera el archivo.
6. El sistema informa del resultado.

### Alternativas

- Destino no disponible.
- Permisos insuficientes.
- Formato incompatible con determinados elementos.
- Cancelación.
- Fallo de escritura.

## 15. UC-0014 — Recuperar una sesión

**Prioridad.** P0.

### Flujo principal

1. El estudiante vuelve a abrir la aplicación.
2. El sistema recupera el espacio personal.
3. Identifica los materiales utilizados anteriormente.
4. Permite acceder al último contexto de trabajo disponible.
5. El estudiante continúa su actividad.

### Resultado

El contenido confirmado previamente permanece íntegro y accesible.

## 16. UC-0015 — Importar una fuente externa

**Prioridad.** P1.

### Flujo principal

1. El estudiante selecciona una fuente.
2. El sistema examina su formato.
3. Procesa los contenidos admitidos.
4. Identifica limitaciones o fallos parciales.
5. Conserva la referencia y los materiales autorizados.
6. Permite utilizar la fuente en actividades posteriores.

### Resultado

La plataforma distingue la fuente original de las representaciones obtenidas durante su procesamiento.

## 17. UC-0016 — Contrastar una dificultad

**Prioridad.** P0. El estudiante solicita revisar un intento conservado. La plataforma muestra el paso observado, alternativas y su fundamento. El estudiante puede discrepar, consultar el fundamento, ensayar una comprobación distinta y regresar al intento. Conservar por separado actuaciones, ayudas y evolución de cada hipótesis. Si faltan contexto o respuesta, indicar la limitación y permitir continuar. Una convención distinta coherente puede descartar el supuesto error.

<!-- FIN DE ARCHIVO 02_REQUIREMENTS/scenarios/USE_CASES.md -->
