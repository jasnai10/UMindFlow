"""Prueba de escritura, papel, navegación, mentor y versiones en una biblioteca desechable."""

from datetime import datetime, timedelta, timezone
import json
import os
from pathlib import Path
import sqlite3
import subprocess
import sys
import tempfile


def setup(path):
    with sqlite3.connect(path) as db:
        for migration in sorted((Path(__file__).resolve().parents[1] / "migrations").glob("*.sql")):
            db.executescript(migration.read_text())
        db.execute("PRAGMA foreign_keys=ON")
        db.executemany("INSERT INTO folders(id, title) VALUES(?, ?)",
                       [("physics", "Física"), ("term", "Sexto ciclo")])
        db.executemany("INSERT INTO notebooks(id, workspace, title, folder) VALUES(?, 'b00', ?, ?)",
                       [("probability", "Probabilidades", None), ("mechanics", "Mecánica", "physics"),
                        ("em", "Electromagnetismo", "physics")])
    db.close()


def seed(path):
    # El primer arranque almacenó la figura mediante el mismo comando de la aplicación.
    with sqlite3.connect(path) as db:
        db.execute("PRAGMA foreign_keys=ON")
        asset, = db.execute("SELECT id FROM figures WHERE notebook='em'").fetchone()
        plain = dict(format="typst", columns=1, header="", footer="", preamble="")
        entries = [
            dict(kind="folder", path="figuras", text=""),
            dict(kind="folder", path="capitulos", text=""),
            dict(kind="file", path="capitulos/potencial.typ", text=(
                "= Campo y potencial\n\nDos cargas de igual magnitud y signo opuesto forman un *dipolo eléctrico*. "
                "¿Qué ocurre justo a mitad de camino entre ambas?\n\n"
                '#figure(\n  image("../figuras/dipolo.png", width: 100%),\n  caption: [Líneas de campo de un dipolo eléctrico. $P$ es el punto medio.],\n)\n\n'
                "== Mi hipótesis\n\nEn el punto medio P, el potencial y el campo eléctrico se anulan.\n\n"
                "== Comprobación por simetría\n\nSi ambas cargas están a distancia $r$ del punto $P$, puedo calcular por separado el aporte de cada una.\n\n"
                "$ V(P) = k q/r + k (-q)/r = 0 $"
            )),
            dict(kind="image", path="figuras/dipolo.png", text="", assetId=asset),
        ]
        layout = dict(plain, entries=entries, baseTab=dict(title="Electrostática", color="violet"),
                      divisions=[dict(id="magnet", title="Magnetostática", color="teal", layout=plain),
                                 dict(id="waves", title="Ondas", color="ochre", layout=plain)])

        def section(key, title, parent=None):
            return dict(sectionId=key, title=title, parentSectionId=parent, blocks=[])

        def block(key, variant, **content):
            return dict(blockId=key, type=variant, content=content)

        sections = [section("charges", "Cargas y fuerzas"), section("field", "Campo eléctrico"),
                    section("potential", "Potencial eléctrico"),
                    section("potential-field", "Campo y potencial", "potential"),
                    section("work", "Trabajo y energía", "potential"), section("gauss", "Ley de Gauss")]
        wave_sections = [
            dict(section("waves-body", "Texto libre"), isBody=True,
                 blocks=[block("waves-title", "resource", kind="typst", detail="", text=(
                     "#[\n#show heading: set text(size: 17pt)\n"
                     "#heading(level: 2, numbering: none, outlined: false)[Ondas]\n]"))]),
            section("waves-intro", "Introducción"),
            section("waves-concept", "¿Qué es una onda electromagnética?", "waves-intro"),
            dict(section("waves-context", "Contexto"), blocks=[
                 block("waves-text", "paragraph", text="El campo eléctrico y el campo magnético oscilan en direcciones perpendiculares entre sí y a la dirección de propagación.")]),
        ]
        for item in wave_sections:
            item["divisionId"] = "waves"
        content = sections[3]["blocks"]
        moment = datetime.now(timezone.utc) - timedelta(days=1)
        for step in range(1, 9):
            if step == 4:
                content.append(block("intro", "paragraph", text=(
                    "Dos cargas de igual magnitud y signo opuesto forman un **dipolo eléctrico**. "
                    "¿Qué ocurre justo a mitad de camino entre ambas?")))
            elif step == 5:
                content.extend([block("symmetry", "heading", level=2, text="Comprobación por simetría"),
                                block("reasoning", "paragraph", text=(
                                    "Si ambas cargas están a distancia *r* del punto *P*, "
                                    "puedo calcular por separado el aporte de cada una."))])
            elif step == 6:
                content.append(block("sum", "equation", source="V(P) = k q/r + k (-q)/r = 0", format="typst"))
            elif step == 7:
                content.insert(1, block("graph", "image", assetId=asset, caption=(
                    "Fig. 3.1   Líneas de campo de un dipolo eléctrico. P es el punto medio.")))
            elif step == 8:
                # Hipótesis equivocada de la maqueta, que el estudiante corrige en la R9.
                content[2:2] = [block("label", "heading", level=2, text="Mi hipótesis"),
                                block("hypothesis", "paragraph", text=(
                                    "En el punto medio P, el potencial y el campo eléctrico se anulan."))]
            snapshot = dict(schemaVersion=6, notebookId="em",
                            sections=(sections[:step] if step < 4 else sections) + wave_sections, layout=layout)
            created = moment + timedelta(hours=2*step)
            db.execute("INSERT INTO revisions(id, notebook, parent, snapshot, created) VALUES(?, 'em', ?, ?, ?)",
                       (f"r{step}", None if step == 1 else f"r{step-1}",
                        json.dumps(snapshot, ensure_ascii=False, separators=(",", ":")),
                        created.isoformat(timespec="milliseconds").replace("+00:00", "Z")))
        db.execute("UPDATE notebooks SET head='r8' WHERE id='em'")
        assert db.execute("PRAGMA foreign_key_check").fetchall() == []
    db.close()


def exercise(binary, output, home, phase, gesture=None):
    env = {k: v for k, v in os.environ.items() if not k.endswith(("_API_KEY", "_AUTH_TOKEN"))}
    env.update(XDG_DATA_HOME=home, XDG_CONFIG_HOME=home, UMF_WORKBENCH="1")
    with subprocess.Popen(["timeout", "140", binary], env=env, text=True, stdout=subprocess.PIPE) as app:
        passed = False
        for line in app.stdout:
            print(line.strip(), flush=True)
            if gesture and line.startswith("B00 DRAG "):
                gesture(*(int(v) for v in line.split()[2:]))
            if line.startswith("B00 SHOT "):
                name = line.split()[2]
                assert name.replace("_", "").isalnum()
                subprocess.run(["import", "-window", "U-MindFlow", str(output / (name + ".png"))], check=True)
            passed |= line.strip() == "B00 PASS " + phase
        assert app.wait() == 0 and passed, phase


def main(binary, destination):
    output = Path(destination)
    output.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(prefix="umf-workbench-") as home:
        root = Path(home, "org.umindflow.desktop", "shelves-v3")
        root.mkdir(parents=True)
        (root / "synthetic").touch()
        path = root / "lab.sqlite"
        setup(path)
        exercise(binary, output, home, "figure")
        seed(path)
        exercise(binary, output, home, "workbench")
        with sqlite3.connect(path) as db:
            assert db.execute("PRAGMA integrity_check").fetchone() == ("ok",)
            assert db.execute("PRAGMA foreign_key_check").fetchall() == []
            assert db.execute("SELECT COUNT(*) FROM revisions").fetchone() == (10,)
            assert db.execute("SELECT COUNT(*) FROM drafts").fetchone() == (0,)
            head, = db.execute(
                "SELECT snapshot FROM revisions WHERE id=(SELECT head FROM notebooks WHERE id='em')"
            ).fetchone()
            snapshot = json.loads(head)
            assert snapshot["schemaVersion"] == 7
            by_id = {s["sectionId"]: s for s in snapshot["sections"]}
            assert by_id["waves-body"]["blocks"][0]["content"]["style"] == {"size": 28}
            assert by_id["waves-intro"]["titleStyle"] == {"bold": False}
            assert "titleStyle" not in by_id["waves-concept"]
            assert not any(section.get("divisionId") == "magnet"
                           for section in json.loads(head)["sections"])
            assert db.execute("SELECT json_extract(data,'$.provider') FROM interventions").fetchall() == [("fixture",)]
        db.close()


if __name__ == "__main__":
    main(*sys.argv[1:3])

