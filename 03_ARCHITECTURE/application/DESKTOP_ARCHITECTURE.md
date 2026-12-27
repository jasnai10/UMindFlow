<!-- INICIO DE ARCHIVO 03_ARCHITECTURE/application/DESKTOP_ARCHITECTURE.md -->

# Arquitectura de escritorio

## 1. Propósito

La aplicación de escritorio deberá proporcionar un entorno de trabajo que pueda utilizarse durante sesiones prolongadas, mantenga información personal en el dispositivo y permita acceder a capacidades remotas cuando estén disponibles.

## 2. Modelo de ejecución

La aplicación utilizará inicialmente Tauri 2.

Se distinguirán las siguientes responsabilidades de ejecución.

### WebView

Ejecuta la interfaz React.

Gestiona presentación, interacción, edición y estado visual.

### Proceso central

Coordina el ciclo de vida de la aplicación, las operaciones de sistema, el acceso a almacenamiento y los casos de uso.

### Trabajos internos

Las operaciones prolongadas podrán utilizar tareas asíncronas o trabajadores específicos.

### Procesos especializados futuros

Determinadas herramientas, compiladores y procesadores podrán ejecutarse de manera aislada cuando sus necesidades lo justifiquen.

## 3. Inicio

La secuencia inicial propuesta comprende:

1. Inicializar la configuración mínima.
2. Determinar los directorios administrados.
3. Identificar el espacio seleccionado.
4. Abrir el almacenamiento.
5. Comprobar su versión y compatibilidad.
6. Aplicar las migraciones pertinentes cuando sea seguro.
7. Comprobar el último estado confirmado.
8. Identificar operaciones interrumpidas.
9. Inicializar los adaptadores disponibles.
10. Comunicar a la interfaz el estado de apertura.
11. Recuperar el último contexto utilizable.

La inicialización de un proveedor externo no deberá bloquear la apertura ordinaria del archivo personal.

## 4. Ciclo de vida

```mermaid
stateDiagram-v2
    [*] --> Starting
    Starting --> Ready
    Starting --> Recovery
    Recovery --> Ready
    Recovery --> ReadOnly
    Ready --> Closing
    Ready --> Background
    Background --> Ready
    ReadOnly --> Closing
    Closing --> Closed
    Closed --> [*]
```

La conectividad y la disponibilidad de IA se modelarán como propiedades adicionales.

Una aplicación puede encontrarse preparada para su utilización local mientras determinados servicios remotos permanecen indisponibles.

## 5. Directorios

Se utilizarán directorios apropiados para cada sistema operativo.

El espacio personal administrado podrá adoptar una organización lógica semejante a la siguiente.

```text
workspace/
├── workspace.json
├── data/
│   └── knowledge.db
├── assets/
├── cache/
├── backups/
├── exports/
└── temp/
```

La base de datos conservará la autoridad sobre la información estructurada.

Los archivos originales y materiales binarios se administrarán mediante referencias explícitas.

La caché deberá poder reconstruirse dentro de las capacidades correspondientes.

La ubicación de respaldos externos deberá poder diferenciarse del directorio principal para proteger frente a pérdidas del dispositivo.

## 6. Guardado

Se distinguirán tres estados.

| Estado | Significado |
|---|---|
| Modificado | Existen cambios en memoria. |
| Borrador protegido | Existe una copia recuperable del trabajo en curso. |
| Revisión confirmada | Existe un estado histórico confirmado. |

La política inicial podrá realizar guardados de borradores después de períodos breves de inactividad.

La frecuencia definitiva se establecerá mediante pruebas de rendimiento y recuperación.

La interfaz deberá indicar cuándo persisten cambios todavía no protegidos.

## 7. Cierre ordinario

Antes de cerrar la aplicación se examinarán:

- Borradores pendientes.
- Operaciones de escritura.
- Confirmaciones de integración.
- Tareas remotas.
- Procesamientos locales.
- Recursos abiertos.

Cuando exista trabajo sin proteger se intentará conservarlo o se comunicará la situación antes de una pérdida evitable.

Las tareas externas podrán cancelarse, finalizar o conservar una referencia pendiente según su naturaleza.

## 8. Cierre inesperado

Al reiniciar, el sistema deberá distinguir:

- Última revisión confirmada.
- Borrador recuperable.
- Operación iniciada sin confirmación.
- Trabajo remoto pendiente.
- Archivo temporal.
- Consecuencia pendiente de procesar.

La recuperación de un borrador deberá evitar presentar contenido incompleto como una revisión confirmada.

## 9. Ventanas y concurrencia

La primera implementación podrá utilizar una única ventana principal.

Si se incorporan varias ventanas, todas deberán utilizar la misma autoridad de operaciones del espacio activo.

Una ventana no deberá asumir que la revisión que mantiene en memoria continúa vigente indefinidamente.

Los comandos de modificación deberán indicar la revisión esperada cuando corresponda.

## 10. Instancias simultáneas

La primera implementación deberá evitar que dos instancias independientes modifiquen el mismo espacio personal sin coordinación.

Se podrá utilizar un bloqueo de espacio o política de instancia única, junto con comprobaciones transaccionales de vigencia.

La existencia de un bloqueo técnico no sustituirá los controles de revisión.

## 11. Portapapeles y archivos externos

La incorporación de contenido mediante portapapeles deberá diferenciar:

- Texto.
- Markdown.
- HTML.
- Imágenes.
- Fragmentos de código.
- Formatos desconocidos.

El contenido incorporado se procesará como datos.

Las operaciones de apertura, exportación y selección de archivos deberán utilizar permisos delimitados.

## 12. Actualización

Una actualización futura deberá considerar:

- Compatibilidad del esquema.
- Existencia de respaldos.
- Versión mínima admitida.
- Integridad del paquete distribuido.
- Recuperación ante migraciones incompletas.
- Comunicación de cambios relevantes.

La actualización del ejecutable y la migración del archivo personal constituyen operaciones diferenciadas.

## 13. Plataformas iniciales

Se propone seleccionar un sistema operativo principal para la primera entrega, condicionado a los dispositivos reales del equipo y de demostración.

Windows constituye una opción inicial razonable para distribución universitaria.

Linux deberá considerarse desde el laboratorio técnico si el equipo lo utiliza como entorno principal de desarrollo.

La compatibilidad con un sistema operativo solo se declarará una vez que la aplicación haya sido construida y verificada en él.

## 14. Laboratorio técnico B00

Antes de desarrollar el editor definitivo se realizará un prototipo que permita:

1. Abrir una ventana.
2. Ejecutar una operación Rust desde TypeScript.
3. Crear un archivo de datos local.
4. Guardar tres revisiones.
5. Recuperar una revisión anterior.
6. Consultar la información mediante una herramienta independiente.
7. Cerrar y abrir la aplicación.
8. Simular un fallo de escritura.
9. Construir una distribución ejecutable.

Aplicar también el [protocolo completo de B00](../../07_VERIFICATION/README.md) para traslados, cancelaciones, conflictos y pruebas adversas. La inspección externa puede realizarse con cualquier lector independiente compatible y en modo de solo lectura.

El laboratorio deberá proporcionar información sobre el entorno, las dificultades de instalación y el comportamiento de los mecanismos seleccionados.

<!-- FIN DE ARCHIVO 03_ARCHITECTURE/application/DESKTOP_ARCHITECTURE.md -->