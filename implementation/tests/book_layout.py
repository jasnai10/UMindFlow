"""Ensayo de paginación con datos sintéticos. No abre el espacio del estudiante."""
from pathlib import Path
import json
import re
import subprocess
import tempfile


def compile_sample(folder: Path, count: int) -> list[str]:
    rows = []
    equations = []
    for i in range(count):
        def paragraph(kind, text="", label="", **attrs):
            spans = [{"style": "text", "text": text}] if text else []
            rows.append(dict(kind=kind, label=label, depth=1, asset="", spans=spans) | attrs)

        if i % 4 == 0:
            paragraph("section", label=f"Experimento {i // 4 + 1:02d}")
        paragraph("section", label=f"Configuración {i+1:03d}", depth=2)
        paragraph("paragraph", f"Para la distancia de {i+1} cm entre las placas, "
                  "se mantiene constante la diferencia de potencial. La posición del "
                  "punto de observación se mide desde el centro del condensador.")
        paragraph("bullet", "Dibujar las líneas de campo en la región central.")
        paragraph("bullet", "Comparar el signo de la componente con la dirección elegida.")
        paragraph("equation", spans=[dict(style="math", index=i, text="E = V / d")])
        equations.append("$ E = V / d $,")
        paragraph("note", "¿Qué aproximación se deja de cumplir cerca del borde?", "Pregunta")
        paragraph("heading", "Geometría de prueba", depth=2)
        paragraph("image", label=f"Esquema de medición {i+1:03d}", asset="plates.svg")
        paragraph("paragraph", f"Fin de la serie {i+1:03d}.")
    data = dict(title="Contraste de paginación", subtitle="Ensayo sintético", author="",
                summary="Verificación de títulos, pies, figuras e índice.", rows=rows)
    (folder / "data.json").write_text(json.dumps(data, ensure_ascii=False), encoding="utf8")
    (folder / "equations.typ").write_text("#let equations = (\n" + "\n".join(equations) + "\n)\n")
    subprocess.run(["typst", "compile", "--root", ".", "--ignore-system-fonts", "--pdf-standard", "2.0",
                    "--jobs", "2", "book.typ", "book.pdf"], cwd=folder, check=True, timeout=25)
    info = subprocess.run(["pdfinfo", "book.pdf"], cwd=folder, check=True, timeout=25,
                          capture_output=True, text=True)
    assert not info.stderr, info.stderr
    assert re.search(r"PDF version:\s+2.0", info.stdout)
    output = subprocess.check_output(["pdftotext", "-layout", "book.pdf", "-"],
                                     cwd=folder, text=True, timeout=25)
    return [page for page in output.split("\f") if page.strip()]


def check_pages(pages: list[str], count: int):
    # Contrastar cada entrada con la página real de su destino, incluidos saltos de índice.
    for n, page in enumerate(pages[1:], 2):
        assert re.search(rf"\b{n}\s+de\s+{len(pages)}\s*$", page), (n, page[-100:])
    document = "\n".join(pages)
    for i in range(1, count + 1):
        for prefix in ["Configuración", "Esquema de medición"]:
            label = f"{prefix} {i:03d}"
            assert document.count(label) == 2, label
            entry = re.search(rf"{label}.*?(\d+)\s*$", document, flags=re.MULTILINE)
            assert entry and label in pages[int(entry[1]) - 1], label
        assert document.count(f"Fin de la serie {i:03d}.") == 1
    assert f"({count})" in document


if __name__ == "__main__":
    with tempfile.TemporaryDirectory(prefix="umf-paging-") as name:
        folder = Path(name)
        template = Path(__file__).resolve().parents[1] / "apps/desktop/src-tauri/src/book.typ"
        (folder / "book.typ").write_bytes(template.read_bytes())
        # La plantilla trabaja aquí con un dibujo de prueba fijo. La aplicación solo acepta PNG.
        (folder / "plates.svg").write_text(
            '<svg xmlns="http://www.w3.org/2000/svg" width="500" height="200">'
            '<path d="M32 20v160M468 20v160" stroke="#10554f" stroke-width="8"/>'
            '<path d="M50 60h390M50 100h390M50 140h390" stroke="#233857"/></svg>'
        )
        count = 52
        pages = compile_sample(folder, count)
        check_pages(pages, count)
        assert len(pages) >= 34
        print(f"{len(pages)} páginas, {count} subsecciones, figuras y ecuaciones verificadas.")
