# Biblioteca, página en blanco y proyectos en 0.9.0

**Corte experimental del 22 de diciembre de 2026.** Se utilizaron cuadernos sintéticos en directorios privados de prueba. El [diseño de escritura](../04_DESIGN/WRITING_PROFILES.md) y los [casos AC-SW-13 a 15](../02_REQUIREMENTS/functional/SCIENTIFIC_WORKSPACE.md) distinguen la organización del material, la estructura de cada texto y las fuentes de su publicación. La propuesta DEC-0018 continúa abierta a evaluación.

## Identificación local

Los cambios se encuentran en los árboles de trabajo de documentación e implementación. Los siguientes productos locales de compilación se encuentran en `implementation/target/library/`. La compilación de distribución carece de la instrumentación `native-test` de los ensayos de escritorio.

| Archivo | SHA-256 |
|---|---|
| `U-MindFlow_0.9.0_amd64.deb` | `d108f5040ada96a78b3fdbc67fa1f9379e41aeef6cc96451a43b101b1cb97d9f` |
| `umf-desktop` extraído de ese paquete | `213b99b14a103a46b26888f0292068a37dc43391e50f8e21f54e4358317130d8` |
| `sources.sha256` con 140 entradas de la raíz de implementación | `9af00293e809eaa4818bad6cf41936000a5ed580dd79822da1ee33d16277bacd` |

Desde la raíz de implementación se puede comprobar el manifiesto con `sha256sum --check --quiet target/library/sources.sha256`. Los pasos de reproducción se encuentran en `docs/DEVELOPMENT.md` de esa raíz. El directorio incluye capturas `creation.png`, `writing.png`, `project.png` y `volumes.png` y ejemplos `networks.pdf`, `waves.pdf` y `electromagnetism.pdf`. Se omiten al excluir `target/` de un archivo de fuentes.

## Recorridos observados

| Caso | Evidencia | Alcance pendiente |
|---|---|---|
| AC-SW-13 | En `tests/library.py` se habilitó la creación con solo «Redes de Computadoras». Se escribió sin sección ni revisión inicial. Se clasificó el cuaderno, se renombró a «Volumen 1» y se añadió «Volumen 2» al curso. Tras reiniciar, ambos se podían localizar en la misma colección. El PDF de fuente omitió el nombre de biblioteca y el rótulo interno. | Comprobar con estudiantes el descubrimiento del botón para añadir otro cuaderno y la distinción entre disciplina y curso. |
| AC-SW-14 | La interfaz aplicó justificado, interlineado 1,5, sangría y viñeta cuadrada. Se comprobó el estilo de la revisión en SQLite y al reabrir. Se probaron listas y selección completa en el modelo. La prueba sobre el paquete detectó una ventana en blanco con Ctrl+A. Tras corregir la lectura de la selección, Ctrl+A y Ctrl+B permitieron guardar y exportar el texto destacado en las dos instalaciones. | Revisar con usuarios selecciones entre bloques, accesibilidad de la barra, ergonomía de teclado y equivalencia de espaciado entre pantalla y papel. |
| AC-SW-15 | Se crearon `sec/base/intro.typ` y `figs/enlace.png`. Se incorporaron al principal, se guardó su PDF y se volvió a compilar el proyecto exportado con Typst 0.15.1. Se extrajo texto de ambos PDF con Poppler. Se comprobaron el PNG, el texto incluido, el árbol tras reiniciar y la instantánea y figura de la copia restaurada. Se probaron además rutas reservadas, cambios de ubicación y protección de referencias literales. | Las referencias construidas dinámicamente requieren revisión manual. El proyecto exportado es una copia independiente. Queda pendiente la importación completa de proyectos externos. |

## Regresión y distribución

- Rust completó 50 pruebas correctas. Se omitió la inferencia de pago. Se ejecutaron el control de formato y Clippy con advertencias tratadas como errores.
- Node 24.13.1 completó 147 pruebas, incluidas 110 muestras del contrato y compilación real de Typst. Se comprobaron los tipos generados, TypeScript y Prettier.
- Los ensayos nativos de biblioteca y perfiles usaron dos procesos cada uno. En el de perfiles se comprobaron los tres proyectos de salida, el PDF de dos columnas y la recuperación de la base con audio y vídeo. La plantilla de libro superó el ensayo independiente de 39 páginas y 52 subsecciones, con ecuaciones y figuras.
- El recorrido general de `tests/native.py` completó los 14 procesos en Xvfb. Cubrió el historial y el borrador interrumpido, propuestas, conflictos, mapa, asistencia controlada, consecuencias, aprendizaje, libro y recuperación.
- El paquete se instaló en dos contenedores Ubuntu 24.04 sin red con una pantalla virtual de 1140 × 740. La prueba limpia escribió y reabrió dos revisiones. La actualización creó R1 y R2 en 0.8.0 y guardó R3 en 0.9.0. Se comprobaron las identidades, la sucesión de revisiones, el archivo Markdown en Descargas, la integridad de SQLite y las claves foráneas. El archivo de 0.8.0 permaneció idéntico byte por byte.

## Precauciones de uso

Guardar y cerrar la versión anterior antes del [primer inicio](../09_OPERATIONS/ENGINEERING_ENVIRONMENT.md). La copia inicial en `library/` y el original en `writer/` evolucionan por separado. Solo la copia privada `.umf` recupera el espacio completo fuera de la aplicación. El archivo privado carece de cifrado. Los proyectos exportados pueden incluir material auxiliar que no aparece en las páginas.

Los títulos de las secciones con identidad siguen protegidos al editar el principal. La fuente libre puede conservarse como texto literal en Visual y en la plantilla de libro. Para publicar las instrucciones libres y los archivos incluidos en Typst se descarga el PDF desde Código fuente. El perfil LaTeX requiere compilación externa. La ejecución técnica aporta evidencia sobre los escenarios ensayados. La aceptación del producto y su utilidad educativa requieren evaluación aparte.
