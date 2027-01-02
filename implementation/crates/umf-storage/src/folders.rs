//! Jerarquía de la biblioteca. Las carpetas no son rutas del sistema de archivos.
use super::*;

fn conflict() -> Failure {
    Failure::new("REVISION_CONFLICT", "library")
}

// También se aplica al abrir una copia. Las claves foráneas solas permiten ciclos.
pub(super) fn verify_tree(db: &Connection) -> Result<()> {
    let reachable: bool = db
        .query_row(
            "WITH RECURSIVE tree(id) AS (
           SELECT id FROM folders WHERE parent IS NULL
           UNION ALL SELECT f.id FROM folders f JOIN tree t ON f.parent=t.id
         ) SELECT (SELECT count(*) FROM tree)=(SELECT count(*) FROM folders)
         AND NOT EXISTS(SELECT 1 FROM notebooks n LEFT JOIN folders f ON f.id=n.folder
                        WHERE n.folder IS NOT NULL AND f.id IS NULL)",
            [],
            |r| r.get(0),
        )
        .at("library")?;
    if !reachable {
        return Err(Failure::storage("library"));
    }
    Ok(())
}

impl Unit<'_> {
    pub(super) fn folders(&self) -> Result<Vec<Value>> {
        let mut stmt = self
            .0
            .prepare("SELECT id, parent, title FROM folders WHERE trash_id IS NULL ORDER BY rowid")
            .at("library")?;
        stmt.query_map([], |r| {
            Ok(json!({
                "folderId":r.get::<_,String>(0)?,
                "parentId":r.get::<_,Option<String>>(1)?,
                "title":r.get::<_,String>(2)?
            }))
        })
        .at("library")?
        .collect::<rusqlite::Result<_>>()
        .at("library")
    }

    pub(super) fn check_folder_title(
        &self,
        id: &str,
        parent: Option<&str>,
        title: &str,
    ) -> Result<()> {
        if title.is_empty() || title.chars().count() > 240 || title.chars().any(char::is_control) {
            return Err(Failure::new("INVALID_INPUT", "folder_title"));
        }
        // NOCASE de SQLite se limita a ASCII. Comparar también mayúsculas con tilde.
        let mut stmt = self
            .0
            .prepare("SELECT title FROM folders WHERE parent IS ? AND id<>? AND trash_id IS NULL")
            .at("folder")?;
        let mut rows = stmt.query(params![parent, id]).at("folder")?;
        let normalized = title.to_lowercase();
        while let Some(row) = rows.next().at("folder")? {
            if row.get::<_, String>(0).at("folder")?.to_lowercase() == normalized {
                return Err(Failure::new("INVALID_STRUCTURE", "folder_name"));
            }
        }
        Ok(())
    }

    pub(super) fn check_parent(&self, parent: Option<&str>, moved: Option<&str>) -> Result<()> {
        let Some(id) = parent else { return Ok(()) };
        let mut stmt = self
            .0
            .prepare(
                "WITH RECURSIVE path(id,parent) AS (
                SELECT id,parent FROM folders WHERE id=?1 AND trash_id IS NULL
                UNION SELECT f.id,f.parent FROM folders f JOIN path ON f.id=path.parent
             ) SELECT id FROM path",
            )
            .at("folder")?;
        let mut path = stmt.query([id]).at("folder")?;
        let mut found = false;
        while let Some(row) = path.next().at("folder")? {
            found = true;
            if let Some(target) = moved
                && row.get::<_, String>(0).at("folder")? == target
            {
                return Err(Failure::new("INVALID_STRUCTURE", "folder_cycle"));
            }
        }
        if !found {
            return Err(Failure::new("ELEMENT_NOT_FOUND", "folder"));
        }
        Ok(())
    }

    pub fn move_book(&self, id: &str, expected: Option<&str>, parent: Option<&str>) -> Result<()> {
        self.check_parent(parent, None)?;
        if self
            .0
            .execute(
                "UPDATE notebooks SET folder=? WHERE id=? AND folder IS ? AND workspace='b00' AND trash_id IS NULL",
                params![parent, id, expected],
            )
            .at("library")?
            != 1
        {
            return Err(conflict());
        }
        Ok(())
    }

    pub fn organize(&self, change: &Value) -> Result<Value> {
        let invalid = || Failure::new("INVALID_INPUT", "library");
        let action = change["action"].as_str().ok_or_else(invalid)?;
        let expected = change["expectedParentId"].as_str();
        let parent = change["parentId"].as_str();
        if action == "trashNotebook" {
            return self.trash_notebook(change);
        }
        if action == "restoreItem" {
            return self.restore_item(change);
        }
        if action == "moveNotebook" {
            let book = change["notebookId"].as_str().ok_or_else(invalid)?;
            self.move_book(book, expected, parent)?;
            return Ok(json!({"itemId":book}));
        }
        let new_id = uuid::Uuid::new_v4().to_string();
        let create = action == "createFolder";
        let id = if create {
            &new_id
        } else {
            change["folderId"].as_str().ok_or_else(invalid)?
        };
        if !create
            && !self
                .0
                .prepare("SELECT 1 FROM folders WHERE id=? AND parent IS ? AND title=? AND trash_id IS NULL")
                .at("folder")?
                .exists(params![id, expected, change["expectedTitle"].as_str()])
                .at("folder")?
        {
            return Err(conflict());
        }
        if matches!(action, "removeFolder" | "trashFolder") {
            self.trash_folder(id, change)?;
        } else {
            self.check_parent(parent, Some(id))?;
            let title = change["title"].as_str().ok_or_else(invalid)?.trim();
            self.check_folder_title(id, parent, title)?;
            let sql = if create {
                "INSERT INTO folders(title,parent,id) VALUES(?,?,?)"
            } else {
                "UPDATE folders SET title=?, parent=? WHERE id=?"
            };
            self.0
                .execute(sql, params![title, parent, id])
                .at("folder")?;
        }
        Ok(json!({"itemId":id}))
    }
}
