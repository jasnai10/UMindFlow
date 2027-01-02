use super::*;

impl Unit<'_> {
    pub fn impact_root(&self, id: &str) -> Result<(String, String, String)> {
        self.0
            .query_row(
                "SELECT notebook,section,name FROM visible_impact_elements WHERE id=?",
                [id],
                |r| Ok((r.get(0)?, r.get(1)?, r.get(2)?)),
            )
            .optional()
            .at("root")?
            .ok_or(Failure::new("ELEMENT_NOT_FOUND", "root"))
    }

    // Filtrar antes de paginar. Las colocaciones múltiples no multiplican las aristas.
    pub fn incoming(&self, target: &str, after: &str, references: bool) -> Result<Vec<Value>> {
        let mut stmt = self
            .0
            .prepare_cached(
                "SELECT r.id,r.source,a.name,b.name,r.kind,r.justification
            FROM relations r JOIN visible_impact_elements a ON a.id=r.source
            JOIN visible_impact_elements b ON b.id=r.target
            WHERE r.target=?1 AND r.retired=0 AND r.pinned_revision IS NULL AND r.id>?2
            AND ((?3 AND r.kind='references') OR (NOT ?3 AND r.kind IN ('derivedFrom','dependsOn')))
            ORDER BY r.id LIMIT 64",
            )
            .at("incoming")?;
        stmt.query_map(params![target,after,references],|r|{
            let get=|i:usize|r.get::<_,String>(i);
            Ok(json!({"relationId":get(0)?,"sourceElementId":get(1)?,"sourceName":get(2)?,
                "targetElementId":target,"targetName":get(3)?,"relationType":get(4)?,"justification":get(5)?}))
        }).at("incoming")?.collect::<rusqlite::Result<Vec<_>>>().at("incoming")
    }
    pub fn append_review(&self, id: &str, p: &Value, path: &Value) -> Result<()> {
        self.0
            .execute(
                "INSERT INTO impact_reviews(id,root,previous,source,affected,status,path)
            VALUES(?,?,?,?,?,?,?)",
                params![
                    id,
                    p["rootElementId"].as_str(),
                    p["previousRevisionId"].as_str(),
                    p["sourceRevisionId"].as_str(),
                    p["affectedElementId"].as_str(),
                    p["decision"].as_str(),
                    path.to_string()
                ],
            )
            .at("review")?;
        Ok(())
    }
    pub fn reviews(&self, n: &str) -> Result<Vec<Value>> {
        // El retiro de una arista conserva la explicación. La exclusión de un extremo también oculta rutas antiguas.
        let mut stmt=self.0.prepare("SELECT r.id,r.root,r.previous,r.source,r.affected,r.status,r.path,r.created
            FROM impact_reviews r JOIN visible_impact_elements e ON e.id=r.root
            WHERE e.notebook=? AND NOT EXISTS (
                SELECT 1 FROM json_each(r.path) s WHERE NOT EXISTS (
                    SELECT 1 FROM visible_impact_elements v WHERE v.id=json_extract(s.value,'$.sourceElementId')))
            ORDER BY r.rowid DESC").at("reviews")?;
        let mut rows = stmt.query([n]).at("reviews")?;
        let mut items = Vec::new();
        while let Some(row) = rows.next().at("reviews")? {
            let get = |i: usize| row.get::<_, String>(i).at("reviews");
            items.push(json!({"reviewId":get(0)?,"rootElementId":get(1)?,"previousRevisionId":get(2)?,"sourceRevisionId":get(3)?,
              "affectedElementId":get(4)?,"status":get(5)?,"path":decode(&get(6)?)?,"createdAt":get(7)?}));
        }
        Ok(items)
    }
}
