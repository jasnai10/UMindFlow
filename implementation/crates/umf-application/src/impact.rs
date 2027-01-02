use super::*;
use umf_domain::impact::{change, walk};

fn stale() -> Failure {
    Failure::new("REVISION_CONFLICT", "impact")
}

pub(super) fn analyze(
    tx: &Unit<'_>,
    p: &Value,
    record: bool,
    cancelled: impl Fn() -> bool,
) -> Result<Value> {
    let root = field(p, "rootElementId")?;
    let (n, section, name) = tx.impact_root(root)?;
    let current = tx.notebook(&n)?;
    let before = tx.revision(&n, field(p, "previousRevisionId")?)?;
    let after = tx.revision(&n, field(p, "sourceRevisionId")?)?;
    if after["revision"]["parentRevisionId"] != p["previousRevisionId"]
        || (record && current["headRevisionId"] != p["expectedRevisionId"])
    {
        return Err(stale());
    }
    let kind = change(&before["snapshot"], &after["snapshot"], &section)
        .ok_or(Failure::new("INVALID_INPUT", "unchanged"))?;
    let mut view = walk(
        root,
        p["maxDepth"].as_u64().unwrap_or(12) as usize,
        p["maxResults"].as_u64().unwrap_or(250) as usize,
        |target, after, refs| {
            if cancelled() {
                return Err(Failure::new("OPERATION_CANCELLED", "impact"));
            }
            tx.incoming(target, after, refs)
        },
    )?;
    if !record {
        view["change"] = json!(kind);
        view["rootName"] = json!(name);
        view["headRevisionId"] = current["headRevisionId"].clone();
        return Ok(view);
    }
    let candidate = view["candidates"]
        .as_array()
        .ok_or_else(invalid)?
        .iter()
        .find(|v| v["affectedElementId"] == p["affectedElementId"])
        .ok_or_else(stale)?;
    let path = &candidate["path"];
    let ids: Vec<_> = path
        .as_array()
        .ok_or_else(invalid)?
        .iter()
        .map(|s| &s["relationId"])
        .collect();
    if json!(ids) != p["relationIds"] {
        return Err(stale());
    }
    let reviews = tx.reviews(&n)?;
    let prior = reviews.iter().find(|r| {
        r["rootElementId"] == root
            && r["sourceRevisionId"] == p["sourceRevisionId"]
            && r["affectedElementId"] == p["affectedElementId"]
    });
    if prior.map(|r| &r["reviewId"]).unwrap_or(&Value::Null) != &p["expectedReviewId"] {
        return Err(stale());
    }
    if p["decision"] == "resolved" && !prior.is_some_and(|r| r["status"] == "reviewRequired") {
        return Err(invalid());
    }
    if let Some(r) = prior
        && r["status"] == p["decision"]
        && r["path"] == *path
    {
        return Ok(r.clone());
    }
    tx.append_review(&id(), p, path)?;
    tx.reviews(&n)?.into_iter().next().ok_or_else(invalid)
}
