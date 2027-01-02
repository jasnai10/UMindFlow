import { useMemo, useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { invoke, isTauri } from "@tauri-apps/api/core";
import { getCurrentWindow } from "@tauri-apps/api/window";
import { call, checkVersion, key, ExchangeError, type Data } from "./api";
import {
  add,
  writable,
  draft,
  insertAt,
  pageLayout,
  configure,
} from "./editor";
import { Archive } from "./Archive";
import { useCheckpoint } from "./useCheckpoint";
import { useDraft } from "./useDraft";
import { exportWithFigures, importWithFigures } from "./markdown";
import { NotebookEditor } from "./NotebookEditor";
import { hasTitleStyles } from "./titleStyle";
import { RevisionComparison, type Pair } from "./RevisionComparison";
import type {
  Change,
  JobStatus,
  LibraryFolder,
  TrashEntry,
  Revision,
  Proposal,
  Intervention,
} from "./contracts.generated";
import { Outline } from "./Outline";
import { ProposalPanel, proposalStatus, origins } from "./ProposalPanel";
import { Assistance, Modal, type Selection } from "./Assistance";
import { Impact } from "./Impact";
import { Learning } from "./Learning";
import { KnowledgeMap } from "./KnowledgeMap";
import "./styles.css";
import "./review.css";
import "./labs.css";
import "./studio.css";
import "./study.css";
import "./workspace.css";
import "./writer.css";
import { putMedia } from "./Resource";
import "./library.css";
import "./folio.css";
import { Icon, Mark } from "./WorkspaceIcon";
import { Appearance, BookFinder } from "./WorkspaceTools";
import { RevisionTimeline } from "./RevisionTimeline";
import "./desktop.css";
import "./notebook.css";
import "./documentOutline.css";
import "./textToolbar.css";
import { documentOutline } from "./documentOutline";
import { PaperFrame } from "./PaperFrame";
import { DeskPanes, PreviewPanes } from "./PanelDividers";
import { LivePages } from "./LivePages";
import {
  tabLayout,
  hasTabs,
  tabIndex,
  tabs,
  joinTab,
  tabDraft,
  saveTab,
  palette,
} from "./divisions";
import { DivisionDialog } from "./Divisions";
import type { Draft } from "./editor";
import { Library, Placement, FolderIcon } from "./Library";
import { FolderDialog, FolderPicker, TrashDialog } from "./FolderDialog";
import {
  folderPaths,
  affectedItems,
  moveItem,
  type LibraryEdit,
  type LibraryAction,
} from "./folders";
import { ProjectTree } from "./ProjectTree";
import { SourcePanel, Pages } from "./SourcePanel";
import { formats } from "./project";
import type { SourceFormat } from "./contracts.generated";
import { choice, kinds, located } from "./Locations";
import { FigureContext, putFigure } from "./Figure";
import { project } from "./project";
import { BookView } from "./BookView";

type Book = Data<"get_notebook">;
type Job = Data<"get_job">;
const jobLabels: Record<JobStatus, string> = {
  queued: "En cola",
  running: "En curso",
  completed: "Completada",
  failed: "Interrumpida o fallida",
  cancelRequested: "Cancelando",
  cancelled: "Cancelada",
};
const running = (job?: Job) =>
  !!job && ["queued", "running", "cancelRequested"].includes(job.status);
const short = (id: string) =>
  id.startsWith("local-") ? "Nueva" : id.slice(0, 8);
const workspaceId = "b00";
const initial = isTauri()
  ? "Abriendo el espacio local…"
  : "Abre la ventana de Tauri para editar. El navegador no tiene acceso al núcleo local.";

function App() {
  const [books, setBooks] = useState<Data<"list_notebooks">["notebooks"]>([]);
  const [book, setBook] = useState<Book>();
  const [history, setHistory] = useState<Revision[]>([]);
  const [preview, setPreview] = useState<Data<"get_revision">>();
  const [pair, setPair] = useState<Pair>();
  const [indexOnly, setIndexOnly] = useState(false);
  const [proposals, setProposals] = useState<Proposal[]>([]);
  const [records, setRecords] = useState<Intervention[]>([]);
  const [dock, setDock] = useState<"mentor" | "history" | "proposals">();
  const [collapsed, collapse] = useState(false);
  const [restoring, confirmRestore] = useState<string>();
  const currentBook = useRef<string | undefined>(undefined);
  currentBook.current = book?.notebookId;
  const [quote, setQuote] = useState<Selection>();
  const [assist, setAssist] = useState<Selection | "history">();
  const [graph, setGraph] = useState<Data<"get_graph">>();
  const [location, selectLocation] = useState("");
  const newBook = useRef<HTMLDetailsElement>(null);
  const [folders, setFolders] = useState<LibraryFolder[]>([]);
  const [bookFolder, chooseFolder] = useState<string | null>(null);
  const [trash, setTrash] = useState<TrashEntry[]>([]);
  const [trashOpen, showTrash] = useState(false);
  const [folderDialog, organize] = useState<LibraryAction>();
  const [reveal, showItem] = useState<{
    kind: "folder" | "book";
    id: string;
  }>();
  const paths = useMemo(() => folderPaths(folders), [folders]);
  const currentFolder = books.find(
    (b) => b.notebookId === book?.notebookId,
  )?.folderId;
  const route = currentFolder ? paths.get(currentFolder) : undefined;
  const [constructionHost, mountConstruction] = useState<HTMLDivElement | null>(
    null,
  );
  const [adding, showSection] = useState(false);
  useEffect(() => {
    function dismiss(e: PointerEvent) {
      const node = e.target as Element;
      if (node.closest("dialog")) return;
      const menus = document.querySelectorAll<HTMLDetailsElement>(
        ".editor-tools details[open],.shelf-more[open],.new-book[open]",
      );
      for (const menu of menus) {
        if (!menu.contains(node)) menu.open = false;
      }
    }
    function exportShortcut(e: KeyboardEvent) {
      if (
        e.defaultPrevented ||
        e.repeat ||
        !(e.ctrlKey || e.metaKey) ||
        !e.shiftKey ||
        e.altKey ||
        e.key.toLowerCase() !== "m"
      )
        return;
      // Al guardar, WebKit puede devolver el foco al documento.
      const target = document.activeElement;
      if (
        document.querySelector("dialog[open]") ||
        (target &&
          target !== document.body &&
          !target.closest(".workspace > article"))
      )
        return;
      const button =
        document.querySelector<HTMLButtonElement>("#export:enabled");
      if (!button) return;
      e.preventDefault();
      button.click();
    }
    document.addEventListener("pointerdown", dismiss, true);
    window.addEventListener("keydown", exportShortcut);
    return () => {
      document.removeEventListener("pointerdown", dismiss, true);
      window.removeEventListener("keydown", exportShortcut);
    };
  }, []);
  const [newFormat, chooseFormat] = useState<SourceFormat>("typst");
  const [code, setCode] = useState(false);
  const [tabId, setTabId] = useState("");
  const [tabDialog, setTabDialog] = useState<{ id?: string }>();
  const [activeFile, openFile] = useState("");
  const [visual, setVisual] = useState(true);
  const [archive, setArchive] = useState(false);
  const [printing, print] = useState(false);
  const [showPages, pages] = useState(false);
  const [printProject, displayProject] = useState(false);
  const [focusMode, focus] = useState(false);
  const capture = useRef<Selection | undefined>(undefined);
  const links =
    book && graph
      ? located(graph, book.notebookId).filter((c) => !c.retired)
      : [];
  const [study, openStudy] = useState<{ section?: string }>();
  const closeStudy = useRef<(() => void) | null>(null);
  const [impact, openImpact] = useState<{ root?: string }>();
  const [map, showMap] = useState<Data<"list_notebooks">>();
  const [panel, setPanel] = useState<Proposal | "new">();
  const [panelDirty, setPanelDirty] = useState(false);
  const editor = useDraft();
  const local = editor.current;
  const [parent, setParent] = useState<string | null>(null);
  const [reading, setReading] = useState(false);
  const file = useRef<HTMLInputElement>(null);
  const [title, setTitle] = useState("");
  const [newName, renameBook] = useState<string>();
  const [section, setSection] = useState("");
  const [notice, setNotice] = useState(initial);
  const [failure, setFailure] = useState("");
  const [busy, setBusy] = useState(false);
  const safeguard = useCheckpoint(book, local, busy);
  const [ready, setReady] = useState(false);
  const [job, setJob] = useState<Job>();
  const [showIds, setShowIds] = useState(false);
  const [closing, setClosing] = useState(false);
  const pending = useRef(new Map<string, string>());
  const dirtyRef = useRef(false);
  const ops = local.ops;
  const hasBlankTitle = local.sections.some((s) => !s.title.trim());

  const dirty = ops.length > 0;
  dirtyRef.current =
    dirty || busy || panelDirty || !!section.trim() || !!title.trim();
  const revision = book?.headRevisionId;
  const current = history.length;
  const revisionNumbers = useMemo(
    () => new Map(history.map((r, i) => [r.revisionId, history.length - i])),
    [history],
  );
  const selected = preview?.revision.revisionId;
  const allLayout = useMemo(
    () =>
      (preview ? preview.snapshot.layout : local.layout) ??
      pageLayout(book?.sourceFormat),
    [preview, local.layout, book?.sourceFormat],
  );
  const items = tabs(allLayout);
  const divided = hasTabs(allLayout);
  const tab = items.find((t) => t.id === tabId) ?? items[0];
  const layout = useMemo(
    () => tabLayout(allLayout, tab.id),
    [allLayout, tab.id],
  );
  const visible = useMemo(
    () =>
      tabDraft(
        preview ? draft(preview.snapshot.sections) : local,
        tab.id,
        layout,
      ),
    [preview, local, tab.id, layout],
  );
  const sections = visible.sections;
  // Una división puede cambiar por navegación, edición o restauración.
  useEffect(() => {
    capture.current = undefined;
    setAssist(undefined);
    setDock((side) => (side === "mentor" ? undefined : side));
  }, [book?.notebookId, tab.id]);
  const selectedParent = sections.find((s) => s.sectionId === parent);
  function changeTab(next: Draft) {
    if (parent && !next.sections.some((s) => s.sectionId === parent)) {
      setParent(null);
      showSection(false);
    }
    if (!preview)
      editor.change(joinTab(local, allLayout, visible, next, tab.id));
  }
  function switchTab(id: string) {
    if (
      section.trim() &&
      !window.confirm("¿Descartar el nombre de sección pendiente?")
    )
      return false;
    setTabId(id);
    setNotice(
      "División abierta · " +
        (items.find((item) => item.id === id)?.title ?? "General"),
    );
    setSection("");
    setParent(null);
    showSection(false);
    openFile("");
    setIndexOnly(false);
    capture.current = undefined;
    document.querySelector("main")?.scrollTo(0, 0);
    return true;
  }
  const sourcing = code && !preview && !reading && !pair && !panel;
  const surface = useMemo(() => writable(visible), [visible]);
  const visualProof =
    showPages &&
    !printProject &&
    visual &&
    !sourcing &&
    !preview &&
    !reading &&
    layout.format === "typst";
  const useProject =
    layout.format === "typst" &&
    (!!layout.front ||
      sourcing ||
      layout.columns > 1 ||
      visualProof ||
      !!layout.preamble ||
      hasTitleStyles(layout) ||
      sections.some(
        (s) =>
          !!s.titleStyle ||
          s.blocks.some(
            (b) =>
              (b.type === "resource" && b.content.kind === "typst") ||
              (b.type === "heading" && !!b.content.style) ||
              (b.type === "paragraph" &&
                b.content.styles?.some((style) => (style.columns ?? 1) > 1)),
          ),
      ));
  const proof = useMemo(
    () =>
      visualProof || printProject
        ? project(book?.title ?? "", sections, layout).files
        : undefined,
    [book?.title, sections, layout, visualProof, printProject],
  );
  const structure = useMemo(() => documentOutline(sections), [sections]);
  const showTree = !!structure.length && !panel && !pair && !sourcing;
  const currentFile = layout.entries?.some(
    (e) => e.kind !== "folder" && e.path === activeFile,
  )
    ? activeFile
    : "main";
  const [formatChange, requestFormat] = useState<SourceFormat>();
  function switchFormat(format: SourceFormat) {
    if (format === layout.format) return;
    if (layout.preamble && dirty) {
      setFailure(
        "Guarda la revisión para conservar el preámbulo antes de cambiar el formato.",
      );
      return;
    }
    requestFormat(format);
  }
  const locked = busy || dirty || !!section.trim();
  const waiting = proposals.filter((p) =>
    ["requested", "pending"].includes(p.status),
  );
  function navigate(id: string, blockIndex?: number) {
    openFile(id);
    setIndexOnly(false);
    requestAnimationFrame(() => {
      const section = document.getElementById("section-" + id);
      const node =
        blockIndex === undefined
          ? section
          : section?.querySelector<HTMLElement>(
              `[data-block-index="${blockIndex}"]`,
            );
      if (!node) return;
      node.focus({ preventScroll: true });
      node.scrollIntoView({ block: "start", inline: "nearest" });
      // El ajuste del papel tras cambiar de ancho puede mover el rótulo bajo la barra.
      // Corregir la posición solo mientras el destino conserva el foco.
      requestAnimationFrame(() => {
        if (document.activeElement !== node) return;
        const main = node.closest("main");
        const tools = main?.querySelector(".editor-tools");
        if (!main || !tools) return;
        const offset =
          node.getBoundingClientRect().top -
          tools.getBoundingClientRect().bottom;
        if (offset < 0) main.scrollTop += offset - 16;
      });
    });
  }
  const canLeave = () =>
    !dirtyRef.current ||
    window.confirm("Se perderán los cambios sin guardar. ¿Continuar?");
  function requestId(data: unknown) {
    const fingerprint = JSON.stringify(data);
    const id = pending.current.get(fingerprint) ?? key();
    pending.current.set(fingerprint, id);
    return id;
  }
  async function run(work: () => Promise<void>) {
    if (busy) return;
    setBusy(true);
    setFailure("");
    try {
      await work();
    } catch (e) {
      setFailure(e instanceof Error ? e.message : String(e));
      // Una escritura concurrente invalida la vista previa. Se conserva el panel con los ajustes.
      if (
        panel &&
        panel !== "new" &&
        !dirty &&
        e instanceof ExchangeError &&
        e.detail.code === "REVISION_CONFLICT"
      ) {
        try {
          const { notebookId } = panel;
          const [next, list] = await Promise.all([
            call("get_notebook", { notebookId }),
            call("list_revisions", { notebookId }),
          ]);
          setHistory(list.revisions);
          setBook(next);
          renameBook(undefined);
          editor.reset(
            next.snapshot?.sections ?? [],
            undefined,
            next.snapshot?.layout,
          );
          setFailure(
            "Cambió la revisión vigente. Conservamos tus decisiones. Revisa los cambios y vuelve a conciliar.",
          );
        } catch {
          setFailure(
            "No se pudo actualizar la revisión. Se conserva la selección para reintentar.",
          );
        }
      }
      document.querySelector("main")?.scrollTo(0, 0);
    } finally {
      setBusy(false);
    }
  }
  async function reload(notebookId: string) {
    if (dirty) await safeguard.write(true);
    await load(notebookId);
  }
  async function load(notebookId: string, keepTitle = false) {
    await safeguard.settle();
    capture.current = undefined;
    const next = await call("get_notebook", { notebookId });
    const list = await call("list_revisions", { notebookId });
    const recovered = await call("get_draft", { notebookId });
    if (recovered.draft && recovered.baseRevisionId !== next.headRevisionId)
      throw new Error(
        "El borrador corresponde a otra revisión. Se conserva en disco.",
      );
    const log = await call("list_assistance", { notebookId });
    const records = await call("list_proposals", { notebookId });
    setRecords(log.interventions);
    setProposals(records.proposals);
    setIndexOnly(false);
    setPanel(undefined);
    setPanelDirty(false);
    setHistory(list.revisions);
    setBook(next);
    renameBook(undefined);
    editor.reset(
      next.snapshot?.sections ?? [],
      recovered.draft ?? undefined,
      next.snapshot?.layout,
    );
    if (book?.notebookId !== notebookId) {
      setAssist(undefined);
      setDock(undefined);
      setCode(false);
      setTabId("");
      pages(false);
      openFile("");
    }
    safeguard.reset(recovered.generation, recovered.draft ?? undefined);
    setParent(null);
    showSection(false);
    setReading(false);
    setPreview(undefined);
    setPair(undefined);
    setSection("");
    if (!keepTitle) {
      setTitle("");
      selectLocation("");
      chooseFolder(null);
      if (newBook.current) newBook.current.open = false;
    }
    pending.current.clear();
    setBooks((previous) =>
      previous.map((b) =>
        b.notebookId === notebookId
          ? { ...b, headRevisionId: next.headRevisionId }
          : b.notebookId === book?.notebookId
            ? { ...b, ...tabIndex(local.layout) }
            : b,
      ),
    );
    setNotice(
      next.headRevisionId
        ? "Revisión cargada desde SQLite"
        : "Cuaderno creado · Sin revisiones",
    );
    return recovered.draft?.sections ?? next.snapshot?.sections ?? [];
  }
  function closePanel() {
    setPanel(undefined);
    setPanelDirty(false);
    setFailure("");
    document.querySelector("main")?.scrollTo(0, 0);
  }
  async function onProposal(result: Proposal) {
    pending.current.clear();
    if (result.revisionId) {
      await load(result.notebookId, true);
      setDock("history");
      setNotice("Integración guardada · Antecedentes en el historial");
    } else {
      setProposals((old) => [
        result,
        ...old.filter((p) => p.proposalId !== result.proposalId),
      ]);
      setPanelDirty(false);
      if (result.status === "pending") {
        setPanel(result);
        setNotice("Propuesta lista para revisar");
      } else {
        closePanel();
        setNotice(
          result.status === "requested"
            ? "Solicitud guardada · Puedes editar y luego recibir la respuesta"
            : "Propuesta descartada · Cuaderno intacto",
        );
      }
    }
    document.querySelector("main")?.scrollTo(0, 0);
  }
  async function refreshLibrary() {
    const result = await call("list_notebooks", {
      withDivisions: true,
      withFolders: true,
      withTrash: true,
    });
    const groups = result.folders ?? [];
    setFolders(groups);
    setBooks(result.notebooks);
    setTrash(result.trash ?? []);
    if (bookFolder && !groups.some((f) => f.folderId === bookFolder))
      chooseFolder(null);
    return result.notebooks;
  }
  async function open() {
    const space = await call("open_workspace", {
      workspaceId,
      requestId: key(),
    });
    const list = await refreshLibrary();
    setGraph(await call("get_graph", { overview: true }));
    if (space.lastJobId)
      setJob(await call("get_job", { jobId: space.lastJobId }));
    if (list.length) await load(list[list.length - 1].notebookId);
    else setNotice("Espacio local listo");
    setReady(true);
  }
  useEffect(() => {
    if (!isTauri()) return;
    void run(open);
    const listener = getCurrentWindow().onCloseRequested((event) => {
      if (closeStudy.current) {
        event.preventDefault();
        closeStudy.current();
        return;
      }
      if (dirtyRef.current) {
        event.preventDefault();
        setClosing(true);
      }
    });
    return () => {
      void listener.then((stop) => stop());
    };
  }, []);
  useEffect(() => {
    if (!job || !running(job)) return;
    let active = true;
    const timer = setTimeout(() => {
      void call("get_job", { jobId: job.jobId })
        .then((j) => {
          if (active) setJob(j);
        })
        .catch((e) => {
          if (active) {
            setFailure(String(e));
            setJob({ ...job });
          }
        });
    }, 220);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [job]);

  const active = records.find((item) => item.status === "running");
  useEffect(() => {
    if (!active) return;
    let live = true;
    const notebookId = active.notebookId;
    const timer = setTimeout(async () => {
      try {
        const { interventions } = await call("list_assistance", { notebookId });
        const item = interventions.find(
          (r) => r.interventionId === active.interventionId,
        );
        const proposal =
          item?.proposalId &&
          (await call("get_proposal", {
            notebookId,
            proposalId: item.proposalId,
          }));
        if (!live) return;
        if (proposal)
          setProposals((old) =>
            old.some((p) => p.proposalId === proposal.proposalId)
              ? old
              : [proposal, ...old],
          );
        setRecords(interventions);
      } catch (e) {
        if (live) {
          setFailure(String(e));
          setRecords((old) => old.map((r) => ({ ...r })));
        }
      }
    }, 450);
    return () => {
      live = false;
      clearTimeout(timer);
    };
  }, [active]);
  function prepareMap() {
    void run(async () =>
      showMap(await call("list_notebooks", { withSections: true })),
    );
  }
  async function renameInLibrary(
    data: { notebookId: string; expectedTitle: string; title: string },
    id: string,
  ) {
    const result = await call("rename_notebook", { ...data, requestId: id });
    if (book?.notebookId === data.notebookId) {
      setBook({ ...book, title: result.title });
      renameBook(undefined);
    }
    setBooks((previous) =>
      previous.map((b) =>
        b.notebookId === data.notebookId ? { ...b, title: result.title } : b,
      ),
    );
    setNotice("Nombre actualizado en la biblioteca");
  }
  function renameNotebook() {
    if (!book || !newName?.trim() || busy) return;
    const data = {
      notebookId: book.notebookId,
      expectedTitle: book.title,
      title: newName.trim(),
    };
    void run(async () => {
      await renameInLibrary(data, requestId(data));
      pending.current.delete(JSON.stringify(data));
    });
  }
  function openNotebook(id: string, divisionId?: string) {
    if (id === book?.notebookId) {
      if (divisionId !== undefined && (divisionId !== tab.id || indexOnly))
        switchTab(divisionId);
      return;
    }
    if (
      section.trim() &&
      !window.confirm("¿Descartar el nombre de sección pendiente?")
    )
      return;
    void run(async () => {
      if (dirty) await safeguard.write();
      await load(id, true);
      if (divisionId !== undefined) setTabId(divisionId);
    });
  }
  function beginBook(parentId: string | null) {
    const library = document.querySelector<HTMLDetailsElement>(
      "details.library-panel",
    );
    if (library) library.open = true;
    chooseFolder(parentId);
    if (newBook.current) newBook.current.open = true;
    requestAnimationFrame(() => document.getElementById("title")?.focus());
  }
  function closeDeletedBook() {
    safeguard.reset(null);
    editor.reset([]);
    setBook(undefined);
    setAssist(undefined);
    setDock(undefined);
    setRecords([]);
    setProposals([]);
    setHistory([]);
    setPreview(undefined);
    setPair(undefined);
    setIndexOnly(false);
    renameBook(undefined);
    setCode(false);
    setReading(false);
    setParent(null);
    showSection(false);
    setSection("");
    setTabId("");
    openFile("");
    pages(false);
    capture.current = undefined;
    pending.current.clear();
  }
  async function applyLibraryEdit(change: LibraryEdit, id: string) {
    if (change.action === "renameNotebook") {
      const { notebookId, expectedTitle, title } = change;
      await renameInLibrary({ notebookId, expectedTitle, title }, id);
      organize(undefined);
      return;
    }
    const deleting =
      change.action === "trashFolder" ||
      change.action === "trashNotebook" ||
      change.action === "removeFolder";
    const closingBook =
      deleting &&
      book &&
      folderDialog?.mode === "delete" &&
      affectedItems(folderDialog.entry, folders, books).notebooks.has(
        book.notebookId,
      );
    if (closingBook) {
      if (section.trim() || (newName !== undefined && newName !== book.title))
        throw new Error(
          "Termina de editar el nombre pendiente antes de enviar el cuaderno a la papelera.",
        );
      if (dirty) await safeguard.write();
      else await safeguard.settle();
    }
    const { itemId } = await call("organize_library", {
      requestId: id,
      change,
    });
    if (deleting || change.action === "restoreItem") {
      if (closingBook) closeDeletedBook();
      const list = await refreshLibrary();
      setGraph(await call("get_graph", { overview: true }));
      if (change.action === "restoreItem") {
        const restored = list.find((b) => b.notebookId === itemId);
        showItem({ kind: restored ? "book" : "folder", id: itemId });
        setNotice("Elemento restaurado");
      } else setNotice("Se movió a la papelera");
      organize(undefined);
      return;
    }
    if (change.action === "moveNotebook") {
      setBooks((prev) =>
        prev.map((b) =>
          b.notebookId === itemId
            ? { ...b, folderId: change.parentId ?? undefined }
            : b,
        ),
      );
      showItem({ kind: "book", id: itemId });
      setNotice("Cuaderno movido");
    } else {
      const item = {
        folderId: itemId,
        title: change.title,
        parentId: change.parentId,
      };
      if (change.action === "createFolder") {
        setFolders((prev) => [...prev, item]);
        if (
          !books.length ||
          (folderDialog?.mode === "new" && folderDialog.forBook)
        )
          chooseFolder(itemId);
        setNotice("Carpeta creada");
      } else {
        setFolders((prev) =>
          prev.map((f) => (f.folderId === itemId ? item : f)),
        );
        setNotice("Carpeta actualizada");
      }
      showItem({ kind: "folder", id: itemId });
    }
    organize(undefined);
  }
  function create() {
    if (
      !title.trim() ||
      busy ||
      !ready ||
      (section.trim() &&
        !window.confirm("¿Descartar el nombre de sección pendiente?"))
    )
      return;
    void run(async () => {
      if (dirty) await safeguard.write();
      const data = {
        workspaceId,
        title: title.trim(),
        sourceFormat: newFormat,
        location: choice(location, title),
        folderId: bookFolder ?? undefined,
      };
      const created = await call("create_notebook", {
        ...data,
        requestId: requestId(data),
      });
      setBooks((old) => [
        ...old.filter((b) => b.notebookId !== created.notebookId),
        { ...created, title: data.title, folderId: data.folderId },
      ]);
      setGraph(await call("get_graph", { overview: true }));
      await load(created.notebookId);
      setVisual(true);
      requestAnimationFrame(() =>
        document.querySelector<HTMLElement>(".ProseMirror")?.focus(),
      );
    });
  }
  function save(consult = false) {
    if (!book || !dirty || preview || hasBlankTitle || section.trim()) return;
    void run(async () => {
      const data = {
        notebookId: book.notebookId,
        expectedRevisionId: book.headRevisionId,
        expectedDraftId: await safeguard.settle(),
        changes: ops as [Change, ...Change[]],
      };
      const source =
        consult && assist && assist !== "history" ? assist : capture.current;
      const { assignedIds } = await call("commit_revision", {
        ...data,
        requestId: requestId(data),
      });
      await load(book.notebookId, true);
      if (source)
        capture.current = {
          ...source,
          targetBlockId:
            assignedIds[source.targetBlockId] ?? source.targetBlockId,
        };
      if (consult || (dock === "mentor" && source))
        setAssist(capture.current ?? "history");
      setNotice("Revisión guardada en SQLite");
    });
  }
  function compare(from: string, to: string) {
    if (!book || from === to) return;
    const notebookId = book.notebookId;
    const read = async (revisionId: string) => {
      const cached = pair?.find(
        (entry) => entry.revision.revisionId === revisionId,
      );
      if (cached) return cached;
      const result = await call("get_revision", { notebookId, revisionId });
      if (
        result.snapshot.notebookId !== notebookId ||
        result.revision.revisionId !== revisionId
      )
        throw new Error("La revisión no corresponde al cuaderno seleccionado.");
      return result;
    };
    void run(async () => {
      setPair(await Promise.all([read(from), read(to)]));
      setNotice("Comparación de solo lectura");
    });
  }
  function restore() {
    if (
      !book ||
      !revision ||
      !restoring ||
      dirty ||
      busy ||
      restoring === revision ||
      !!section.trim()
    )
      return;
    void run(async () => {
      const data = {
        notebookId: book.notebookId,
        expectedRevisionId: revision,
        sourceRevisionId: restoring,
      };
      await call("restore_revision", { ...data, requestId: requestId(data) });
      await load(book.notebookId, true);
      setDock(undefined);
      setNotice("Restauración guardada como nueva revisión");
    });
  }
  function task() {
    void run(async () => {
      if (job && running(job))
        setJob(
          await call("cancel_job", { requestId: key(), jobId: job.jobId }),
        );
      else
        setJob(
          await call("start_test_job", { requestId: key(), durationMs: 10000 }),
        );
    });
  }
  function importFile(input: File) {
    void run(async () => {
      if (!book) return;
      if (input.size > 16 * 1024 * 1024)
        throw Error("El archivo supera 16 MiB.");
      let md: string;
      try {
        md = new TextDecoder("utf-8", { fatal: true }).decode(
          await input.arrayBuffer(),
        );
      } catch {
        throw Error("No se pudo leer el archivo como Markdown UTF-8.");
      }
      const next = await importWithFigures(
        visible,
        md,
        input.name.replace(/\.(?:md|markdown)$/i, "").trim() || "Importación",
        (data) =>
          invoke<string>("put_figure", { notebookId: book.notebookId, data }),
      );
      changeTab(next);
      setNotice(
        "Contenido añadido al final. Puedes deshacer la importación antes de guardar.",
      );
    });
  }
  function exportFile() {
    void run(async () => {
      if (!book) return;
      const markdown = await exportWithFigures(sections, (assetId) =>
        invoke<string>("read_figure", { notebookId: book.notebookId, assetId }),
      );
      const path = await invoke<string>("save_markdown", { markdown });
      setNotice("Markdown guardado en " + path);
    });
  }
  function beginSection() {
    showSection(true);
    requestAnimationFrame(() => document.getElementById("section")?.focus());
  }
  const editing = !!book && !panel && !pair && !indexOnly;
  const canUseTemplates = !sourcing && !preview && !reading && visual;
  const side =
    !editing || focusMode || visualProof || (dock === "mentor" && preview)
      ? undefined
      : dock;
  const mentorVisible = side === "mentor";
  const reviewing = !!pair || !!panel;
  const historyMode =
    side === "history" &&
    visual &&
    !dirty &&
    !sourcing &&
    !adding &&
    !selectedParent &&
    current > 0;
  function leaveHistory() {
    setReading(false);
    setPreview(undefined);
    if (side === "history") setDock(undefined);
  }
  function showSide(which: NonNullable<typeof dock>) {
    if (
      panelDirty &&
      !window.confirm("¿Descartar los cambios pendientes de la propuesta?")
    )
      return;
    if (panel) closePanel();
    if (pair) setPair(undefined);
    if (
      preview &&
      (which === "mentor" || (side === "history" && which === "history"))
    )
      setPreview(undefined);
    toggleSide(which);
  }
  function toggleSide(which: NonNullable<typeof dock>) {
    if (side === which) {
      setDock(undefined);
      return;
    }
    focus(false);
    pages(false);
    setDock(which);
    if (which === "mentor") setAssist(capture.current ?? "history");
  }
  function ask(selection: Selection) {
    pages(false);
    focus(false);
    setAssist(selection);
    setDock("mentor");
  }
  const formatChoice = (
    <label className="format-choice">
      <span>Formato</span>
      <select
        id="format"
        aria-label={
          divided ? "Formato de esta división" : "Formato del cuaderno"
        }
        title="Formato de escritura · Typst, LaTeX o Markdown"
        value={layout.format}
        disabled={busy}
        onChange={(e) => switchFormat(e.target.value as SourceFormat)}
      >
        <option value="markdown">Markdown</option>
        <option value="typst">Typst</option>
        <option value="latex">LaTeX</option>
      </select>
    </label>
  );
  const sectionForm =
    adding || selectedParent ? (
      <form
        className="add"
        key={selectedParent?.sectionId ?? "root"}
        onSubmit={(e) => {
          e.preventDefault();
          if (busy || !section.trim()) return;
          const next = add(visible, section.trim(), selectedParent?.sectionId);
          changeTab(next);
          showSection(false);
          requestAnimationFrame(() =>
            document
              .getElementById("section-" + next.sections.at(-1)?.sectionId)
              ?.querySelector<HTMLElement>(".ProseMirror,textarea")
              ?.focus(),
          );
          setSection("");
          setParent(null);
        }}
      >
        <input
          id="section"
          autoFocus
          aria-label={
            selectedParent ? "Nombre de subsección" : "Nombre de sección"
          }
          placeholder={
            selectedParent ? "Nombre de la subsección" : "Nombre de la sección"
          }
          value={section}
          disabled={busy}
          onChange={(e) => setSection(e.target.value)}
        />
        <button id="add" disabled={!section.trim() || busy}>
          {selectedParent ? "+ Añadir subsección" : "+ Añadir sección"}
        </button>
        {
          <button
            type="button"
            disabled={busy}
            onClick={() => {
              setParent(null);
              showSection(false);
              setSection("");
            }}
          >
            Cancelar
          </button>
        }
      </form>
    ) : null;
  const createForm = (
    <form
      className="create"
      onSubmit={(e) => {
        e.preventDefault();
        create();
      }}
    >
      <label className="creation-profile" htmlFor="title">
        Nombre del cuaderno
      </label>
      <input
        maxLength={240}
        id="title"
        autoFocus={!books.length}
        placeholder="Ej. Redes de Computadoras"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        disabled={busy || !ready}
      />
      <div className="creation-profile">
        <label htmlFor="book-folder">Carpeta</label>
        <div className="book-destination">
          <FolderPicker
            id="book-folder"
            disabled={busy || !ready}
            value={bookFolder}
            pick={chooseFolder}
            folders={folders}
          />
          <button
            type="button"
            aria-label="Crear carpeta para este cuaderno"
            title="Crear carpeta para este cuaderno"
            disabled={busy || !ready}
            onClick={() =>
              organize({ mode: "new", parentId: bookFolder, forBook: true })
            }
          >
            <FolderIcon variant="add" />
          </button>
        </div>
      </div>
      <details className="academic">
        <summary>Clasificación en el mapa · opcional</summary>
        <Placement
          value={location}
          choose={selectLocation}
          collections={graph?.collections ?? []}
          disabled={busy || !ready}
          title={title}
        />
      </details>
      <label className="creation-profile">
        Formato
        <select
          aria-label="Formato del nuevo cuaderno"
          id="creation-profile"
          disabled={busy}
          value={newFormat}
          onChange={(e) => chooseFormat(e.target.value as SourceFormat)}
        >
          <option value="typst">Typst · Recomendado</option>
          <option value="markdown">Markdown · Básico</option>
          <option value="latex">LaTeX · Avanzado</option>
        </select>
      </label>
      <button
        id="create"
        className="primary"
        disabled={!title.trim() || busy || !ready}
      >
        Crear cuaderno
      </button>
    </form>
  );
  const renderNotebook = (mirror: boolean) =>
    book && (
      <NotebookEditor
        mirror={mirror}
        constructionHost={mirror ? null : constructionHost}
        documentDraft={visible}
        viewPages={() => {
          setDock(undefined);
          pages(true);
        }}
        quote={mentorVisible ? quote : undefined}
        key={book.notebookId + ":" + tab.id}
        layout={layout}
        addMedia={(s, file, index) =>
          void run(async () => {
            const media = await putMedia(book.notebookId, file);
            changeTab(insertAt(surface, s, index, media));
          })
        }
        practice={
          revision && !preview && !locked
            ? (section) => openStudy({ section })
            : undefined
        }
        visual={visual}
        capture={(sel) => {
          capture.current = sel;
        }}
        addImage={(s, file, index = s.blocks.length) =>
          void run(async () => {
            const assetId = await putFigure(book.notebookId, file);
            changeTab(
              insertAt(surface, s, Math.min(index, s.blocks.length), {
                type: "image",
                assetId,
                caption: "",
              }),
            );
          })
        }
        assist={!busy && !section.trim() ? ask : undefined}
        draft={preview ? draft(sections) : surface}
        change={mirror ? () => {} : changeTab}
        readOnly={!!preview || reading || historyMode}
        busy={busy || mirror}
        showIds={!mirror && showIds}
        parent={selectedParent?.sectionId ?? null}
        subsection={(id) => {
          setParent(id || null);
          showSection(true);
        }}
        form={mirror ? null : sectionForm}
      />
    );
  return (
    <FigureContext.Provider value={book?.notebookId ?? ""}>
      <DeskPanes
        library={!collapsed && !reviewing && !focusMode}
        side={!!side}
        pages={visualProof}
        className={
          (reviewing ? " reviewing" : "") +
          (focusMode ? " focus-mode" : "") +
          (sourcing ? " sourcing" : "")
        }
      >
        <aside>
          <header>
            <Mark />
            <strong>U-MindFlow</strong>
            <button
              className="library-toggle"
              title="Ocultar biblioteca"
              aria-label="Ocultar biblioteca"
              onClick={() => collapse(true)}
            >
              <Icon name="panel" />
            </button>
          </header>
          <div className="library-actions">
            <BookFinder
              books={books}
              current={book?.notebookId}
              paths={paths}
              items={divided && !pair ? items : []}
              open={openNotebook}
              disabled={busy || !!panel || !ready}
            />
            {books.length ? (
              <details
                className="new-book"
                ref={newBook}
                onToggle={(e) => {
                  if (e.currentTarget.open)
                    document.getElementById("title")?.focus();
                }}
                onKeyDown={(e) => {
                  if (e.key === "Escape") {
                    e.currentTarget.open = false;
                    document.getElementById("quick-create")?.focus();
                  }
                }}
              >
                <summary
                  id="quick-create"
                  title="Nuevo cuaderno"
                  aria-label="Nuevo cuaderno"
                >
                  <Icon name="plus" />
                </summary>
                {createForm}
              </details>
            ) : (
              <button
                id="quick-create"
                title="Nuevo cuaderno"
                aria-label="Nuevo cuaderno"
                disabled={busy || !ready}
                onClick={() => beginBook(null)}
              >
                <Icon name="plus" />
              </button>
            )}
          </div>
          <div className="library-scroll">
            <div className="nav-group">
              {!panel && (
                <button
                  className="new-folder"
                  type="button"
                  id="new-library-folder"
                  title="Nueva carpeta"
                  aria-label="Nueva carpeta"
                  disabled={busy || !ready}
                  onClick={() => organize({ mode: "new", parentId: null })}
                >
                  <FolderIcon variant="add" />
                </button>
              )}

              <details className="library-panel" open>
                <summary className="label" data-drop="">
                  Biblioteca <Icon name="down" size={15} />
                </summary>
                <Library
                  books={books}
                  folders={folders}
                  reveal={reveal}
                  newBook={beginBook}
                  organize={organize}
                  move={(entry, parentId) =>
                    void run(() =>
                      applyLibraryEdit(moveItem(entry, parentId), key()),
                    )
                  }
                  current={book?.notebookId}
                  disabled={busy || !!panel}
                  active={tab.id}
                  items={divided && !pair ? items : []}
                  edit={(id) => setTabDialog({ id })}
                  open={openNotebook}
                  divide={
                    preview || historyMode || pair || panel || reading
                      ? undefined
                      : (id) => {
                          if (section.trim()) {
                            setFailure(
                              "Completa o cancela la sección antes de crear una división.",
                            );
                            return;
                          }
                          if (id === book?.notebookId) setTabDialog({});
                          else
                            void run(async () => {
                              if (dirty) await safeguard.write();
                              await load(id, true);
                              setTabDialog({});
                            });
                        }
                  }
                />
                {!books.length && (
                  <p>
                    {trash.length
                      ? "Sin cuadernos activos."
                      : "Tu primer cuaderno aparecerá aquí."}
                  </p>
                )}
              </details>
            </div>
            {sourcing && (
              <ProjectTree
                run={run}
                key={book?.notebookId + ":" + tab.id}
                layout={layout}
                active={currentFile}
                select={openFile}
                draft={surface}
                busy={busy}
                change={changeTab}
              />
            )}
            {book && showTree && (
              <section
                className="index-nav nav-group"
                aria-label="Estructura del documento"
              >
                <div className="index-actions">
                  <button
                    className="link"
                    id="only-outline"
                    title={
                      indexOnly ? "Ver contenido" : "Ver estructura completa"
                    }
                    aria-label={
                      indexOnly ? "Ver contenido" : "Ver estructura completa"
                    }
                    onClick={() => {
                      setIndexOnly(!indexOnly);
                      document.querySelector("main")?.scrollTo(0, 0);
                    }}
                  >
                    <Icon name={indexOnly ? "book" : "focus"} size={15} />
                  </button>
                  {!reading && !preview && !historyMode && !indexOnly && (
                    <button
                      className="link new-section"
                      id="new-section"
                      title="Añadir sección numerada"
                      aria-label="Añadir sección numerada"
                      disabled={busy || !!parent}
                      onClick={beginSection}
                    >
                      <Icon name="plus" size={17} />
                    </button>
                  )}
                </div>
                <details
                  open
                  key={
                    book.notebookId + ":" + tab.id + ":" + (selected ?? "live")
                  }
                >
                  <summary className="label">
                    En este cuaderno <Icon name="down" size={15} />
                  </summary>
                  <div
                    className="structure-root"
                    title={
                      divided ? book.title + " / " + tab.title : book.title
                    }
                  >
                    <Icon name="book" size={16} />
                    <strong>{divided ? tab.title : book.title}</strong>
                  </div>
                  <Outline
                    rows={structure}
                    sections={sections}
                    onNavigate={navigate}
                    onNavigateHeading={navigate}
                  />
                </details>
              </section>
            )}
          </div>
          <div className="library-footer">
            {editing && !preview && (
              <button
                id="project-files"
                disabled={busy}
                onClick={() => {
                  setReading(false);
                  setVisual(true);
                  capture.current = undefined;
                  setCode(!sourcing);
                }}
              >
                <Icon name={sourcing ? "list" : "code"} size={16} />
                {sourcing ? "Volver al documento" : "Archivos del proyecto"}
              </button>
            )}
            {!panel && (
              <button
                type="button"
                className="open-trash"
                id="open-trash"
                disabled={busy || !ready}
                onClick={() => showTrash(true)}
              >
                <Icon name="delete" size={16} />
                Papelera {trash.length > 0 && <span>{trash.length}</span>}
              </button>
            )}

            <details
              className="shelf-more"
              onBlur={(e) => {
                if (
                  e.relatedTarget &&
                  !e.currentTarget.contains(e.relatedTarget)
                )
                  e.currentTarget.open = false;
              }}
            >
              <summary title="Más herramientas" aria-label="Más herramientas">
                •••
              </summary>
              <div
                className="tool-popup"
                onClick={(e) => {
                  if (
                    (e.target as Element).closest("button:not(#task,#version)")
                  )
                    e.currentTarget.closest("details")!.open = false;
                }}
              >
                {book && !panel && (
                  <button
                    className="organize"
                    disabled={busy}
                    onClick={prepareMap}
                  >
                    {links.length
                      ? kinds[links[0].kind] +
                        " en el mapa" +
                        (links.length > 1 ? " +" + (links.length - 1) : "")
                      : "Clasificar en el mapa"}
                  </button>
                )}
                <button
                  id="knowledge-map"
                  disabled={busy || !ready || !!panel}
                  onClick={prepareMap}
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    aria-hidden="true"
                  >
                    <path d="M4 10 15 4M4 10l11 6" />
                    <g fill="white">
                      <circle cx="4" cy="10" r="2.8" />
                      <circle cx="15" cy="4" r="2.8" />
                      <circle cx="15" cy="16" r="2.8" />
                    </g>
                  </svg>
                  Mapa de conocimientos
                </button>
                <button
                  className="archive-link"
                  id="archive"
                  disabled={busy || !!panel}
                  onClick={() => setArchive(true)}
                >
                  Copias y recuperación
                </button>
                <details className="lab-tools">
                  <summary>Laboratorio de escritorio</summary>
                  <section className="diagnosis">
                    <p>Tarea de prueba · 10 s</p>
                    <output id="job" data-status={job?.status}>
                      {job ? jobLabels[job.status] : "Sin iniciar"}
                    </output>
                    <button
                      id="task"
                      onClick={task}
                      disabled={
                        !ready || busy || job?.status === "cancelRequested"
                      }
                    >
                      {running(job) ? "Cancelar tarea" : "Iniciar tarea"}
                    </button>
                    <button
                      className="link"
                      id="version"
                      disabled={!ready || busy}
                      onClick={() =>
                        void run(async () => setNotice(await checkVersion()))
                      }
                    >
                      Comprobar contrato
                    </button>
                  </section>
                </details>
              </div>
            </details>
          </div>
        </aside>
        <div className="desk-top">
          <button
            className="library-toggle"
            title="Mostrar biblioteca"
            aria-label="Mostrar biblioteca"
            onClick={() => {
              if (reviewing) return;
              if (window.matchMedia("(max-width: 1050px)").matches) {
                setDock(undefined);
                pages(false);
              }
              focus(false);
              collapse(false);
            }}
          >
            <Icon name="panel" />
          </button>
          {reviewing && (
            <div className="review-brand">
              <Mark />
              U-MindFlow
            </div>
          )}
          {book && (editing || reviewing) ? (
            <>
              <div className="title-row">
                <Icon name="book" size={19} />
                {newName !== undefined && !preview ? (
                  <form
                    className="rename-book"
                    onSubmit={(e) => {
                      e.preventDefault();
                      renameNotebook();
                    }}
                    onKeyDown={(e) => {
                      e.stopPropagation();
                      if (e.key === "Escape") renameBook(undefined);
                    }}
                  >
                    <input
                      id="book-name"
                      aria-label="Nombre del cuaderno en la biblioteca"
                      value={newName}
                      maxLength={240}
                      autoFocus
                      onChange={(e) => renameBook(e.target.value)}
                    />
                    <button id="save-name" disabled={busy || !newName.trim()}>
                      Guardar nombre
                    </button>
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => renameBook(undefined)}
                    >
                      Cancelar
                    </button>
                  </form>
                ) : (
                  <div className="book-name">
                    <h1 title={book.title}>{book.title}</h1>
                    {divided && (
                      <>
                        <Icon name="right" size={15} />
                        <span
                          className="tab-tag"
                          title={tab.title}
                          data-color={tab.color}
                        >
                          {tab.title}
                        </span>
                      </>
                    )}
                    {!reviewing && !preview && !reading && (
                      <button
                        className="link"
                        id="rename-book"
                        disabled={busy}
                        title="Renombrar en la biblioteca"
                        aria-label="Renombrar cuaderno"
                        onClick={() => renameBook(book.title)}
                      >
                        <svg
                          aria-hidden
                          width="15"
                          height="15"
                          viewBox="0 0 18 18"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.4"
                          strokeLinejoin="round"
                        >
                          <path d="M12.5 2 16 5.5 6 15 2 16 3 12ZM10 4.5l3.5 3.5" />
                        </svg>
                      </button>
                    )}
                  </div>
                )}
              </div>
              {newName === undefined && (
                <>
                  {editing && !preview && (
                    <button
                      className="primary"
                      id="save"
                      aria-label="Guardar revisión"
                      title="Guardar revisión (Ctrl+S)"
                      onClick={() => save()}
                      disabled={
                        !dirty || busy || hasBlankTitle || !!section.trim()
                      }
                    >
                      <Icon name="save" size={17} />
                      <span>Guardar revisión</span>
                    </button>
                  )}

                  <button
                    className="desk-action"
                    id="toggle-history"
                    aria-label="Historial de revisiones"
                    title="Historial de revisiones"
                    aria-pressed={!!pair || side === "history"}
                    onClick={() => showSide("history")}
                  >
                    <Icon name="clock" />
                    <span>Historial</span>
                    {current > 0 && <b>R{current}</b>}
                  </button>
                  {editing && (
                    <button
                      className="desk-action"
                      id="toggle-proposals"
                      title="Propuestas y actividades"
                      aria-label="Propuestas y actividades"
                      aria-pressed={side === "proposals"}
                      onClick={() => toggleSide("proposals")}
                    >
                      <Icon name="compare" />
                      {waiting.length > 0 && <b>{waiting.length}</b>}
                    </button>
                  )}
                  <i className="desk-rule" />
                  {(editing || pair) && (
                    <>
                      {editing &&
                        !sourcing &&
                        visual &&
                        !reading &&
                        !preview &&
                        layout.format === "typst" && (
                          <button
                            id="view-pages"
                            className="desk-action"
                            aria-pressed={visualProof}
                            title="Vista paginada en paralelo"
                            aria-label="Vista paginada en paralelo"
                            onClick={() => {
                              setDock(undefined);
                              pages(!visualProof);
                            }}
                          >
                            <Icon name="panes" />
                          </button>
                        )}
                      <button
                        id="book"
                        title="Libro y PDF"
                        aria-label="Libro y PDF"
                        disabled={
                          busy ||
                          (!sections.length &&
                            !layout.front &&
                            !layout.printTitle) ||
                          (!preview && hasBlankTitle)
                        }
                        onClick={() =>
                          useProject ? displayProject(true) : print(true)
                        }
                      >
                        <Icon name="export" />
                      </button>
                      <button
                        id="focus-mode"
                        aria-label="Concentración"
                        aria-pressed={focusMode}
                        title={focusMode ? "Mostrar paneles" : "Concentración"}
                        onClick={() => focus(!focusMode)}
                      >
                        <Icon name="focus" />
                      </button>
                    </>
                  )}
                </>
              )}
            </>
          ) : (
            <strong className="desk-label">
              {panel
                ? "Propuestas"
                : pair
                  ? "Comparar revisiones"
                  : indexOnly
                    ? "Estructura"
                    : "Biblioteca"}
            </strong>
          )}
          <Appearance />
          {book && (editing || reviewing) && newName === undefined && (
            <button
              id="queries"
              title="Mentor del cuaderno"
              aria-pressed={mentorVisible}
              onClick={() => showSide("mentor")}
            >
              <Icon name="mentor" size={21} />
              Mentor{active && <i aria-label="En curso" />}
            </button>
          )}
        </div>
        <div className="bar desk-status">
          <span className={ready ? "online library-route" : ""} title={route}>
            <span hidden>{route}</span>
            {!ready ? (
              "Escritorio"
            ) : !book ? (
              "Espacio local"
            ) : preview ? (
              "Solo lectura"
            ) : dirty ? (
              <span id="draft-status">
                {safeguard.state || "Cambios sin guardar"}
              </span>
            ) : (
              "Guardado local"
            )}
            {current > 0 && (
              <>
                <i className="desk-rule" />R
                {selected ? revisionNumbers.get(selected) : current}
              </>
            )}
          </span>
          <span
            className={
              !busy &&
              /^(Revisión cargada desde SQLite|Espacio local listo|Cuaderno creado|Revisión guardada en SQLite|Comparación de solo lectura)/.test(
                notice,
              )
                ? "routine-notice"
                : undefined
            }
            id="notice"
            key={busy ? "busy" : notice}
            role="status"
            title={notice}
          >
            {busy ? "Procesando…" : notice}
          </span>
          <div id="paper-control-host" />
          {sourcing ? (
            <span id="source-status" />
          ) : (
            <span className="status-format">
              Español{" "}
              {book && (
                <>
                  <i className="desk-rule" />
                  {editing && !preview && !reading && !historyMode
                    ? formatChoice
                    : formats[layout.format]}
                </>
              )}
            </span>
          )}
        </div>

        <main>
          {failure && (
            <div role="alert">
              {failure}{" "}
              {book && !panel && (
                <button
                  disabled={busy}
                  onClick={() => {
                    if (canLeave()) void run(() => reload(book.notebookId));
                  }}
                >
                  Recargar desde disco
                </button>
              )}
            </div>
          )}
          {!book ? (
            <div className="empty">
              <div className="paper">
                <svg viewBox="0 0 104 92" fill="none" aria-hidden="true">
                  <rect
                    x="13"
                    y="15"
                    width="59"
                    height="70"
                    rx="6"
                    transform="rotate(-10 13 15)"
                    fill="#dce7ff"
                    stroke="#82a4eb"
                    strokeWidth="2"
                  />
                  <rect
                    x="29"
                    y="8"
                    width="58"
                    height="74"
                    rx="6"
                    fill="#fff"
                    stroke="#2255bf"
                    strokeWidth="2.5"
                  />
                  <path
                    d="M40 9v72M51 26h25M51 36h19M51 46h23"
                    stroke="#7296df"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <circle cx="80" cy="67" r="15" fill="#2255bf" />
                  <path
                    d="M80 60v14m-7-7h14"
                    stroke="white"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <h1>
                {!ready
                  ? "U-MindFlow"
                  : books.length
                    ? "Elige un cuaderno"
                    : trash.length
                      ? "Crea un cuaderno"
                      : "Crea tu primer cuaderno"}
              </h1>
              <p>
                {!ready
                  ? initial
                  : books.length
                    ? "Abre un cuaderno desde la biblioteca para seguir escribiendo."
                    : "Escribe un nombre para empezar. Puedes organizar tus apuntes ahora o más adelante."}
              </p>
              {ready && trash.length > 0 && (
                <button
                  className="link"
                  onClick={() => showTrash(true)}
                  disabled={busy}
                >
                  Recuperar desde la papelera
                </button>
              )}
              {ready && !books.length && createForm}
            </div>
          ) : panel && book.snapshot && revision ? (
            <ProposalPanel
              intervention={
                panel === "new"
                  ? undefined
                  : records.find((r) => r.proposalId === panel.proposalId)
              }
              key={panel === "new" ? "new" : panel.proposalId + panel.status}
              proposal={panel === "new" ? undefined : panel}
              history={history}
              snapshot={book.snapshot}
              head={revision}
              busy={busy}
              run={run}
              dirty={panelDirty}
              requestId={requestId}
              onDirty={setPanelDirty}
              onResult={onProposal}
              onBack={closePanel}
            />
          ) : indexOnly ? (
            <article className="index-page">
              <div className="row">
                <div>
                  <div className="label">
                    Estructura del documento{" "}
                    {preview ? "· Vista histórica" : ""}
                  </div>
                  <h1>{book.title}</h1>
                  {divided && (
                    <span
                      className="tab-tag"
                      title={tab.title}
                      data-color={tab.color}
                    >
                      {tab.title}
                    </span>
                  )}
                </div>
                <button onClick={() => setIndexOnly(false)}>
                  Ver contenido
                </button>
              </div>
              <Outline
                key={book.notebookId + ":" + tab.id}
                wide
                rows={structure}
                sections={sections}
                onNavigate={navigate}
                onNavigateHeading={navigate}
              />
            </article>
          ) : pair ? (
            <RevisionComparison
              title={book.title}
              history={history}
              pair={pair}
              busy={busy}
              dirty={dirty || !!section.trim()}
              onCompare={compare}
              onHistory={() => {
                setPair(undefined);
                focus(false);
                setDock("history");
              }}
              onRestore={(id: string) => confirmRestore(id)}
              onBack={() => {
                setPair(undefined);
                leaveHistory();
                setDock(undefined);
                setNotice(
                  dirty ? "Cambios sin guardar" : "Comparación finalizada",
                );
              }}
            />
          ) : (
            <PreviewPanes
              pane="pages"
              visible={visualProof}
              className={"workspace" + (visualProof ? " with-pages" : "")}
            >
              <article
                onKeyDown={(e) => {
                  if (
                    !busy &&
                    !preview &&
                    !historyMode &&
                    !reading &&
                    (e.ctrlKey || e.metaKey) &&
                    e.target !== document.getElementById("section")
                  ) {
                    if (e.key.toLowerCase() === "s") {
                      e.preventDefault();
                      save();
                    } else if (e.key.toLowerCase() === "z") {
                      e.preventDefault();
                      if (e.shiftKey) editor.redo();
                      else editor.undo();
                    } else if (e.key.toLowerCase() === "y") {
                      e.preventDefault();
                      editor.redo();
                    }
                  }
                }}
              >
                {showIds && (
                  <code>
                    Cuaderno {book.notebookId}
                    <br />
                    Cabecera {revision ?? "—"}
                  </code>
                )}
                <input
                  id="markdown-file"
                  hidden
                  type="file"
                  ref={file}
                  accept=".md,.markdown,text/markdown"
                  onChange={(e) => {
                    const input = e.target.files?.[0];
                    e.target.value = "";
                    if (input) importFile(input);
                  }}
                />
                <div className="editor-tools">
                  {preview || historyMode ? (
                    <>
                      <button id="back" onClick={leaveHistory}>
                        <Icon name="back" size={16} />
                        Volver al cuaderno
                      </button>
                      <i className="desk-rule" />
                      <span>Historial de versiones</span>
                      <span className="version-mode">
                        {!selected || selected === revision
                          ? "Actual"
                          : "Solo lectura"}{" "}
                        · R{selected ? revisionNumbers.get(selected) : current}
                      </span>
                    </>
                  ) : reading ? (
                    <button id="reading" onClick={() => setReading(false)}>
                      <Icon name="back" />
                      Volver a editar
                    </button>
                  ) : (
                    <>
                      <div className="mode-group">
                        <button
                          id="visual-mode"
                          disabled={busy}
                          aria-pressed={visual && !code}
                          onClick={() => {
                            setVisual(true);
                            setCode(false);
                          }}
                        >
                          Visual
                        </button>
                        <button
                          id="source-mode"
                          title="Código fuente"
                          aria-label="Código fuente"
                          disabled={busy}
                          aria-pressed={code}
                          onClick={() => {
                            capture.current = undefined;
                            setCode(true);
                          }}
                        >
                          <Icon name="code" size={16} /> Fuente
                        </button>
                      </div>

                      {sourcing ? (
                        <>
                          <i className="desk-rule" />
                          {formatChoice}
                        </>
                      ) : (
                        <div id="writing-host" />
                      )}
                    </>
                  )}
                  <details
                    className="writer-more"
                    onKeyDown={(e) => {
                      if (e.key === "Escape") e.currentTarget.open = false;
                    }}
                    onBlur={(e) => {
                      if (
                        e.relatedTarget &&
                        !e.currentTarget.contains(e.relatedTarget)
                      )
                        e.currentTarget.open = false;
                    }}
                  >
                    <summary aria-label="Más opciones del cuaderno">
                      •••
                    </summary>
                    <div
                      className="tool-popup"
                      onClick={(e) => {
                        e.currentTarget.closest("details")!.open = false;
                      }}
                    >
                      {!preview && !reading && (
                        <button
                          id="reading"
                          disabled={busy || !sections.length}
                          aria-pressed={reading}
                          onClick={() => setReading(!reading)}
                        >
                          {reading ? "Volver a editar" : "Leer"}
                        </button>
                      )}
                      {!showTree &&
                        !preview &&
                        !historyMode &&
                        !reading &&
                        !sourcing && (
                          <button
                            id="new-section"
                            disabled={busy || !!parent}
                            onClick={beginSection}
                          >
                            Añadir sección numerada
                          </button>
                        )}
                      <button onClick={() => toggleSide("proposals")}>
                        <Icon name="compare" size={16} />
                        Propuestas y actividades
                      </button>
                      {!preview && !reading && (
                        <>
                          <button
                            id="import"
                            disabled={busy}
                            onClick={() => file.current?.click()}
                          >
                            Importar .md
                          </button>
                          <button
                            id="markdown-mode"
                            disabled={busy}
                            onClick={() => {
                              setVisual(false);
                              setCode(false);
                            }}
                          >
                            Texto por bloques
                          </button>
                        </>
                      )}
                      <button
                        id="export"
                        title="Exportar Markdown · Ctrl+Mayús+M"
                        disabled={
                          busy ||
                          !sections.length ||
                          (!preview && hasBlankTitle)
                        }
                        onClick={exportFile}
                      >
                        Exportar .md
                      </button>
                      <button onClick={() => setShowIds(!showIds)}>
                        {showIds ? "Ocultar IDs" : "Mostrar IDs"}
                      </button>
                      {preview?.revision.proposalId && (
                        <div className="preview">
                          <button
                            disabled={locked}
                            onClick={() =>
                              setPanel(
                                proposals.find(
                                  (p) =>
                                    p.proposalId ===
                                    preview.revision.proposalId,
                                ),
                              )
                            }
                          >
                            Ver procedencia
                          </button>
                        </div>
                      )}
                      {!preview && dirty && (
                        <button
                          className="link"
                          id="discard-draft"
                          onClick={() => {
                            if (canLeave())
                              void run(() => reload(book.notebookId));
                          }}
                        >
                          Descartar cambios
                        </button>
                      )}
                    </div>
                  </details>

                  {sourcing && <span id="source-actions" />}
                  {!preview && !reading && !historyMode && (
                    <div className="undo-actions">
                      <i className="desk-rule" />
                      <button
                        id="undo"
                        title="Deshacer · Ctrl+Z"
                        aria-label="Deshacer"
                        onClick={editor.undo}
                        disabled={!editor.canUndo || busy}
                      >
                        <Icon name="undo" />
                      </button>
                      <button
                        id="redo"
                        title="Rehacer · Ctrl+Y"
                        aria-label="Rehacer"
                        onClick={editor.redo}
                        disabled={!editor.canRedo || busy}
                      >
                        <Icon name="redo" />
                      </button>
                    </div>
                  )}
                </div>
                {canUseTemplates && !historyMode && (
                  <div className="construction-host" ref={mountConstruction} />
                )}
                {!preview && hasBlankTitle && (
                  <p className="warning">
                    Completa los títulos de sección para guardar.
                  </p>
                )}
                {sourcing ? (
                  <SourcePanel
                    key={book.notebookId + ":" + tab.id}
                    suspendProof={printProject}
                    notebookId={book.notebookId}
                    title={book.title}
                    draft={surface}
                    layout={layout}
                    busy={busy}
                    active={currentFile}
                    select={openFile}
                    change={changeTab}
                  />
                ) : (
                  <PaperFrame
                    layout={layout}
                    paired={visualProof}
                    key={book.notebookId + ":" + tab.id}
                    documentKey={book.notebookId + ":" + tab.id}
                    enabled={visual || !!preview || reading || historyMode}
                  >
                    {renderNotebook(false)}
                  </PaperFrame>
                )}
              </article>
              {visualProof && proof ? (
                <div className="live-preview">
                  <LivePages
                    onClose={() => pages(false)}
                    key={book.notebookId + ":" + tab.id}
                    documentKey={book.notebookId + ":" + tab.id}
                    layout={layout}
                    files={proof}
                    notebookId={book.notebookId}
                  >
                    {renderNotebook(true)}
                  </LivePages>
                </div>
              ) : null}
            </PreviewPanes>
          )}
          <div
            id="resume-mentor"
            hidden={!editing || !!side || !!preview || sourcing}
          />
        </main>
        {book && editing && (
          <div
            className="history rail-slot"
            hidden={!side || side === "mentor"}
          >
            <div className="rail-head">
              <Icon
                name={side === "proposals" ? "compare" : "clock"}
                size={20}
              />
              <strong>
                {side === "proposals"
                  ? "Propuestas y actividades"
                  : "Historial"}
              </strong>
              <button
                className="close-side"
                aria-label="Cerrar panel"
                onClick={() =>
                  preview && side === "history"
                    ? leaveHistory()
                    : setDock(undefined)
                }
              >
                <Icon name="close" />
              </button>
            </div>
            <div hidden={side !== "proposals"}>
              {!revision && !dirty && (
                <p>
                  Guarda tu primera revisión para comparar propuestas y
                  practicar.
                </p>
              )}
              {(revision || dirty) && (
                <section className="inbox">
                  {revision && (
                    <div className="study-actions">
                      <button
                        id="practice"
                        disabled={locked || !!preview}
                        title={
                          locked
                            ? "Guarda la revisión para empezar"
                            : "Mi perfil y actividades"
                        }
                        onClick={() => openStudy({})}
                      >
                        Ponerme a prueba
                      </button>
                      <button
                        id="impacts"
                        disabled={locked}
                        title={
                          locked
                            ? "Guarda la revisión para consultar los cambios"
                            : "Seguir dependencias en el mapa"
                        }
                        onClick={() => openImpact({})}
                      >
                        Consecuencias
                      </button>
                    </div>
                  )}
                  <div className="label">
                    Propuestas <span>{waiting.length}</span>
                  </div>
                  <button
                    id="new-proposal"
                    disabled={!revision || locked || !!preview}
                    onClick={() => setPanel("new")}
                  >
                    + Nueva propuesta
                  </button>
                  {(dirty || !!section.trim()) && (
                    <p>Guarda tu edición antes de revisar propuestas.</p>
                  )}
                  {waiting.map((p) => (
                    <button
                      key={p.proposalId}
                      data-proposal={p.status}
                      disabled={locked}
                      onClick={() => setPanel(p)}
                    >
                      <strong>
                        {p.status === "requested"
                          ? "Recibir respuesta"
                          : "Revisar cambios"}
                      </strong>
                      <span>
                        {origins[p.origin]} · Base R
                        {current -
                          history.findIndex(
                            (r) => r.revisionId === p.baseRevisionId,
                          )}
                      </span>
                      {p.baseRevisionId !== revision && (
                        <span className="warning">La base cambió</span>
                      )}
                    </button>
                  ))}
                  {proposals.length > waiting.length && (
                    <details>
                      <summary>
                        Resueltas ({proposals.length - waiting.length})
                      </summary>
                      {proposals
                        .filter((p) => p.againstRevisionId)
                        .map((p) => (
                          <button
                            key={p.proposalId}
                            disabled={locked}
                            data-proposal={p.status}
                            onClick={() => setPanel(p)}
                          >
                            {proposalStatus[p.status]}
                            <span>
                              {origins[p.origin]} · {short(p.proposalId)}
                            </span>
                          </button>
                        ))}
                    </details>
                  )}
                </section>
              )}
            </div>
            <RevisionTimeline
              history={history}
              active={selected ?? revision}
              visible={side === "history"}
              busy={busy}
              locked={locked}
              showIds={showIds}
              compare={(id) => revision && compare(id, revision)}
              restore={confirmRestore}
              inspect={(id) => {
                setDock("history");
                pages(false);
                void run(async () => {
                  const previous = await call("get_revision", {
                    notebookId: book.notebookId,
                    revisionId: id,
                  });
                  setPreview(previous);
                });
              }}
            />
          </div>
        )}
        {study && book && revision && (
          <Learning
            book={book}
            history={history}
            initial={study.section}
            closing={closeStudy}
            onClose={() => openStudy(undefined)}
          />
        )}
        {impact && book && graph && (
          <Impact
            notebookId={book.notebookId}
            history={history}
            graph={graph}
            selected={selected}
            initial={impact.root}
            onClose={() => openImpact(undefined)}
            onMap={() => {
              openImpact(undefined);
              prepareMap();
            }}
            onOpen={(element) =>
              void run(async () => {
                const latest = await call("get_notebook", {
                  notebookId: element.notebookId,
                });
                const historical = latest.snapshot?.sections.some(
                  (s) => s.sectionId === element.sectionId,
                )
                  ? undefined
                  : await call("get_revision", {
                      notebookId: element.notebookId,
                      revisionId: element.revisionId,
                    });
                const opened = await load(element.notebookId, true);
                setTabId(
                  (historical?.snapshot.sections ?? opened).find(
                    (s) => s.sectionId === element.sectionId,
                  )?.divisionId ?? "",
                );
                openImpact(undefined);
                if (historical) setPreview(historical);
                navigate(element.sectionId);
              })
            }
          />
        )}
        {trashOpen && (
          <TrashDialog
            entries={trash}
            paths={paths}
            close={() => showTrash(false)}
            restore={(entry) => {
              showTrash(false);
              organize({ mode: "restore", entry });
            }}
          />
        )}
        {folderDialog && (
          <FolderDialog
            action={folderDialog}
            folders={folders}
            books={books}
            commit={async (change, id) => {
              setBusy(true);
              setFailure("");
              try {
                await applyLibraryEdit(change, id);
              } finally {
                setBusy(false);
              }
            }}
            close={() => {
              if (folderDialog.mode === "restore") showTrash(true);
              organize(undefined);
            }}
          />
        )}
        {book && tabDialog && (
          <DivisionDialog
            book={book.title}
            item={items.find((t) => t.id === tabDialog.id)}
            defaultColor={
              (Object.keys(palette) as (keyof typeof palette)[])[
                (divided ? items.length : 0) % 6
              ]
            }
            close={() => setTabDialog(undefined)}
            save={(title, color) => {
              const result = saveTab(
                local,
                allLayout,
                { title, color },
                tabDialog.id,
                layout.format,
              );
              if (!switchTab(result.id)) return;
              editor.change(result.draft);
              setTabDialog(undefined);
              setNotice("División lista · " + title.trim());
              requestAnimationFrame(() =>
                document.querySelector<HTMLElement>(".ProseMirror")?.focus(),
              );
            }}
          />
        )}
        {restoring && (
          <Modal
            title={"Recuperar R" + revisionNumbers.get(restoring)}
            onClose={() => confirmRestore(undefined)}
          >
            <p>
              Se creará <strong>R{current + 1}</strong> con el contenido de R
              {revisionNumbers.get(restoring)} para todo el cuaderno{" "}
              <strong>{book?.title}</strong>, incluidas sus divisiones.
            </p>
            <div className="restore-path">
              <b>R{revisionNumbers.get(restoring)}</b>
              <Icon name="next" />
              <b>R{current}</b>
              <Icon name="next" />
              <b>R{current + 1}</b>
            </div>
            <p>
              Podrás volver a R{current} desde el historial. Las conversaciones
              se mantienen aparte.
            </p>
            <div className="row restore-actions">
              <button onClick={() => confirmRestore(undefined)}>
                Cancelar
              </button>
              <button
                id="confirm-restore"
                className="primary"
                disabled={locked || restoring === revision}
                onClick={() => {
                  confirmRestore(undefined);
                  restore();
                }}
              >
                Crear R{current + 1}
              </button>
            </div>
          </Modal>
        )}
        {formatChange && (
          <Modal
            title={"Cambiar a " + formats[formatChange]}
            onClose={() => requestFormat(undefined)}
          >
            <p>
              {divided && <>Solo cambiará la división «{tab.title}». </>}
              Se conservarán las secciones, sus recursos y el historial. El
              código exclusivo de otro formato se mostrará como texto.
            </p>
            {formatChange === "latex" && (
              <p>
                La vista de LaTeX muestra la estructura y las fórmulas. Exporta
                el proyecto .tex para compilarlo con tu distribución de LaTeX.
              </p>
            )}
            {formatChange === "typst" && (
              <p>
                Con Typst puedes ver la composición en páginas y generar un PDF
                en este equipo.
              </p>
            )}
            {formatChange === "markdown" && (
              <p>
                El proyecto Markdown omite los estilos de color y tamaño y la
                configuración de página. Seguirán en el cuaderno.
              </p>
            )}
            {layout.preamble && (
              <p>
                El preámbulo actual quedará en la revisión guardada. El nuevo
                formato comienza con sus ajustes básicos.
              </p>
            )}
            <div className="row">
              <button onClick={() => requestFormat(undefined)}>Cancelar</button>
              <button
                className="primary"
                id="confirm-format"
                onClick={() => {
                  changeTab(
                    configure(visible, {
                      ...layout,
                      format: formatChange,
                      preamble: "",
                    }),
                  );
                  requestFormat(undefined);
                }}
              >
                Cambiar formato
              </button>
            </div>
          </Modal>
        )}
        {printProject && book && proof && (
          <Modal
            wide
            title="Páginas del proyecto"
            onClose={() => displayProject(false)}
          >
            <div className="project-publication">
              <Pages files={proof} notebookId={book.notebookId} />
            </div>
            <p className="alternate-edition">
              Este PDF respeta las plantillas y los archivos incluidos.{" "}
              <button
                className="link"
                disabled={!sections.length}
                onClick={() => {
                  displayProject(false);
                  print(true);
                }}
              >
                Usar la plantilla alternativa de libro
              </button>
            </p>
          </Modal>
        )}
        {printing && book && (
          <BookView
            layout={layout}
            notebookId={book.notebookId}
            title={book.title}
            sections={sections}
            state={
              selected
                ? "Revisión histórica · " + short(selected)
                : dirty
                  ? "Borrador actual"
                  : "Revisión " + current
            }
            onClose={() => print(false)}
          />
        )}
        <div className="mentor-slot" hidden={!mentorVisible}>
          {book && assist && (
            <Assistance
              key={book.notebookId + ":" + tab.id}
              onQuote={setQuote}
              visible={mentorVisible}
              revisionNumbers={revisionNumbers}
              onVersions={() => toggleSide("history")}
              onResume={() => {
                pages(false);
                focus(false);
                setDock("mentor");
              }}
              save={
                !preview && dirty && !section.trim() && !hasBlankTitle
                  ? () => save(true)
                  : undefined
              }
              saving={busy}
              failure={failure}
              notebookId={book.notebookId}
              baseRevisionId={revision ?? undefined}
              locked={locked || !!preview}
              sections={sections}
              selection={assist === "history" ? undefined : assist}
              records={records}
              onClose={() => setDock(undefined)}
              onReview={(p) => {
                if (currentBook.current !== book.notebookId) return;
                setPanel(p);
              }}
              onChange={(item) => {
                if (currentBook.current !== item.notebookId) return;
                setRecords((old) => [
                  item,
                  ...old.filter(
                    (r) => r.interventionId !== item.interventionId,
                  ),
                ]);
                if (item.proposalId)
                  void run(async () => {
                    const result = await call("list_proposals", {
                      notebookId: item.notebookId,
                    });
                    if (currentBook.current === item.notebookId)
                      setProposals(result.proposals);
                  });
              }}
            />
          )}
        </div>
        {map && (
          <KnowledgeMap
            onImpact={async (element) => {
              const updated = await call("get_graph", { overview: true });
              if (book?.notebookId !== element.notebookId)
                await load(element.notebookId, true);
              setGraph(updated);
              showMap(undefined);
              openImpact({ root: element.elementId });
            }}
            books={map.notebooks}
            initial={book?.notebookId}
            locked={locked}
            onClose={() => {
              showMap(undefined);
              void run(async () =>
                setGraph(await call("get_graph", { overview: true })),
              );
            }}
            onOpen={async (notebookId, sectionId, revisionId) => {
              const historical = revisionId
                ? await call("get_revision", { notebookId, revisionId })
                : undefined;
              const opened = await load(notebookId, true);
              setTabId(
                (historical?.snapshot.sections ?? opened).find(
                  (s) => s.sectionId === sectionId,
                )?.divisionId ?? "",
              );
              if (historical) setPreview(historical);
              showMap(undefined);
              setGraph(await call("get_graph", { overview: true }));
              if (sectionId) navigate(sectionId);
              else document.querySelector("main")?.scrollTo(0, 0);
            }}
          />
        )}
        {archive && (
          <Archive
            available={ready}
            flush={async () => {
              if (dirty) await safeguard.write();
            }}
            onClose={() => setArchive(false)}
          />
        )}
        {closing && (
          <div className="veil">
            <div role="dialog" aria-modal="true">
              <h2>¿Cerrar el cuaderno?</h2>
              <p>
                {dirty
                  ? "Puedes conservar los cambios del editor sin crear una revisión. Los campos aún sin añadir quedarán fuera."
                  : "Los campos sin guardar se perderán."}
              </p>
              {dirty && (
                <button
                  id="keep-draft"
                  className="primary"
                  disabled={busy}
                  onClick={() =>
                    void run(async () => {
                      try {
                        await safeguard.write();
                        await getCurrentWindow().destroy();
                      } catch (e) {
                        setClosing(false);
                        throw e;
                      }
                    })
                  }
                >
                  Conservar borrador y cerrar
                </button>
              )}
              <button
                id="resume-editing"
                autoFocus
                onClick={() => setClosing(false)}
              >
                Seguir editando
              </button>{" "}
              <button
                disabled={busy}
                onClick={() =>
                  void run(async () => {
                    try {
                      if (dirty) await safeguard.write(true);
                      await getCurrentWindow().destroy();
                    } catch (e) {
                      setClosing(false);
                      throw e;
                    }
                  })
                }
              >
                Cerrar sin guardar
              </button>
            </div>
          </div>
        )}
      </DeskPanes>
    </FigureContext.Provider>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
