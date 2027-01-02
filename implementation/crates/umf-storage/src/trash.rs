//! Eliminación reversible de un cuaderno o de una rama entera de la biblioteca.
use super::*;

// Cada lote debe tener una raíz. Un cambio de lote entre padre e hijo solo
// es válido cuando el hijo se retiró por separado.
pub(super) fn verify_trash(db: &Connection) -> Result<()> {
    let invalid = db
        .prepare(
            "SELECT 1 FROM library_trash t
           LEFT JOIN folders f ON f.id=t.folder
           LEFT JOIN notebooks n ON n.id=t.notebook
           WHERE coalesce(f.trash_id,n.trash_id) IS NOT t.id
         UNION ALL
         SELECT 1 FROM folders f
           LEFT JOIN folders p ON p.id=f.parent
           LEFT JOIN library_trash t ON t.id=f.trash_id
           WHERE (f.trash_id IS NOT NULL AND t.id IS NULL)
              OR (f.trash_id IS NOT p.trash_id AND t.folder IS NOT f.id)
              OR (t.folder=f.id AND p.trash_id=t.id)
         UNION ALL
         SELECT 1 FROM notebooks n
           LEFT JOIN folders p ON p.id=n.folder
           LEFT JOIN library_trash t ON t.id=n.trash_id
           WHERE (n.trash_id IS NOT NULL AND t.id IS NULL)
              OR (n.trash_id IS NOT p.trash_id AND t.notebook IS NOT n.id)",
        )
        .at("trash")?
        .exists([])
        .at("trash")?;
    if invalid {
        return Err(Failure::storage("trash"));
    }
    Ok(())
}

impl Unit<'_> {
    pub(super) fn trash(&self) -> Result<Vec<Value>> {
        let mut stmt = self
            .0
            .prepare(
                "SELECT t.id,t.folder,t.notebook,coalesce(f.title,n.title),
                    coalesce(f.parent,n.folder),t.removed,
                    (SELECT count(*) FROM folders WHERE trash_id=t.id AND id<>t.folder),
                    (SELECT count(*) FROM notebooks WHERE trash_id=t.id)
             FROM library_trash t
             LEFT JOIN folders f ON f.id=t.folder
             LEFT JOIN notebooks n ON n.id=t.notebook
             ORDER BY t.rowid DESC",
            )
            .at("trash")?;
        stmt.query_map([], |r| {
            let folder = r.get::<_, Option<String>>(1)?;
            Ok(json!({
                "trashId":r.get::<_,String>(0)?,
                "kind":if folder.is_some() { "folder" } else { "notebook" },
                "itemId":folder.or(r.get::<_,Option<String>>(2)?),
                "title":r.get::<_,String>(3)?,
                "parentId":r.get::<_,Option<String>>(4)?,
                "deletedAt":r.get::<_,String>(5)?,
                "folderCount":r.get::<_,i64>(6)?,
                "notebookCount":r.get::<_,i64>(7)?
            }))
        })
        .at("trash")?
        .collect::<rusqlite::Result<_>>()
        .at("trash")
    }

    pub(super) fn trash_notebook(&self, change: &Value) -> Result<Value> {
        let id = change["notebookId"]
            .as_str()
            .ok_or(Failure::new("INVALID_INPUT", "library"))?;
        let batch = uuid::Uuid::new_v4().to_string();
        let count = self
            .0
            .execute(
                "INSERT INTO library_trash(id,notebook)
             SELECT ?,id FROM notebooks WHERE id=? AND title=? AND folder IS ?
               AND workspace='b00' AND trash_id IS NULL",
                params![
                    batch,
                    id,
                    change["expectedTitle"].as_str(),
                    change["expectedParentId"].as_str()
                ],
            )
            .at("trash")?;
        if count != 1 {
            return Err(Failure::new("REVISION_CONFLICT", "library"));
        }
        self.0
            .execute(
                "UPDATE notebooks SET trash_id=? WHERE id=?",
                params![batch, id],
            )
            .at("trash")?;
        Ok(json!({"itemId":id}))
    }

    pub(super) fn trash_folder(&self, id: &str, change: &Value) -> Result<()> {
        let batch = uuid::Uuid::new_v4().to_string();
        self.0
            .execute(
                "INSERT INTO library_trash(id,folder) VALUES(?,?)",
                params![batch, id],
            )
            .at("trash")?;
        let folders = self
            .0
            .execute(
                "WITH RECURSIVE branch(id) AS (
                SELECT ?1 UNION ALL
                SELECT f.id FROM folders f JOIN branch b ON f.parent=b.id WHERE f.trash_id IS NULL
             ) UPDATE folders SET trash_id=?2 WHERE id IN branch",
                params![id, batch],
            )
            .at("trash")?;
        let books = self
            .0
            .execute(
                "UPDATE notebooks SET trash_id=?1 WHERE trash_id IS NULL
             AND folder IN (SELECT id FROM folders WHERE trash_id=?1)",
                [&batch],
            )
            .at("trash")?;
        // El contrato anterior solo permitía quitar carpetas vacías.
        if change["action"] == "removeFolder" {
            if folders != 1 || books != 0 {
                return Err(Failure::new("INVALID_STRUCTURE", "folder_content"));
            }
        } else if change["folderCount"] != folders - 1 || change["notebookCount"] != books {
            return Err(Failure::new("REVISION_CONFLICT", "folder_content"));
        }
        Ok(())
    }

    pub(super) fn restore_item(&self, change: &Value) -> Result<Value> {
        let batch = change["trashId"]
            .as_str()
            .ok_or(Failure::new("INVALID_INPUT", "library"))?;
        let (id, folder): (String, bool) = self
            .0
            .query_row(
                "SELECT coalesce(folder,notebook),folder IS NOT NULL FROM library_trash WHERE id=?",
                [batch],
                |r| Ok((r.get(0)?, r.get(1)?)),
            )
            .optional()
            .at("trash")?
            .ok_or(Failure::new("ELEMENT_NOT_FOUND", "trash"))?;
        let parent = change["parentId"].as_str();
        self.check_parent(parent, None)?;
        if folder {
            let title = change["title"]
                .as_str()
                .ok_or(Failure::new("INVALID_INPUT", "folder_title"))?
                .trim();
            self.check_folder_title(&id, parent, title)?;
            self.0
                .execute(
                    "UPDATE folders SET parent=?,title=? WHERE id=?",
                    params![parent, title, id],
                )
                .at("trash")?;
        } else {
            self.0
                .execute(
                    "UPDATE notebooks SET folder=? WHERE id=?",
                    params![parent, id],
                )
                .at("trash")?;
        }
        // ON DELETE SET NULL vuelve a mostrar únicamente los miembros de este lote.
        self.0
            .execute("DELETE FROM library_trash WHERE id=?", [batch])
            .at("trash")?;
        Ok(json!({"itemId":id}))
    }
}
