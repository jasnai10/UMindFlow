use super::*;

fn invalid() -> Failure {
    Failure::new("INVALID_RELATION", "graph")
}
impl Unit<'_> {
    fn edge(row: &rusqlite::Row<'_>) -> Result<Value> {
        let get = |i: usize| row.get::<_, String>(i).at("relation");
        let mut edge = json!({"relationId":get(0)?,"sourceElementId":get(1)?,"targetElementId":get(2)?,"relationType":get(3)?,"justification":get(4)?});
        if let Some(pin) = row.get::<_, Option<String>>(5).at("relation")? {
            edge["pinnedRevisionId"] = json!(pin)
        }
        Ok(edge)
    }
    pub fn relation_page(&self, p: &Value) -> Result<Value> {
        let mut sql="SELECT id,source,target,kind,justification,pinned_revision FROM relations WHERE retired=0 AND source NOT IN hidden_elements AND target NOT IN hidden_elements".to_owned();
        let mut args = Vec::new();
        if let Some(focus) = p["elementId"].as_str() {
            sql.push_str(" AND (source=? OR target=?)");
            args.extend([focus, focus]);
        }
        if let Some(kind) = p["relationType"].as_str() {
            sql.push_str(" AND kind=?");
            args.push(kind);
        }
        let offset = p["offset"].as_u64().unwrap_or_default();
        sql.push_str(&format!(" ORDER BY rowid LIMIT 51 OFFSET {offset}"));
        let mut stmt = self.0.prepare(&sql).at("relations")?;
        let mut rows = stmt
            .query(rusqlite::params_from_iter(args))
            .at("relations")?;
        let mut edges = Vec::new();
        while let Some(row) = rows.next().at("relations")? {
            edges.push(Self::edge(row)?)
        }
        let more = edges.len() > 50;
        edges.truncate(50);
        Ok(json!({"relations":edges,"more":more}))
    }
    pub fn graph(&self, overview: bool) -> Result<Value> {
        let mut view = json!({});
        for (key, sql) in [
            (
                "locations",
                "SELECT notebook,collection FROM notebook_locations WHERE removed IS NULL AND notebook NOT IN (SELECT id FROM notebooks WHERE trash_id IS NOT NULL) ORDER BY id",
            ),
            (
                "collections",
                "SELECT id,kind,title,description,retired FROM collections ORDER BY rowid",
            ),
            (
                "elements",
                "SELECT id,name,notebook,section,revision,excluded FROM elements WHERE id NOT IN hidden_elements ORDER BY rowid",
            ),
            (
                "placements",
                "SELECT collection,element FROM placements WHERE element NOT IN hidden_elements ORDER BY rowid",
            ),
            (
                "relations",
                "SELECT id,source,target,kind,justification,pinned_revision FROM relations WHERE retired=0 AND source NOT IN hidden_elements AND target NOT IN hidden_elements ORDER BY rowid",
            ),
        ] {
            if key == "relations" && overview {
                view[key] = json!([]);
                continue;
            }
            let mut stmt = self.0.prepare(sql).at("graph")?;
            let mut rows = stmt.query([]).at("graph")?;
            let mut values = Vec::new();
            while let Some(row) = rows.next().at("graph")? {
                let get = |i: usize| row.get::<_, String>(i).at("graph");
                values.push(match key{
                    "collections"=>json!({"collectionId":get(0)?,"kind":get(1)?,"title":get(2)?,"description":get(3)?,"retired":row.get::<_,bool>(4).at("graph")?}),
                    "elements"=>json!({"elementId":get(0)?,"name":get(1)?,"notebookId":get(2)?,"sectionId":get(3)?,"revisionId":get(4)?,"excludedFromImpact":row.get::<_,bool>(5).at("graph")?}),
                    "locations"=>json!({"notebookId":get(0)?,"collectionId":get(1)?}),
                    "placements"=>json!({"collectionId":get(0)?,"elementId":get(1)?}),
                    _=>Self::edge(row)?,
                });
            }
            view[key] = json!(values);
        }
        Ok(view)
    }
    pub fn link_notebook(&self, n: &str, c: &str) -> Result<()> {
        if self
            .0
            .execute(
                "INSERT INTO notebook_locations(notebook,collection)
           SELECT n.id,c.id FROM notebooks n,collections c WHERE n.id=? AND n.trash_id IS NULL AND c.id=? AND c.retired=0
           ON CONFLICT DO NOTHING",
                params![n, c],
            )
            .at("link_notebook")?
            != 1
        {
            return Err(invalid());
        }
        Ok(())
    }
    pub fn unlink_notebook(&self, n: &str, c: &str) -> Result<()> {
        if self
            .0
            .execute(
                "UPDATE notebook_locations SET removed=strftime('%Y-%m-%dT%H:%M:%fZ','now')
            WHERE notebook=? AND collection=? AND removed IS NULL",
                params![n, c],
            )
            .at("unlink_notebook")?
            != 1
        {
            return Err(invalid());
        }
        Ok(())
    }
    pub fn create_collection(
        &self,
        id: &str,
        kind: &str,
        title: &str,
        description: &str,
    ) -> Result<()> {
        self.0
            .execute(
                "INSERT INTO collections(id,kind,title,description) VALUES(?,?,?,?)",
                params![id, kind, title, description],
            )
            .at("collection")?;
        Ok(())
    }
    pub fn update_collection(&self, id: &str, title: &str, description: &str) -> Result<()> {
        if self
            .0
            .execute(
                "UPDATE collections SET title=?,description=? WHERE id=? AND retired=0",
                params![title, description, id],
            )
            .at("collection")?
            != 1
        {
            return Err(invalid());
        }
        Ok(())
    }
    pub fn retire_collection(&self, id: &str, retired: bool) -> Result<()> {
        if self
            .0
            .execute(
                "UPDATE collections SET retired=? WHERE id=?",
                params![retired, id],
            )
            .at("collection")?
            != 1
        {
            return Err(invalid());
        }
        Ok(())
    }
    pub fn add_element(
        &self,
        id: &str,
        name: &str,
        notebook: &str,
        section: &str,
        revision: &str,
    ) -> Result<()> {
        if self.0.execute("INSERT INTO elements(id,name,notebook,section,revision) VALUES(?,?,?,?,?) ON CONFLICT(notebook,section) DO NOTHING",
            params![id,name,notebook,section,revision]).at("element")?!=1{return Err(Failure::new("INVALID_RELATION","shared_section"))}
        Ok(())
    }
    pub fn link_element(&self, collection: &str, element: &str) -> Result<()> {
        if self
            .0
            .execute(
                "INSERT INTO placements SELECT c.id,e.id FROM collections c,elements e
            WHERE c.id=? AND c.retired=0 AND e.id=? ON CONFLICT DO NOTHING",
                params![collection, element],
            )
            .at("placement")?
            != 1
        {
            return Err(invalid());
        }
        Ok(())
    }
    pub fn add_relation(
        &self,
        id: &str,
        source: &str,
        target: &str,
        kind: &str,
        reason: &str,
    ) -> Result<()> {
        let symmetric = matches!(kind, "relatedTo" | "analogousTo");
        if source==target || self.0.execute("INSERT INTO relations(id,source,target,kind,justification)
            SELECT ?1,a.id,b.id,?4,?5 FROM elements a,elements b WHERE a.id=?2 AND b.id=?3
            AND NOT EXISTS(SELECT 1 FROM relations WHERE ?6 AND source=b.id AND target=a.id AND kind=?4 AND retired=0)
            ON CONFLICT DO NOTHING",params![id,source,target,kind,reason,symmetric]).at("relation")?!=1{return Err(invalid())}
        Ok(())
    }
    pub fn pin_reference(&self, id: &str, revision: &str) -> Result<()> {
        if self.0.execute("UPDATE relations SET pinned_revision=?1 WHERE id=?2 AND kind='references' AND EXISTS (
            SELECT 1 FROM elements e JOIN revisions r ON r.notebook=e.notebook, json_each(r.snapshot,'$.sections') s
            WHERE e.id=relations.target AND r.id=?1 AND json_extract(s.value,'$.sectionId')=e.section)",
            params![revision,id]).at("pin")? !=1 {return Err(invalid())}
        Ok(())
    }
    pub fn set_impact_visibility(&self, id: &str, excluded: bool) -> Result<()> {
        if self
            .0
            .execute(
                "UPDATE elements SET excluded=? WHERE id=?",
                params![excluded, id],
            )
            .at("visibility")?
            != 1
        {
            return Err(invalid());
        }
        Ok(())
    }
    pub fn remove_relation(&self, id: &str) -> Result<()> {
        if self
            .0
            .execute(
                "UPDATE relations SET retired=1 WHERE id=? AND retired=0",
                [id],
            )
            .at("relation")?
            != 1
        {
            return Err(invalid());
        }
        Ok(())
    }
}
