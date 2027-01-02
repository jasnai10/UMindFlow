# Preparación del entorno de ingeniería

Fecha de referencia 2026-12-22. Ubuntu 24.04.5 LTS, x86_64, Wayland y DISPLAY disponible. Este registro conserva la preparación inicial y la comprobación posterior del entorno. El bloqueo de compilación nativa quedó resuelto. Consultar los [resultados de B00](../07_VERIFICATION/B00_RESULTS.md).

## Protección documental

Ubicación privada persistente, externa a ambos repositorios:

```text
/home/jleon/.local/share/umindflow-private-backups/2026-12-22-engineering/
```

- `pre-reconciliation/` conserva el respaldo original de 74 archivos, inventario SHA-256, archivo comprimido y copia extraída. Se volvió a verificar el inventario.
- `post-reconciliation.tar.gz` y `post-reconciliation/` conservan 82 archivos del estado posterior, incluidos el material no versionado y las instrucciones iniciales de implementación. Se verificó el archivo comprimido y se compararon los 82 archivos extraídos con sus originales.
- `implementation-gitfile` conserva el archivo vacío que impedía reconocer el repositorio anidado. `archives.sha256` permite comprobar el comprimido posterior y dicho archivo.

El directorio de respaldo tiene permisos 700. Para recuperar, extraer la copia correspondiente en otro directorio privado vacío, verificar el inventario y comparar antes de sustituir documentos. Las dos copias permanecen recuperables.

## Git

Estado inicial de la raíz documental: rama master sin commits ordinarios ni remotos, cuatro entradas en el índice y documentos sin seguimiento. El archivo `implementation/.git` era regular, vacío y carecía de destino gitdir. No existían `.git/worktrees` ni `.git/modules` asociados a la implementación. Se respaldó el marcador y se inicializó un repositorio independiente en main. Se comprobó la raíz de ambos repositorios, su exclusión mutua y los destinos ignorados.

La política de exclusión raíz mantiene `/implementation/` y excluye configuraciones locales, credenciales y artefactos. El repositorio independiente conserva solo instrucciones para sus consumidores, contratos, código y lockfiles. Se revisaron las rutas de ambos inventarios y patrones de claves privadas, tokens comunes y URL con credenciales. La revisión no sustituye la revisión individual de secretos antes de compartir en el futuro.

Commit inicial de implementación `41e337442713077ebc15c3e8994964677ad3d9dd` (31 archivos). La línea base documental se registra mediante el commit local que incorpora este informe. Ambos repositorios permanecen locales, sin remotos.

## Herramientas y dependencias

Rust y Cargo 1.98.1, rustfmt 1.9.0, Clippy 0.1.98, Node 24.13.1 y npm 11.8.0. Se utiliza npm como gestor de trabajo porque ya está instalado y permite fijar dependencias. Se crearon Cargo.lock y package-lock.json desde los registros oficiales de crates.io y npm. React 19.3.1, TypeScript 5.9.3, Vite 7.3.8 y Tauri 2.13.1. SQLite se integra mediante rusqlite 0.44.0 y el motor efectivo 3.55.0. Se cambió desde 0.37.0 y SQLite 3.50.2 para preparar un motor que incorpore la [corrección de WAL](https://sqlite.org/wal.html#the_wal_reset_bug). El diario y la durabilidad se comprobarán después.

No se instaló ningún paquete global ni se actualizó el sistema. El intento autorizado `sudo -n apt-get update` devolvió que se requiere contraseña. Desde una terminal del equipo con sudo, ejecutar los [prerrequisitos oficiales](https://v2.tauri.app/start/prerequisites/#linux):

```bash
sudo apt update
sudo apt install libwebkit2gtk-4.1-dev libxdo-dev libssl-dev libayatana-appindicator3-dev librsvg2-dev
```

Estos paquetes se identificaron como ausentes. Verificar sus dependencias transitivas con pkg-config tras la instalación.

## Registro de comprobaciones de la preparación inicial

| Comando o procedimiento | Resultado observado |
|---|---|
| `git rev-parse --show-toplevel` en ambas raíces | Correcto tras inicialización independiente |
| `git check-ignore` sobre implementación y artefactos | Exclusión comprobada |
| `npm install --no-audit --no-fund --registry=https://registry.npmjs.org/` | 87 paquetes locales instalados |
| `cargo test -- --nocapture` | Dependencias resueltas, pruebas de contratos y SQLite en memoria superadas |
| `cargo fmt --all --check` | Correcto |
| `cargo check --locked --offline` | Compilación de los miembros predeterminados de contratos y almacenamiento correcta |
| `cargo clippy --locked --offline --all-targets -- -D warnings` | Correcto en esos miembros |
| `cargo test --locked --offline -- --nocapture` | Dos pruebas superadas, incluidas 30 muestras compartidas y SQLite 3.55.0 |
| `npm run contracts:generate`, `npm run contracts:check` | Tipos generados y comparación correcta después de unificar formato |
| `npm run format:check` | Correcto |
| `npm ci --offline --no-audit --no-fund` | Reinstalación de 87 paquetes desde lockfile y caché correcta |
| `npm test` | 30 muestras superadas (23 válidas, 7 inválidas) |
| `npm run build` | TypeScript estricto y construcción Vite correctos |
| `npm run tauri build -- --debug --no-bundle` | Falló en compilación nativa por libsoup-3.0 y javascriptcoregtk-4.1 ausentes |
| Apertura de ventana de escritorio | Pendiente de construcción nativa |

Los contratos se validan desde una fuente principal JSON Schema draft-07 en `implementation/contracts/schemas/b00.schema.json`. Los tipos TypeScript se generan a partir de esa fuente y Rust comprueba la misma forma estructural con jsonschema. En esta primera etapa aún no se habían ejecutado las pruebas funcionales.

## Reanudación y verificación posterior

Al reanudar, `pkg-config` encontró GTK 3.24.41, WebKitGTK y JavaScriptCoreGTK 2.52.6 y libsoup 3.4.4. Se verificó el workspace completo y se construyeron el ejecutable instrumentado y el paquete de producción experimental. El recorrido de ventana se ejecutó en Xvfb. El paquete se instaló y reabrió en un contenedor nuevo de Ubuntu 24.04 sin red. El sistema anfitrión quedó sin instalación del paquete.

En el repositorio de implementación, `docs/DEVELOPMENT.md` detalla los comandos y las ubicaciones de datos. Las copias de seguridad descritas arriba corresponden a la reconciliación inicial. Los cambios locales posteriores requieren conservar también los archivos nuevos de ambos árboles.

## Paso al editor 0.2.0

El [ensayo de LAB-03](../07_VERIFICATION/LAB03_RESULTS.md) añadió KaTeX 0.19.1 como dependencia local. El paquete y el ejecutable extraído se encuentran en `implementation/target/lab03/`. Guardar y cerrar B00 antes de la primera apertura. Dentro del directorio de datos de `org.umindflow.desktop`, la aplicación crea `lab03/lab.sqlite` a partir de `b00/lab.sqlite` si existe el origen y falta el destino. Los historiales posteriores son independientes. Conservar ambos directorios y evitar reemplazar manualmente la base de una versión con la de la otra.

## Paso a 0.3.0

El [ensayo de LAB-04 y LAB-05](../07_VERIFICATION/LAB04_05_RESULTS.md) utiliza `implementation/target/lab05/`. Guardar y cerrar 0.2.0 antes de abrir el nuevo ejecutable. Si falta `lab05/lab.sqlite`, el proceso toma como origen `lab03/lab.sqlite` y, si falta, busca `b00/lab.sqlite`. La copia usa la API de SQLite. En el destino se aplica la migración transaccional a SQL v2. El espacio anterior conserva el original y no recibe modificaciones posteriores de 0.3.0. El paquete solo se instaló dentro de contenedores aislados.

## Paso a 0.4.0

El [ensayo de LAB-06 y LAB-07](../07_VERIFICATION/LAB06_07_RESULTS.md) emplea `implementation/target/lab07/`. Guardar y cerrar la versión anterior antes de arrancar. Si falta `lab07/lab.sqlite`, la aplicación busca por orden `lab05/`, `lab03/` y `b00/` para copiar la base disponible. Solo se migra la copia a SQL v3. Los espacios dejan de sincronizarse después de ese primer arranque.

El cuaderno, las revisiones, el mapa y las pruebas deterministas funcionan sin claves y sin modelos locales. La conexión remota es opcional. El laboratorio lee únicamente variables de entorno del proveedor seleccionado para enviar la consulta. Las instrucciones de prueba están en `implementation/docs/DEVELOPMENT.md`. No incrustar claves en los binarios ni publicar datos sintéticos mezclados con información personal.

## Paso a 0.5.0

Guardar la edición en curso y cerrar 0.4.0. Desde la raíz documental se puede ejecutar `./implementation/target/studio/umf-desktop`. El [informe de verificación](../07_VERIFICATION/STUDIO_RESULTS.md) identifica también el paquete Ubuntu amd64. El binario crea `studio/lab.sqlite` en el directorio de datos de la aplicación. Si falta, intenta copiar una base de LAB-07, LAB-05, LAB-03 o B00 por ese orden. Después de la primera apertura cada versión conserva sus propias modificaciones. No alternar entre ellas esperando sincronización.

La composición se probó con Typst 0.15.1 y Poppler 24.02.0 del equipo. Se buscan `/usr/bin/typst`, `/usr/local/bin/typst` o `~/.local/bin/typst` y `/usr/bin/pdfinfo`, `/usr/bin/pdftoppm`. Estas herramientas no se incluyen en el paquete. La edición, el historial y las operaciones de Markdown siguen disponibles sin componer un libro. La IA remota sigue siendo opcional. Mantener las credenciales personales fuera del repositorio y del cliente distribuido.


## Paso a 0.6.0

Guardar las revisiones pendientes y cerrar 0.5.0. Desde la raíz documental ejecutar `./implementation/target/lab09/umf-desktop`. Si falta `lab09/lab.sqlite`, se busca la primera base existente en `studio/`, `lab07/`, `lab05/`, `lab03/` y `b00/`. El destino migra a SQL v5. El historial nuevo es independiente y abrir la versión anterior no lo incorpora. Evitar reemplazar o combinar los archivos a mano. La copia inicial no sustituye la recuperación independiente de LAB-11. El [informe del corte](../07_VERIFICATION/LAB08_09_RESULTS.md) identifica el paquete, las capturas sintéticas y los recorridos.

El [retiro de GPT-5 mini](https://developers.openai.com/api/docs/deprecations) afecta a la configuración de 0.5.0. El corte 0.6.0 utiliza [GPT-5.4 nano](https://developers.openai.com/api/docs/models/gpt-5.4-nano) para fragmentos breves. No hay reenvío automático, cambio automático de proveedor ni credenciales incluidas. La actividad local y sus pistas no requieren clave. Las consultas remotas siguen sujetas a autorización individual y a las condiciones del proveedor.

## Paso a 0.7.0

Desde la raíz documental, con la aplicación anterior cerrada y las revisiones guardadas, ejecutar `./implementation/target/lab12/umf-desktop`. Si falta `lab12/lab.sqlite`, se intenta primero una copia cerrada de `lab09/lab.sqlite` y después los orígenes anteriores de 0.6.0. El espacio nuevo migra a SQL v6. Conservar el anterior. Abrir 0.6.0 después de la transición no sincroniza sus cambios.

Para solicitar IA externa de forma opcional, configurar únicamente el proveedor elegido conforme a la guía `implementation/docs/DEVELOPMENT.md`. El adaptador de OpenAI solicita `gpt-5.4-mini`. La [prueba registrada](../07_VERIFICATION/LAB10_12_RESULTS.md) utilizó una sola propuesta sintética con autorización. Se mantienen el límite del fragmento, la decisión de enviar y el control manual de la propuesta. No se necesitan claves para estudiar ni restaurar.

En **Copias y recuperación**, guardar el archivo `.umf` en Descargas, revisar el resumen y conservarlo en un lugar seguro. La copia carece de cifrado y autenticación. Contiene el contenido académico, las consultas y sus fragmentos. Utilizar solo archivos de confianza. Para recuperar, colocar la copia en Descargas con su nombre original, actualizar la lista y restaurar. El espacio se crea bajo `recovered/<uuid>/` en el directorio de datos. Una nueva ventana permite inspeccionarlo. Si se rechaza una copia dañada, conservar el original y buscar una copia anterior. La aplicación mantiene las figuras sin referencia.

## Paso a 0.8.0

Con las revisiones guardadas y las versiones anteriores cerradas, ejecutar `./implementation/target/writer/umf-desktop` desde la raíz documental. La primera apertura crea `writer/lab.sqlite` a partir de `lab12/lab.sqlite` si existe, o del espacio anterior disponible. La aplicación original y su copia evolucionan por separado. Se mantiene el mismo mecanismo de recuperación por archivo.

Para el proyecto paginado se necesitan Typst y Poppler locales. La lectura estructural de LaTeX permite preparar fuentes para una distribución TeX externa. La carpeta de proyecto incluye los medios originales completos, incluso si en el cuaderno se reproduce solo un intervalo. Revisarla antes de compartirla. La copia privada incluye los medios y el historial. No está cifrada.

## Paso a 0.9.0

Guardar las revisiones y cerrar la versión anterior. Desde la raíz documental, iniciar `./implementation/target/library/umf-desktop`. El [registro de verificación](../07_VERIFICATION/LIBRARY_RESULTS.md) identifica también el paquete para Ubuntu. La instalación en contenedor es independiente del escritorio personal.

La primera apertura crea `library/lab.sqlite` en el directorio de datos de U-MindFlow. Si existe `writer/lab.sqlite` se copia desde allí. A falta de esa base se busca en los espacios previos. Comprobar el último cuaderno y el historial antes de continuar. Las dos bases conservan cambios independientes desde la copia. No intercambiar manualmente sus archivos. Las copias de recuperación siguen sin cifrado.

Para comprobar Typst abrir **Código fuente**, crear un archivo en una carpeta y elegir **Incluir en main**. Esperar a que termine la composición y usar **PDF ↓** para obtener ese resultado. **Libro y PDF** aplica la plantilla de lectura a los bloques del cuaderno. La exportación del proyecto incluye archivos auxiliares aunque no se hayan usado en la página. Revisarlos antes de compartir. Los cambios posteriores en esa carpeta exportada quedan fuera del cuaderno.

## Paso a 0.10.0

Guardar las revisiones de 0.9.0 y cerrar la aplicación. Desde la raíz documental, ejecutar `./implementation/target/folio/umf-desktop`. El [registro de la versión](../07_VERIFICATION/FOLIO_RESULTS.md) identifica el paquete Ubuntu y su ejecutable. Las pruebas de instalación se realizaron en contenedores separados del equipo personal.

Si aún no existe `folio/lab.sqlite`, la primera apertura copia `library/lab.sqlite` o, en su ausencia, la primera base compatible anterior. Los cambios posteriores en una versión no se sincronizan con la otra. Verificar el último cuaderno, los archivos y el historial. No sustituir manualmente bases ni combinar los cuadernos anteriores de manera automática. La copia de recuperación del espacio contiene datos privados sin cifrar.

Usar **+** en un cuaderno para crear una división y **Nuevo cuaderno** para tener historiales separados. **Guardar revisión** registra todas las divisiones. Las plantillas, la vista de páginas y el proyecto que se publica pertenecen solo a la división visible. Para una copia completa usar **Copias y recuperación**.

## Paso a 0.10.1

Guardar los cambios y cerrar la aplicación anterior. Ejecutar `./implementation/target/tree/umf-desktop` desde la raíz documental. Los [resultados de 0.10.1](../07_VERIFICATION/TREE_RESULTS.md) identifican el paquete y las pruebas. Al pasar desde 0.10.0 se sigue trabajando en `folio/lab.sqlite`. Al pasar directamente desde 0.9.0 la primera apertura sin `folio/lab.sqlite` sigue el procedimiento de copia anterior.

Comprobar el recuento de cuadernos. La flecha de cada libro permite consultar sus divisiones. Pulsar una de ellas abre su texto y su índice. Una carpeta con el nombre del curso puede agrupar varios libros de versiones anteriores. Cada uno mantiene su historial. El botón **+** del libro crea una división dentro de él.

## Paso a 0.11.0

Guardar el trabajo y cerrar la aplicación anterior. Desde la raíz documental ejecutar `./implementation/target/shelves/umf-desktop`. La primera apertura crea `shelves/lab.sqlite` a partir de una copia del espacio `folio` si existe, o del primer espacio anterior compatible. La versión anterior y la nueva mantienen cambios independientes después de esa copia. Ver [resultados y artefactos](../07_VERIFICATION/FOLDERS_RESULTS.md).

Comprobar el recuento de libros y abrir los cuadernos utilizados recientemente. Se mantienen como carpetas las agrupaciones inequívocas con varios cuadernos, excluyendo los libros con varias clasificaciones activas. Los demás libros aparecen en el primer nivel. Sus vínculos académicos permanecen en el mapa.

Para colocar la carpeta existente «Electromagnetismo» en «Física», crear «Física» en el primer nivel. En la fila de la carpeta «Electromagnetismo» abrir **•••**, elegir «Física» en **Dentro de** y guardar. Si un libro tiene el mismo nombre, el lápiz junto al título del editor permite renombrarlo de manera independiente.

## Paso a 0.12.0

Guardar el trabajo y cerrar la aplicación anterior. Desde la raíz documental ejecutar `./implementation/target/shelves-v2/umf-desktop`. Cuando falta `shelves-v2/lab.sqlite`, la aplicación copia el espacio `shelves` de 0.11.0 si existe o busca el anterior en el orden indicado en el [estado del proyecto](../00_GOVERNANCE/PROJECT_STATE.md). La base original se conserva. Las modificaciones posteriores en la versión anterior no se sincronizan con la nueva. Ver [resultados y artefactos](../07_VERIFICATION/TRASH_RESULTS.md).

Para anidar «Electromagnetismo» en «Física», arrastrar el nombre de la carpeta a la fila «Física» o usar **••• → Mover a…**. Al mantener el puntero sobre un destino cerrado se despliega el contenido. **Sin carpeta** en la cabecera permite devolver el elemento al primer nivel.

Para recuperar una eliminación, abrir **Papelera** en la biblioteca. Elegir la entrada por nombre, fecha y contenido. Comprobar el destino y pulsar **Restaurar carpeta** o **Restaurar cuaderno**. Si falta la ubicación de origen se ofrece el primer nivel. Los elementos que se retiraron por separado tienen entradas propias. Las copias del espacio incluyen la papelera. Esta versión conserva los datos retirados en disco.

## Paso a 0.13.3

Guardar el trabajo y cerrar la ventana anterior. Desde la raíz documental ejecutar `./implementation/target/layout/umf-desktop`. El [informe de verificación](../07_VERIFICATION/LAYOUT_RESULTS.md) identifica el paquete y las capturas de ejemplo.

La versión 0.13.3 abre la misma base `shelves-v2/lab.sqlite` que 0.12.0, 0.13.0, 0.13.1 y 0.13.2. No se crea una biblioteca independiente al cambiar de ejecutable. Conviene conservar una copia del espacio antes de alternar versiones. El tema y la distribución de los paneles se recuerdan en el escritorio. Un doble clic o Intro en un separador restablece su posición. La vista y el zoom se recuerdan localmente por cuaderno y división. Las consultas remotas siguen requiriendo una credencial disponible en el proceso y autorización para cada envío.

## Paso a 0.14.1

Guardar la revisión y cerrar el proceso anterior. La biblioteca de 0.14.0 se abre en el mismo espacio `shelves-v3` sin migración SQL. Evitar alternar versiones porque 0.14.0 no reconoce los borradores con eliminación de secciones o movimientos entre ellas. Desde versiones anteriores sigue vigente la copia indicada abajo.

Desde la raíz documental se ejecuta `./implementation/target/typography/umf-desktop`. Para comprobar el paquete, la galería y sus límites consultar el [informe](../07_VERIFICATION/TYPOGRAPHY_RESULTS.md). La composición del proyecto Typst utiliza las familias Noto Serif y Lato de las carpetas del sistema de Ubuntu cuando existen. Si faltan puede variar la distribución de líneas.

## Paso a 0.14.0

Guardar el trabajo, conservar una copia y cerrar la versión anterior. Desde la raíz documental ejecutar `./implementation/target/styles/umf-desktop`. Ver la identificación del [ejecutable y su paquete](../07_VERIFICATION/STYLE_RESULTS.md).

En el primer arranque, si falta `shelves-v3/lab.sqlite`, se busca una biblioteca local cerrada dando prioridad a `shelves-v2`. El origen se elige por versión del directorio y se conserva. La copia necesita espacio libre y soporte para enlaces físicos. Comprobar que se vean los cuadernos y revisiones esperados antes de continuar. Las dos bibliotecas evolucionan por separado. Volver a 0.13.3 abre el estado anterior, sin las escrituras de 0.14.0. Los espacios recuperados mantienen una ruta compartida. Después de editar una recuperación con 0.14.0, abrirla con esa versión para que pueda leer los estilos y borradores nuevos.
