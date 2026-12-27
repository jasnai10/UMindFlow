<!-- INICIO DE ARCHIVO 03_ARCHITECTURE/subsystems/AI_ARCHITECTURE.md -->

# Arquitectura de inteligencia artificial

## 1. Propósito

La inteligencia artificial proporcionará capacidades de explicación, transformación, revisión, exploración y valoración.

La arquitectura deberá controlar el contexto utilizado, la procedencia de los resultados, su integración con el dominio y las consecuencias de fallos o sustituciones de proveedores.

## 2. Principios

1. El conocimiento personal conservará independencia respecto del proveedor.
2. Las intervenciones deberán realizarse sobre contextos autorizados.
3. Los resultados se tratarán como aportaciones susceptibles de revisión.
4. Las modificaciones persistentes pasarán por los casos de uso correspondientes.
5. La indisponibilidad remota deberá permitir continuar las actividades locales.
6. El contexto de las intervenciones deberá conservarse cuando resulte necesario para interpretar una actuación.

## 3. Arquitectura lógica

```mermaid
flowchart TD
    UseCase["Caso de uso"]
    Policy["Política de intervención"]
    Context["Constructor de contexto"]
    Request["Solicitud interna"]
    Port["Puerto de IA"]
    Adapter["Adaptador"]
    Gateway["Pasarela remota"]
    Provider["Proveedor"]
    Validation["Validación de respuesta"]
    Proposal["Aportación interna"]

    UseCase --> Policy
    Policy --> Context
    Context --> Request
    Request --> Port
    Port --> Adapter
    Adapter -.->|Acceso administrado| Gateway
    Gateway -.-> Provider
    Provider -.-> Validation
    Adapter -->|Prueba determinista| Validation
    Validation --> Proposal
```

El diagrama representa el flujo lógico de información.

Los procesos de validación podrán distribuirse entre pasarela y aplicación local según su responsabilidad.

## 4. Capacidades internas

El núcleo solicitará capacidades identificables.

| Capacidad | Operación |
|---|---|
| Explicación | `ExplainContent` |
| Revisión documental | `ProposeRevision` |
| Generación de estructura | `SuggestOutline` |
| Comparación conceptual | `CompareExplanations` |
| Relación | `SuggestRelation` |
| Actividad | `GenerateTask` |
| Pista | `ProvideHint` |
| Evaluación | `AssessResponse` |
| Diagnóstico | `SuggestDiagnosis` |
| Pregunta discriminante | `GenerateDiagnosticProbe` |
| Resumen histórico | `SummarizeHistory` |

La primera entrega implementará un subconjunto prioritario.

## 5. Selección de contexto

El constructor de contexto deberá determinar:

- Operación solicitada.
- Elementos seleccionados.
- Revisiones.
- Fragmentos.
- Pregunta del estudiante.
- Materiales adicionales autorizados.
- Condiciones de asistencia.
- Formato esperado.

La plataforma evitará incorporar automáticamente todo el historial personal.

Una primera implementación podrá permitir seleccionar un bloque, una sección o un conjunto reducido de fragmentos.

## 6. Procedencia de solicitudes

Una intervención podrá conservar:

```json
{
  "interventionId": "intervention-001",
  "operation": "proposeRevision",
  "provider": "configured-provider",
  "model": "configured-model",
  "instructionVersion": "1.0",
  "sourceRevisionIds": [
    "revision-012"
  ],
  "status": "completed"
}
```

La conservación de solicitudes completas deberá responder a una finalidad justificada y a las preferencias aplicables de privacidad.

Las credenciales nunca formarán parte del registro de una intervención.

## 7. Independencia de proveedores

Se propone un puerto de acceso independiente del contrato particular de cada proveedor.

```rust
pub trait AiProvider {
    fn capabilities(&self) -> ProviderCapabilities;
}
```

El contrato se ampliará mediante operaciones asíncronas según el entorno de implementación.

Entre las capacidades que deberán poder identificarse se encuentran:

- Procesamiento de texto.
- Datos estructurados.
- Imágenes.
- Audio.
- Límites de contexto.
- Cancelación.
- Procesamiento progresivo de resultados.
- Disponibilidad de herramientas.
- Estimación de recursos cuando esté disponible.

El diseño deberá permitir que un proveedor carezca de una modalidad determinada.

## 8. Adaptador inicial

La primera integración utilizará un proveedor de modelos GPT cuando la configuración y disponibilidad lo permitan.

La aplicación trabajará con solicitudes internas de UMF.

El adaptador transformará esas solicitudes al formato externo y convertirá las respuestas en resultados propios del producto.

La representación original del proveedor no deberá convertirse en el formato principal de los documentos o actividades.

## 9. Pasarela remota

Cuando se utilicen credenciales administradas por el proyecto, se empleará una pasarela remota.

Responsabilidades:

- Autenticación del cliente autorizado.
- Control de acceso.
- Protección de credenciales.
- Límites de utilización.
- Comunicación con el proveedor.
- Validación inicial.
- Gestión de errores.
- Medición operativa apropiada.

La pasarela no necesitará inicialmente conservar una copia completa del espacio personal.

El procesamiento deberá limitarse a la información necesaria para la operación autorizada.

## 10. Modalidades de desarrollo

### Adaptador determinista

Utiliza casos preparados para desarrollar y verificar el funcionamiento ordinario del sistema.

Deberá identificarse claramente como mecanismo de prueba.

### Adaptador real

Realiza solicitudes efectivas al proveedor configurado.

Permitirá medir latencia, coste, calidad y compatibilidad.

### Adaptador local futuro

Podrá ejecutar modelos compatibles en el dispositivo.

Su viabilidad dependerá del hardware y de las capacidades requeridas.

## 11. Respuestas estructuradas

Las solicitudes de modificación deberán intentar obtener cambios identificables.

Ejemplo de entrada al adaptador. Antes de construir la propuesta interna, el núcleo resuelve objetivo, identidad del cambio, dependencias, revisión base y procedencia. Solo asignar una lista vacía de dependencias cuando se haya comprobado la independencia. Si falta contexto, solicitar revisión en lugar de adivinar.

```json
{
  "operation": "proposeRevision",
  "changes": [
    {
      "operation": "replaceBlock",
      "targetBlockId": "block-003",
      "reason": "Corregir el signo del factor de fase.",
      "newContent": {
        "type": "equation",
        "source": "X(f)e^{-j2\\pi ft_0}"
      }
    }
  ],
  "warnings": []
}
```

Antes de utilizar la respuesta se comprobará:

- Formato.
- Tipos.
- Límites de tamaño.
- Objetivos existentes.
- Operaciones admitidas.
- Compatibilidad con el contexto autorizado.
- Correspondencia con la revisión de referencia.

Los identificadores de operaciones internas serán generados o validados por la aplicación.

## 12. Tratamiento de respuestas inválidas

Una respuesta inválida deberá:

1. Mantener intacto el contenido original.
2. Conservar un estado técnico de fallo.
3. Proporcionar información comprensible.
4. Permitir una nueva solicitud cuando resulte pertinente.
5. Evitar reintentos ilimitados.

Las respuestas parcialmente válidas podrán presentarse únicamente cuando sea posible distinguir sus partes y comunicar las limitaciones.

## 13. Gestión de solicitudes

Estados orientativos:

- `created`.
- `queued`.
- `running`.
- `completed`.
- `failed`.
- `cancelRequested`.
- `cancelled`.
- `discarded`.

Una respuesta externa puede llegar después de que el estudiante solicite la cancelación.

La aplicación deberá comprobar el estado interno antes de generar o aplicar una propuesta.

La cancelación local no garantiza que un proveedor externo haya dejado de procesar o cobrar una solicitud ya recibida.

## 14. Aislamiento de instrucciones externas

Los materiales utilizados como fuente deberán tratarse como información.

La presencia de una instrucción dentro de un documento, imagen o conversación incorporada no concederá autorización para modificar permisos, publicar materiales ni ejecutar operaciones externas.

Las herramientas futuras que produzcan efectos deberán estar limitadas por contratos y permisos definidos por la aplicación.

## 15. Recuperación contextual futura

Cuando el volumen de información lo justifique podrá incorporarse una estrategia de recuperación de materiales.

Etapas candidatas:

1. Búsqueda textual.
2. Filtrado por permisos y contexto.
3. Búsqueda semántica.
4. Selección de fragmentos.
5. Ordenación por pertinencia.
6. Construcción de contexto.
7. Asociación de referencias.
8. Generación.

Los índices podrán reconstruirse cuando cambie el mecanismo de representación.

La primera entrega no requiere una base de datos vectorial.

## 16. Sustitución de modelos

La sustitución deberá examinar, según corresponda:

- Compatibilidad de formatos.
- Capacidad para conservar referencias.
- Calidad matemática.
- Tratamiento de instrucciones.
- Identificación de incertidumbre.
- Modalidades admitidas.
- Latencia.
- Coste.
- Condiciones de tratamiento de información.
- Cambios de evaluación.

Dos modelos que implementan un mismo contrato pueden producir interpretaciones educativas diferentes.

Las series históricas deberán conservar esas diferencias.

## 17. Prueba de sustitución

El equipo deberá poder ejecutar el recorrido de revisión documental utilizando:

1. Un adaptador determinista.
2. Un proveedor real.
3. Una respuesta inválida controlada.
4. Un proveedor simulado que carece de una capacidad.

El editor, el motor de versionado y las identidades documentales deberán conservar su comportamiento fundamental en los cuatro casos.

<!-- FIN DE ARCHIVO 03_ARCHITECTURE/subsystems/AI_ARCHITECTURE.md -->