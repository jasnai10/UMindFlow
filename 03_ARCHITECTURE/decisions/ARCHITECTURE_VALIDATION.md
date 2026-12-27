<!-- INICIO DE ARCHIVO 03_ARCHITECTURE/decisions/ARCHITECTURE_VALIDATION.md -->

# Validación de la arquitectura

## 1. Propósito

Una arquitectura adquiere valor cuando permite realizar los comportamientos requeridos y ofrece medios para reconocer sus propias limitaciones.

Las decisiones propuestas deberán examinarse mediante prototipos, pruebas de integración, escenarios de fallo y mediciones.

Este documento identifica las comprobaciones arquitectónicas prioritarias.

Los [resultados de B00](../../07_VERIFICATION/B00_RESULTS.md) aportan evidencia para los dos primeros laboratorios. El [informe del editor](../../07_VERIFICATION/LAB03_RESULTS.md) cubre el tercero en Ubuntu amd64. Consultar el alcance y los límites antes de reutilizar esta evidencia.

## 2. Laboratorios técnicos

Consultar el [protocolo B00](../../07_VERIFICATION/README.md) y las [dependencias](../../05_ROADMAP/README.md). Los laboratorios pueden compartir evidencia solo si coinciden las condiciones y las observaciones exigidas. El laboratorio de escritorio por sí solo no valida los doce experimentos.

### LAB-01 — Aplicación de escritorio

**Pregunta.** ¿Puede el equipo construir y distribuir una aplicación de escritorio que comunique React y Rust?

Actividades:

1. Crear el entorno.
2. Abrir una ventana.
3. Ejecutar comandos locales.
4. Intercambiar objetos estructurados.
5. Manejar errores.
6. Construir una distribución.
7. Ejecutarla fuera del entorno ordinario de desarrollo.

Resultado esperado:

La aplicación puede realizar un recorrido local reproducible.

### LAB-02 — Persistencia

**Pregunta.** ¿Puede conservar y recuperar historial sin depender de la interfaz?

Actividades:

1. Crear una base local.
2. Crear un cuaderno.
3. Confirmar varias revisiones.
4. Cerrar y abrir el almacenamiento.
5. Consultar una revisión anterior.
6. Interrumpir una operación.
7. Verificar el último estado confirmado.

### LAB-03 — Editor

**Pregunta.** ¿Puede conservar contenido científico y las identidades necesarias para el versionado?

Actividades:

1. Crear un documento con bloques.
2. Incorporar fórmulas.
3. Dividir bloques.
4. Combinar contenido.
5. Reordenar.
6. Guardar.
7. Recuperar.
8. Exportar.
9. Comparar los resultados.

### LAB-04 — Integración selectiva

**Pregunta.** ¿Puede el estudiante combinar aportaciones sin perder contribuciones anteriores?

Actividades:

1. Crear una revisión base.
2. Preparar tres cambios.
3. Aceptar dos.
4. Rechazar uno.
5. Modificar manualmente un fragmento.
6. Confirmar.
7. Recuperar la versión anterior.
8. Examinar procedencia.

### LAB-05 — Conflicto temporal

**Pregunta.** ¿Qué ocurre cuando la respuesta de IA utiliza un antecedente desactualizado?

Actividades:

1. Solicitar una modificación sobre R12.
2. Crear R13 manualmente.
3. Recibir la propuesta.
4. Intentar aplicarla.
5. Resolver el conflicto.
6. Confirmar una revisión posterior.

Resultado esperado:

R13 permanece protegida durante la conciliación.

### LAB-06 — Sustitución de IA

**Pregunta.** ¿Puede cambiar el adaptador sin modificar el modelo documental?

Actividades:

1. Utilizar un adaptador determinista.
2. Incorporar un proveedor real.
3. Simular una respuesta inválida.
4. Simular indisponibilidad.
5. Simular una capacidad no admitida.
6. Comprobar el funcionamiento del editor y las revisiones.

### LAB-07 — Grafo

**Pregunta.** ¿Puede el sistema representar organizaciones y relaciones sin duplicar innecesariamente contenido?

Actividades:

1. Crear dos cursos.
2. Incorporar un elemento compartido.
3. Añadir un curso aislado. Probar un proyecto como extensión opcional de perspectivas.
4. Añadir una relación explícita.
5. Reorganizar una sección.
6. Recuperar referencias.
7. Examinar la representación general.

### LAB-08 — Propagación

**Pregunta.** ¿Puede identificarse una consecuencia sin invalidar automáticamente los materiales relacionados?

Actividades:

1. Crear una premisa.
2. Crear dos dependencias directas.
3. Crear una dependencia indirecta.
4. Incorporar una analogía.
5. Modificar la premisa.
6. Consultar los resultados.
7. Revisar una consecuencia.
8. Descartar otra.
9. Introducir un ciclo y comprobar la terminación.

### LAB-09 — Evaluación independiente del documento

**Pregunta.** ¿Conserva el sistema la separación entre edición y capacidad?

Actividades:

1. Incorporar una corrección completa mediante IA.
2. Consultar el perfil.
3. Comprobar que la aceptación no incrementa automáticamente una valoración.
4. Presentar una actividad.
5. Registrar una respuesta.
6. Solicitar una pista.
7. Finalizar el intento.
8. Consultar la valoración.
9. Como extensión de laboratorio (REQ-0165), revaluar utilizando un criterio alternativo controlado.

### LAB-10 — Diagnóstico

**Pregunta.** ¿Puede distinguirse una discrepancia observada de una hipótesis sobre su causa?

Actividades:

1. Presentar una respuesta con un error de signo.
2. Identificar la discrepancia.
3. Formular hipótesis alternativas.
4. Utilizar una pregunta discriminante.
5. Examinar la respuesta.
6. Conservar una interpretación revisable.
7. Regresar al problema original.

### LAB-11 — Recuperación

**Pregunta.** ¿Es posible recuperar el archivo personal fuera de la instalación inicial?

Actividades:

1. Preparar un espacio con documentos, relaciones, revisiones y evidencias.
2. Producir una copia consistente.
3. Restaurarla en otro directorio.
4. Abrir el material.
5. Consultar referencias históricas.
6. Identificar activos ausentes.
7. Ejecutar la recuperación sin proveedor de IA.

### LAB-12 — Rendimiento

**Pregunta.** ¿Cómo evoluciona la experiencia cuando crece el volumen de información?

Actividades:

1. Preparar los conjuntos S1, S2 y S3.
2. Medir apertura.
3. Medir confirmación.
4. Medir búsqueda.
5. Medir comparación.
6. Medir expansión de relaciones.
7. Registrar memoria.
8. Registrar almacenamiento.
9. Identificar operaciones dominantes.

## 3. Caso integrado prioritario

Se utilizará un ejemplo denominado `FourierLearningJourney`.

### Estado inicial

- Curso de Señales y Sistemas.
- Curso de Comunicaciones Digitales.
- Cuaderno de propiedades de Fourier.
- Explicación con un error deliberado.
- Ejemplo original correcto.
- Informe dependiente.
- Proyecto relacionado.
- Pregunta abierta.

### Desarrollo

1. El estudiante abre el mapa.
2. Accede al curso.
3. Abre la explicación.
4. Solicita una revisión.
5. Examina las modificaciones.
6. Corrige el signo.
7. Conserva el ejemplo original.
8. Confirma una revisión.
9. Consulta el historial.
10. Examina los materiales potencialmente afectados.
11. Inicia una actividad de comprobación.
12. Responde utilizando una convención diferente.
13. Recibe una valoración contextualizada.
14. Examina una posible dificultad.
15. Realiza una actividad discriminante.
16. Recupera la pregunta inicial.
17. Cierra y vuelve a abrir el espacio.

### Propiedades examinadas

- Identidad.
- Organización.
- Edición.
- Versionado.
- Integración.
- Procedencia.
- Propagación.
- Diagnóstico.
- Evidencia.
- Asistencia.
- Recuperación.

## 4. Matriz de verificación arquitectónica

| Propiedad | Laboratorios |
|---|---|
| Ejecución de escritorio | LAB-01 |
| Integridad local | LAB-02, LAB-11 |
| Representación documental | LAB-03 |
| Integración selectiva | LAB-04 |
| Concurrencia | LAB-05 |
| Independencia de proveedores | LAB-06 |
| Identidad y perspectivas | LAB-07 |
| Consecuencias | LAB-08 |
| Separación educativa | LAB-09 |
| Diagnóstico | LAB-10 |
| Recuperación externa | LAB-11 |
| Escalabilidad | LAB-12 |

## 5. Correspondencia con el Programa A

| Fase | Evidencia requerida |
|---|---|
| A05 | Recuperación del caso S8, B4 y E9. |
| A06 | Correspondencia entre comportamientos prioritarios, responsables y comprobaciones. |
| A07 | Sustitución de adaptador y verificación de límites. |
| A08 | Interrupción de escritura y restauración. |
| A09 | Control del contexto y rechazo de respuestas inválidas. |
| A10 | Abstención, revaluación y conservación de condiciones. |
| A11 | Recuperación del medio original cuando se implemente. |
| A12 | Protección de materiales y permisos. |
| A13 | Conciliación futura de réplicas. |
| A14 | Separación entre información educativa y económica. |
| A15 | Mediciones reproducibles. |
| A16 | Relación entre afirmaciones y evidencia. |
| A17 | Entrega integrada y reducción de alcance. |

## 6. Registro de resultados

Cada laboratorio deberá conservar información sobre:

- Identificador.
- Fecha.
- Responsable.
- Pregunta.
- Versión examinada.
- Entorno.
- Datos utilizados.
- Procedimiento.
- Resultado esperado.
- Resultado observado.
- Diferencias.
- Limitaciones.
- Decisión resultante.
- Actividades posteriores.

Los resultados efectivos se conservarán en `07_VERIFICATION/` o en el registro experimental correspondiente.

## 7. Condiciones de incorporación a la arquitectura estable

Una decisión podrá considerarse suficientemente validada para un alcance determinado cuando:

1. Se haya identificado el problema que resuelve.
2. Se hayan examinado alternativas relevantes.
3. Existan contratos y responsabilidades comprensibles.
4. Los recorridos pertinentes puedan ejecutarse.
5. Se hayan examinado los fallos de mayor impacto.
6. Las mediciones disponibles sean compatibles con el alcance.
7. Se conozcan las limitaciones restantes.
8. Exista una decisión registrada sobre su adopción.

La ejecución satisfactoria de laboratorios técnicos no demuestra por sí sola la contribución educativa del producto.

## 8. Estado al 22 de diciembre de 2026

| Laboratorio | Estado |
|---|---|
| LAB-01 | Recorrido local y paquete verificados en Ubuntu 24.04 amd64, B00-01, 02, 10, 11 y 13 |
| LAB-02 | Historial de párrafos, integridad y recuperación ante interrupciones de proceso verificados en B00-03 a 09, 12 y 14 a 16. Recuperación en directorio independiente en LAB-11 |
| LAB-03 | Verificado en 0.2.0 para el subconjunto de bloques y Markdown ensayado. División y unión limitadas a párrafos |
| LAB-04 | [Verificado](../../07_VERIFICATION/LAB04_05_RESULTS.md) en 0.3.0 para reemplazos, retiradas, edición manual y procedencia por bloque |
| LAB-05 | [Verificado](../../07_VERIFICATION/LAB04_05_RESULTS.md) con respuesta local diferida, conflicto de dos escritores y nueva vista previa ante otra escritura |
| LAB-06 | [Pruebas iniciales](../../07_VERIFICATION/LAB06_07_RESULTS.md) en 0.4.0. Sustitución determinista, fallos y edición verificados. Tres adaptadores externos compilados. [Propuesta real de GPT](../../07_VERIFICATION/LAB10_12_RESULTS.md) en 0.7.0. Claude y Gemini sin ensayo remoto |
| LAB-07 | [Verificado](../../07_VERIFICATION/LAB06_07_RESULTS.md) en 0.4.0 para tres cursos, un proyecto, referencia compartida, relación, reorganización y reapertura |
| LAB-08 | [Verificado localmente en 0.6.0](../../07_VERIFICATION/LAB08_09_RESULTS.md) para secciones vinculadas. Dependencias, cita fija, analogía, ciclo, límites, decisiones y reapertura. Sin control de acceso multiusuario |
| LAB-09 | [Verificado localmente en 0.6.0](../../07_VERIFICATION/LAB08_09_RESULTS.md) con corrección controlada, intento, ayuda, perfil y revaloración. Eficacia educativa sin validar |
| LAB-10 | [Verificado en 0.7.0](../../07_VERIFICATION/LAB10_12_RESULTS.md) para discrepancias de los instrumentos numéricos, causa abierta, fundamento y revisión del contraste |
| LAB-11 | [Verificado en 0.7.0](../../07_VERIFICATION/LAB10_12_RESULTS.md) sobre copia independiente. Se rechazaron archivos incompletos, figura ausente y destino ocupado |
| LAB-12 | [Mediciones S1, S2 y S3](../../07_VERIFICATION/LAB10_12_RESULTS.md) con Tauri, SQLite y Typst en pantalla virtual. Falta contraste en otros equipos |

## 9. Pregunta de cierre

La arquitectura deberá permitir que una persona pueda modificar de manera significativa su espacio de conocimiento y regresar posteriormente para comprender qué cambió, por qué cambió y qué consecuencias produjo.

Si el sistema conserva correctamente archivos y pierde la posibilidad de responder a esas preguntas, deberá revisarse la correspondencia entre la arquitectura y la finalidad del proyecto.

<!-- FIN DE ARCHIVO 03_ARCHITECTURE/decisions/ARCHITECTURE_VALIDATION.md -->
