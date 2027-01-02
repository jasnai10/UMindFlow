use super::*;
use serde::{Deserialize, Serialize};
use std::{
    fs,
    path::{Path, PathBuf},
    process::{Command, Stdio},
    sync::Mutex,
    time::{Duration, Instant},
};

type Output<T> = Result<T, String>;
const LAYOUT: &str = include_str!("book.typ");
const IO: &str = "No se pudo preparar el libro. Comprueba el espacio y los permisos.";

#[derive(Deserialize, Serialize)]
pub struct Publication {
    cover: bool,
    outline: bool,
    title: String,
    author: String,
    subtitle: String,
    summary: String,
    rows: Vec<Row>,
    #[serde(default)]
    header: String,
    #[serde(default)]
    footer: String,
    #[serde(default)]
    columns: Option<u8>,
}
#[derive(Deserialize, Serialize)]
struct Row {
    #[serde(default, skip_serializing_if = "Option::is_none")]
    style: Option<LineStyle>,
    kind: String,
    label: String,
    depth: usize,
    asset: String,
    spans: Vec<Span>,
}
#[derive(Deserialize, Serialize)]
struct LineStyle {
    #[serde(default, skip_serializing_if = "Option::is_none")]
    columns: Option<u8>,
    align: String,
    spacing: f64,
    indent: u8,
}
#[derive(Deserialize, Serialize)]
struct Span {
    style: String,
    #[serde(default)]
    color: Option<String>,
    #[serde(default)]
    size: Option<u8>,
    #[serde(default)]
    underline: bool,
    text: String,
    #[serde(default, skip_serializing)]
    math: String,
    #[serde(skip_deserializing)]
    index: usize,
}

#[derive(Default)]
pub struct Cache(Mutex<Option<Edition>>);
struct Edition {
    folder: PathBuf,
    token: String,
    pages: u32,
}
impl Drop for Edition {
    fn drop(&mut self) {
        let _ = fs::remove_dir_all(&self.folder);
    }
}
impl Edition {
    fn new() -> Output<Self> {
        let token = uuid::Uuid::new_v4().to_string();
        let folder = std::env::temp_dir().join(format!("umf-edition-{token}"));
        let mut builder = fs::DirBuilder::new();
        #[cfg(unix)]
        {
            use std::os::unix::fs::DirBuilderExt;
            builder.mode(0o700);
        }
        builder.create(&folder).map_err(|_| IO)?;
        Ok(Self {
            folder,
            token,
            pages: 0,
        })
    }
    fn run(&self, program: &Path, args: &[&str]) -> Output<bool> {
        let file = |name| fs::File::create(self.folder.join(name)).map_err(|_| IO.to_owned());
        let missing = "Se requieren Typst y Poppler (pdfinfo y pdftoppm) en este equipo para componer el libro.";
        let mut command = Command::new(program);
        if args.first() == Some(&"compile") {
            project::restrict(&mut command)?;
        }
        let mut child = command
            .current_dir(&self.folder)
            .env_clear()
            .env("HOME", &self.folder)
            .args(args)
            .stdin(Stdio::null())
            .stderr(file("diagnostics")?)
            .stdout(file("output")?)
            .spawn()
            .map_err(|_| missing)?;
        let now = Instant::now();
        loop {
            if let Ok(Some(status)) = child.try_wait() {
                return Ok(status.success());
            }
            if now.elapsed() > Duration::from_secs(25) {
                let _ = child.kill();
                let _ = child.wait();
                return Err(
                    "La composición tardó demasiado. Revisa las figuras y las fórmulas.".into(),
                );
            }
            std::thread::sleep(Duration::from_millis(20))
        }
    }
    fn write(&self, name: &str, data: impl AsRef<[u8]>) -> Output<()> {
        fs::write(self.folder.join(name), data).map_err(|_| IO.to_owned())
    }
    fn compile(
        &mut self,
        lab: &Lab,
        typst: &Path,
        n: &str,
        mut book: Publication,
    ) -> Output<Vec<String>> {
        let mut equations = Vec::new();
        let mut origins = Vec::new();
        let mut warnings = Vec::new();
        let mut positions = Vec::new();
        let mut number = String::new();
        let mut images = 0;
        let mut bytes = 0;
        if book.rows.is_empty() || book.rows.len() > 30000 {
            return Err("Revisa el tamaño del cuaderno.".into());
        }
        self.write("book.typ", LAYOUT)?;
        for (row_number, row) in book.rows.iter_mut().enumerate() {
            if row.kind == "section" {
                number.clone_from(&row.label);
            }
            if row.kind == "image" {
                images += 1;
                let png = lab
                    .figure(n, &row.asset)
                    .map_err(|_| format!("Falta la figura {images} de «{number}»."))?;
                bytes += png.len();
                if bytes > 192 * 1024 * 1024 {
                    return Err("La edición supera 192 MiB en figuras.".into());
                }
                row.asset = format!("figure-{images}.png");
                self.write(&row.asset, png)?;
            } else {
                row.asset.clear();
            }
            for (span_number, span) in row.spans.iter_mut().enumerate() {
                if span.style != "math" {
                    continue;
                }
                span.index = equations.len();
                positions.push((row_number, span_number));
                origins.push(format!(
                    "«{}» · {}. Se muestra la fuente.",
                    number,
                    span.text.chars().take(65).collect::<String>()
                ));
                if let Some(source) = formula(&span.math, row.kind == "equation") {
                    equations.push(source)
                } else {
                    warnings.push(origins[span.index].clone());
                    equations.push(literal(positions[span.index]))
                }
            }
        }
        let data = serde_json::to_vec_pretty(&book).map_err(|_| IO)?;
        if data.len() > 32 * 1024 * 1024 {
            return Err("El texto del libro supera 32 MiB.".into());
        }
        self.write("data.json", data)?;
        let mut complete = false;
        for _ in 0..3 {
            let joined = equations
                .iter()
                .map(|v| format!("{v},\n"))
                .collect::<String>();
            self.write("equations.typ", format!("#let equations = (\n{joined})\n"))?;
            if self.run(
                typst,
                &[
                    "compile",
                    "--root",
                    ".",
                    "--ignore-system-fonts",
                    "--pdf-standard",
                    "2.0",
                    "--jobs",
                    "2",
                    "--diagnostic-format",
                    "short",
                    "book.typ",
                    "book.pdf",
                ],
            )? {
                complete = true;
                break;
            }
            let diagnostics =
                fs::read_to_string(self.folder.join("diagnostics")).map_err(|_| IO)?;
            let mut repaired = false;
            for line in diagnostics.lines().filter(|l| l.contains("error:")) {
                if let Some(index) = line
                    .strip_prefix("equations.typ:")
                    .and_then(|s| s.split(':').next())
                    .and_then(|s| s.parse::<usize>().ok())
                    .and_then(|i| i.checked_sub(2))
                    && let Some(expr) = equations.get_mut(index)
                    && expr.starts_with('$')
                {
                    *expr = literal(positions[index]);
                    warnings.push(origins[index].clone());
                    repaired = true;
                }
            }
            if !repaired {
                break;
            }
        }
        if !complete {
            return Err("Typst no pudo componer la edición. Revisa la sintaxis matemática y la instalación de Typst.".into());
        }
        self.count_pages()?;
        Ok(warnings)
    }
    fn count_pages(&mut self) -> Output<()> {
        if !self.run(Path::new("/usr/bin/pdfinfo"), &["book.pdf"])? {
            return Err(IO.into());
        }
        self.pages = fs::read_to_string(self.folder.join("output"))
            .map_err(|_| IO)?
            .lines()
            .find_map(|s| s.strip_prefix("Pages:")?.trim().parse().ok())
            .filter(|&n| n > 0)
            .ok_or(IO)?;
        Ok(())
    }
    fn render(&self, page: u32) -> Output<String> {
        if !(1..=self.pages).contains(&page) {
            return Err("Página fuera del libro.".into());
        }
        let p = page.to_string();
        if !self.run(
            Path::new("/usr/bin/pdftoppm"),
            &[
                "-singlefile",
                "-scale-to",
                "1480",
                "-f",
                &p,
                "-l",
                &p,
                "-png",
                "book.pdf",
                "page",
            ],
        )? {
            return Err("No se pudo leer la página.".into());
        }
        Ok(STANDARD.encode(fs::read(self.folder.join("page.png")).map_err(|_| IO)?))
    }
    fn export(&self, folder: &Path, source: bool) -> Output<String> {
        if !source {
            let data = fs::read(self.folder.join("book.pdf")).map_err(|_| IO)?;
            return write_file(folder, &data, "pdf").map_err(|_| IO.to_owned());
        }
        fs::create_dir_all(folder).map_err(|_| IO)?;
        let dest = folder.join(format!("U-MindFlow-{}", uuid::Uuid::new_v4()));
        fs::create_dir(&dest).map_err(|_| IO)?;
        for item in fs::read_dir(&self.folder).map_err(|_| IO)? {
            let item = item.map_err(|_| IO)?;
            let name = item.file_name();
            let text = name.to_string_lossy();
            if matches!(text.as_ref(), "book.typ" | "data.json" | "equations.typ")
                || text.starts_with("figure-")
            {
                let mut from = fs::File::open(item.path()).map_err(|_| IO)?;
                let mut to = fs::File::create_new(dest.join(&name)).map_err(|_| IO)?;
                std::io::copy(&mut from, &mut to).map_err(|_| IO)?;
            }
        }
        Ok(dest.join("book.typ").to_string_lossy().into_owned())
    }
}

// El único fragmento generado fuera de los datos es una expresión matemática
// de una línea. No se admiten escapes, código, comentarios ni cierres de modo.
fn formula(math: &str, display: bool) -> Option<String> {
    let value = math.trim();
    if value.is_empty()
        || value.len() > 8192
        || value.contains(['#', '$', '\\', '@', '\x60', '"', '[', ']', '{', '}'])
        || value.chars().any(char::is_control)
        || ["//", "/*", "*/"].iter().any(|s| value.contains(s))
    {
        return None;
    }
    let pad = if display { " " } else { "" };
    Some(format!("${pad}{value}{pad}$"))
}
fn literal((i, j): (usize, usize)) -> String {
    format!("text(fill: rgb(\"#903717\"), json(\"data.json\").rows.at({i}).spans.at({j}).text)")
}
fn with_edition<T>(
    app: &tauri::AppHandle,
    token: &str,
    work: impl FnOnce(&Edition) -> Output<T>,
) -> Output<T> {
    let cache = app.state::<Cache>();
    let guard = cache.0.lock().map_err(|_| IO)?;
    work(
        guard
            .as_ref()
            .filter(|e| e.token == token)
            .ok_or("Vuelve a generar la edición.")?,
    )
}
#[path = "project.rs"]
pub mod project;
fn compiler(app: &tauri::AppHandle) -> Output<PathBuf> {
    let local = app
        .path()
        .home_dir()
        .map_err(|_| IO)?
        .join(".local/bin/typst");
    let typst = [
        PathBuf::from("/usr/bin/typst"),
        PathBuf::from("/usr/local/bin/typst"),
        local,
    ]
    .into_iter()
    .find(|p| p.is_file())
    .ok_or("Instala Typst para usar el modo libro en este equipo.")?;
    Ok(typst)
}
#[tauri::command]
pub async fn compile_book(
    app: tauri::AppHandle,
    notebook_id: String,
    book: Publication,
) -> Output<Value> {
    let lab = app.state::<Backend>().lab()?;
    let typst = compiler(&app)?;
    tauri::async_runtime::spawn_blocking(move || {
        let mut edition = Edition::new()?;
        let warnings = edition.compile(&lab, &typst, &notebook_id, book)?;
        let result =
            serde_json::json!({"token":edition.token,"pages":edition.pages,"warnings":warnings});
        *app.state::<Cache>().0.lock().map_err(|_| IO)? = Some(edition);
        Ok(result)
    })
    .await
    .map_err(|_| IO)?
}
#[tauri::command]
pub async fn book_page(app: tauri::AppHandle, token: String, page: u32) -> Output<String> {
    tauri::async_runtime::spawn_blocking(move || {
        with_edition(&app, &token, |edition| edition.render(page))
    })
    .await
    .map_err(|_| IO)?
}
#[tauri::command]
pub async fn save_book(app: tauri::AppHandle, token: String, source: bool) -> Output<String> {
    let folder = downloads(&app)?;
    tauri::async_runtime::spawn_blocking(move || {
        with_edition(&app, &token, |edition| edition.export(&folder, source))
    })
    .await
    .map_err(|_| IO)?
}
#[tauri::command]
pub fn close_book(cache: tauri::State<'_, Cache>, token: String) {
    if let Ok(mut entry) = cache.0.lock()
        && entry.as_ref().is_some_and(|e| e.token == token)
    {
        entry.take();
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn restrict_math() {
        for value in [
            "$ #read(\"file\") $",
            "a #include",
            "x/*",
            "a//",
            "x\\",
            "y\nz",
            "\x60",
            "@x",
            "x\"",
            "x]",
        ] {
            assert!(formula(value, true).is_none())
        }
        assert_eq!(
            formula("arrow(E) = -nabla V", true).unwrap(),
            "$ arrow(E) = -nabla V $"
        )
    }
}
