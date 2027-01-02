//! Sesión local. Solo los intercambios validados alcanzan la unidad de trabajo.
use serde_json::{Value, json};
use std::{
    path::Path,
    sync::{Arc, Mutex},
    thread,
    time::{Duration, Instant},
};
use umf_contracts::validate;
use umf_domain::Snapshot;
pub use umf_domain::project::{ProjectEntry, valid_project};
use umf_storage::{Failure, Result, Store, Unit};
use uuid::Uuid;

fn id() -> String {
    Uuid::new_v4().to_string()
}
fn invalid() -> Failure {
    Failure::new("INVALID_INPUT", "request")
}
fn field<'a>(p: &'a Value, name: &str) -> Result<&'a str> {
    p[name].as_str().ok_or_else(invalid)
}

pub fn error(f: Failure) -> Value {
    let message = match f.code {
        "INVALID_INPUT" if f.stage == "folder_title" => {
            "Escribe un nombre de carpeta de hasta 240 caracteres."
        }
        "INVALID_STRUCTURE" if f.stage == "folder_cycle" => {
            "La carpeta no puede estar dentro de sí misma ni de una de sus subcarpetas."
        }
        "INVALID_STRUCTURE" if f.stage == "folder_name" => {
            "Ya hay una carpeta con ese nombre en este lugar."
        }
        "INVALID_STRUCTURE" if f.stage == "folder_content" => {
            "Mueve primero los cuadernos y las subcarpetas que contiene."
        }
        "ELEMENT_NOT_FOUND" if f.stage == "folder" => "La carpeta de destino ya no existe.",
        "REVISION_CONFLICT" if f.stage == "library" => {
            "La ubicación o el nombre cambiaron. Vuelve a abrir la biblioteca."
        }
        "ELEMENT_NOT_FOUND" if f.stage == "trash" => "El elemento ya no está en la papelera.",
        "REVISION_CONFLICT" if f.stage == "folder_content" => {
            "El contenido de la carpeta ha cambiado. Comprueba su contenido antes de eliminarla."
        }
        "INVALID_INPUT" if f.stage == "attempt" => {
            "Revisa el estado del intento y el contenido de la respuesta."
        }
        "INVALID_INPUT" if f.stage == "performed" => {
            "La fecha de la respuesta debe ser válida y anterior al registro."
        }
        "INVALID_INPUT" if f.stage == "attempt_limit" => {
            "Se alcanzó el límite de pasos. Finaliza este intento o inicia otro."
        }
        "REVISION_CONFLICT" if f.stage == "attempt" => {
            "Hay nuevos pasos guardados. Conserva tu respuesta y vuelve a abrir el intento."
        }
        "INVALID_INPUT" if f.stage == "unchanged" => {
            "Esta sección no cambió entre esas revisiones. Elige otro cambio."
        }
        "REVISION_CONFLICT" if f.stage == "impact" => {
            "La revisión, la ruta o la decisión cambió. Actualiza la consulta antes de decidir."
        }
        "OPERATION_CANCELLED" => "Consulta cancelada.",
        "INVALID_RELATION" if f.stage == "shared_section" => {
            "Esa sección ya tiene un elemento. Usa «Compartir existente»."
        }
        "INVALID_RELATION" => "Revisa los elementos y la colección. La relación puede existir ya.",
        "REVISION_CONFLICT" => "La revisión cambió. Conserva tu edición y revisa el historial.",
        "REQUEST_ID_REUSED" => "La solicitud ya corresponde a otra operación.",
        "ACCESS_DENIED" => "Espacio no autorizado o sin abrir.",
        "ELEMENT_NOT_FOUND" => "El elemento no pertenece a este cuaderno o no existe.",
        "INVALID_STRUCTURE" if f.stage == "dependencies" => {
            "Comprueba los cambios requeridos. Faltan dependencias o son incompatibles."
        }
        "INVALID_STRUCTURE" if f.stage == "missing_target" => {
            "El bloque ya no existe. Conserva el estado actual para ese cambio."
        }
        "INVALID_STRUCTURE" if f.stage == "no_change" => {
            "La selección deja el contenido igual. Ajusta el resultado o rechaza la propuesta."
        }
        "INVALID_INPUT" if f.stage == "decisions" => {
            "Decide una sola vez sobre cada cambio. Para descartar todos usa Rechazar propuesta."
        }
        "INVALID_INPUT" if f.stage == "proposal_status" => {
            "Esta propuesta ya se resolvió o aún no tiene respuesta."
        }
        "INVALID_STRUCTURE" => "Revisa la posición, el padre y las referencias del cambio.",
        "INCOMPATIBLE_SCHEMA" => "Versión incompatible. Se ha detenido la operación.",
        "DISK_SPACE_EXHAUSTED" => "No queda espacio en el disco.",
        "STORAGE_FAILURE" if f.stage == "workspace_busy" => {
            "Guarda los cambios y cierra las otras ventanas de U-MindFlow, incluida la versión anterior. Después vuelve a abrir la aplicación."
        }
        "STORAGE_FAILURE" if f.stage == "directory" => "No se pudo crear el espacio local.",
        "STORAGE_FAILURE" => "No se pudo completar la operación local.",
        _ if f.stage == "job_active" => "Ya hay una tarea activa.",
        _ => "La solicitud está incompleta o es inválida.",
    };
    json!({
        "status": "error",
        "error": {
            "code": f.code,
            "message": message,
            "retryable": matches!(f.code, "STORAGE_FAILURE" | "DISK_SPACE_EXHAUSTED"),
            "details": {"stage": f.stage}
        }
    })
}

#[derive(Clone)]
pub struct Lab(Arc<Mutex<Session>>, Arc<Mutex<Option<String>>>);
struct Session {
    db: Store,
    authorized: bool,
}

impl Lab {
    pub fn open_directory(root: &Path) -> Result<Self> {
        let dir = root.join("shelves-v3");
        let mut legacy = root.join("b00/lab.sqlite");
        for name in [
            "shelves-v2",
            "shelves",
            "folio",
            "library",
            "writer",
            "lab12",
            "lab09",
            "studio",
            "lab07",
            "lab05",
            "lab03",
        ] {
            let path = root.join(name).join("lab.sqlite");
            if path
                .try_exists()
                .map_err(|_| Failure::storage("legacy_open"))?
            {
                legacy = path;
                break;
            }
        }
        std::fs::create_dir_all(&dir).map_err(|_| Failure::storage("directory"))?;
        Store::open_from(&dir.join("lab.sqlite"), Some(&legacy)).map(Self::new)
    }

    pub fn open(path: &Path) -> Result<Self> {
        Store::open(path).map(Self::new)
    }

    fn new(db: Store) -> Self {
        Self(
            Arc::new(Mutex::new(Session {
                db,
                authorized: false,
            })),
            Arc::default(),
        )
    }
    pub fn invoke(&self, op: &str, request: Value) -> Value {
        self.execute(op, request).unwrap_or_else(error)
    }

    fn execute(&self, op: &str, mut request: Value) -> Result<Value> {
        if let Some(v) = request.get("contractVersion")
            && v != 1
            && v.is_number()
        {
            return Err(Failure::new("INCOMPATIBLE_SCHEMA", "contract"));
        }
        request.sort_all_objects();
        let canonical = request.to_string();
        // Borrador y operación contienen la misma configuración, incluidos los archivos.
        let max_bytes = match op {
            "save_draft" => 40 * 1024 * 1024,
            "commit_revision" => 20 * 1024 * 1024,
            _ => 1_048_576,
        };
        if canonical.len() > max_bytes
            || request["payload"]["changes"]
                .as_array()
                .is_some_and(|a| a.len() > 512)
        {
            return Err(invalid());
        }
        validate(op, "request", &request).map_err(|_| invalid())?;
        let p = &request["payload"];
        // La cancelación solo retira el identificador de una lectura local ya autorizada.
        if op == "cancel_impact_search" {
            let mut active = self.1.lock().map_err(|_| Failure::storage("search"))?;
            if active.is_none() {
                drop(active);
                if !self
                    .0
                    .lock()
                    .map_err(|_| Failure::storage("session"))?
                    .authorized
                {
                    return Err(Failure::new("ACCESS_DENIED", "workspace"));
                }
                return Ok(json!({"status":"success","data":{"cancelled":false}}));
            }
            let cancelled = active.as_deref() == Some(field(p, "searchId")?);
            if cancelled {
                *active = None
            }
            return Ok(json!({"status":"success","data":{"cancelled":cancelled}}));
        }
        let mut session = self.0.lock().map_err(|_| Failure::storage("session"))?;
        if (!session.authorized && op != "open_workspace")
            || (p.get("workspaceId").is_some() && p["workspaceId"] != "b00")
        {
            return Err(Failure::new("ACCESS_DENIED", "workspace"));
        }
        let request_id = p["requestId"].as_str();
        let tx = session
            .db
            .begin(request_id.is_some() || op == "save_draft")?;
        let replay = if let Some(key) = request_id {
            tx.replay(key, op, &canonical)?
        } else {
            None
        };
        let fresh = replay.is_none();
        let response = if let Some(saved) = replay {
            saved
        } else {
            let data = if op == "find_impacts" {
                let token = p["searchId"].as_str().map(str::to_owned).unwrap_or_else(id);
                let active = || self.1.lock().map_err(|_| Failure::storage("search"));
                *active()? = Some(token.clone());
                let result = impact::analyze(&tx, p, false, || {
                    !active().is_ok_and(|a| a.as_ref() == Some(&token))
                });
                let cancelled = active()?.take().is_none();
                if cancelled {
                    return Err(Failure::new("OPERATION_CANCELLED", "impact"));
                }
                result?
            } else {
                dispatch(&tx, op, p)?
            };
            json!({"status":"success","data":data})
        };
        validate(op, "response", &response).map_err(|_| Failure::storage("response"))?;
        if fresh && let Some(key) = request_id {
            tx.record(key, op, &canonical, &response)?;
        }
        #[cfg(test)]
        checkpoint("before_commit", p);
        tx.commit()?;
        #[cfg(test)]
        checkpoint("after_commit", p);
        if op == "open_workspace" {
            session.authorized = true
        }
        if fresh && op == "request_assistance" {
            assistance::launch(self, &mut session, &response["data"])?;
        }
        if fresh && op == "start_test_job" {
            let job = field(&response["data"], "jobId")?.to_owned();
            let duration = Duration::from_millis(p["durationMs"].as_u64().ok_or_else(invalid)?);
            let weak = Arc::downgrade(&self.0);
            let task_id = job.clone();
            if thread::Builder::new()
                .name("b00-job".into())
                .spawn(move || {
                    let start = Instant::now();
                    let mut first = true;
                    loop {
                        {
                            let Some(owner) = weak.upgrade() else { break };
                            let Ok(state) = owner.lock() else { break };
                            match tick(&state.db, &task_id, first, start.elapsed() >= duration) {
                                Ok(true) => {}
                                Ok(false) => break,
                                Err(_) => {
                                    for status in ["queued", "running", "cancelRequested"] {
                                        let _ = state.db.advance_job(&task_id, status, "failed");
                                    }
                                    break;
                                }
                            }
                        }
                        first = false;
                        thread::sleep(Duration::from_millis(40));
                    }
                })
                .is_err()
            {
                session.db.advance_job(&job, "queued", "failed")?;
            }
        }
        Ok(response)
    }
}

fn tick(db: &Store, id: &str, first: bool, done: bool) -> Result<bool> {
    if db.advance_job(id, "cancelRequested", "cancelled")? {
        return Ok(false);
    }
    if first {
        db.advance_job(id, "queued", "running")?;
    }
    if done {
        db.advance_job(id, "running", "completed")?;
    }
    Ok(!done)
}

fn dispatch(tx: &Unit<'_>, op: &str, p: &Value) -> Result<Value> {
    match op {
        "open_workspace" => tx.workspace(),
        "diagnose_attempt" | "get_diagnosis" | "answer_contrast" => diagnosis::dispatch(tx, op, p),
        "list_notebooks" => tx.catalog(
            p["withSections"] == true,
            p["withDivisions"] == true,
            p["withFolders"] == true,
            p["withTrash"] == true,
        ),
        "organize_library" => tx.organize(&p["change"]),
        "list_relations" => tx.relation_page(p),
        "list_activities" => Ok(umf_domain::learning::activities()),
        "start_activity"
        | "get_learning_profile"
        | "get_attempt"
        | "record_response"
        | "request_hint"
        | "submit_attempt"
        | "assess_attempt"
        | "get_assessment"
        | "challenge_assessment" => learning::dispatch(tx, op, p),
        "get_providers" => Ok(umf_providers::catalog()),
        "record_impact_review" => impact::analyze(tx, p, true, || false),
        "list_impact_reviews" => Ok(json!({"reviews":tx.reviews(field(p,"notebookId")?)?})),
        "set_impact_visibility"
        | "get_graph"
        | "locate_notebook"
        | "unlink_notebook"
        | "create_collection"
        | "update_collection"
        | "set_collection_retired"
        | "create_element"
        | "link_element"
        | "create_relation"
        | "remove_relation" => graph::dispatch(tx, op, p),
        "create_notebook" => {
            let title = field(p, "title")?.trim();
            if title.is_empty() {
                return Err(invalid());
            }
            let n = id();
            tx.create(&n, title, p["sourceFormat"].as_str().unwrap_or("typst"))?;
            if let Some(folder) = p["folderId"].as_str() {
                tx.move_book(&n, None, Some(folder))?;
            }
            if let Some(location) = p.get("location") {
                graph::locate(tx, &n, location)?;
            }
            Ok(json!({"notebookId":n,"headRevisionId":null}))
        }
        "start_test_job" => {
            p["durationMs"].as_u64().ok_or_else(invalid)?;
            let job = id();
            tx.enqueue(&job)?;
            Ok(json!({"jobId":job,"status":"queued"}))
        }
        "get_job" | "cancel_job" => tx.job(field(p, "jobId")?, op == "cancel_job"),
        _ => {
            let n = field(p, "notebookId")?;
            let current = tx.notebook(n)?;
            match op {
                "get_notebook" => Ok(current),
                "rename_notebook" => {
                    let title = field(p, "title")?.trim();
                    if title.is_empty() {
                        return Err(invalid());
                    }
                    tx.rename_notebook(n, field(p, "expectedTitle")?, title)?;
                    Ok(json!({"notebookId":n,"title":title}))
                }
                "get_draft" => tx.draft(n),
                "save_draft" => {
                    if current["headRevisionId"] != p["expectedRevisionId"] {
                        return Err(Failure::new("REVISION_CONFLICT", "draft"));
                    }
                    tx.check_generation(n, p["expectedDraftId"].as_str())?;
                    tx.save_draft(n, p["expectedRevisionId"].as_str(), &p["draft"])
                }
                "list_assistance" => tx.interventions(n),
                "request_assistance" => assistance::request(tx, current, p),
                "cancel_assistance" => assistance::cancel(tx, n, p),
                "get_revision" => tx.revision(n, field(p, "revisionId")?),
                "list_revisions" => tx.history(n),
                "commit_revision" | "restore_revision" => revise(tx, n, current, p),
                _ => proposals::dispatch(tx, op, n, current, p),
            }
        }
    }
}
fn revise(tx: &Unit<'_>, n: &str, current: Value, p: &Value) -> Result<Value> {
    let head = &current["headRevisionId"];
    if p["expectedRevisionId"] != *head {
        return Err(Failure::new("REVISION_CONFLICT", "base"));
    }
    let source = p["sourceRevisionId"].as_str();
    let rev = id();
    let mut result = json!({"notebookId":n,"revisionId":rev,"parentRevisionId":head});
    let snapshot = if let Some(source) = source {
        let snapshot = tx.revision(n, source)?["snapshot"].take();
        result["restoredFromRevisionId"] = json!(source);
        result["snapshot"] = snapshot.clone();
        snapshot
    } else {
        let document = if head.is_null() {
            Snapshot::empty(n)
        } else {
            serde_json::from_value(current["snapshot"].clone())
                .map_err(|_| Failure::storage("decode"))?
        };
        let changes = serde_json::from_value(p["changes"].clone()).map_err(|_| invalid())?;
        let (next, ids) = document
            .edit(changes)
            .map_err(|_| Failure::new("INVALID_STRUCTURE", "change"))?;
        result["assignedIds"] = json!(ids);
        json!(next)
    };
    #[cfg(test)]
    checkpoint("before_insert", p);
    tx.insert(n, &rev, head.as_str(), source, &snapshot)?;
    #[cfg(test)]
    checkpoint("after_insert", p);
    tx.move_head(n, &rev, head.as_str(), p["expectedDraftId"].as_str())?;
    Ok(result)
}

#[cfg(test)]
fn checkpoint(stage: &str, p: &Value) {
    if p["requestId"] == "interrupt" && std::env::var("B00_TEST_STAGE").as_deref() == Ok(stage) {
        println!("READY {stage}");
        std::io::Write::flush(&mut std::io::stdout()).unwrap();
        loop {
            thread::park()
        }
    }
}
#[cfg(test)]
mod tests;

mod assistance;
mod diagnosis;
mod figures;
mod graph;
mod impact;
mod learning;
mod proposals;

mod archive;
pub use archive::ArchiveError;
