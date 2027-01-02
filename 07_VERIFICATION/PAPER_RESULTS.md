# Estructura y vistas del cuaderno 0.13.2

El 29 de diciembre de 2026 se ensayaron en Linux los casos [AC-SW-21 y AC-SW-22](../02_REQUIREMENTS/functional/SCIENTIFIC_WORKSPACE.md) sobre el [escritorio de 0.13.1](DESKTOP_RESULTS.md). Se usaron documentos sintéticos en directorios temporales. La aplicación conserva la barra de edición y el menú Insertar.

## Cómo comprobar las vistas

Desde la raíz de documentación, abrir en el navegador `implementation/target/paper/index.html` para recorrer nueve capturas. Para escribir en la aplicación, guardar los cambios y cerrar cualquier versión anterior antes de iniciar `./implementation/target/paper/umf-desktop`. Las versiones desde 0.12.0 comparten la biblioteca local. Las capturas, el ejecutable y el paquete son artefactos locales fuera de Git.

1. En un cuaderno vacío, observar el papel con borde y escribir libremente. Añadir un encabezado local con texto. **Estructura** aparecerá bajo la biblioteca. Al retirar el último título, el panel desaparecerá. Un encabezado se puede localizar sin numerarlo ni crear un índice para imprimir.
2. En la barra inferior, pasar de **Continua** a **Paginada**. Ajustar el ancho, elegir **Página entera** o cambiar el porcentaje. El zoom manual abarca del 50 al 200 %. El ajuste automático de página puede bajar de ese intervalo. Se recuerda la preferencia local de cada división del cuaderno.
3. Para revisar la publicación de Typst usar **Insertar → Ver páginas**. La [vista de escritura](../04_DESIGN/WRITING_PROFILES.md) calcula los saltos entre párrafos y bloques a partir de las dimensiones en pantalla. Un párrafo indivisible o una figura más alta que el área útil prolonga la hoja. El PDF puede diferir en fuentes, márgenes, cabeceras y saltos. La vista Fuente sigue mostrando los archivos del proyecto.

## Evidencia

Los comandos están en `implementation/docs/DEVELOPMENT.md`. Para los recorridos de Tauri se habilitó `native-test` en una compilación de depuración. Se verificó por separado el paquete optimizado sin instrumentación.

| Ensayo | Resultado observado |
|---|---|
| Cliente | Pasaron 205 pruebas, incluidos el árbol, la composición y el ajuste de escala. Prettier, contratos, tipos y compilación correctos. Vite advirtió del tamaño de un paquete JavaScript. |
| Rust | 63 pruebas superadas. Se omitió la de inferencia remota. Formato y Clippy correctos. Se mantienen IPC v1, SQLite v9 e instantáneas v6. |
| Árbol del documento | En Electrostática se navegó al encabezado local «Mi hipótesis» y a la sección 3.1. Magnetostática y Probabilidades se abrieron sin ramas heredadas. Al deshacer el único encabezado de Magnetostática desapareció el panel. En Mecánica se verificó que plegar Movimiento conserva el encabezado importado bajo Unidades. |
| Papel en Tauri | En 1536 × 1024 el área de texto superó los 800 px de ancho. Con 84 párrafos se midió que las líneas quedaran dentro de las hojas y que hubiera separación entre ellas. Se ensayaron ambos temas. Al pasar del 100 al 110 % se conservó el número de páginas. En Página entera resultaron visibles los dos bordes horizontales. Se volvió al modo continuo y se deshizo el pegado en el mismo editor. |
| Escritorio | El recorrido comprobó historial, mentor de prueba, composición Typst, temas y una ventana de 760 × 520. Las pruebas de escritura y biblioteca cubrieron reapertura, recursos, TeX, divisiones, plantillas y PDF. |
| Regresión nativa | Pasaron los catorce procesos de `tests/native.py`, con interrupción, restauración, comparación, conflictos, propuestas, copias y recuperación. `tests/folders.py` verificó el arrastre, los cambios de nombre y la recuperación del borrador desde la papelera. |
| Ubuntu | En dos contenedores desechables sin red se probó una instalación limpia y la apertura del espacio de 0.13.1. En esta última se conservaron R1 y R2 al añadir R3. Se comprobaron el Markdown exportado y la integridad de SQLite. |

Las pantallas virtuales emitieron avisos gráficos de EGL y del bus de accesibilidad. Queda por evaluar la comodidad con estudiantes, lectores de pantalla, documentos complejos y otras configuraciones de escala del sistema. La prueba del árbol cubre los títulos representados por el editor. No interpreta macros arbitrarias de archivos fuente.

## Identificación local

| Archivo en `implementation/target/paper/` | SHA-256 |
|---|---|
| `umf-desktop` | `64d426f52515980669e562b57130dbd85d74ba158d689a65ce7982c0d34f0e80` |
| `U-MindFlow_0.13.2_amd64.deb` | `4671a32b86c16bd017b762c4b26458c28019e3bb66ef4126b7ca95c9411d8c73` |
| `sources.sha256` con 179 entradas | `e53e9211bd8a159467bdd3c083de04877a8fa8b20e6db29dc2eafb881bd6a6f0` |

Desde la raíz de implementación, `sha256sum --check --quiet target/paper/sources.sha256` verifica las fuentes locales, incluidos los archivos nuevos sin seguimiento.
