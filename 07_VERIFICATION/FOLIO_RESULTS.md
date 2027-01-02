# Divisiones, escritura visual y publicación en 0.10.0

Corte experimental del 22 de diciembre de 2026. Se utilizaron datos sintéticos y directorios temporales, sin consultar ni modificar los cuadernos personales. El [diseño](../04_DESIGN/WRITING_PROFILES.md) y los [casos AC-SW-16 a 18](../02_REQUIREMENTS/functional/SCIENTIFIC_WORKSPACE.md) distinguen el alcance del documento, la continuidad de la edición y la composición impresa. DEC-0018 sigue propuesta.

## Entrega local

En `implementation/target/folio/` se encuentran el ejecutable de distribución sin instrumentación de prueba, el paquete Ubuntu y el manifiesto de fuentes. Desde `implementation/` se puede comprobar el contenido con `sha256sum --check --quiet target/folio/sources.sha256`. La reproducción se describe en `docs/DEVELOPMENT.md` de esa raíz. Los artefactos locales de compilación se excluyen de Git.

| Archivo | SHA-256 |
|---|---|
| `U-MindFlow_0.10.0_amd64.deb` | `5d1bef9ef33efc94a7dd4b77bf0abb9ed02fd696071542257500bdd6e33a4d4e` |
| `umf-desktop` extraído del paquete | `113cba9cc317ea114ba4601882ee6a173294bc059a7e689253b071d3c40b3f7a` |
| `sources.sha256` con 146 entradas | `b60dbddb16fff324506887d865e5c3a8f3f509d021f456781d7eb4bf1ec7b016` |

## Evidencia por recorrido

| Caso | Comprobación reproducida | Límites |
|---|---|---|
| AC-SW-16 | `tests/library.py` introdujo en el editor la fuente de un ejemplo «Repaso de Matlab» con 18 y 12 puntos y tres métodos con negritas. En Visual se recuperó el título con énfasis y las líneas sin instrucciones visibles. Se alternaron los modos, se guardó y se reabrió en un proceso nuevo. `scripts/folio.test.mjs` comprobó la identidad, una edición de palabra y la conservación de la fuente no reconocida. | La recuperación reconoce las construcciones propias que pueden volver a emitirse exactamente. Una instrucción externa se conserva y se abre en el principal. El modo de texto por bloques permite inspeccionar la fuente. |
| AC-SW-17 | Se verificó la presencia de **+** sin colección. Con dos cuadernos en un curso se creó «Electrostática» dentro del primero sin variar el recuento de cuadernos. Se comprobó el documento original, el proyecto vacío de la nueva división, el color turquesa, la revisión compartida en SQLite y la reapertura. En el segundo cuaderno vacío se creó una única división. El dominio rechazó divisiones ausentes y padres de otro documento. | Los cuadernos antiguos siguen separados. El retorno al editor puede comenzar en la división inicial. Quedan por ensayar la recuperación privada de múltiples divisiones con imágenes y la navegación con tecnologías de asistencia. |
| AC-SW-18 | Se seleccionó el segundo de tres párrafos. Visual, fuente, páginas y PDF conservaron dos columnas en el párrafo central y una en los vecinos. Se compusieron una carátula, un resumen, un índice y seis secciones de práctica en cuatro páginas. Se extrajo texto para comprobar la ausencia del proyecto de la otra división. Pruebas independientes compilaron 2, 3, 4 y 6 columnas con texto suficiente. | Cada párrafo seleccionado se compone por separado dentro del mismo bloque. Con poco texto puede quedar una columna vacía. Las regiones largas siguen el flujo nativo. Para estas combinaciones se parte de una sola columna documental. Falta evaluar la comodidad con estudiantes y la maquetación de tablas complejas. |

Se guardaron capturas `matlab.png`, `columns.png`, `cover.png` y `pages.png`, además de `academic.pdf` obtenido del editor. El ejemplo adicional `electrostatics.typ` se generó mediante `project.ts` con estilos de preámbulo y una figura vectorial en fuente Typst. Se compiló como `electrostatics.pdf` en PDF 2.0. Presenta cuatro páginas A4 con numeración, carátula, resumen, índice general, listas de figuras y tablas y una página de contenido. Se comprobó visualmente la ecuación, el diagrama radial, la tabla independiente y el paso a dos columnas seguido de una pregunta a todo el ancho.

## Regresión

- Rust completó 51 pruebas correctas. La inferencia externa de pago quedó omitida. Se comprobaron el formato y Clippy con advertencias tratadas como errores.
- Node 24.13.1 completó 155 pruebas con acceso a Typst y Poppler, incluidas 113 muestras de contratos. Se comprobaron la generación de tipos, Prettier, TypeScript y la compilación de distribución.
- Las pruebas de escritorio en Xvfb completaron tres procesos de biblioteca, dos de perfiles y catorce del recorrido general. Se comprobaron también interrupción y recuperación, asistencia con transporte controlado, propuestas, mapa, análisis de consecuencias y evidencias. El ensayo separado de libro comprobó 39 páginas, 52 subsecciones, figuras y ecuaciones.
- Se instaló el paquete en contenedores Ubuntu 24.04 sin red. Se creó una base limpia y se reabrió para una segunda revisión. En otro contenedor se guardaron dos revisiones con 0.9.0 y una tercera con 0.10.0. La prueba contrastó los identificadores, la exportación Markdown, la integridad referencial y la conservación de los bytes de la base anterior.

## Uso y riesgos

Seguir los [pasos de actualización](../09_OPERATIONS/ENGINEERING_ENVIRONMENT.md). La base `folio/` copia la anterior solo al iniciar el espacio nuevo. Las revisiones se guardan para el cuaderno completo. Publicar una división excluye los otros proyectos. La copia privada de recuperación conserva información del espacio completo sin cifrar. No se ha validado todavía el resultado educativo del cambio.
