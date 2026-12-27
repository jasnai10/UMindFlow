<!-- INICIO DE ARCHIVO 03_ARCHITECTURE/ARCHITECTURE_DRIVERS.md -->

# Factores determinantes de la arquitectura

## 1. Propósito

La arquitectura de U-MindFlow deberá justificarse mediante situaciones que el sistema necesita resolver.

Las decisiones tecnológicas se examinarán considerando los requisitos funcionales, los atributos de calidad y las consecuencias de mantener o modificar cada alternativa.

## 2. Factores principales

| ID | Factor | Consecuencia arquitectónica |
|---|---|---|
| DRV-01 | Continuidad del trabajo | Persistencia local y recuperación. |
| DRV-02 | Conservación de antecedentes | Revisiones y referencias históricas. |
| DRV-03 | Integración selectiva | Representación estructurada de modificaciones. |
| DRV-04 | Organización múltiple | Identidades independientes de ubicaciones. |
| DRV-05 | Propagación de cambios | Relaciones tipificadas y consultas inversas. |
| DRV-06 | Evaluación revisable | Separación entre actuación y valoración. |
| DRV-07 | Autonomía | Control explícito de intervenciones. |
| DRV-08 | Privacidad | Límites de acceso y selección de contexto. |
| DRV-09 | Sustitución tecnológica | Puertos, adaptadores y formatos propios. |
| DRV-10 | Trabajo simultáneo del equipo | Contratos compartidos y módulos independientes. |
| DRV-11 | Disponibilidad limitada de tiempo | Implementación incremental. |
| DRV-12 | Evolución futura | Fronteras estables y migraciones. |
| DRV-13 | Procesamiento especializado | Tareas asíncronas y extracción selectiva. |
| DRV-14 | Portabilidad | Formatos exportables y respaldos verificables. |

## 3. Escenarios que condicionan la arquitectura

### AS-01 — Pérdida de conectividad

El estudiante está editando un cuaderno cuando pierde la conexión.

El sistema deberá conservar las operaciones locales y distinguir las capacidades remotas indisponibles.

### AS-02 — Modificación mientras se procesa una solicitud

Una intervención de IA se solicita sobre R12.

Durante el procesamiento el estudiante crea R13.

La respuesta posterior deberá identificar su base R12 y evitar sustituir R13 sin conciliación.

### AS-03 — Fallo después de confirmar

El almacenamiento confirma una revisión y la aplicación se interrumpe antes de comunicar el resultado.

Al reiniciar, la revisión deberá poder recuperarse.

La repetición de la misma operación identificada no deberá crear automáticamente una segunda revisión equivalente.

### AS-04 — Reorganización

Una sección aparece en un curso y un proyecto.

Su traslado dentro del curso deberá conservar las referencias del proyecto.

### AS-05 — Cambio de interpretación

El estudiante modifica una premisa utilizada en varios documentos.

La plataforma deberá identificar dependencias pertinentes sin clasificar automáticamente todos los documentos como incorrectos.

### AS-06 — Sustitución de proveedor

Un proveedor de IA deja de ofrecer una capacidad.

Los documentos y revisiones anteriores deberán permanecer interpretables.

El sistema podrá seleccionar una alternativa compatible o comunicar la limitación.

### AS-07 — Sustitución de evaluador

Una nueva rúbrica cambia la interpretación de una actividad anterior.

La actuación original deberá conservar su fecha, contenido y condiciones.

### AS-08 — Crecimiento personal

Una persona acumula años de documentos y materiales.

La aplicación deberá evitar cargar simultáneamente todo el historial y todos los medios para abrir un único cuaderno.

### AS-09 — Crecimiento de usuarios

La cantidad de solicitudes remotas aumenta considerablemente.

La infraestructura remota deberá poder crecer sin exigir que todas las operaciones documentales locales se trasladen al servidor.

### AS-10 — Recuperación independiente

El estudiante desea recuperar su archivo personal en una instalación nueva sin disponer del proveedor de IA utilizado originalmente.

Los materiales incluidos en el respaldo deberán permanecer recuperables.

## 4. Conflictos entre atributos de calidad

| Decisión | Beneficio | Coste o riesgo |
|---|---|---|
| Mayor granularidad | Precisión de relaciones y cambios. | Complejidad y almacenamiento. |
| Historial exhaustivo | Reconstrucción detallada. | Volumen, privacidad y navegación. |
| Procesamiento local | Disponibilidad y control. | Recursos del dispositivo. |
| Procesamiento remoto | Acceso a mayor capacidad. | Dependencia, coste y transmisión. |
| Servicios independientes | Escalabilidad diferenciada. | Operación y fallos parciales. |
| Mayor automatización | Reducción de trabajo instrumental. | Sustitución de actividad intelectual. |
| Consistencia inmediata de vistas | Información sincronizada. | Latencia de escritura. |
| Proyecciones asíncronas | Respuesta rápida. | Vista temporalmente desactualizada. |

## 5. Orden inicial de protección

Ante conflictos de alcance se propone preservar especialmente:

1. Integridad de materiales y revisiones.
2. Control del estudiante.
3. Recuperación.
4. Coherencia de identidades y referencias.
5. Separación entre observaciones e interpretaciones.
6. Experiencia integrada.
7. Rendimiento suficiente.
8. Extensibilidad.
9. Capacidades adicionales.

Una mejora estética o una capacidad opcional no justificará comprometer el estado confirmado del cuaderno.

## 6. Restricciones temporales

La primera entrega dispone de un horizonte aproximado de cuatro semanas.

Las decisiones deberán considerar:

- Disponibilidad del equipo.
- Experiencia previa.
- Curva de aprendizaje.
- Complejidad del entorno.
- Coste de integración.
- Capacidad para ejecutar pruebas.
- Tiempo necesario para preparar una distribución utilizable.

## 7. Criterio para introducir complejidad

Antes de incorporar una dependencia, servicio o capa adicional deberán identificarse:

1. El problema concreto.
2. La alternativa más sencilla disponible.
3. El beneficio esperado.
4. El coste presente.
5. El coste de postergar la decisión.
6. La forma de verificar que el mecanismo aporta valor.

<!-- FIN DE ARCHIVO 03_ARCHITECTURE/ARCHITECTURE_DRIVERS.md -->