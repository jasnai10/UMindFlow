use super::*;
fn request_sim(l: &Lab, s: &Seed) -> Value {
    ok(
        l,
        "request_proposal",
        json!({"notebookId":s.n,"baseRevisionId":s.r3,"requestId":id(),"origin":"simulation","targetBlockIds":[s.b]}),
    )
}
fn receive_sim(l: &Lab, s: &Seed, request: &Value) -> Value {
    ok(
        l,
        "receive_proposal",
        json!({"notebookId":s.n,"requestId":id(),"proposalId":request["proposalId"]}),
    )
}
pub(super) fn received(l: &Lab, s: &Seed) -> Value {
    receive_sim(l, s, &request_sim(l, s))
}
pub(super) fn approve(s: &Seed, proposal: &Value) -> Value {
    json!({"notebookId":s.n,"proposalId":proposal["proposalId"],"requestId":id(),"expectedRevisionId":s.r3,
        "decisions":[{"changeId":proposal["changes"][0]["changeId"],"action":"accept"}]})
}
#[test]
fn lab04_three_changes_dependencies_provenance_and_restore() {
    let file = Temp::new();
    let l = file.open();
    let n = create(&l);
    let mut input = root(&n);
    for (i, text) in ["Interpretación", "Mi ejemplo"].iter().enumerate() {
        input["changes"].as_array_mut().unwrap().push(json!({"operation":"insertBlock","sectionId":"local-b",
            "blockId":format!("local-{i}"),"index":i,"newContent":{"type":"paragraph","text":text}}));
    }
    let initial = ok(&l, "commit_revision", input);
    let base = &initial["revisionId"];
    let ids = &initial["assignedIds"];
    let before = notebook(&l, &n);
    let request = json!({"requestId":id(),"notebookId":n,"baseRevisionId":base,"origin":"manual","changes":[
        {"changeId":"x","operation":"replaceBlock","targetBlockId":ids["local-p"],"newContent":{"type":"paragraph","text":"Condición"},"reason":"Precisar","requiredChangeIds":[]},
        {"changeId":"y","operation":"replaceBlock","targetBlockId":ids["local-0"],"newContent":{"type":"paragraph","text":"Aplicación"},"reason":"Usar condición","requiredChangeIds":["x"]},
        {"changeId":"z","operation":"removeBlock","targetBlockId":ids["local-1"],"reason":"Abreviar","requiredChangeIds":[]}
    ]});
    for dep in ["y", "ausente"] {
        let mut bad = request.clone();
        bad["changes"][0]["requiredChangeIds"] = json!([dep]);
        fails(&l, "request_proposal", bad, "INVALID_STRUCTURE");
    }
    let p = ok(&l, "request_proposal", request.clone());
    assert_eq!(p, ok(&l, "request_proposal", request));
    let query = json!({"notebookId":n,"proposalId":p["proposalId"]});
    let other = create(&l);
    fails(
        &l,
        "get_proposal",
        json!({"notebookId":other,"proposalId":p["proposalId"]}),
        "ELEMENT_NOT_FOUND",
    );
    let mut review = query.clone();
    review["expectedRevisionId"] = base.clone();
    review["decisions"] = json!([{"changeId":"x","action":"accept"},{"changeId":"y","action":"edit","newContent":{"type":"paragraph","text":"Mi interpretación"}},{"changeId":"z","action":"reject"}]);
    for key in ["x", "ajeno"] {
        let mut bad = review.clone();
        bad["decisions"][2]["changeId"] = json!(key);
        fails(&l, "preview_merge", bad, "INVALID_INPUT");
    }
    let mut short = review.clone();
    short["decisions"].as_array_mut().unwrap().pop();
    fails(&l, "preview_merge", short, "INVALID_INPUT");
    let mut bad = review.clone();
    bad["decisions"][0]["action"] = json!("reject");
    fails(&l, "preview_merge", bad, "INVALID_STRUCTURE");
    let receipts = count(&file.db(), "receipts");
    let preview = ok(&l, "preview_merge", review.clone());
    assert_eq!(notebook(&l, &n), before);
    assert_eq!(count(&file.db(), "receipts"), receipts);
    review["requestId"] = json!(id());
    let applied = ok(&l, "apply_proposal", review.clone());
    assert_eq!(applied, ok(&l, "apply_proposal", review.clone()));
    assert_eq!(applied["status"], "partiallyApplied");
    review["requestId"] = json!(id());
    fails(&l, "apply_proposal", review.clone(), "INVALID_INPUT");
    drop(l);
    let l = file.open();
    let revision = &applied["revisionId"];
    let item = read(&l, &n, revision);
    assert_eq!(item["revision"]["origin"], "integration");
    assert_eq!(item["revision"]["proposalId"], p["proposalId"]);
    assert_eq!(item["snapshot"], preview["snapshot"]);
    let sections = &item["snapshot"]["sections"];
    assert_eq!(sections[0]["blocks"][0]["content"]["text"], "Condición");
    assert_eq!(
        sections[1]["blocks"][0]["content"]["text"],
        "Mi interpretación"
    );
    assert_eq!(
        sections[1]["blocks"][1],
        before["snapshot"]["sections"][1]["blocks"][1]
    );
    let saved = ok(&l, "get_proposal", query);
    assert_eq!(saved["decisions"], review["decisions"]);
    assert_eq!(saved["changes"], p["changes"]);
    let restored = ok(&l, "restore_revision", restore(&n, revision, base));
    assert_eq!(restored["snapshot"], before["snapshot"]);
    assert_eq!(read(&l, &n, revision), item);
}

#[test]
fn lab04_reject_and_cancel_have_no_document_effect() {
    let s = Seed::new();
    let l = s.file.open();
    for p in [request_sim(&l, &s), received(&l, &s)] {
        let cmd = json!({"notebookId":s.n,"requestId":id(),"proposalId":p["proposalId"]});
        let outcome = ok(&l, "reject_proposal", cmd.clone());
        assert_eq!(outcome["status"], "rejected");
        assert_eq!(outcome, ok(&l, "reject_proposal", cmd));
        fails(
            &l,
            "receive_proposal",
            json!({"notebookId":s.n,"requestId":id(),"proposalId":p["proposalId"]}),
            "INVALID_INPUT",
        );
        s.intact(&l);
    }
    assert_eq!(count(&s.file.db(), "proposal_resolutions"), 2);
}

#[test]
fn lab05_delayed_three_way_requires_exact_preview_and_live_head() {
    let s = Seed::new();
    let l = s.file.open();
    let request = request_sim(&l, &s);
    let manual = ok(&l, "commit_revision", s.update());
    let r4 = &manual["revisionId"];
    let intact = notebook(&l, &s.n);
    drop(l);
    let l = s.file.open();
    let p = receive_sim(&l, &s, &request);
    assert!(
        p["changes"][0]["newContent"]["text"]
            .as_str()
            .unwrap()
            .starts_with("Explicación revisada")
    );
    let mut attempt = approve(&s, &p);
    fails(&l, "apply_proposal", attempt.clone(), "REVISION_CONFLICT");
    attempt["expectedRevisionId"] = r4.clone();
    fails(&l, "apply_proposal", attempt.clone(), "REVISION_CONFLICT");
    assert_eq!(notebook(&l, &s.n), intact);
    attempt["decisions"][0]["action"] = json!("edit");
    attempt["decisions"][0]["newContent"] =
        json!({"type":"paragraph","text":"Nueva explicación y pregunta"});
    let mut review = attempt.clone();
    review["baseRevisionId"] = s.r3.clone();
    review["requestId"] = json!(id());
    let preview = ok(&l, "reconcile_proposal", review.clone());
    assert_eq!(notebook(&l, &s.n), intact);
    attempt["reconciliationId"] = preview["reconciliationId"].clone();
    let mut forged = attempt.clone();
    forged["decisions"][0]["newContent"]["text"] = json!("Distinta");
    fails(&l, "apply_proposal", forged, "REVISION_CONFLICT");
    let r5 = ok(
        &l,
        "commit_revision",
        replace(&s.n, r4, &s.b, "Segundo escritor"),
    )["revisionId"]
        .take();
    fails(&l, "apply_proposal", attempt.clone(), "REVISION_CONFLICT");
    attempt["expectedRevisionId"] = r5.clone();
    fails(&l, "apply_proposal", attempt.clone(), "REVISION_CONFLICT");
    review["expectedRevisionId"] = r5.clone();
    review["requestId"] = json!(id());
    let preview = ok(&l, "reconcile_proposal", review);
    attempt["reconciliationId"] = preview["reconciliationId"].clone();
    let applied = ok(&l, "apply_proposal", attempt);
    assert_eq!(applied["baseRevisionId"], s.r3);
    assert_eq!(applied["againstRevisionId"], r5);
    assert_eq!(applied["interventionId"], request["interventionId"]);
    assert_eq!(read(&l, &s.n, r4)["snapshot"], intact["snapshot"]);
    assert_eq!(notebook(&l, &s.n)["snapshot"], preview["snapshot"]);
    assert_eq!(history(&l, &s.n)[0]["parentRevisionId"], r5);
}

#[test]
fn lab05_removed_target_is_never_resurrected() {
    let s = Seed::new();
    let l = s.file.open();
    let p = received(&l, &s);
    let mut edit = s.update();
    edit["changes"] = json!([{"operation":"removeBlock","targetBlockId":s.b}]);
    let head = ok(&l, "commit_revision", edit);
    let mut choice = approve(&s, &p);
    choice["expectedRevisionId"] = head["revisionId"].clone();
    choice["baseRevisionId"] = s.r3.clone();
    fails(&l, "reconcile_proposal", choice, "INVALID_STRUCTURE");
    assert_eq!(notebook(&l, &s.n)["headRevisionId"], head["revisionId"]);
}

#[test]
fn lab05_manual_and_integration_race_only_one_writer_commits() {
    let s = Seed::new();
    let l = s.file.open();
    let p = received(&l, &s);
    let barrier = Arc::new(Barrier::new(2));
    let threads = [
        ("apply_proposal", approve(&s, &p)),
        ("commit_revision", s.update()),
    ]
    .map(|(op, payload)| {
        let lab = l.clone();
        let b = barrier.clone();
        thread::spawn(move || {
            b.wait();
            call(&lab, op, payload)
        })
    });
    let outcomes = threads.map(|t| t.join().unwrap());
    assert_eq!(
        outcomes.iter().filter(|r| r["status"] == "success").count(),
        1
    );
    assert_eq!(
        outcomes
            .iter()
            .filter(|r| r["error"]["code"] == "REVISION_CONFLICT")
            .count(),
        1
    );
    assert_eq!(count(&s.file.db(), "revisions"), 4);
    assert_eq!(
        count(&s.file.db(), "proposal_resolutions"),
        i64::from(outcomes[0]["status"] == "success")
    );
}

#[test]
fn lab05_fourier_r12_manual_r13_reconciled_r14() {
    let f = Temp::new();
    let l = f.open();
    let n = create(&l);
    let mut first = root(&n);
    first["changes"].as_array_mut().unwrap().extend([
      json!({"operation":"insertBlock","sectionId":"local-a","index":1,"blockId":"local-eq","newContent":{"type":"equation","source":r"X(f)e^{+j2\pi ft_0}"}}),
      json!({"operation":"insertBlock","sectionId":"local-b","index":0,"blockId":"local-ex","newContent":{"type":"paragraph","text":"Mi ejemplo con retraso no nulo"}})
    ]);
    let response = ok(&l, "commit_revision", first);
    let ids = &response["assignedIds"];
    let mut base = response["revisionId"].clone();
    for number in 2..=12 {
        base = ok(
            &l,
            "commit_revision",
            replace(
                &n,
                &base,
                &ids["local-p"],
                &format!("Convención negativa · caso {number}"),
            ),
        )["revisionId"]
            .take();
    }
    let requested = ok(
        &l,
        "request_proposal",
        json!({"origin":"simulation","notebookId":n,"requestId":id(),"baseRevisionId":base,
        "targetBlockIds":[ids["local-eq"],ids["local-p"],ids["local-ex"]]}),
    );
    let manual = ok(
        &l,
        "commit_revision",
        replace(&n, &base, &ids["local-p"], "Mi convención directa negativa"),
    );
    let r13 = &manual["revisionId"];
    let before = notebook(&l, &n);
    let proposal = ok(
        &l,
        "receive_proposal",
        json!({"notebookId":n,"proposalId":requested["proposalId"],"requestId":id()}),
    );
    let changes = &proposal["changes"];
    let mut attempt = json!({"notebookId":n,"expectedRevisionId":r13,"proposalId":requested["proposalId"],"requestId":id(),"decisions":[
        {"changeId":changes[0]["changeId"],"action":"accept"},
        {"changeId":changes[1]["changeId"],"action":"edit","newContent":{"type":"paragraph","text":"Mi convención directa negativa. ¿Bajo qué condiciones?"}},
        {"changeId":changes[2]["changeId"],"action":"reject"}]});
    fails(&l, "apply_proposal", attempt.clone(), "REVISION_CONFLICT");
    let mut review = attempt.clone();
    review["baseRevisionId"] = base.clone();
    review["requestId"] = json!(id());
    let preview = ok(&l, "reconcile_proposal", review);
    assert_eq!(notebook(&l, &n), before);
    attempt["reconciliationId"] = preview["reconciliationId"].clone();
    let accepted = ok(&l, "apply_proposal", attempt);
    assert_eq!(accepted["status"], "partiallyApplied");
    assert_eq!(history(&l, &n).as_array().unwrap().len(), 14);
    let r14 = read(&l, &n, &accepted["revisionId"]);
    assert_eq!(r14["revision"]["parentRevisionId"], *r13);
    assert_eq!(
        r14["snapshot"]["sections"][0]["blocks"][1]["content"]["source"],
        r"X(f)e^{-j2\pi ft_0}"
    );
    assert_eq!(
        r14["snapshot"]["sections"][1],
        before["snapshot"]["sections"][1]
    );
    assert_eq!(read(&l, &n, r13)["snapshot"], before["snapshot"]);
    assert_eq!(
        read(&l, &n, &base)["snapshot"]["sections"][0]["blocks"][1]["content"]["source"],
        r"X(f)e^{+j2\pi ft_0}"
    );
}

#[test]
fn heading_text_proposals_preserve_live_style_on_edit_or_reconciliation() {
    let file = Temp::new();
    let lab = file.open();
    let n = create(&lab);
    let mut first = root(&n);
    let heading = json!({"type":"heading","level":2,"text":"Capítulo","style":{"size":12}});
    first["changes"][2]["newContent"] = heading.clone();
    let committed = ok(&lab, "commit_revision", first);
    let base = &committed["revisionId"];
    let block = &committed["assignedIds"]["local-p"];
    let proposal = ok(
        &lab,
        "request_proposal",
        json!({
            "notebookId":n,"requestId":id(),"origin":"manual","baseRevisionId":base,
            "changes":[{"operation":"replaceBlock","targetBlockId":block,"requiredChangeIds":[],
                "changeId":"c","reason":"Concretar","newContent":{"type":"heading","level":2,
                "text":"Campos","style":{"size":12}}}]
        }),
    );
    let mut decision = json!({
        "notebookId":n,"proposalId":proposal["proposalId"],"expectedRevisionId":base,
        "decisions":[{"changeId":"c","action":"edit","newContent":{"type":"heading","level":2,"text":"Campo magnético"}}]
    });
    let preview = ok(&lab, "preview_merge", decision.clone());
    assert_eq!(
        preview["snapshot"]["sections"][0]["blocks"][0]["content"]["style"],
        heading["style"]
    );
    let mut next = replace(&n, base, block, "");
    let current = json!({"size":26,"color":"#205DA8","align":"right"});
    next["changes"][0]["newContent"] = heading;
    next["changes"][0]["newContent"]["style"] = current.clone();
    let head = ok(&lab, "commit_revision", next)["revisionId"].take();
    decision["decisions"] = json!([{"changeId":"c","action":"accept"}]);
    decision["expectedRevisionId"] = head;
    decision["requestId"] = json!(id());
    let mut review = decision.clone();
    review["requestId"] = json!(id());
    review["baseRevisionId"] = base.clone();
    let preview = ok(&lab, "reconcile_proposal", review);
    decision["reconciliationId"] = preview["reconciliationId"].clone();
    ok(&lab, "apply_proposal", decision);
    let saved = notebook(&lab, &n)["snapshot"].take();
    assert_eq!(saved, preview["snapshot"]);
    let title = &saved["sections"][0]["blocks"][0]["content"];
    assert_eq!(title["text"], "Campos");
    assert_eq!(title["style"], current);
    assert_eq!(saved["schemaVersion"], 7);
}
