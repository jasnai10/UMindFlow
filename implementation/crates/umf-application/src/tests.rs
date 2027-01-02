use super::*;
use rusqlite::{Connection, params};
use std::{
    fs,
    io::{BufRead, BufReader},
    path::PathBuf,
    process::{Command, Stdio},
    sync::Barrier,
};

struct Temp(PathBuf);
impl Temp {
    fn new() -> Self {
        let dir = std::env::temp_dir().join(format!("umf-{}", id()));
        fs::create_dir(&dir).unwrap();
        Self(dir)
    }
    fn path(&self) -> PathBuf {
        self.0.join("lab.sqlite")
    }
    fn copy(&self) -> Self {
        let out = Self::new();
        fs::copy(self.path(), out.path()).unwrap();
        out
    }
    fn open(&self) -> Lab {
        open(&self.path())
    }
    fn db(&self) -> Connection {
        Connection::open(self.path()).unwrap()
    }
}
impl Drop for Temp {
    fn drop(&mut self) {
        let _ = fs::remove_dir_all(&self.0);
    }
}
fn open(path: &Path) -> Lab {
    let lab = Lab::open(path).unwrap();
    ok(
        &lab,
        "open_workspace",
        json!({"workspaceId":"b00","requestId":id()}),
    );
    lab
}
fn call(l: &Lab, op: &str, p: Value) -> Value {
    l.invoke(op, json!({"contractVersion":1,"payload":p}))
}
fn ok(l: &Lab, op: &str, p: Value) -> Value {
    let mut result = call(l, op, p);
    assert_eq!(result["status"], "success", "{op} {result}");
    result["data"].take()
}
fn fails(l: &Lab, op: &str, p: Value, code: &str) {
    let result = call(l, op, p);
    assert_eq!(result["error"]["code"], code, "{op} {result}");
    validate(op, "response", &result).unwrap();
}
fn create(l: &Lab) -> Value {
    let n = ok(
        l,
        "create_notebook",
        json!({"workspaceId":"b00","requestId":id(),"title":"Señales"}),
    );
    assert!(n["headRevisionId"].is_null());
    n["notebookId"].clone()
}
#[test]
fn library_projects_divisions_from_head_or_current_draft_without_document_text() {
    let dir = Temp::new();
    let lab = dir.open();
    let n = create(&lab);
    let select = |p| ok(&lab, "list_notebooks", p)["notebooks"][0].take();
    let tree = || select(json!({"withDivisions":true}));
    assert_eq!(tree(), select(json!({})));
    let page = json!({"format":"typst","columns":1,"header":"","footer":"","preamble":"Privado"});
    let mut layout = page.clone();
    layout["divisions"] = json!([
        {"id":"b","title":"Ondas","color":"green","layout":page},
        {"id":"a","title":"Campos","color":"blue","layout":page}
    ]);
    let mut request = root(&n);
    request["changes"]
        .as_array_mut()
        .unwrap()
        .push(json!({"operation":"setLayout","layout":layout}));
    let head = ok(&lab, "commit_revision", request)["revisionId"].take();
    let saved = tree();
    assert!(saved.get("sections").is_none() && saved.get("baseTab").is_none());
    assert_eq!(
        saved["divisions"],
        json!([
            {"id":"b","title":"Ondas","color":"green"},
            {"id":"a","title":"Campos","color":"blue"}
        ])
    );
    assert!(select(json!({})).get("divisions").is_none());
    assert!(
        select(json!({"withSections":true}))
            .get("divisions")
            .is_none()
    );
    layout["baseTab"] = json!({"title":"Apuntes","color":"ochre"});
    layout["divisions"][1]["title"] = json!("Campos eléctricos");
    let draft =
        json!({"layout":layout,"sections":[],"ops":[{"operation":"setLayout","layout":layout}]});
    let result = ok(
        &lab,
        "save_draft",
        json!({"notebookId":n,"expectedRevisionId":head,"expectedDraftId":null,"draft":draft}),
    );
    let changed = tree();
    assert_eq!(changed["baseTab"], layout["baseTab"]);
    assert_eq!(changed["divisions"][1]["title"], "Campos eléctricos");
    assert!(!changed.to_string().contains("Privado"));
    assert!(
        select(json!({"withSections":true,"withDivisions":true}))["sections"][0]["searchText"]
            .as_str()
            .unwrap()
            .contains("Primera explicación")
    );
    ok(
        &lab,
        "save_draft",
        json!({"notebookId":n,"expectedRevisionId":head,"expectedDraftId":result["generation"],"draft":null}),
    );
    assert_eq!(tree(), saved);
}

fn root(n: &Value) -> Value {
    json!({"requestId":id(),"notebookId":n,"expectedRevisionId":null,"changes":[
        {"operation":"createSection","sectionId":"local-a","title":"Definición","parentSectionId":null,"index":0},
        {"operation":"createSection","sectionId":"local-b","title":"Ejemplo","parentSectionId":null,"index":1},
        {"operation":"insertBlock","sectionId":"local-a","blockId":"local-p","index":0,"newContent":{"type":"paragraph","text":"Primera explicación"}}
    ]})
}
fn notebook(l: &Lab, n: &Value) -> Value {
    ok(l, "get_notebook", json!({"notebookId":n}))
}
fn history(l: &Lab, n: &Value) -> Value {
    ok(l, "list_revisions", json!({"notebookId":n}))["revisions"].take()
}
fn read(l: &Lab, n: &Value, r: &Value) -> Value {
    ok(l, "get_revision", json!({"notebookId":n,"revisionId":r}))
}
fn replace(n: &Value, r: &Value, b: &Value, text: &str) -> Value {
    json!({
        "requestId": id(), "notebookId": n, "expectedRevisionId": r,
        "changes": [{
            "operation": "replaceBlock", "targetBlockId": b,
            "newContent": {"type": "paragraph", "text": text}
        }]
    })
}
fn move_section(n: &Value, base: &Value, section: &Value, parent: &Value) -> Value {
    json!({
        "requestId": id(), "notebookId": n, "expectedRevisionId": base,
        "changes": [{
            "operation": "moveSection", "sectionId": section,
            "parentSectionId": parent, "index": 0
        }]
    })
}
fn restore(n: &Value, r: &Value, source: &Value) -> Value {
    json!({"requestId":id(),"notebookId":n,"expectedRevisionId":r,"sourceRevisionId":source})
}
struct Seed {
    file: Temp,
    n: Value,
    r1: Value,
    r2: Value,
    r3: Value,
    b: Value,
}
impl Seed {
    fn new() -> Self {
        let file = Temp::new();
        let lab = file.open();
        let n = create(&lab);
        let one = ok(&lab, "commit_revision", root(&n));
        let r1 = one["revisionId"].clone();
        let s2 = &one["assignedIds"]["local-b"];
        let b = one["assignedIds"]["local-p"].clone();
        let r2 = ok(
            &lab,
            "commit_revision",
            move_section(&n, &r1, s2, &Value::Null),
        )["revisionId"]
            .take();
        let r3 = ok(
            &lab,
            "commit_revision",
            replace(&n, &r2, &b, "Explicación revisada"),
        )["revisionId"]
            .take();
        drop(lab);
        Self {
            file,
            n,
            r1,
            r2,
            r3,
            b,
        }
    }
    fn update(&self) -> Value {
        replace(&self.n, &self.r3, &self.b, "Nueva explicación")
    }
    fn intact(&self, l: &Lab) {
        assert_eq!(notebook(l, &self.n)["headRevisionId"], self.r3);
        assert_eq!(history(l, &self.n).as_array().unwrap().len(), 3)
    }
}
#[test]
fn b00_02_03_authority_first_revision_restart() {
    let f = Temp::new();
    let l = Lab::open(&f.path()).unwrap();
    fails(
        &l,
        "open_workspace",
        json!({"requestId":"a","workspaceId":"other"}),
        "ACCESS_DENIED",
    );
    fails(
        &l,
        "get_notebook",
        json!({"notebookId":"n"}),
        "ACCESS_DENIED",
    );
    assert_eq!(
        l.invoke("open_workspace", json!({"contractVersion":2,"payload":{}}))["error"]["code"],
        "INCOMPATIBLE_SCHEMA"
    );
    assert_eq!(count(&f.db(), "receipts"), 0);
    drop(l);
    let l = f.open();
    let n = create(&l);
    assert!(notebook(&l, &n)["snapshot"].is_null());
    let mut wrong = root(&n);
    wrong["expectedRevisionId"] = json!("unknown");
    fails(&l, "commit_revision", wrong, "REVISION_CONFLICT");
    let one = ok(&l, "commit_revision", root(&n));
    drop(l);
    let l = f.open();
    fails(&l, "commit_revision", root(&n), "REVISION_CONFLICT");
    let h = history(&l, &n);
    assert_eq!(h.as_array().unwrap().len(), 1);
    assert!(h[0]["parentRevisionId"].is_null());
    assert_eq!(notebook(&l, &n)["headRevisionId"], one["revisionId"]);
    assert_eq!(
        notebook(&l, &n)["snapshot"]["sections"][0]["blocks"][0]["blockId"],
        one["assignedIds"]["local-p"]
    );
}
#[test]
fn b00_04_05_06_identity_history_and_restore() {
    let s = Seed::new();
    let f = s.file.copy();
    let l = f.open();
    let [a, b, c] = [&s.r1, &s.r2, &s.r3].map(|r| read(&l, &s.n, r));
    let sections = &a["snapshot"]["sections"];
    assert_eq!(b["snapshot"]["sections"], json!([sections[1], sections[0]]));
    let mut expected = b["snapshot"].clone();
    expected["sections"][1]["blocks"][0]["content"]["text"] = json!("Explicación revisada");
    assert_eq!(expected, c["snapshot"]);
    assert!(a["revision"]["parentRevisionId"].is_null());
    assert_eq!(b["revision"]["parentRevisionId"], s.r1);
    assert_eq!(c["revision"]["parentRevisionId"], s.r2);
    s.intact(&l);
    let bad = s.file.copy();
    let t = bad.open();
    let s2 = &sections[1]["sectionId"];
    fails(
        &t,
        "commit_revision",
        move_section(&s.n, &s.r3, s2, s2),
        "INVALID_STRUCTURE",
    );
    s.intact(&t);
    let four = ok(&l, "restore_revision", restore(&s.n, &s.r3, &s.r1));
    let five = ok(
        &l,
        "restore_revision",
        restore(&s.n, &four["revisionId"], &s.r3),
    );
    assert_eq!(four["snapshot"], a["snapshot"]);
    assert_eq!(five["snapshot"], c["snapshot"]);
    let h = history(&l, &s.n);
    assert_eq!(h.as_array().unwrap().len(), 5);
    assert_eq!(h[0]["parentRevisionId"], four["revisionId"]);
    assert_eq!(h[0]["restoredFromRevisionId"], s.r3);
    assert_eq!(h[1]["parentRevisionId"], s.r3);
    assert_eq!(h[1]["restoredFromRevisionId"], s.r1);
    assert_eq!(
        read(&l, &s.n, &four["revisionId"])["snapshot"],
        a["snapshot"]
    );
}
fn count(db: &Connection, table: &str) -> i64 {
    db.query_row(&format!("SELECT count(*) FROM {table}"), [], |r| r.get(0))
        .unwrap()
}
#[test]
#[cfg(unix)]
fn b00_07_permission_and_rollback() {
    use std::os::unix::fs::PermissionsExt;
    let s = Seed::new();
    let f = s.file.copy();
    fs::set_permissions(f.path(), fs::Permissions::from_mode(0o400)).unwrap();
    let failure = Lab::open(&f.path()).err();
    fs::set_permissions(f.path(), fs::Permissions::from_mode(0o600)).unwrap();
    let failure = failure.expect("Ejecutar sin privilegios de root");
    println!("B00-07 read-only {:?}", failure);
    assert_eq!(failure.code, "STORAGE_FAILURE");
    s.intact(&f.open());
    let f = s.file.copy();
    let l = f.open();
    let db = f.db();
    db.execute_batch("CREATE TRIGGER stop BEFORE UPDATE OF head ON notebooks BEGIN SELECT RAISE(ABORT,'test'); END;").unwrap();
    let before = count(&db, "receipts");
    let err = call(&l, "commit_revision", s.update());
    println!("B00-07 {err}");
    assert_eq!(err["error"]["details"]["stage"], "update_head");
    assert_eq!(count(&db, "receipts"), before);
    assert_eq!(count(&db, "revisions"), 3);
    s.intact(&l);
}
#[test]
fn b00_08_response_lost_after_commit() {
    let s = Seed::new();
    let f = s.file.copy();
    let mut input = s.update();
    let original = ok(&f.open(), "commit_revision", input.clone());
    let l = f.open();
    assert_eq!(ok(&l, "commit_revision", input.clone()), original);
    input["changes"][0]["newContent"]["text"] = json!("Distinto");
    fails(&l, "commit_revision", input, "REQUEST_ID_REUSED");
    assert_eq!(history(&l, &s.n).as_array().unwrap().len(), 4);
}
#[test]
fn b00_09_concurrent_writers() {
    let s = Seed::new();
    let f = s.file.copy();
    let l = f.open();
    let barrier = Arc::new(Barrier::new(2));
    let threads = ["A", "B"].map(|text| {
        let p = replace(&s.n, &s.r3, &s.b, text);
        let lab = l.clone();
        let start = barrier.clone();
        thread::spawn(move || {
            start.wait();
            (call(&lab, "commit_revision", p.clone()), p)
        })
    });
    let mut results = threads.map(|t| t.join().unwrap());
    results.sort_by_key(|(r, _)| r["status"] == "error");
    assert_eq!(results[0].0["status"], "success");
    assert_eq!(results[1].0["error"]["code"], "REVISION_CONFLICT");
    assert_ne!(results[0].1["changes"], results[1].1["changes"]);
    assert_eq!(
        notebook(&l, &s.n)["snapshot"]["sections"][1]["blocks"][0]["content"]["text"],
        results[0].1["changes"][0]["newContent"]["text"]
    );
    assert_eq!(history(&l, &s.n).as_array().unwrap().len(), 4)
}
fn until(l: &Lab, job: &Value, status: &str) {
    let start = Instant::now();
    loop {
        if ok(l, "get_job", json!({"jobId":job}))["status"] == status {
            break;
        }
        assert!(start.elapsed() < Duration::from_secs(3));
        thread::sleep(Duration::from_millis(20))
    }
}
#[test]
fn b00_11_cancel_late_completion_and_recovery() {
    let s = Seed::new();
    let f = s.file.copy();
    let l = f.open();
    let p = json!({"requestId":id(),"durationMs":10000});
    let task = ok(&l, "start_test_job", p.clone());
    let job = &task["jobId"];
    assert_eq!(task, ok(&l, "start_test_job", p));
    until(&l, job, "running");
    let cancel = json!({"requestId":id(),"jobId":job});
    let result = ok(&l, "cancel_job", cancel.clone());
    assert_eq!(result["status"], "cancelRequested");
    until(&l, job, "cancelled");
    assert_eq!(result, ok(&l, "cancel_job", cancel));
    assert!(!tick(&l.0.lock().unwrap().db, job.as_str().unwrap(), false, true).unwrap());
    until(&l, job, "cancelled");
    s.intact(&l);
    let f = s.file.copy();
    let l = f.open();
    let task = ok(
        &l,
        "start_test_job",
        json!({"requestId":id(),"durationMs":10000}),
    );
    until(&l, &task["jobId"], "running");
    drop(l);
    thread::sleep(Duration::from_millis(80));
    let l = f.open();
    until(&l, &task["jobId"], "failed");
    s.intact(&l);
}
#[test]
fn b00_12_independent_reader() {
    let s = Seed::new();
    let out = Command::new("python3")
        .args(["-c", include_str!("../../../tests/inspect_store.py")])
        .arg(s.file.path())
        .output()
        .unwrap();
    assert!(
        out.status.success(),
        "{}",
        String::from_utf8_lossy(&out.stderr)
    );
    let evidence: Value = serde_json::from_slice(&out.stdout).unwrap();
    println!("B00-12 {evidence}");
    assert_eq!(evidence["notebook"], s.n);
    assert_eq!(evidence["chain"], json!([s.r1, s.r2, s.r3]));
    assert_eq!(evidence["block"], s.b);
}
#[test]
fn b00_14_kill_at_transaction_boundaries() {
    interruptions("commit_revision")
}
#[test]
fn lab04_kill_during_integration() {
    interruptions("apply_proposal")
}

fn interruptions(op: &str) {
    if let Ok(path) = std::env::var("B00_TEST_COPY") {
        let l = open(Path::new(&path));
        let input = serde_json::from_str(&std::env::var("B00_TEST_INPUT").unwrap()).unwrap();
        panic!("No se alcanzó el punto de corte {:?}", call(&l, op, input));
    }
    let s = Seed::new();
    let integrating = op == "apply_proposal";
    let update = if integrating {
        let l = s.file.open();
        let proposal = received(&l, &s);
        approve(&s, &proposal)
    } else {
        s.update()
    };
    for stage in [
        "before_insert",
        "after_insert",
        "before_commit",
        "after_commit",
    ] {
        let f = s.file.copy();
        let mut p = update.clone();
        p["requestId"] = json!("interrupt");
        let mut child = Command::new(std::env::current_exe().unwrap())
            .args([
                "--exact",
                if integrating {
                    "tests::lab04_kill_during_integration"
                } else {
                    "tests::b00_14_kill_at_transaction_boundaries"
                },
                "--nocapture",
            ])
            .env("B00_TEST_COPY", f.path())
            .env("B00_TEST_INPUT", p.to_string())
            .env("B00_TEST_STAGE", stage)
            .stdout(Stdio::piped())
            .spawn()
            .unwrap();
        let reader = BufReader::new(child.stdout.take().unwrap());
        assert!(
            reader
                .lines()
                .any(|r| r.unwrap().contains(&format!("READY {stage}")))
        );
        child.kill().unwrap();
        let status = child.wait().unwrap();
        assert!(!status.success());
        let l = f.open();
        let db = f.db();
        let receipts: i64 = db
            .query_row(
                "SELECT count(*) FROM receipts WHERE request='interrupt'",
                [],
                |r| r.get(0),
            )
            .unwrap();
        let rows = count(&db, "revisions");
        println!("B00-14 {stage} {status} revisions={rows} receipts={receipts}");
        assert_eq!(
            db.query_row("PRAGMA integrity_check", [], |r| r.get::<_, String>(0))
                .unwrap(),
            "ok"
        );
        assert_eq!(count(&db, "pragma_foreign_key_check"), 0);
        assert_eq!(
            count(&db, "proposal_resolutions"),
            i64::from(integrating && stage == "after_commit")
        );
        if stage == "after_commit" {
            assert_eq!((rows, receipts), (4, 1));
            let result = ok(&l, op, p);
            assert_eq!(notebook(&l, &s.n)["headRevisionId"], result["revisionId"]);
            assert_eq!(count(&db, "revisions"), 4);
        } else {
            assert_eq!((rows, receipts), (3, 0));
            s.intact(&l);
        }
    }
}
#[test]
fn b00_15_foreign_parent_head_source() {
    let s = Seed::new();
    let base = s.file.copy();
    let l = base.open();
    let other = create(&l);
    let foreign = ok(&l, "commit_revision", root(&other));
    let r = &foreign["revisionId"];
    drop(l);
    for stage in ["parent", "head", "source", "restore", "base", "block"] {
        let f = base.copy();
        let l = f.open();
        let db = f.db();
        db.pragma_update(None, "foreign_keys", true).unwrap();
        let n = s.n.as_str().unwrap();
        let other_id = r.as_str().unwrap();
        let snapshot = notebook(&l, &s.n)["snapshot"].to_string();
        let result = match stage {
            "head" => db.execute("UPDATE notebooks SET head=?2 WHERE id=?1", [n, other_id]),
            "parent" => db.execute(
                "INSERT INTO revisions(id,notebook,parent,snapshot) VALUES('bad',?,?,?)",
                params![n, other_id, snapshot],
            ),
            "source" => db.execute(
                "INSERT INTO revisions(id,notebook,parent,source,snapshot) VALUES('bad',?,?,?,?)",
                params![n, s.r3.as_str(), other_id, snapshot],
            ),
            "base" => {
                fails(
                    &l,
                    "commit_revision",
                    replace(&s.n, r, &s.b, "X"),
                    "REVISION_CONFLICT",
                );
                Ok(0)
            }
            "restore" => {
                fails(
                    &l,
                    "restore_revision",
                    restore(&s.n, &s.r3, r),
                    "ELEMENT_NOT_FOUND",
                );
                Ok(0)
            }
            _ => {
                fails(
                    &l,
                    "commit_revision",
                    replace(&s.n, &s.r3, &foreign["assignedIds"]["local-p"], "X"),
                    "INVALID_STRUCTURE",
                );
                Ok(0)
            }
        };
        if matches!(stage, "parent" | "head" | "source") {
            assert!(result.unwrap_err().to_string().contains("FOREIGN KEY"))
        }
        s.intact(&l);
        assert_eq!(notebook(&l, &other)["headRevisionId"], *r);
        assert_eq!(count(&db, "revisions"), 4);
    }
}
#[test]
fn b00_16_missing_null_future() {
    let s = Seed::new();
    for omit in [true, false] {
        let f = s.file.copy();
        let l = f.open();
        let mut p = root(&s.n);
        if omit {
            p.as_object_mut().unwrap().remove("expectedRevisionId");
        }
        fails(
            &l,
            "commit_revision",
            p,
            if omit {
                "INVALID_INPUT"
            } else {
                "REVISION_CONFLICT"
            },
        );
        s.intact(&l);
    }
    let f = s.file.copy();
    f.db().pragma_update(None, "user_version", 10).unwrap();
    let before = fs::read(f.path()).unwrap();
    assert_eq!(
        Lab::open(&f.path()).err().unwrap().code,
        "INCOMPATIBLE_SCHEMA"
    );
    assert_eq!(fs::read(f.path()).unwrap(), before);

    let f = s.file.copy();
    f.db()
        .execute(
            "INSERT INTO revisions(id, notebook, parent, snapshot)
         SELECT 'future', notebook, id, json_set(snapshot,'$.schemaVersion',9)
         FROM revisions WHERE id=?",
            [s.r3.as_str().unwrap()],
        )
        .unwrap();
    let before = fs::read(f.path()).unwrap();
    assert_eq!(
        Lab::open(&f.path()).err().unwrap().code,
        "INCOMPATIBLE_SCHEMA"
    );
    assert_eq!(fs::read(f.path()).unwrap(), before);
}

#[test]
fn editor_copies_closed_b00_once_without_changing_the_original() {
    let root = Temp::new();
    let old_dir = root.0.join("b00");
    fs::create_dir(&old_dir).unwrap();
    let legacy = old_dir.join("lab.sqlite");
    let old = open(&legacy);
    let n = create(&old);
    let old_id = "r1";
    let snapshot = json!({
        "schemaVersion": 1, "notebookId": n,
        "sections": [{"sectionId":"s","title":"Primer tema","parentSectionId":null,
            "blocks":[{"blockId":"p","type":"paragraph","content":{"text":"Texto inicial"}}]}]
    });
    let db = Connection::open(&legacy).unwrap();
    db.execute(
        "INSERT INTO revisions(id,notebook,snapshot) VALUES(?,?,?)",
        params![old_id, n.as_str().unwrap(), snapshot.to_string()],
    )
    .unwrap();
    db.execute("UPDATE notebooks SET head=?", [old_id]).unwrap();
    assert_eq!(
        Lab::open_directory(&root.0).err().unwrap().stage,
        "workspace_busy"
    );
    assert!(!root.0.join("shelves-v3/lab.sqlite").exists());
    drop(old);
    drop(db);
    let before = fs::read(&legacy).unwrap();

    let open_copy = || {
        let lab = Lab::open_directory(&root.0).unwrap();
        ok(
            &lab,
            "open_workspace",
            json!({"workspaceId":"b00","requestId":id()}),
        );
        lab
    };
    let l = open_copy();
    assert_eq!(notebook(&l, &n)["snapshot"], snapshot);
    let rev = ok(
        &l,
        "commit_revision",
        json!({
            "requestId":id(),"notebookId":n,"expectedRevisionId":old_id,
            "changes":[
                {"operation":"renameSection","sectionId":"s","title":"Movimiento"},
                {"operation":"createSection","sectionId":"local-sub","parentSectionId":"s","title":"Velocidad","index":0},
                {"operation":"insertBlock","sectionId":"local-sub","index":0,"blockId":"local-e",
                 "newContent":{"type":"equation","source":"v=d/t"}}
            ]
        }),
    );
    drop(l);
    let l = open_copy();
    let saved = notebook(&l, &n);
    assert_eq!(saved["headRevisionId"], rev["revisionId"]);
    assert_eq!(saved["snapshot"]["schemaVersion"], 6);
    let sub = &saved["snapshot"]["sections"][1];
    assert_eq!(sub["parentSectionId"], "s");
    assert_eq!(
        sub["blocks"][0]["content"],
        json!({"format":"latex","source":"v=d/t"})
    );
    assert_eq!(read(&l, &n, &json!(old_id))["snapshot"], snapshot);
    let restored = ok(
        &l,
        "restore_revision",
        restore(&n, &rev["revisionId"], &json!(old_id)),
    );
    assert_eq!(restored["snapshot"], snapshot);
    assert_eq!(before, fs::read(&legacy).unwrap());
}

#[test]
fn editor_refuses_future_copy_before_publication() {
    let root = Temp::new();
    let dir = root.0.join("b00");
    fs::create_dir(&dir).unwrap();
    let file = dir.join("lab.sqlite");
    let db = Connection::open(&file).unwrap();
    db.pragma_update(None, "user_version", 10).unwrap();
    drop(db);
    let before = fs::read(&file).unwrap();
    assert_eq!(
        Lab::open_directory(&root.0).err().unwrap().code,
        "INCOMPATIBLE_SCHEMA"
    );
    assert!(!root.0.join("shelves-v3/lab.sqlite").exists());
    assert_eq!(before, fs::read(&file).unwrap());
}

#[test]
fn editor_split_merge_and_invalid_batch_are_atomic() {
    let s = Seed::new();
    let l = s.file.open();
    let p = json!({
        "requestId":id(),"notebookId":s.n,"expectedRevisionId":s.r3,
        "changes":[
            {"operation":"replaceBlock","targetBlockId":s.b,"newContent":{"type":"paragraph","text":"𝑥² + y"}},
            {"operation":"splitBlock","targetBlockId":s.b,"leftBlockId":"local-l","rightBlockId":"local-r","offset":2}
        ]
    });
    let mut invalid = p.clone();
    invalid["changes"][1]["offset"] = json!(10);
    fails(&l, "commit_revision", invalid, "INVALID_STRUCTURE");
    s.intact(&l);
    let r4 = ok(&l, "commit_revision", p.clone());
    assert_eq!(r4, ok(&l, "commit_revision", p));
    let ids = &r4["assignedIds"];
    let a = &ids["local-l"];
    let b = &ids["local-r"];
    let doc = notebook(&l, &s.n);
    let blocks = &doc["snapshot"]["sections"][1]["blocks"];
    assert_eq!(blocks[0]["content"]["text"], "𝑥²");
    assert_eq!(blocks[1]["content"]["text"], " + y");
    assert_eq!(blocks[0]["predecessorIds"], json!([s.b]));
    assert_ne!(a, b);
    assert_ne!(a, &s.b);
    let mut merge = json!({
        "requestId":id(),"notebookId":s.n,"expectedRevisionId":r4["revisionId"],
        "changes":[{"operation":"mergeBlocks","firstBlockId":b,"secondBlockId":a,"blockId":"local-joined"}]
    });
    fails(&l, "commit_revision", merge.clone(), "INVALID_STRUCTURE");
    assert_eq!(notebook(&l, &s.n), doc);
    merge["changes"][0]["firstBlockId"] = a.clone();
    merge["changes"][0]["secondBlockId"] = b.clone();
    merge["requestId"] = json!(id());
    let r5 = ok(&l, "commit_revision", merge);
    let merged = notebook(&l, &s.n);
    let block = &merged["snapshot"]["sections"][1]["blocks"][0];
    assert_eq!(block["predecessorIds"], json!([a, b]));
    assert_eq!(block["content"]["text"], "𝑥² + y");
    assert_eq!(block["blockId"], r5["assignedIds"]["local-joined"]);
    let remove = json!({
        "requestId":id(),"notebookId":s.n,"expectedRevisionId":r5["revisionId"],
        "changes":[{"operation":"removeBlock","targetBlockId":block["blockId"]}]
    });
    ok(&l, "commit_revision", remove);
    assert_eq!(
        notebook(&l, &s.n)["snapshot"]["sections"][1]["blocks"],
        json!([])
    );
    assert_eq!(
        read(&l, &s.n, &r4["revisionId"])["snapshot"],
        doc["snapshot"]
    );
}

#[path = "proposal_tests.rs"]
mod proposal_tests;
use proposal_tests::{approve, received};

#[path = "labs_tests.rs"]
mod labs_tests;

#[path = "studio_tests.rs"]
mod studio_tests;

#[path = "impact_tests.rs"]
mod impact_tests;

#[path = "learning_tests.rs"]
mod learning_tests;

#[path = "archive_tests.rs"]
mod archive_tests;

#[path = "folder_tests.rs"]
mod folder_tests;
