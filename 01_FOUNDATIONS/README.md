<!-- INICIO DE ARCHIVO 01_FOUNDATIONS/README.md -->

# Fundamentos de U-MindFlow

El desarrollo de U-MindFlow comienza con una dificultad que precede a cualquier elección tecnológica.

Pretendemos construir una plataforma que permita a una persona conocer, organizar, cuestionar y aprovechar su formación intelectual.

Para conseguirlo necesitamos determinar qué aspectos de esa formación pueden representarse, qué transformaciones esperamos favorecer y qué observaciones permiten reconocerlas.

También debemos establecer los límites de aquello que podremos conocer mediante el sistema.

Este directorio reúne los fundamentos conceptuales sobre los que se desarrollarán los requisitos, la arquitectura, el diseño y las investigaciones del proyecto.

## 1. Finalidad

Los fundamentos tienen siete responsabilidades principales.

1. Establecer un vocabulario compartido.
2. Identificar los objetos y relaciones relevantes para representar conocimiento.
3. Desarrollar una interpretación de trabajo sobre aprendizaje y entendimiento.
4. Delimitar las inferencias que pueden realizarse a partir de actividades observadas.
5. Examinar la intervención de la plataforma en la actividad intelectual del estudiante.
6. Establecer qué significa conservar la evolución de una formación intelectual.
7. Identificar los problemas conceptuales que todavía requieren investigación.

Estas responsabilidades deberán desarrollarse con suficiente precisión para orientar decisiones posteriores.

Una definición resulta especialmente importante cuando adoptar una interpretación alternativa modificaría el comportamiento del producto.

## 2. Relación con la memoria fundacional

La memoria fundacional se encuentra en [000_UMindFlow_v0.4.md](../000_UMindFlow_v0.4.md).

Su contenido conserva las motivaciones originales, la perspectiva del estudiante y el desarrollo del razonamiento que dio lugar al proyecto.

Los presentes documentos profundizan en las distinciones conceptuales necesarias para continuar el desarrollo.

Los compromisos institucionales del proyecto se encuentran en [CHARTER.md](../00_GOVERNANCE/CHARTER.md).

El procedimiento para modificar decisiones se encuentra en [GOVERNANCE.md](../00_GOVERNANCE/GOVERNANCE.md).

## 3. Organización

### 3.1. Documentos comunes

| Documento | Responsabilidad |
|---|---|
| [FOUNDATIONS.md](FOUNDATIONS.md) | Planteamiento fundamental y distinciones compartidas. |
| [TERMINOLOGY.md](TERMINOLOGY.md) | Definiciones y convenciones conceptuales. |
| [PRINCIPLES.md](PRINCIPLES.md) | Justificación, consecuencias y tensiones de los principios fundamentales. |
| [FOUNDATIONAL_RESOLUTIONS.md](FOUNDATIONAL_RESOLUTIONS.md) | Veinte resoluciones de trabajo, procedencia y límites. |

### 3.2. Conocimiento

| Documento | Responsabilidad |
|---|---|
| [KNOWLEDGE_MODEL.md](knowledge/KNOWLEDGE_MODEL.md) | Objetos intelectuales, identidad, significado y relaciones. |
| [KNOWLEDGE_ORGANIZATION.md](knowledge/KNOWLEDGE_ORGANIZATION.md) | Estructuras, clasificaciones, perspectivas y pensamiento estructurado. |
| [INTELLECTUAL_HISTORY.md](knowledge/INTELLECTUAL_HISTORY.md) | Evolución, antecedentes, revisiones e integración de cambios. |

### 3.3. Aprendizaje

| Documento | Responsabilidad |
|---|---|
| [LEARNING_MODEL.md](learning/LEARNING_MODEL.md) | Aprendizaje, comprensión y desarrollo de capacidades. |
| [EVIDENCE_AND_INFERENCE.md](learning/EVIDENCE_AND_INFERENCE.md) | Observación, evidencia, interpretación e incertidumbre. |
| [ASSISTANCE_AND_AUTONOMY.md](learning/ASSISTANCE_AND_AUTONOMY.md) | Asistencia, esfuerzo, intervención y autonomía. |
| [INQUIRY_AND_POSSIBILITIES.md](learning/INQUIRY_AND_POSSIBILITIES.md) | Preguntas, exploración, generación y proyección. |

### 3.4. Integración

| Documento | Responsabilidad |
|---|---|
| [REFERENCE_CASES.md](synthesis/REFERENCE_CASES.md) | Casos sintéticos para examinar la coherencia conjunta de los modelos. |
| [OPEN_QUESTIONS.md](OPEN_QUESTIONS.md) | Incertidumbres fundamentales y condiciones para continuar investigándolas. |

## 4. Orden de lectura recomendado

### 4.1. Primera lectura

Se recomienda comenzar por los siguientes documentos.

1. `FOUNDATIONS.md`.
2. `TERMINOLOGY.md`.
3. `PRINCIPLES.md`.
4. `knowledge/KNOWLEDGE_MODEL.md`.
5. `learning/LEARNING_MODEL.md`.
6. `knowledge/KNOWLEDGE_ORGANIZATION.md`.
7. `learning/EVIDENCE_AND_INFERENCE.md`.
8. `learning/ASSISTANCE_AND_AUTONOMY.md`.
9. `knowledge/INTELLECTUAL_HISTORY.md`.
10. `learning/INQUIRY_AND_POSSIBILITIES.md`.
11. `synthesis/REFERENCE_CASES.md`.
12. `OPEN_QUESTIONS.md`.
13. `FOUNDATIONAL_RESOLUTIONS.md`.

Los documentos podrán consultarse posteriormente de manera independiente.

### 4.2. Antes de diseñar el modelo de información

Consultar especialmente los siguientes ámbitos.

- Identidad conceptual.
- Representaciones.
- Relaciones.
- Organización.
- Historia intelectual.
- Procedencia.
- Evidencias y condiciones de observación.

La arquitectura deberá preservar las distinciones significativas desarrolladas en estos documentos.

### 4.3. Antes de diseñar una evaluación

Consultar los siguientes documentos.

- `learning/LEARNING_MODEL.md`.
- `learning/EVIDENCE_AND_INFERENCE.md`.
- `learning/ASSISTANCE_AND_AUTONOMY.md`.

Deberá determinarse qué capacidad se pretende examinar y qué conclusión resultaría injustificada incluso después de una respuesta correcta.

### 4.4. Antes de diseñar una intervención de inteligencia artificial

Consultar los principios relacionados con autoridad, asistencia, procedencia, incertidumbre y autonomía.

Examinar también las consecuencias sobre el proceso de estructuración y la interpretación futura de la actividad.

## 5. Alcance de los fundamentos

Los documentos de este directorio podrán definir entidades conceptuales, propiedades, relaciones, condiciones y ejemplos.

Las decisiones sobre tablas, clases, servicios, motores de almacenamiento, interfaces de programación y formatos persistentes pertenecen a los ámbitos posteriores de arquitectura y diseño.

Una entidad conceptual puede requerir varias representaciones técnicas.

También puede existir una representación técnica que conserve información sobre varios conceptos relacionados.

La correspondencia entre ambos niveles deberá justificarse explícitamente cuando se diseñe el sistema.

## 6. Estado epistemológico

Los documentos distinguen las siguientes categorías.

| Categoría | Significado |
|---|---|
| Compromiso | Propiedad que el proyecto desea preservar por decisión de diseño o por su finalidad. |
| Definición de trabajo | Significado adoptado para razonar de manera consistente dentro del proyecto. |
| Distinción conceptual | Separación entre fenómenos cuya confusión tendría consecuencias relevantes. |
| Hipótesis | Afirmación cuya validez o utilidad requiere contraste. |
| Observación | Información obtenida directamente en condiciones identificadas. |
| Resultado | Conclusión respaldada por un procedimiento documentado. |
| Pregunta abierta | Problema que permanece sin resolución suficiente. |

La utilización repetida de una hipótesis en varios documentos no modifica su estado epistemológico.

## 7. Criterio de madurez

Un fundamento estará suficientemente desarrollado para orientar una implementación concreta cuando permita determinar lo siguiente.

- Qué fenómeno se intenta representar.
- Qué distinciones deben conservarse.
- Qué operaciones son conceptualmente admisibles.
- Qué interpretaciones deben evitarse.
- Qué consecuencias tendría una representación incorrecta.
- Qué casos permitirían descubrir contradicciones.
- Qué incertidumbres podrían permanecer abiertas durante la implementación.

Este criterio se aplicará al problema específico que el proyecto necesite resolver.

La construcción de una teoría completa del conocimiento humano queda fuera de las condiciones necesarias para comenzar el desarrollo de U-MindFlow.

## 8. Relación con las fases del proyecto

| Fase | Contribución de los fundamentos |
|---|---|
| A00 | Mandato y principios compartidos. |
| A01 | Delimitación conceptual de las necesidades del estudiante. |
| A02 | Aprendizaje, autonomía e inferencias admisibles. |
| A03 | Identidad conceptual y organización. |
| A04 | Criterios para preservar la actividad intelectual durante la interacción. |
| A05 | Significado de los objetos, relaciones e historias que deben conservarse. |
| A08 | Continuidad histórica y recuperación. |
| A09 | Límites de intervención y procedencia de la asistencia. |
| A10 | Evidencia, evaluación e incertidumbre. |

La existencia de estos documentos inicia el tratamiento de las fases correspondientes. Su cierre deberá evaluarse mediante los criterios establecidos para cada una.

<!-- FIN DE ARCHIVO 01_FOUNDATIONS/README.md -->