use super::*;

#[test]
fn multiple_locations_are_explicit_atomic_and_independent_of_history() {
    let tmp = Temp::new();
    let lab = tmp.open();
    let p = json!({"workspaceId":"b00","requestId":id(),"title":"Campos","location":{"kind":"course","title":"Electromagnetismo"}});
    let created = ok(&lab, "create_notebook", p.clone());
    assert_eq!(created, ok(&lab, "create_notebook", p));
    let n = &created["notebookId"];
    let graph = ok(&lab, "get_graph", json!({}));
    assert_eq!(graph["collections"].as_array().unwrap().len(), 1);
    let c = &graph["collections"][0]["collectionId"];
    assert_eq!(graph["locations"][0]["collectionId"], *c);
    assert_eq!(graph["locations"][0]["notebookId"], *n);
    assert_eq!(graph["elements"], json!([]));
    fails(
        &lab,
        "create_notebook",
        json!({"workspaceId":"b00","requestId":id(),"title":"Imposible","location":{"collectionId":id()}}),
        "INVALID_RELATION",
    );
    assert_eq!(
        ok(
            &lab,
            "open_workspace",
            json!({"requestId":id(),"workspaceId":"b00"})
        )["notebookIds"],
        json!([n])
    );
    ok(&lab, "commit_revision", root(n));
    let head = notebook(&lab, n);
    let other = create(&lab);
    ok(
        &lab,
        "locate_notebook",
        json!({"requestId":id(),"notebookId":other,"location":{"collectionId":c}}),
    );
    for kind in ["research", "discipline", "project"] {
        ok(
            &lab,
            "locate_notebook",
            json!({"requestId":id(),"notebookId":n,"location":{"kind":kind,"title":"Campos"}}),
        );
    }
    assert_eq!(
        ok(&lab, "get_graph", json!({}))["locations"]
            .as_array()
            .unwrap()
            .len(),
        5
    );
    ok(
        &lab,
        "unlink_notebook",
        json!({"requestId":id(),"notebookId":n,"collectionId":c}),
    );
    drop(lab);
    let lab = tmp.open();
    assert_eq!(notebook(&lab, n), head);
    let g = ok(&lab, "get_graph", json!({}));
    assert_eq!(g["locations"].as_array().unwrap().len(), 4);
    assert_eq!(g["locations"][0]["notebookId"], other);
    assert_eq!(g["collections"].as_array().unwrap().len(), 4);
}

#[test]
fn figure_is_bounded_and_belongs_to_one_notebook_across_revisions() {
    let tmp = Temp::new();
    let lab = tmp.open();
    let n = create(&lab);
    let owner = n.as_str().unwrap();
    let mut png = vec![];
    {
        let mut enc = png::Encoder::new(&mut png, 1, 1);
        enc.set_color(png::ColorType::Rgb);
        enc.write_header()
            .unwrap()
            .write_image_data(&[23, 52, 76])
            .unwrap();
    }
    assert!(lab.store_figure(owner, b"not PNG").is_err());
    assert!(lab.store_figure(owner, &png[..png.len() / 2]).is_err());
    let mut imported = png.clone();
    imported.extend_from_slice(b"metadata");
    let asset = lab.store_figure(owner, &imported).unwrap();
    let other = create(&lab);
    assert!(lab.figure(other.as_str().unwrap(), &asset).is_err());
    let mut invalid = root(&other);
    invalid["changes"][2]["newContent"] =
        json!({"type":"image","assetId":asset,"caption":"Figura"});
    fails(&lab, "commit_revision", invalid, "ELEMENT_NOT_FOUND");
    assert!(history(&lab, &other).as_array().unwrap().is_empty());
    let mut p = root(&n);
    let ops = p["changes"].as_array_mut().unwrap();
    for (i, value) in [
        json!({"type":"image","assetId":asset,"caption":"Campo"}),
        json!({"type":"note","role":"hypothesis","text":"Sin corriente"}),
        json!({"type":"equation","format":"typst","source":"v = d/t"}),
    ]
    .into_iter()
    .enumerate()
    {
        ops.push(json!({"operation":"insertBlock","sectionId":"local-a","blockId":format!("local-science-{i}"),"index":i+1,"newContent":value}));
    }
    ok(&lab, "commit_revision", p);
    let doc = notebook(&lab, &n);
    let rev = &doc["headRevisionId"];
    let snapshot = &doc["snapshot"];
    assert_eq!(snapshot["schemaVersion"], 6);
    assert_eq!(
        snapshot["sections"][0]["blocks"][1]["content"]["assetId"],
        asset
    );
    ok(
        &lab,
        "commit_revision",
        json!({"requestId":id(),"notebookId":n,"expectedRevisionId":rev,"changes":[{"operation":"removeBlock","targetBlockId":snapshot["sections"][0]["blocks"][1]["blockId"]}]}),
    );
    drop(lab);
    let lab = tmp.open();
    assert_eq!(lab.figure(owner, &asset).unwrap(), png);
    assert_eq!(read(&lab, &n, rev)["snapshot"], *snapshot);
    let head = notebook(&lab, &n);
    ok(
        &lab,
        "restore_revision",
        json!({"requestId":id(),"notebookId":n,"expectedRevisionId":head["headRevisionId"],"sourceRevisionId":rev}),
    );
    assert_eq!(notebook(&lab, &n)["snapshot"], *snapshot);
}

#[test]
fn migrate_populated_lab07_without_guessing_a_location() {
    let tmp = Temp::new();
    let source = tmp.0.join("lab07/lab.sqlite");
    fs::create_dir(source.parent().unwrap()).unwrap();
    let db = Connection::open(&source).unwrap();
    for sql in [
        include_str!("../../../migrations/001_lab.sql"),
        include_str!("../../../migrations/002_proposals.sql"),
        include_str!("../../../migrations/003_assistance_graph.sql"),
    ] {
        db.execute_batch(sql).unwrap()
    }
    db.execute_batch(r#"INSERT INTO notebooks VALUES('n','b00','Campos',NULL);
 INSERT INTO revisions(id,notebook,snapshot) VALUES('r','n','{"schemaVersion":2,"notebookId":"n","sections":[{"sectionId":"s","title":"Potencial","blocks":[]}]}');
 UPDATE notebooks SET head='r' WHERE id='n';
 INSERT INTO collections VALUES('c1','course','Campos','',0),('c2','project','Campos','',1);
 INSERT INTO elements VALUES('e','Potencial','n','s','r');
 INSERT INTO placements VALUES('c1','e'),('c2','e');"#).unwrap();
    drop(db);
    let before = fs::read(&source).unwrap();
    let lab = Lab::open_directory(&tmp.0).unwrap();
    ok(
        &lab,
        "open_workspace",
        json!({"requestId":id(),"workspaceId":"b00"}),
    );
    let graph = ok(&lab, "get_graph", json!({}));
    assert_eq!(graph["placements"].as_array().unwrap().len(), 2);
    assert_eq!(graph["collections"][1]["retired"], true);
    assert_eq!(graph["locations"], json!([]));
    assert_eq!(graph["elements"][0]["elementId"], "e");
    assert_eq!(notebook(&lab, &json!("n"))["snapshot"]["schemaVersion"], 2);
    drop(lab);
    assert_eq!(fs::read(&source).unwrap(), before);
}

#[test]
fn writer_scopes_assets_checks_clip_times_and_keeps_the_initial_profile() {
    let tmp = Temp::new();
    let lab = tmp.open();
    let created = ok(
        &lab,
        "create_notebook",
        json!({"workspaceId":"b00","requestId":id(),"title":"Ondas","sourceFormat":"markdown"}),
    );
    let n = &created["notebookId"];
    let other = create(&lab);
    let owner = n.as_str().unwrap();
    assert_eq!(notebook(&lab, n)["sourceFormat"], "markdown");
    assert_eq!(notebook(&lab, &other)["sourceFormat"], "typst");
    assert!(lab.store_media(owner, "text/html", b"hola").is_err());
    assert!(lab.store_media(owner, "audio/wav", &[]).is_err());
    let sample = lab.store_media(owner, "audio/wav", b"muestra").unwrap();
    assert!(lab.media(other.as_str().unwrap(), &sample).is_err());
    let request = |id: &Value, kind: &str, end: f64| {
        let mut input = root(id);
        input["changes"][2]["newContent"] = json!({"type":"resource","kind":kind,"text":"Prueba","detail":sample,"start":0.5,"end":end});
        input
    };
    fails(
        &lab,
        "commit_revision",
        request(&other, "audio", 1.0),
        "ELEMENT_NOT_FOUND",
    );
    fails(
        &lab,
        "commit_revision",
        request(n, "video", 1.0),
        "ELEMENT_NOT_FOUND",
    );
    fails(
        &lab,
        "commit_revision",
        request(n, "audio", 0.5),
        "INVALID_STRUCTURE",
    );
    assert!(history(&lab, n).as_array().unwrap().is_empty());
    ok(&lab, "commit_revision", request(n, "audio", 2.0));
    drop(lab);
    let reopened = tmp.open();
    assert_eq!(
        notebook(&reopened, n)["snapshot"]["sections"][0]["blocks"][0]["content"]["end"],
        2.0
    );
    assert_eq!(reopened.media(owner, &sample).unwrap().1, b"muestra");
}

#[test]
fn rename_notebook_keeps_collection_and_history() {
    let tmp = Temp::new();
    let lab = tmp.open();
    let created = ok(
        &lab,
        "create_notebook",
        json!({"workspaceId":"b00","requestId":id(),"title":"Redes","location":{"kind":"course","title":"Redes"}}),
    );
    let n = &created["notebookId"];
    ok(&lab, "commit_revision", root(n));
    let before = notebook(&lab, n);
    let change =
        json!({"requestId":id(),"notebookId":n,"expectedTitle":"Redes","title":"Volumen 1"});
    let result = ok(&lab, "rename_notebook", change.clone());
    assert_eq!(result, ok(&lab, "rename_notebook", change));
    fails(
        &lab,
        "rename_notebook",
        json!({"requestId":id(),"notebookId":n,"expectedTitle":"Redes","title":"Otro"}),
        "REVISION_CONFLICT",
    );
    let after = notebook(&lab, n);
    assert_eq!(before["snapshot"], after["snapshot"]);
    assert_eq!(before["headRevisionId"], after["headRevisionId"]);
    assert_eq!(after["title"], "Volumen 1");
    assert_eq!(
        ok(&lab, "get_graph", json!({}))["collections"][0]["title"],
        "Redes"
    );
}

#[test]
fn title_styles_survive_draft_commit_restore_and_backup() {
    let tmp = Temp::new();
    let lab = tmp.open();
    let n = create(&lab);
    let title = json!({"bold":false, "italic":true, "size":21, "align":"center", "color":"#205DA8","font":"Lato","indent":2,"spacing":1.5});
    let heading = json!({"level":2, "text":"Magnetostática", "style":{"size":17,"underline":true}});
    let layout = json!({
        "format":"typst","columns":1,"header":"Física","footer":"Notas","preamble":"",
        "printTitle":"Campos", "printTitleStyle":{"color":"#997711"},
        "headerStyle":{"bold":true}, "footerStyle":{"align":"right"},
        "divisions":[{"id":"wave","title":"Ondas","color":"blue","layout":{
            "format":"typst","columns":1,"header":"Ondas","footer":"","preamble":"",
            "headerStyle":{"size":9,"align":"left"}
        }}]
    });
    let mut value = heading.clone();
    value["type"] = json!("heading");
    let changes = json!([
        {"operation":"createSection","sectionId":"local-s","title":"Contexto","parentSectionId":null,"index":0},
        {"operation":"styleSection","sectionId":"local-s","style":title},
        {"operation":"insertBlock","sectionId":"local-s","index":0,"blockId":"local-b","newContent":value},
        {"operation":"setLayout","layout":layout}
    ]);
    let draft = json!({
        "layout":layout, "ops":changes,
        "sections":[{"sectionId":"local-s","title":"Contexto","titleStyle":title,
            "blocks":[{"blockId":"local-b","type":"heading","content":heading}]}]
    });
    let saved = ok(
        &lab,
        "save_draft",
        json!({
            "notebookId":n,"expectedRevisionId":null,"expectedDraftId":null,"draft":draft
        }),
    );
    drop(lab);
    let lab = tmp.open();
    assert_eq!(
        ok(&lab, "get_draft", json!({"notebookId":n}))["draft"],
        draft
    );
    let first = ok(
        &lab,
        "commit_revision",
        json!({
            "notebookId":n,"requestId":id(),"expectedRevisionId":null,
            "expectedDraftId":saved["generation"],"changes":changes
        }),
    );
    let r1 = &first["revisionId"];
    let s = &first["assignedIds"]["local-s"];
    let original = notebook(&lab, &n)["snapshot"].take();
    assert_eq!(original["schemaVersion"], 7);
    assert_eq!(original["sections"][0]["titleStyle"], title);
    assert_eq!(original["sections"][0]["blocks"][0]["content"], heading);
    assert_eq!(original["layout"], layout);
    let next = ok(
        &lab,
        "commit_revision",
        json!({
            "notebookId":n,"requestId":id(),"expectedRevisionId":r1,
            "changes":[{"operation":"renameSection","sectionId":s,"title":"Introducción"}]
        }),
    );
    let renamed = notebook(&lab, &n)["snapshot"].take();
    assert_eq!(renamed["sections"][0]["titleStyle"], title);
    assert_eq!(renamed["sections"][0]["sectionId"], *s);
    assert_eq!(
        renamed["sections"][0]["blocks"],
        original["sections"][0]["blocks"]
    );
    assert_eq!(renamed["layout"], layout);
    drop(lab);
    let lab = tmp.open();
    assert_eq!(read(&lab, &n, r1)["snapshot"], original);
    let restored = ok(
        &lab,
        "restore_revision",
        restore(&n, &next["revisionId"], r1),
    );
    assert_eq!(restored["snapshot"], original);
    let archive = tmp.0.join("styles.umf");
    lab.backup(&archive).unwrap();
    let copy = Temp::new();
    Lab::restore_backup(&archive, &copy.0).unwrap();
    let replica = copy.open();
    assert_eq!(notebook(&replica, &n)["snapshot"], original);
    assert_eq!(read(&replica, &n, &next["revisionId"])["snapshot"], renamed);
}

#[test]
fn styles_use_a_private_copy_of_the_latest_workspace() {
    let tmp = Temp::new();
    let previous = tmp.0.join("shelves-v2");
    let older = tmp.0.join("shelves");
    fs::create_dir(&previous).unwrap();
    fs::create_dir(&older).unwrap();
    drop(open(&older.join("lab.sqlite")));
    let source = previous.join("lab.sqlite");
    let lab = open(&source);
    let n = create(&lab);
    let r1 = ok(&lab, "commit_revision", root(&n));
    assert_eq!(
        Lab::open_directory(&tmp.0).err().unwrap().stage,
        "workspace_busy"
    );
    drop(lab);
    let original = fs::read(&source).unwrap();
    let copy = || {
        let lab = Lab::open_directory(&tmp.0).unwrap();
        ok(
            &lab,
            "open_workspace",
            json!({"workspaceId":"b00","requestId":id()}),
        );
        lab
    };
    let lab = copy();
    let section = &r1["assignedIds"]["local-a"];
    let format = |revision: &Value, style: Value| {
        json!({
            "notebookId":n,"requestId":id(),"expectedRevisionId":revision,
            "changes":[{"operation":"styleSection","sectionId":section,"style":style}]
        })
    };
    let r2 = ok(
        &lab,
        "commit_revision",
        format(&r1["revisionId"], json!({"bold":false})),
    );
    drop(lab);
    let lab = copy();
    let styled = notebook(&lab, &n)["snapshot"].take();
    assert_eq!(styled["schemaVersion"], 7);
    assert_eq!(styled["sections"][0]["titleStyle"], json!({"bold":false}));
    fails(
        &lab,
        "commit_revision",
        format(&r2["revisionId"], json!({"size":8.5})),
        "INVALID_INPUT",
    );
    ok(
        &lab,
        "commit_revision",
        format(&r2["revisionId"], json!({})),
    );
    let cleared = notebook(&lab, &n)["snapshot"].take();
    assert_eq!(cleared["schemaVersion"], 6);
    assert_eq!(cleared, read(&lab, &n, &r1["revisionId"])["snapshot"]);
    assert_eq!(read(&lab, &n, &r2["revisionId"])["snapshot"], styled);
    assert_eq!(fs::read(&source).unwrap(), original);
    assert!(tmp.0.join("shelves-v3/lab.sqlite").is_file());
}

#[test]
fn move_heading_to_body_and_remove_section_in_one_revision() {
    let tmp = Temp::new();
    let lab = tmp.open();
    let n = create(&lab);
    let mut initial = root(&n);
    initial["changes"].as_array_mut().unwrap().extend([
        json!({"operation":"createSection","sectionId":"local-c","parentSectionId":"local-a","title":"Tema","index":0}),
        json!({"operation":"insertBlock","sectionId":"local-c","blockId":"local-h","index":0,
            "newContent":{"type":"heading","level":2,"text":"Magnetostática","style":{"size":22,"bold":false}}}),
    ]);
    let r1 = ok(&lab, "commit_revision", initial)["revisionId"].take();
    let before = read(&lab, &n, &r1)["snapshot"].take();
    let sections = &before["sections"];
    let heading = &sections[2]["blocks"][0];
    let ops = json!([
        {"operation":"createSection","sectionId":"local-free","title":"Texto libre","isBody":true,"parentSectionId":null,"index":0},
        {"operation":"moveBlock","targetBlockId":heading["blockId"],"sectionId":"local-free","index":0},
        {"operation":"removeSection","sectionId":sections[0]["sectionId"]}
    ]);
    let draft = json!({"ops":ops,"sections":[{"sectionId":"local-free","title":"Texto libre",
        "parentSectionId":null,"isBody":true,"blocks":[heading]},sections[1]]});
    let saved = ok(
        &lab,
        "save_draft",
        json!({"notebookId":n,"expectedRevisionId":r1,"expectedDraftId":null,"draft":draft}),
    );
    drop(lab);
    let lab = tmp.open();
    let reload = || ok(&lab, "get_draft", json!({"notebookId":n}))["draft"].take();
    assert_eq!(reload(), draft);
    let request = json!({"notebookId":n,"requestId":id(),"expectedRevisionId":r1,
        "expectedDraftId":saved["generation"],"changes":ops});
    // Una referencia al hijo recién retirado invalida todo el lote.
    let mut invalid = request.clone();
    invalid["requestId"] = json!(id());
    invalid["changes"].as_array_mut().unwrap().push(
        json!({"operation":"renameSection","sectionId":sections[2]["sectionId"],"title":"Tarde"}),
    );
    fails(&lab, "commit_revision", invalid, "INVALID_STRUCTURE");
    assert_eq!(reload(), draft);
    assert_eq!(notebook(&lab, &n)["snapshot"], before);
    let next = ok(&lab, "commit_revision", request.clone());
    assert_eq!(ok(&lab, "commit_revision", request), next);
    assert!(reload().is_null());
    let after = notebook(&lab, &n)["snapshot"].take();
    let mut expected = draft["sections"].clone();
    expected[0]["sectionId"] = next["assignedIds"]["local-free"].clone();
    assert_eq!(after["sections"], expected);
    let restored = ok(
        &lab,
        "restore_revision",
        restore(&n, &next["revisionId"], &r1),
    );
    assert_eq!(restored["snapshot"], before);
    assert_eq!(read(&lab, &n, &next["revisionId"])["snapshot"], after);
    assert_eq!(history(&lab, &n).as_array().unwrap().len(), 3);
}

#[test]
fn page_columns_and_local_overrides_survive_draft_and_restore() {
    let tmp = Temp::new();
    let lab = tmp.open();
    let n = create(&lab);
    let base = json!({"format":"typst","columns":2,"header":"","footer":"","preamble":""});
    let mut layout = base.clone();
    let mut wide = base.clone();
    wide["columns"] = json!(6);
    layout["divisions"] = json!([{"id":"wave","title":"Ondas","color":"blue","layout":wide}]);
    let paragraph = json!({"text":"Con columnas\nAncho completo","styles":[
        {"align":"left","spacing":1.15,"indent":0},
        {"align":"left","spacing":1.15,"indent":0,"columns":1}
    ]});
    let mut value = paragraph.clone();
    value["type"] = json!("paragraph");
    let changes = json!([
        {"operation":"createSection","sectionId":"local-s","title":"Campo","parentSectionId":null,"index":0},
        {"operation":"insertBlock","sectionId":"local-s","index":0,"blockId":"local-b","newContent":value},
        {"operation":"setLayout","layout":layout}
    ]);
    let draft = json!({
        "layout":layout,"ops":changes,
        "sections":[{"sectionId":"local-s","title":"Campo",
            "blocks":[{"blockId":"local-b","type":"paragraph","content":paragraph}]}]
    });
    let saved = ok(
        &lab,
        "save_draft",
        json!({"notebookId":n,"expectedRevisionId":null,"expectedDraftId":null,"draft":draft}),
    );
    drop(lab);
    let lab = tmp.open();
    assert_eq!(
        ok(&lab, "get_draft", json!({"notebookId":n}))["draft"],
        draft
    );
    let first = ok(
        &lab,
        "commit_revision",
        json!({
            "notebookId":n,"requestId":id(),"expectedRevisionId":null,
            "expectedDraftId":saved["generation"],"changes":changes
        }),
    );
    let original = notebook(&lab, &n)["snapshot"].take();
    assert_eq!(original["schemaVersion"], 8);
    assert_eq!(original["sections"][0]["blocks"][0]["content"], paragraph);
    assert_eq!(original["layout"], layout);
    let next = ok(
        &lab,
        "commit_revision",
        json!({
            "notebookId":n,"requestId":id(),"expectedRevisionId":first["revisionId"],
            "changes":[{"operation":"setLayout","layout":base}]
        }),
    );
    assert_eq!(notebook(&lab, &n)["snapshot"]["schemaVersion"], 6);
    drop(lab);
    let lab = tmp.open();
    let restored = ok(
        &lab,
        "restore_revision",
        restore(&n, &next["revisionId"], &first["revisionId"]),
    );
    assert_eq!(restored["snapshot"], original);
    let archive = tmp.0.join("columns.umf");
    lab.backup(&archive).unwrap();
    let replica = Temp::new();
    Lab::restore_backup(&archive, &replica.0).unwrap();
    assert_eq!(notebook(&replica.open(), &n)["snapshot"], original);
}
