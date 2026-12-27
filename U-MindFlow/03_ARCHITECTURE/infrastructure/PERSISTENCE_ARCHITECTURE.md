<!-- INICIO DE ARCHIVO 03_ARCHITECTURE/infrastructure/PERSISTENCE_ARCHITECTURE.md -->

# Arquitectura de persistencia y recuperación

## 1. Propósito

El archivo personal de U-MindFlow deberá conservar información cuyo valor puede aumentar durante años.

La persistencia se diseñará considerando recuperación, integridad, evolución y portabilidad desde las primeras etapas.

## 2. Estrategia inicial

Se propone utilizar:

- SQLite para información estructurada.
- Sistema de archivos administrado para materiales binarios.
- Directorios temporales para operaciones incompletas.
- Mecanismos de respaldo independientes.
- Cachés reconstruibles.

La primera implementación podrá conservar el contenido estructurado de revisiones en SQLite para reducir las dificultades de coordinación entre archivos y transacciones.

## 3. Administración de conexiones

El acceso a SQLite se realizará desde una infraestructura controlada por el núcleo.

La interfaz no recibirá acceso SQL arbitrario.

Se propone comenzar con:

- Una autoridad coordinada de escritura.
- Consultas de lectura con alcance delimitado.
- Transacciones breves.
- Tratamiento explícito de bloqueos.
- Configuración de restricciones referenciales por conexión.
- Ejecución de operaciones bloqueantes fuera de la ruta crítica de interfaz.

La implementación deberá revisar el modelo de concurrencia de la biblioteca concreta.

## 4. Esquema inicial ilustrativo

```sql
PRAGMA foreign_keys = ON;

CREATE TABLE workspaces (
    workspace_id TEXT PRIMARY KEY NOT NULL
);

CREATE TABLE notebooks (
    notebook_id TEXT PRIMARY KEY NOT NULL,
    workspace_id TEXT NOT NULL,
    title TEXT NOT NULL,
    head_revision_id TEXT,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    FOREIGN KEY (workspace_id) REFERENCES workspaces(workspace_id),
    FOREIGN KEY (notebook_id, head_revision_id)
        REFERENCES revisions(notebook_id, revision_id)
);

CREATE TABLE revisions (
    revision_id TEXT PRIMARY KEY NOT NULL,
    notebook_id TEXT NOT NULL,
    parent_revision_id TEXT,
    content_json TEXT NOT NULL,
    schema_version INTEGER NOT NULL,
    origin TEXT NOT NULL,
    created_at TEXT NOT NULL,
    FOREIGN KEY (notebook_id)
        REFERENCES notebooks(notebook_id),
    CHECK (parent_revision_id IS NULL OR parent_revision_id <> revision_id),
    FOREIGN KEY (notebook_id, parent_revision_id)
        REFERENCES revisions(notebook_id, revision_id),
    UNIQUE (notebook_id, revision_id)
);

CREATE UNIQUE INDEX one_root_per_notebook
ON revisions(notebook_id) WHERE parent_revision_id IS NULL;

CREATE TABLE operation_receipts (
    workspace_id TEXT NOT NULL REFERENCES workspaces(workspace_id),
    request_id TEXT NOT NULL,
    operation TEXT NOT NULL,
    canonical_input TEXT NOT NULL,
    result_json TEXT NOT NULL,
    PRIMARY KEY (workspace_id, request_id)
);

CREATE INDEX revisions_by_notebook
ON revisions(notebook_id, created_at);
```

El esquema de laboratorio protege espacio, raíz única y pertenencia de cabecera y padre al mismo cuaderno. Activar y comprobar las claves foráneas en cada conexión antes de iniciar la transacción. Una cabecera nula solo representa el cuaderno aún sin primera revisión. Crear exclusivamente mediante el núcleo, con identidad nueva y padre igual a la cabecera leída bajo bloqueo. Prohibir reescritura de revisiones. Las claves por sí solas no garantizan linealidad, ausencia de ciclos arbitrarios ni autorización.

Los recibos contienen datos privados, sujetos al mismo control de acceso que el documento. Definir una serialización estable por versión para comparar entradas validadas y excluir secretos y metadatos de transporte. Evaluar el coste de duplicar contenido antes de estabilizar la representación. Siguen abiertos retención y supresión segura, activos, migraciones y líneas múltiples. El esquema mínimo no cubre todavía todas las tablas del producto.

## 5. Confirmación transaccional

Una confirmación documental deberá coordinar:

1. Identidad de solicitud.
2. Validación de estado esperado.
3. Inserción de revisión.
4. Actualización de la referencia vigente.
5. Registro de decisiones relacionadas.
6. Registro de consecuencias durables requeridas.
7. Confirmación.

Fragmentos de una operación coordinada por la aplicación. No ejecutar linealmente. El núcleo valida autorización, versión y pertenencia del recurso al espacio antes de devolver datos, incluso al repetir. Adquirir la escritura antes de consultar el recibo.

```sql
BEGIN IMMEDIATE;
SELECT operation, canonical_input, result_json
FROM operation_receipts
WHERE workspace_id = :workspace_id AND request_id = :request_id;
```

Si existe recibo, terminar sin escribir. Devolver el resultado original para la misma operación y entrada, o `REQUEST_ID_REUSED` ante diferencias. Solo si falta, comprobar cuaderno y cabecera antes de insertar. Distinguir cuaderno ausente de cabecera nula. Una base distinta produce `REVISION_CONFLICT` incluso en la primera escritura.

```sql
SELECT head_revision_id FROM notebooks
WHERE workspace_id = :workspace_id AND notebook_id = :notebook_id;
```

Tras validar, usar la revisión esperada como `:parent_revision_id`. En SQLite `IS` admite la primera comparación entre valores nulos.

```sql

INSERT INTO revisions (
    revision_id,
    notebook_id,
    parent_revision_id,
    content_json,
    schema_version,
    origin,
    created_at
) VALUES (
    :revision_id,
    :notebook_id,
    :parent_revision_id,
    :content_json,
    :schema_version,
    :origin,
    :created_at
);

UPDATE notebooks
SET head_revision_id = :revision_id,
    updated_at = :created_at
WHERE workspace_id = :workspace_id AND notebook_id = :notebook_id
  AND head_revision_id IS :parent_revision_id;
```

Exigir exactamente una fila actualizada antes de continuar. Revertir ante conflicto, error o cancelación previa al punto de confirmación. Escribir decisiones, procedencia de restauración y trabajos durables que correspondan en la misma transacción. Para B00, conservar el origen y la referencia restaurada en el contenido estructurado de la revisión, fuera de los bloques editables. Guardar el resultado definitivo del comando antes de cerrar.

```sql
INSERT INTO operation_receipts
    (workspace_id, request_id, operation, canonical_input, result_json)
VALUES (:workspace_id, :request_id, :operation, :canonical_input, :result_json);
COMMIT;
```

Cada sentencia requiere comprobar éxito antes de pasar a la siguiente. Si el cierre falla, revertir cuando la transacción siga abierta. Si se desconoce el desenlace tras perder la conexión, abrir de nuevo y consultar el recibo antes de reintentar con la misma solicitud. Emitir eventos y comunicar éxito solo después de confirmar. Ninguna llamada remota se mantiene dentro de la transacción.

## 6. Trabajo pendiente durable

Determinadas consecuencias podrán conservarse mediante una tabla de trabajos pendientes o una salida transaccional interna.

Ejemplos:

- Actualización de índice.
- Revisión de dependencias.
- Reconstrucción de una proyección.
- Generación de una vista previa.

Un fallo después de confirmar la revisión deberá permitir recuperar posteriormente estos trabajos.

Los consumidores deberán tolerar repeticiones pertinentes.

## 7. Relación entre archivos y base de datos

Una operación que incorpora un activo binario deberá tratar la posibilidad de interrupción entre la escritura del archivo y la confirmación del registro asociado.

Secuencia candidata:

1. Crear un archivo temporal.
2. Escribir y comprobar su contenido.
3. Preparar una ubicación administrada.
4. Publicar el archivo mediante una operación apropiada al sistema.
5. Confirmar las referencias mediante una transacción.
6. Comunicar el resultado.
7. Detectar posteriormente activos huérfanos.

Un fallo anterior a la confirmación puede producir un archivo sin referencia.

La recuperación deberá poder identificarlo sin eliminar automáticamente información todavía necesaria.

## 8. Matriz de fallos

| Momento del fallo | Resultado esperado |
|---|---|
| Antes de comenzar la escritura | Estado confirmado anterior intacto. |
| Durante la preparación | Operación incompleta identificable. |
| Durante una transacción | Recuperación conforme a las garantías de SQLite. |
| Después de confirmar | Nueva revisión recuperable. |
| Antes de responder a la interfaz | Reintento identificado sin duplicación local. |
| Después de generar un archivo | Activo potencialmente huérfano detectable. |
| Durante un trabajo derivado | Trabajo pendiente recuperable. |
| Durante una exportación | Archivo final anterior preservado cuando corresponda. |

## 9. Registro previo de escritura

Se evaluará la utilización del modo WAL de SQLite para permitir escenarios de lectura y escritura compatibles con el funcionamiento del producto.

Su adopción deberá considerar:

- Versión efectiva del motor.
- Concurrencia.
- Durabilidad.
- Crecimiento del archivo auxiliar.
- Puntos de control.
- Copias de respaldo.
- Restricciones del sistema de archivos.

La configuración deberá verificarse en el motor realmente distribuido.

Si se adopta WAL se utilizará una versión que incorpore la corrección oficial del problema de reinicio de WAL documentado por SQLite.

## 10. Respaldos

Una copia del archivo principal de una base de datos abierta puede resultar insuficiente para obtener un respaldo consistente, especialmente cuando existen archivos auxiliares pendientes.

[LAB-11](../../07_VERIFICATION/LAB10_12_RESULTS.md) utiliza la API de respaldo de SQLite para generar una instantánea. El formato `.umf` incluye una cabecera de versión, la suma SHA-256 del contenido y la base. Las figuras administradas están en la base. La suma detecta daños accidentales. Esta versión admite únicamente copias de confianza y carece de cifrado.

El respaldo integral deberá incorporar también los materiales externos administrados y un manifiesto que permita identificar su correspondencia.

## 11. Restauración

Una restauración deberá poder realizarse inicialmente sobre un directorio independiente.

Procedimiento:

1. Identificar el respaldo.
2. Examinar su versión.
3. Preparar una ubicación de restauración.
4. Recuperar la información estructurada.
5. Recuperar activos incluidos.
6. Verificar referencias e integridad.
7. Abrir el espacio restaurado.
8. Comunicar recursos ausentes.
9. Permitir la sustitución del espacio anterior únicamente mediante una decisión apropiada.

En 0.7.0 se comprueban esquema 6, integridad, claves foráneas y referencias a figuras en revisiones y borradores en una ubicación temporal. Las figuras ausentes impiden la publicación. Las sobrantes se cuentan y conservan. El destino es un directorio nuevo dentro de `recovered`. La aplicación puede abrirlo en un proceso independiente sin sustituir el original. No se implementó el paso 9.

La protección de borradores compara en la transacción tanto la revisión base como la generación persistida. El envío de una revisión solo retira el borrador correspondiente. La última edición pendiente de confirmación por SQLite puede perderse en una interrupción.

## 12. Migraciones

Cada migración deberá identificar:

- Versión de origen.
- Versión de destino.
- Transformaciones.
- Condiciones previas.
- Riesgos.
- Procedimiento de recuperación.
- Verificaciones.

Una aplicación que encuentre un esquema posterior incompatible deberá evitar operaciones que puedan destruir información.

Podrá ofrecer un modo de consulta limitado cuando sea posible.

## 13. Escalabilidad histórica

Se medirá el crecimiento asociado a:

- Cantidad de cuadernos.
- Tamaño medio.
- Frecuencia de revisiones.
- Porcentaje de bloques modificados.
- Cantidad de relaciones.
- Volumen multimedia.
- Número de índices.

Una estimación elemental del coste de conservar estados completos es:

\[
S \approx \sum_{i=1}^{n} s_i
\]

Donde \(s_i\) representa el tamaño de cada revisión.

Un cuaderno de 100 KB con 1 000 revisiones completas produciría aproximadamente 100 MB de contenido antes de considerar otros costes o mecanismos de reducción.

La conveniencia de introducir compresión, reutilización o almacenamiento incremental deberá evaluarse utilizando cargas representativas.

## 14. Criterios de aceptación

- Interrumpir una escritura antes de confirmar.
- Interrumpir después de confirmar.
- Simular falta de espacio.
- Repetir una operación.
- Abrir una revisión anterior.
- Restaurar desde otra ubicación.
- Comprobar referencias históricas.
- Ejecutar una migración sobre una copia.
- Intentar abrir un esquema incompatible.
- Conservar materiales cuando una integración externa falle.

## 15. Referencias técnicas

- https://www.sqlite.org/lang_transaction.html
- https://www.sqlite.org/foreignkeys.html
- https://www.sqlite.org/wal.html
- https://www.sqlite.org/backup.html

<!-- FIN DE ARCHIVO 03_ARCHITECTURE/infrastructure/PERSISTENCE_ARCHITECTURE.md -->
