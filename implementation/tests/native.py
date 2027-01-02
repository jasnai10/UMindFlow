"""Prueba en catorce procesos de Tauri. Ejecutar en una pantalla virtual privada."""
import json
import shutil
import os
from pathlib import Path
import sqlite3
import subprocess
import sys
import tempfile

with tempfile.TemporaryDirectory(prefix="umf-native-") as home:
    directory = Path(home, "org.umindflow.desktop", "shelves-v3")
    directory.mkdir(parents=True)
    (directory / "synthetic").touch()
    db = directory / "lab.sqlite"
    # Ninguna credencial real llega a la ventana de prueba.
    env = {k: v for k,v in os.environ.items() if k not in {"OPENAI_API_KEY","ANTHROPIC_API_KEY","GEMINI_API_KEY","ANTHROPIC_AUTH_TOKEN"}}
    env.update(XDG_DATA_HOME=home,OPENAI_API_KEY="synthetic-ui-only")
    for phase in ["root", "interrupted", "restore-conflict", "editor", "reopen", "proposal", "requested", "reconcile", "provenance", "assistance", "graph", "recovery","studio","restored"]:
        options=[]
        if phase=="restored":
            destination,=(directory.parent/"recovered").glob("*/lab.sqlite")
            options=["--recovered="+destination.parent.name]
            env.pop("OPENAI_API_KEY", None)
        with subprocess.Popen(["timeout", "60", sys.argv[1],*options], encoding="utf8",
                              stdout=subprocess.PIPE, env=env) as app:
            passed = False
            for line in app.stdout:
                print(line.strip(), flush=True)
                if line.strip() == "B00 CAPTURE" and len(sys.argv) > 2:
                    subprocess.run(["import", "-window", "U-MindFlow", sys.argv[2]], check=True)
                if line.strip() == "B00 COMPARISON" and len(sys.argv) > 3:
                    subprocess.run(["import", "-window", "U-MindFlow", sys.argv[3]], check=True)
                if line.strip() == "B00 EDITOR" and len(sys.argv) > 4:
                    subprocess.run(["import", "-window", "U-MindFlow", sys.argv[4]], check=True)
                for i, name in enumerate(["OUTLINE", "PROPOSAL", "CONFLICT", "INDEX", "ASSISTANCE", "MAP", "VISUAL","BOOK"], start=5):
                    if line.strip() == "B00 " + name and len(sys.argv) > i:
                        subprocess.run(["import", "-window", "U-MindFlow", sys.argv[i]], check=True)
                for i,name in enumerate(["IMPACT","LEARNING","DIAGNOSIS","ARCHIVE"],start=14):
                    if line.strip() == "B00 " + name and len(sys.argv)>i:
                        subprocess.run(["import","-window","U-MindFlow",sys.argv[i]],check=True)
                if line.strip() == "B00 FAULT":
                    with sqlite3.connect(db) as conn:
                        conn.execute("CREATE TRIGGER fault BEFORE UPDATE OF head ON notebooks BEGIN SELECT RAISE(ABORT,'test'); END")
                    conn.close()
                passed |= line.strip() == "B00 PASS " + phase
            assert app.wait() == 0 and passed, phase
        with sqlite3.connect(db) as conn:
            assert conn.execute("PRAGMA integrity_check").fetchone() == ("ok",)
            assert conn.execute("PRAGMA foreign_key_check").fetchall() == []
            if phase == "root":
                assert conn.execute("SELECT count(*) FROM receipts WHERE operation='open_workspace'").fetchone() == (1,)
            if phase == "interrupted":
                conn.execute("DROP TRIGGER fault")
                assert conn.execute("SELECT count(*) FROM revisions").fetchone() == (3,)
            if phase == "restore-conflict":
                assert conn.execute("SELECT count(*) FROM revisions").fetchone() == (7,)
                assert conn.execute("SELECT count(*) FROM receipts WHERE operation IN ('commit_revision','restore_revision')").fetchone() == (7,)
            if phase == "reopen":
                export, = (directory.parent / "exports").glob("*.md")
                text = export.read_text(encoding="utf8")
                assert "## Velocidad media" in text and "- Metro\n- Segundo" in text
                assert "$$\nv=\\frac{d}{t}\n$$" in text
                rows = conn.execute("SELECT snapshot FROM revisions WHERE notebook=(SELECT id FROM notebooks WHERE title='Mecánica') ORDER BY rowid")
                a,b,c,d = [json.loads(row[0])["sections"] for row in rows]
                assert a == d
                assert c[1]["parentSectionId"] == a[0]["sectionId"]
                assert c[1]["blocks"][1]["content"]["source"] == r"v=\frac{d}{t}"
                assert c[1]["blocks"] == a[1]["blocks"]
                assert all(part["predecessorIds"] == [a[0]["blocks"][0]["blockId"]] for part in b[0]["blocks"])
                assert c[0]["blocks"][0]["predecessorIds"] == [part["blockId"] for part in b[0]["blocks"]]
                print("LAB-03 Markdown, jerarquía, bloques, precedencia y restauración correctos")
            if phase == "provenance":
                rows = conn.execute("SELECT id,parent,source,snapshot FROM revisions WHERE notebook=(SELECT id FROM notebooks WHERE title='Mecánica') ORDER BY rowid").fetchall()
                assert len(rows)==10 and rows[9][2]==rows[6][0] and rows[9][3]==rows[6][3]
                results = conn.execute("SELECT p.origin,p.base,r.against,r.revision,r.status,r.decisions,r.reconciliation FROM proposals p JOIN proposal_resolutions r ON p.id=r.proposal ORDER BY p.rowid").fetchall()
                assert len(results)==3 and results[0][:5]==('manual',rows[4][0],rows[4][0],rows[5][0],'partiallyApplied')
                assert [v['action'] for v in json.loads(results[0][5])]==['accept','edit','reject']
                assert results[1][:5]==('simulation',rows[5][0],rows[7][0],rows[8][0],'applied') and results[1][6]
                assert results[2][3:5]==(None,'rejected')
                assert conn.execute("SELECT count(*) FROM reconciliations").fetchone()==(2,)
                print("LAB-04/05 selección, rechazo, procedencia, doble conflicto y restauración verificados")
            if phase in ("recovery","studio"):
                assert conn.execute("SELECT status FROM impact_reviews").fetchall()==[("reviewRequired",)]
                kinds=[row[0] for row in conn.execute("SELECT kind FROM attempt_entries ORDER BY position")]
                assert kinds==["response","hint"] + (["submitted","assessment","assessment","assessment"] if phase=="studio" else [])
            if phase == "restored":
                with sqlite3.connect(destination) as restored:
                    for name in ("attempts","attempt_entries","diagnoses","contrasts","impact_reviews","placements","figures","relations","proposals","proposal_resolutions","interventions","notebook_locations"):
                        sql = f"SELECT * FROM {name} ORDER BY rowid"
                        assert conn.execute(sql).fetchall() == restored.execute(sql).fetchall(), name
                    sql="SELECT id,parent,snapshot FROM revisions ORDER BY rowid"
                    assert conn.execute(sql).fetchall()==restored.execute(sql).fetchall()[:-1]
                    assert restored.execute("SELECT count(*) FROM drafts").fetchone()==(0,)
                    assert conn.execute("SELECT count(*) FROM drafts").fetchone()==(1,)
                    assert restored.execute("PRAGMA foreign_key_check").fetchall()==[]
                    assert restored.execute("PRAGMA integrity_check").fetchone()==("ok",)
                restored.close()
                print("LAB-10/11 recuperación sin claves, contraste y archivos independientes verificados")
            if phase == "studio":
                print("LAB-08/09 decisión recuperada, intento anterior a la ayuda y tres valoraciones separadas")
                folder = directory.parent / "exports"
                pdf, = folder.glob("*.pdf")
                md, = (p.read_text() for p in folder.glob("*.md") if "data:image/png" in p.read_text())
                assert "<!-- umf:typst" in md and "<!-- umf:note hypothesis" in md and "base64,iVBORw0KG" in md
                project, = folder.glob("*/book.typ")
                info = subprocess.run(["pdfinfo",pdf], capture_output=True, text=True, check=True)
                assert not info.stderr and "2.0" in info.stdout
                output = subprocess.check_output(["pdftotext",pdf,"-"], text=True)
                assert all(s in output for s in ["Electromagnetismo", "Índice general", "Índice de figuras", "placas paralelas", "Comprobación", "3 de "])
                assert "interventionId" not in output and "notebookId" not in output
                assert "assetId" not in project.with_name("data.json").read_text()
                subprocess.run(["typst","compile","--root",project.parent,"--ignore-system-fonts","--pdf-standard","2.0",project,project.with_name("new.pdf")],check=True)
                if len(sys.argv)>13:
                    shutil.copyfile(pdf,sys.argv[13])
                print("Libro y proyecto Typst verificados con texto, imagen, hipótesis, índice y numeración")
            if phase == "recovery":
                assert conn.execute("SELECT count(*) FROM elements").fetchone() == (2,)
                assert conn.execute("SELECT count(*) FROM placements").fetchone() == (4,)
                assert conn.execute("SELECT count(*) FROM relations WHERE retired=0").fetchone() == (1,)
                assert conn.execute("SELECT count(*) FROM collections c WHERE NOT EXISTS (SELECT 1 FROM placements p WHERE p.collection=c.id)").fetchone() == (3,)
                assert conn.execute("SELECT count(*) FROM notebook_locations WHERE removed IS NULL").fetchone()==(2,)
                assert conn.execute("SELECT count(*) FROM figures").fetchone()==(1,)
                assert conn.execute("SELECT json_extract(data,'$.errorCode') FROM interventions ORDER BY rowid").fetchall() == [('invalid',),('unavailable',),('unsupported',),(None,),(None,)]
                assert conn.execute("SELECT p.origin,r.status FROM proposals p JOIN proposal_resolutions r ON p.id=r.proposal JOIN interventions i ON i.id=p.intervention").fetchall() == [('fixture','applied')]
                print("LAB-06/07 historial, selección, fallos, curso aislado, referencias y relación recuperados")
        conn.close()
