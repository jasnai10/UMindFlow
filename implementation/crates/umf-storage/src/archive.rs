//! Copia autocontenida. Verificar el archivo en un espacio privado antes de publicarlo.
use super::*;
use sha2::{Digest, Sha256};
use std::{
    fs,
    io::{self, Read, Seek, Write},
    path::{Path, PathBuf},
};

const HEADER: &[u8] = b"UMF-ARCHIVE-1\n";
#[derive(Debug)]
pub enum ArchiveError {
    Io,
    Busy,
    Corrupt,
    Schema,
    Missing(String),
    Existing,
}
impl From<io::Error> for ArchiveError {
    fn from(_: io::Error) -> Self {
        Self::Io
    }
}
impl From<rusqlite::Error> for ArchiveError {
    fn from(_: rusqlite::Error) -> Self {
        Self::Corrupt
    }
}
type Checked<T> = std::result::Result<T, ArchiveError>;

struct Scratch(PathBuf);
impl Scratch {
    fn new(parent: &Path) -> Checked<Self> {
        let path = parent.join(format!(".umf-{}.partial", uuid::Uuid::new_v4()));
        let mut options = fs::DirBuilder::new();
        #[cfg(unix)]
        {
            use std::os::unix::fs::DirBuilderExt;
            options.mode(0o700);
        }
        options.create(&path)?;
        Ok(Self(path))
    }
}
impl Drop for Scratch {
    fn drop(&mut self) {
        let _ = fs::remove_dir_all(&self.0);
    }
}
fn publish(file: &Path, destination: &Path) -> Checked<()> {
    File::open(file)?.sync_all()?;
    fs::hard_link(file, destination).map_err(|e| {
        if e.kind() == io::ErrorKind::AlreadyExists {
            ArchiveError::Existing
        } else {
            ArchiveError::Io
        }
    })?;
    #[cfg(unix)]
    File::open(destination.parent().ok_or(ArchiveError::Io)?)?.sync_all()?;
    Ok(())
}
fn copy_bytes(mut src: File, dst: &mut File) -> Checked<[u8; 32]> {
    let mut buffer = vec![0; 128 * 1024];
    let mut hash = Sha256::new();
    loop {
        let size = src.read(&mut buffer)?;
        if size == 0 {
            break;
        }
        hash.update(&buffer[..size]);
        dst.write_all(&buffer[..size])?;
    }
    Ok(hash.finalize().into())
}
fn schema(db: &Connection) -> Checked<Vec<String>> {
    let mut stmt=db.prepare("SELECT sql FROM sqlite_schema WHERE sql IS NOT NULL AND name NOT LIKE 'sqlite_%' ORDER BY type,name")?;
    Ok(stmt
        .query_map([], |r| r.get(0))?
        .collect::<rusqlite::Result<_>>()?)
}
fn verify(path: &Path) -> Checked<Value> {
    let db = Connection::open_with_flags(path, rusqlite::OpenFlags::SQLITE_OPEN_READ_ONLY)?;
    db.execute_batch("PRAGMA trusted_schema=OFF; PRAGMA query_only=ON;")?;
    let mut reference = Connection::open_in_memory()?;
    let tx = reference.transaction()?;
    let version = db.query_row("PRAGMA user_version", [], |r| r.get::<_, i64>(0))?;
    if !matches!(version, 6..=9) {
        return Err(ArchiveError::Schema);
    }
    Store::migrate_until(&tx, 0, version).map_err(|_| ArchiveError::Schema)?;
    if schema(&db)? != schema(&tx)? {
        return Err(ArchiveError::Schema);
    }
    if db.query_row("PRAGMA integrity_check", [], |r| r.get::<_, String>(0))? != "ok"
        || db.prepare("PRAGMA foreign_key_check")?.exists([])?
        || Store::schema_version(&db).is_err()
    {
        return Err(ArchiveError::Corrupt);
    }
    let count = |sql: &str| db.query_row(sql, [], |r| r.get::<_, i64>(0));
    let mut figures = std::collections::HashSet::new();
    let mut stmt = db.prepare("SELECT notebook,id,substr(png,1,8) FROM figures")?;
    let mut rows = stmt.query([])?;
    while let Some(r) = rows.next()? {
        let id = r.get::<_, String>(1)?;
        if r.get::<_, Vec<u8>>(2)? != b"\x89PNG\r\n\x1a\n" {
            return Err(ArchiveError::Missing(id));
        }
        figures.insert((r.get::<_, String>(0)?, id));
    }
    let mut unused = figures.clone();
    // Inspeccionar también imágenes que solo aparecen en una revisión antigua.
    let mut stmt = db.prepare(
        "SELECT notebook,snapshot FROM revisions UNION ALL SELECT notebook,data FROM drafts",
    )?;
    let mut rows = stmt.query([])?;
    while let Some(r) = rows.next()? {
        let n = r.get::<_, String>(0)?;
        let text = r.get::<_, String>(1)?;
        if !text.contains("assetId") && !text.contains("image") && !text.contains("resource") {
            continue;
        }
        let doc: Value = serde_json::from_str(&text).map_err(|_| ArchiveError::Corrupt)?;
        for entry in super::figures::project_entries(&doc) {
            if entry["kind"] == "image" {
                let id = entry["assetId"]
                    .as_str()
                    .ok_or(ArchiveError::Corrupt)?
                    .to_owned();
                let key = (n.clone(), id);
                if !figures.contains(&key) {
                    return Err(ArchiveError::Missing(key.1));
                }
                unused.remove(&key);
            }
        }
        for section in doc["sections"].as_array().ok_or(ArchiveError::Corrupt)? {
            for block in section["blocks"].as_array().ok_or(ArchiveError::Corrupt)? {
                if block["type"] == "resource"
                    && matches!(block["content"]["kind"].as_str(), Some("audio" | "video"))
                {
                    let id = block["content"]["detail"]
                        .as_str()
                        .ok_or(ArchiveError::Corrupt)?;
                    if version < 7
                        || !db
                            .prepare("SELECT 1 FROM media WHERE notebook=? AND id=?")?
                            .exists([n.as_str(), id])?
                    {
                        return Err(ArchiveError::Corrupt);
                    }
                }
                if block["type"] == "image" {
                    let id = block["content"]["assetId"]
                        .as_str()
                        .ok_or(ArchiveError::Corrupt)?
                        .to_owned();
                    let key = (n.clone(), id);
                    if !figures.contains(&key) {
                        return Err(ArchiveError::Missing(key.1));
                    }
                    unused.remove(&key);
                }
            }
        }
    }
    Ok(
        json!({"notebooks":count("SELECT count(*) FROM notebooks")?,"revisions":count("SELECT count(*) FROM revisions")?,
       "figures":figures.len(),"unused":unused.len(),"drafts":count("SELECT count(*) FROM drafts")?,
       "attempts":count("SELECT count(*) FROM attempts")?,"contrasts":count("SELECT count(*) FROM contrasts")?,
       "relations":count("SELECT count(*) FROM relations")?}),
    )
}
impl Store {
    pub fn backup(&self, destination: &Path) -> Checked<Value> {
        let scratch = Scratch::new(destination.parent().ok_or(ArchiveError::Io)?)?;
        let sqlite = scratch.0.join("lab.sqlite");
        self.db
            .backup("main", &sqlite, None::<fn(rusqlite::backup::Progress)>)
            .map_err(|_| ArchiveError::Io)?;
        let info = verify(&sqlite)?;
        let path = scratch.0.join("archive");
        let mut options = File::options();
        #[cfg(unix)]
        {
            use std::os::unix::fs::OpenOptionsExt;
            options.mode(0o600);
        }
        let mut out = options.create_new(true).write(true).open(&path)?;
        out.write_all(HEADER)?;
        out.write_all(&[0; 32])?;
        let digest = copy_bytes(File::open(sqlite)?, &mut out)?;
        out.seek(io::SeekFrom::Start(HEADER.len() as u64))?;
        out.write_all(&digest)?;
        out.sync_all()?;
        drop(out);
        publish(&path, destination)?;
        Ok(info)
    }
    pub fn restore_backup(archive: &Path, empty: &Path) -> Checked<Value> {
        if !archive.symlink_metadata()?.is_file() {
            return Err(ArchiveError::Corrupt);
        }
        if empty.read_dir()?.next().is_some() {
            return Err(ArchiveError::Existing);
        }
        let mut input = File::open(archive)?;
        let mut header = [0; HEADER.len()];
        let mut digest = [0; 32];
        input
            .read_exact(&mut header)
            .and_then(|_| input.read_exact(&mut digest))
            .map_err(|_| ArchiveError::Corrupt)?;
        if header != HEADER {
            return Err(ArchiveError::Schema);
        }
        let scratch = Scratch::new(empty)?;
        let path = scratch.0.join("lab.sqlite");
        let mut dest = File::create_new(&path)?;
        if digest != copy_bytes(input, &mut dest)? {
            return Err(ArchiveError::Corrupt);
        }
        dest.sync_all()?;
        drop(dest);
        let summary = verify(&path)?;
        publish(&path, &empty.join("lab.sqlite"))?;
        Ok(summary)
    }
}
