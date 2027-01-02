#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

mod archive;
mod book;
use base64::{Engine, engine::general_purpose::STANDARD};
use book::project;
use serde_json::Value;
use tauri::Manager;
use umf_application::{Lab, error};

struct Backend(Result<Lab, Value>);

impl Backend {
    fn lab(&self) -> Result<Lab, String> {
        self.0
            .clone()
            .map_err(|_| "Abre el espacio antes de continuar.".into())
    }
}

#[tauri::command]
async fn put_figure(
    backend: tauri::State<'_, Backend>,
    notebook_id: String,
    data: String,
) -> Result<String, String> {
    let lab = backend.lab()?;
    tauri::async_runtime::spawn_blocking(move || {
        if data.len() > 11184812 {
            return Err("La imagen supera 8 MiB.".into());
        }
        let bytes = STANDARD.decode(data).map_err(|_| "Imagen ilegible.")?;
        lab.store_figure(&notebook_id, &bytes).map_err(|_| {
            "No se pudo guardar la imagen. Comprueba el tamaño y el espacio disponible.".into()
        })
    })
    .await
    .map_err(|_| "No se pudo preparar la figura.")?
}

#[tauri::command]
async fn read_figure(
    backend: tauri::State<'_, Backend>,
    notebook_id: String,
    asset_id: String,
) -> Result<String, String> {
    let lab = backend.lab()?;
    tauri::async_runtime::spawn_blocking(move || {
        lab.figure(&notebook_id, &asset_id)
            .map(|v| STANDARD.encode(v))
            .map_err(|_| "No se encontró la figura en el cuaderno.".into())
    })
    .await
    .map_err(|_| "No se pudo leer la figura.")?
}

#[tauri::command]
async fn put_media(
    backend: tauri::State<'_, Backend>,
    notebook_id: String,
    mime: String,
    data: String,
) -> Result<String, String> {
    let lab = backend.lab()?;
    tauri::async_runtime::spawn_blocking(move || {
        if data.len() > 44739244 {
            return Err("El archivo supera 32 MiB.".to_owned());
        }
        let bytes = STANDARD
            .decode(data)
            .map_err(|_| "El archivo no se pudo leer.")?;
        lab.store_media(&notebook_id, &mime, &bytes)
            .map_err(|_| "Comprueba el formato y el tamaño del medio.".to_owned())
    })
    .await
    .map_err(|_| "No se pudo guardar el medio.")?
}
#[tauri::command]
async fn read_media(
    backend: tauri::State<'_, Backend>,
    notebook_id: String,
    asset_id: String,
) -> Result<Value, String> {
    let lab = backend.lab()?;
    tauri::async_runtime::spawn_blocking(move || {
        let (mime, data) = lab
            .media(&notebook_id, &asset_id)
            .map_err(|_| "Falta el archivo multimedia.")?;
        Ok(serde_json::json!({"mime":mime,"data":STANDARD.encode(data)}))
    })
    .await
    .map_err(|_| "No se pudo leer el medio.")?
}

// La vista no elige una ruta ni puede reemplazar un archivo existente.
#[tauri::command]
async fn save_markdown(
    app: tauri::AppHandle,
    backend: tauri::State<'_, Backend>,
    markdown: String,
) -> Result<String, String> {
    if backend.0.is_err() || markdown.is_empty() || markdown.len() > 16 * 1024 * 1024 {
        return Err("Revisa el espacio y el tamaño del documento (máximo 16 MiB).".into());
    }
    let folder = downloads(&app)?;
    tauri::async_runtime::spawn_blocking(move || write_file(&folder, markdown.as_bytes(), "md"))
        .await
        .map_err(|_| "No se pudo terminar la exportación.")?
        .map_err(|_| {
            "No se pudo guardar el archivo Markdown. Revisa los permisos y el espacio disponible."
                .into()
        })
}

fn downloads(app: &tauri::AppHandle) -> Result<std::path::PathBuf, String> {
    #[cfg(feature = "native-test")]
    let folder = app.path().app_data_dir().map(|p| p.join("exports"));
    #[cfg(not(feature = "native-test"))]
    let folder = app
        .path()
        .download_dir()
        .or_else(|_| app.path().home_dir().map(|p| p.join("Downloads")));
    folder.map_err(|_| "No se encontró el directorio de descargas.".into())
}
fn write_file(folder: &std::path::Path, data: &[u8], ext: &str) -> std::io::Result<String> {
    use std::{fs, io::Write};
    fs::create_dir_all(folder)?;
    let name = format!("U-MindFlow-{}", uuid::Uuid::new_v4());
    let stage = folder.join(format!(".{name}.partial"));
    let destination = folder.join(format!("{name}.{ext}"));
    let mut file = fs::File::create_new(&stage)?;
    let result = (|| {
        file.write_all(data)?;
        file.sync_all()?;
        fs::hard_link(&stage, &destination)?;
        Ok(destination.to_string_lossy().into_owned())
    })();
    let _ = fs::remove_file(stage);
    result
}

#[tauri::command]
async fn exchange(
    backend: tauri::State<'_, Backend>,
    operation: String,
    request: Value,
) -> Result<Value, String> {
    let lab = match &backend.0 {
        Ok(lab) => lab.clone(),
        Err(e) => return Ok(e.clone()),
    };
    tauri::async_runtime::spawn_blocking(move || lab.invoke(&operation, request))
        .await
        .map_err(|_| "El núcleo no pudo responder".to_owned())
}

#[cfg(feature = "native-test")]
#[tauri::command]
fn report(app: tauri::AppHandle, line: String) {
    println!("B00 {line}");
    if line == "NARROW" && std::env::var_os("UMF_WORKBENCH").is_some() {
        app.get_webview_window("main")
            .unwrap()
            .set_size(tauri::LogicalSize::new(760.0, 520.0))
            .unwrap();
    }
    if line == "CLOSE" {
        app.get_webview_window("main").unwrap().close().unwrap();
    }
    if line.starts_with("PASS") {
        app.exit(0)
    }
    if line.starts_with("FAIL") {
        app.exit(1)
    }
}

fn main() {
    let builder = tauri::Builder::default().setup(|app| {
        let dir = app.path().app_data_dir()?;
        #[cfg(feature = "native-test")]
        assert!(
            dir.starts_with(std::env::temp_dir()) && dir.join("shelves-v3/synthetic").is_file(),
            "Usar el ejecutor de pruebas aislado"
        );
        let backend = if let Some(id) = archive::selected() {
            let path =
                archive::recovered(&dir.join("recovered"), &id).ok_or("Copia inexistente")?;
            app.get_webview_window("main")
                .ok_or("Ventana inexistente")?
                .set_title(&format!("U-MindFlow · Copia {}", &id[..8]))?;
            Lab::open(&path)
        } else {
            Lab::open_directory(&dir)
        }
        .map_err(error);
        app.manage(Backend(backend));
        app.manage(book::Cache::default());
        app.manage(project::Proof::default());
        Ok(())
    });
    #[cfg(not(feature = "native-test"))]
    let builder = builder.invoke_handler(tauri::generate_handler![
        archive::save_archive,
        archive::restore_archive,
        archive::archive_catalog,
        archive::open_copy,
        put_media,
        read_media,
        project::export_sources,
        project::preview_sources,
        project::source_page,
        project::source_pdf,
        project::close_sources,
        book::compile_book,
        book::save_book,
        book::book_page,
        book::close_book,
        exchange,
        save_markdown,
        put_figure,
        read_figure
    ]);
    #[cfg(feature = "native-test")]
    let builder = builder
        .invoke_handler(tauri::generate_handler![
            archive::save_archive,
            archive::restore_archive,
            archive::archive_catalog,
            archive::open_copy,
            put_media,
            read_media,
            project::export_sources,
            project::preview_sources,
            project::source_page,
            project::source_pdf,
            project::close_sources,
            book::compile_book,
            book::save_book,
            book::book_page,
            book::close_book,
            exchange,
            save_markdown,
            put_figure,
            read_figure,
            report
        ])
        .on_page_load(|view, event| {
            if event.event() == tauri::webview::PageLoadEvent::Finished {
                view.eval(if std::env::var_os("UMF_WORKBENCH").is_some() {
                    view.window()
                        .set_size(tauri::LogicalSize::new(1536.0, 1024.0))
                        .unwrap();
                    if std::env::var_os("UMF_COMPOSER").is_some() {
                        include_str!("../../../../tests/composer.js")
                    } else {
                        include_str!("../../../../tests/workbench.js")
                    }
                } else if std::env::var_os("UMF_SCALE").is_some() {
                    include_str!("../../../../tests/scale.js")
                } else if std::env::var_os("UMF_FOLDERS").is_some() {
                    include_str!("../../../../tests/folders.js")
                } else if std::env::var_os("UMF_LIBRARY").is_some() {
                    include_str!("../../../../tests/library.js")
                } else if std::env::var_os("UMF_WRITER").is_some() {
                    include_str!("../../../../tests/writer.js")
                } else {
                    include_str!("../../../../tests/native.js")
                })
                .unwrap();
            }
        });
    builder
        .run(tauri::generate_context!())
        .expect("No se pudo iniciar U-MindFlow");
}
