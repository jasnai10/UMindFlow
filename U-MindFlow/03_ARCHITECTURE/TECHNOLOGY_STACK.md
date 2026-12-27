<!-- INICIO DE ARCHIVO 03_ARCHITECTURE/TECHNOLOGY_STACK.md -->

# Selección tecnológica

## 1. Principios de selección

Las tecnologías deberán evaluarse considerando:

- Adecuación funcional.
- Madurez.
- Calidad de las herramientas de desarrollo.
- Facilidad de integración.
- Rendimiento.
- Portabilidad.
- Curva de aprendizaje.
- Capacidad de mantenimiento.
- Costes.
- Licencia y condiciones de distribución.
- Posibilidad de sustitución.

Las selecciones de esta edición constituyen propuestas sujetas a validación técnica.

## 2. Aplicación de escritorio

### Selección propuesta

Tauri 2.

### Justificación

Permite estudiar una arquitectura de aplicación de escritorio que combina una interfaz desarrollada mediante tecnologías web y un núcleo implementado en Rust.

La separación resulta compatible con la experiencia previa del equipo en desarrollo web y con la intención de utilizar Rust para las operaciones centrales.

### Alternativas

- Electron.
- Flutter Desktop.
- Qt.
- Aplicación web progresiva.
- Interfaces nativas específicas de cada sistema.

### Aspectos por comprobar

- Rendimiento del editor.
- Consistencia entre sistemas operativos.
- Interacción con el portapapeles.
- Manejo de archivos.
- Coste de distribución.
- Integración de bibliotecas científicas.
- Accesibilidad.
- Disponibilidad de mecanismos de actualización.

## 3. Núcleo

### Selección propuesta

Rust.

### Responsabilidades

- Identidades.
- Reglas de dominio.
- Validación de operaciones.
- Historial.
- Integración.
- Acceso a información persistente.
- Procesamiento local.
- Comunicación autorizada con servicios externos.

### Criterio de utilización

Rust se concentrará inicialmente en responsabilidades que necesiten integridad, reutilización o acceso a infraestructura local.

La interacción visual permanecerá en la interfaz.

## 4. Frontend

### Selección propuesta

- React.
- TypeScript.
- Vite.
- Tailwind CSS o CSS modular.

La selección definitiva de la estrategia de estilos podrá realizarse dentro del diseño de interacción.

### Estado de interfaz

Se comenzará mediante los mecanismos de estado y contexto disponibles en React.

Una biblioteca especializada podrá incorporarse cuando se identifiquen necesidades compartidas de edición, navegación o sincronización de vistas.

No se introducirán simultáneamente varios mecanismos globales de estado sin una responsabilidad claramente diferenciada.

## 5. Editor científico

### Selección candidata

Tiptap sobre ProseMirror.

### Responsabilidades esperadas

- Edición estructurada.
- Bloques.
- Encabezados.
- Operaciones de selección.
- Extensiones.
- Fórmulas.
- Integración visual de propuestas.

### Prueba de decisión

Antes de estabilizar la elección se deberá demostrar:

1. Conservación de identidades de bloques.
2. Edición de expresiones matemáticas.
3. Recuperación después de guardar y abrir.
4. Comparación de revisiones.
5. Selección parcial de modificaciones.
6. Capacidad de importar y exportar el subconjunto acordado.
7. Tratamiento de contenido no reconocido.
8. Compatibilidad de licencia de las capacidades concretas utilizadas.

### Alternativas

- ProseMirror con integración directa.
- Lexical.
- CodeMirror para edición centrada en texto fuente.
- Editor simplificado propio limitado al alcance inicial.

## 6. Representación matemática

KaTeX constituye la primera herramienta candidata para representar expresiones matemáticas.

Se conservará la expresión fuente de cada fórmula.

Cuando una expresión quede fuera del subconjunto admitido deberá poder recuperarse sin pérdida silenciosa.

MathJax y herramientas adicionales podrán examinarse posteriormente.

## 7. Grafo

React Flow constituye la primera herramienta candidata para representar elementos y relaciones interactivas.

La definición de nodos visuales permanecerá separada de la identidad de los objetos principales.

Para cargas visuales mayores se podrán investigar:

- Sigma.js.
- Renderizado mediante Canvas.
- Renderizado especializado mediante GPU.
- Agregaciones y niveles de detalle.
- Diseños precalculados.

La sustitución del mecanismo gráfico no deberá exigir una migración conceptual de las relaciones.

## 8. Persistencia local

### Selección propuesta

SQLite mediante `rusqlite`.

### Justificación

La primera implementación requiere transacciones locales, consultas estructuradas y persistencia sin un servicio de base de datos independiente.

Se evaluará la utilización de una versión de SQLite incorporada y fijada dentro de la construcción para reducir diferencias entre entornos.

### Decisiones pendientes

- Modo de diario.
- Configuración de durabilidad.
- Estrategia de conexiones.
- Índices.
- Extensiones disponibles.
- Estrategia de migraciones.
- Copias de respaldo.
- Compatibilidad entre versiones.

## 9. Versionado

Se implementará un motor de dominio acotado en Rust.

Podrá utilizar bibliotecas existentes para:

- Diferencias entre secuencias.
- Comparación textual.
- Identificadores.
- Serialización.
- Compresión futura.

La semántica de la revisión, la procedencia, los conflictos y las referencias se mantendrá dentro del dominio de UMF.

## 10. Inteligencia artificial

La primera integración propuesta corresponde a modelos GPT mediante un adaptador.

El modelo específico se seleccionará después de evaluar tareas representativas.

- Corrección matemática.
- Comparación de interpretaciones.
- Generación de modificaciones.
- Preguntas orientadoras.
- Seguimiento de formatos.
- Diagnóstico.
- Tratamiento de incertidumbre.
- Latencia.
- Coste.

La plataforma deberá permitir un adaptador de prueba determinista.

## 11. Infraestructura remota

Para la primera entrega se propone Rust con Axum cuando resulte necesario implementar una pasarela controlada por el proyecto.

Python con FastAPI será una alternativa razonable si la experiencia del equipo o el procesamiento especializado lo justifican.

Se evitará implementar las mismas reglas de dominio en dos lenguajes de manera independiente.

## 12. Herramientas científicas y multimedia

Se considerarán progresivamente:

| Herramienta | Finalidad |
|---|---|
| Typst | Composición científica y generación de documentos. |
| LaTeX | Interoperabilidad académica especializada. |
| Monaco Editor | Edición avanzada de código. |
| FFmpeg | Procesamiento multimedia. |
| Python | Procesamiento científico y experimentación. |
| SQLite FTS5 | Búsqueda textual local. |
| Tantivy | Búsqueda especializada cuando exista una necesidad suficiente. |
| PostgreSQL | Persistencia de servicios remotos futuros. |

## 13. Política de dependencias

Las versiones concretas se fijarán durante la preparación del entorno.

Se conservarán archivos de bloqueo aplicables.

Las dependencias relevantes deberán disponer de una finalidad identificable y condiciones de distribución compatibles con el proyecto.

El equipo deberá revisar las condiciones de las funciones específicas utilizadas, especialmente cuando existan ediciones comerciales o capacidades sujetas a licencias diferenciadas.

## 14. Referencias técnicas iniciales

- https://v2.tauri.app/
- https://doc.rust-lang.org/
- https://react.dev/
- https://www.typescriptlang.org/
- https://www.sqlite.org/
- https://docs.rs/rusqlite/
- https://tiptap.dev/
- https://prosemirror.net/
- https://katex.org/
- https://reactflow.dev/
- https://typst.app/docs/
- https://platform.openai.com/docs/

<!-- FIN DE ARCHIVO 03_ARCHITECTURE/TECHNOLOGY_STACK.md -->