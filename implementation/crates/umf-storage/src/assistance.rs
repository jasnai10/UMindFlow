use super::*;

impl Unit<'_> {
    pub fn start_intervention(&self, data: &Value) -> Result<Value> {
        let n = data["notebookId"].as_str();
        let id = data["interventionId"].as_str();
        let changed = self
            .0
            .execute(
                "INSERT INTO interventions(id,notebook,base,data)
            VALUES(?,?,?,json_set(?,'$.createdAt',strftime('%Y-%m-%dT%H:%M:%fZ','now')))
            ON CONFLICT DO NOTHING",
                params![id, n, data["baseRevisionId"].as_str(), data.to_string()],
            )
            .at("start_intervention")?;
        if changed == 0 {
            return Err(Failure::new("INVALID_INPUT", "job_active"));
        }
        self.intervention(n.unwrap_or_default(), id.unwrap_or_default())
    }
    pub fn intervention(&self, n: &str, id: &str) -> Result<Value> {
        let raw: String = self
            .0
            .query_row(
                "SELECT data FROM interventions WHERE notebook=? AND id=?",
                params![n, id],
                |row| row.get(0),
            )
            .optional()
            .at("intervention")?
            .ok_or(Failure::new("ELEMENT_NOT_FOUND", "intervention"))?;
        decode(&raw)
    }
    pub fn interventions(&self, n: &str) -> Result<Value> {
        let mut stmt = self
            .0
            .prepare("SELECT data FROM interventions WHERE notebook=? ORDER BY rowid DESC")
            .at("interventions")?;
        let mut rows = stmt.query([n]).at("interventions")?;
        let mut items = Vec::new();
        while let Some(row) = rows.next().at("interventions")? {
            items.push(decode(&row.get::<_, String>(0).at("interventions")?)?);
        }
        Ok(json!({"interventions":items}))
    }
    pub fn finish_intervention(&self, data: &Value) -> Result<()> {
        if self.0.execute("UPDATE interventions SET data=? WHERE id=? AND json_extract(data,'$.status')='running'",
            params![data.to_string(),data["interventionId"].as_str()]).at("finish_intervention")? !=1 {
            return Err(Failure::new("INVALID_INPUT","intervention_status"))
        }
        Ok(())
    }
}
