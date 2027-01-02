use super::*;
pub use umf_storage::ArchiveError;
impl Lab {
    pub fn backup(&self, path: &Path) -> std::result::Result<Value, ArchiveError> {
        let session = self.0.lock().map_err(|_| ArchiveError::Busy)?;
        if !session.authorized {
            return Err(ArchiveError::Busy);
        }
        session.db.backup(path)
    }
    pub fn restore_backup(
        source: &Path,
        directory: &Path,
    ) -> std::result::Result<Value, ArchiveError> {
        Store::restore_backup(source, directory)
    }
}
