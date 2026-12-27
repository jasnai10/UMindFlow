# LAB-10 a LAB-12 · Diagnóstico, recuperación y rendimiento

**Corte experimental 0.7.0 del 22 de diciembre de 2026.** Aplicación de escritorio para Ubuntu 24.04 amd64. Los doce laboratorios tienen recorridos ejecutados. Sigue abierta la [aceptación de la entrega inicial](../02_REQUIREMENTS/management/INITIAL_RELEASE_SCOPE.md). El sistema de créditos y la colaboración simultánea quedan sin implementar hasta terminar todo lo demás y volver a decidir su alcance según [DEC-0017](../00_GOVERNANCE/DECISION_LOG.md).

Se usaron datos sintéticos en directorios temporales. La prueba remota autorizada fue independiente de los recorridos locales. Las evidencias que siguen contrastan [las preguntas de arquitectura](../03_ARCHITECTURE/decisions/ARCHITECTURE_VALIDATION.md) y [los requisitos](../02_REQUIREMENTS/management/REQUIREMENTS_TRACEABILITY.md). No se midió aprendizaje en personas.

## LAB-10 · Qué indica una diferencia de signo

En **Ponerme a prueba**, después de **Enviar respuesta** y **Valorar respuesta final**, se puede **Explorar la discrepancia**. También se puede valorar el primer registro anterior a una pista. Se recuperan la consigna, la revisión y la respuesta exacta de ese paso. El estudiante puede consultar explicaciones alternativas, reconstruir dos decisiones, indicar que desconoce una respuesta, revisar el fundamento y volver al intento. El historial conserva los contrastes anteriores y la valoración que los originó.

| Caso ejecutado | Qué se observó |
|---|---|
| Retardo de una señal | Ante un signo positivo, elegir un núcleo positivo y despejar correctamente `t = u + t₀` permite retirar la hipótesis de error de signo. Queda visible la diferencia de convención con el enunciado. |
| Campo de 4 V/m y desplazamiento de 3 m | Frente a una respuesta de 12 V se distingue el orden de los extremos de la creencia de que el potencial aumenta en la dirección del campo. La vista deja consultar la integral y volver al paso original. |
| De metros a centímetros | Se conserva la respuesta previa de 0,0235, la pista y el envío de 235. Un segundo problema con 750 m en kilómetros permite contrastar la dirección de la conversión. |
| Respuesta insuficiente, autoevaluación o alternativas ambiguas | La regla se abstiene de proponer una causa o indica que no se puede aislar una explicación. Consultar el fundamento, declarar ayuda o editar la reflexión no sustituye la evidencia original. |
| Dos interpretaciones sucesivas | Un contraste posterior se añade al anterior. Se rechazaron escrituras con una cantidad de contrastes obsoleta. Una nueva revisión del cuaderno conserva el anclaje anterior. |

**Alcance de REL-021 y REQ-0170 a REQ-0175.** La regla local `contrast-v1` reconoce cuatro actividades numéricas fijas, con hasta 64 contrastes por diagnóstico. El texto libre del estudiante se conserva sin inferir su causa. La regla carece de calibración estadística. La eficacia del diálogo y la validez de las explicaciones requieren contrastes con estudiantes. Ver [interfaz](../implementation/apps/desktop/src/Diagnosis.tsx), [reglas](../implementation/crates/umf-domain/src/diagnosis.rs) y [pruebas](../implementation/crates/umf-application/src/learning_tests.rs).

## LAB-11 · Continuar después de una interrupción

**Protección del borrador.** La interfaz espera 350 ms desde el último cambio de edición. Solo indica protección tras la confirmación de SQLite. Al recuperar se conserva el estado de trabajo sin añadir una revisión. Cada escritura verifica la revisión base y la generación del borrador. Una confirmación válida retira el borrador en la misma transacción. Se probaron la reversión de una escritura interrumpida, una segunda escritura desactualizada, el rechazo de una confirmación obsoleta y la reapertura. Las últimas pulsaciones sin acuse, los formularios sin añadir y la pila de deshacer siguen expuestos. La solicitud debe caber en 1 MiB y la edición admite hasta 512 operaciones.

**Recuperación independiente.** En **Copias y recuperación** se guardó una copia `.umf` con 3 cuadernos, 21 revisiones, una figura, una relación, un intento, un contraste y un borrador. Se restauró en un directorio nuevo. El proceso de prueba abrió la copia sin claves, comprobó datos de ambos espacios y confirmó R3 en el cuaderno recuperado. El original conservó R2 y su borrador. Pasaron los controles de integridad y claves foráneas. La prueba de escritorio cubrió el mismo equipo con datos y procesos independientes. Falta probar el traslado entre equipos físicos.

**Daños y alcance de la copia.** Se probaron truncamiento, esquema ajeno, figura histórica ausente y destino ocupado. Se conservan también las figuras sin referencia. La copia usa la API de respaldo de SQLite, revisión de esquema 6, integridad, claves foráneas, cabeceras PNG y referencias en revisiones y borradores. El formato tiene una suma de comprobación para detectar daños accidentales. Carece de cifrado y autenticación. Incluye consultas, fragmentos y borradores. Abrir solo archivos propios de confianza. Markdown y PDF permiten intercambiar contenido y omiten la historia de aprendizaje. Ver [implementación](../implementation/crates/umf-storage/src/archive.rs), [pruebas de recuperación](../implementation/crates/umf-application/src/archive_tests.rs) y [procedimiento](../09_OPERATIONS/ENGINEERING_ENVIRONMENT.md).

## Caso integrado y asistencia

**REL-028.** En `lab10_11_journey_fourier_and_units` se recorrieron los casos de Fourier y conversión de unidades en el núcleo. Una explicación controlada acompañó una propuesta manual. En R12 se corrigió un bloque y se rechazó cambiar un ejemplo válido. R13 conservó el ejemplo y no generó una valoración por edición. El grafo incluía pertenencias compartidas, referencias y dependencias con un ciclo y caminos alternativos. Se comprobaron la expansión acotada, la decisión sobre una consecuencia, el intento previo a la ayuda, la pista, la valoración final y el contraste de la respuesta inicial. Se reabrieron tanto el original como la copia para recuperar R12, R13, propuesta, intervención, decisión, intento y diagnóstico. Sigue pendiente repetir la selección de varios bloques en una sola propuesta remota e investigar la experiencia de uso con estudiantes.

**LAB-06 con API real.** Se ejecutó una vez `lab06_live_synthetic_proposal` con autorización y el adaptador OpenAI `gpt-5.4-mini`, perfil `umf-text-v3`. Se envió un ejemplo sintético sobre velocidad media. La prueba duró 2,90 s y recibió 62 caracteres. Verificó la identificación del modelo, negrita, delimitadores de ecuación centrada, procedencia de IA y correspondencia entre respuesta y propuesta. La propuesta quedó pendiente y R3 intacta. La prueba remota se hizo durante el desarrollo del adaptador, separada de la batería final. Puede consumir saldo de la API. No se midió el coste ni se verificaron Claude o Gemini en red.

**Fórmulas en la asistencia.** La lectura, el editor visual y el libro agrupan las expresiones multilínea aunque se encuentren entre viñetas. En presentación matemática se interpreta `\^{n}` como `\hat{n}`. La prueba de escritorio comprobó el centrado y la conservación de la fuente al cambiar de modo. Una expresión con llaves incompletas puede seguir mostrando una advertencia. La revisión de sintaxis y de significado sigue en manos del estudiante.

## LAB-12 · Medición en escritorio

Se ejecutó el [generador de espacios](../implementation/tests/scale.py) y el [recorrido de ventana](../implementation/tests/scale.js) en un Intel Core i7-1355U con 12 procesadores lógicos y 15 GiB de memoria. Se usaron Ubuntu 24.04 amd64, WebKitGTK en Xvfb con representación por software y la compilación optimizada de Tauri con `native-test`. El paquete distribuible se compiló por separado sin instrumentación.

Cada escenario parte de una base sintética con revisiones completas, párrafos breves y relaciones distribuidas. Se abrió un proceso nuevo por muestra sin limpiar las cachés del sistema. Los veinte procesos de cada serie comparten su base y cada uno añade una revisión. Una ejecución se interrumpió por señal después de completar S1 y durante S2. Se descartó la serie parcial y se ejecutaron íntegramente S2 y S3 por separado. Las muestras finales contienen veinte observaciones por escenario. Para el p95 se ordenó cada columna y se tomó el valor 19 de 20. Los archivos conservan las muestras y la mediana.

| Escenario | Colecciones | Cuadernos | Secciones | Bloques | Revisiones iniciales | Relaciones |
|---|---:|---:|---:|---:|---:|---:|
| S1 | 2 | 2 | 10 | 30 | 10 | 10 |
| S2 | 20 | 50 | 500 | 5 000 | 2 000 | 1 000 |
| S3 | 100 | 500 | 1 000 | 50 000 | 50 000 | 100 000 |

### Tiempos en milisegundos

Los [objetivos P1](../02_REQUIREMENTS/quality/QUALITY_REQUIREMENTS.md) son referencias para el ensayo. El guion largo indica una operación adicional sin umbral asignado.

| Operación | Objetivo p95 | S1 p95 | S2 p95 | S3 p95 |
|---|---:|---:|---:|---:|
| Inicio hasta poder editar · NFR-014 | 4000 | 1789,73 | 1849,66 | 1978,88 |
| Apertura de cuaderno · NFR-015 | 750 | 60 | 175 | 305 |
| Escritura · NFR-016 | 100 | 31 | 36 | 51 |
| Búsqueda con el mapa abierto · NFR-017 | 1000 | 17 | 22 | 85 |
| Comparación · NFR-018 | 2000 | 108 | 178 | 246 |
| Perspectiva · NFR-019 | 1000 | 26 | 26 | 37 |
| Guardar revisión · NFR-020 | 1000 | 76 | 194 | 220 |
| Abrir el mapa | — | 258 | 468 | 664 |
| Expandir consecuencias por IPC | — | 6 | 7 | 14 |
| Libro hasta la primera página | — | 202 | 242 | 232 |

Se midió desde la creación del proceso hasta disponer del editor activo. La apertura siguiente cambia al primer cuaderno. La escritura inyecta un carácter en ProseMirror y espera un cambio en el documento, la activación de guardar y un cuadro de animación. Es una aproximación al tiempo de respuesta visual. La confirmación espera la nueva revisión editable. La comparación espera una diferencia visible. La búsqueda se realiza sobre el texto vigente con el mapa ya abierto. El cambio de perspectiva incluye la actualización de controles. La expansión registra la ida y vuelta al núcleo con profundidad 2 y máximo de 25 elementos, sin dibujar los resultados. El libro espera la primera página visible tras componer con Typst.

### Memoria y almacenamiento

| Escenario | Base inicial en MiB | Base y auxiliares al final en MiB | Pico de RSS en MiB, p95 |
|---|---:|---:|---:|
| S1 | 0,31 | 1,23 | 706,8 |
| S2 | 31,88 | 33,1 | 779,05 |
| S3 | 802,28 | 803,81 | 882,93 |

La suma del RSS del proceso y sus descendientes, muestreada cada 50 ms, puede contar páginas compartidas varias veces y omitir picos breves. La base inicial incluye el historial completo. La diferencia final incluye archivos auxiliares de SQLite. Los tamaños de estos escenarios no permiten estimar el consumo de una biblioteca con muchas imágenes.

### Qué conviene revisar

El inicio domina el recorrido. Entre las acciones con el editor ya abierto destaca el mapa. Se cambió la carga de cuadernos completos por una proyección de cabeceras y secciones vigentes con texto de búsqueda. Se consultan páginas de hasta 50 relaciones con filtros por elemento y tipo. El arranque ordinario solo requiere el catálogo de títulos y cabeceras y el cuaderno activo.

En S3 el p95 del mapa pasó de 980 ms en la primera serie a 664 ms en el corte final. El p95 de la suma de memoria pasó de 944,89 a 882,93 MiB. Las dos series incluyen otros cambios de interfaz y de protección de borradores. La comparación es descriptiva y no aísla el efecto de cada modificación. Las siete mediciones con objetivo P1 quedaron dentro de sus referencias en los tres escenarios bajo este procedimiento.

Una sola máquina, una búsqueda conocida y veinte muestras por escenario limitan la generalización. Siguen pendientes S4 con conexiones concentradas, el comportamiento en equipos de menor memoria, textos heterogéneos, muchas figuras y tareas sostenidas con usuarios. El siguiente ensayo de diseño debe observar si el estudiante encuentra su actividad, entiende el fundamento y vuelve al párrafo sin perder el contexto.

## Verificación reproducible

Los comandos y requisitos de ejecución están en [Desarrollo](../implementation/docs/DEVELOPMENT.md). Los datos de prueba son desechables. La aplicación nueva copia una vez el espacio anterior cerrado a `lab12/` y migra esa copia a SQL v6. Se admiten documentos v1 a v3. La transición desde `lab09/` conserva el espacio de 0.6.0. Ambos evolucionan de forma independiente.

| Comprobación ejecutada | Resultado |
|---|---|
| Rust con dependencias fijadas | Formato, comprobación y Clippy con todas las características y advertencias como errores superados. 47 pruebas pasaron. La prueba remota quedó excluida por defecto y se ejecutó una vez por separado. |
| Fallos de confirmación | Ocho interrupciones forzadas en cuatro puntos. Antes de confirmar se conservaron tres revisiones y cero recibos de esa escritura. Después se recuperaron cuatro y un recibo. |
| Intercambio v1, TypeScript y presentación | 54 operaciones. Tipos generados comprobados. 102 muestras compartidas, 70 válidas y 32 rechazos. Pasaron las cinco suites y la ejecución desglosada de 127 pruebas de Node, que incluyen esas muestras. Formato y compilación correctos. |
| Ventana de escritorio | [Catorce procesos](../implementation/tests/native.py) con reinicios, fallo de escritura, lectura independiente de SQLite, integración selectiva, mapa, asistencia con transporte controlado, edición, historial de aprendizaje, copia y restauración. |
| Libro y PDF | Muestra de tres páginas con índices, pies y figura. Se recompiló el proyecto Typst. La prueba adicional de paginación recorrió 39 páginas y 52 subsecciones. |
| Paquete normal | Instalación y uso en contenedores Ubuntu desechables sin red. Se comprobaron creación, reinicio, edición, exportación Markdown e integridad. Se repitió con dos revisiones de 0.6.0 y una tercera solo en 0.7.0. |

Se observaron avisos de aceleración gráfica ausente en Xvfb y del bus de accesibilidad en el contenedor. La navegación con lector de pantalla y el funcionamiento en otras plataformas quedan por verificar. El resultado mantiene el estado experimental de las decisiones arquitectónicas.

## Identificación del corte

Los siguientes archivos locales se encuentran en `implementation/target/lab12/`. El manifiesto `sources.sha256` identifica 115 entradas de implementación, contratos, migraciones y pruebas. Para comprobarlo, ejecutar `sha256sum --check --quiet target/lab12/sources.sha256` desde `implementation/`. Las tres últimas huellas identifican binarios de prueba temporales que no se distribuyen.

| Archivo o ejecución | SHA-256 |
|---|---|
| `U-MindFlow_0.7.0_amd64.deb` | `995a3a7de99e6267a87bdc37f6fdaccbc0f57c38035631b9ee730376a4a1ff61` |
| `archive.png` | `f4e55a281fc303f1656540aaf27a74f642ebde4e6a7e39be4424d6ebc31c5615` |
| `baseline.json` | `ecc2a96726856013129f469c86d2f4713e5eb71d398564c0b0bb4be3986889e1` |
| `diagnosis.png` | `85f23784f844f7cddbbf5cf40cb922cef45865f15f4d90a846548ca455de027a` |
| `electromagnetism.pdf` | `434c5043d9090f60f356edc5b9e0c8a6d9ba49dcbe9d556813b98cb6110a962b` |
| `scale.json` | `35dacfc76a3ce7cefeb3907a738132bd612df6078d4f2e19e679ed81ab10f798` |
| `sources.sha256` | `ef73bdceadc86b72393a3d06f2e6d4c9b64ba82c5157f493e75b9e28f36c8fe2` |
| `umf-desktop` | `51e25e27aa4c846f576631b8b07686a0fcae10c65d582215e0967aa8f8053f0e` |
| `Tauri de depuración · interfaz` | `b92dacd4945107871c9f107fe1d57d2027f898f3894f3a49c32c05e40583c805` |
| `Tauri optimizado · medición final` | `fd7f4f87496056dc876d921fa90c8d2c0811e088e97aee911358aed4d5d3d1b3` |
| `Tauri optimizado · medición inicial` | `8dc2e61ddfdecf0e8d750d7668310ff13c3411d259d3479dd3071701e7d9da07` |
