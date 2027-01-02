"""Ensayo del constructor en dos arranques de WebKit con una biblioteca aislada."""

import ctypes
import time
import json
import os
from pathlib import Path
import sqlite3
import sys
import tempfile
from workbench import setup, exercise


def drag(x, y, left, top, delay):
    # Usar el puntero nativo solo en la pantalla de pruebas.
    if not Path(os.environ.get("XAUTHORITY", "")).parent.name.startswith("xvfb-run."):
        raise RuntimeError("Ejecutar la prueba con xvfb-run -a")
    x11 = ctypes.CDLL("libX11.so.6")
    xtst = ctypes.CDLL("libXtst.so.6")
    x11.XOpenDisplay.restype = ctypes.c_void_p
    display = ctypes.c_void_p(x11.XOpenDisplay(None))
    assert display
    try:
        xtst.XTestFakeMotionEvent(display, -1, x, y, 0)
        xtst.XTestFakeButtonEvent(display, 1, 1, 0)
        x11.XSync(display, 0)
        time.sleep(delay / 1000)
        for n in range(1, 13):
            xtst.XTestFakeMotionEvent(display, -1, x + (left - x) * n // 12, y + (top - y) * n // 12, 0)
            x11.XSync(display, 0)
            time.sleep(.018)
        time.sleep(.15)
        xtst.XTestFakeButtonEvent(display, 1, 0, 0)
        x11.XSync(display, 0)
    finally:
        x11.XCloseDisplay(display)


def main(binary, destination):
    output = Path(destination)
    output.mkdir(parents=True, exist_ok=True)
    os.environ["UMF_COMPOSER"] = "1"
    with tempfile.TemporaryDirectory(prefix="umf-composer-") as home:
        root = Path(home, "org.umindflow.desktop", "shelves-v3")
        root.mkdir(parents=True)
        (root / "synthetic").touch()
        path = root / "lab.sqlite"
        setup(path)
        exercise(binary, output, home, "composer", drag)
        exercise(binary, output, home, "reopen")
        with sqlite3.connect(path) as db:
            assert db.execute("PRAGMA integrity_check").fetchone() == ("ok",)
            assert db.execute("PRAGMA foreign_key_check").fetchall() == []
            revision, = db.execute("SELECT snapshot FROM revisions").fetchone()
            snapshot = json.loads(revision)
            assert snapshot["schemaVersion"] == 8
            assert snapshot["layout"]["columns"] == 3
            assert snapshot["layout"]["footer"] == "Apuntes de Física"
            assert len(snapshot["sections"]) == 3
            ordered = next(s for s in snapshot["sections"] if s["title"] == "Introducción")["blocks"]
            assert ordered[0]["content"]["text"].startswith("Segunda idea\nEl campo")
            assert ordered[1]["content"]["text"] == "Una idea más"
            assert ordered[2]["content"]["text"] == "Tercera idea"
            assert ordered[3]["content"]["styles"][0]["columns"] == 2
            assert db.execute("SELECT COUNT(*) FROM revisions").fetchone() == (1,)
        db.close()


if __name__ == "__main__":
    main(*sys.argv[1:3])
