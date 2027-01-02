use super::*;

// La búsqueda del mapa se limita a las secciones de la revisión confirmada.
fn index(mut snapshot: Value) -> Result<Vec<Value>> {
    let mut result = Vec::new();
    for section in snapshot["sections"]
        .as_array_mut()
        .ok_or(Failure::storage("sections"))?
    {
        let mut text = String::new();
        for block in section["blocks"]
            .as_array()
            .ok_or(Failure::storage("blocks"))?
        {
            let c = &block["content"];
            if let Some(items) = c["items"].as_array() {
                for item in items.iter().filter_map(Value::as_str) {
                    text.push_str(item);
                    text.push('\n')
                }
            } else if let Some(value) = ["text", "source", "caption"]
                .iter()
                .find_map(|key| c[key].as_str())
            {
                text.push_str(value);
                text.push('\n')
            }
        }
        result.push(json!({"isBody":section["isBody"].as_bool().unwrap_or(false),"sectionId":section["sectionId"],"parentSectionId":section["parentSectionId"],"title":section["title"],"searchText":text}));
    }
    Ok(result)
}

impl Unit<'_> {
    pub fn catalog(
        &self,
        sections: bool,
        divisions: bool,
        folders: bool,
        trash: bool,
    ) -> Result<Value> {
        // El árbol usa el borrador de la cabecera si existe. Solo sus rótulos
        // cruzan el puente. Las hojas, los adjuntos y el preámbulo quedan fuera.
        let mut stmt = self.0.prepare(
            "SELECT n.id, n.title, n.head,
                    CASE WHEN ?1 THEN r.snapshot END,
                    CASE WHEN ?2 THEN json_extract(coalesce(d.data, r.snapshot), '$.layout.baseTab') END,
                    CASE WHEN ?2 THEN (
                        SELECT json_group_array(json_object(
                            'id', value ->> '$.id',
                            'title', value ->> '$.title',
                            'color', value ->> '$.color'
                        ) ORDER BY key)
                        FROM json_each(coalesce(d.data, r.snapshot), '$.layout.divisions')
                    ) END, n.folder
             FROM notebooks n
             LEFT JOIN revisions r ON (?1 OR ?2) AND r.id = n.head AND r.notebook = n.id
             LEFT JOIN drafts d ON ?2 AND d.notebook = n.id AND d.base IS n.head
             WHERE n.workspace = 'b00' AND n.trash_id IS NULL ORDER BY n.rowid"
        ).at("catalog")?;
        let mut rows = stmt.query([sections, divisions]).at("catalog")?;
        let mut list = Vec::new();
        while let Some(r) = rows.next().at("catalog")? {
            let mut entry = json!({"notebookId":r.get::<_,String>(0).at("catalog")?,"title":r.get::<_,String>(1).at("catalog")?,"headRevisionId":r.get::<_,Option<String>>(2).at("catalog")?});
            if let Some(raw) = r.get::<_, Option<String>>(3).at("catalog")? {
                entry["sections"] = Value::Array(index(decode(&raw)?)?);
            }
            if let Some(raw) = r.get::<_, Option<String>>(4).at("catalog")? {
                entry["baseTab"] = decode(&raw)?;
            }
            if let Some(raw) = r.get::<_, Option<String>>(5).at("catalog")?
                && raw != "[]"
            {
                entry["divisions"] = decode(&raw)?;
            }
            if folders && let Some(folder) = r.get::<_, Option<String>>(6).at("catalog")? {
                entry["folderId"] = json!(folder);
            }
            list.push(entry)
        }
        let mut result = json!({"notebooks":list});
        if folders {
            result["folders"] = Value::Array(self.folders()?);
        }
        if trash {
            result["trash"] = Value::Array(self.trash()?);
        }
        Ok(result)
    }
}
