# Auditoría de la rama gteran de U-MindFlow

**29 de diciembre de 2026 · Informe interno para decidir la integración**

Comparación de [jasnai10/UMindFlow](https://github.com/jasnai10/UMindFlow), su [cambio V5](https://github.com/jasnai10/UMindFlow/commit/6ec542423a85cac43eba980b0d7648ca7f10d194) y los dos árboles locales de trabajo. El [inventario de 260 rutas](inventory.csv) conserva las huellas SHA-256 y el estado de Git previo al informe. Este análisis no cambia el estado de ninguna decisión. La copia de lectura en PDF está disponible localmente en `target/GTERAN_BRIEF.pdf` y se excluye de Git.

## Dictamen

**Conservaría V5 como referencia de interacción y tomaría el producto local 0.12.0 como base de desarrollo.** La rama más reciente por fecha contiene una idea pedagógica valiosa sobre una copia documental anterior. Su único cambio incorpora un recorrido y dos imágenes. No aporta un cliente alternativo, un motor Python ni modificaciones a la arquitectura. Tampoco demuestra la ejecución de la maqueta. No hay motivo para sustituir la biblioteca, los formatos de escritura ni la persistencia.

El mayor acierto del aporte consiste en que el estudiante puede **ver por qué falla una afirmación antes de autorizar su corrección**. El punto más débil es que la interfaz ilustra bien el camino de aceptar una sugerencia acertada y apenas muestra qué hacer cuando la IA se equivoca, la evidencia es ambigua o se interrumpe la revisión. Esos caminos distinguen a UMF de un corrector de texto.

| Prioridad de esta auditoría | Hallazgo y origen | Decisión recomendada |
|---|---|---|
| Inmediata | El repositorio público contiene un trabajo académico con nombres y códigos de integrantes y material interno. Procede de la importación inicial. | Restringir acceso mientras se revisan los permisos y el historial. |
| Inmediata | La versión de producto más completa depende de 127 archivos sin seguimiento y 25 modificados. El riesgo pertenece a la copia local. | Preservar ambas raíces y verificar una recuperación antes de migrar. |
| Alta | Una propuesta puntual descarta estilos del bloque al integrarse. Reproducido en 0.12.0, independiente de V5. | Corregir la pérdida y añadir la prueba del anexo antes de habilitar el nuevo flujo de revisión. |
| Alta | La base pública describe 0.7.0 y omite quince requisitos experimentales posteriores. | Acordar la base documental y conservar V5 como propuesta identificada. |
| Alta | Faltan el código fuente de la maqueta, los estados de error y las pruebas del recorrido. | Pedir un demostrador reproducible o evaluar solo el diseño presentado. |
| Media | La vista del mapa y los controles de escritura dejan cuestiones de alcance, accesibilidad e identidad abiertas. | Resolverlas con ensayos dirigidos antes de un rediseño general. |

## 1. Qué se comparó y a quién es atribuible

Se clonó el repositorio público en un directorio temporal, sin modificar las ramas, remotos o índices locales. Se inspeccionaron las cuatro ramas publicadas, tres commits alcanzables y sus árboles. No se encontraron etiquetas en el clon. Se compararon los archivos actuales de las dos raíces locales, incluidos los nuevos permitidos por Git. Comparar solo sus commits habría ocultado la mayor parte de la implementación.

| Referencia | Fecha y contenido comprobado |
|---|---|
| [f371d44](https://github.com/jasnai10/UMindFlow/commit/f371d44a408b8a9f35c6236406295fb7ddbe3450) | 27 dic. Importación de 92 archivos bajo `U-MindFlow/`. Ya contiene el PDF y las exclusiones. |
| [aeb9cd5](https://github.com/jasnai10/UMindFlow/commit/aeb9cd534713c3c00a68ce63c20a2674556f611e) | 27 dic. `main`, `dev` y `jleon` coinciden. Se trasladaron los 92 archivos a la raíz sin cambiar su contenido. El árbol raíz coincide con el subárbol anterior, `681a6da6232cfd1c7f6b2ec54eb3a6d3c5988e6d`. |
| [6ec5424](https://github.com/jasnai10/UMindFlow/tree/6ec542423a85cac43eba980b0d7648ca7f10d194) | 27 dic. `gteran` está un commit por delante de `main`, sin commits exclusivos de main. Añade tres archivos en `04_DESIGN/v5_visual_proposal/`. Cero modificaciones o bajas sobre las 92 rutas de la base. |
| Documentación local, `master` | `9b14e671098ed15d6f44002e0d228b28446ff859` del 22 dic. 80 archivos en HEAD, 29 modificados y 19 adicionales sin seguimiento. Total de trabajo anterior al informe, 99. |
| Producto local, `implementation/main` | `41e337442713077ebc15c3e8994964677ad3d9dd` del 22 dic. 31 archivos en HEAD, 25 modificados y 127 sin seguimiento. Total de trabajo, 158. |

Ambas raíces locales carecían de remoto configurado. Sus commits iniciales y el historial importado son independientes. La comparación con GitHub fue por ruta y contenido. El [estado publicado, líneas 11 y 38–46](https://github.com/jasnai10/UMindFlow/blob/6ec542423a85cac43eba980b0d7648ca7f10d194/00_GOVERNANCE/PROJECT_STATE.md#L38-L46) menciona expresamente los dos commits locales y el trabajo sin confirmar. Una copia de documentación no reconstruye ese estado. El nombre **V5** identifica un diseño, **0.4** la memoria, **0.7.0** y **0.12.0** cortes del prototipo, **R3 y R4** revisiones del ejemplo.

### Por qué GitHub muestra 100 % Python

La [API de lenguajes](https://api.github.com/repos/jasnai10/UMindFlow/languages) devolvió únicamente `Python` con **2.078 bytes**. El [generador de compilaciones](https://github.com/jasnai10/UMindFlow/blob/6ec542423a85cac43eba980b0d7648ca7f10d194/10_WORKSPACE/compile_docs.py#L7-L48) mide exactamente 2.078 bytes. El [indicador de GitHub](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-repository-languages) se actualiza sobre la rama predeterminada. [Linguist](https://github.com/github-linguist/linguist/blob/main/docs/how-linguist-works.md) excluye, entre otros, la prosa Markdown y los binarios.

En `gteran` hay 89 Markdown, dos JPEG, un PDF, un TXT vacío, `.gitignore` y un Python. En las dos raíces documentales, [`.gitignore`, línea 2](https://github.com/jasnai10/UMindFlow/blob/6ec542423a85cac43eba980b0d7648ca7f10d194/.gitignore#L2) excluye `/implementation/`. No hay submódulo, enlace Git al producto, archivo de Cargo ni fuentes de escritorio en las revisiones públicas examinadas. Esto es coherente con **DEC-0014**, que separa ambos repositorios. El plan para compartir documentación interna merece una revisión aparte.

El [espacio de Cargo](../../../implementation/Cargo.toml) local incluye cinco crates bajo `crates/` y la aplicación Tauri. Hay **43 archivos Rust, 18 TS, 29 TSX, 9 migraciones SQL y 8 Python**, estos últimos bajo `tests/`. El [cliente](../../../implementation/apps/desktop/package.json) usa React, TypeScript, Vite, ProseMirror y CodeMirror. El [escritorio](../../../implementation/apps/desktop/src-tauri/Cargo.toml) enlaza `umf-application` y [almacenamiento](../../../implementation/crates/umf-storage/Cargo.toml) usa rusqlite. El cómputo de archivos incluye pruebas y tipos generados. La responsabilidad del núcleo se comprueba por sus llamadas y dependencias.

### Reconciliación completa

| Grupo | Cantidad | Qué significa |
|---|---:|---|
| Rutas idénticas byte por byte | 73 | Incluye la memoria, los 14 documentos de fundamentos, 20 de los 21 de arquitectura, las instrucciones de agentes y la política de exclusión. |
| Rutas comunes con contenido distinto | 19 | Dieciséis originales y tres compilaciones auxiliares. Todas estas diferencias existen también frente a main. |
| Solo en la raíz documental local | 7 | `04_DESIGN/WRITING_PROFILES.md` y seis informes de verificación posteriores a LAB-12. |
| Solo en gteran | 3 | [Recorrido](https://github.com/jasnai10/UMindFlow/blob/6ec542423a85cac43eba980b0d7648ca7f10d194/04_DESIGN/v5_visual_proposal/README.md), [cuaderno](https://github.com/jasnai10/UMindFlow/blob/6ec542423a85cac43eba980b0d7648ca7f10d194/04_DESIGN/v5_visual_proposal/notebook.jpg) y [mapa](https://github.com/jasnai10/UMindFlow/blob/6ec542423a85cac43eba980b0d7648ca7f10d194/04_DESIGN/v5_visual_proposal/knowledge_map.jpg). |
| Producto independiente | 158 | Se cuentan por separado. No son 158 bajas realizadas por el autor de V5. |

La memoria `000_UMindFlow_v0.4.md` coincide en las dos copias y su SHA-256 es `3cd5047f7d556122a59c4c76dfb2c7b1b35a7fc06580da2d5d4103260272c7ee`. El resultado permite descartar una reescritura silenciosa de los fundamentos en este aporte.

## 2. El desfase anterior a V5

| Indicador | Base pública y gteran | Copia local |
|---|---|---|
| Estado documental | Edición 0.10, 22 dic. | Edición 0.14, 23 dic. |
| Último prototipo descrito | 0.7.0 | 0.12.0 |
| Requisitos funcionales enumerados | 313 | 328 |
| Casos del editor científico | AC-SW-01 a 09 | AC-SW-01 a 20 |
| Contrato IPC v1 | 54 operaciones y 102 ejemplos documentados | 56 operaciones y 138 ejemplos comprobados |
| Instantáneas y SQLite | Documentos hasta v3, SQL v6, `lab12` | Documentos hasta v6, SQL v9, `shelves-v2` |
| Decisiones de gobierno | Hasta DEC-0017 | Añade DEC-0018 en estado de propuesta |
| Aceptación integrada y educativa | Pendiente | Pendiente |

Fuentes de contraste en [estado local](../../../00_GOVERNANCE/PROJECT_STATE.md#L32-L48), [sistemas](../../../06_SYSTEMS/README.md#L19-L31), [perfil público](https://github.com/jasnai10/UMindFlow/blob/6ec542423a85cac43eba980b0d7648ca7f10d194/06_SYSTEMS/README.md#L19) y [contratos locales](../../../implementation/contracts/README.md). El código de 0.7.0 no viene en la rama. Los manifiestos locales de `lab12` y `shelves-v2` relacionan 115 y 158 fuentes respectivamente. Entre ambos hay 69 huellas iguales, 46 cambiadas y 43 archivos nuevos. Es una comparación de manifiestos locales, independiente del historial público.

Revisé las 313 filas funcionales de la base contra sus homólogas locales. Se conservan los identificadores y cambian **dos textos**. [REQ-0290 público](https://github.com/jasnai10/UMindFlow/blob/6ec542423a85cac43eba980b0d7648ca7f10d194/02_REQUIREMENTS/functional/SCIENTIFIC_WORKSPACE.md#L13) pide elegir ubicación al crear. [REQ-0290 local](../../../02_REQUIREMENTS/functional/SCIENTIFIC_WORKSPACE.md#L13) permite empezar con un nombre y clasificar después. [REQ-0309 local](../../../02_REQUIREMENTS/functional/SCIENTIFIC_WORKSPACE.md#L65) hace elegibles portada, título impreso y otros elementos editoriales. Se agregan REQ-0314 a 0328. La base de V5 explica parte de las diferencias con la interfaz reciente.

| Avance ausente de la base remota | Qué resguardar en una interfaz nueva |
|---|---|
| [0.8.0](../../WRITER_RESULTS.md) | Elección de modo y perfil, composición de fuentes y recursos. |
| [0.9.0](../../LIBRARY_RESULTS.md) | Página en blanco, estilo por línea, archivos y carpetas de proyecto independientes del índice. |
| [0.10.0](../../FOLIO_RESULTS.md) | Divisiones, plantillas, columnas locales y regreso a Visual. |
| [0.10.1](../../TREE_RESULTS.md) | Despliegue de divisiones bajo el cuaderno, con un historial común. |
| [0.11.0](../../FOLDERS_RESULTS.md) | Carpeta opcional en la biblioteca y clasificación académica múltiple. |
| [0.12.0](../../TRASH_RESULTS.md) | Arrastre, cambio de nombre, eliminación reversible, restauración y filtrado del mapa. |

Entre los 21 archivos de arquitectura, el único distinto es [Documentos y medios, líneas 75–114](../../../03_ARCHITECTURE/subsystems/DOCUMENT_AND_MEDIA_ARCHITECTURE.md#L75-L114). El local explica esos incrementos y revisa la cobertura de formatos. El resto de diferencias afecta a gobierno, requisitos y trazabilidad, diseño, hoja de ruta, sistemas, verificación, investigación, operaciones, portada y derivados. El CSV identifica cada una. **Ninguno de esos cambios se atribuye al commit de V5.**

## 3. Evaluación de V5 frente a la memoria

El [README de V5](https://github.com/jasnai10/UMindFlow/blob/6ec542423a85cac43eba980b0d7648ca7f10d194/04_DESIGN/v5_visual_proposal/README.md#L1-L51) tiene 51 líneas, declara `PROPOSED`, describe el recorrido, plantea tres preguntas de evaluación y enlaza tres referencias del proyecto. Las dos imágenes incluyen descripciones alternativas. El pie del cuaderno identifica la simulación. **Sí hay documentación** y la distinción entre propuesta e integración es honesta. La declaración de que la maqueta calcula la DFT en el navegador queda sin reproducción en este árbol. No hay HTML, motor, repositorio de la maqueta enlazado, entradas de pruebas ni instrucciones para ejecutarla.

No se puede deducir qué modelo, herramientas o instrucciones utilizó el autor para elaborar el cambio, ni cuánto contenido revisó personalmente. La IA simulada describe al agente que ve el estudiante en la captura. Es una cuestión distinta de la autoría del aporte. Conservaría esta transparencia y pediría información verificable sobre la preparación y comprobación del ejemplo.

### Los dieciséis principios de la memoria

El criterio de contraste es el [capítulo 76, líneas 4416–4433](../../../000_UMindFlow_v0.4.md#L4416-L4433) junto con [PRINCIPLES](../../../01_FOUNDATIONS/PRINCIPLES.md). La valoración se refiere a lo que el diseño permite entender. Una captura no certifica comportamiento.

| Principio | Lectura de V5 | Qué exigir para preservar la intención |
|---|---|---|
| P-01 · Aprendizaje | Fuerte. El contraejemplo da sentido a la corrección. | Permitir experimentar y explicar antes de revelar el resultado. |
| P-02 · Autoridad | Favorable. Hay revisión y descarte. | Mantener entrada libre sin curso y permitir corregir al agente. |
| P-03 · Estructuración | Favorable en el texto. Las modalidades tratan la construcción del índice. | Mostrar dos organizaciones viables y dejar que el estudiante justifique la elección. |
| P-04 · Esfuerzo productivo | Mixta. La condición y su explicación ya aparecen. | Ofrecer primero una pregunta o una pista graduada cuando el objetivo sea razonar. |
| P-05 · Documento y comprensión | Muy fuerte. La línea 37 distingue la edición de la evidencia. | Aceptar R4 sin crear un logro. Admitir un buen razonamiento que deje R3 intacta. |
| P-06 · Trazabilidad | Parcial. Aparecen historial, fuentes y actividad. | Identificar respuesta, criterio, revisión, condiciones y límites de cada valoración. |
| P-07 · Asistencia | Favorable. Se mencionan pistas. | Registrar cuándo se vieron el gráfico, la explicación o la solución respecto del primer intento. |
| P-08 · Errores y revisión | Favorable. Se puede volver a R3. | Conservar el razonamiento descartado y el motivo de la discrepancia. |
| P-09 · Propuestas revisables | Fuerte visualmente. Hay diferencia localizada. | Distinguir cada cambio, su fuente, dependencias y conflictos. |
| P-10 · Pluralidad | Compatible. Hay categorías y grafo. | Navegar al mismo elemento desde varias clasificaciones sin duplicarlo. |
| P-11 · Dominio y estudiante | Favorable. El grafo expresa relaciones entre ideas. | Evitar interpretar conectividad, ausencia de enlaces o número de notas como dominio personal. |
| P-12 · Incentivos | Fuera del alcance vigente. | Aplicar DEC-0017. |
| P-13 · Control y portabilidad | Parcial. Guardado local y exportación visibles. | Distinguir PDF compartible, fuentes, copia privada y recuperación sin conexión. |
| P-14 · Autonomía | Muy favorable. Cuatro formas de ayuda. | Variar el apoyo por tarea sin etiquetar permanentemente a la persona. |
| P-15 · Incertidumbre | El texto se puede objetar. El conocimiento del autor sigue abierto. | Admitir hipótesis alternativas e información insuficiente. |
| P-16 · Cuatro historias | Parcial. Se distinguen revisión y prueba. | Separar también interpretaciones y cambios de relaciones del historial de documentos. |

**La prueba filosófica más reveladora.** En el [capítulo 21](../../../000_UMindFlow_v0.4.md#L2146-L2174) la IA propone algo equivocado y el estudiante lo rechaza con un contraejemplo. El documento puede quedarse en R3 mientras se obtiene evidencia relevante. V5 permite descartar, pero no muestra cómo conservar ese razonamiento. En el cliente actual [ReviewProposal.tsx, líneas 180–185](../../../implementation/apps/desktop/src/ReviewProposal.tsx#L180-L185) envía identificadores y el núcleo [resuelve el rechazo](../../../implementation/crates/umf-application/src/proposals.rs#L163-L176). Esa acción por sí sola no vincula una justificación con un intento. Añadiría la opción voluntaria de registrar y contrastar el contraejemplo, sin puntuar el mero rechazo. Es el caso T19 de la memoria y [REQ-0155](../../../02_REQUIREMENTS/functional/LEARNING_AND_ASSESSMENT.md#L43).

### Experimento de Fourier verificado de forma independiente

El [capítulo 25.3](../../../000_UMindFlow_v0.4.md#L2435-L2470) propone explícitamente distinguir la señal ideal, una ventana finita y el desplazamiento circular. Esta elección enlaza con un problema central del proyecto. Recalculé los cuatro coeficientes por suma directa de la DFT sin normalizar, con exponente negativo, longitud cuatro y retardo de una posición a la derecha. Se contrastaron los resultados con [la captura](https://github.com/jasnai10/UMindFlow/blob/6ec542423a85cac43eba980b0d7648ca7f10d194/04_DESIGN/v5_visual_proposal/notebook.jpg) y el [recorrido de revisión](https://github.com/jasnai10/UMindFlow/blob/6ec542423a85cac43eba980b0d7648ca7f10d194/04_DESIGN/v5_visual_proposal/README.md#L19-L23).

| Caso | Muestras | Magnitudes en k = 0, 1, 2, 3 |
|---|---|---|
| Original | [1, 0, 0, 1] | 2, √2, 0, √2 |
| Giro circular | [1, 1, 0, 0] | 2, √2, 0, √2 |
| Ventana fija con relleno de ceros | [0, 1, 0, 0] | 1, 1, 1, 1 |
| Variante con último valor cero | [1, 0, 0, 0] → [0, 1, 0, 0] | 1, 1, 1, 1 en ambos casos |

El gráfico de la ventana fija acierta, incluido el redondeo de √2. El valor para k = 0 equivale a la suma de las muestras y basta para refutar «siempre». El [desplazamiento circular](https://ocw.mit.edu/courses/res-6-008-digital-signal-processing-spring-2011/5497001e7093fa4f752c71b3fd4e7932_MITRES_6_008S11_lec09.pdf) garantiza la conservación para cualquier secuencia. Conviene precisar la ficha del mapa para evitar que su frase se interprete como condición necesaria en cada caso. Para un retardo de una posición, perder un cero da la misma secuencia que el giro. En general, para conservar el módulo al recortar hay que considerar qué sale de la ventana.

El [instrumento local](../../../implementation/crates/umf-domain/src/learning.rs#L27-L47) evalúa el signo del retardo continuo en Hz o el coeficiente en frecuencia angular. La DFT finita ofrece una **actividad de transferencia complementaria**. Mantendría el caso original de signo del [alcance experimental](../../../02_REQUIREMENTS/management/INITIAL_RELEASE_SCOPE.md#L37-L63), que prueba además la edición parcial y conservar un ejemplo ante una propuesta de eliminación. Las dos tareas responden a preguntas distintas.

**Secuencia que pondría a prueba con estudiantes**

1. En R3 el estudiante predice qué ocurrirá con el módulo y por qué. Se puede pedir ayuda y el sistema registra en qué momento se consultó.
2. Cambia entre giro y ventana. Ve las muestras que entran y salen y el gráfico. Explica qué refuta el experimento y qué sigue sin demostrar.
3. Examina una propuesta. Decide por separado si acepta la condición, edita la explicación o conserva su ejemplo. También puede discrepar sin cambiar R3.
4. Si confirma R4, ve las dependencias afectadas y elige cuáles revisar. La interpretación de otros textos queda en sus manos.
5. Ante una variante nueva con la última muestra cero, el sistema permite ocultar las pistas y deja constancia del apoyo ya consultado. Distingue cálculo, interpretación y transferencia. Si la evidencia es insuficiente, lo indica.

Una frase ambigua puede reflejar abreviación, una hipótesis tácita o una confusión entre modelos. El agente debería preguntar qué operación quiso representar el autor. Una actividad que permita distinguir las respuestas aporta más información que una etiqueta de error conceptual. Véanse [REQ-0163 y REQ-0170 a 0175](../../../02_REQUIREMENTS/functional/LEARNING_AND_ASSESSMENT.md#L56-L73) y [T29–T32](../../../000_UMindFlow_v0.4.md#L5991-L5994).

## 4. Seis capacidades y cobertura real

Los mínimos proceden de [DEC-0015](../../../00_GOVERNANCE/DECISION_LOG.md#L532-L536) y de la [profundidad comprometida](../../../02_REQUIREMENTS/management/INITIAL_RELEASE_SCOPE.md#L138-L151). Ninguna capacidad queda validada por un JPEG. La columna local distingue componentes reutilizables de la aceptación integral, que sigue pendiente.

| Capacidad | Qué aporta V5 | Soporte local y diferencia pendiente |
|---|---|---|
| Cuaderno | Texto, ecuación y experimento juntos. La navegación mantiene visible la tarea. | [Editor y perfiles](../../../04_DESIGN/WRITING_PROFILES.md) y tipos de [bloque](../../../implementation/apps/desktop/src/contracts.generated.ts#L63-L167). Un laboratorio DFT persistente requeriría representación propia o una actividad enlazada. |
| Versionado e integración | R3, diferencia localizada, decisión y recuperación como nueva revisión. | [Revisión](../../../implementation/apps/desktop/src/ReviewProposal.tsx#L109-L185) y [dominio](../../../implementation/crates/umf-domain/src/proposals.rs#L67-L151) ya validan selección y conflictos. Falta cubrir dos elecciones dentro del mismo bloque y evitar pérdidas de formato. |
| Diagnóstico | Detecta una condición omitida en un texto. | [Contrastes locales](../../../implementation/crates/umf-domain/src/diagnosis.rs#L8-L44) parten de una valoración y exploran alternativas acotadas. Faltan hipótesis, contraste, fundamento y retorno al intento para DFT. |
| Validación | Nueva tarea y separación entre respuesta, ayuda y documento. | [Valorador](../../../implementation/crates/umf-domain/src/learning.rs#L117-L214) y [ensayo de ayuda e integración](../../../implementation/crates/umf-application/src/learning_tests.rs#L32-L106). El valor numérico correcto no certifica explicación ni desempeño autónomo. |
| Consecuencias | Dependencias directas e indirectas y decisión sin reescribir otros materiales. | [Núcleo de impacto](../../../implementation/crates/umf-application/src/impact.rs#L8-L78) comprueba base, revisión, camino y decisión. Falta ver truncamiento, ciclos, exclusiones y cierre en V5. |
| Mapa | El dibujo de relaciones semánticas con ficha contextual es más explicativo que una lista sola. | [Mapa actual](../../../implementation/apps/desktop/src/KnowledgeMap.tsx#L392-L440) representa ubicaciones y [enumera relaciones](../../../implementation/apps/desktop/src/KnowledgeMap.tsx#L828-L845). V5 necesita mantener los elementos compartidos, los aislados y la navegación por identidad. |

## 5. Arquitectura y límites de integración

[DEC-0014 a 0017](../../../00_GOVERNANCE/DECISION_LOG.md#L526-L550) están aceptadas. DEC-0016 autoriza experimentar con la plataforma técnica. Los [veinte ADR](../../../03_ARCHITECTURE/decisions/ARCHITECTURE_DECISION_RECORDS.md#L5-L38) son propuestas salvo decisiones expresas. La [DEC-0018 local](../../../00_GOVERNANCE/DECISION_LOG.md#L552-L568) se ha ensayado y sigue propuesta. El [índice de arquitectura](../../../03_ARCHITECTURE/README.md) distingue los horizontes de producto. Por tanto, una idea de interfaz puede ser compatible con la arquitectura y requerir cambios para encajar con el prototipo reciente.

| ADR | Contraste | Consecuencia técnica |
|---|---|---|
| 0001 y 0005 · Prioridad local y SQLite | «Guardado local» es compatible. El medio de almacenamiento queda sin verificar. | Mantener una autoridad persistente local para borrador, revisión, intervención e intento. Probar cierre y recuperación por separado. |
| 0002 y 0003 · Tauri y Rust modular | El README declara una interfaz de escritorio y describe cálculo en navegador. Esta combinación encaja con una vista web dentro de Tauri. | La maqueta no obliga a adoptar un servidor, Python, otra base de datos ni otro lenguaje para el núcleo. |
| 0004 · Puertos y adaptadores | El aporte no contiene dependencias. En local hay separación modular con límites parciales. | El [dominio](../../../implementation/crates/umf-domain/Cargo.toml) evita React y SQLite. [Aplicación](../../../implementation/crates/umf-application/src/lib.rs#L9-L13) usa tipos concretos de almacenamiento y hay un [puerto Provider](../../../implementation/crates/umf-providers/src/lib.rs#L54-L75). Mantener las reglas en el núcleo y evitar nuevos accesos directos desde React. |
| 0006 y 0007 · Identidad y bloques | Las pantallas usan rótulos, sin mostrar la clave que los vincula. | Abrir por identidad de cuaderno, sección, bloque y revisión. Distinguir ubicación, etiqueta, vista y objeto persistente. |
| 0008 y 0009 · Versionado e integración | R3 → R4, descarte y restaurar como nueva revisión se ajustan al diseño. | Reutilizar validación de cabecera, comparación, recibos y conciliación. El estilo perdido descrito en el apartado 6 impide prometer fidelidad en correcciones puntuales. |
| 0010 y 0011 · Mapa y propagación | La ficha distingue el fundamento y los usos. El recorrido de uno y dos saltos está bien planteado. | Usar el grafo vigente y la consulta de impacto. Registrar solo decisiones explícitas. |
| 0012 · Actuación y valoración | La respuesta queda conceptualmente separada de R4. | Conservar intento original, ayuda, criterio y revisiones de la valoración. Habilitar la impugnación. |
| 0013 y 0014 · Proveedores y credenciales | IA declarada como simulada. No hay evidencia de modelo local, envío remoto o cambio de proveedor. | Conservar proveedor sustituible, alcance autorizado y coste visible. Una credencial compartida no debe viajar en el cliente. |
| 0015 · Asincronía | La captura ilustra una sugerencia ya disponible. | Mostrar espera, cancelación, respuesta tardía, fallo y propuesta obsoleta sin mover el cursor ni confirmar cambios. |
| 0016 y 0017 · Proyecciones y distribución | El minimapa y la vista ampliada pueden compartir la misma proyección. | Evitar una segunda fuente de verdad. Cargar vecindarios acotados y hacer explícitos límites. No hay indicios que justifiquen distribuir servicios. |
| 0018 · Interoperabilidad | Markdown y fórmulas en LaTeX o Typst son compatibles con el primer ensayo. | El producto local distingue perfil completo, notación de una fórmula, edición y salida. Mantener las cuatro decisiones. |
| 0019 y 0020 · Exclusiones | «Colaborativa» describe interacción estudiante–IA en la construcción de una estructura. | No introduce colaboración simultánea entre usuarios. Créditos y colaboración simultánea siguen excluidos por DEC-0017. |

La [arquitectura de aplicación](../../../03_ARCHITECTURE/application/APPLICATION_ARCHITECTURE.md#L5-L41) admite que la vista mantenga estado transitorio. La DFT puede comenzar como cálculo determinista y acotado en el panel. Si el estudiante guarda un experimento, conviene preservar muestras, longitud, convención, operación, desplazamiento, regla de borde y versión del procedimiento. El resultado debería poder reproducirse y exportarse estáticamente con una tabla accesible. Si se utiliza para evaluar, el intento debe referirse al experimento visto en ese momento. El [diseño documental](../../../03_ARCHITECTURE/subsystems/DOCUMENT_AND_MEDIA_ARCHITECTURE.md#L243-L249) limita la ejecución de código arbitrario importado. Para este caso basta una operación predefinida.

### Mapa y consecuencias

La [descripción de V5](https://github.com/jasnai10/UMindFlow/blob/6ec542423a85cac43eba980b0d7648ca7f10d194/04_DESIGN/v5_visual_proposal/README.md#L25-L31) y la ficha permiten reconstruir el ejemplo. La flecha almacenada parte de la idea que usa otra. La consulta de consecuencias viaja por los vínculos entrantes.

```text
Relaciones guardadas
Interpretación ──se deriva de──▶ Ejercicio ──depende de──▶ Desplazamiento y DFT
Desplazamiento y DFT ──depende de──▶ Transformada discreta

Tras cambiar Desplazamiento y DFT en R4
1 paso    Ejercicio
2 pasos   Interpretación
```

- El fundamento «Transformada discreta» no queda automáticamente afectado al cambiar su uso. Una referencia directa vigente merece una lista informativa. Una afinidad o coincidencia de curso no propaga cambios. Así lo especifican [tipos y recorrido](../../../03_ARCHITECTURE/subsystems/KNOWLEDGE_GRAPH_ARCHITECTURE.md#L51-L65) y lo refleja la [consulta Rust](../../../implementation/crates/umf-storage/src/impact.rs#L16-L33).
- En R3 pueden enseñarse relaciones. Solo tras un cambio identificable corresponde atribuirle consecuencias. La ficha del mapa ya formula la condición corregida, mientras el cuaderno muestra R3. Indicar si es texto confirmado, resumen del agente o posible R4. La captura no fija el momento de esa ficha.
- En [el mapa](https://github.com/jasnai10/UMindFlow/blob/6ec542423a85cac43eba980b0d7648ca7f10d194/04_DESIGN/v5_visual_proposal/knowledge_map.jpg) se ven siete nodos y se distingue uno sin aristas, «Divisor de tensión». El pie indica cuatro sin vínculos. Puede haber otros fuera de vista. Conviene que el contador exponga alcance, filtros y una lista navegable. Una ambigüedad de maqueta no demuestra un error de cálculo.
- [KnowledgeMap.tsx, líneas 77–79 y 162–188](../../../implementation/apps/desktop/src/KnowledgeMap.tsx#L162-L188) solicita un resumen sin relaciones y las consulta por páginas. [graph.rs](../../../implementation/crates/umf-storage/src/graph.rs#L15-L66) devuelve hasta 50 y una marca `more`. Un mapa que cuente solo lo recibido en una página inventaría aislados. Probar un nodo cuyo único vínculo esté en la página siguiente. Contar en el núcleo sobre el conjunto autorizado y con los mismos filtros. Conservar la exclusión de la papelera.
- La miniatura permite descubrir el mapa, pero la [memoria, capítulo 80](../../../000_UMindFlow_v0.4.md#L4570-L4586) pide ocultar el grafo global mientras se organiza el índice. Permitir plegarla y conservar una vista de concentración. Mostrar la justificación, procedencia, vigencia y dirección del enlace seleccionado.

### Escritura y biblioteca

**Qué conservaría del diseño.** Las pestañas para alternar contextos, historial junto al identificador de revisión, una sugerencia explicada al lado de la frase y un acceso directo desde la dependencia a la sección. V5 evita abrir varios paneles para entender qué se cuestiona. La ventaja de usabilidad es una hipótesis hasta observar a estudiantes trabajando.

**Qué modificaría.** La [captura del cuaderno](https://github.com/jasnai10/UMindFlow/blob/6ec542423a85cac43eba980b0d7648ca7f10d194/04_DESIGN/v5_visual_proposal/notebook.jpg) muestra «Fourier» en pestaña y ruta, mientras el árbol pasa de «Señales y Sistemas» a «Desplazamiento y DFT». La vista de cursos es útil como filtro académico. Como único árbol haría ambiguo si Fourier es cuaderno, división o sección. No hay evidencia para afirmar que la clasificación se exija. Propongo hacer distinguibles estas vistas, usando el mismo objeto en todas.

| Vista | Ejemplo para el mismo estudiante |
|---|---|
| Biblioteca | Carpeta «Sexto ciclo» → cuaderno «Fourier» → división «Señales discretas». También se puede crear directamente «Fourier». |
| Clasificación del mapa | El mismo cuaderno se vincula al curso «Señales y Sistemas» y a un proyecto. |
| Índice | «Desplazamiento y DFT» y «Ejercicio numérico» abren secciones de la división. |
| Archivos | `main.typ` incluye `sec/retardo.typ` y puede usar `figs/`. Crear un archivo no añade una sección. |
| Historial | La revisión pertenece al cuaderno. La pestaña y la división indican qué parte se está viendo. |

El selector «Visual / Markdown» es coherente con [REQ-0299 de la base](https://github.com/jasnai10/UMindFlow/blob/6ec542423a85cac43eba980b0d7648ca7f10d194/02_REQUIREMENTS/functional/SCIENTIFIC_WORKSPACE.md#L33-L34) para un documento Markdown. Generalizarlo dejaría sin acceso claro a dos perfiles. Conservaría **Visual / Código fuente** y **Formato** con Typst, Markdown y LaTeX. La notación de una ecuación y la exportación son operaciones aparte. Importan el regreso sin pérdida de estilos, la fuente protegida cuando no hay traducción fiel, la vista del PDF real, la elección del título impreso, las columnas de un párrafo y las plantillas voluntarias. Ver [REQ-0314 a 0328](../../../02_REQUIREMENTS/functional/SCIENTIFIC_WORKSPACE.md#L77-L123), [selector actual](../../../implementation/apps/desktop/src/main.tsx#L1565-L1604) y [límites del editor](../../../04_DESIGN/WRITING_PROFILES.md#L71).

**Estados ausentes de las imágenes.** Distinguir borrador protegido, revisión confirmada, revisión histórica y tarea remota. Al exportar, separar PDF, proyecto editable y copia privada. Evitar que el panel compita simultáneamente con revisión, plantillas y páginas. Hay tachado además del color en la eliminación del ejemplo. Falta comprobar inserciones legibles, teclado, ampliación, foco, lectura de diferencias y alternativa al grafo. Aplican [NFR-033 y 034](../../../02_REQUIREMENTS/quality/QUALITY_REQUIREMENTS.md#L117-L118).

### IA y autonomía

Las [cuatro modalidades de V5](https://github.com/jasnai10/UMindFlow/blob/6ec542423a85cac43eba980b0d7648ca7f10d194/04_DESIGN/v5_visual_proposal/README.md#L33-L37) coinciden con el [capítulo 13.3](../../../000_UMindFlow_v0.4.md#L1062-L1077). Su alcance es la construcción de estructuras. El selector «Supervisada» junto a una corrección de contenido deja abierto si también regula revisión, pistas y propuestas de texto. Conviene explicar su alcance y permitir alternarlo por tarea. El modo independiente espera una solicitud explícita. La asistencia anterior debe poder identificarse sin inferir una capacidad permanente.

No equipararía ese selector con permiso de envío. El [adaptador actual](../../../implementation/crates/umf-providers/src/lib.rs#L8-L18) recibe operación, fragmento e instrucción y devuelve texto y motivo. No acredita fuentes verificadas ni construye un índice estructurado directamente. Distinguir referencias del cuaderno, material realmente enviado, respaldo de una afirmación y sugerencias aún sin comprobar. Conservar la [autorización del cliente](../../../implementation/apps/desktop/src/Assistance.tsx#L343-L417), proveedor, riesgo de coste y cancelación. Si se amplía el contexto, renovar el permiso. Ver [REQ-0198 a 0215](../../../02_REQUIREMENTS/functional/ARTIFICIAL_INTELLIGENCE.md#L17-L38) y [REQ-0304 a 0308](../../../02_REQUIREMENTS/functional/SCIENTIFIC_WORKSPACE.md#L51-L55).

## 6. Hallazgos propios del producto local

### Alta · Una corrección de una palabra retira los estilos de tres líneas

**Reproducido en copia aislada de las fuentes 0.12.0.** No procede de `gteran`. El flujo que V5 quiere hacer más accesible amplificaría este defecto.

| Paso | Resultado observado |
|---|---|
| Guardar un bloque con las líneas «Primera», «revisada» y «Última» | Las tres tenían estilo. La primera estaba centrada con sangría. La segunda justificada, a doble espacio y dos columnas. La tercera a la derecha con sangría. |
| Seleccionar únicamente «revisada» y preparar la respuesta controlada «ajustada» | La propuesta conservó el texto circundante. Su `newContent` solo llevaba tipo y texto. |
| Aceptar, cerrar la sesión de prueba y reabrir SQLite | Se obtuvo «Primera», «ajustada» y «Última». El campo `styles` desapareció de todo el bloque en la nueva revisión. |
| Leer la revisión anterior | Los tres estilos y el texto original seguían intactos. El fallo afecta al resultado de la integración y es recuperable desde el historial. |

**Causa.** [assistance.rs, líneas 92–97](../../../implementation/crates/umf-application/src/assistance.rs#L92-L97) reconstruye el párrafo con el fragmento corregido y omite estilos. El dominio [usa por defecto la lista vacía](../../../implementation/crates/umf-domain/src/lib.rs#L61-L65) y [sustituye todo el cuerpo](../../../implementation/crates/umf-domain/src/lib.rs#L453-L459). Es una pérdida de disposición por línea. La prueba no demuestra pérdida general de negritas ni de otros bloques.

**Corrección que exigiría.** Preservar los estilos de las líneas no alteradas. Para sustituciones sin salto, conservar el vector original. Si el cambio introduce o elimina saltos, definir una correspondencia de líneas y exponer cualquier transformación ambigua en la vista previa. Probar aceptación, edición manual, rechazo y conflicto por revisión tardía. El [anexo de reproducción](REPRODUCTION.md) incluye el caso exacto.

### Alta · La granularidad de una sugerencia no coincide con todas las decisiones de V5

[El paso 2 del recorrido](https://github.com/jasnai10/UMindFlow/blob/6ec542423a85cac43eba980b0d7648ca7f10d194/04_DESIGN/v5_visual_proposal/README.md#L21-L23) permite aceptar la condición y decidir aparte sobre la justificación. El flujo de asistencia genera un único `replaceBlock`. El [dominio](../../../implementation/crates/umf-domain/src/proposals.rs#L67-L101) rechaza destinos repetidos dentro de una propuesta. Hoy es posible editar manualmente el texto resultante y decidir por cambios sobre distintos bloques. Dos interruptores independientes sobre un mismo bloque necesitarían una composición explícita y verificable. La limitación de propuestas remotas multibloque ya consta en [cobertura](../../../02_REQUIREMENTS/management/RELEASE_COVERAGE.md#L39).

### Media · Continuar después de una interrupción

En [ReviewProposal.tsx](../../../implementation/apps/desktop/src/ReviewProposal.tsx#L109-L152) las elecciones sin confirmar se guardan en estado React y [ProposalPanel.tsx](../../../implementation/apps/desktop/src/ProposalPanel.tsx#L105-L114) advierte que salir las descarta. Es distinto de la persistencia de la propuesta, la conciliación registrada o el borrador del cuaderno. No encontré una garantía para reanudar todas las elecciones intermedias tras un cierre abrupto. Verificar el caso de [capítulo 80, interrupción](../../../000_UMindFlow_v0.4.md#L4588-L4594) antes de anunciar recuperación completa. Hallazgo de lectura, sin ensayo de interrupción nativa.

### Media · Cobertura desigual de muestras IPC

El [esquema](../../../implementation/contracts/schemas/b00.schema.json) declara 56 operaciones. Las [138 muestras](../../../implementation/contracts/fixtures/b00.json) contienen 95 válidas y 43 inválidas. Cubren 46 operaciones distintas, 39 con alguna petición y 21 con alguna respuesta. Los ejemplos inválidos alcanzan 23 operaciones. La validez de todas las muestras existentes es compatible con que queden huecos.

| Familia | Sin ejemplo compartido de petición ni respuesta |
|---|---|
| Organización y mapa | `update_collection`, `set_collection_retired`, `remove_relation`, `set_impact_visibility` |
| Consecuencias | `cancel_impact_search`, `list_impact_reviews` |
| Aprendizaje | `list_activities`, `get_attempt`, `record_response`, `get_assessment` |

Esto mide únicamente el corpus común que consumen Rust y TypeScript. Existen pruebas específicas del núcleo, por ejemplo [registro de respuesta](../../../implementation/crates/umf-application/src/learning_tests.rs#L65-L87). Para conectar el panel y el mapa, añadir primero muestras válidas y rechazos de las operaciones que usarán ambas vistas.

## 7. Publicación, documentación y migración

### Exposición comprobada en la base pública

La [portada del repositorio](https://github.com/jasnai10/UMindFlow) indica visibilidad pública. El [README de esa revisión](https://github.com/jasnai10/UMindFlow/blob/6ec542423a85cac43eba980b0d7648ca7f10d194/README.md#L17-L21) define el árbol como interno y separa el material académico del producto. La importación inicial incluye `11_ARCHIVE/files/pdf/G1_ReporteFinal.pdf`, cuyo primer folio contiene datos identificativos de integrantes. También incluye `10_WORKSPACE/chats/open_questions.md`, vistas internas compiladas y una ruta personal en el registro operativo. Se omiten los datos de las personas en este informe. La presencia de esos materiales está comprobada. Su autorización para distribución pública es desconocida.

- Restringir temporalmente el acceso mientras el responsable confirma destinatarios, permisos y versión publicable. Revisar copias y referencias si hubo exposición involuntaria. [GitHub explica los efectos de cambiar la visibilidad](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/managing-repository-settings/setting-repository-visibility).
- Preparar una edición compartible por selección explícita. Los patrones de exclusión solo afectan a la incorporación de archivos sin seguimiento. Retirar un archivo de la última revisión deja accesibles las revisiones anteriores. Cualquier intervención sobre el historial requiere coordinación y autorización. Véase la [guía de GitHub sobre datos sensibles](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository).
- En el árbol publicado comprobé nombres y patrones habituales de claves privadas, tokens y claves de API asignadas literalmente, sin coincidencias directas. Es una revisión limitada, sin prueba de credenciales ni garantía de ausencia de secretos. No se inspeccionaron ficheros personales ignorados ni bibliotecas del alumno.

### Trazabilidad

Los tres enlaces de referencia y las dos imágenes de V5 resuelven dentro de la rama. Falta una entrada que dirija al lector desde el índice de diseño a la propuesta, una base de producto explícita y una prueba ejecutable del cálculo. No hay cambios en requisitos ni ADR atribuibles a V5. Al ser una propuesta pendiente, es razonable conservar esas decisiones sin modificar hasta que el equipo resuelva qué adoptar.

El comprobador de destinos relativos simples contó **579 referencias locales** en el árbol `gteran`. **Once** no se resuelven en el clon aislado, todas heredadas hacia `implementation/`. Hay nueve en `07_VERIFICATION/LAB10_12_RESULTS.md`, una en `03_ARCHITECTURE/application/COMMUNICATION_AND_CONTRACTS.md` y una repetición en la compilación. En el espacio local, con ambas raíces contiguas, las 684 referencias documentales y 10 del producto examinadas tenían destino antes de este informe. El análisis comprueba rutas, sin validar anclas, permisos ni URLs externas. Usar enlaces de producto fijados a una revisión accesible o explicar qué copia complementaria necesitan.

El generador documental pasó `--check` para ambos árboles. Esto acredita coherencia con sus respectivos originales. El comando `git diff --check` sobre el aporte señala los dos espacios finales de la línea 3 del README. Son compatibles con un salto explícito de Markdown. No lo considero un defecto funcional.

### Integración recomendada

1. **Proteger la información y poder volver atrás.** Conservar una copia privada de las dos raíces completas, incluidos los archivos nuevos. Revisar los archivos antes de versionarlos. Confirmar el producto en su propia raíz y ensayar una restauración de esa versión en una ubicación independiente. El manifiesto contiene huellas y no sustituye al contenido de los archivos.
2. **Definir la verdad de cada repositorio.** Mientras se usa `jasnai10/UMindFlow` como espacio temporal, declarar qué parte documental se comparte y dónde queda el producto de acceso autorizado. Si se decide unificar publicaciones, resolver expresamente el cambio a DEC-0014. Quitar `/implementation/` de `.gitignore` por sí solo deja una raíz Git anidada y puede registrar una referencia sin sus fuentes.
3. **Conciliar por contenido.** Tomar los originales locales vigentes, revisar las 16 diferencias originales y los siete archivos locales adicionales, regenerar las tres compilaciones divergentes. Incorporar los tres archivos de V5 como propuesta con referencia al commit y al autor original. Conservar la memoria intacta. Evitar sustituir árboles completos o unir historiales independientes sin revisión.
4. **Pedir evidencia al autor.** Solicitar la fuente o artefacto reproducible de la maqueta, instrucciones mínimas, datos de entrada, reglas de cálculo, alcance de simulación, apertura por teclado y estados de revisión. Si solo existen capturas, evaluarlas como diseños. Anotar decisiones y requisitos afectados al aceptar alguna.
5. **Integrar una interacción de principio a fin.** Resolver primero la pérdida de estilos. Conectar en el cliente actual el contraejemplo, la decisión por cambio y la navegación por dependencias. Medir el resultado con las pruebas de la sección 8 antes de sustituir la navegación general.

## 8. Criterios de aceptación para una integración futura

Esta tabla concreta los [28 criterios REL](../../../02_REQUIREMENTS/management/INITIAL_RELEASE_SCOPE.md#L464-L491) para el cambio propuesto. Son pruebas pendientes para V5. Las pruebas existentes de la base local solo cubren partes del recorrido.

| Caso | Resultado necesario | Referencias |
|---|---|---|
| Crear, organizar y volver | Empezar sin categoría, mover el cuaderno a una carpeta, vincularlo a dos cursos, retirar un curso y recuperar la división y la pregunta por ID. | REL-001 a 004, 012, 022, 025 |
| Propuesta mixta | En R3 aceptar la condición, modificar una justificación, conservar un ejemplo y su formato. Comparar R4 y restaurar creando otra revisión. | REL-005 a 010 |
| Cambio concurrente local | Recibir una respuesta tardía al cambiar de base. Revalidar, cancelar o conciliar. Repetir una confirmación e interrumpir otra. | REL-011, 018, 024 |
| Rechazo que enseña | Impugnar al agente con un contraejemplo conservando R3. Aceptar otra corrección sin subir la valoración. | REL-008, 017, REQ-0155 |
| Intento autónomo | Ocultar la solución, guardar predicción, pista y segundo intento. Registrar alcance de valoración, dos hipótesis, contraste y retorno al original. | REL-014 a 017, 021 |
| Mapa | Crear dependencias tipadas, afinidad, una referencia histórica y un ciclo. Probar 51 enlaces, nodos aislados y papelera. Explicar los dos saltos sin alterar textos. | REL-013, 022, 023 |
| Privacidad y portabilidad | Probar contexto delimitado, pérdida de red, respuesta inválida y exportación legible sin consultas privadas. | REL-018, 019, 026 |
| Accesibilidad | Trabajar por teclado, entender cambios sin depender del color y llegar al mismo contenido en lista y gráfico con ampliación. | REL-027 |
| Continuidad | Repetir con Fourier y con unidades en el paquete preparado. Reabrir y reconstruir qué cambió, quién lo propuso, qué se intentó y con qué ayuda. | REL-020, 028 |

## 9. Qué se verificó en esta auditoría

| Comprobación | Resultado |
|---|---|
| Historial Git e integridad | Clon completo de ramas publicadas. `git fsck` sin errores. Se comprobaron árboles, modos, fechas y diferencias. No se evaluaron ramas borradas, copias privadas ni trabajo sin publicar del compañero. |
| Documentación | Inventario por SHA-256, comparación de filas REQ, enlaces relativos, compilaciones y lectura dirigida de memoria, fundamentos, decisiones, requisitos, arquitectura, diseño, planificación y verificación. Se revisaron las dos imágenes completas. |
| Producto local | Las 158 rutas del manifiesto de 0.12.0 coinciden con las 158 rutas de producto inventariadas y sus huellas. Coinciden también las huellas de paquete, ejecutable y manifiesto del [informe 0.12.0](../../TRASH_RESULTS.md#L32-L40). |
| Rust | 58 pruebas de los cinco crates y una de escritorio superadas. Una inferencia de pago omitida intencionadamente. Compilación y pruebas Cargo en copia temporal sin descargar dependencias. |
| Cliente | TypeScript y generación de contratos comprobados. 186 pruebas superadas, incluidas 138 de contrato. En el primer intento el entorno bloqueó dos invocaciones de herramientas. Se repitió la suite completa con Typst y Poppler y cero omisiones. |
| Prueba exploratoria añadida solo en copia | Un fallo reproducido de conservación de estilos que no detectaba la suite anterior. |
| Límites | No se ejecutó la maqueta V5 por falta de fuentes. No se repitieron los recorridos manuales, instalación, escala, pruebas de ventana nativa o inferencia remota de informes previos. Tampoco se realizó un estudio con estudiantes. |

Se verificó el conjunto publicado y se profundizó en los flujos que toca V5. No se certifica cada línea de la aplicación, la seguridad integral ni el cumplimiento individual de los 328 requisitos. El [anexo técnico](REPRODUCTION.md) identifica las comprobaciones y la forma de reproducir el defecto. Este informe no autoriza migraciones ni modificaciones remotas.
