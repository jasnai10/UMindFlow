//! Solo se materializan rutas relativas validadas en una raíz privada.
use super::*;

#[derive(Default)]
pub struct Proof(Mutex<Option<Edition>>);

#[derive(Deserialize)]
#[serde(deny_unknown_fields)]
pub struct Files {
    format: String,
    main: String,
    entries: Vec<umf_application::ProjectEntry>,
    images: Vec<String>,
    media: Vec<String>,
}

impl Files {
    fn extension(&self) -> Output<&'static str> {
        match self.format.as_str() {
            "typst" => Ok("typ"),
            "markdown" => Ok("md"),
            "latex" => Ok("tex"),
            _ => Err("Perfil desconocido.".into()),
        }
    }
    fn prepare(&self, lab: &Lab, n: &str, export: bool) -> Output<Edition> {
        let ext = self.extension()?;
        if self.main.len() > 32 * 1024 * 1024 || self.images.len() + self.media.len() > 10000 {
            return Err("Proyecto demasiado grande.".into());
        }
        if !umf_application::valid_project(&self.entries) {
            return Err("Revisa los nombres y el tamaño de los archivos.".into());
        }
        let edition = Edition::new()?;
        edition.write(&format!("main.{ext}"), &self.main)?;
        for entry in self.entries.iter().filter(|e| e.kind == "folder") {
            fs::create_dir_all(edition.folder.join(&entry.path)).map_err(|_| IO)?;
        }
        for entry in self.entries.iter().filter(|e| e.kind == "file") {
            edition.write(&entry.path, &entry.text)?;
        }
        let mut total = 0;
        let mut asset = |name: String, bytes: Vec<u8>| {
            total += bytes.len();
            if total > 256 * 1024 * 1024 {
                return Err("El conjunto de recursos supera los 256 MiB.".into());
            }
            edition.write(&name, bytes)
        };
        for entry in &self.entries {
            if let Some(id) = &entry.asset_id {
                asset(
                    entry.path.clone(),
                    lab.figure(n, id)
                        .map_err(|_| "Falta una imagen del proyecto.")?,
                )?;
            }
        }
        for (i, id) in self.images.iter().enumerate() {
            asset(
                format!("figure-{}.png", i + 1),
                lab.figure(n, id)
                    .map_err(|_| "Falta una figura del cuaderno.")?,
            )?;
        }
        if export {
            for (i, id) in self.media.iter().enumerate() {
                let (mime, data) = lab
                    .media(n, id)
                    .map_err(|_| "Falta un medio del cuaderno.")?;
                let ext = match mime.as_str() {
                    "video/mp4" | "audio/mp4" => "mp4",
                    "audio/wav" => "wav",
                    "audio/mpeg" => "mp3",
                    "audio/ogg" | "video/ogg" => "ogg",
                    "audio/webm" | "video/webm" => "webm",
                    _ => return Err("Medio desconocido.".into()),
                };
                asset(format!("media-{}.{}", i + 1, ext), data)?;
            }
        }
        Ok(edition)
    }
}

// El compilador trabaja sin red, con raíz privada, límites de recursos y plazo de ejecución.
#[cfg(target_os = "linux")]
pub(super) fn restrict(command: &mut Command) -> Output<()> {
    use std::os::unix::process::CommandExt;
    // SAFETY: solo llamadas al sistema con datos de pila después de fork. El filtro se
    // instala en el hijo antes de exec y se hereda en sus hilos. No afecta al escritorio.
    unsafe {
        command.pre_exec(|| {
            let mut rules = [
                libc::sock_filter {
                    code: (libc::BPF_LD | libc::BPF_W | libc::BPF_ABS) as u16,
                    jt: 0,
                    jf: 0,
                    k: 0,
                },
                libc::sock_filter {
                    code: (libc::BPF_JMP | libc::BPF_JEQ | libc::BPF_K) as u16,
                    jt: 0,
                    jf: 1,
                    k: libc::SYS_socket as u32,
                },
                libc::sock_filter {
                    code: libc::BPF_RET as u16,
                    jt: 0,
                    jf: 0,
                    k: libc::SECCOMP_RET_ERRNO | libc::EACCES as u32,
                },
                libc::sock_filter {
                    code: libc::BPF_RET as u16,
                    jt: 0,
                    jf: 0,
                    k: libc::SECCOMP_RET_ALLOW,
                },
            ];
            let policy = libc::sock_fprog {
                len: rules.len() as u16,
                filter: rules.as_mut_ptr(),
            };
            if libc::prctl(libc::PR_SET_NO_NEW_PRIVS, 1, 0, 0, 0) != 0
                || libc::prctl(libc::PR_SET_SECCOMP, libc::SECCOMP_MODE_FILTER, &policy) != 0
            {
                return Err(std::io::Error::last_os_error());
            }
            for (resource, limit) in [
                (libc::RLIMIT_AS, 2147483648),
                (libc::RLIMIT_FSIZE, 268435456),
            ] {
                if libc::setrlimit(
                    resource,
                    &libc::rlimit {
                        rlim_cur: limit,
                        rlim_max: limit,
                    },
                ) != 0
                {
                    return Err(std::io::Error::last_os_error());
                }
            }
            Ok(())
        });
    }
    Ok(())
}

#[cfg(not(target_os = "linux"))]
pub(super) fn restrict(_command: &mut Command) -> Output<()> {
    Err("La compilación aislada requiere Linux.".into())
}

#[tauri::command]
pub async fn export_sources(
    app: tauri::AppHandle,
    notebook_id: String,
    files: Files,
) -> Output<String> {
    let lab = app.state::<Backend>().lab()?;
    let folder = downloads(&app)?;
    tauri::async_runtime::spawn_blocking(move || {
        let edition = files.prepare(&lab, &notebook_id, true)?;
        fs::create_dir_all(&folder).map_err(|_| IO)?;
        let dest = folder.join(format!("U-MindFlow-{}", edition.token));
        fs::create_dir(&dest).map_err(|_| IO)?;
        fn copy(from: &Path, to: &Path) -> Output<()> {
            for entry in fs::read_dir(from).map_err(|_| IO)? {
                let item = entry.map_err(|_| IO)?;
                if item.file_type().map_err(|_| IO)?.is_dir() {
                    let child = to.join(item.file_name());
                    fs::create_dir(&child).map_err(|_| IO)?;
                    copy(&item.path(), &child)?;
                } else if item.file_type().map_err(|_| IO)?.is_file() {
                    fs::copy(item.path(), to.join(item.file_name())).map_err(|_| IO)?;
                }
            }
            Ok(())
        }
        copy(&edition.folder, &dest)?;
        Ok(dest.display().to_string())
    })
    .await
    .map_err(|_| IO)?
}

#[tauri::command]
pub async fn preview_sources(
    app: tauri::AppHandle,
    notebook_id: String,
    files: Files,
) -> Output<Value> {
    if files.format != "typst" {
        return Err("El perfil no utiliza Typst.".into());
    }
    let lab = app.state::<Backend>().lab()?;
    let typst = compiler(&app)?;
    tauri::async_runtime::spawn_blocking(move || {
        let mut slot = app.state::<Proof>().inner().0.lock().map_err(|_| IO)?;
        let mut edition = files.prepare(&lab, &notebook_id, false)?;
        let mut args = vec!["compile", "--root", ".", "--ignore-system-fonts"];
        // Usar las familias del editor cuando están instaladas en el sistema.
        // No buscar fuentes del perfil personal ni cambiar la raíz del proyecto.
        for family in [
            "/usr/share/fonts/truetype/noto",
            "/usr/share/fonts/truetype/lato",
            "/usr/share/fonts/truetype/dejavu",
        ] {
            if Path::new(family).is_dir() {
                args.extend(["--font-path", family]);
            }
        }
        args.extend([
            "--jobs",
            "2",
            "--pdf-standard",
            "2.0",
            "--diagnostic-format",
            "short",
            "main.typ",
            "book.pdf",
        ]);
        if !edition.run(&typst, &args)? {
            let data = fs::read_to_string(edition.folder.join("diagnostics")).unwrap_or_default();
            let message = data
                .lines()
                .filter(|s| s.contains("error:"))
                .take(3)
                .collect::<Vec<_>>()
                .join("\n");
            return Err(if message.is_empty() {
                "Typst no pudo componer el documento. Revisa su tamaño y sintaxis.".to_string()
            } else {
                message.chars().take(640).collect()
            });
        }
        edition.count_pages()?;
        let result = serde_json::json!({"token":edition.token,"pages":edition.pages});
        *slot = Some(edition);
        Ok(result)
    })
    .await
    .map_err(|_| IO)?
}

#[tauri::command]
pub async fn source_page(app: tauri::AppHandle, token: String, page: u32) -> Output<String> {
    tauri::async_runtime::spawn_blocking(move || {
        app.state::<Proof>()
            .0
            .lock()
            .map_err(|_| IO)?
            .as_ref()
            .filter(|e| e.token == token)
            .ok_or("Vista caducada.")?
            .render(page)
    })
    .await
    .map_err(|_| IO)?
}
#[tauri::command]
pub async fn source_pdf(app: tauri::AppHandle, token: String) -> Output<String> {
    let folder = downloads(&app)?;
    tauri::async_runtime::spawn_blocking(move || {
        app.state::<Proof>()
            .0
            .lock()
            .map_err(|_| IO)?
            .as_ref()
            .filter(|e| e.token == token)
            .ok_or("Actualiza la vista antes de exportar.")?
            .export(&folder, false)
    })
    .await
    .map_err(|_| IO)?
}
#[tauri::command]
pub async fn close_sources(app: tauri::AppHandle, token: String) {
    let _ = tauri::async_runtime::spawn_blocking(move || {
        if let Ok(mut slot) = app.state::<Proof>().0.lock()
            && slot.as_ref().is_some_and(|e| e.token == token)
        {
            slot.take();
        }
    })
    .await;
}
