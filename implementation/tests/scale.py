"""LAB-12. Procesos nuevos, datos sintéticos, WebKit y Typst reales en una pantalla virtual."""
import json
import math
import os
from pathlib import Path
import sqlite3
import subprocess
import sys
import tempfile
import threading
from time import perf_counter

import psutil

# colecciones, cuadernos, secciones actuales, bloques actuales, revisiones, relaciones
SCENARIOS = {"S1":(2,2,10,30,10,10),"S2":(20,50,500,5000,2000,1000),
             "S3":(100,500,1000,50000,50000,100000)}

def populate(path, spec):
    courses,books,sections,blocks,revisions,relations=spec
    db=sqlite3.connect(path)
    for file in sorted((Path(__file__).resolve().parents[1]/"migrations").glob("*.sql")):
        db.executescript(file.read_text())
    db.execute("PRAGMA foreign_keys=ON")
    for c in range(courses):
        db.execute("INSERT INTO collections VALUES(?,'course',?,'',0)",(f"c{c}",f"Curso {c}"))
    for book in range(books):
        n=f"n{book}"
        c=f"c{book%courses}"
        db.execute("INSERT INTO notebooks(id,workspace,title,head) VALUES(?,'b00',?,NULL)",(n,f"Cuaderno {book}"))
        db.execute("INSERT INTO notebook_locations(notebook,collection) VALUES(?,?)",(n,c))
        items=[]
        for j in range(sections//books):
            s=book*(sections//books)+j
            body=[]
            for k in range(blocks//sections):
                text=f"Observación {book} del campo en el punto {s} y la superficie {k}. Medición independiente."
                if s==sections-1 and k==1:
                    text+=" Testigo longitudinal."
                body.append(dict(type="paragraph",content=dict(text=text),blockId=f"b{s}-{k}"))
            items.append(dict(sectionId=f"s{s}",title=f"Campo {s}",parentSectionId=None,blocks=body))
        raw=json.dumps(dict(schemaVersion=3,notebookId=n,sections=items),separators=(",",":"),ensure_ascii=False)
        prev=None
        for r in range(revisions//books):
            rev=f"r{book}-{r}"
            db.execute("INSERT INTO revisions(id,notebook,parent,snapshot) VALUES(?,?,?,?)",
                       (rev,n,prev,raw.replace("Observación",f"Versión {r} · Observación",1)))
            prev=rev
        db.execute("UPDATE notebooks SET head=? WHERE id=?",(prev,n))
        for row in items:
            s=row["sectionId"]
            db.execute("INSERT INTO elements VALUES(?,?,?,?,?,0)",("e"+s[1:],row["title"],n,s,prev))
            db.execute("INSERT INTO placements VALUES(?,?)",(c,"e"+s[1:]))
    db.executemany("INSERT INTO relations(id,source,target,kind,justification) VALUES(?,?,?,'dependsOn','Usa el resultado del campo')",
        ((f"edge{i}",f"e{(i+1+i//sections)%sections}",f"e{i%sections}") for i in range(relations)))
    db.commit()
    assert not db.execute("PRAGMA foreign_key_check").fetchall()
    assert db.execute("PRAGMA quick_check").fetchone()==("ok",)
    assert tuple(db.execute(f"SELECT count(*) FROM {table}").fetchone()[0] for table in
                 ("collections","notebooks","elements","revisions","relations"))==(courses,books,sections,revisions,relations)
    assert sum(len(s["blocks"]) for (snap,) in db.execute("SELECT snapshot FROM revisions JOIN notebooks ON revisions.id=notebooks.head")
               for s in json.loads(snap)["sections"])==blocks
    db.close()

def measure(program,home):
    env={k:v for k,v in os.environ.items() if not k.endswith(("_API_KEY","_AUTH_TOKEN"))}
    env.update(XDG_DATA_HOME=home,UMF_SCALE="1")
    done=threading.Event()
    peak=0
    def sample(pid):
        nonlocal peak
        while not done.is_set():
            try:
                parent=psutil.Process(pid)
                peak=max(peak,sum(p.memory_info().rss for p in [parent,*parent.children(recursive=True)]))
            except psutil.Error:
                pass
            done.wait(0.05)
    start=perf_counter()
    result=None
    with subprocess.Popen(["timeout","90",program],env=env,stdout=subprocess.PIPE,text=True) as app:
        sampler=threading.Thread(target=sample,args=(app.pid,),daemon=True)
        sampler.start()
        for line in app.stdout:
            if line.strip()=="B00 INTERACTIVE":
                ready=(perf_counter()-start)*1000
            if line.startswith("B00 PASS "):
                result=json.loads(line[9:])
            if line.startswith("B00 FAIL"):
                print(line,flush=True)
        done.set()
        sampler.join()
        assert app.wait()==0 and result
    return {"start":ready,**result,"rssMiB":peak/1048576}

def main():
    program,output=sys.argv[1:3]
    times=int(sys.argv[3]) if len(sys.argv)>3 else 20
    results={}
    for name in sys.argv[4:] or SCENARIOS:
        spec=SCENARIOS[name]
        with tempfile.TemporaryDirectory(prefix="umf-scale-") as home:
            base=Path(home,"org.umindflow.desktop","shelves-v3")
            base.mkdir(parents=True)
            (base/"synthetic").touch()
            db=base/"lab.sqlite"
            populate(db,spec)
            print(name,"listo",db.stat().st_size,flush=True)
            row={"scenario":spec,"bytes":db.stat().st_size,"samples":[]}
            for i in range(times):
                values=measure(program,home)
                row["samples"].append(values)
                print(name,i+1,*(f"{k}={v:.1f}" for k,v in values.items()),flush=True)
            row["finalBytes"]=sum(p.stat().st_size for p in base.glob("lab.sqlite*"))
            for q in (50,95):
                row[f"p{q}"]={k:round(sorted(x[k] for x in row["samples"])[math.ceil(times*q/100)-1],2) for k in values}
            results[name]=row
            Path(output).write_text(json.dumps(results,indent=2)+"\n")
            print(name,row["p95"],flush=True)

if __name__=="__main__":
    main()
