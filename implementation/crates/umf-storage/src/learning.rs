use super::*;

impl Unit<'_> {
    pub fn start_attempt(&self, id: &str, p: &Value, title: &str, activity: &Value) -> Result<()> {
        self.0.execute("INSERT INTO attempts(id,notebook,revision,section,section_title,activity) VALUES(?,?,?,?,?,?)",
            params![id,p["notebookId"].as_str(),p["revisionId"].as_str(),p["sectionId"].as_str(),title,activity.to_string()]).at("activity")?;
        Ok(())
    }
    pub fn append_entry(
        &self,
        attempt: &str,
        position: usize,
        id: &str,
        kind: &str,
        data: &Value,
    ) -> Result<()> {
        if let Some(date) = data.get("response").and_then(|r| r["performedAt"].as_str()) {
            // La fecha declarada se conserva aparte del momento de registro de SQLite.
            let valid:bool=self.0.query_row("SELECT strftime('%Y-%m-%dT%H:%M:%fZ',?1) IS ?1 AND ?1<=strftime('%Y-%m-%dT%H:%M:%fZ','now')",
                [date],|r|r.get(0)).at("performed")?;
            if !valid {
                return Err(Failure::new("INVALID_INPUT", "performed"));
            }
        }
        self.0
            .execute(
                "INSERT INTO attempt_entries(id,attempt,position,kind,data) VALUES(?,?,?,?,?)",
                params![id, attempt, position as i64, kind, data.to_string()],
            )
            .at("entry")?;
        Ok(())
    }

    fn attempts(&self, n: &str, id: Option<&str>) -> Result<Vec<Value>> {
        let mut stmt=self.0.prepare("SELECT a.id,a.revision,a.section,a.section_title,a.activity,a.created,
            coalesce((SELECT kind FROM attempt_entries WHERE attempt=a.id AND kind IN ('submitted','ended')),'open'),
            (SELECT count(*) FROM attempt_entries WHERE attempt=a.id AND kind='assessment'),
            (SELECT json_extract(data,'$.assessment.result') FROM attempt_entries
                WHERE attempt=a.id AND kind='assessment' ORDER BY position DESC LIMIT 1)
            FROM attempts a JOIN notebooks n ON n.id=a.notebook WHERE n.workspace='b00' AND a.notebook=?1 AND (?2 IS NULL OR a.id=?2)
            ORDER BY a.rowid DESC").at("profile")?;
        let mut rows = stmt.query(params![n, id]).at("profile")?;
        let mut items = Vec::new();
        while let Some(r) = rows.next().at("profile")? {
            let get = |i: usize| r.get::<_, String>(i).at("profile");
            let mut v = json!({"attemptId":get(0)?,"notebookId":n,"revisionId":get(1)?,"sectionId":get(2)?,"sectionTitle":get(3)?,
                "activity":decode(&get(4)?)?,"createdAt":get(5)?,"status":get(6)?});
            if id.is_none() {
                v["assessments"] = json!(r.get::<_, u32>(7).at("profile")?);
                if let Some(result) = r.get::<_, Option<String>>(8).at("profile")? {
                    v["lastResult"] = json!(result)
                }
            }
            items.push(v);
        }
        Ok(items)
    }
    pub fn profile(&self, n: &str) -> Result<Value> {
        Ok(json!({"attempts":self.attempts(n,None)?}))
    }
    pub fn attempt(&self, n: &str, id: &str) -> Result<Value> {
        let mut attempt = self
            .attempts(n, Some(id))?
            .pop()
            .ok_or(Failure::new("ELEMENT_NOT_FOUND", "attempt"))?;
        let mut stmt=self.0.prepare("SELECT id,kind,data,created FROM attempt_entries WHERE attempt=? ORDER BY position").at("entries")?;
        let mut rows = stmt.query([id]).at("entries")?;
        let mut entries = Vec::new();
        while let Some(r) = rows.next().at("entries")? {
            let get = |i: usize| r.get::<_, String>(i).at("entries");
            let mut v = decode(&get(2)?)?;
            v["entryId"] = json!(get(0)?);
            v["kind"] = json!(get(1)?);
            v["createdAt"] = json!(get(3)?);
            if v["kind"] == "assessment" {
                v["assessment"]["assessmentId"] = v["entryId"].clone();
                v["assessment"]["createdAt"] = v["createdAt"].clone()
            }
            entries.push(v)
        }
        attempt["entries"] = Value::Array(entries);
        Ok(attempt)
    }
}
