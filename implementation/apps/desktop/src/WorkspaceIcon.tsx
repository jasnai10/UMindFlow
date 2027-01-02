const paths = {
  down: "m6 10 6 6 6-6",
  right: "m10 6 6 6-6 6",
  back: "M20 12H4m7-7-7 7 7 7",
  next: "M4 12h16m-7-7 7 7-7 7",
  export: "M12 3v12m-5-5 5 5 5-5M3 15v4q0 1 2 1h14q2 0 2-1v-4",
  list: "M8 6h13M8 12h13M8 18h13M3 6h.6M3 12h.6M3 18h.6",
  align: "M3 5h18M3 10h13M3 15h18M3 20h10",
  link: "M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-2 2m3 6a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l2-2",
  delete: "M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15m-8 4v7m4-7v7",
  folderOpen: "M3 18 2 6q0-2 2-2h5l3 3h7q2 0 2 2M3 20l2-9h18l-2 9Z",
  folder: "M2 18V6q0-2 2-2h5l3 3h8q2 0 2 2v9q0 2-2 2H4q-2 0-2-2Z",

  close: "m6 6 12 12M6 18 18 6",
  plus: "M5 12h14M12 5v14",
  book: "M6 3h13v18H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM4 18q0-2 2-2h13M8 3v13m4-9h4",
  sheet: "M5 21V3h9l5 5v13H5Zm8-18v6h6m-10 4h6m-6 4h5",
  panel: "M4 3.5h16q2 0 2 2v13q0 2-2 2H4q-2 0-2-2v-13q0-2 2-2ZM9 4v16",
  clock: "M4 7a9 9 0 1 1-1 8M3 3v6h6m3-2v5l4 2",
  search: "M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 5 6 6",
  focus: "M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5",
  sun: "M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0ZM12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4",
  moon: "M21 14a9.4 9.4 0 1 1-11-11 9 9 0 0 0 11 11Z",
  pencil: "M4 16 17 3l4 4L8 20l-5 1zM14 6l4 4",
  code: "m7 6-5 6 5 6m10-12 5 6-5 6M14 3l-4 18",
  undo: "M9 5 3 11l6 6M3 11h10q7 0 7 8",
  redo: "m15 5 6 6-6 6m6-6H11q-7 0-7 8",
  grid: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  panes:
    "M4 4h16q1 0 1 1v14q0 1-1 1H4q-1 0-1-1V5q0-1 1-1ZM12 4v16M6 8h3m-3 4h3m6-4h3m-3 4h3",
  compare: "M3 4h18v16H3zM12 2v20m-6-13h3m6 6h3",
  save: "M4 3h13l4 4v14H3V3ZM8 3v6h8V3m-9 18v-8h10v8",
};
export function Icon({
  name,
  size = 18,
}: {
  name: keyof typeof paths | "mentor";
  size?: number;
}) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {name === "mentor" ? (
        Array.from({ length: 9 }, (_, i) => (
          <ellipse
            key={i}
            cx="12"
            cy="7.3"
            rx="3.45"
            ry="6"
            transform={"rotate(" + i * 40 + " 12 12)"}
            strokeWidth="1.32"
          />
        ))
      ) : (
        <path d={paths[name]} />
      )}
    </svg>
  );
}
export function Mark() {
  return (
    <svg
      width="34"
      height="34"
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
    >
      <rect width="36" height="36" rx="10" fill="#5953df" />
      <path d="M6 11q8 0 12 6v11q-5-5-12-5Z" fill="#fff" />
      <path d="M30 11q-8 0-12 6v11q5-5 12-5Z" fill="#d2d2ff" />
      <path d="M18 14C13 9 16 6 24 5q0 5-6 9" fill="#bdf4fe" />
    </svg>
  );
}
