use super::*;

fn start(s: &Seed, l: &Lab, template: &str) -> Value {
    let b = notebook(l, &s.n);
    let section = &b["snapshot"]["sections"][1];
    ok(
        l,
        "start_activity",
        json!({"requestId":id(),"notebookId":s.n,"sectionId":section["sectionId"],"revisionId":b["headRevisionId"],"template":template}),
    )
}
fn action(a: &Value, more: Value) -> Value {
    let mut args = json!({"requestId":id(),"notebookId":a["notebookId"],"attemptId":a["attemptId"],"expectedEntries":a["entries"].as_array().unwrap().len()});
    args.as_object_mut()
        .unwrap()
        .extend(more.as_object().unwrap().clone());
    args
}
fn response(value: &str) -> Value {
    json!({"answer":value,"reasoning":"Justificación del estudiante"})
}
fn submit(a: &Value, result: &str) -> Value {
    action(
        a,
        json!({"response":response(result),"helpUsed":"unknown","externalHelp":"unknown"}),
    )
}
fn last(a: &Value) -> &Value {
    a["entries"].as_array().unwrap().last().unwrap()
}

#[test]
fn lab09_complete_controlled_correction_then_evidence_and_reassessment() {
    let s = Seed::new();
    let l = s.file.open();
    let profile = |lab: &Lab| ok(lab, "get_learning_profile", json!({"notebookId":s.n}));
    let empty = profile(&l);
    assert_eq!(empty, json!({"attempts":[]}));
    // Sustituir solo el transporte de la respuesta. No se consulta la red ni una clave.
    {
        let mut session = l.0.lock().unwrap();
        let tx = session.db.begin(true).unwrap();
        let job=dispatch(&tx,"request_assistance",&json!({"requestId":id(),"notebookId":s.n,"baseRevisionId":s.r3,"targetBlockId":s.b,
            "operation":"proposeRevision","provider":"openai","start":0,"fragment":"Explicación revisada","instruction":"Corrige el signo.","authorized":true})).unwrap();
        tx.commit().unwrap();
        assistance::finish(
            &mut session.db,
            &job,
            Ok(umf_providers::Answer {
                text: "El factor del retardo tiene signo negativo.".into(),
                reason: "Respuesta controlada.".into(),
            }),
        )
        .unwrap();
    }
    let intervention =
        ok(&l, "list_assistance", json!({"notebookId":s.n}))["interventions"][0].take();
    let proposal = ok(
        &l,
        "get_proposal",
        json!({"notebookId":s.n,"proposalId":intervention["proposalId"]}),
    );
    assert_eq!(proposal["origin"], "ai");
    ok(&l, "apply_proposal", approve(&s, &proposal));
    assert_eq!(profile(&l), empty);
    let a = start(&s, &l, "fourier");
    let revision = &a["revisionId"];
    assert_ne!(revision, &s.r3);
    assert!(!a.to_string().contains("s vale"));
    let mut before = response("+1");
    before["performedAt"] = json!("2025-10-12T10:31:00.000Z");
    let a = ok(
        &l,
        "record_response",
        action(&a, json!({"response":before})),
    );
    let hint = action(&a, json!({"kind":"hint","response":before}));
    let b = ok(&l, "request_hint", hint.clone());
    assert_eq!(ok(&l, "request_hint", hint), b);
    assert_eq!(b["entries"].as_array().unwrap().len(), 2);
    assert_eq!(last(&b)["kind"], "hint");
    fails(&l, "submit_attempt", submit(&a, "-1"), "REVISION_CONFLICT");
    drop(l);
    let l = s.file.open();
    let get = json!({"notebookId":s.n,"attemptId":a["attemptId"]});
    assert_eq!(ok(&l, "get_attempt", get.clone()), b);
    let sent = ok(&l, "submit_attempt", submit(&b, "−1"));
    assert_eq!(sent["status"], "submitted");
    assert_eq!(profile(&l)["attempts"][0]["assessments"], 0);
    fails(&l, "submit_attempt", submit(&sent, "+1"), "INVALID_INPUT");
    let assessed = ok(
        &l,
        "assess_attempt",
        action(&sent, json!({"criterion":"final"})),
    );
    let final_eval = &last(&assessed)["assessment"];
    assert_eq!(final_eval["result"], "supported");
    assert_eq!(final_eval["assistance"], "hint");
    let revised = ok(
        &l,
        "assess_attempt",
        action(&assessed, json!({"criterion":"initial"})),
    );
    let original = &last(&revised)["assessment"];
    assert_eq!(original["result"], "discrepancy");
    assert_eq!(original["assistance"], "noneRecorded");
    assert_eq!(original["evidenceId"], a["entries"][0]["entryId"]);
    let objected = ok(
        &l,
        "challenge_assessment",
        action(
            &revised,
            json!({"assessmentId":original["assessmentId"],"text":"Usé otra convención."}),
        ),
    );
    ok(
        &l,
        "restore_revision",
        json!({"notebookId":s.n,"requestId":id(),"expectedRevisionId":revision,"sourceRevisionId":s.r1}),
    );
    drop(l);
    let l = s.file.open();
    assert_eq!(ok(&l, "get_attempt", get), objected);
    assert_eq!(objected["entries"][0]["response"], before);
    assert_eq!(profile(&l)["attempts"][0]["assessments"], 2);
    assert_eq!(
        ok(
            &l,
            "get_assessment",
            json!({"notebookId":s.n,"attemptId":a["attemptId"],"assessmentId":final_eval["assessmentId"]})
        ),
        *final_eval
    );
    assert_eq!(count(&s.file.db(), "attempts"), 1);
    assert!(
        s.file
            .db()
            .execute("DELETE FROM attempt_entries", [])
            .is_err()
    );
    assert!(
        s.file
            .db()
            .execute("UPDATE attempts SET section='other'", [])
            .is_err()
    );
}

#[test]
fn lab09_assistance_failure_rollback_interruption_and_unknown() {
    let s = Seed::new();
    let l = s.file.open();
    let a = start(&s, &l, "potential");
    let hint = action(&a, json!({"kind":"hint","response":response("12")}));
    let db = s.file.db();
    db.execute_batch("CREATE TRIGGER fail_hint BEFORE INSERT ON attempt_entries WHEN NEW.kind='hint' BEGIN SELECT RAISE(ABORT,'test'); END;").unwrap();
    fails(&l, "request_hint", hint.clone(), "STORAGE_FAILURE");
    assert_eq!(count(&db, "attempt_entries"), 0);
    db.execute_batch("DROP TRIGGER fail_hint").unwrap();
    let b = ok(&l, "request_hint", hint);
    assert_eq!(b["entries"][0]["response"]["answer"], "12");
    assert_eq!(b["entries"][1]["kind"], "hint");
    let ended = ok(
        &l,
        "submit_attempt",
        action(&b, json!({"helpUsed":"no","externalHelp":"unknown"})),
    );
    assert_eq!(ended["status"], "ended");
    fails(
        &l,
        "assess_attempt",
        action(&ended, json!({"criterion":"final"})),
        "INVALID_INPUT",
    );
    let c = start(&s, &l, "potential");
    let c = ok(&l, "request_hint", action(&c, json!({"kind":"solution"})));
    let c = ok(&l, "submit_attempt", submit(&c, "-12,0"));
    let c = ok(
        &l,
        "assess_attempt",
        action(&c, json!({"criterion":"initial"})),
    );
    assert_eq!(last(&c)["assessment"]["result"], "insufficientEvidence");
    let c = ok(
        &l,
        "assess_attempt",
        action(&c, json!({"criterion":"final"})),
    );
    assert_eq!(last(&c)["assessment"]["assistance"], "solution");
    assert_eq!(last(&c)["assessment"]["result"], "supported");
    for (case, result, expected) in [
        ("units", "235", "supported"),
        ("angular", "-2", "supported"),
        ("potential", "-12 V o 12", "insufficientEvidence"),
        ("potential", "NaN", "insufficientEvidence"),
    ] {
        let a = start(&s, &l, case);
        let a = ok(&l, "submit_attempt", submit(&a, result));
        let a = ok(
            &l,
            "assess_attempt",
            action(&a, json!({"criterion":"final"})),
        );
        assert_eq!(last(&a)["assessment"]["result"], expected);
        assert_eq!(last(&a)["assessment"]["assistance"], "noneRecorded");
    }
    s.intact(&l);
}
#[test]
fn lab09_open_question_ownership_and_explicit_self_assessment() {
    let s = Seed::new();
    let l = s.file.open();
    let n = create(&l);
    let a = start(&s, &l, "explain");
    fails(
        &l,
        "get_attempt",
        json!({"notebookId":n,"attemptId":a["attemptId"]}),
        "ELEMENT_NOT_FOUND",
    );
    fails(
        &l,
        "request_hint",
        action(&a, json!({"kind":"solution"})),
        "INVALID_INPUT",
    );
    let mut bad = submit(&a, "explicación");
    bad["response"]["performedAt"] = json!("2099-05-05T00:00:00.000Z");
    fails(&l, "submit_attempt", bad, "INVALID_INPUT");
    let a = ok(
        &l,
        "submit_attempt",
        submit(&a, "Mi hipótesis requiere un sistema aislado."),
    );
    let a = ok(
        &l,
        "assess_attempt",
        action(&a, json!({"criterion":"final"})),
    );
    assert_eq!(last(&a)["assessment"]["result"], "insufficientEvidence");
    let a = ok(
        &l,
        "assess_attempt",
        action(
            &a,
            json!({"criterion":"final","selfReview":{"result":"supported","rationale":"Expliqué el límite."}}),
        ),
    );
    assert_eq!(last(&a)["assessment"]["evaluatorType"], "self");
    assert_eq!(last(&a)["assessment"]["rationale"], "Expliqué el límite.");
}

#[test]
fn lab09_two_criteria_same_observation_and_no_answer() {
    let s = Seed::new();
    let l = s.file.open();
    let a = start(&s, &l, "potential");
    let none = ok(
        &l,
        "submit_attempt",
        action(&a, json!({"helpUsed":"unknown","externalHelp":"unknown"})),
    );
    assert_eq!(none["status"], "ended");
    assert!(last(&none).get("response").is_none());
    let a = start(&s, &l, "potential");
    let final_answer = ok(&l, "submit_attempt", submit(&a, "-8"));
    let exact = ok(
        &l,
        "assess_attempt",
        action(&final_answer, json!({"criterion":"final"})),
    );
    let sign = ok(
        &l,
        "assess_attempt",
        action(&exact, json!({"criterion":"sign"})),
    );
    assert_eq!(last(&exact)["assessment"]["result"], "discrepancy");
    assert_eq!(last(&sign)["assessment"]["result"], "supported");
    assert_eq!(
        last(&exact)["assessment"]["evidenceId"],
        last(&sign)["assessment"]["evidenceId"]
    );
    assert_eq!(&sign["entries"][0], last(&final_answer));
    assert_eq!(&sign["entries"][1], last(&exact));
}

fn discrepancy(s: &Seed, l: &Lab, template: &str, value: &str) -> (Value, Value) {
    let a = start(s, l, template);
    let submitted = ok(l, "submit_attempt", submit(&a, value));
    let rated = ok(
        l,
        "assess_attempt",
        action(&submitted, json!({"criterion":"final"})),
    );
    let ctx =
        json!({"attemptId":a["attemptId"],"notebookId":s.n,"assessmentId":last(&rated)["entryId"]});
    (rated, ctx)
}
fn diagnose(l: &Lab, ctx: &Value) -> Value {
    let mut req = ctx.clone();
    req["requestId"] = json!(id());
    ok(l, "diagnose_attempt", req)
}
fn contrast_request(ctx: &Value, report: &Value, first: &str, second: &str) -> Value {
    let mut req = ctx.clone();
    req.as_object_mut().unwrap().extend(json!({"requestId":id(),"diagnosisId":report["diagnosisId"],
     "expectedContrasts":report["contrasts"].as_array().unwrap().len(),"first":first,"second":second,"consulted":true,
     "helpUsed":"unknown","reflection":"Conservar la posibilidad de otra explicación."}).as_object().unwrap().clone());
    req
}
#[test]
fn lab10_fourier_alternative_convention_and_revisions_are_independent() {
    let s = Seed::new();
    let l = s.file.open();
    let (rated, ctx) = discrepancy(&s, &l, "fourier", "+1");
    assert!(ok(&l, "get_diagnosis", ctx.clone())["diagnosis"].is_null());
    let report = diagnose(&l, &ctx);
    assert_eq!(report["hypotheses"].as_array().unwrap().len(), 3);
    assert_eq!(report["evidenceId"], rated["entries"][0]["entryId"]);
    assert_eq!(diagnose(&l, &ctx), report);
    let req = contrast_request(&ctx, &report, "unknown", "a");
    let first = ok(&l, "answer_contrast", req.clone());
    assert_eq!(ok(&l, "answer_contrast", req), first);
    assert_eq!(first["contrasts"][0]["outcome"], "inconclusive");
    fails(
        &l,
        "answer_contrast",
        contrast_request(&ctx, &report, "b", "a"),
        "REVISION_CONFLICT",
    );
    let second = ok(
        &l,
        "answer_contrast",
        contrast_request(&ctx, &first, "a", "b"),
    );
    assert_eq!(second["contrasts"][1]["outcome"], "procedure");
    let revised = ok(
        &l,
        "answer_contrast",
        contrast_request(&ctx, &second, "b", "a"),
    );
    assert_eq!(revised["contrasts"][2]["outcome"], "convention");
    assert_eq!(revised["contrasts"][0], first["contrasts"][0]);
    let (_, other) = discrepancy(&s, &l, "fourier", "2");
    let mut foreign = other.clone();
    foreign["assessmentId"] = ctx["assessmentId"].clone();
    fails(&l, "get_diagnosis", foreign, "ELEMENT_NOT_FOUND");
    let wrong = diagnose(&l, &other);
    assert_eq!(
        ok(
            &l,
            "answer_contrast",
            contrast_request(&other, &wrong, "b", "a")
        )["contrasts"][0]["outcome"],
        "inconclusive"
    );
    assert!(s.file.db().execute("DELETE FROM contrasts", []).is_err());
    ok(&l, "commit_revision", s.update());
    drop(l);
    let l = s.file.open();
    assert_eq!(ok(&l, "get_diagnosis", ctx.clone())["diagnosis"], revised);
    assert_eq!(
        ok(
            &l,
            "get_attempt",
            json!({"notebookId":s.n,"attemptId":ctx["attemptId"]})
        ),
        rated
    );
    assert_eq!(revised["revisionId"], s.r3);
}
#[test]
fn lab10_transfer_units_potential_and_inconclusive() {
    let s = Seed::new();
    let l = s.file.open();
    for (template, value, q1, q2, outcome) in [
        ("units", "0,0235", "b", "b", "procedure"),
        ("units", "23,5", "a", "a", "slip"),
        ("units", "23,5", "a", "b", "inconclusive"),
        ("angular", "2", "b", "a", "convention"),
        ("potential", "12", "a", "b", "procedure"),
        ("potential", "12", "b", "a", "convention"),
    ] {
        let (_, ctx) = discrepancy(&s, &l, template, value);
        let report = diagnose(&l, &ctx);
        assert!(!report["foundation"].as_str().unwrap().is_empty());
        let result = ok(
            &l,
            "answer_contrast",
            contrast_request(&ctx, &report, q1, q2),
        );
        assert_eq!(result["contrasts"][0]["outcome"], outcome)
    }
    let (_, ctx) = discrepancy(&s, &l, "potential", "sin datos");
    let report = diagnose(&l, &ctx);
    assert_eq!(report["hypotheses"], json!([]));
    fails(
        &l,
        "answer_contrast",
        contrast_request(&ctx, &report, "a", "a"),
        "INVALID_INPUT",
    );
    s.intact(&l);
}

// Dos recorridos completos con transporte de asistencia controlado y selección explícita.
#[test]
fn lab10_11_journey_fourier_and_units() {
    for (template, wrong, correct, example, answer, solution, choices, outcome) in [
        (
            "fourier",
            r"Retardo con núcleo negativo. \(e^{+j2\pi ft_0}\)",
            r"Retardo con núcleo negativo. \(e^{-j2\pi ft_0}\)",
            "Para un retardo de 2 s el módulo se conserva.",
            "+1",
            "-1",
            ("b", "a"),
            "convention",
        ),
        (
            "units",
            "Para convertir m a cm divido entre 100.",
            "Para convertir m a cm multiplico por 100.",
            "Un metro equivale a cien centímetros.",
            "0,0235",
            "235",
            ("b", "b"),
            "procedure",
        ),
    ] {
        let f = Temp::new();
        let l = f.open();
        let n = create(&l);
        let mut initial = root(&n);
        let entries = initial["changes"].as_array_mut().unwrap();
        for (i, title) in [
            "Informe A",
            "Informe B",
            "Proyecto C",
            "Cita histórica",
            "Analogía",
            "Privado",
        ]
        .iter()
        .enumerate()
        {
            entries.push(json!({"operation":"createSection","sectionId":format!("local-s{i}"),"parentSectionId":null,"title":title,"index":i+2}));
        }
        entries.push(json!({"operation":"insertBlock","sectionId":"local-b","blockId":"local-e","index":0,"newContent":{"type":"paragraph","text":example}}));
        entries.push(json!({"operation":"insertBlock","sectionId":"local-b","blockId":"local-q","index":1,"newContent":{"type":"paragraph","text":"¿Cuándo deja de ser válido el procedimiento?"}}));
        let first = ok(&l, "commit_revision", initial);
        let ids = &first["assignedIds"];
        let mut r = first["revisionId"].clone();
        for i in 2..=12 {
            let text = format!("Desarrollo {i}");
            r = ok(
                &l,
                "commit_revision",
                replace(&n, &r, &ids["local-p"], if i == 12 { wrong } else { &text }),
            )["revisionId"]
                .take();
        }
        let r12 = read(&l, &n, &r);
        let collection = |kind: &str, title: &str| {
            ok(
                &l,
                "create_collection",
                json!({"requestId":id(),"title":title,"kind":kind,"description":""}),
            )["collectionId"]
                .take()
        };
        let course = collection(
            "course",
            if template == "units" {
                "Mediciones"
            } else {
                "Señales y Sistemas"
            },
        );
        let second = collection(
            "course",
            if template == "units" {
                "Física"
            } else {
                "Comunicaciones Digitales"
            },
        );
        let project = collection("project", "Experimento");
        let _isolated = collection("course", "Sin relaciones");
        let nodes=[0,2,3,4,5,6,7].map(|i:usize|{
        let section=&r12["snapshot"]["sections"][i];
        ok(&l,"create_element",json!({"requestId":id(),"name":section["title"],"collectionId":course,"notebookId":n,"revisionId":r,"sectionId":section["sectionId"]}))["elementId"].take()
    });
        for col in [&second, &project] {
            ok(
                &l,
                "link_element",
                json!({"requestId":id(),"collectionId":col,"elementId":nodes[0]}),
            );
        }
        for (a, b, kind) in [
            (1, 0, "dependsOn"),
            (2, 0, "derivedFrom"),
            (3, 1, "dependsOn"),
            (3, 2, "dependsOn"),
            (0, 3, "dependsOn"),
            (4, 0, "references"),
            (5, 0, "analogousTo"),
            (6, 0, "dependsOn"),
        ] {
            let mut link = json!({"requestId":id(),"sourceElementId":nodes[a],"targetElementId":nodes[b],"relationType":kind,"justification":"Usa el resultado"});
            if a == 4 {
                link["pinnedRevisionId"] = r.clone()
            }
            ok(&l, "create_relation", link);
        }
        ok(
            &l,
            "set_impact_visibility",
            json!({"requestId":id(),"elementId":nodes[6],"excludedFromImpact":true}),
        );
        {
            let mut session = l.0.lock().unwrap();
            let tx = session.db.begin(true).unwrap();
            let job=dispatch(&tx,"request_assistance",&json!({"requestId":id(),"notebookId":n,"baseRevisionId":r,"provider":"fixture","targetBlockId":ids["local-p"],"start":0,"operation":"explainContent","fragment":wrong,"instruction":"Contrasta el paso.","authorized":true})).unwrap();
            tx.commit().unwrap();
            assistance::finish(
                &mut session.db,
                &job,
                Ok(umf_providers::Answer {
                    text: correct.into(),
                    reason: "Contraste preparado.".into(),
                }),
            )
            .unwrap();
        }
        let proposal = ok(
            &l,
            "request_proposal",
            json!({"requestId":id(),"notebookId":n,"origin":"manual","baseRevisionId":r,"changes":[
        {"changeId":"fix","operation":"replaceBlock","targetBlockId":ids["local-p"],"newContent":{"type":"paragraph","text":correct},"reason":"Corregir el paso","requiredChangeIds":[]},
        {"changeId":"omit","operation":"removeBlock","targetBlockId":ids["local-e"],"reason":"Abreviar","requiredChangeIds":[]}]}),
        );
        let accepted = ok(
            &l,
            "apply_proposal",
            json!({"requestId":id(),"notebookId":n,"proposalId":proposal["proposalId"],"expectedRevisionId":r,
      "decisions":[{"changeId":"fix","action":"accept"},{"changeId":"omit","action":"reject"}]}),
        );
        let head = &accepted["revisionId"];
        let r13 = read(&l, &n, head);
        assert_eq!(
            r13["snapshot"]["sections"][0]["blocks"][0]["content"]["text"],
            correct
        );
        assert_eq!(
            r13["snapshot"]["sections"][1],
            r12["snapshot"]["sections"][1]
        );
        assert_eq!(
            ok(&l, "get_learning_profile", json!({"notebookId":n}))["attempts"],
            json!([])
        );
        let see = |depth: usize, limit: usize| {
            ok(
                &l,
                "find_impacts",
                json!({"rootElementId":nodes[0],"previousRevisionId":r,"sourceRevisionId":head,"maxDepth":depth,"maxResults":limit}),
            )
        };
        let view = see(2, 3);
        assert_eq!(view, see(2, 3));
        assert_eq!(view["candidates"].as_array().unwrap().len(), 3);
        assert_eq!(view["truncated"], false);
        assert_eq!(see(1, 20)["truncated"], true);
        assert_eq!(see(2, 2)["truncated"], true);
        let c = &view["candidates"][2];
        assert_eq!(c["affectedElementId"], nodes[3]);
        let path = c["path"]
            .as_array()
            .unwrap()
            .iter()
            .map(|step| &step["relationId"])
            .collect::<Vec<_>>();
        let decision = ok(
            &l,
            "record_impact_review",
            json!({"requestId":id(),"rootElementId":nodes[0],"previousRevisionId":r,"sourceRevisionId":head,
      "expectedRevisionId":head,"expectedReviewId":null,"affectedElementId":nodes[3],"relationIds":path,"decision":"reviewRequired"}),
        );
        let attempt = ok(
            &l,
            "start_activity",
            json!({"requestId":id(),"notebookId":n,"revisionId":head,"sectionId":ids["local-a"],"template":template}),
        );
        let hinted = ok(
            &l,
            "request_hint",
            action(&attempt, json!({"kind":"hint","response":response(answer)})),
        );
        let sent = ok(&l, "submit_attempt", submit(&hinted, solution));
        let evaluated = ok(
            &l,
            "assess_attempt",
            action(&sent, json!({"criterion":"final"})),
        );
        assert_eq!(last(&evaluated)["assessment"]["assistance"], "hint");
        let rated = ok(
            &l,
            "assess_attempt",
            action(&evaluated, json!({"criterion":"initial"})),
        );
        let ctx = json!({"attemptId":attempt["attemptId"],"notebookId":n,"assessmentId":last(&rated)["entryId"]});
        let report = diagnose(&l, &ctx);
        let result = ok(
            &l,
            "answer_contrast",
            contrast_request(&ctx, &report, choices.0, choices.1),
        );
        assert_eq!(result["contrasts"][0]["outcome"], outcome);
        let disk = Temp::new();
        let archive = disk.0.join("test.umf");
        l.backup(&archive).unwrap();
        drop(l);
        let copy = Temp::new();
        Lab::restore_backup(&archive, &copy.0).unwrap();
        for other in [f.open(), copy.open()] {
            assert_eq!(history(&other, &n).as_array().unwrap().len(), 13);
            assert_eq!(read(&other, &n, &r), r12);
            assert_eq!(read(&other, &n, head), r13);
            assert_eq!(
                ok(
                    &other,
                    "get_proposal",
                    json!({"notebookId":n,"proposalId":proposal["proposalId"]})
                ),
                accepted
            );
            assert_eq!(
                ok(&other, "list_assistance", json!({"notebookId":n}))["interventions"][0]["text"],
                correct
            );
            assert_eq!(
                ok(&other, "list_impact_reviews", json!({"notebookId":n}))["reviews"][0],
                decision
            );
            assert_eq!(
                ok(
                    &other,
                    "get_attempt",
                    json!({"notebookId":n,"attemptId":attempt["attemptId"]})
                ),
                rated
            );
            assert_eq!(
                ok(&other, "get_diagnosis", ctx.clone())["diagnosis"],
                result
            );
        }
    }
}
