<!-- INICIO DE ARCHIVO 03_ARCHITECTURE/infrastructure/DISTRIBUTED_ARCHITECTURE.md -->

# Arquitectura distribuida y evolución del sistema

## 1. Propósito

La arquitectura deberá permitir que U-MindFlow evolucione desde una aplicación personal instalada en un dispositivo hasta un sistema que pueda utilizar servicios remotos, sincronizar información y admitir colaboración.

La distribución se introducirá progresivamente cuando una responsabilidad requiera independencia de ejecución o despliegue.

## 2. Formas de crecimiento

### 2.1. Crecimiento del archivo personal

Una persona puede acumular miles de documentos, revisiones, imágenes y grabaciones.

Este crecimiento puede producirse aunque exista un único usuario.

Requerirá:

- Carga progresiva.
- Índices.
- Recuperación selectiva.
- Gestión de almacenamiento.
- Respaldos.
- Procesamiento en segundo plano.

### 2.2. Crecimiento de la complejidad conceptual

Una colección puede producir numerosas relaciones.

El sistema deberá estudiar:

- Agregación.
- Filtrado.
- Consultas acotadas.
- Representaciones especializadas.
- Proyecciones reconstruibles.
- Explicación de relaciones.

### 2.3. Crecimiento de usuarios

Un aumento de usuarios puede incrementar la demanda de:

- Procesamiento de IA.
- Autenticación.
- Sincronización.
- Almacenamiento remoto.
- Procesamiento audiovisual.
- Soporte.

Las operaciones locales independientes no requerirán necesariamente infraestructura central adicional.

### 2.4. Crecimiento de responsabilidades operativas

La incorporación de colaboración, pagos o servicios institucionales introducirá necesidades de autorización, recuperación y auditoría diferentes.

## 3. Etapa H1

```mermaid
flowchart TD
    Desktop["Aplicación de escritorio"]
    Local["Persistencia local"]
    Gateway["Pasarela de IA"]
    Provider["Proveedor de IA"]

    Desktop --> Local
    Desktop -.->|Credenciales administradas| Gateway
    Gateway -.-> Provider
```

La aplicación podrá utilizar un adaptador determinista durante el desarrollo.

La pasarela real se incorporará cuando corresponda al tratamiento de credenciales y acceso externo.

## 4. Etapa H2

Posibles ampliaciones:

- Procesamiento documental especializado.
- Trabajadores locales.
- Procesamiento multimedia.
- Servicios de búsqueda.
- Evaluadores especializados.
- Integraciones externas.
- Respaldo remoto opcional.

La extracción de estas capacidades dependerá de mediciones.

## 5. Etapa H3

```mermaid
flowchart TD
    Desktop["Escritorio"]
    Web["Cliente web futuro"]
    Mobile["Cliente móvil futuro"]
    API["Acceso remoto"]
    Identity["Identidad"]
    Sync["Sincronización"]
    AI["Orquestación de IA"]
    Jobs["Procesamiento"]
    Storage["Persistencia remota"]
    Assets["Almacenamiento de objetos"]

    Desktop --> API
    Web --> API
    Mobile --> API
    API --> Identity
    API --> Sync
    API --> AI
    API --> Jobs
    Sync --> Storage
    Jobs --> Assets
```

La representación constituye una arquitectura objetivo.

No obliga a desplegar cada responsabilidad como un microservicio independiente.

## 6. Criterios de extracción de servicios

Una responsabilidad podrá extraerse cuando:

1. Necesite escalar independientemente.
2. Requiera hardware especializado.
3. Sus fallos comprometan otros componentes.
4. Su aislamiento mejore la protección del sistema.
5. Tenga un ciclo de despliegue distinto.
6. Disponga de contratos suficientemente estables.
7. El beneficio esperado justifique su coste operativo.

Ejemplos candidatos:

| Responsabilidad | Razón potencial |
|---|---|
| Pasarela de IA | Protección de credenciales y control de utilización. |
| Procesamiento de video | Consumo de recursos especializados. |
| Reconocimiento manuscrito | Modelos especializados y GPU. |
| Sincronización | Coordinación entre dispositivos. |
| Colaboración | Permisos y comunicación simultánea. |
| Ejecución científica | Aislamiento y recursos. |
| Economía | Integridad de operaciones económicas. |

## 7. Autoridad de información distribuida

La futura sincronización deberá establecer qué información se origina y confirma en cada ámbito.

| Información | Estrategia candidata |
|---|---|
| Cuaderno personal | Escritura local y conciliación entre réplicas autorizadas. |
| Revisiones | Identidades globalmente distinguibles y antecedentes. |
| Permisos compartidos | Autoridad del servicio correspondiente. |
| Saldo económico | Registro central cuando exista. |
| Índices locales | Reconstrucción desde información disponible. |
| Valoraciones | Conservación del instrumento y del contexto. |
| Estado visual | Preferencias locales o sincronización opcional. |

## 8. Sincronización futura

Se distinguirán:

- Identidad de usuario.
- Identidad de dispositivo.
- Identidad de operación.
- Revisión base.
- Cambios.
- Antecedentes.
- Estado de autorización.
- Confirmación remota.
- Resolución de conflictos.

La fecha física de un dispositivo no será suficiente para determinar automáticamente qué cambio debe prevalecer.

## 9. Conflictos de sincronización

| Dispositivo A | Dispositivo B | Tratamiento esperado |
|---|---|---|
| Modifica un bloque. | Modifica otro bloque. | Examinar integración compatible. |
| Modifica una fórmula. | Modifica la misma fórmula. | Conservar conflicto explícito. |
| Elimina una sección. | Añade contenido a la sección. | Preservar ambas operaciones hasta su resolución. |
| Cambia una premisa. | Completa una derivación dependiente. | Examinar consecuencias conceptuales. |
| Retira un permiso. | Intenta transmitir una edición pendiente. | Verificar autorización vigente antes de publicar. |

## 10. Alternativas de coordinación futura

Se podrán examinar:

- Revisiones con antecedentes comunes.
- Control optimista de concurrencia.
- Transformación operacional.
- Estructuras de datos replicadas sin conflictos.
- Registros de operaciones.
- Integración manual asistida.

La elección dependerá del comportamiento requerido.

Una estrategia capaz de combinar ediciones textuales concurrentes puede exigir mecanismos adicionales para preservar la coherencia conceptual.

## 11. Capacidad remota y sobrecarga

Si el volumen de solicitudes de IA aumenta se estudiarán:

- Cuotas.
- Límites de concurrencia.
- Colas controladas.
- Priorización.
- Procesamiento asíncrono.
- Selección de modelos.
- Cancelación.
- Límites de presupuesto.
- Reintentos controlados.
- Observabilidad de latencia y coste.

La reutilización de resultados entre usuarios deberá analizarse considerando privacidad, permisos y equivalencia real del contexto.

## 12. Integraciones con Google

Las primeras integraciones candidatas son:

- Selección e incorporación de materiales desde Drive.
- Exportación de documentos.
- Incorporación opcional de eventos académicos.
- Referencias a recursos externos autorizados.

Las identidades internas de UMF no dependerán exclusivamente de identificadores de Google.

Una revocación de permisos deberá permitir distinguir el material ya incorporado legítimamente de una referencia externa que ha dejado de estar disponible.

## 13. Límites de H1

La primera entrega no implementará:

- Sincronización entre dispositivos.
- Colaboración simultánea.
- Servicios económicos.
- Infraestructura distribuida de eventos.
- Coordinación distribuida de transacciones.
- Almacenamiento remoto obligatorio de cuadernos.

Se conservarán decisiones de identidad, referencias y contratos que permitan estudiar estas capacidades posteriormente.

<!-- FIN DE ARCHIVO 03_ARCHITECTURE/infrastructure/DISTRIBUTED_ARCHITECTURE.md -->