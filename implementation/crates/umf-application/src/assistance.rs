use super::*;
use umf_providers::{Answer, INSTRUCTION_VERSION, Input, Issue, provider};

// El índice cuenta valores escalares Unicode. Comprobar la selección antes de cualquier envío.
fn selection<'a>(snapshot: &'a Value, p: &Value) -> Result<(&'a str, &'a str)> {
    let source = snapshot["sections"]
        .as_array()
        .ok_or_else(invalid)?
        .iter()
        .filter_map(|s| s["blocks"].as_array())
        .flatten()
        .find(|b| b["blockId"] == p["targetBlockId"] && b["type"] == "paragraph")
        .and_then(|b| b["content"]["text"].as_str())
        .ok_or_else(invalid)?;
    let start = p["start"].as_u64().ok_or_else(invalid)? as usize;
    let (left, rest) = source.split_at(source.char_indices().nth(start).ok_or_else(invalid)?.0);
    let right = rest
        .strip_prefix(field(p, "fragment")?)
        .ok_or_else(invalid)?;
    Ok((left, right))
}

pub(super) fn request(tx: &Unit<'_>, current: Value, p: &Value) -> Result<Value> {
    if current["headRevisionId"] != p["baseRevisionId"] {
        return Err(Failure::new("REVISION_CONFLICT", "selection"));
    }
    selection(&current["snapshot"], p)?;
    let adapter = provider(field(p, "provider")?).ok_or_else(invalid)?;
    let mut data = p.clone();
    let object = data.as_object_mut().ok_or_else(invalid)?;
    object.remove("requestId");
    object.remove("authorized");
    data["interventionId"] = json!(id());
    data["model"] = json!(adapter.model());
    data["instructionVersion"] = json!(INSTRUCTION_VERSION);
    data["status"] = json!("running");
    tx.start_intervention(&data)
}

pub(super) fn cancel(tx: &Unit<'_>, n: &str, p: &Value) -> Result<Value> {
    let mut data = tx.intervention(n, field(p, "interventionId")?)?;
    if data["status"] == "running" {
        data["status"] = json!("cancelled");
        tx.finish_intervention(&data)?;
    }
    Ok(data)
}

pub(super) fn launch(lab: &Lab, session: &mut Session, data: &Value) -> Result<()> {
    let weak = Arc::downgrade(&lab.0);
    let adapter = provider(field(data, "provider")?).ok_or_else(invalid)?;
    let job = data.clone();
    let input = Input {
        fragment: field(data, "fragment")?.to_owned(),
        instruction: field(data, "instruction")?.to_owned(),
        operation: field(data, "operation")?.to_owned(),
    };
    // Sin bloqueo de la sesión ni transacción mientras el proveedor responde.
    if thread::Builder::new()
        .name("assistance".into())
        .spawn(move || {
            let answer = adapter.generate(&input);
            let Some(lab) = weak.upgrade() else { return };
            let Ok(mut session) = lab.lock() else { return };
            if finish(&mut session.db, &job, answer).is_err() {
                let _ = finish(&mut session.db, &job, Err(Issue::Interrupted));
            }
        })
        .is_err()
    {
        finish(&mut session.db, data, Err(Issue::Interrupted))?;
    }
    Ok(())
}
pub(super) fn finish(
    db: &mut Store,
    job: &Value,
    result: std::result::Result<Answer, Issue>,
) -> Result<()> {
    let tx = db.begin(true)?;
    let n = field(job, "notebookId")?;
    let mut data = tx.intervention(n, field(job, "interventionId")?)?;
    if data["status"] != "running" {
        return Ok(());
    }
    match result {
        Err(issue) => {
            data["status"] = json!("failed");
            data["errorCode"] = json!(issue.code());
        }
        Ok(answer) => {
            if data["operation"] == "proposeRevision" {
                let base = tx.revision(n, field(&data, "baseRevisionId")?)?;
                let (before, after) = selection(&base["snapshot"], &data)?;
                let text = format!("{before}{}{after}", answer.text);
                let document: Snapshot =
                    serde_json::from_value(base["snapshot"].clone()).map_err(|_| invalid())?;
                let styles =
                    document.replacement_styles(field(&data, "targetBlockId")?, &text, Some(after));
                let mut content = json!({"type":"paragraph","text":text});
                if !styles.is_empty() {
                    content["styles"] = json!(styles);
                }
                let changes = json!([{"operation":"replaceBlock","targetBlockId":data["targetBlockId"],
                    "changeId":id(),"requiredChangeIds":[],"reason":answer.reason,"newContent":content}]);
                let suggestions: Vec<umf_domain::proposals::Suggestion> =
                    serde_json::from_value(changes.clone()).map_err(|_| invalid())?;
                document
                    .validate_proposal(&suggestions)
                    .map_err(|_| invalid())?;
                let key = id();
                let remote = provider(field(&data, "provider")?)
                    .ok_or_else(invalid)?
                    .remote();
                tx.request_proposal(
                    &json!({"proposalId":key,"notebookId":n,"baseRevisionId":data["baseRevisionId"],
                    "origin":if remote{"ai"}else{"fixture"},"interventionId":data["interventionId"],
                    "targetBlockIds":[data["targetBlockId"]],"changes":changes}),
                )?;
                validate(
                    "get_proposal",
                    "response",
                    &json!({"status":"success","data":tx.proposal(n,&key)?}),
                )
                .map_err(|_| invalid())?;
                data["proposalId"] = json!(key);
            }
            data["status"] = json!("completed");
            data["text"] = json!(answer.text);
            data["reason"] = json!(answer.reason);
        }
    }
    validate(
        "request_assistance",
        "response",
        &json!({"status":"success","data":data}),
    )
    .map_err(|_| invalid())?;
    tx.finish_intervention(&data)?;
    tx.commit()
}
