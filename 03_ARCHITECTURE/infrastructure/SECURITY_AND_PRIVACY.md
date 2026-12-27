<!-- INICIO DE ARCHIVO 03_ARCHITECTURE/infrastructure/SECURITY_AND_PRIVACY.md -->

# Arquitectura de seguridad y privacidad

## 1. Contexto

U-MindFlow podrá conservar información especialmente personal.

- Dificultades educativas.
- Errores.
- Preguntas.
- Hipótesis.
- Material privado.
- Historial de aprendizaje.
- Proyectos individuales.
- Información académica.
- Grabaciones.
- Conversaciones.

La confianza del estudiante dependerá de que comprenda y pueda controlar qué información se conserva y cómo se utiliza.

## 2. Activos

| Activo | Propiedades prioritarias |
|---|---|
| Cuadernos | Integridad, disponibilidad y confidencialidad. |
| Historial | Integridad y continuidad. |
| Evidencias | Contexto, atribución y privacidad. |
| Credenciales | Confidencialidad y control de acceso. |
| Materiales externos | Tratamiento autorizado y conservación. |
| Respaldos | Integridad, recuperación y protección. |
| Relaciones | Privacidad y consistencia. |
| Intervenciones de IA | Control de contexto y procedencia. |

## 3. Fronteras de confianza

```mermaid
flowchart TD
    User["Estudiante"]
    Web["Interfaz WebView"]
    Core["Núcleo local"]
    Data["Información personal"]
    Files["Archivos externos"]
    Gateway["Pasarela remota"]
    Provider["Proveedor externo"]

    User --> Web
    Web --> Core
    Core --> Data
    Files --> Core
    Core --> Gateway
    Gateway --> Provider
```

Cada transición deberá considerar qué información se transmite y qué autoridad posee el receptor.

## 4. Interfaz y núcleo

La interfaz gráfica utilizará comandos explícitos para solicitar operaciones.

Se limitarán capacidades como:

- Lectura de archivos.
- Escritura de archivos.
- Ejecución de procesos.
- Acceso a servicios remotos.
- Apertura de recursos externos.
- Administración de credenciales.

Los permisos de Tauri deberán configurarse de acuerdo con la responsabilidad de cada ventana.

El núcleo validará los datos recibidos incluso cuando la operación proceda de la interfaz propia.

## 5. Credenciales

Las claves de servicio administradas por el proyecto permanecerán dentro de infraestructura autorizada.

No se incorporarán de manera fija a:

- Código fuente.
- Repositorios.
- Ejecutables distribuidos.
- Archivos de configuración públicos.
- Variables expuestas al frontend.
- Registros técnicos.

Si posteriormente se admite una credencial personal proporcionada por el usuario, su tratamiento requerirá una política propia de almacenamiento y retirada.

## 6. Privacidad predeterminada

Los materiales personales deberán permanecer privados inicialmente.

La incorporación de un servicio externo requerirá determinar:

- Finalidad.
- Información necesaria.
- Destino.
- Condiciones de transmisión.
- Capacidad de retirada.
- Consecuencias de indisponibilidad.

Una solicitud de revisión sobre un párrafo no deberá incorporar automáticamente todas las conversaciones personales vinculadas.

## 7. Datos locales

La persistencia local reduce determinadas dependencias externas.

Sin embargo, la existencia de una base de datos dentro del dispositivo no garantiza confidencialidad frente a otras personas con acceso al equipo.

Se estudiarán:

- Permisos del sistema operativo.
- Protección del dispositivo.
- Separación entre perfiles.
- Protección de respaldos.
- Opciones de cifrado mediante soluciones establecidas.
- Recuperación de acceso.

La estrategia definitiva deberá considerar las consecuencias de pérdida de credenciales y las necesidades reales del estudiante.

## 8. Materiales incorporados

Los archivos y contenidos externos deberán procesarse como datos no confiables.

Los mecanismos de importación establecerán límites de:

- Tamaño.
- Tipo.
- Recursos.
- Rutas.
- Elementos ejecutables.
- Acceso a recursos externos.

La representación de contenido web deberá controlar elementos activos que puedan ejecutar acciones no previstas.

## 9. Inteligencia artificial

Los textos incluidos como material académico podrán contener instrucciones dirigidas a sistemas automáticos.

El procesamiento deberá conservar la separación entre instrucciones legítimas de la operación y contenido utilizado como fuente.

Las respuestas del proveedor deberán validarse antes de producir efectos.

La IA no dispondrá automáticamente de acceso general al sistema de archivos, a credenciales o a operaciones de publicación.

## 10. Registros

Los registros técnicos deberán limitarse a información operativa necesaria.

Se evitará registrar por defecto:

- Documentos completos.
- Respuestas privadas.
- Credenciales.
- Preguntas personales.
- Contenido de solicitudes externas.
- Fotografías o grabaciones.

La observabilidad deberá poder utilizar identificadores técnicos y categorías de error sin exponer sistemáticamente materiales personales.

## 11. Compartición futura

Los permisos futuros podrán distinguir:

- Consultar.
- Comentar.
- Proponer modificaciones.
- Editar.
- Exportar.
- Administrar acceso.

Una autorización sobre un documento no deberá conceder automáticamente acceso a:

- Sus borradores privados.
- Todas las revisiones anteriores.
- Las conversaciones que lo originaron.
- Las dificultades personales.
- Las actividades educativas relacionadas.
- Elementos privados utilizados indirectamente.

Las consultas agregadas deberán considerar también posibles exposiciones mediante recuentos, títulos o relaciones.

## 12. Eliminación

Las operaciones de eliminación deberán comunicar el alcance sobre:

- Contenido principal.
- Revisiones.
- Activos.
- Índices.
- Copias administradas.
- Respaldos.
- Servicios externos.

No se prometerá eliminación inmediata de información que ya se encuentre fuera del control técnico del producto.

## 13. Seguridad de distribución

Antes de una distribución pública se revisarán:

- Procedencia de los ejecutables.
- Gestión de actualizaciones.
- Dependencias.
- Permisos.
- Instaladores.
- Verificación de integridad de paquetes.
- Configuración de servicios externos.
- Tratamiento de información personal.

## 14. Pruebas prioritarias

1. Importar un documento que contenga instrucciones dirigidas a la IA.
2. Confirmar que el contenido no modifica permisos.
3. Solicitar una revisión de un fragmento.
4. Comprobar el contexto preparado para transmisión.
5. Revisar que no existan claves del servicio dentro de la distribución.
6. Revisar los registros ante fallos de IA.
7. Confirmar que un proveedor indisponible no bloquea materiales locales.
8. Examinar qué información permanece después de retirar una integración.

## 15. Referencias técnicas

- https://v2.tauri.app/security/
- https://v2.tauri.app/security/capabilities/
- https://help.openai.com/en/articles/5112595-best-practices-for-api-key-safety

<!-- FIN DE ARCHIVO 03_ARCHITECTURE/infrastructure/SECURITY_AND_PRIVACY.md -->