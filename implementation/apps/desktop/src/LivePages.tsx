import { useState, type ReactNode } from "react";
import type { PageLayout } from "./contracts.generated";
import { PaperFrame } from "./PaperFrame";
import { Pages, ClosePreview } from "./SourcePanel";
import { Icon } from "./WorkspaceIcon";
import type { Files } from "./project";

// La vista paginada comparte el documento con el editor. La prueba de imprenta
// se compone bajo demanda con el proyecto real, incluidas las plantillas.
export function LivePages({
  files,
  notebookId,
  documentKey,
  layout,
  children,
  onClose,
}: {
  files: Files;
  notebookId: string;
  documentKey: string;
  layout: PageLayout;
  children: ReactNode;
  onClose: () => void;
}) {
  const [pdf, showPdf] = useState(false);
  const selector = (
    <select
      className="page-output"
      aria-label="Vista del panel derecho"
      value={pdf ? "pdf" : "notebook"}
      onChange={(e) => showPdf(e.target.value === "pdf")}
    >
      <option value="notebook">Vista paginada</option>
      <option value="pdf">PDF de Typst</option>
    </select>
  );
  if (pdf)
    return (
      <Pages
        paired
        onClose={onClose}
        selector={selector}
        notebookId={notebookId}
        files={files}
      />
    );
  return (
    <section
      className="source-proof notebook-preview"
      aria-label="Vista paginada del cuaderno"
    >
      <div className="source-strip">
        <Icon name="sheet" size={16} />
        {selector}
        <div id="mirror-control-host" />
        <button
          type="button"
          aria-label="Ver PDF de Typst"
          onClick={() => showPdf(true)}
          title="Comprobar el PDF de Typst antes de descargar"
        >
          <Icon name="export" size={16} />
        </button>
        <ClosePreview onClose={onClose} />
      </div>
      <article className="mirror-body">
        <PaperFrame
          enabled
          paired
          mirror
          documentKey={documentKey}
          layout={layout}
        >
          {children}
        </PaperFrame>
      </article>
    </section>
  );
}
