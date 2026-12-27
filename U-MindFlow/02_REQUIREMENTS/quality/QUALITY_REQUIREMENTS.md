<!-- INICIO DE ARCHIVO 02_REQUIREMENTS/quality/QUALITY_REQUIREMENTS.md -->

# Requisitos de calidad

## 1. Propósito

Una plataforma destinada a conservar años de formación intelectual deberá proporcionar propiedades que permitan confiar en su utilización prolongada.

La existencia de capacidades funcionales no garantiza que puedan utilizarse de manera satisfactoria.

Un editor puede permitir escribir ecuaciones y resultar demasiado lento.

Un sistema de versiones puede conservar documentos y producir referencias imposibles de recuperar.

Un grafo puede representar miles de relaciones y dificultar la identificación de las pertinentes.

Los requisitos de calidad establecen propiedades adicionales necesarias para examinar esas situaciones.

Los objetivos numéricos de esta edición constituyen propuestas de ingeniería pendientes de contraste mediante prototipos.

## 2. Integridad

| ID | Prioridad | Requisito |
|---|---|---|
| NFR-001 | P0 | Una operación de guardado fallida deberá conservar el último estado confirmado recuperable. |
| NFR-002 | P0 | El sistema deberá evitar confirmar una escritura que haya fallado. |
| NFR-003 | P0 | Una integración interrumpida deberá evitar estados documentales parcialmente confirmados. |
| NFR-004 | P0 | Las revisiones confirmadas deberán conservar referencias identificables. |
| NFR-005 | P0 | Las operaciones de lectura y comparación no deberán modificar los materiales examinados. |
| NFR-006 | P0 | Las operaciones de recuperación deberán conservar los antecedentes necesarios dentro del alcance definido. |
| NFR-007 | P1 | El sistema deberá identificar inconsistencias relevantes entre referencias y elementos existentes. |
| NFR-008 | P2 | Las migraciones deberán disponer de mecanismos de comprobación de integridad y recuperación. |

## 3. Disponibilidad local

| ID | Prioridad | Requisito |
|---|---|---|
| NFR-009 | P0 | La apertura del espacio local deberá permanecer disponible sin conexión a internet. |
| NFR-010 | P0 | La consulta y edición de materiales locales deberán permanecer disponibles ante fallos de IA. |
| NFR-011 | P0 | Las operaciones de guardado y comparación locales no deberán depender de solicitudes remotas. |
| NFR-012 | P0 | La indisponibilidad de una integración deberá comunicarse sin bloquear innecesariamente capacidades independientes. |
| NFR-013 | P1 | Una operación remota prolongada deberá permitir conservar el trabajo local en curso. |

## 4. Rendimiento

### 4.1. Perfil provisional de referencia

Para la primera etapa se propone utilizar un equipo de referencia con características aproximadas de uso universitario.

- Cuatro núcleos de procesamiento disponibles.
- 8 GB de memoria RAM instalada.
- Almacenamiento de estado sólido.
- Sistema operativo de escritorio admitido.
- Ejecución de una versión de distribución cuando esté disponible.

El perfil deberá ajustarse después de identificar los dispositivos reales del equipo y de los participantes.

### 4.2. Conjunto provisional de datos

- 20 cursos.
- 10 proyectos.
- 500 secciones.
- 5 000 bloques.
- 1 000 relaciones.
- 2 000 revisiones.
- Un documento de trabajo de 100 KB.
- Dos revisiones comparables de hasta 100 KB cada una.

Estos valores constituyen cargas sintéticas iniciales.

No representan límites definitivos del producto.

### 4.3. Objetivos iniciales

| ID | Prioridad | Operación | Objetivo propuesto |
|---|---|---|---|
| NFR-014 | P1 | Inicio hasta interacción local | Hasta 4 s en p95. |
| NFR-015 | P1 | Apertura de un documento local de referencia | Hasta 750 ms en p95. |
| NFR-016 | P1 | Respuesta visual a escritura ordinaria | Hasta 100 ms en p95. |
| NFR-017 | P1 | Búsqueda local sobre el conjunto de referencia | Hasta 1 s en p95. |
| NFR-018 | P1 | Comparación textual de revisiones de referencia | Hasta 2 s en p95. |
| NFR-019 | P1 | Cambio de perspectiva con representación acotada | Hasta 1 s en p95. |
| NFR-020 | P1 | Confirmación de una operación local de guardado ordinario | Hasta 1 s en p95. |

El percentil 95 representa un valor por debajo o igual al cual se encuentran aproximadamente el 95 % de las observaciones del conjunto medido, según el procedimiento de cálculo seleccionado.

La evaluación deberá registrar tamaño de muestra, condiciones, versión y procedimiento.

Las operaciones remotas deberán medirse independientemente de la respuesta local de la interfaz.

## 5. Capacidad de respuesta

| ID | Prioridad | Requisito |
|---|---|---|
| NFR-021 | P0 | Las operaciones remotas prolongadas no deberán impedir la utilización ordinaria de capacidades locales independientes. |
| NFR-022 | P0 | El sistema deberá indicar el estado de una operación perceptiblemente prolongada. |
| NFR-023 | P1 | Las operaciones cancelables deberán comunicar la solicitud y resultado de cancelación. |
| NFR-024 | P1 | El sistema deberá evitar representar simultáneamente una cantidad de elementos que comprometa innecesariamente la navegación. |

## 6. Usabilidad

| ID | Prioridad | Requisito |
|---|---|---|
| NFR-025 | P0 | El estudiante deberá poder comenzar sin comprender conceptos internos de arquitectura. |
| NFR-026 | P0 | El mecanismo de integración deberá poder utilizarse sin conocimientos previos de Git. |
| NFR-027 | P0 | La interfaz deberá distinguir contenido vigente, contenido anterior y modificaciones propuestas. |
| NFR-028 | P0 | Las operaciones con consecuencias relevantes deberán comunicar su efecto antes de una confirmación irreversible. |
| NFR-029 | P0 | El estado del guardado deberá resultar identificable. |
| NFR-030 | P1 | La creación del primer curso y de su primera sección deberá poder realizarse sin consultar documentación especializada. |
| NFR-031 | P1 | Los mensajes de error deberán indicar el problema y una acción posible cuando exista. |
| NFR-032 | P1 | La navegación deberá permitir recuperar la ubicación anterior después de consultar un elemento relacionado. |

## 7. Accesibilidad

| ID | Prioridad | Requisito |
|---|---|---|
| NFR-033 | P0 | Las diferencias entre revisiones deberán disponer de señales adicionales al color. |
| NFR-034 | P0 | Las operaciones fundamentales de creación, edición y revisión deberán disponer de acceso mediante teclado dentro de la plataforma objetivo. |
| NFR-035 | P1 | La interfaz deberá admitir ampliación de contenido sin impedir las operaciones principales. |
| NFR-036 | P1 | Los elementos interactivos deberán proporcionar identificación comprensible. |
| NFR-037 | P2 | Las evaluaciones deberán considerar alternativas de expresión cuando la modalidad introduzca dificultades ajenas al objetivo. |
| NFR-038 | P2 | Los materiales audiovisuales deberán contemplar transcripciones o alternativas cuando estén disponibles. |

El cumplimiento de estándares específicos de accesibilidad deberá examinarse posteriormente mediante criterios y verificaciones especializadas.

## 8. Privacidad y seguridad

| ID | Prioridad | Requisito |
|---|---|---|
| NFR-039 | P0 | Los materiales personales deberán conservar una condición privada predeterminada. |
| NFR-040 | P0 | Las credenciales de proveedores no deberán incorporarse de manera fija al código distribuido. |
| NFR-041 | P0 | Los registros técnicos deberán evitar incluir innecesariamente contenido privado y credenciales. |
| NFR-042 | P0 | La transmisión externa de materiales deberá limitarse al alcance permitido. |
| NFR-043 | P0 | Los materiales importados no deberán adquirir autoridad para modificar permisos o ejecutar acciones externas. |
| NFR-044 | P0 | La aplicación deberá distinguir las solicitudes del estudiante de las instrucciones presentes dentro de una fuente. |
| NFR-045 | P1 | La configuración de proveedores deberá poder retirarse sin eliminar los cuadernos asociados. |
| NFR-046 | P2 | La compartición deberá verificar permisos sobre los elementos y sus referencias. |
| NFR-047 | P2 | Los mecanismos de eliminación deberán considerar copias y antecedentes dentro del alcance de conservación definido. |
| NFR-048 | P2 | Las operaciones sensibles deberán disponer de mecanismos de recuperación o confirmación proporcionales al riesgo. |

La arquitectura de seguridad deberá desarrollar posteriormente el modelo de amenazas y las medidas correspondientes.

## 9. Interoperabilidad

| ID | Prioridad | Requisito |
|---|---|---|
| NFR-049 | P0 | Los materiales fundamentales deberán poder exportarse mediante formatos interpretables fuera de la aplicación. |
| NFR-050 | P0 | Las expresiones matemáticas admitidas deberán conservar una representación fuente recuperable. |
| NFR-051 | P1 | Los formatos de intercambio deberán poder identificar su versión cuando exista riesgo de incompatibilidad. |
| NFR-052 | P2 | La exportación integral deberá distinguir referencias incluidas y recursos externos ausentes. |
| NFR-053 | P2 | Una exportación de continuidad deberá poder someterse a una prueba de restauración. |

## 10. Mantenibilidad

| ID | Prioridad | Requisito |
|---|---|---|
| NFR-054 | P0 | Las responsabilidades de edición, persistencia, versionado, IA y evaluación deberán disponer de límites identificables. |
| NFR-055 | P0 | Las reglas fundamentales de identidad y revisión deberán evitar duplicaciones incompatibles entre componentes. |
| NFR-056 | P0 | La integración con un proveedor deberá poder probarse mediante mecanismos controlados. |
| NFR-057 | P1 | Los contratos compartidos deberán conservar una definición identificable. |
| NFR-058 | P1 | Las operaciones fundamentales deberán poder verificarse independientemente de la interfaz gráfica cuando resulte aplicable. |
| NFR-059 | P1 | La modificación de una rúbrica no deberá exigir modificar el contenido original de las actuaciones. |
| NFR-060 | P2 | El sistema deberá permitir introducir nuevas perspectivas sin reconstruir las identidades de todos los elementos. |

## 11. Recuperación

| ID | Prioridad | Requisito |
|---|---|---|
| NFR-061 | P0 | El sistema deberá recuperar el último estado confirmado después de un cierre ordinario. |
| NFR-062 | P0 | El sistema deberá tratar un cierre inesperado sin destruir las revisiones previamente confirmadas dentro de las garantías de almacenamiento disponibles. |
| NFR-063 | P1 | La aplicación deberá contemplar recuperación de trabajo no confirmado cuando exista información suficiente. |
| NFR-064 | P1 | El estudiante deberá poder producir una copia de respaldo de sus materiales dentro del alcance admitido. |
| NFR-065 | P2 | Los respaldos deberán poder verificarse antes de considerarse recuperables. |
| NFR-066 | P2 | Una restauración fallida deberá evitar destruir la última copia íntegra disponible. |

## 12. Observabilidad

| ID | Prioridad | Requisito |
|---|---|---|
| NFR-067 | P0 | Los errores de operaciones fundamentales deberán permitir identificar la etapa en que ocurrió el fallo. |
| NFR-068 | P1 | Las operaciones remotas deberán permitir identificar tiempos de ejecución y categorías de fallo sin exigir registrar materiales completos. |
| NFR-069 | P1 | Los responsables de desarrollo deberán poder distinguir errores de proveedor, procesamiento, representación y persistencia. |
| NFR-070 | P2 | Las mediciones voluntarias de producto deberán distinguirse de los registros educativos personales. |

## 13. Calidad de las interpretaciones educativas

| ID | Prioridad | Requisito |
|---|---|---|
| NFR-071 | P0 | Las valoraciones deberán indicar su objeto de evaluación. |
| NFR-072 | P0 | Las conclusiones deberán permitir identificar limitaciones relevantes de información. |
| NFR-073 | P0 | Las evaluaciones automatizadas deberán identificarse como tales. |
| NFR-074 | P1 | Una actividad deberá poder examinarse bajo criterios explícitos. |
| NFR-075 | P2 | Los cambios de instrumentos deberán permitir identificar posibles discontinuidades históricas. |
| NFR-076 | P2 | Las políticas de recomendación deberán poder explicar los antecedentes principales utilizados. |

## 14. Evaluación posterior

Los objetivos de rendimiento y calidad deberán trasladarse a escenarios verificables en `07_VERIFICATION/`.

Una medición deberá identificar el entorno, la versión del sistema, los datos utilizados y los resultados observados.

El cumplimiento de los objetivos técnicos no establecerá por sí solo la efectividad educativa del producto.

<!-- FIN DE ARCHIVO 02_REQUIREMENTS/quality/QUALITY_REQUIREMENTS.md -->