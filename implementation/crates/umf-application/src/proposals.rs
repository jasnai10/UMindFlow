use super::{Failure, Result, Snapshot, Unit, Value, field, id, invalid, json};
use umf_domain::proposals::{MergeError, Suggestion};

fn merge_error(error: MergeError) -> Failure {
    match error {
        MergeError::Decisions => Failure::new("INVALID_INPUT", "decisions"),
        MergeError::Dependencies => Failure::new("INVALID_STRUCTURE", "dependencies"),
        MergeError::Missing => Failure::new("INVALID_STRUCTURE", "missing_target"),
        MergeError::Invalid => Failure::new("INVALID_STRUCTURE", "proposal"),
    }
}
fn stale() -> Failure {
    Failure::new("REVISION_CONFLICT", "proposal_base")
}
fn snapshot(value: &Value) -> Result<Snapshot> {
    serde_json::from_value(value.clone()).map_err(|_| Failure::storage("decode"))
}
fn suggestions(value: &Value) -> Result<Vec<Suggestion>> {
    serde_json::from_value(value.clone()).map_err(|_| invalid())
}

fn request(tx: &Unit<'_>, n: &str, current: &Value, p: &Value) -> Result<Value> {
    if p["baseRevisionId"] != current["headRevisionId"] {
        return Err(stale());
    }
    let base = snapshot(&current["snapshot"])?;
    let key = id();
    let mut proposal = p.clone();
    proposal["proposalId"] = json!(key);
    if p["origin"] == "manual" {
        let changes = suggestions(&p["changes"])?;
        base.validate_proposal(&changes).map_err(merge_error)?;
        proposal["targetBlockIds"] = json!(
            changes
                .iter()
                .map(|c| &c.target_block_id)
                .collect::<Vec<_>>()
        );
    } else {
        let targets = p["targetBlockIds"].as_array().ok_or_else(invalid)?;
        if targets.len() > 32
            || targets
                .iter()
                .any(|v| !base.contains_block(v.as_str().unwrap_or("")))
        {
            return Err(invalid());
        }
        proposal["interventionId"] = json!(id());
    }
    tx.request_proposal(&proposal)?;
    tx.proposal(n, &key)
}

// Respuesta reproducible a demanda. Solo lee los bloques solicitados en la revisión inicial.
fn simulated_changes(base: &Value, targets: &Value) -> Result<Value> {
    let targets = targets.as_array().ok_or_else(invalid)?;
    let sections = base["sections"].as_array().ok_or_else(invalid)?;
    let mut changes = Vec::new();
    for (i, target) in targets.iter().enumerate() {
        let block = sections
            .iter()
            .filter_map(|s| s["blocks"].as_array())
            .flatten()
            .find(|b| b["blockId"] == *target)
            .ok_or_else(invalid)?;
        let mut change = json!({"changeId":id(),"targetBlockId":target,"requiredChangeIds":[]});
        if i == 2 {
            change["operation"] = json!("removeBlock");
            change["reason"] =
                json!("Ensayo de síntesis. Puedes conservar este bloque rechazando la retirada.");
        } else {
            let mut next = block["content"].clone();
            next["type"] = block["type"].clone();
            let reason = match field(block, "type")? {
                "paragraph" => {
                    let prompt = if i == 0 {
                        "¿En qué condiciones se cumple?"
                    } else {
                        "¿Qué ejemplo permite comprobarlo?"
                    };
                    next["text"] = json!(format!("{}\n\n{prompt}", field(&next, "text")?));
                    "Añadir una pregunta de revisión al final del párrafo."
                }
                "image" => {
                    next["caption"] = json!(format!(
                        "{} · Esquema de referencia",
                        field(&next, "caption")?
                    ));
                    "Precisar el pie de la figura sin cambiar la imagen."
                }
                "note" => {
                    next["text"] = json!(format!(
                        "{}\n¿Qué observación permitiría comprobarlo?",
                        field(&next, "text")?
                    ));
                    "Proponer una comprobación para la nota."
                }
                "heading" => {
                    next["text"] = json!(format!("{} · Conceptos clave", field(&next, "text")?));
                    "Destacar los conceptos de esta sección."
                }
                "list" => {
                    next["items"]
                        .as_array_mut()
                        .ok_or_else(invalid)?
                        .push(json!("Ejemplo de aplicación"));
                    "Añadir un espacio para un ejemplo."
                }
                "equation" => {
                    let source = field(&next, "source")?;
                    if next["format"] == "typst" {
                        next["source"] = json!(format!("({source})"));
                        "Agrupar la expresión Typst para revisar su alcance."
                    } else if source == r"X(f)e^{+j2\pi ft_0}" {
                        next["source"] = json!(r"X(f)e^{-j2\pi ft_0}");
                        "Caso de prueba de Fourier. Para un retraso con convención directa negativa, el exponente es negativo."
                    } else {
                        next["source"] = json!(format!("\\boxed{{{source}}}"));
                        "Resaltar la expresión sin cambiar su contenido."
                    }
                }
                _ => return Err(invalid()),
            };
            change["operation"] = json!("replaceBlock");
            change["reason"] = json!(reason);
            change["newContent"] = next;
        }
        changes.push(change)
    }
    Ok(json!(changes))
}

pub(super) fn dispatch(
    tx: &Unit<'_>,
    op: &str,
    n: &str,
    current: Value,
    p: &Value,
) -> Result<Value> {
    match op {
        "request_proposal" => return request(tx, n, &current, p),
        "list_proposals" => return Ok(json!({"proposals":tx.proposals(n,None)?})),
        _ => {}
    }
    let key = field(p, "proposalId")?;
    let proposal = tx.proposal(n, key)?;
    if op == "get_proposal" {
        return Ok(proposal);
    }
    let head = field(&current, "headRevisionId")?;
    let base_id = field(&proposal, "baseRevisionId")?;
    let status = field(&proposal, "status")?;
    let wrong_state = || Failure::new("INVALID_INPUT", "proposal_status");
    if status == "requested" && op == "receive_proposal" {
        let base = tx.revision(n, base_id)?;
        let changes = simulated_changes(&base["snapshot"], &proposal["targetBlockIds"])?;
        snapshot(&base["snapshot"])?
            .validate_proposal(&suggestions(&changes)?)
            .map_err(merge_error)?;
        tx.receive(n, key, &changes)?;
        return tx.proposal(n, key);
    }
    if status != "pending" && !(op == "reject_proposal" && status == "requested") {
        return Err(wrong_state());
    }
    let mut changes = suggestions(proposal.get("changes").unwrap_or(&json!([])))?;
    if op == "reject_proposal" {
        let all = changes
            .iter()
            .map(|c| json!({"changeId":c.change_id,"action":"reject"}))
            .collect::<Vec<_>>();
        // Una solicitud cancelada aún carece de cambios que decidir.
        tx.resolve(p, head, None, &json!(all), "rejected")?;
        return tx.proposal(n, key);
    }
    if p["expectedRevisionId"] != head {
        return Err(stale());
    }
    let decisions = &p["decisions"];
    match op {
        "preview_merge" if base_id == head => {}
        "reconcile_proposal" if base_id != head && p["baseRevisionId"] == base_id => {}
        "apply_proposal" if base_id == head && p.get("reconciliationId").is_none() => {}
        "apply_proposal"
            if base_id != head
                && p.get("reconciliationId").is_some()
                && tx.reviewed(field(p, "reconciliationId")?, n, key, head, decisions)? => {}
        "receive_proposal" => return Err(wrong_state()),
        _ => return Err(stale()),
    }
    let choices = serde_json::from_value(decisions.clone()).map_err(|_| invalid())?;
    let document = snapshot(&current["snapshot"])?;
    if proposal["interventionId"].is_string() {
        for change in &mut changes {
            change.preserve_text_styles(&document, base_id != head);
        }
    }
    let next = document
        .merge(changes, choices, base_id != head)
        .map_err(merge_error)?;
    let next = json!(next);
    if next["sections"] == current["snapshot"]["sections"] {
        return Err(Failure::new("INVALID_STRUCTURE", "no_change"));
    }
    if op == "preview_merge" {
        return Ok(json!({"snapshot":next}));
    }
    if op == "reconcile_proposal" {
        let token = id();
        tx.reconcile(&token, n, key, head, decisions)?;
        return Ok(json!({"snapshot":next,"reconciliationId":token}));
    }
    let revision = id();
    let partial = decisions
        .as_array()
        .ok_or_else(invalid)?
        .iter()
        .any(|d| d["action"] == "reject");
    #[cfg(test)]
    super::checkpoint("before_insert", p);
    tx.insert(n, &revision, Some(head), None, &next)?;
    #[cfg(test)]
    super::checkpoint("after_insert", p);
    tx.move_head(n, &revision, Some(head), None)?;
    tx.resolve(
        p,
        head,
        Some(&revision),
        decisions,
        if partial {
            "partiallyApplied"
        } else {
            "applied"
        },
    )?;
    tx.proposal(n, key)
}
