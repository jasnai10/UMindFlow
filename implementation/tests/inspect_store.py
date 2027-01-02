"""Lector de contraste independiente del núcleo Rust, para la muestra R3."""
import json
import sqlite3
import sys
from pathlib import Path

db = sqlite3.connect(Path(sys.argv[1]).as_uri() + "?mode=ro", uri=True)
assert db.execute("PRAGMA integrity_check").fetchall() == [("ok",)]
assert not db.execute("PRAGMA foreign_key_check").fetchall()
assert db.execute("PRAGMA journal_mode").fetchone() == ("wal",)
(n, head), = db.execute("SELECT id,head FROM notebooks")
rows = db.execute("SELECT id,parent,snapshot FROM revisions ORDER BY rowid").fetchall()
chain = [row[0] for row in rows]
assert len(rows) == 3 and head == chain[-1]
assert [row[1] for row in rows] == [None, *chain[:-1]]
snapshots = [json.loads(row[2]) for row in rows]
assert all(doc["notebookId"] == n for doc in snapshots)
a, b, c = [doc["sections"] for doc in snapshots]
assert a[::-1] == b and c[0] == b[0]
assert c[1]["sectionId"] == a[0]["sectionId"]
block = c[1]["blocks"][0]
assert block["blockId"] == a[0]["blocks"][0]["blockId"]
assert block["content"]["text"] == "Explicación revisada"
assert a[0]["blocks"][0]["content"]["text"] == "Primera explicación"
receipts = list(db.execute("SELECT request,input,result FROM receipts WHERE operation='commit_revision' ORDER BY rowid"))
assert len(receipts) == 3
for i, (key, raw, result) in enumerate(receipts):
    payload = json.loads(raw)["payload"]
    assert key == payload["requestId"] and payload["expectedRevisionId"] == rows[i][1]
    data = json.loads(result)["data"]
    assert data["revisionId"] == chain[i] and data["notebookId"] == n
assert json.loads(receipts[0][2])["data"]["assignedIds"] == {
    "local-a": a[0]["sectionId"], "local-b": a[1]["sectionId"], "local-p": block["blockId"]}
print(json.dumps(dict(notebook=n, chain=chain, block=block["blockId"],
                      sqlite=sqlite3.sqlite_version, integrity="ok", foreign_keys=0, receipts=len(receipts))))
