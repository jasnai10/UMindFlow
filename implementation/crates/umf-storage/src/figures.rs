use super::*;

// La validación de propiedad también alcanza las divisiones sin abrir.
pub(super) fn project_entries(doc: &Value) -> impl Iterator<Item = &Value> {
    let layout = &doc["layout"];
    std::iter::once(layout)
        .chain(
            layout["divisions"]
                .as_array()
                .into_iter()
                .flatten()
                .map(|d| &d["layout"]),
        )
        .flat_map(|l| l["entries"].as_array().into_iter().flatten())
}
impl Unit<'_> {
    pub fn insert_media(&self, n: &str, id: &str, mime: &str, bytes: &[u8]) -> Result<()> {
        self.0
            .execute(
                "INSERT INTO media(id,notebook,mime,bytes) VALUES(?,?,?,?)",
                params![id, n, mime, bytes],
            )
            .at("media")?;
        Ok(())
    }
    pub fn media(&self, n: &str, id: &str) -> Result<(String, Vec<u8>)> {
        self.0
            .query_row(
                "SELECT mime,bytes FROM media WHERE notebook=? AND id=?",
                [n, id],
                |r| Ok((r.get(0)?, r.get(1)?)),
            )
            .at("media")
    }
    pub fn insert_figure(&self, n: &str, id: &str, png: &[u8]) -> Result<()> {
        self.0
            .execute(
                "INSERT INTO figures(id,notebook,png) VALUES(?,?,?)",
                params![id, n, png],
            )
            .at("insert_figure")?;
        Ok(())
    }
    pub fn figure(&self, n: &str, id: &str) -> Result<Vec<u8>> {
        self.0
            .query_row(
                "SELECT png FROM figures WHERE notebook=? AND id=?",
                [n, id],
                |r| r.get(0),
            )
            .optional()
            .at("figure")?
            .ok_or_else(|| Failure::new("ELEMENT_NOT_FOUND", "figure"))
    }
    pub(super) fn check_figures(&self, n: &str, snapshot: &Value) -> Result<()> {
        let mut query = self
            .0
            .prepare("SELECT 1 FROM figures WHERE notebook=? AND id=?")
            .at("check_figure")?;
        for entry in project_entries(snapshot) {
            if entry["kind"] == "image"
                && !query
                    .exists([n, entry["assetId"].as_str().unwrap_or_default()])
                    .at("check_figure")?
            {
                return Err(Failure::new("ELEMENT_NOT_FOUND", "figure"));
            }
        }
        for s in snapshot["sections"].as_array().into_iter().flatten() {
            for b in s["blocks"].as_array().into_iter().flatten() {
                if b["type"] == "resource"
                    && matches!(b["content"]["kind"].as_str(), Some("audio" | "video"))
                {
                    let c = &b["content"];
                    if !self
                        .0
                        .prepare(
                            "SELECT 1 FROM media WHERE notebook=? AND id=? AND mime LIKE ? || '/%'",
                        )
                        .at("media")?
                        .exists([
                            n,
                            c["detail"].as_str().unwrap_or_default(),
                            c["kind"].as_str().unwrap_or_default(),
                        ])
                        .at("media")?
                    {
                        return Err(Failure::new("ELEMENT_NOT_FOUND", "media"));
                    }
                    if c["end"]
                        .as_f64()
                        .is_some_and(|end| end <= c["start"].as_f64().unwrap_or_default())
                    {
                        return Err(Failure::new("INVALID_STRUCTURE", "clip"));
                    }
                }
                if b["type"] == "image"
                    && !query
                        .exists([n, b["content"]["assetId"].as_str().unwrap_or_default()])
                        .at("check_figure")?
                {
                    return Err(Failure::new("ELEMENT_NOT_FOUND", "figure"));
                }
            }
        }
        Ok(())
    }
}
