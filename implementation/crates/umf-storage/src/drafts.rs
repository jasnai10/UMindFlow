use super::*;

impl Unit<'_> {
    pub fn draft(&self, n: &str) -> Result<Value> {
        let found: Option<(Option<String>, String, String, String)> = self
            .0
            .query_row(
                "SELECT base,data,updated,generation FROM drafts WHERE notebook=?",
                [n],
                |r| Ok((r.get(0)?, r.get(1)?, r.get(2)?, r.get(3)?)),
            )
            .optional()
            .at("draft")?;
        match found {
            Some((base, data, time, generation)) => Ok(
                json!({"draft":decode(&data)?,"baseRevisionId":base,"updatedAt":time,"generation":generation}),
            ),
            None => Ok(json!({"draft":null,"generation":null})),
        }
    }
    pub fn check_generation(&self, n: &str, expected: Option<&str>) -> Result<()> {
        let current: Option<String> = self
            .0
            .query_row("SELECT generation FROM drafts WHERE notebook=?", [n], |r| {
                r.get(0)
            })
            .optional()
            .at("draft")?;
        if current.as_deref() != expected {
            return Err(Failure::new("REVISION_CONFLICT", "draft"));
        }
        Ok(())
    }
    pub(super) fn clear_draft(&self, n: &str) -> Result<()> {
        self.0
            .execute("DELETE FROM drafts WHERE notebook=?", [n])
            .at("clear_draft")?;
        Ok(())
    }
    pub fn save_draft(&self, n: &str, base: Option<&str>, draft: &Value) -> Result<Value> {
        let generation = uuid::Uuid::new_v4().to_string();
        if draft.is_null() {
            self.clear_draft(n)?
        } else {
            self.check_figures(n, draft)?;
            self.0.execute("INSERT INTO drafts(notebook,base,data,generation) VALUES(?,?,?,?)
              ON CONFLICT(notebook) DO UPDATE SET base=excluded.base,data=excluded.data,updated=excluded.updated,generation=excluded.generation",
              params![n,base,draft.to_string(),generation]).at("draft")?;
        }
        Ok(json!({"saved":!draft.is_null(),"generation":(!draft.is_null()).then_some(generation)}))
    }
}
