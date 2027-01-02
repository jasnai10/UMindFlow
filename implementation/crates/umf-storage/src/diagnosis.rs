use super::*;

impl Unit<'_> {
    pub fn insert_diagnosis(
        &self,
        key: &str,
        attempt: &str,
        assessment: &str,
        data: &Value,
    ) -> Result<()> {
        self.0
            .execute(
                "INSERT INTO diagnoses(id,attempt,assessment,evidence,data) VALUES(?,?,?,?,?)",
                params![
                    key,
                    attempt,
                    assessment,
                    data["evidenceId"].as_str(),
                    data.to_string()
                ],
            )
            .at("diagnosis")?;
        Ok(())
    }
    pub fn insert_contrast(
        &self,
        key: &str,
        diagnosis: &str,
        index: usize,
        data: &Value,
    ) -> Result<()> {
        self.0
            .execute(
                "INSERT INTO contrasts(id,diagnosis,position,data) VALUES(?,?,?,?)",
                params![key, diagnosis, index as i64, data.to_string()],
            )
            .at("contrast")?;
        Ok(())
    }
    pub fn diagnosis(&self, n: &str, attempt: &str, assessment: &str) -> Result<Option<Value>> {
        let row: Option<(String, String, String)> = self
            .0
            .query_row(
                "SELECT d.id,d.data,d.created FROM diagnoses d
            JOIN attempts a ON a.id=d.attempt WHERE a.notebook=? AND a.id=? AND d.assessment=?",
                params![n, attempt, assessment],
                |r| Ok((r.get(0)?, r.get(1)?, r.get(2)?)),
            )
            .optional()
            .at("diagnosis")?;
        let Some((id, data, created)) = row else {
            return Ok(None);
        };
        let mut result = decode(&data)?;
        result["diagnosisId"] = json!(id);
        result["notebookId"] = json!(n);
        result["attemptId"] = json!(attempt);
        result["assessmentId"] = json!(assessment);
        result["createdAt"] = json!(created);
        let mut stmt = self
            .0
            .prepare("SELECT id,data,created FROM contrasts WHERE diagnosis=? ORDER BY position")
            .at("contrasts")?;
        let mut rows = stmt.query([id]).at("contrasts")?;
        let mut values = Vec::new();
        while let Some(row) = rows.next().at("contrasts")? {
            let get = |i: usize| row.get::<_, String>(i).at("contrasts");
            let mut entry = decode(&get(1)?)?;
            entry["contrastId"] = json!(get(0)?);
            entry["createdAt"] = json!(get(2)?);
            values.push(entry);
        }
        result["contrasts"] = Value::Array(values);
        Ok(Some(result))
    }
}
