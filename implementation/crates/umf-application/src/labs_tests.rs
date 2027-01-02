use super::*;
fn request(s: &Seed, provider: &str) -> Value {
    json!({"requestId":id(),"notebookId":s.n,"baseRevisionId":s.r3,"targetBlockId":s.b,
          "provider":provider,"operation":"proposeRevision","start":12,"fragment":"revisada",
          "instruction":"Propón una alternativa breve.","authorized":true})
}
fn log(l: &Lab, s: &Seed) -> Value {
    ok(l, "list_assistance", json!({"notebookId":s.n}))["interventions"].take()
}
fn wait(l: &Lab, s: &Seed, seconds: u64) -> Value {
    let now = Instant::now();
    loop {
        let item = log(l, s)[0].take();
        if item["status"] != "running" {
            return item;
        }
        assert!(now.elapsed() < Duration::from_secs(seconds));
        thread::sleep(Duration::from_millis(15));
    }
}
#[test]
fn lab06_fragment_review_and_replay() {
    let s = Seed::new();
    let l = s.file.open();
    let catalog = ok(&l, "get_providers", json!({}));
    assert_eq!(
        catalog["providers"]
            .as_array()
            .unwrap()
            .iter()
            .filter(|p| p["remote"] == true)
            .count(),
        3
    );
    for (field, val) in [
        ("authorized", json!(false)),
        ("start", json!(0)),
        ("fragment", json!("ajeno")),
        ("apiKey", json!("forbidden")),
        ("fragment", json!("a".repeat(4001))),
    ] {
        let mut bad = request(&s, "fixture");
        bad[field] = val;
        fails(&l, "request_assistance", bad, "INVALID_INPUT");
    }
    let mut stale = request(&s, "fixture");
    stale["baseRevisionId"] = s.r1.clone();
    fails(&l, "request_assistance", stale, "REVISION_CONFLICT");
    assert_eq!(log(&l, &s), json!([]));
    let req = request(&s, "fixture");
    let job = ok(&l, "request_assistance", req.clone());
    let result = wait(&l, &s, 5);
    assert_eq!(result["status"], "completed");
    assert_eq!(job, ok(&l, "request_assistance", req));
    assert_eq!(log(&l, &s).as_array().unwrap().len(), 1);
    let query = json!({"notebookId":s.n,"proposalId":result["proposalId"]});
    let p = ok(&l, "get_proposal", query.clone());
    assert_eq!(p["origin"], "fixture");
    assert_eq!(p["interventionId"], job["interventionId"]);
    assert_eq!(
        p["changes"][0]["newContent"]["text"],
        format!("Explicación {}", result["text"].as_str().unwrap())
    );
    s.intact(&l);
    let applied = ok(&l, "apply_proposal", approve(&s, &p));
    assert_eq!(applied["status"], "applied");
    drop(l);
    let l = s.file.open();
    assert_eq!(ok(&l, "get_proposal", query), applied);
    assert_eq!(log(&l, &s)[0], result);
}

fn begin_styled_assistance(l: &Lab, s: &mut Seed) -> (Value, Value) {
    let styles = json!([
        {"align":"center","spacing":1.5,"indent":1},
        {"align":"justify","spacing":2.0,"indent":0,"columns":2},
        {"align":"right","spacing":1.0,"indent":2}
    ]);
    let mut input = replace(&s.n, &s.r3, &s.b, "Primera\nrevisada\nÚltima");
    input["changes"][0]["newContent"]["styles"] = styles.clone();
    s.r3 = ok(l, "commit_revision", input)["revisionId"].take();
    let mut payload = request(s, "fixture");
    payload["start"] = json!(8);
    let mut session = l.0.lock().unwrap();
    let tx = session.db.begin(true).unwrap();
    let job = dispatch(&tx, "request_assistance", &payload).unwrap();
    tx.commit().unwrap();
    (styles, job)
}

fn finish_styled_assistance(l: &Lab, s: &Seed, job: &Value, text: &str) -> Value {
    let answer = umf_providers::Answer {
        text: text.into(),
        reason: "Corrección sintética.".into(),
    };
    assistance::finish(&mut l.0.lock().unwrap().db, job, Ok(answer)).unwrap();
    ok(l, "list_proposals", json!({"notebookId":s.n}))["proposals"][0].take()
}

fn styled_content(mut response: Value) -> Value {
    response["snapshot"]["sections"][1]["blocks"][0]["content"].take()
}

#[test]
fn lab06_preserves_line_styles_and_base_after_reopening() {
    let mut s = Seed::new();
    let l = s.file.open();
    let (styles, job) = begin_styled_assistance(&l, &mut s);
    let before = styled_content(notebook(&l, &s.n));
    assert_eq!(before["styles"], styles);
    let p = finish_styled_assistance(&l, &s, &job, "ajustada");
    assert_eq!(p["changes"][0]["newContent"]["styles"], styles);
    let result = ok(&l, "apply_proposal", approve(&s, &p));
    assert_eq!(result["status"], "applied");
    drop(l);
    let l = s.file.open();
    assert_eq!(styled_content(read(&l, &s.n, &s.r3)), before);
    let after = styled_content(notebook(&l, &s.n));
    assert_eq!(after["text"], "Primera\najustada\nÚltima");
    assert_eq!(after["styles"], styles);
}

#[test]
fn lab06_multiline_answer_and_manual_edit_keep_surrounding_styles() {
    let mut s = Seed::new();
    let l = s.file.open();
    let (styles, job) = begin_styled_assistance(&l, &mut s);
    let p = finish_styled_assistance(&l, &s, &job, "ajustada\ny ampliada");
    let expected = json!([styles[0], styles[1], styles[1], styles[2]]);
    assert_eq!(p["changes"][0]["newContent"]["styles"], expected);
    let mut review = approve(&s, &p);
    review.as_object_mut().unwrap().remove("requestId");
    review["decisions"][0]["action"] = json!("edit");
    review["decisions"][0]["newContent"] =
        json!({"type":"paragraph","text":"Primera\nmi texto\notra línea\nÚltima"});
    let preview = ok(&l, "preview_merge", review.clone());
    assert_eq!(styled_content(preview.clone())["styles"], expected);
    review["requestId"] = json!(id());
    ok(&l, "apply_proposal", review);
    assert_eq!(notebook(&l, &s.n)["snapshot"], preview["snapshot"]);
}

#[test]
fn lab06_reconciliation_keeps_format_from_current_revision() {
    let mut s = Seed::new();
    let l = s.file.open();
    let (mut styles, job) = begin_styled_assistance(&l, &mut s);
    styles[1]["columns"] = json!(3);
    let mut input = replace(&s.n, &s.r3, &s.b, "Primera\nrevisada\nÚltima");
    input["changes"][0]["newContent"]["styles"] = styles.clone();
    let head = ok(&l, "commit_revision", input)["revisionId"].take();
    let p = finish_styled_assistance(&l, &s, &job, "ajustada");
    assert_eq!(p["changes"][0]["newContent"]["styles"][1]["columns"], 2);
    let mut attempt = approve(&s, &p);
    fails(&l, "apply_proposal", attempt.clone(), "REVISION_CONFLICT");
    attempt["expectedRevisionId"] = head;
    let mut review = attempt.clone();
    review["baseRevisionId"] = s.r3.clone();
    review["requestId"] = json!(id());
    let preview = ok(&l, "reconcile_proposal", review);
    assert_eq!(styled_content(preview.clone())["styles"], styles);
    attempt["reconciliationId"] = preview["reconciliationId"].clone();
    ok(&l, "apply_proposal", attempt);
    assert_eq!(notebook(&l, &s.n)["snapshot"], preview["snapshot"]);
}

#[test]
fn lab06_join_preview_then_rejection_keeps_original_styles() {
    let mut s = Seed::new();
    let l = s.file.open();
    let (styles, job) = begin_styled_assistance(&l, &mut s);
    let original = notebook(&l, &s.n);
    let p = finish_styled_assistance(&l, &s, &job, "ajustada");
    let mut review = approve(&s, &p);
    review.as_object_mut().unwrap().remove("requestId");
    review["decisions"][0]["action"] = json!("edit");
    review["decisions"][0]["newContent"] =
        json!({"type":"paragraph","text":"Primera ajustada\nÚltima"});
    let preview = ok(&l, "preview_merge", review);
    assert_eq!(
        styled_content(preview)["styles"],
        json!([styles[0], styles[2]])
    );
    let rejected = ok(
        &l,
        "reject_proposal",
        json!({"notebookId":s.n,"requestId":id(),"proposalId":p["proposalId"]}),
    );
    assert_eq!(rejected["status"], "rejected");
    assert_eq!(notebook(&l, &s.n), original);
}

#[test]
fn lab06_failures_and_explanation_preserve_editing() {
    let s = Seed::new();
    let l = s.file.open();
    for (provider, code) in [
        ("invalid", "invalid"),
        ("offline", "unavailable"),
        ("limited", "unsupported"),
    ] {
        ok(&l, "request_assistance", request(&s, provider));
        let item = wait(&l, &s, 5);
        assert_eq!(item["status"], "failed");
        assert_eq!(item["errorCode"], code);
        s.intact(&l);
    }
    let mut req = request(&s, "limited");
    req["operation"] = json!("explainContent");
    ok(&l, "request_assistance", req);
    assert_eq!(wait(&l, &s, 5)["status"], "completed");
    assert_eq!(count(&s.file.db(), "proposals"), 0);
    ok(&l, "commit_revision", s.update());
    assert_eq!(history(&l, &s.n).as_array().unwrap().len(), 4);
}
fn begin_delayed(l: &Lab, s: &Seed) -> Value {
    let mut session = l.0.lock().unwrap();
    let tx = session.db.begin(true).unwrap();
    let item = dispatch(&tx, "request_assistance", &request(s, "fixture")).unwrap();
    tx.commit().unwrap();
    item
}
#[test]
fn lab06_cancel_late_and_recover_without_resend() {
    let s = Seed::new();
    let l = s.file.open();
    let job = begin_delayed(&l, &s);
    fails(
        &l,
        "request_assistance",
        request(&s, "fixture"),
        "INVALID_INPUT",
    );
    ok(
        &l,
        "cancel_assistance",
        json!({"requestId":id(),"notebookId":s.n,"interventionId":job["interventionId"]}),
    );
    let reply = || {
        Ok(umf_providers::Answer {
            text: "ajustada".into(),
            reason: "Más precisa".into(),
        })
    };
    assistance::finish(&mut l.0.lock().unwrap().db, &job, reply()).unwrap();
    assert_eq!(log(&l, &s)[0]["status"], "cancelled");
    assert_eq!(count(&s.file.db(), "proposals"), 0);
    begin_delayed(&l, &s);
    drop(l);
    let l = s.file.open();
    assert_eq!(log(&l, &s)[0]["errorCode"], "interrupted");
    let job = begin_delayed(&l, &s);
    let new = ok(&l, "commit_revision", s.update());
    assistance::finish(&mut l.0.lock().unwrap().db, &job, reply()).unwrap();
    let p = ok(&l, "list_proposals", json!({"notebookId":s.n}))["proposals"][0].take();
    assert_eq!(p["baseRevisionId"], s.r3);
    assert_eq!(
        p["changes"][0]["newContent"]["text"],
        "Explicación ajustada"
    );
    fails(&l, "apply_proposal", approve(&s, &p), "REVISION_CONFLICT");
    assert_eq!(notebook(&l, &s.n)["headRevisionId"], new["revisionId"]);
}
#[test]
#[ignore = "Requiere autorización de envío, clave personal y saldo de API"]
fn lab06_live_synthetic_proposal() {
    assert_eq!(std::env::var("UMF_ALLOW_API").as_deref(), Ok("yes"));
    let name = std::env::var("UMF_PROVIDER").unwrap_or_else(|_| "openai".to_owned());
    let provider = umf_providers::provider(&name).unwrap();
    assert!(provider.remote() && provider.configured());
    let s = Seed::new();
    let l = s.file.open();
    let mut p = request(&s, &name);
    p["fragment"] = json!("Explicación revisada");
    p["start"] = json!(0);
    p["instruction"] = json!(
        "Da una definición breve de velocidad media con el título en negrita y la ecuación centrada en LaTeX."
    );
    ok(&l, "request_assistance", p);
    let result = wait(&l, &s, 75);
    assert_eq!(result["status"], "completed", "{}", result["errorCode"]);
    let proposal = ok(
        &l,
        "get_proposal",
        json!({"notebookId":s.n,"proposalId":result["proposalId"]}),
    );
    assert_eq!(proposal["origin"], "ai");
    assert_eq!(proposal["changes"][0]["newContent"]["text"], result["text"]);
    assert_eq!(result["model"], provider.model());
    let text = result["text"].as_str().unwrap();
    assert!(text.contains(r"\[") && text.contains(r"\]") && text.contains("**"));
    println!(
        "{} · {} caracteres · ecuación, negrita y revisión pendiente",
        provider.model(),
        text.chars().count()
    );
    assert_eq!(proposal["status"], "pending");
    s.intact(&l);
}
#[test]
fn lab07_perspectives_references_and_reorganization() {
    let s = Seed::new();
    let l = s.file.open();
    let graph = |l: &Lab| ok(l, "get_graph", json!({}));
    let collection = |title, kind| {
        ok(
            &l,
            "create_collection",
            json!({"requestId":id(),"title":title,"kind":kind,"description":""}),
        )["collectionId"]
            .take()
    };
    let a = collection("Física", "course");
    let b = collection("Cálculo", "course");
    let isolated = collection("Historia", "course");
    let project = collection("Péndulo", "project");
    let book = notebook(&l, &s.n);
    let sections = &book["snapshot"]["sections"];
    let anchor = |index: usize, name: &str| json!({"requestId":id(),"collectionId":a,"name":name,"notebookId":s.n,"revisionId":s.r3,"sectionId":sections[index]["sectionId"]});
    let first = ok(&l, "create_element", anchor(1, "Aceleración"))["elementId"].take();
    fails(
        &l,
        "create_element",
        anchor(1, "Duplicado"),
        "INVALID_RELATION",
    );
    let second = ok(&l, "create_element", anchor(0, "Velocidad"))["elementId"].take();
    for c in [&b, &project] {
        let link = json!({"requestId":id(),"collectionId":c,"elementId":first});
        assert_eq!(
            ok(&l, "link_element", link.clone()),
            ok(&l, "link_element", link)
        );
    }
    let relation = |source: &Value, target: &Value| json!({"requestId":id(),"sourceElementId":source,"targetElementId":target,"relationType":"dependsOn","justification":"Variación por unidad de tiempo"});
    fails(
        &l,
        "create_relation",
        relation(&first, &first),
        "INVALID_RELATION",
    );
    fails(
        &l,
        "create_relation",
        relation(&first, &json!("absent")),
        "INVALID_RELATION",
    );
    let edge = ok(&l, "create_relation", relation(&first, &second));
    fails(
        &l,
        "create_relation",
        relation(&first, &second),
        "INVALID_RELATION",
    );
    ok(
        &l,
        "update_collection",
        json!({"requestId":id(),"collectionId":b,"title":"Análisis","description":"Una variable"}),
    );
    let before = graph(&l);
    assert_eq!(before["collections"].as_array().unwrap().len(), 4);
    assert_eq!(before["elements"].as_array().unwrap().len(), 2);
    assert_eq!(before["placements"].as_array().unwrap().len(), 4);
    assert!(
        before["placements"]
            .as_array()
            .unwrap()
            .iter()
            .all(|p| p["collectionId"] != isolated)
    );
    ok(
        &l,
        "commit_revision",
        move_section(
            &s.n,
            &s.r3,
            &sections[1]["sectionId"],
            &sections[0]["sectionId"],
        ),
    );
    drop(l);
    let l = s.file.open();
    assert_eq!(graph(&l), before);
    let changed = notebook(&l, &s.n);
    let moved = changed["snapshot"]["sections"]
        .as_array()
        .unwrap()
        .iter()
        .find(|sec| sec["sectionId"] == before["elements"][0]["sectionId"])
        .unwrap();
    assert_eq!(moved["parentSectionId"], sections[0]["sectionId"]);
    assert_eq!(moved["blocks"], sections[1]["blocks"]);
    assert_eq!(
        read(&l, &s.n, &before["elements"][0]["revisionId"])["snapshot"],
        book["snapshot"]
    );
    for retired in [true, false] {
        ok(
            &l,
            "set_collection_retired",
            json!({"requestId":id(),"collectionId":a,"retired":retired,"confirmed":true}),
        );
        assert_eq!(graph(&l)["placements"], before["placements"]);
    }
    ok(
        &l,
        "remove_relation",
        json!({"requestId":id(),"relationId":edge["relationId"]}),
    );
    let after = graph(&l);
    assert_eq!(after["relations"], json!([]));
    assert_eq!(before["elements"], after["elements"]);
}
#[test]
fn upgrade_lab05_with_resolutions_keeps_original() {
    let root = Temp::new();
    let source = root.0.join("lab05/lab.sqlite");
    fs::create_dir(source.parent().unwrap()).unwrap();
    let db = Connection::open(&source).unwrap();
    db.execute_batch(include_str!("../../../migrations/001_lab.sql"))
        .unwrap();
    db.execute_batch(include_str!("../../../migrations/002_proposals.sql"))
        .unwrap();
    db.execute_batch(r#"INSERT INTO notebooks VALUES('n','b00','Prueba',NULL);
       INSERT INTO revisions(id,notebook,snapshot) VALUES('r','n','{"schemaVersion":2,"notebookId":"n","sections":[]}');
       UPDATE notebooks SET head='r' WHERE id='n';
       INSERT INTO proposals(id,notebook,base,origin,targets,changes) VALUES('p','n','r','manual','["b"]','[]');
       INSERT INTO reconciliations VALUES('c','n','p','r','[]');
       INSERT INTO proposal_resolutions VALUES('p','n','r',NULL,'c','rejected','[]');"#).unwrap();
    drop(db);
    let bytes = fs::read(&source).unwrap();
    drop(Lab::open_directory(&root.0).unwrap());
    assert_eq!(fs::read(&source).unwrap(), bytes);
    let db = Connection::open(root.0.join("shelves-v3/lab.sqlite")).unwrap();
    for table in ["proposals", "reconciliations", "proposal_resolutions"] {
        assert_eq!(count(&db, table), 1)
    }
    assert!(
        !db.prepare("PRAGMA foreign_key_check")
            .unwrap()
            .exists([])
            .unwrap()
    );
}
