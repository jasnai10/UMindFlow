"""Biblioteca temporal con ratón XTEST en la pantalla virtual de xvfb-run."""
import ctypes
import time
import os
from pathlib import Path
import sqlite3
import subprocess
import sys
import tempfile

def drag(points, screenshot):
    # Usar únicamente el servidor virtual creado para esta ejecución.
    if not Path(os.environ.get("XAUTHORITY", "")).parent.name.startswith("xvfb-run."):
        raise RuntimeError("Ejecutar la prueba con xvfb-run -a")
    x11 = ctypes.CDLL("libX11.so.6")
    xtst = ctypes.CDLL("libXtst.so.6")
    x11.XOpenDisplay.restype = ctypes.c_void_p
    display = ctypes.c_void_p(x11.XOpenDisplay(None))
    assert display
    x, y, end_x, end_y = points
    def move(px, py):
        xtst.XTestFakeMotionEvent(display, -1, px, py, 0)
        x11.XSync(display, 0)
        time.sleep(0.04)
    try:
        move(x, y)
        xtst.XTestFakeButtonEvent(display, 1, 1, 0)
        for step in range(1, 9):
            move(x + (end_x-x)*step//8, y + (end_y-y)*step//8)
        time.sleep(0.7)
        if screenshot:
            subprocess.run(["import","-window","U-MindFlow",screenshot],check=True)
    finally:
        xtst.XTestFakeButtonEvent(display, 1, 0, 0)
        x11.XSync(display, 0)
        move(345, 515)
        x11.XCloseDisplay(display)


with tempfile.TemporaryDirectory(prefix="umf-folders-") as home:
    base = Path(home, "org.umindflow.desktop", "shelves-v3")
    base.mkdir(parents=True)
    (base / "synthetic").touch()
    env = {k:v for k,v in os.environ.items() if not k.endswith(("_API_KEY", "_AUTH_TOKEN"))}
    env.update(XDG_DATA_HOME=home, UMF_FOLDERS="1")
    for phase in ("folders","reopened","restored"):
        with subprocess.Popen(["timeout","65",sys.argv[1]],env=env,text=True,stdout=subprocess.PIPE) as app:
            passed = False
            for line in app.stdout:
                print(line.strip(),flush=True)
                if line.startswith("B00 DRAG "):
                    _, _, label, *coords = line.split()
                    drag(list(map(int,coords)),sys.argv[2]+label+".png" if len(sys.argv)>2 else None)
                if line.strip() in ("B00 FOLDERS","B00 SUBFOLDER","B00 MENU","B00 CONFIRM","B00 TRASH") and len(sys.argv)>2:
                    subprocess.run(["import","-window","U-MindFlow",sys.argv[2]+line.split()[1]+".png"],check=True)
                passed |= line.strip()=="B00 PASS "+phase
            assert app.wait()==0 and passed
    with sqlite3.connect(base/"lab.sqlite") as db:
        assert db.execute("SELECT count(*) FROM collections").fetchone()==(0,)
        assert db.execute("SELECT count(*) FROM folders WHERE trash_id IS NULL").fetchone()==(4,)
        assert db.execute("SELECT count(*) FROM notebooks WHERE trash_id IS NULL").fetchone()==(4,)
        assert db.execute("SELECT n.title FROM notebooks n JOIN folders f ON f.id=n.folder JOIN folders p ON p.id=f.parent WHERE p.title='Física' AND f.title='Electromagnetismo' ORDER BY n.rowid").fetchall()==[("Electrostática",),("Magnetostática",)]
        assert db.execute("SELECT count(*) FROM library_trash").fetchone()==(1,)
        assert db.execute("PRAGMA integrity_check").fetchone()==("ok",)
        assert not db.execute("PRAGMA foreign_key_check").fetchall()
    print("Arrastre, cambio de nombre, papelera y recuperación del borrador verificados")
