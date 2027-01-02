//! Un archivo por espacio experimental. Ninguna ruta procede de la interfaz.
use rusqlite::{Connection, OptionalExtension, Transaction, TransactionBehavior, params};
use serde_json::{Value, json};
use std::{fs::File, path::Path};

#[derive(Debug)]
pub struct Failure {
    pub code: &'static str,
    pub stage: &'static str,
}
pub type Result<T> = std::result::Result<T, Failure>;
impl Failure {
    pub fn new(code: &'static str, stage: &'static str) -> Self {
        Self { code, stage }
    }
    pub fn storage(stage: &'static str) -> Self {
        Self::new("STORAGE_FAILURE", stage)
    }
}
trait Sql<T> {
    fn at(self, stage: &'static str) -> Result<T>;
}
impl<T> Sql<T> for rusqlite::Result<T> {
    fn at(self, stage: &'static str) -> Result<T> {
        self.map_err(|e| match e.sqlite_error_code() {
            Some(rusqlite::ErrorCode::DiskFull) => Failure::new("DISK_SPACE_EXHAUSTED", stage),
            _ => Failure::storage(stage),
        })
    }
}
fn decode(s: &str) -> Result<Value> {
    serde_json::from_str(s).map_err(|_| Failure::storage("decode"))
}

pub struct Store {
    db: Connection,
    // El bloqueo se libera después de cerrar SQLite, también al fallar la apertura.
    _owner: WorkspaceLock,
}
struct WorkspaceLock(File);

impl Drop for WorkspaceLock {
    fn drop(&mut self) {
        // Un proceso hijo puede retener el descriptor duplicado hasta ejecutar su programa.
        let _ = self.0.unlock();
    }
}

pub struct Unit<'a>(Transaction<'a>);
impl WorkspaceLock {
    fn acquire(path: &Path) -> Result<Self> {
        let owner = File::options()
            .read(true)
            .write(true)
            .create(true)
            .truncate(false)
            .open(path.with_extension("lock"))
            .map_err(|_| Failure::storage("open_lock"))?;
        owner.try_lock().map_err(|err| match err {
            std::fs::TryLockError::WouldBlock => Failure::storage("workspace_busy"),
            std::fs::TryLockError::Error(_) => Failure::storage("open_lock"),
        })?;
        Ok(Self(owner))
    }
}

// La primera apertura deja intacta la base anterior y publica solo una copia verificada.
fn copy_workspace(source: &Path, destination: &Path) -> Result<()> {
    let _lock = WorkspaceLock::acquire(source)?;
    let src = Connection::open_with_flags(source, rusqlite::OpenFlags::SQLITE_OPEN_READ_ONLY)
        .at("legacy_open")?;
    let stage = destination.with_extension(format!("{}.partial", uuid::Uuid::new_v4()));
    let result = (|| {
        src.backup("main", &stage, None::<fn(rusqlite::backup::Progress)>)
            .at("backup")?;
        let db = Connection::open(&stage).at("verify_copy")?;
        let integrity: String = db
            .query_row("PRAGMA integrity_check", [], |r| r.get(0))
            .at("verify_copy")?;
        if integrity != "ok"
            || db
                .prepare("PRAGMA foreign_key_check")
                .at("verify_copy")?
                .exists([])
                .at("verify_copy")?
        {
            return Err(Failure::storage("verify_copy"));
        }
        if Store::schema_version(&db)? == 0 {
            return Err(Failure::new("INCOMPATIBLE_SCHEMA", "legacy"));
        }
        db.close().map_err(|_| Failure::storage("close_copy"))?;
        std::fs::hard_link(&stage, destination).map_err(|_| Failure::storage("publish_copy"))
    })();
    let _ = std::fs::remove_file(stage);
    result
}

impl Store {
    pub fn open(path: &Path) -> Result<Self> {
        Self::open_from(path, None)
    }

    pub fn open_from(path: &Path, legacy: Option<&Path>) -> Result<Self> {
        let owner = WorkspaceLock::acquire(path)?;
        if let Some(source) = legacy
            && !path.try_exists().map_err(|_| Failure::storage("open"))?
            && source
                .try_exists()
                .map_err(|_| Failure::storage("legacy_open"))?
        {
            copy_workspace(source, path)?;
        }
        let mut db = Connection::open(path).at("open")?;
        if db.is_readonly("main").at("open")? {
            return Err(Failure::storage("read_only"));
        }
        let version = Self::schema_version(&db)?;
        Self::initialize(&mut db, version)?;
        Ok(Self { db, _owner: owner })
    }

    fn schema_version(db: &Connection) -> Result<i64> {
        let version: i64 = db
            .pragma_query_value(None, "user_version", |r| r.get(0))
            .at("schema")?;
        let incompatible = || Failure::new("INCOMPATIBLE_SCHEMA", "schema");
        match version {
            0 => {
                if db
                    .prepare("SELECT 1 FROM sqlite_schema WHERE name NOT LIKE 'sqlite_%'")
                    .at("prepare")?
                    .exists([])
                    .at("schema")?
                {
                    return Err(incompatible());
                }
            }
            1..=9 => {
                if version >= 8 {
                    folders::verify_tree(db)?;
                    if version == 9 {
                        trash::verify_trash(db)?;
                    }
                }
                if db
                    .prepare(
                        "SELECT 1 FROM revisions
                              WHERE json_extract(snapshot,'$.schemaVersion') IS NOT 1
                                AND json_extract(snapshot,'$.schemaVersion') IS NOT 2
                                AND json_extract(snapshot,'$.schemaVersion') IS NOT 3
                                AND json_extract(snapshot,'$.schemaVersion') IS NOT 4
                                AND json_extract(snapshot,'$.schemaVersion') IS NOT 5
                                AND json_extract(snapshot,'$.schemaVersion') IS NOT 6
                                AND json_extract(snapshot,'$.schemaVersion') IS NOT 7
                                AND json_extract(snapshot,'$.schemaVersion') IS NOT 8",
                    )
                    .at("prepare")?
                    .exists([])
                    .at("schema")?
                {
                    return Err(incompatible());
                }
                if !db
                    .prepare("SELECT 1 FROM workspaces WHERE id='b00'")
                    .at("prepare")?
                    .exists([])
                    .at("workspace")?
                {
                    return Err(incompatible());
                }
            }
            _ => return Err(incompatible()),
        }
        Ok(version)
    }

    fn initialize(db: &mut Connection, version: i64) -> Result<()> {
        db.execute_batch(
            "PRAGMA foreign_keys=ON; PRAGMA journal_mode=WAL; PRAGMA synchronous=FULL;",
        )
        .at("pragmas")?;
        verify_settings(db)?;
        let tx = db
            .transaction_with_behavior(TransactionBehavior::Immediate)
            .at("initialize")?;
        Self::migrate(&tx, version)?;
        tx.execute("UPDATE interventions SET data=json_set(data,'$.status','failed','$.errorCode','interrupted')
                    WHERE json_extract(data,'$.status')='running'", []).at("recover_assistance")?;
        tx.execute(
            "UPDATE jobs SET status='failed' WHERE status IN ('queued','running','cancelRequested')",
            [],
        ).at("recover_jobs")?;
        tx.commit().at("initialize")?;
        Ok(())
    }
    fn migrate(tx: &Transaction<'_>, version: i64) -> Result<()> {
        Self::migrate_until(tx, version, 9)
    }
    fn migrate_until(tx: &Transaction<'_>, version: i64, target: i64) -> Result<()> {
        if version == 0 {
            tx.execute_batch(include_str!("../../../migrations/001_lab.sql"))
                .at("migrate")?;
        }
        if version < 2 {
            tx.execute_batch(include_str!("../../../migrations/002_proposals.sql"))
                .at("migrate_proposals")?;
        }
        if version < 3 {
            tx.execute_batch(include_str!("../../../migrations/003_assistance_graph.sql"))
                .at("migrate_graph")?;
        }
        if version < 4 {
            tx.execute_batch(include_str!("../../../migrations/004_studio.sql"))
                .at("migrate_studio")?;
        }
        if version < 5 {
            tx.execute_batch(include_str!("../../../migrations/005_learning_impact.sql"))
                .at("migrate_learning")?;
        }
        if version < 6 {
            tx.execute_batch(include_str!(
                "../../../migrations/006_diagnosis_recovery.sql"
            ))
            .at("migrate_recovery")?;
        }
        if version < 7 && target >= 7 {
            tx.execute_batch(include_str!("../../../migrations/007_writer.sql"))
                .at("migrate_writer")?;
        }
        if version < 8 && target >= 8 {
            tx.execute_batch(include_str!("../../../migrations/008_folders.sql"))
                .at("migrate_folders")?;
        }
        if version < 9 && target >= 9 {
            tx.execute_batch(include_str!("../../../migrations/009_trash.sql"))
                .at("migrate_trash")?;
        }
        if version < target
            && target >= 7
            && tx
                .prepare("PRAGMA foreign_key_check")
                .at("verify_migration")?
                .exists([])
                .at("verify_migration")?
        {
            return Err(Failure::storage("verify_migration"));
        }
        Ok(())
    }
    pub fn begin(&mut self, write: bool) -> Result<Unit<'_>> {
        let mode = if write {
            TransactionBehavior::Immediate
        } else {
            TransactionBehavior::Deferred
        };
        Ok(Unit(self.db.transaction_with_behavior(mode).at("begin")?))
    }
    pub fn advance_job(&self, id: &str, from: &str, to: &str) -> Result<bool> {
        Ok(self
            .db
            .execute(
                "UPDATE jobs SET status=?3 WHERE id=?1 AND status=?2",
                params![id, from, to],
            )
            .at("advance_job")?
            == 1)
    }
}
fn verify_settings(db: &Connection) -> Result<()> {
    let settings: (i32, String, i32) = db
        .query_row(
            "SELECT foreign_keys, journal_mode, synchronous
         FROM pragma_foreign_keys, pragma_journal_mode, pragma_synchronous",
            [],
            |r| Ok((r.get(0)?, r.get(1)?, r.get(2)?)),
        )
        .at("pragmas")?;
    if settings != (1, "wal".to_string(), 2) {
        return Err(Failure::storage("pragmas"));
    }
    Ok(())
}
impl Unit<'_> {
    pub fn commit(self) -> Result<()> {
        self.0.commit().at("commit")
    }
    pub fn replay(&self, id: &str, op: &str, input: &str) -> Result<Option<Value>> {
        let row: Option<(String, String, String)> = self
            .0
            .query_row(
                "SELECT operation,input,result FROM receipts WHERE request=?",
                [id],
                |r| Ok((r.get(0)?, r.get(1)?, r.get(2)?)),
            )
            .optional()
            .at("receipt")?;
        match row {
            Some((operation, original, result)) if op == operation && input == original => {
                decode(&result).map(Some)
            }
            Some(_) => Err(Failure::new("REQUEST_ID_REUSED", "receipt")),
            None => Ok(None),
        }
    }
    pub fn record(&self, id: &str, op: &str, input: &str, value: &Value) -> Result<()> {
        self.0
            .execute(
                "INSERT INTO receipts VALUES(?,?,?,?)",
                params![id, op, input, value.to_string()],
            )
            .at("record")?;
        Ok(())
    }
    pub fn workspace(&self) -> Result<Value> {
        let mut q = self
            .0
            .prepare("SELECT id FROM notebooks WHERE workspace='b00' AND trash_id IS NULL ORDER BY rowid")
            .at("list")?;
        let ids = q
            .query_map([], |r| r.get::<_, String>(0))
            .at("list")?
            .collect::<rusqlite::Result<Vec<_>>>()
            .at("list")?;
        let last: Option<String> = self
            .0
            .query_row("SELECT id FROM jobs ORDER BY rowid DESC LIMIT 1", [], |r| {
                r.get(0)
            })
            .optional()
            .at("last_job")?;
        let mut out = json!({"workspaceId":"b00","schemaVersion":9,"notebookIds":ids});
        if let Some(id) = last {
            out["lastJobId"] = json!(id)
        }
        Ok(out)
    }
    pub fn create(&self, id: &str, title: &str, format: &str) -> Result<()> {
        self.0
            .execute(
                "INSERT INTO notebooks(id,workspace,title,source_format) VALUES(?,'b00',?,?)",
                [id, title, format],
            )
            .at("create")?;
        Ok(())
    }
    pub fn rename_notebook(&self, n: &str, expected: &str, title: &str) -> Result<()> {
        let changed = self
            .0
            .execute(
                "UPDATE notebooks SET title=? WHERE id=? AND workspace='b00' AND trash_id IS NULL AND title=?",
                params![title, n, expected],
            )
            .at("rename_notebook")?;
        if changed != 1 {
            return Err(Failure::new("REVISION_CONFLICT", "notebook_title"));
        }
        Ok(())
    }
    pub fn notebook(&self, id: &str) -> Result<Value> {
        let (title, head, snapshot, format): (String, Option<String>, Option<String>, String) =
            self.0
                .query_row(
                    "SELECT title, head, snapshot,source_format FROM notebooks n
                 LEFT JOIN revisions r ON r.notebook=n.id AND r.id=n.head
                 WHERE n.id=? AND n.workspace='b00' AND n.trash_id IS NULL",
                    [id],
                    |r| Ok((r.get(0)?, r.get(1)?, r.get(2)?, r.get(3)?)),
                )
                .optional()
                .at("notebook")?
                .ok_or(Failure::new("ELEMENT_NOT_FOUND", "notebook"))?;
        if head.is_some() != snapshot.is_some() {
            return Err(Failure::storage("head"));
        }
        Ok(
            json!({"sourceFormat":format,"notebookId":id,"title":title,"headRevisionId":head,"snapshot":snapshot.as_deref().map(decode).transpose()?}),
        )
    }
    pub fn revision(&self, n: &str, id: &str) -> Result<Value> {
        let (meta, snapshot) = self
            .0
            .query_row(
                "SELECT r.id,r.notebook,r.parent,r.source,r.created,p.proposal,r.snapshot
                 FROM revisions r LEFT JOIN proposal_resolutions p ON p.revision=r.id WHERE r.notebook=? AND r.id=?",
                [n, id],
                |r| Ok((metadata(r)?, r.get::<_, String>(6)?)),
            )
            .optional()
            .at("revision")?
            .ok_or(Failure::new("ELEMENT_NOT_FOUND", "revision"))?;
        let snapshot = decode(&snapshot)?;
        Ok(json!({"revision":meta,"snapshot":snapshot}))
    }
    pub fn history(&self, n: &str) -> Result<Value> {
        let mut q = self
            .0
            .prepare(
                "WITH RECURSIVE chain(id,notebook,parent,source,created,depth) AS (
                SELECT r.id,r.notebook,r.parent,r.source,r.created,0
                FROM revisions r JOIN notebooks n ON n.id=r.notebook AND n.head=r.id
                WHERE n.id=?1
                UNION ALL
                SELECT r.id,r.notebook,r.parent,r.source,r.created,c.depth+1
                FROM revisions r JOIN chain c ON c.parent=r.id AND c.notebook=r.notebook
             )
             SELECT c.id,c.notebook,c.parent,c.source,c.created,p.proposal FROM chain c LEFT JOIN proposal_resolutions p ON p.revision=c.id ORDER BY depth",
            )
            .at("history")?;
        let rows = q
            .query_map([n], metadata)
            .at("history")?
            .collect::<rusqlite::Result<Vec<_>>>()
            .at("history")?;
        Ok(json!({"revisions":rows}))
    }
    pub fn insert(
        &self,
        n: &str,
        id: &str,
        parent: Option<&str>,
        source: Option<&str>,
        snapshot: &Value,
    ) -> Result<()> {
        self.check_figures(n, snapshot)?;
        self.0
            .execute(
                "INSERT INTO revisions(notebook,id,parent,source,snapshot) VALUES(?,?,?,?,?)",
                params![n, id, parent, source, snapshot.to_string()],
            )
            .at("insert_revision")?;
        Ok(())
    }
    pub fn move_head(
        &self,
        n: &str,
        id: &str,
        parent: Option<&str>,
        generation: Option<&str>,
    ) -> Result<()> {
        self.check_generation(n, generation)?;
        if self
            .0
            .execute(
                "UPDATE notebooks SET head=? WHERE id=? AND head IS ?",
                params![id, n, parent],
            )
            .at("update_head")?
            != 1
        {
            return Err(Failure::new("REVISION_CONFLICT", "update_head"));
        }
        self.clear_draft(n)?;
        Ok(())
    }
    pub fn enqueue(&self, id: &str) -> Result<()> {
        if self
            .0
            .prepare("SELECT 1 FROM jobs WHERE status IN ('queued','running','cancelRequested')")
            .at("prepare")?
            .exists([])
            .at("job_limit")?
        {
            return Err(Failure::new("INVALID_INPUT", "job_active"));
        }
        self.0
            .execute("INSERT INTO jobs VALUES(?,'queued')", [id])
            .at("enqueue")?;
        Ok(())
    }
    pub fn job(&self, id: &str, cancel: bool) -> Result<Value> {
        if cancel {
            self.0.execute(
                "UPDATE jobs SET status='cancelRequested' WHERE id=? AND status IN ('queued','running')",
                [id],
            ).at("cancel")?;
        }
        let status: String = self
            .0
            .query_row("SELECT status FROM jobs WHERE id=?", [id], |r| r.get(0))
            .optional()
            .at("job")?
            .ok_or(Failure::new("ELEMENT_NOT_FOUND", "job"))?;
        Ok(json!({"jobId":id,"status":status}))
    }
}
fn metadata(row: &rusqlite::Row<'_>) -> rusqlite::Result<Value> {
    let source: Option<String> = row.get(3)?;
    let mut m = json!({
        "revisionId": row.get::<_, String>(0)?,
        "notebookId": row.get::<_, String>(1)?,
        "parentRevisionId": row.get::<_, Option<String>>(2)?,
        "origin": if source.is_some() { "restore" } else { "manual" },
        "createdAt": row.get::<_, String>(4)?
    });
    if let Some(id) = source {
        m["restoredFromRevisionId"] = json!(id)
    }
    if let Some(proposal) = row.get::<_, Option<String>>(5)? {
        m["origin"] = json!("integration");
        m["proposalId"] = json!(proposal);
    }
    Ok(m)
}

mod archive;
mod assistance;
pub use archive::ArchiveError;
mod catalog;
mod diagnosis;
mod drafts;
mod figures;
mod folders;
mod graph;
mod proposals;
mod trash;

#[cfg(all(test, unix))]
mod tests {
    use super::*;
    use uuid::Uuid;

    #[test]
    fn exclusive_until_store_closes_even_with_a_duplicated_descriptor() {
        let dir = std::env::temp_dir().join(format!("umf-lock-{}", Uuid::new_v4()));
        std::fs::create_dir(&dir).unwrap();
        let path = dir.join("lab.sqlite");
        let store = Store::open(&path).unwrap();
        let inherited = store._owner.0.try_clone().unwrap();
        assert_eq!(Store::open(&path).err().unwrap().stage, "workspace_busy");
        drop(store);
        let reopened = Store::open(&path).unwrap();
        drop(inherited);
        assert_eq!(Store::open(&path).err().unwrap().stage, "workspace_busy");
        println!(
            "SQLite integrado {} · foreign_keys=1 WAL FULL",
            rusqlite::version()
        );
        verify_settings(&reopened.db).unwrap();
        drop(reopened);
        std::fs::remove_dir_all(dir).unwrap();
    }
}
mod impact;
mod learning;
