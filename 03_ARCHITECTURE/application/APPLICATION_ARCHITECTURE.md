<!-- INICIO DE ARCHIVO 03_ARCHITECTURE/application/APPLICATION_ARCHITECTURE.md -->

# Arquitectura de aplicación

## 1. Organización general

La aplicación utilizará una separación entre cuatro responsabilidades principales.

1. Presentación.
2. Aplicación.
3. Dominio.
4. Infraestructura.

El dominio conservará las reglas fundamentales.

La aplicación coordinará casos de uso.

La infraestructura proporcionará mecanismos concretos.

La presentación facilitará la interacción del estudiante.

## 2. Presentación

Responsabilidades:

- Navegación.
- Edición.
- Selección.
- Representación del historial.
- Comparación visual.
- Presentación de mapas.
- Recopilación de respuestas.
- Explicación de errores.
- Estado de operaciones.
- Preferencias de interacción.

La presentación podrá mantener estado local transitorio.

La información persistente confirmada deberá obtenerse mediante los casos de uso correspondientes.

Una representación visual almacenada en memoria no establecerá por sí sola el estado confirmado del sistema.

## 3. Aplicación

Los casos de uso coordinarán las operaciones necesarias para alcanzar un resultado identificable.

Ejemplos:

- `CreateCourse`.
- `CreateNotebook`.
- `SaveDraft`.
- `CommitRevision`.
- `CompareRevisions`.
- `RequestRevisionProposal`.
- `ApplyProposal`.
- `RestoreRevision`.
- `CreateRelation`.
- `FindAffectedMaterials`.
- `CreateQuestion`.
- `StartActivity`.
- `SubmitAttempt`.
- `RequestHint`.
- `AssessAttempt`.
- `ExportNotebook`.

Cada operación deberá identificar:

- Entrada.
- Condiciones.
- Reglas aplicables.
- Información consultada.
- Modificaciones.
- Resultado.
- Errores.
- Consecuencias.

## 4. Puertos

Se definirán contratos de entrada y salida.

### Puertos de entrada

Representan operaciones que otros componentes pueden solicitar.

### Puertos de salida

Representan capacidades externas que la aplicación necesita utilizar.

Ejemplos candidatos:

```rust
pub trait NotebookRepository {
    fn load(
        &self,
        notebook_id: NotebookId,
    ) -> Result<Notebook, RepositoryError>;
}

pub trait RevisionRepository {
    fn load_revision(
        &self,
        revision_id: RevisionId,
    ) -> Result<Revision, RepositoryError>;
}
```

Los fragmentos son ilustrativos.

Los contratos definitivos deberán resolver transacciones, concurrencia, propiedad de datos y ejecución asíncrona según la operación.

## 5. Adaptadores

Ejemplos:

| Puerto | Adaptador inicial |
|---|---|
| Persistencia documental | SQLite. |
| Archivos | Sistema de archivos local. |
| IA | Pasarela de proveedor. |
| IA de prueba | Respuestas sintéticas controladas. |
| Exportación | Markdown. |
| Reloj | Reloj del sistema. |
| Identidad | Generación local de UUID. |
| Búsqueda | Consultas SQLite. |

Los adaptadores deberán transformar los formatos externos a los modelos definidos por la aplicación.

## 6. Transacciones

Los casos de uso que modifiquen varias estructuras relacionadas deberán poder ejecutarse mediante una unidad de trabajo.

Ejemplo de integración:

1. Tras autorizar, comprobar el recibo de solicitud y, solo si es nueva, la revisión vigente.
2. Validar la propuesta, la base, las decisiones y sus dependencias.
3. Crear una revisión.
4. Conservar referencias.
5. Registrar decisiones.
6. Cambiar la referencia vigente.
7. Registrar trabajos posteriores recuperables.
8. Registrar el recibo del resultado y confirmar. Notificar después del éxito.

La transacción deberá coordinarse desde una responsabilidad de aplicación o infraestructura claramente identificada.

Los repositorios no deberán confirmar independientemente operaciones que necesiten conservar consistencia conjunta.

## 7. Operaciones síncronas y asíncronas

### Operaciones de respuesta inmediata

- Modificación visual.
- Selección de elementos.
- Navegación local sencilla.
- Operaciones de edición en memoria.

### Operaciones locales coordinadas

- Guardado.
- Recuperación.
- Creación de revisiones.
- Integración.
- Consultas estructuradas.

### Operaciones potencialmente prolongadas

- Solicitudes de IA.
- Procesamiento de documentos.
- Reconocimiento de imágenes.
- Indexación extensa.
- Análisis de consecuencias a gran escala.
- Exportaciones complejas.

Las operaciones prolongadas deberán permitir informar de su estado sin bloquear innecesariamente la interfaz.

## 8. Acontecimientos internos

Se utilizarán inicialmente dos mecanismos.

### Notificación transitoria

Permite comunicar a la interfaz que debe consultar un estado actualizado.

Su pérdida deberá poder resolverse mediante una nueva consulta.

### Trabajo durable

Permite garantizar que una consecuencia importante permanezca pendiente después de un reinicio.

Ejemplo:

Una revisión que exige actualizar determinadas proyecciones podrá registrar un trabajo pendiente dentro de la misma transacción.

Un trabajador local podrá procesarlo posteriormente.

Se evitará exigir un intermediario externo de mensajes durante la primera fase.

## 9. Estructura propuesta del código

```text
implementation/
├── Cargo.toml
├── apps/
│   └── desktop/
│       ├── package.json
│       ├── src/
│       │   ├── app/
│       │   ├── features/
│       │   │   ├── workspace/
│       │   │   ├── notebook/
│       │   │   ├── history/
│       │   │   ├── knowledge/
│       │   │   ├── learning/
│       │   │   └── assistance/
│       │   ├── components/
│       │   ├── adapters/
│       │   └── shared/
│       └── src-tauri/
│           ├── Cargo.toml
│           ├── capabilities/
│           └── src/
│               ├── commands/
│               ├── bootstrap/
│               ├── state/
│               └── lib.rs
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
├── tools/
└── tests/
    ├── integration/
    ├── recovery/
    └── end_to_end/
```

La estructura representa destinos posibles bajo la raíz independiente. La pasarela solo corresponde a un despliegue que administre credenciales del proyecto o requiera control remoto justificado. B00 funciona sin servicios.

Las carpetas se crearán conforme exista contenido que justifique su presencia.

## 10. Responsabilidades de los paquetes Rust

### `umf-domain`

- Entidades.
- Objetos de valor.
- Invariantes.
- Servicios de dominio.
- Identidades.
- Errores de dominio.

### `umf-application`

- Casos de uso.
- Puertos.
- Coordinación de transacciones.
- Políticas de aplicación.
- Coordinación de acontecimientos.

### `umf-storage`

- Repositorios SQLite.
- Migraciones.
- Persistencia de archivos.
- Implementación de unidades de trabajo.
- Consultas especializadas.

### `umf-providers`

- Clientes de servicios externos.
- Adaptadores de IA.
- Transformación de respuestas.
- Adaptadores de prueba.

### `umf-contracts`

- Tipos de transferencia.
- Errores compartidos.
- Versiones de contratos.
- Mecanismos de generación o comprobación de esquemas.

### `src-tauri`

- Inicialización.
- Registro de comandos.
- Configuración de dependencias.
- Ciclo de vida.
- Integración con el sistema operativo.

El punto de inicialización será responsable de ensamblar las implementaciones concretas.

## 11. Reglas de dependencia

| Componente | Puede depender de |
|---|---|
| Domain | Bibliotecas generales justificadas. |
| Application | Domain y contratos internos de aplicación. |
| Storage | Application y Domain. |
| Providers | Application y tipos pertinentes. |
| Contracts | Tipos de transporte independientes de la interfaz. |
| Desktop Core | Application, Storage, Providers y Contracts. |
| Frontend | Contratos de transporte y adaptadores de interacción. |

Se evitarán ciclos de dependencias entre paquetes.

Las conversiones entre contratos externos y modelos internos se situarán en los límites correspondientes.

## 12. Trabajo paralelo

El equipo podrá comenzar el desarrollo de:

- Editor mediante documentos sintéticos.
- Grafo mediante colecciones y relaciones sintéticas.
- Adaptadores de IA mediante contratos y respuestas de prueba.
- Persistencia mediante casos de uso mínimos.

El primer objetivo de integración será abrir la aplicación, crear un curso, conservar un cuaderno y recuperarlo.

La segunda integración conectará revisiones, propuestas y selección de cambios.

La tercera integrará intentos, intervenciones, diagnósticos y consecuencias.

<!-- FIN DE ARCHIVO 03_ARCHITECTURE/application/APPLICATION_ARCHITECTURE.md -->