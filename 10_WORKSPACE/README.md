# Material auxiliar interno

Los originales de gobierno, fundamentos, requisitos y arquitectura son las fuentes. Las cuatro compilaciones de `struct/` son vistas de lectura internas. Los razonamientos de `chats/open_questions.md` son exploratorios. Consultar el [registro de preguntas](../01_FOUNDATIONS/OPEN_QUESTIONS.md) y las [resoluciones](../01_FOUNDATIONS/FOUNDATIONAL_RESOLUTIONS.md) para conocer su tratamiento actual.

Desde la raíz documental con Python 3, ejecutar después de editar los originales y antes de utilizar una compilación compartida internamente.

```sh
python3 -B 10_WORKSPACE/compile_docs.py
python3 -B 10_WORKSPACE/compile_docs.py --check
```

La primera orden sustituye únicamente los cuatro derivados. La segunda solo compara y termina con error si hay diferencias. Cada índice precede al resto de su área en orden de ruta. Se incluyen todos los Markdown bajo las cuatro raíces, con fuente identificada y enlaces locales relativos ajustados al destino. El generador admite enlaces simples sin paréntesis en el destino. Revisar el tratamiento si se introduce otra sintaxis. No copiar estas vistas al repositorio del producto.
