<!-- INICIO DE ARCHIVO 03_ARCHITECTURE/ARCHITECTURE_OVERVIEW.md -->

# Descripción general de la arquitectura

| Campo | Valor |
|---|---|
| Identificador | `UMF-ARCHITECTURE` |
| Versión | 0.1 |
| Estado | `PROPOSED` |
| Referencias | A05, A07, A08, A09, A10, A12 y A13 |

## 1. Problema arquitectónico

U-MindFlow debe combinar actividades que introducen necesidades tecnológicas considerablemente diferentes.

El estudiante necesita escribir y modificar documentos con una respuesta inmediata.

El sistema debe conservar años de revisiones y permitir recuperar estados anteriores.

La organización del conocimiento requiere relaciones y perspectivas que pueden crecer considerablemente.

Las intervenciones de inteligencia artificial pueden depender de infraestructura remota.

Los instrumentos de evaluación pueden cambiar con el tiempo.

Las futuras actividades de colaboración requerirán resolver permisos, sincronización y conflictos.

Una arquitectura que trate todas estas responsabilidades de manera idéntica introducirá compromisos difíciles de justificar.

## 2. Estrategia general

Se propone una arquitectura híbrida con prioridad local.

El sistema estará constituido inicialmente por:

1. Una aplicación de escritorio.
2. Una interfaz de usuario basada en tecnologías web.
3. Un núcleo de dominio implementado en Rust.
4. Una capa de coordinación de casos de uso.
5. Una infraestructura de persistencia local.
6. Adaptadores para herramientas y servicios externos.
7. Una pasarela remota reducida cuando resulte necesaria para el procesamiento de IA.

La aplicación deberá conservar utilidad cuando se encuentre desconectada.

Los servicios remotos ampliarán las capacidades disponibles en las circunstancias correspondientes.

## 3. Estilos arquitectónicos

### 3.1. Prioridad local

Los materiales personales creados en el dispositivo se conservarán inicialmente bajo control de la aplicación local y del estudiante.

Las operaciones fundamentales comprenderán:

- Apertura.
- Creación.
- Edición.
- Guardado.
- Consulta de revisiones.
- Comparación.
- Organización.
- Consulta de evidencias existentes.
- Exportación básica.

La indisponibilidad de servicios externos deberá afectar únicamente a las capacidades que realmente dependan de ellos.

### 3.2. Núcleo modular

Las responsabilidades locales se organizarán mediante módulos con límites explícitos.

Los módulos podrán compartir un despliegue y determinados mecanismos de infraestructura.

Cada responsabilidad conservará una autoridad identificable sobre sus reglas y operaciones.

### 3.3. Orientación al dominio

La arquitectura utilizará los conceptos del producto para organizar responsabilidades.

Las entidades de almacenamiento, los componentes visuales y las respuestas de los proveedores deberán interpretarse mediante el modelo de dominio aplicable.

### 3.4. Puertos y adaptadores

El dominio y los casos de uso definirán qué operaciones necesitan del exterior.

Las herramientas concretas implementarán esas operaciones mediante adaptadores.

Este mecanismo se aplicará especialmente a:

- Persistencia.
- Inteligencia artificial.
- Sistema de archivos.
- Procesamiento de documentos.
- Exportación.
- Evaluación especializada.
- Identidad y tiempo.
- Búsqueda.

### 3.5. Comunicación mediante acontecimientos

Los acontecimientos importantes podrán desencadenar actividades posteriores.

Una revisión confirmada puede requerir:

- Actualizar un índice.
- Revisar relaciones.
- Invalidar una representación derivada.
- Identificar materiales relacionados.
- Actualizar una línea temporal.

Las consecuencias que puedan realizarse después de confirmar la operación principal podrán procesarse de manera asíncrona.

### 3.6. Separación selectiva de escritura y lectura

Las operaciones que cambian la información deberán aplicar las reglas e invariantes correspondientes.

Las consultas podrán utilizar representaciones adaptadas a su finalidad.

La vista general de un grafo, el historial y una búsqueda pueden utilizar estructuras de lectura diferentes sin alterar el significado de la información principal.

La primera implementación podrá resolver la mayoría de las consultas directamente mediante SQLite.

### 3.7. Distribución selectiva

Una responsabilidad podrá extraerse a un proceso o servicio independiente cuando existan razones relacionadas con aislamiento, seguridad, escalabilidad, recursos, mantenimiento o disponibilidad.

La distribución deberá justificarse mediante necesidades observables.

## 4. Diagrama de contexto

```mermaid
flowchart TD
    Student["Estudiante"]
    Desktop["Aplicación U-MindFlow"]
    Local["Archivo personal"]
    AI["Proveedor de IA"]
    Gateway["Pasarela de IA"]
    Resources["Materiales externos"]
    Science["Herramientas científicas"]
    Remote["Servicios futuros"]

    Student --> Desktop
    Desktop --> Local
    Desktop --> Resources
    Desktop -.->|Credenciales administradas| Gateway
    Gateway -.-> AI
    Desktop -.-> Science
    Desktop -.-> Remote
```

## 5. Contenedores iniciales

| Contenedor | Responsabilidad |
|---|---|
| Desktop WebView | Presentación, edición e interacción. |
| Desktop Core | Coordinación de operaciones y acceso autorizado al sistema operativo. |
| Domain Core | Reglas de conocimiento, documentos, revisiones y aprendizaje. |
| Local Database | Persistencia transaccional estructurada. |
| Local Asset Store | Materiales binarios y archivos administrados. |
| AI Gateway | Intermediación de solicitudes remotas cuando corresponda. |
| AI Provider | Procesamiento automático externo. |

La separación entre Desktop Core y Domain Core representa inicialmente un límite lógico dentro de la aplicación Rust.

## 6. Distribución de autoridad

| Información | Autoridad principal |
|---|---|
| Documento personal | Núcleo documental local. |
| Revisión confirmada | Versioning, con almacenamiento como adaptador. |
| Organización personal | Contexto de organización. |
| Relación aceptada | Contexto de conocimiento y relaciones. |
| Representación visual | Proyección de lectura correspondiente. |
| Propuesta de IA | Assistance conserva procedencia y resultado. Versioning decide la aplicación documental según la selección del estudiante. |
| Intento del estudiante | Contexto de actividades. |
| Valoración | Assessment registra la interpretación y el instrumento identificado. |
| Archivo importado | Copia o referencia definida durante la incorporación. |
| Credenciales de servicio del proyecto | Infraestructura remota autorizada. |
| Datos derivados | Mecanismo de proyección reconstruible. |

## 7. Flujo principal

Una modificación propuesta por inteligencia artificial atravesará las siguientes responsabilidades.

1. La interfaz identifica el contenido seleccionado.
2. El caso de uso recupera una revisión de referencia.
3. Se construye un contexto autorizado.
4. Un adaptador solicita una intervención.
5. El resultado se transforma en una propuesta interna.
6. El estudiante examina las modificaciones.
7. El motor de versionado valida la propuesta seleccionada.
8. La unidad de trabajo registra revisión, decisiones, recibo y trabajos derivados necesarios.
9. Tras confirmar se pueden consultar consecuencias candidatas. Solo una decisión explícita registra un pendiente de revisión.
10. La interfaz presenta el resultado confirmado.
11. Las proyecciones correspondientes se actualizan.

Cada paso deberá conservar su responsabilidad y sus condiciones de fallo.

## 8. Vista de dependencias internas

```mermaid
flowchart TD
    UI["Presentación"]
    IPC["Adaptador de escritorio"]
    APP["Aplicación"]
    DOMAIN["Dominio"]
    PORTS["Puertos"]
    INFRA["Adaptadores de infraestructura"]
    DB["SQLite y archivos"]
    REMOTE["Servicios externos"]

    UI --> IPC
    IPC --> APP
    APP --> DOMAIN
    APP --> PORTS
    INFRA --> PORTS
    INFRA --> DB
    INFRA --> REMOTE
```

Las flechas hacia los puertos representan dependencias de código.

En ejecución, la aplicación utilizará los adaptadores que hayan sido configurados para implementar esos contratos.

## 9. Propiedades arquitectónicas prioritarias

- Integridad del archivo personal.
- Independencia de los proveedores.
- Identidad estable.
- Trazabilidad.
- Versionado recuperable.
- Disponibilidad local.
- Separación entre contenido y aprendizaje.
- Intervenciones revisables.
- Sustitución de mecanismos de evaluación.
- Capacidad de crecimiento progresivo.

## 10. Exclusiones arquitectónicas iniciales

La primera entrega no requiere:

- Un sistema completo de microservicios.
- Un orquestador de contenedores.
- Un intermediario distribuido de eventos.
- Una base de datos especializada en grafos.
- Una infraestructura de colaboración en tiempo real.
- Una base de datos vectorial obligatoria.
- Un motor general de ejecución de extensiones externas.
- Infraestructura de facturación.
- Sincronización multidispositivo completa.
- Una implementación integral de event sourcing.

Estas posibilidades podrán revisarse cuando exista una necesidad técnica suficiente.

<!-- FIN DE ARCHIVO 03_ARCHITECTURE/ARCHITECTURE_OVERVIEW.md -->