//! El recorrido usa aristas entrantes ya autorizadas, vigentes y ordenadas por identidad.
use serde_json::{Value, json};
use std::collections::{HashSet, VecDeque};

pub fn change(before: &Value, after: &Value, section: &str) -> Option<&'static str> {
    fn find<'a>(snapshot: &'a Value, id: &str) -> Option<&'a Value> {
        snapshot["sections"]
            .as_array()?
            .iter()
            .find(|s| s["sectionId"] == id)
    }
    fn sibling_position(snapshot: &Value, other: &Value, section: &Value) -> Option<usize> {
        let common: HashSet<_> = other["sections"]
            .as_array()?
            .iter()
            .filter(|s| s["parentSectionId"] == section["parentSectionId"])
            .map(|s| &s["sectionId"])
            .collect();
        snapshot["sections"]
            .as_array()?
            .iter()
            .filter(|s| {
                s["parentSectionId"] == section["parentSectionId"]
                    && common.contains(&s["sectionId"])
            })
            .position(|s| s["sectionId"] == section["sectionId"])
    }
    match (find(before, section), find(after, section)) {
        (Some(a), Some(b)) if a["blocks"] != b["blocks"] => Some("edited"),
        (Some(a), Some(b)) if a["title"] != b["title"] => Some("renamed"),
        (Some(a), Some(b))
            if a["parentSectionId"] != b["parentSectionId"]
                || sibling_position(before, after, a) != sibling_position(after, before, b) =>
        {
            Some("moved")
        }
        (Some(_), None) => Some("removed"),
        (None, Some(_)) => Some("added"),
        _ => None,
    }
}

pub fn walk<E>(
    root: &str,
    depth: usize,
    limit: usize,
    mut incoming: impl FnMut(&str, &str, bool) -> Result<Vec<Value>, E>,
) -> Result<Value, E> {
    let mut seen = HashSet::from([root.to_string()]);
    let mut queue = VecDeque::from([(root.to_string(), Vec::<Value>::new())]);
    let mut candidates = Vec::new();
    let mut truncated = false;
    'traversal: while let Some((node, path)) = queue.pop_front() {
        let mut cursor = String::new();
        loop {
            let batch = incoming(&node, &cursor, false)?;
            if batch.is_empty() {
                break;
            }
            for edge in batch {
                cursor = edge["relationId"].as_str().unwrap().to_owned();
                let source = edge["sourceElementId"].as_str().unwrap().to_owned();
                if !seen.insert(source.clone()) {
                    continue;
                }
                // Solo un vecino nuevo y visible demuestra que el resultado quedó incompleto.
                if path.len() >= depth || candidates.len() >= limit {
                    truncated = true;
                    break 'traversal;
                }
                let mut next = path.clone();
                next.push(edge);
                candidates
                    .push(json!({"affectedElementId":source,"distance":next.len(),"path":next}));
                queue.push_back((source, next));
            }
        }
    }
    let mut references = Vec::new();
    let mut cursor = String::new();
    let mut extra = false;
    'refs: loop {
        let batch = incoming(root, &cursor, true)?;
        if batch.is_empty() {
            break;
        }
        for edge in batch {
            if references.len() == 250 {
                extra = true;
                break 'refs;
            }
            cursor = edge["relationId"].as_str().unwrap().to_owned();
            references.push(edge);
        }
    }
    Ok(
        json!({"candidates":candidates,"truncated":truncated,"references":references,"referencesTruncated":extra}),
    )
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn sibling_addition_does_not_move_existing_content() {
        let a = json!({"sectionId":"a","title":"Campo","blocks":[]});
        let b = json!({"sectionId":"b","title":"Carga","blocks":[]});
        let first = json!({"sections":[a]});
        let inserted = json!({"sections":[b,a]});
        let moved = json!({"sections":[a,b]});
        assert_eq!(change(&first, &inserted, "a"), None);
        assert_eq!(change(&inserted, &moved, "a"), Some("moved"));
    }
}
