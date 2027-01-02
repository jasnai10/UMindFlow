"""Prueba del .deb de producción sin hooks de Tauri. Solo en el Xvfb del contenedor."""
import json
import os
from pathlib import Path
import sqlite3
import subprocess
import tempfile
import time

from contextlib import closing


def xdo(*args):
    return subprocess.check_output(["xdotool", *map(str, args)], text=True, timeout=5).strip()


def query(sql):
    with closing(sqlite3.connect(db.as_uri() + "?mode=ro", uri=True)) as conn:
        return conn.execute(sql).fetchall()


def wait_for_count(table, expected):
    for _ in range(100):
        if app.poll() is not None:
            raise RuntimeError(f"El escritorio terminó con código {app.returncode}")
        if db.is_file():
            try:
                if query(f"SELECT count(*) FROM {table}") == [(expected,)]:
                    time.sleep(0.8)
                    return
            except sqlite3.OperationalError:
                pass  # SQLite aún puede estar inicializando el esquema.
        time.sleep(0.1)
    raise TimeoutError(f"No se observaron {expected} filas en {table}")


def click(x, y):
    # Ventana de 1140 × 740 sin decoraciones, Xvfb y escala 1.
    xdo("mousemove", "--window", window, x, y, "click", 1)


with tempfile.TemporaryDirectory(prefix="umf-installed-") as home:
    root = Path(home, "org.umindflow.desktop")
    previous = Path("/tmp/umf-previous")
    upgrade = previous.is_file()
    source = os.environ.get("UMF_FROM_SPACE", "library")
    # Desde 0.13.0 el escritorio comparte la base anterior y cambió de barra de edición.
    mentor = source in {"mentor", "desk", "paper", "layout"}
    if mentor:
        source = "shelves-v2"
    original = root / source / "lab.sqlite"
    mentor |= source == "shelves-v3"
    schema = {"library": 7, "folio": 7, "shelves": 8, "shelves-v2": 9, "shelves-v3": 9}[source]
    rows = []
    for run in ((1, 2, 3) if upgrade else (1, 2)):
        legacy = upgrade and run <= 2
        db = original if legacy else root / "shelves-v3" / "lab.sqlite"
        program = previous if legacy else "/usr/bin/umf-desktop"
        with subprocess.Popen([program], env={**os.environ, "XDG_DATA_HOME": home}) as app:
            try:
                wait_for_count("receipts", {1: 1, 2: 4, 3: 6}[run])
                window = xdo("search", "--onlyvisible", "--name", "^U-MindFlow$").splitlines()[0]
                xdo("windowfocus", "--sync", window)
                if run == 1:
                    xdo("type", "--delay", 35, "Senales")
                    xdo("key", "Return")
                    wait_for_count("notebooks", 1)
                    time.sleep(0.8)
                click(430, (338 if source == "library" else 378) if legacy and not mentor else 270)
                time.sleep(0.2)
                xdo("key", "ctrl+End")
                xdo("type", "--delay", 35, ["Texto", " recuperado", " nuevo"][run - 1])
                if not legacy and run >= 2:
                    xdo("key", "ctrl+a", "ctrl+b")
                    time.sleep(0.2)
                time.sleep(0.25)
                if legacy and not mentor:
                    click(806, 85)
                else:
                    xdo("key", "ctrl+s")
                wait_for_count("revisions", run)
                if not legacy and run >= 2:
                    xdo("key", "ctrl+shift+m")
                    for _ in range(50):
                        exports = list((Path.home() / "Downloads").glob("U-MindFlow-*.md"))
                        if exports:
                            break
                        time.sleep(0.1)
                    export, = exports
                    text = export.read_text(encoding="utf8")
                    assert "# Ejemplo" not in text and "**Texto recuperado" in text
                    assert "Texto libre" not in text
                    print("0.14.1 archivo Markdown verificado en Descargas", flush=True)
            finally:
                if app.poll() is None:
                    app.terminate()
                    app.wait(timeout=5)
        old_rows = rows
        rows = query("SELECT id, parent, snapshot FROM revisions ORDER BY rowid")
        assert rows[:-1] == old_rows
        revision, parent, snapshot = rows[-1]
        assert json.loads(snapshot)["schemaVersion"] == (5 if legacy and source == "library" else 6)
        assert query("PRAGMA user_version") == [(schema if legacy else 9,)]
        section, = json.loads(snapshot)["sections"]
        block, = section["blocks"]
        assert query("SELECT title, head FROM notebooks") == [("Senales", revision)]
        assert section["isBody"]
        expected = ["Texto", "Texto recuperado", "Texto recuperado nuevo"][run - 1]
        if not legacy and run >= 2:
            expected = "**" + expected + "**"
        assert block["content"]["text"] == expected, (block, expected)
        if run == 1:
            assert parent is None
            first = rows[0], section["sectionId"], block["blockId"]
        else:
            assert parent == old_rows[-1][0]
            assert first == (rows[0], section["sectionId"], block["blockId"])
        assert query("PRAGMA integrity_check") == [("ok",)]
        assert query("PRAGMA foreign_key_check") == []
        print(f"B00-13 R{run} {revision} · {block['content']['text']} · integridad ok", flush=True)
        if upgrade and run == 2:
            before = original.read_bytes()
        if run == 3 and db == original:
            print("0.14.1 R1 y R2 intactas, R3 en el mismo espacio shelves-v3", flush=True)
        elif run == 3:
            assert original.read_bytes() == before
            db = original
            assert query("SELECT id, parent, snapshot FROM revisions ORDER BY rowid") == old_rows
            assert query("SELECT head FROM notebooks") == [(old_rows[-1][0],)]
            print(f"0.14.1 R1 y R2 intactas en {original.parent.name}, R3 solo en la copia", flush=True)
