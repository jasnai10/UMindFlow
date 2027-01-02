use super::*;
pub(super) fn locate(tx: &Unit<'_>, n: &str, location: &Value) -> Result<String> {
    let collection = if let Some(existing) = location["collectionId"].as_str() {
        existing.to_owned()
    } else {
        let key = id();
        tx.create_collection(
            &key,
            field(location, "kind")?,
            field(location, "title")?.trim(),
            "",
        )?;
        key
    };
    tx.link_notebook(n, &collection)?;
    Ok(collection)
}
pub(super) fn dispatch(tx: &Unit<'_>, op: &str, p: &Value) -> Result<Value> {
    let get = |name| field(p, name);
    let key = id();
    match op {
        "get_graph" => tx.graph(p["overview"] == true),
        "locate_notebook" | "unlink_notebook" => {
            let n = get("notebookId")?;
            let c = if op == "locate_notebook" {
                locate(tx, n, &p["location"])?
            } else {
                let c = get("collectionId")?;
                tx.unlink_notebook(n, c)?;
                c.to_owned()
            };
            Ok(json!({"collectionId":c,"notebookId":n}))
        }
        "create_collection" => {
            tx.create_collection(
                &key,
                get("kind")?,
                get("title")?.trim(),
                get("description")?,
            )?;
            Ok(json!({"collectionId":key}))
        }
        "update_collection" | "set_collection_retired" => {
            let c = get("collectionId")?;
            if op == "update_collection" {
                tx.update_collection(c, get("title")?.trim(), get("description")?)?
            } else {
                tx.retire_collection(c, p["retired"].as_bool().ok_or_else(invalid)?)?
            }
            Ok(json!({"collectionId":c}))
        }
        "create_element" | "link_element" => {
            let element = if op == "create_element" {
                let n = get("notebookId")?;
                let current = tx.notebook(n)?;
                if current["headRevisionId"] != p["revisionId"] {
                    return Err(Failure::new("REVISION_CONFLICT", "anchor"));
                }
                if !current["snapshot"]["sections"]
                    .as_array()
                    .is_some_and(|ss| ss.iter().any(|s| s["sectionId"] == p["sectionId"]))
                {
                    return Err(Failure::new("ELEMENT_NOT_FOUND", "section"));
                }
                tx.add_element(
                    &key,
                    get("name")?.trim(),
                    n,
                    get("sectionId")?,
                    get("revisionId")?,
                )?;
                &key
            } else {
                get("elementId")?
            };
            tx.link_element(get("collectionId")?, element)?;
            Ok(json!({"elementId":element}))
        }
        "create_relation" => {
            tx.add_relation(
                &key,
                get("sourceElementId")?,
                get("targetElementId")?,
                get("relationType")?,
                get("justification")?,
            )?;
            if let Some(revision) = p["pinnedRevisionId"].as_str() {
                tx.pin_reference(&key, revision)?;
            }
            Ok(json!({"relationId":key}))
        }
        "set_impact_visibility" => {
            let element = get("elementId")?;
            tx.set_impact_visibility(element, p["excludedFromImpact"] == true)?;
            Ok(json!({"elementId":element}))
        }
        "remove_relation" => {
            let r = get("relationId")?;
            tx.remove_relation(r)?;
            Ok(json!({"relationId":r}))
        }
        _ => Err(invalid()),
    }
}
