use super::*;

fn request(change: Value) -> Value {
    json!({"requestId":id(),"change":change})
}
fn organize(lab: &Lab, change: Value) -> Value {
    let p = request(change);
    let result = ok(lab, "organize_library", p.clone());
    assert_eq!(ok(lab, "organize_library", p), result);
    result["itemId"].clone()
}
fn add(lab: &Lab, title: &str, parent: Value) -> Value {
    organize(
        lab,
        json!({"action":"createFolder","title":title,"parentId":parent}),
    )
}
fn catalog(lab: &Lab) -> Value {
    ok(
        lab,
        "list_notebooks",
        json!({"withFolders":true,"withDivisions":true}),
    )
}

#[test]
fn folders_preserve_books_graph_revisions_and_archive() {
    let tmp = Temp::new();
    let lab = tmp.open();
    let physics = add(&lab, "Física", Value::Null);
    let semester = add(&lab, "Sexto ciclo", Value::Null);
    let fields = add(&lab, "Electromagnetismo", physics.clone());
    let n=ok(&lab,"create_notebook",json!({"requestId":id(),"workspaceId":"b00","title":"Electrostática","folderId":fields,"location":{"kind":"course","title":"Otro nombre"}}))["notebookId"].clone();
    let loose = create(&lab);
    ok(&lab, "commit_revision", root(&n));
    let before = notebook(&lab, &n);
    let graph = ok(&lab, "get_graph", json!({}));
    let tree = catalog(&lab);
    assert_eq!(tree["notebooks"][0]["folderId"], fields);
    assert!(tree["notebooks"][1].get("folderId").is_none());
    let original = ok(&lab, "list_notebooks", json!({}));
    assert!(original.get("folders").is_none());
    assert!(original["notebooks"][0].get("folderId").is_none());

    let edit = json!({"action":"editFolder","folderId":fields,"expectedTitle":"Electromagnetismo","expectedParentId":physics,"parentId":semester,"title":"Campos"});
    organize(&lab, edit.clone());
    fails(&lab, "organize_library", request(edit), "REVISION_CONFLICT");
    let relocate = json!({"action":"moveNotebook","notebookId":loose,"parentId":fields,"expectedParentId":null});
    organize(&lab, relocate.clone());
    fails(
        &lab,
        "organize_library",
        request(relocate),
        "REVISION_CONFLICT",
    );
    organize(
        &lab,
        json!({"action":"moveNotebook","notebookId":n,"parentId":null,"expectedParentId":fields}),
    );
    let after = catalog(&lab);
    assert_eq!(after["folders"][2]["parentId"], semester);
    assert_eq!(after["folders"][2]["title"], "Campos");
    assert_eq!(after["notebooks"][1]["folderId"], fields);
    assert!(after["notebooks"][0].get("folderId").is_none());
    assert_eq!(notebook(&lab, &n), before);
    assert_eq!(ok(&lab, "get_graph", json!({})), graph);
    let file = tmp.0.join("test.umf");
    lab.backup(&file).unwrap();
    let copy = Temp::new();
    Lab::restore_backup(&file, &copy.0).unwrap();
    assert_eq!(catalog(&copy.open()), after);
    drop(lab);
    assert_eq!(catalog(&tmp.open()), after);
}

#[test]
fn folders_reject_cycles_ambiguous_names_and_nonempty_removals() {
    let tmp = Temp::new();
    let lab = tmp.open();
    let a = add(&lab, "Física", Value::Null);
    let b = add(&lab, "Problemas", a.clone());
    let c = add(&lab, "Guías", b.clone());
    let extra = add(&lab, "Problemas", Value::Null);
    let missing = id();
    let tree = catalog(&lab);
    for parent in [&a, &b, &c] {
        fails(
            &lab,
            "organize_library",
            request(
                json!({"action":"editFolder","folderId":a,"expectedTitle":"Física","title":"Nuevo nombre","parentId":parent,"expectedParentId":null}),
            ),
            "INVALID_STRUCTURE",
        );
    }
    fails(
        &lab,
        "organize_library",
        request(json!({"action":"createFolder","title":" FÍSICA ","parentId":null})),
        "INVALID_STRUCTURE",
    );
    fails(
        &lab,
        "organize_library",
        request(json!({"action":"createFolder","title":"Archivos","parentId":missing})),
        "ELEMENT_NOT_FOUND",
    );
    fails(
        &lab,
        "create_notebook",
        json!({"workspaceId":"b00","requestId":id(),"title":"No crear","folderId":missing}),
        "ELEMENT_NOT_FOUND",
    );
    fails(
        &lab,
        "organize_library",
        request(
            json!({"action":"removeFolder","folderId":a,"expectedParentId":null,"expectedTitle":"Física"}),
        ),
        "INVALID_STRUCTURE",
    );
    assert_eq!(tree, catalog(&lab));
    ok(
        &lab,
        "create_notebook",
        json!({"workspaceId":"b00","requestId":id(),"title":"Hoja","folderId":c}),
    );
    fails(
        &lab,
        "organize_library",
        request(
            json!({"action":"removeFolder","folderId":c,"expectedParentId":b,"expectedTitle":"Guías"}),
        ),
        "INVALID_STRUCTURE",
    );
    organize(
        &lab,
        json!({"action":"removeFolder","folderId":extra,"expectedParentId":null,"expectedTitle":"Problemas"}),
    );
    assert_eq!(catalog(&lab)["folders"].as_array().unwrap().len(), 3);
    drop(lab);
    // Una base ajena con referencias circulares no se puede abrir como un árbol vacío.
    tmp.db()
        .execute(
            "UPDATE folders SET parent=? WHERE id=?",
            params![c.as_str(), a.as_str()],
        )
        .unwrap();
    assert_eq!(Lab::open(&tmp.path()).err().unwrap().stage, "library");
}

#[test]
fn folders_copy_only_unambiguous_previous_groups() {
    let tmp = Temp::new();
    let legacy = tmp.0.join("folio");
    fs::create_dir(&legacy).unwrap();
    let path = legacy.join("lab.sqlite");
    let db = Connection::open(&path).unwrap();
    for sql in [
        include_str!("../../../migrations/001_lab.sql"),
        include_str!("../../../migrations/002_proposals.sql"),
        include_str!("../../../migrations/003_assistance_graph.sql"),
        include_str!("../../../migrations/004_studio.sql"),
        include_str!("../../../migrations/005_learning_impact.sql"),
        include_str!("../../../migrations/006_diagnosis_recovery.sql"),
        include_str!("../../../migrations/007_writer.sql"),
    ] {
        db.execute_batch(sql).unwrap();
    }
    db.execute_batch("INSERT INTO collections VALUES ('course','course','Electromagnetismo','',0),('other','project','Segundo','',0);
        INSERT INTO notebooks(id,workspace,title) VALUES ('n1','b00','Electromagnetismo'),('n2','b00','Electrostática'),('n3','b00','Datos'),('n4','b00','Notas');
        INSERT INTO notebook_locations(notebook,collection) VALUES ('n1','course'),('n2','course'),('n3','course'),('n3','other'),('n4','other');").unwrap();
    drop(db);
    let bytes = fs::read(&path).unwrap();
    let lab = Lab::open_directory(&tmp.0).unwrap();
    let info = ok(
        &lab,
        "open_workspace",
        json!({"requestId":id(),"workspaceId":"b00"}),
    );
    assert_eq!(info["schemaVersion"], 9);
    let tree = catalog(&lab);
    assert_eq!(tree["folders"].as_array().unwrap().len(), 1);
    assert_eq!(tree["folders"][0]["title"], "Electromagnetismo");
    let group = &tree["folders"][0]["folderId"];
    for i in [0, 1] {
        assert_eq!(tree["notebooks"][i]["folderId"], *group);
    }
    for i in [2, 3] {
        assert!(tree["notebooks"][i].get("folderId").is_none());
    }
    assert_eq!(
        ok(&lab, "get_graph", json!({}))["locations"]
            .as_array()
            .unwrap()
            .len(),
        5
    );
    let physics = add(&lab, "Física", Value::Null);
    organize(
        &lab,
        json!({"action":"editFolder","folderId":group,"expectedParentId":null,"expectedTitle":"Electromagnetismo","title":"Electromagnetismo","parentId":physics}),
    );
    assert_eq!(catalog(&lab)["folders"][0]["parentId"], physics);
    assert_eq!(bytes, fs::read(path).unwrap());
}

fn trash_list(lab: &Lab) -> Value {
    ok(
        lab,
        "list_notebooks",
        json!({"withTrash":true,"withFolders":true}),
    )["trash"]
        .take()
}

#[test]
fn trash_restores_the_entire_branch_with_its_draft_history_and_map() {
    let s = Seed::new();
    let l = s.file.open();
    let a = add(&l, "Física", Value::Null);
    let b = add(&l, "Campos", a.clone());
    let n = &s.n;
    organize(
        &l,
        json!({"action":"moveNotebook","notebookId":n,"expectedParentId":null,"parentId":b}),
    );
    let original = notebook(&l, n);
    let revisions = history(&l, n);
    let mut sections = original["snapshot"]["sections"].clone();
    sections[1]["blocks"][0]["content"]["text"] = json!("Un borrador");
    let draft = json!({"sections":sections,"ops":replace(n,&s.r3,&s.b,"Un borrador")["changes"]});
    ok(
        &l,
        "save_draft",
        json!({"notebookId":n,"expectedRevisionId":s.r3,"expectedDraftId":null,"draft":draft}),
    );
    let c = ok(
        &l,
        "create_collection",
        json!({"requestId":id(),"title":"Curso","kind":"course","description":""}),
    )["collectionId"]
        .take();
    let link = |i: usize| {
        ok(&l,"create_element",json!({"requestId":id(),"collectionId":c,"name":format!("Campo {i}"),"notebookId":n,"revisionId":s.r3,"sectionId":sections[i]["sectionId"]}))["elementId"].take()
    };
    ok(
        &l,
        "create_relation",
        json!({"requestId":id(),"sourceElementId":link(0),"targetElementId":link(1),"relationType":"dependsOn","justification":"Definición"}),
    );
    let graph = ok(&l, "get_graph", json!({}));
    let before = catalog(&l);
    let mut change = json!({"action":"trashFolder","folderId":a,"expectedTitle":"Física","expectedParentId":null,"folderCount":1,"notebookCount":0});
    fails(
        &l,
        "organize_library",
        request(change.clone()),
        "REVISION_CONFLICT",
    );
    assert_eq!(catalog(&l), before);
    assert_eq!(trash_list(&l), json!([]));
    change["notebookCount"] = json!(1);
    organize(&l, change);
    assert_eq!(catalog(&l), json!({"folders":[],"notebooks":[]}));
    assert_eq!(
        ok(&l, "list_notebooks", json!({"withSections":true})),
        json!({"notebooks":[]})
    );
    assert_eq!(
        ok(
            &l,
            "open_workspace",
            json!({"requestId":id(),"workspaceId":"b00"})
        )["notebookIds"],
        json!([])
    );
    for field in ["elements", "relations", "placements"] {
        assert_eq!(ok(&l, "get_graph", json!({}))[field], json!([]));
    }
    assert_eq!(
        ok(&l, "list_relations", json!({"offset":0}))["relations"],
        json!([])
    );
    fails(
        &l,
        "get_notebook",
        json!({"notebookId":n}),
        "ELEMENT_NOT_FOUND",
    );
    fails(
        &l,
        "create_notebook",
        json!({"requestId":id(),"workspaceId":"b00","folderId":b,"title":"Oculto"}),
        "ELEMENT_NOT_FOUND",
    );
    let trash = trash_list(&l);
    assert_eq!(trash.as_array().unwrap().len(), 1);
    assert_eq!(trash[0]["folderCount"], 1);
    assert_eq!(trash[0]["notebookCount"], 1);
    let archive = s.file.0.join("trash.umf");
    l.backup(&archive).unwrap();
    let copy = Temp::new();
    Lab::restore_backup(&archive, &copy.0).unwrap();
    let next = copy.open();
    assert_eq!(trash_list(&next), trash);
    let restore = json!({"action":"restoreItem","trashId":trash[0]["trashId"],"title":"Física","parentId":null});
    organize(&next, restore.clone());
    fails(
        &next,
        "organize_library",
        request(restore),
        "ELEMENT_NOT_FOUND",
    );
    assert_eq!(catalog(&next), before);
    assert_eq!(notebook(&next, n), original);
    assert_eq!(history(&next, n), revisions);
    assert_eq!(
        ok(&next, "get_draft", json!({"notebookId":n}))["draft"],
        draft
    );
    assert_eq!(ok(&next, "get_graph", json!({})), graph);
    assert_eq!(trash_list(&next), json!([]));
    assert_eq!(trash_list(&l), trash);
}

#[test]
fn trash_separates_prior_removals_and_handles_name_reuse() {
    let tmp = Temp::new();
    let l = tmp.open();
    let f = add(&l, "Notas", Value::Null);
    let n = create(&l);
    organize(
        &l,
        json!({"action":"moveNotebook","notebookId":n,"expectedParentId":null,"parentId":f}),
    );
    let change = json!({"action":"trashNotebook","notebookId":n,"expectedTitle":"Señales","expectedParentId":f});
    let mut stale = change.clone();
    stale["expectedTitle"] = json!("Cambió");
    fails(&l, "organize_library", request(stale), "REVISION_CONFLICT");
    organize(&l, change.clone());
    fails(&l, "organize_library", request(change), "REVISION_CONFLICT");
    organize(
        &l,
        json!({"action":"removeFolder","folderId":f,"expectedTitle":"Notas","expectedParentId":null}),
    );
    drop(l);
    let l = tmp.open();
    let other = add(&l, "NOTAS", Value::Null);
    let trash = trash_list(&l);
    assert_eq!(trash.as_array().unwrap().len(), 2);
    assert_eq!(trash[0]["notebookCount"], 0);
    assert_eq!(trash[1]["itemId"], n);
    fails(
        &l,
        "organize_library",
        request(json!({"action":"restoreItem","trashId":trash[1]["trashId"],"parentId":f})),
        "ELEMENT_NOT_FOUND",
    );
    fails(
        &l,
        "organize_library",
        request(
            json!({"action":"restoreItem","trashId":trash[0]["trashId"],"title":"Notas","parentId":null}),
        ),
        "INVALID_STRUCTURE",
    );
    assert_eq!(trash_list(&l), trash);
    organize(
        &l,
        json!({"action":"restoreItem","trashId":trash[0]["trashId"],"title":"Notas anteriores","parentId":null}),
    );
    assert_eq!(catalog(&l)["notebooks"], json!([]));
    organize(
        &l,
        json!({"action":"restoreItem","trashId":trash[1]["trashId"],"parentId":other}),
    );
    assert_eq!(catalog(&l)["notebooks"][0]["folderId"], other);
    assert_eq!(catalog(&l)["folders"][0]["title"], "Notas anteriores");
    assert_eq!(trash_list(&l), json!([]));
}

#[test]
fn trash_rolls_back_failures_and_detects_inconsistent_batches() {
    let tmp = Temp::new();
    let l = tmp.open();
    let f = add(&l, "Física", Value::Null);
    let b = add(&l, "Campos", f.clone());
    let before = catalog(&l);
    let change = json!({"action":"trashFolder","folderId":f,"expectedParentId":null,"expectedTitle":"Física","notebookCount":0,"folderCount":1});
    tmp.db().execute_batch("CREATE TRIGGER failure BEFORE INSERT ON receipts BEGIN SELECT RAISE(ABORT,'failure'); END").unwrap();
    fails(
        &l,
        "organize_library",
        request(change.clone()),
        "STORAGE_FAILURE",
    );
    assert_eq!(catalog(&l), before);
    assert_eq!(trash_list(&l), json!([]));
    tmp.db().execute_batch("DROP TRIGGER failure").unwrap();
    organize(&l, change);
    drop(l);
    tmp.db()
        .execute("UPDATE folders SET trash_id=NULL WHERE id=?", [b.as_str()])
        .unwrap();
    assert_eq!(Lab::open(&tmp.path()).err().unwrap().stage, "trash");
}

#[test]
fn trash_keeps_legacy_notebook_titles_accepted_before_the_editor_limit() {
    let tmp = Temp::new();
    let lab = tmp.open();
    // El contrato de creación admitía nombres más largos que el campo del editor.
    let title = "Ondas ".repeat(50).trim().to_owned();
    let n = ok(
        &lab,
        "create_notebook",
        json!({"workspaceId":"b00","requestId":id(),"title":title}),
    )["notebookId"]
        .take();
    organize(
        &lab,
        json!({"action":"trashNotebook","notebookId":n,"expectedTitle":title,"expectedParentId":null}),
    );
    let entry = &trash_list(&lab)[0];
    assert_eq!(entry["title"], title);
    organize(
        &lab,
        json!({"action":"restoreItem","trashId":entry["trashId"],"parentId":null}),
    );
    assert_eq!(notebook(&lab, &n)["title"], title);
}
