<!-- INICIO DE ARCHIVO 03_ARCHITECTURE/infrastructure/RELIABILITY_AND_PERFORMANCE.md -->

# Fiabilidad, rendimiento y observabilidad

## 1. Propósito

La aplicación deberá permitir sesiones de trabajo prolongadas y conservar el valor del material acumulado.

El rendimiento deberá examinarse desde la experiencia del estudiante y desde el comportamiento de los componentes internos.

## 2. Clases de operación

| Clase | Ejemplos | Estrategia |
|---|---|---|
| Interactiva | Escritura, selección y desplazamiento. | Respuesta local inmediata. |
| Transaccional | Guardado y confirmación. | Operación breve y consistente. |
| Consulta | Historial, búsqueda y navegación. | Índices y carga progresiva. |
| Procesamiento local | Comparación extensa e importación. | Trabajo en segundo plano. |
| Procesamiento remoto | IA y medios especializados. | Solicitudes asíncronas y estados visibles. |

## 3. Objetivos iniciales

Se adoptarán como hipótesis de rendimiento los objetivos definidos en `02_REQUIREMENTS/quality/QUALITY_REQUIREMENTS.md`.

| Operación | Objetivo provisional p95 |
|---|---:|
| Inicio local | 4 segundos |
| Apertura documental | 750 milisegundos |
| Respuesta visual de escritura | 100 milisegundos |
| Búsqueda local | 1 segundo |
| Comparación de dos revisiones de referencia | 2 segundos |
| Cambio de perspectiva acotada | 1 segundo |
| Confirmación documental ordinaria | 1 segundo |

Los objetivos deberán validarse en el equipo y conjunto de datos de referencia.

## 4. Evitar operaciones globales

La aplicación deberá evitar:

- Cargar todas las revisiones para abrir un cuaderno.
- Reconstruir todos los grafos después de modificar un párrafo.
- Enviar el espacio personal completo en cada solicitud de IA.
- Procesar nuevamente todos los adjuntos durante el inicio.
- Revaluar todas las actuaciones después de una edición documental.
- Cargar medios completos para representar una referencia.

## 5. Proyecciones

Las proyecciones especializadas podrán utilizar:

- Índices textuales.
- Relaciones agregadas.
- Resúmenes de historial.
- Últimas actividades.
- Representaciones de capacidades.
- Distribuciones visuales calculadas.

Las proyecciones deberán conservar información suficiente para reconocer cuándo su contenido se encuentra desactualizado.

Una proyección reconstruible no deberá convertirse accidentalmente en la única copia de información principal.

## 6. Procesamiento asíncrono

Un trabajo podrá conservar:

- Identidad.
- Tipo.
- Entrada identificable.
- Estado.
- Progreso cuando sea medible.
- Momento de creación.
- Número de intentos.
- Último error.
- Resultado.
- Política de cancelación.

Los trabajos que puedan repetirse deberán distinguir sus efectos confirmados.

## 7. Fallos

Se identificarán las siguientes categorías.

| Categoría | Tratamiento inicial |
|---|---|
| Entrada inválida | Comunicar la condición. |
| Conflicto | Conservar estados y solicitar conciliación. |
| Fallo de almacenamiento | Evitar confirmación y facilitar recuperación. |
| Falta de espacio | Comunicar la causa y preservar estados previos. |
| Servicio remoto indisponible | Mantener capacidades independientes. |
| Respuesta inválida | Evitar aplicación automática. |
| Cancelación | Interrumpir o descartar resultados según contrato. |
| Migración incompatible | Evitar escritura destructiva. |
| Referencia ausente | Identificar el material que no puede recuperarse. |

## 8. Métricas técnicas

Se considerarán:

- Tiempo de inicio.
- Tiempo de apertura.
- Tiempo de confirmación.
- Tiempo de comparación.
- Tiempo de recuperación.
- Memoria utilizada.
- Tamaño del almacenamiento.
- Cantidad de revisiones.
- Tamaño de índices.
- Trabajos pendientes.
- Latencia de IA.
- Errores por operación.
- Solicitudes canceladas.
- Fallos de validación de respuestas.
- Coste por familia de operación remota cuando esté disponible.

Las métricas de utilización no deberán reinterpretarse automáticamente como resultados educativos.

## 9. Escenarios de crecimiento

### S1 — Archivo pequeño

- Dos cursos.
- Diez secciones.
- Treinta bloques.
- Diez revisiones.

Finalidad: verificar el comportamiento ordinario.

### S2 — Archivo universitario intermedio

- Veinte cursos.
- Quinientas secciones.
- Cinco mil bloques.
- Dos mil revisiones.
- Mil relaciones.

Finalidad: comprobar tiempos de utilización habitual.

### S3 — Archivo longitudinal

- Cien colecciones.
- Cincuenta mil bloques.
- Cincuenta mil revisiones.
- Cien mil relaciones.

Finalidad: identificar limitaciones y necesidades de evolución.

[Mediciones de LAB-12](../../07_VERIFICATION/LAB10_12_RESULTS.md) registra S1 a S3 con veinte procesos por escenario, percentiles, almacenamiento y memoria. Para interpretar los resultados se separan la consulta paginada de relaciones, la búsqueda sobre texto ya cargado y la apertura completa del mapa.

### S4 — Alta concentración de relaciones

Un conjunto reducido de elementos posee miles de conexiones.

Finalidad: comprobar límites de expansión, agregación y capacidad de navegación.

### S5 — Procesamiento externo degradado

Se simulan latencias elevadas, cancelaciones y respuestas incompletas.

Finalidad: examinar la continuidad local.

## 10. Observabilidad

Se utilizarán identificadores de seguimiento de operaciones cuando permitan relacionar etapas sin exponer contenido privado.

La instrumentación distinguirá tiempos asociados con:

- Interfaz.
- Serialización.
- Comunicación local.
- Dominio.
- Persistencia.
- Servicios externos.
- Procesamiento de resultados.
- Representación visual.

La separación permitirá determinar si una dificultad procede del almacenamiento, el editor, el proveedor o la representación.

## 11. Condiciones de revisión arquitectónica

Se reconsiderarán los mecanismos actuales cuando:

- Una operación fundamental exceda repetidamente sus objetivos en condiciones representativas.
- El crecimiento del historial comprometa el almacenamiento.
- Existan bloqueos persistentes de escritura.
- La interfaz pierda capacidad de respuesta.
- Una proyección requiera reconstrucciones globales frecuentes.
- El aislamiento de una tarea reduzca de manera significativa la propagación de fallos.
- El coste de mantener una responsabilidad dentro del núcleo supere los beneficios de su integración.

Las decisiones se fundamentarán en mediciones reproducibles cuando sea posible.

<!-- FIN DE ARCHIVO 03_ARCHITECTURE/infrastructure/RELIABILITY_AND_PERFORMANCE.md -->
