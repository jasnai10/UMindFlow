"""Ejercicio nativo de la edición con perfiles, sin leer ni modificar cuadernos reales."""
import ctypes
import json
import os
from pathlib import Path
import shutil
import sqlite3
import subprocess
import sys
import tempfile

def play_in_virtual_display():
    if not Path(os.environ.get("XAUTHORITY", "")).parent.name.startswith("xvfb-run."):
        raise RuntimeError("Ejecutar la prueba con xvfb-run -a")
    x11 = ctypes.CDLL("libX11.so.6")
    xtst = ctypes.CDLL("libXtst.so.6")
    x11.XOpenDisplay.restype = ctypes.c_void_p
    display = ctypes.c_void_p(x11.XOpenDisplay(None))
    assert display
    try:
        space = x11.XKeysymToKeycode(display, 0x20)
        assert space
        xtst.XTestFakeKeyEvent(display, space, 1, 0)
        xtst.XTestFakeKeyEvent(display, space, 0, 0)
        x11.XSync(display, 0)
    finally:
        x11.XCloseDisplay(display)


with tempfile.TemporaryDirectory(prefix="umf-writer-") as home:
    root = Path(home, "org.umindflow.desktop")
    folder = root / "shelves-v3"
    folder.mkdir(parents=True)
    (folder / "synthetic").touch()
    env = {k: v for k, v in os.environ.items() if not k.endswith(("_API_KEY", "_AUTH_TOKEN"))}
    env.update(XDG_DATA_HOME=home, UMF_WRITER="1")
    for phase in ("writer", "reopened"):
        with subprocess.Popen(["timeout", "70", sys.argv[1]], env=env, encoding="utf8", stdout=subprocess.PIPE) as app:
            passed = False
            for line in app.stdout:
                print(line.strip(), flush=True)
                if line.strip() == "B00 PLAY":
                    play_in_virtual_display()
                if line.strip() in ("B00 VISUAL", "B00 SOURCE", "B00 TEX") and len(sys.argv) > 2:
                    subprocess.run(["import", "-window", "U-MindFlow", sys.argv[2] + line.split()[1] + ".png"], check=True)
                passed |= line.strip() == "B00 PASS " + phase
            assert app.wait() == 0 and passed
    restored, = root.glob("recovered/*/lab.sqlite")
    for path in (folder / "lab.sqlite", restored):
        with sqlite3.connect(path) as db:
            assert db.execute("PRAGMA user_version").fetchone() == (9,)
            assert db.execute("PRAGMA integrity_check").fetchone() == ("ok",)
            assert db.execute("PRAGMA foreign_key_check").fetchall() == []
            data = [json.loads(x[0]) for x in db.execute("SELECT snapshot FROM revisions ORDER BY rowid")]
            assert len(data) == 2 and data[1]["layout"]["columns"] == 2
            assert data[0]["sections"] == data[1]["sections"][1:]
            assert data[1]["sections"][0]["isBody"]
            assert db.execute("SELECT mime, length(bytes) FROM media ORDER BY rowid").fetchall() == [("audio/wav", 8044), ("video/webm", 713)]
        db.close()
    path, = (root / "exports").glob("*/main.typ")
    for ext in ("typ","md","tex"):
        main, = (root / "exports").glob("*/main." + ext)
        assert "Resultados" in main.read_text()
        assert not (main.parent / "sections").exists()
    assert (path.parent / "media-1.wav").stat().st_size == 8044
    assert (path.parent / "media-2.webm").stat().st_size == 713
    pdf, = (root / "exports").glob("*.pdf")
    text = subprocess.check_output(["pdftotext", pdf, "-"], text=True)
    assert "Longitud de onda" in text.split("\f")[0] and "Laboratorio de ondas" in text and "50 Hz" in text
    if len(sys.argv) > 2:
        shutil.copyfile(pdf, sys.argv[2] + "SOURCE.pdf")
    print("Fuente, PDF, dos revisiones, copia de recursos y reapertura verificados")
