use super::{Failure, Result, Sql, Unit, decode};
use rusqlite::{OptionalExtension, params};
use serde_json::{Value, json};

const SELECT: &str =
    "SELECT p.id,p.notebook,p.base,p.origin,p.targets,p.changes,p.intervention,p.created,
    r.status,r.against,r.revision,r.decisions,r.reconciliation
    FROM proposals p LEFT JOIN proposal_resolutions r ON r.proposal=p.id
    WHERE p.notebook=?1 AND (?2 IS NULL OR p.id=?2) ORDER BY p.rowid DESC";

impl Unit<'_> {
    pub fn proposals(&self, n: &str, proposal: Option<&str>) -> Result<Vec<Value>> {
        let mut stmt = self.0.prepare(SELECT).at("proposals")?;
        let mut rows = stmt.query(params![n, proposal]).at("proposals")?;
        let mut items = Vec::new();
        while let Some(row) = rows.next().at("proposals")? {
            let get = |i: usize| row.get::<_, String>(i).at("proposal");
            let optional = |i: usize| row.get::<_, Option<String>>(i).at("proposal");
            let changes = optional(5)?;
            let state = if changes.is_some() {
                "pending"
            } else {
                "requested"
            };
            let mut item = json!({"proposalId":get(0)?,"notebookId":get(1)?,"baseRevisionId":get(2)?,
                "origin":get(3)?,"targetBlockIds":decode(&get(4)?)?,"createdAt":get(7)?,
                "status":optional(8)?.as_deref().unwrap_or(state)});
            for (name, index) in [
                ("interventionId", 6),
                ("againstRevisionId", 9),
                ("revisionId", 10),
                ("reconciliationId", 12),
            ] {
                if let Some(value) = optional(index)? {
                    item[name] = json!(value);
                }
            }
            if let Some(value) = changes {
                item["changes"] = decode(&value)?;
            }
            if let Some(value) = optional(11)?
                && value != "[]"
            {
                item["decisions"] = decode(&value)?;
            }
            items.push(item);
        }
        Ok(items)
    }
    pub fn proposal(&self, n: &str, id: &str) -> Result<Value> {
        self.proposals(n, Some(id))?
            .pop()
            .ok_or(Failure::new("ELEMENT_NOT_FOUND", "proposal"))
    }
    pub fn request_proposal(&self, p: &Value) -> Result<()> {
        self.0.execute("INSERT INTO proposals(id,notebook,base,origin,intervention,targets,changes) VALUES(?,?,?,?,?,?,?)",
            params![p["proposalId"].as_str(),p["notebookId"].as_str(),p["baseRevisionId"].as_str(),p["origin"].as_str(),
                p["interventionId"].as_str(),p["targetBlockIds"].to_string(),p.get("changes").map(Value::to_string)]).at("request_proposal")?;
        Ok(())
    }
    pub fn receive(&self, n: &str, id: &str, changes: &Value) -> Result<()> {
        if self
            .0
            .execute(
                "UPDATE proposals SET changes=? WHERE notebook=? AND id=? AND changes IS NULL",
                params![changes.to_string(), n, id],
            )
            .at("receive")?
            != 1
        {
            return Err(Failure::storage("receive"));
        }
        Ok(())
    }
    pub fn reconcile(
        &self,
        id: &str,
        n: &str,
        proposal: &str,
        against: &str,
        decisions: &Value,
    ) -> Result<()> {
        self.0.execute("INSERT INTO reconciliations(id,notebook,proposal,against,decisions) VALUES(?,?,?,?,?)",
            params![id,n,proposal,against,decisions.to_string()]).at("reconcile")?;
        Ok(())
    }
    pub fn reviewed(
        &self,
        id: &str,
        n: &str,
        proposal: &str,
        against: &str,
        decisions: &Value,
    ) -> Result<bool> {
        let saved:Option<String>=self.0.query_row("SELECT decisions FROM reconciliations WHERE id=? AND notebook=? AND proposal=? AND against=?",
            params![id,n,proposal,against],|r|r.get(0)).optional().at("reconciliation")?;
        Ok(saved.as_deref() == Some(&decisions.to_string()))
    }
    pub fn resolve(
        &self,
        p: &Value,
        against: &str,
        revision: Option<&str>,
        decisions: &Value,
        status: &str,
    ) -> Result<()> {
        self.0.execute("INSERT INTO proposal_resolutions(proposal,notebook,against,revision,reconciliation,status,decisions) VALUES(?,?,?,?,?,?,?)",
            params![p["proposalId"].as_str(),p["notebookId"].as_str(),against,revision,p["reconciliationId"].as_str(),status,decisions.to_string()]).at("resolution")?;
        Ok(())
    }
}
