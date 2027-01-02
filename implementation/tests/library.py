"""Comprueba biblioteca, texto libre y proyecto Typst en una base temporal."""
import json
import os
from pathlib import Path
import shutil
import sqlite3
import subprocess
import sys
import tempfile

with tempfile.TemporaryDirectory(prefix="umf-library-") as home:
    root = Path(home, "org.umindflow.desktop")
    folder = root / "shelves-v3"
    folder.mkdir(parents=True)
    (folder / "synthetic").touch()
    env = {k: v for k, v in os.environ.items() if not k.endswith(("_API_KEY", "_AUTH_TOKEN"))}
    env.update(XDG_DATA_HOME=home, UMF_LIBRARY="1")
    for phase in ("library", "reopened", "divisions", "tree"):
        with subprocess.Popen(["timeout", "70", sys.argv[1]], env=env, encoding="utf8", stdout=subprocess.PIPE) as app:
            passed = False
            for line in app.stdout:
                print(line.strip(), flush=True)
                if line.strip() in ("B00 CREATE", "B00 TEXT", "B00 FILES", "B00 SHELF", "B00 COLUMNS", "B00 PAGES", "B00 COVER", "B00 MATLAB", "B00 TREE", "B00 COLLECTION") and len(sys.argv) > 2:
                    subprocess.run(["import", "-window", "U-MindFlow", sys.argv[2] + line.split()[1] + ".png"], check=True)
                passed |= line.strip() == "B00 PASS " + phase
            assert app.wait() == 0 and passed
    with sqlite3.connect(folder / "lab.sqlite") as db:
        snapshot = json.loads(db.execute("SELECT snapshot FROM revisions ORDER BY rowid").fetchone()[0])
        assert snapshot["schemaVersion"] == 6
        block = snapshot["sections"][0]["blocks"][0]
        assert block["content"]["styles"][0] == dict(align="justify", spacing=1.5, indent=1, font="Lato")
        assert snapshot["sections"][0]["isBody"]
        result = json.loads(db.execute("SELECT snapshot FROM revisions ORDER BY rowid LIMIT 1 OFFSET 1").fetchone()[0])
        division, = result["layout"]["divisions"]
        assert division["title"] == "Electrostática" and division["color"] == "teal"
        assert division["layout"]["front"]["contents"]
        assert [s for s in result["sections"] if not s.get("divisionId")] == snapshot["sections"]
        assert len([s for s in result["sections"] if s.get("divisionId") == division["id"]]) == 7
        assert db.execute("SELECT COUNT(*) FROM notebooks").fetchone() == (4,)
        restored_draft = json.loads(db.execute("SELECT data FROM drafts JOIN notebooks ON notebooks.id = drafts.notebook WHERE title = 'Probabilidades'").fetchone()[0])
        assert [d["title"] for d in restored_draft["layout"]["divisions"]] == ["Variables aleatorias", "Procesos estocásticos"]
        assert db.execute("PRAGMA integrity_check").fetchone() == ("ok",)
    restored, = root.glob("recovered/*/lab.sqlite")
    with sqlite3.connect(restored) as db:
        assert json.loads(db.execute("SELECT snapshot FROM revisions").fetchone()[0]) == snapshot
        assert db.execute("SELECT COUNT(*) FROM figures").fetchone()==(1,)
    file, = (root / "exports").glob("*/main.typ")
    assert (file.parent / "figs/enlace.png").read_bytes().startswith(b"\x89PNG")
    assert (file.parent / "sec/base/intro.typ").is_file()
    assert not (file.parent / "sections").exists()
    assert '#include "sec/base/intro.typ"' in file.read_text()
    pdf, academic = sorted((root / "exports").glob("*.pdf"), key=lambda p: p.stat().st_mtime_ns)
    text = subprocess.check_output(["pdftotext","-layout",academic,"-"],text=True)
    assert all(word in text for word in ("Universidad de Ciencias", "Electrostática", "Resumen", "Índice general", "Mediciones", "Fin del ejemplo.")), text
    assert "Capa de enlace" not in text and "Protocolos" not in text and text.count("\f") == 4, text
    assert any("Una carga" in line and "     " in line.strip() for line in text.splitlines()), text
    if len(sys.argv) > 2:
        shutil.copyfile(academic, sys.argv[2] + "ACADEMIC.pdf")
    subprocess.run(["typst","compile","--root",".","main.typ"],cwd=file.parent,check=True)
    for copy in [pdf, file.with_suffix(".pdf")]:
        text = subprocess.check_output(["pdftotext",copy,"-"],text=True)
        assert "Redes de Computadoras" not in text and "Texto libre" not in text, text
        assert "Protocolos" in text and "Capa de enlace" in text,text
    if len(sys.argv) > 2:
        shutil.copyfile(pdf, sys.argv[2] + "NETWORKS.pdf")
    print("Divisiones, columnas, plantillas, archivos y PDF verificados")
