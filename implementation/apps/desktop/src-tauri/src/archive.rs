//! El cliente usa identificadores, nunca rutas del sistema.
use super::*;
use serde_json::json;
use std::{
    fs,
    path::{Path, PathBuf},
    time::UNIX_EPOCH,
};
use umf_application::ArchiveError;
use uuid::Uuid;

fn explain(error: ArchiveError) -> String {
    match error {
        ArchiveError::Missing(id) => {
            format!("Falta la figura {id} o está dañada. El espacio original sigue intacto.")
        }
        ArchiveError::Io => {
            "No se pudo leer o escribir la copia. Revisa los permisos y el espacio libre.".into()
        }
        ArchiveError::Busy => "El espacio no está disponible para copiar.".into(),
        ArchiveError::Corrupt => "Copia incompleta o dañada. No se abrió el archivo.".into(),
        ArchiveError::Schema => "Esta versión no reconoce el formato de la copia.".into(),
        ArchiveError::Existing => "El destino ya contiene datos. No se ha sobrescrito nada.".into(),
    }
}
fn archive_name(id: Uuid) -> String {
    format!("U-MindFlow-{id}.umf")
}
fn root(app: &tauri::AppHandle) -> Result<PathBuf, String> {
    app.path()
        .app_data_dir()
        .map(|p| p.join("recovered"))
        .map_err(|_| "No se encontró el espacio local.".into())
}
pub fn selected() -> Option<String> {
    std::env::args_os().nth(1).and_then(|arg| {
        arg.to_str()?
            .strip_prefix("--recovered=")
            .map(str::to_owned)
    })
}
pub fn recovered(root: &Path, id: &str) -> Option<PathBuf> {
    let key = Uuid::parse_str(id).ok()?;
    let dir = root.join(key.to_string());
    let path = dir.join("lab.sqlite");
    if dir.symlink_metadata().ok()?.is_dir() && path.symlink_metadata().ok()?.is_file() {
        Some(path)
    } else {
        None
    }
}
fn inventory(folder: &Path, backup: bool) -> Result<Vec<Value>, String> {
    if !folder.exists() {
        return Ok(vec![]);
    }
    let mut items = Vec::new();
    for entry in fs::read_dir(folder)
        .map_err(|_| "No se pudo consultar la carpeta.")?
        .flatten()
    {
        let Ok(name) = entry.file_name().into_string() else {
            continue;
        };
        let name_id = if backup {
            name.strip_prefix("U-MindFlow-")
                .and_then(|x| x.strip_suffix(".umf"))
        } else {
            Some(name.as_str())
        };
        let Some(id) = name_id.and_then(|s| Uuid::parse_str(s).ok()) else {
            continue;
        };
        let path = if backup && archive_name(id) == name {
            entry.path()
        } else if !backup && let Some(path) = recovered(folder, &name) {
            path
        } else {
            continue;
        };
        let Ok(meta) = path.symlink_metadata() else {
            continue;
        };
        if !meta.is_file() {
            continue;
        }
        let time = meta
            .modified()
            .ok()
            .and_then(|m| m.duration_since(UNIX_EPOCH).ok())
            .map(|d| d.as_millis())
            .unwrap_or_default();
        items.push(json!({"id":id.to_string(),"bytes":meta.len(),"time":time}));
    }
    items.sort_by_key(|item| std::cmp::Reverse(item["time"].as_u64()));
    Ok(items)
}
#[tauri::command]
pub fn archive_catalog(app: tauri::AppHandle) -> Result<Value, String> {
    let folder = downloads(&app)?;
    Ok(
        json!({"backups":inventory(&folder,true)?,"copies":inventory(&root(&app)?,false)?,"active":selected(),"folder":folder}),
    )
}
#[tauri::command]
pub async fn save_archive(
    app: tauri::AppHandle,
    backend: tauri::State<'_, Backend>,
) -> Result<Value, String> {
    let lab = backend.lab()?;
    let folder = downloads(&app)?;
    tauri::async_runtime::spawn_blocking(move || {
        fs::create_dir_all(&folder).map_err(|_| explain(ArchiveError::Io))?;
        let path = folder.join(archive_name(Uuid::new_v4()));
        let mut info = lab.backup(&path).map_err(explain)?;
        info["path"] = json!(path);
        Ok(info)
    })
    .await
    .map_err(|_| "No se pudo completar la copia.")?
}
#[tauri::command]
pub async fn restore_archive(app: tauri::AppHandle, id: String) -> Result<Value, String> {
    let id = Uuid::parse_str(&id).map_err(|_| "Copia desconocida.")?;
    let folder = root(&app)?;
    let source = downloads(&app)?.join(archive_name(id));
    tauri::async_runtime::spawn_blocking(move || {
        let key = Uuid::new_v4().to_string();
        fs::create_dir_all(&folder).map_err(|_| explain(ArchiveError::Io))?;
        let target = folder.join(&key);
        let mut options = fs::DirBuilder::new();
        #[cfg(unix)]
        {
            use std::os::unix::fs::DirBuilderExt;
            options.mode(0o700);
        }
        options
            .create(&target)
            .map_err(|_| explain(ArchiveError::Io))?;
        match Lab::restore_backup(&source, &target) {
            Ok(mut info) => {
                info["id"] = json!(key);
                Ok(info)
            }
            Err(e) => {
                let _ = fs::remove_dir(&target);
                Err(explain(e))
            }
        }
    })
    .await
    .map_err(|_| "No se pudo terminar la recuperación.")?
}
#[tauri::command]
pub fn open_copy(app: tauri::AppHandle, id: String) -> Result<(), String> {
    let key = Uuid::parse_str(&id).map_err(|_| "Espacio desconocido.")?;
    if recovered(&root(&app)?, &key.to_string()).is_none() || selected().as_deref() == Some(&id) {
        return Err("No se puede abrir esta copia.".into());
    }
    let program = std::env::current_exe().map_err(|_| "No se encontró la aplicación.")?;
    let mut child = std::process::Command::new(program)
        .arg(format!("--recovered={key}"))
        .spawn()
        .map_err(|_| "No se pudo abrir la copia.")?;
    std::thread::spawn(move || {
        let _ = child.wait();
    });
    Ok(())
}
