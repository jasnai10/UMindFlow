use super::*;
use umf_domain::learning::{activity, assess, support};

fn incomplete() -> Failure {
    Failure::new("INVALID_INPUT", "attempt")
}
fn check_response(response: &Value) -> Result<()> {
    if field(response, "answer")?.trim().is_empty()
        && field(response, "reasoning")?.trim().is_empty()
    {
        return Err(incomplete());
    }
    Ok(())
}

pub(super) fn dispatch(tx: &Unit<'_>, op: &str, p: &Value) -> Result<Value> {
    let n = field(p, "notebookId")?;
    if op == "get_learning_profile" {
        tx.notebook(n)?;
        return tx.profile(n);
    }
    if op == "start_activity" {
        let book = tx.notebook(n)?;
        if book["headRevisionId"] != p["revisionId"] {
            return Err(Failure::new("REVISION_CONFLICT", "activity"));
        }
        let section = book["snapshot"]["sections"]
            .as_array()
            .and_then(|ss| ss.iter().find(|s| s["sectionId"] == p["sectionId"]))
            .ok_or(Failure::new("ELEMENT_NOT_FOUND", "section"))?;
        let task =
            activity(field(p, "template")?, p["question"].as_str()).ok_or_else(incomplete)?;
        let attempt = id();
        tx.start_attempt(&attempt, p, field(section, "title")?, &task)?;
        return tx.attempt(n, &attempt);
    }
    let key = field(p, "attemptId")?;
    let attempt = tx.attempt(n, key)?;
    if op == "get_attempt" {
        return Ok(attempt);
    }
    let entries = attempt["entries"].as_array().ok_or_else(invalid)?;
    let assessment = || {
        entries
            .iter()
            .filter_map(|e| e.get("assessment"))
            .find(|a| a["assessmentId"] == p["assessmentId"])
            .ok_or(Failure::new("ELEMENT_NOT_FOUND", "assessment"))
    };
    if op == "get_assessment" {
        return assessment().cloned();
    }
    if entries.len() != p["expectedEntries"].as_u64().ok_or_else(invalid)? as usize {
        return Err(Failure::new("REVISION_CONFLICT", "attempt"));
    }
    let mut position = entries.len();
    let mut add = |kind: &str, data: Value| {
        position += 1;
        if position > 256 || (position > 252 && matches!(kind, "response" | "hint" | "solution")) {
            return Err(Failure::new("INVALID_INPUT", "attempt_limit"));
        }
        tx.append_entry(key, position, &id(), kind, &data)
    };
    let open = attempt["status"] == "open";
    let response = p.get("response");
    if let Some(r) = response {
        check_response(r)?
    }
    match op {
        "record_response" if open => add("response", json!({"response":response}))?,
        "request_hint" if open => {
            let kind = field(p, "kind")?;
            let text = support(&attempt, kind).ok_or_else(incomplete)?;
            if entries
                .iter()
                .any(|e| e["kind"] == kind || e["kind"] == "solution")
            {
                return Err(incomplete());
            }
            // Conservar el borrador previo y la ayuda entregada dentro de la misma transacción.
            if let Some(r) = response
                && !entries.last().is_some_and(|e| e["response"] == *r)
            {
                add("response", json!({"response":r}))?;
            }
            add(kind, json!({"text":text}))?
        }
        "submit_attempt" if open => {
            let mut data = json!({"helpUsed":p["helpUsed"],"externalHelp":p["externalHelp"]});
            if let Some(r) = response {
                data["response"] = r.clone();
                add("submitted", data)?
            } else {
                add("ended", data)?
            }
        }
        "assess_attempt" if !open => {
            let a = assess(&attempt, field(p, "criterion")?, p.get("selfReview"))
                .ok_or_else(incomplete)?;
            add("assessment", json!({"assessment":a}))?
        }
        "challenge_assessment" if !open => {
            assessment()?;
            let text = field(p, "text")?.trim();
            if text.is_empty() {
                return Err(incomplete());
            }
            add(
                "challenge",
                json!({"assessmentId":p["assessmentId"],"text":text}),
            )?
        }
        _ => return Err(incomplete()),
    }
    tx.attempt(n, key)
}
