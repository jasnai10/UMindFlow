use super::*;
use umf_domain::diagnosis::{contrast, instrument};

pub(super) fn dispatch(tx: &Unit<'_>, op: &str, p: &Value) -> Result<Value> {
    let n = field(p, "notebookId")?;
    let a = field(p, "attemptId")?;
    let v = field(p, "assessmentId")?;
    let attempt = tx.attempt(n, a)?;
    let entries = attempt["entries"].as_array().ok_or_else(invalid)?;
    let assessment = entries
        .iter()
        .filter_map(|e| e.get("assessment"))
        .find(|e| e["assessmentId"] == v)
        .ok_or(Failure::new("ELEMENT_NOT_FOUND", "assessment"))?;
    let answer = entries
        .iter()
        .find(|e| e["entryId"] == assessment["evidenceId"])
        .and_then(|e| e["response"]["answer"].as_str());
    let read = || tx.diagnosis(n, a, v);
    let existing = read()?;
    match op {
        "get_diagnosis" => return Ok(json!({"diagnosis":existing})),
        "diagnose_attempt" => {
            if let Some(result) = existing {
                return Ok(result);
            }
            let report = instrument(&attempt, assessment, answer).ok_or_else(invalid)?;
            tx.insert_diagnosis(&id(), a, v, &report)?;
        }
        "answer_contrast" => {
            let report = existing.ok_or(Failure::new("ELEMENT_NOT_FOUND", "diagnosis"))?;
            let count = report["contrasts"].as_array().ok_or_else(invalid)?.len();
            if report["diagnosisId"] != p["diagnosisId"] || p["expectedContrasts"] != count {
                return Err(Failure::new("REVISION_CONFLICT", "attempt"));
            }
            if report["questions"][0].is_null() || report["version"] != "contrast-v1" {
                return Err(invalid());
            }
            let data = contrast(
                field(&attempt["activity"], "template")?,
                answer.ok_or_else(invalid)?,
                p,
            );
            tx.insert_contrast(&id(), field(p, "diagnosisId")?, count + 1, &data)?;
        }
        _ => return Err(invalid()),
    }
    read()?.ok_or_else(invalid)
}
