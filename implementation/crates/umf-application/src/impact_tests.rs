use super::*;

#[test]
fn remove_section_preserves_graph_history_and_learning_evidence() {
    let seed = Seed::new();
    let lab = seed.file.open();
    let n = &seed.n;
    let original = notebook(&lab, n)["snapshot"].take();
    let removed = &original["sections"][1]["sectionId"];
    let collection = ok(
        &lab,
        "create_collection",
        json!({
            "requestId":id(),"kind":"course","title":"Señales","description":""
        }),
    );
    let anchor = |index: usize, revision: &Value| {
        let section = &original["sections"][index];
        json!({"requestId":id(),"name":section["title"],"notebookId":n,
            "collectionId":collection["collectionId"],"revisionId":revision,"sectionId":section["sectionId"]})
    };
    let source = ok(&lab, "create_element", anchor(0, &seed.r3))["elementId"].take();
    let target = ok(&lab, "create_element", anchor(1, &seed.r3))["elementId"].take();
    ok(
        &lab,
        "create_relation",
        json!({"requestId":id(),"sourceElementId":source,
        "targetElementId":target,"relationType":"dependsOn","justification":"El ejemplo usa la definición"}),
    );
    let graph = ok(&lab, "get_graph", json!({}));
    let task = |revision: &Value| {
        json!({"requestId":id(),"notebookId":n,"revisionId":revision,
        "sectionId":removed,"template":"fourier"})
    };
    let activity = ok(&lab, "start_activity", task(&seed.r3));
    let proposal = proposal_tests::received(&lab, &seed);
    let mut edit = seed.update();
    edit["changes"] = json!([{"operation":"removeSection","sectionId":removed}]);
    let r4 = ok(&lab, "commit_revision", edit)["revisionId"].take();
    drop(lab);

    let lab = seed.file.open();
    assert_eq!(ok(&lab, "get_graph", json!({})), graph);
    assert_eq!(read(&lab, n, &seed.r3)["snapshot"], original);
    let query = |before: &Value, after: &Value| {
        json!({"rootElementId":target,
        "previousRevisionId":before,"sourceRevisionId":after,"maxDepth":1,"maxResults":5})
    };
    let impact = ok(&lab, "find_impacts", query(&seed.r3, &r4));
    assert_eq!(impact["change"], "removed");
    assert_eq!(impact["candidates"][0]["affectedElementId"], source);
    let get = json!({"notebookId":n,"attemptId":activity["attemptId"]});
    assert_eq!(ok(&lab, "get_attempt", get), activity);
    fails(&lab, "create_element", anchor(1, &r4), "ELEMENT_NOT_FOUND");
    fails(&lab, "start_activity", task(&r4), "ELEMENT_NOT_FOUND");
    let mut decision = proposal_tests::approve(&seed, &proposal);
    decision["expectedRevisionId"] = r4.clone();
    decision["baseRevisionId"] = seed.r3.clone();
    fails(&lab, "reconcile_proposal", decision, "INVALID_STRUCTURE");
    assert_eq!(notebook(&lab, n)["headRevisionId"], r4);
    let restored = ok(&lab, "restore_revision", restore(n, &r4, &seed.r3));
    assert_eq!(restored["snapshot"], original);
    assert_eq!(ok(&lab, "get_graph", json!({})), graph);
    let added = ok(&lab, "find_impacts", query(&r4, &restored["revisionId"]));
    assert_eq!(added["change"], "added");
}

#[test]
fn lab08_diamond_paths_policy_limits_and_review_history() {
    let f = Temp::new();
    let lab = f.open();
    let n = create(&lab);
    let names = [
        "Premisa",
        "A",
        "B",
        "C",
        "Analogía",
        "Histórica",
        "Privada",
        "Cita",
    ];
    let mut req = root(&n);
    for (i, name) in names.iter().enumerate().skip(2) {
        req["changes"].as_array_mut().unwrap().push(json!({"operation":"createSection","sectionId":format!("local-s{i}"),"title":name,"parentSectionId":null,"index":i}));
    }
    let first = ok(&lab, "commit_revision", req);
    let r1 = &first["revisionId"];
    let collection = ok(
        &lab,
        "create_collection",
        json!({"requestId":id(),"title":"Física","kind":"course","description":""}),
    );
    let doc = notebook(&lab, &n);
    let elements=names.iter().enumerate().map(|(i,name)|ok(&lab,"create_element",json!({"requestId":id(),"name":name,"notebookId":n,
        "collectionId":collection["collectionId"],"revisionId":r1,"sectionId":doc["snapshot"]["sections"][i]["sectionId"]}))["elementId"].take()).collect::<Vec<_>>();
    let connect = |a: usize, b: usize, kind: &str| {
        let mut args = json!({"requestId":id(),"sourceElementId":elements[a],"targetElementId":elements[b],"relationType":kind,"justification":"Uso explícito"});
        if a == 5 {
            args["pinnedRevisionId"] = r1.clone()
        }
        ok(&lab, "create_relation", args)
    };
    for (from, to, kind) in [
        (1, 0, "dependsOn"),
        (2, 0, "derivedFrom"),
        (3, 1, "dependsOn"),
        (3, 2, "dependsOn"),
        (0, 3, "dependsOn"),
        (4, 0, "analogousTo"),
        (5, 0, "references"),
        (6, 0, "dependsOn"),
        (7, 0, "references"),
    ] {
        connect(from, to, kind);
    }
    let exclude = |i: usize, hidden: bool| json!({"requestId":id(),"elementId":elements[i],"excludedFromImpact":hidden});
    ok(&lab, "set_impact_visibility", exclude(6, true));
    let next = ok(
        &lab,
        "commit_revision",
        replace(&n, r1, &first["assignedIds"]["local-p"], "Cambio de signo"),
    );
    let r2 = &next["revisionId"];
    let query = |depth: i32, limit: i32| json!({"rootElementId":elements[0],"previousRevisionId":r1,"sourceRevisionId":r2,"maxDepth":depth,"maxResults":limit});
    let receipts = count(&f.db(), "receipts");
    let view = ok(&lab, "find_impacts", query(2, 3));
    assert_eq!(view, ok(&lab, "find_impacts", query(12, 250)));
    assert_eq!(view["truncated"], false);
    assert_eq!(view["references"].as_array().unwrap().len(), 1);
    assert_eq!(view["references"][0]["sourceName"], "Cita");
    let cs = view["candidates"].as_array().unwrap();
    assert_eq!(cs.len(), 3);
    for element in &elements[1..=3] {
        assert_eq!(
            cs.iter()
                .filter(|c| c["affectedElementId"] == *element)
                .count(),
            1
        )
    }
    assert_eq!(cs[2]["distance"], 2);
    assert_eq!(cs[2]["path"][0]["targetName"], "Premisa");
    assert_eq!(cs[2]["path"][1]["sourceName"], "C");
    for (depth, limit, len) in [(1, 20, 2), (2, 2, 2), (0, 4, 0), (4, 0, 0)] {
        let v = ok(&lab, "find_impacts", query(depth, limit));
        assert_eq!(v["truncated"], true);
        assert_eq!(v["candidates"].as_array().unwrap().len(), len);
    }
    let mut wrong = query(2, 3);
    wrong["rootElementId"] = elements[1].clone();
    fails(&lab, "find_impacts", wrong, "INVALID_INPUT");
    fails(&lab, "find_impacts", query(-1, 2), "INVALID_INPUT");
    {
        let mut session = lab.0.lock().unwrap();
        let tx = session.db.begin(false).unwrap();
        assert_eq!(
            impact::analyze(&tx, &query(2, 3), false, || true)
                .unwrap_err()
                .code,
            "OPERATION_CANCELLED"
        );
    }
    assert_eq!(count(&f.db(), "receipts"), receipts);
    assert_eq!(count(&f.db(), "impact_reviews"), 0);
    let mark = |i: usize, action: &str| {
        let ids = cs[i]["path"]
            .as_array()
            .unwrap()
            .iter()
            .map(|s| &s["relationId"])
            .collect::<Vec<_>>();
        json!({"requestId":id(),"rootElementId":elements[0],"previousRevisionId":r1,"sourceRevisionId":r2,
            "expectedRevisionId":r2,"expectedReviewId":null,"affectedElementId":cs[i]["affectedElementId"],"relationIds":ids,"decision":action})
    };
    let req = mark(2, "reviewRequired");
    let c = ok(&lab, "record_impact_review", req.clone());
    assert_eq!(ok(&lab, "record_impact_review", req), c);
    fails(
        &lab,
        "record_impact_review",
        mark(2, "dismissed"),
        "REVISION_CONFLICT",
    );
    ok(&lab, "record_impact_review", mark(0, "dismissed"));
    assert_eq!(count(&f.db(), "impact_reviews"), 2);
    ok(
        &lab,
        "remove_relation",
        json!({"requestId":id(),"relationId":c["path"][1]["relationId"]}),
    );
    let mut old = mark(2, "resolved");
    old["expectedReviewId"] = c["reviewId"].clone();
    fails(&lab, "record_impact_review", old, "REVISION_CONFLICT");
    let updated = ok(&lab, "find_impacts", query(2, 3));
    assert_ne!(updated["candidates"][2]["path"], c["path"]);
    drop(lab);
    let reopened = f.open();
    let past = || ok(&reopened, "list_impact_reviews", json!({"notebookId":n}))["reviews"].take();
    assert_eq!(past()[1], c);
    ok(&reopened, "set_impact_visibility", exclude(3, true));
    assert_eq!(past().as_array().unwrap().len(), 1);
    assert_eq!(
        ok(&reopened, "find_impacts", query(1, 2))["truncated"],
        false
    );
    assert_eq!(notebook(&reopened, &n)["headRevisionId"], *r2);
    assert_eq!(count(&f.db(), "attempts"), 0);
}

#[test]
fn lab08_cross_notebook_review_and_foreign_anchor() {
    let s = Seed::new();
    let lab = s.file.open();
    let other = create(&lab);
    let doc = ok(&lab, "commit_revision", root(&other));
    let collection = ok(
        &lab,
        "create_collection",
        json!({"requestId":id(),"title":"Física","kind":"course","description":""}),
    );
    let anchor = |n: &Value, i: usize| {
        let book = notebook(&lab, n);
        let section = &book["snapshot"]["sections"][i];
        ok(&lab,"create_element",json!({"requestId":id(),"name":section["title"],"notebookId":n,"revisionId":book["headRevisionId"],
            "collectionId":collection["collectionId"],"sectionId":section["sectionId"]}))["elementId"].take()
    };
    let p = anchor(&s.n, 1);
    let a = anchor(&other, 0);
    let mut args = json!({"requestId":id(),"sourceElementId":a,"targetElementId":p,"relationType":"references","justification":"Cita","pinnedRevisionId":doc["revisionId"]});
    fails(&lab, "create_relation", args.clone(), "INVALID_RELATION");
    assert_eq!(count(&s.file.db(), "relations"), 0);
    args.as_object_mut().unwrap().remove("pinnedRevisionId");
    args["relationType"] = json!("dependsOn");
    let relation = ok(&lab, "create_relation", args);
    let next = ok(&lab, "commit_revision", s.update());
    let mut query = json!({"rootElementId":p,"previousRevisionId":doc["revisionId"],"sourceRevisionId":next["revisionId"],"maxDepth":1,"maxResults":1});
    fails(&lab, "find_impacts", query.clone(), "ELEMENT_NOT_FOUND");
    query["previousRevisionId"] = s.r3.clone();
    let view = ok(&lab, "find_impacts", query);
    assert_eq!(view["truncated"], false);
    assert_eq!(view["candidates"][0]["affectedElementId"], a);
    let mut mark = json!({"requestId":id(),"rootElementId":p,"previousRevisionId":s.r3,"sourceRevisionId":next["revisionId"],
        "expectedRevisionId":next["revisionId"],"expectedReviewId":null,"affectedElementId":a,"relationIds":[relation["relationId"]],"decision":"reviewRequired"});
    let review = ok(&lab, "record_impact_review", mark.clone());
    mark["expectedReviewId"] = review["reviewId"].clone();
    mark["decision"] = json!("resolved");
    mark["requestId"] = json!(id());
    assert_eq!(ok(&lab, "record_impact_review", mark)["status"], "resolved");
    assert_eq!(count(&s.file.db(), "impact_reviews"), 2);
    assert_eq!(notebook(&lab, &other)["headRevisionId"], doc["revisionId"]);
}
