import { useLayoutEffect, type ReactNode, type RefObject } from "react";
import { createPortal } from "react-dom";
import { Icon } from "./WorkspaceIcon";
import "./writingDialog.css";

const symbols = {
  picture:
    "M3 3h18v18H3ZM3 17l6-6 4 4 3-3 5 5M17 8a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Z",
  table: "M2 4h20v16H2ZM2 9h20M2 14.5h20M8.7 9v11M15.3 9v11",
  equation: "M4 4h16v3M4 20h16v-3M16 4H6l8 8-8 8h10",
  sound: "M2 10v4M6 6v12M10 2v20M14 7v10M18 4v16M22 10v4",
  text: "M3 3h18M3 21h18M3 17l4.5-10L12 17M5 14h5M15 9h6m-6 4h6m-6 4h6",
  spacing: "M6 3v18m-4-5 4 5 4-5M18 21V3m-4 5 4-5 4 5",
  columns: "M4 3h16q2 0 2 2v14q0 2-2 2H4q-2 0-2-2V5q0-2 2-2ZM12 3v18",
};

export function ToolIcon({ name }: { name: keyof typeof symbols }) {
  return (
    <svg
      aria-hidden
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={symbols[name]} />
    </svg>
  );
}

export function WritingDialog({
  host,
  dialog,
  close,
  title,
  mode,
  children,
}: {
  host: HTMLElement;
  dialog: RefObject<HTMLDialogElement | null>;
  close: () => void;
  title: string;
  mode: "insert" | "format";
  children: ReactNode;
}) {
  useLayoutEffect(() => {
    const node = dialog.current!;
    node.showModal();
    return () => node.close();
  }, [dialog]);
  return createPortal(
    <dialog
      ref={dialog}
      className={"writing-dialog " + mode + "-dialog"}
      aria-label={title}
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const box = event.currentTarget.getBoundingClientRect();
        if (
          event.clientX < box.left ||
          event.clientX > box.right ||
          event.clientY < box.top ||
          event.clientY > box.bottom
        )
          close();
      }}
    >
      <div className="writing-dialog-title">
        <h2>{title}</h2>
        <button
          type="button"
          className="close-dialog"
          onClick={close}
          aria-label="Cerrar"
        >
          <Icon name="close" />
        </button>
      </div>
      {children}
    </dialog>,
    host.closest(".desk") ?? document.body,
  );
}

export function ToolGroup({
  icon,
  label,
  cls,
  children,
}: {
  icon: ReactNode;
  label: string;
  cls: string;
  children: ReactNode;
}) {
  return (
    <details className={cls} name="format-options">
      <summary>
        {icon}
        {label}
        <Icon name="down" size={15} />
      </summary>
      <div className="tool-choices">{children}</div>
    </details>
  );
}
