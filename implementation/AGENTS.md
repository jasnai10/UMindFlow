# U-MindFlow — Guía de desarrollo para agentes de inteligencia artificial

## 1. Propósito del documento

Este documento establece las instrucciones generales que deben seguir
los agentes de inteligencia artificial que participen en el desarrollo
de U-MindFlow.

Su finalidad es mantener la coherencia técnica, funcional y arquitectónica
del producto durante el desarrollo individual y colaborativo.

Las instrucciones se aplican a todas las modificaciones realizadas dentro
de este repositorio, salvo que existan instrucciones más específicas
para determinado componente.

Los agentes deben actuar como colaboradores de ingeniería con capacidad
de análisis, implementación, verificación y revisión crítica.

---

## 2. Descripción del producto

U-MindFlow, también denominado UMindFlow o UMF, es una aplicación de
escritorio orientada al aprendizaje estructurado y a la evolución del
conocimiento personal.

Su población inicial está constituida principalmente por estudiantes
universitarios de Ciencias e Ingeniería.

La aplicación permitirá que un estudiante pueda:

- Construir y organizar sus conocimientos.
- Elaborar explicaciones propias.
- Estructurar cursos y contenidos.
- Registrar preguntas e interpretaciones.
- Revisar sus procedimientos.
- Identificar posibles errores conceptuales.
- Comprobar capacidades mediante actividades.
- Examinar versiones anteriores de su trabajo.
- Descubrir relaciones entre conocimientos.
- Identificar las consecuencias de modificar una idea.
- Utilizar inteligencia artificial de manera controlada.

El estudiante debe conservar la capacidad de decidir cómo organiza,
modifica, interpreta y desarrolla su conocimiento.

La aplicación debe favorecer el aprendizaje activo y el desarrollo
progresivo de autonomía intelectual.

---

## 3. Alcance actual del desarrollo

La primera entrega experimental se concentra en seis capacidades
integradas. La inteligencia artificial participa de forma transversal.
Las cuatro semanas de referencia no garantizan la fecha de entrega.

### 3.1. Capacidades fundamentales

#### Cuaderno inteligente

Debe permitir la creación, organización, edición y conservación de
contenidos académicos estructurados.

La organización del conocimiento constituye parte de la actividad
de aprendizaje del estudiante.

#### Comparación y gestión de versiones

Debe permitir conservar estados anteriores, identificar modificaciones,
comparar contenidos y recuperar versiones previas de manera segura.

Las modificaciones realizadas por el estudiante y las propuestas
generadas mediante inteligencia artificial deben poder distinguirse.

#### Diagnóstico de errores conceptuales

Debe permitir analizar respuestas y procedimientos para identificar
posibles dificultades, inconsistencias y conocimientos que podrían
requerir revisión.

Los diagnósticos deben poder expresar incertidumbre y admitir revisión.

#### Validación de comprensión

Debe permitir obtener evidencias sobre capacidades concretas mediante
actividades realizadas por el estudiante.

El sistema debe conservar las condiciones bajo las cuales se obtuvo
cada evidencia.

### 3.2. Capacidades diferenciadoras

#### Propagación de cambios

Debe permitir identificar elementos de conocimiento potencialmente
afectados por una modificación.

Los resultados deben presentar relaciones y motivos examinables.

#### Mapa de conocimientos

Debe permitir explorar elementos y relaciones de conocimiento mediante
representaciones visuales comprensibles.

La representación visual debe admitir diferentes perspectivas sobre
la información subyacente.

### 3.3. Capacidades aplazadas

Las siguientes capacidades quedan fuera del alcance inmediato:

- Sistema económico de créditos.
- Colaboración simultánea en tiempo real.

No implementar estas dos capacidades. Solo se reconsiderarán después de
terminar todo lo demás del proyecto y requerirán una decisión expresa
del responsable antes de incorporarse.

También se aplaza cualquier funcionalidad adicional que no forme parte
de las tareas activas del equipo.

La extensibilidad futura debe considerarse al evaluar decisiones
estructurales, evitando implementar anticipadamente funcionalidades
que todavía no cuentan con requisitos operativos suficientes.

---

## 4. Principios funcionales obligatorios

### 4.1. Separación entre contenido y comprensión

La calidad de un documento y la comprensión del estudiante constituyen
dimensiones independientes.

Una explicación correctamente redactada puede haber sido generada
completamente mediante inteligencia artificial.

Una explicación incompleta puede contener evidencia relevante sobre
el razonamiento del estudiante.

La implementación debe preservar esta distinción.

Aceptar una propuesta de modificación no debe incrementar
automáticamente una valoración de comprensión.

### 4.2. Separación entre evidencia e interpretación

Distinguir explícitamente:

- Actividad propuesta.
- Intento realizado.
- Respuesta registrada.
- Asistencia utilizada.
- Evidencia obtenida.
- Interpretación de la evidencia.
- Valoración resultante.
- Recomendación posterior.

Una valoración puede modificarse cuando aparece nueva información.

La modificación de una valoración debe preservar las evidencias
originales que dieron lugar a ella, conforme a las políticas de
conservación aplicables.

### 4.3. Incertidumbre

El sistema debe admitir información incompleta, desconocida,
contradictoria o insuficiente.

La ausencia de evidencia no permite concluir automáticamente que
el estudiante desconoce un concepto.

El tiempo transcurrido desde una actividad tampoco permite concluir
automáticamente que ha olvidado aquello que demostró anteriormente.

### 4.4. Autoridad del estudiante

Las propuestas generadas por inteligencia artificial deben respetar
la capacidad de decisión del estudiante.

Cuando corresponda, el estudiante debe poder:

- Examinar una propuesta.
- Compararla con el contenido existente.
- Aceptarla.
- Rechazarla.
- Modificarla.
- Integrar únicamente determinadas partes.
- Conservar su interpretación anterior.

Las modificaciones propuestas deben permanecer diferenciadas del
contenido confirmado.

### 4.5. Identidad estable

Las entidades relevantes del dominio deben conservar una identidad
estable e independiente de su representación visual.

Cambiar el nombre, posición, ubicación o clasificación de un elemento
no debe destruir su identidad.

Las referencias históricas deben conservar su significado después
de una reorganización.

### 4.6. Organización múltiple

Un elemento de conocimiento puede participar en diferentes estructuras.

Por ejemplo:

- Cursos.
- Proyectos.
- Disciplinas.
- Conceptos.
- Objetivos.
- Problemas.
- Habilidades.

Evitar estructuras de datos que obliguen permanentemente a un elemento
a pertenecer a una única clasificación conceptual cuando el dominio
requiera múltiples perspectivas.

### 4.7. Historial de modificaciones

Preservar la posibilidad de distinguir la evolución de:

- Contenidos documentales.
- Explicaciones e interpretaciones.
- Estructuras organizativas.
- Relaciones de conocimiento.
- Evidencias de aprendizaje.
- Valoraciones de capacidades.

Estas dimensiones pueden evolucionar de manera independiente.

### 4.8. Propagación responsable

Una modificación puede afectar razonamientos y contenidos relacionados.

La identificación de una dependencia constituye un motivo potencial
de revisión.

El sistema debe evitar declarar automáticamente incorrectos todos
los elementos alcanzados por una modificación.

### 4.9. Asistencia contextual

Cuando una actividad utilice asistencia, conservar la información
necesaria para interpretar sus resultados.

Distinguir, cuando corresponda:

- Resolución autónoma.
- Orientación general.
- Preguntas orientadoras.
- Pistas.
- Desarrollo parcial.
- Consulta de una solución completa.

### 4.10. Protección del trabajo del estudiante

Las operaciones deben diseñarse considerando:

- Interrupciones inesperadas.
- Fallos de persistencia.
- Cancelaciones.
- Errores de inteligencia artificial.
- Conflictos de edición.
- Propuestas desactualizadas.
- Recuperación de información.

La pérdida silenciosa del trabajo del estudiante constituye un
fallo crítico.

---

## 5. Orientación tecnológica

La arquitectura inicial contempla las siguientes tecnologías.

| Responsabilidad | Tecnología prevista |
|---|---|
| Aplicación de escritorio | Tauri 2 |
| Interfaz de usuario | React |
| Lenguaje del frontend | TypeScript |
| Herramientas del frontend | Vite |
| Núcleo de aplicación | Rust |
| Persistencia local | SQLite |
| Acceso a SQLite | rusqlite |
| Serialización | Serde |
| Operaciones asíncronas | Tokio |
| Identificadores | UUID |
| Visualización de grafos | React Flow |
| Edición estructurada | Tiptap / ProseMirror, sujeto a validación |
| Representación matemática | KaTeX, sujeto a validación |
| Inteligencia artificial | Proveedores externos mediante adaptadores |
| Control de versiones del proyecto | Git |

Estas tecnologías constituyen la orientación inicial del proyecto.

Consultar los manifiestos, archivos de bloqueo de dependencias y
decisiones técnicas vigentes antes de implementar cambios.

No asumir versiones específicas que todavía no hayan sido establecidas
en el repositorio.

Las sustituciones de tecnologías estructurales deben justificarse y
coordinarse con el responsable técnico del proyecto.

---

## 6. Organización prevista del repositorio

La estructura objetivo inicial es la siguiente.

```text
implementation/
├── .github/
├── apps/
│   └── desktop/
│       ├── src/
│       ├── src-tauri/
│       └── package.json
├── crates/
│   ├── umf-domain/
│   ├── umf-application/
│   ├── umf-storage/
│   ├── umf-providers/
│   └── umf-contracts/
├── services/
│   └── ai-gateway/
├── contracts/
│   ├── schemas/
│   ├── examples/
│   └── fixtures/
├── migrations/
├── tests/
│   ├── integration/
│   ├── recovery/
│   └── end_to_end/
├── tools/
├── docs/
├── Cargo.toml
├── AGENTS.md
├── README.md
└── .gitignore

```

## 7. Ámbito y verificación

Este árbol es la raíz prevista del repositorio independiente de código ejecutable. Verificar la raíz Git antes de operar. La estructura anterior es orientativa. No copiar documentación interna de gobierno, arquitectura, planificación ni conversaciones privadas. Los contratos técnicos compartibles y sus pruebas pertenecen aquí. Las decisiones internas sobre plataformas siguen sujetas a comprobación.

Usar identificadores, nombres de archivo y comandos en inglés, comentarios del equipo, documentación e interfaz inicial en español. Inspeccionar las modificaciones previas, conservarlas y comunicar incompatibilidades de contrato a sus consumidores. Probar con datos sintéticos. No distribuir credenciales ni registrar contenido privado. Distinguir siempre diseño, código escrito, compilación, ejecución y evidencia observada.
