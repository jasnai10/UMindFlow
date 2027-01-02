use super::*;

#[test]
fn lab11_autosave_rollback_and_independent_copy() {
    let s = Seed::new();
    let l = s.file.open();
    let n = &s.n;
    let disk = Temp::new();
    let archive = disk.0.join("personal.umf");
    let old = read(&l, n, &s.r1);
    let before = notebook(&l, n);
    let mut sections = before["snapshot"]["sections"].clone();
    sections[1]["blocks"][0]["content"]["text"] = json!("Borrador recuperable");
    let mut edit = replace(n, &s.r3, &s.b, "Borrador recuperable");
    let draft = json!({"sections":sections,"ops":edit["changes"]});
    let request =
        json!({"notebookId":n,"expectedRevisionId":s.r3,"expectedDraftId":null,"draft":draft});
    let query = json!({"notebookId":n});
    let receipts = count(&s.file.db(), "receipts");
    let written = ok(&l, "save_draft", request.clone());
    fails(&l, "save_draft", request.clone(), "REVISION_CONFLICT");
    fails(&l, "commit_revision", edit.clone(), "REVISION_CONFLICT");
    edit["expectedDraftId"] = written["generation"].clone();
    assert_eq!(count(&s.file.db(), "receipts"), receipts);
    s.intact(&l);
    let info = l.backup(&archive).unwrap();
    assert_eq!(info["drafts"], 1);
    assert!(matches!(l.backup(&archive), Err(ArchiveError::Existing)));
    let copy = Temp::new();
    assert_eq!(Lab::restore_backup(&archive, &copy.0).unwrap(), info);
    assert!(matches!(
        Lab::restore_backup(&archive, &s.file.0),
        Err(ArchiveError::Existing)
    ));
    let b = copy.open();
    assert_eq!(notebook(&b, n), before);
    assert_eq!(read(&b, n, &s.r1), old);
    assert_eq!(ok(&b, "get_draft", query.clone())["draft"], draft);
    let db = copy.db();
    db.execute_batch(
        "CREATE TRIGGER fault BEFORE INSERT ON receipts BEGIN SELECT RAISE(ABORT,'test'); END;",
    )
    .unwrap();
    fails(&b, "commit_revision", edit.clone(), "STORAGE_FAILURE");
    assert_eq!(ok(&b, "get_draft", query.clone())["draft"], draft);
    db.execute_batch("DROP TRIGGER fault").unwrap();
    ok(&b, "commit_revision", edit);
    assert!(ok(&b, "get_draft", query.clone())["draft"].is_null());
    fails(&b, "save_draft", request, "REVISION_CONFLICT");
    assert_eq!(history(&b, n).as_array().unwrap().len(), 4);
    s.intact(&l);
    assert_eq!(ok(&l, "get_draft", query)["draft"], draft);
}

#[test]
fn lab11_damaged_files_missing_historical_figures_and_foreign_sql() {
    let s = Seed::new();
    let l = s.file.open();
    let scratch = Temp::new();
    let file = scratch.0.join("backup.umf");
    l.backup(&file).unwrap();
    let mut bytes = fs::read(&file).unwrap();
    let destination = Temp::new();
    for len in [0, 9, bytes.len() / 2, bytes.len()] {
        bytes[len.saturating_sub(1)] ^= 1;
        let path = scratch.0.join(format!("bad{len}.umf"));
        fs::write(&path, &bytes[..len]).unwrap();
        assert!(Lab::restore_backup(&path, &destination.0).is_err());
        assert_eq!(destination.0.read_dir().unwrap().count(), 0);
        bytes[len.saturating_sub(1)] ^= 1;
    }
    let db = s.file.db();
    db.execute_batch("CREATE VIEW unexpected AS SELECT 1")
        .unwrap();
    let other = scratch.0.join("invalid.umf");
    assert!(matches!(l.backup(&other), Err(ArchiveError::Schema)));
    db.execute_batch("DROP VIEW unexpected").unwrap();
    let mut snapshot = notebook(&l, &s.n)["snapshot"].take();
    snapshot["sections"][1]["blocks"][0] = json!({"blockId":"img","type":"image","content":{"assetId":"missing-id","caption":"Campo"}});
    db.execute(
        "INSERT INTO revisions(id,notebook,parent,snapshot) VALUES('orphan',?,?,?)",
        params![s.n.as_str(), s.r3.as_str(), snapshot.to_string()],
    )
    .unwrap();
    assert!(matches!(l.backup(&other),Err(ArchiveError::Missing(id)) if id=="missing-id"));
    assert!(!other.exists());
    Lab::restore_backup(&file, &destination.0).unwrap();
    s.intact(&destination.open());
}

#[test]
fn lab12_paged_links_preserve_filters_and_identity() {
    let t = Temp::new();
    let l = t.open();
    let n = create(&l);
    let mut request = root(&n);
    for i in 2..55 {
        request["changes"].as_array_mut().unwrap().push(json!({"operation":"createSection","sectionId":format!("local-x{i}"),"title":"Nodo","parentSectionId":null,"index":i}));
    }
    let doc = ok(&l, "commit_revision", request);
    let db = t.db();
    let book = notebook(&l, &n);
    for i in 0..55 {
        db.execute(
            "INSERT INTO elements(id,name,notebook,section,revision) VALUES(?, 'Magnitud',?,?,?)",
            params![
                format!("e{i}"),
                n.as_str(),
                book["snapshot"]["sections"][i]["sectionId"].as_str(),
                doc["revisionId"].as_str()
            ],
        )
        .unwrap();
        if i > 0 {
            db.execute(
                "INSERT INTO relations(id,source,target,kind,justification) VALUES(?,?,'e0',?,'A')",
                params![
                    format!("r{i}"),
                    format!("e{i}"),
                    if i == 1 { "references" } else { "dependsOn" }
                ],
            )
            .unwrap();
        }
    }
    assert_eq!(
        ok(&l, "get_graph", json!({"overview":true}))["relations"],
        json!([])
    );
    let complete = ok(&l, "get_graph", json!({}))["relations"].take();
    let first = ok(&l, "list_relations", json!({"offset":0}));
    let last = ok(&l, "list_relations", json!({"offset":50}));
    assert_eq!(first["more"], true);
    assert_eq!(last["more"], false);
    let mut joined = first["relations"].as_array().unwrap().clone();
    joined.extend(last["relations"].as_array().unwrap().clone());
    assert_eq!(Value::Array(joined), complete);
    assert_eq!(
        ok(
            &l,
            "list_relations",
            json!({"offset":0,"elementId":"e0","relationType":"references"})
        )["relations"],
        json!([complete[0]])
    );
    assert_eq!(
        ok(&l, "list_relations", json!({"offset":0,"elementId":"e2"}))["relations"],
        json!([complete[1]])
    );
}
