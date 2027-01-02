import { families, type Family } from "./fontFamilies";
import type { LineStyle } from "./contracts.generated";

type Picker<T> = {
  label: string;
  value?: T;
  disabled?: boolean;
  change: (value?: T) => void;
};
export function FamilyPicker({
  label,
  value,
  disabled,
  change,
}: Picker<Family>) {
  return (
    <select
      className="family-picker"
      disabled={disabled}
      aria-label={label}
      title={
        label +
        " · " +
        (value ?? "Predeterminada") +
        " · Se aplica al párrafo o título completo"
      }
      value={value ?? ""}
      onChange={(e) => change(families.find((f) => f === e.target.value))}
    >
      <option value="">Original</option>
      {families.map((font) => (
        <option key={font} style={{ fontFamily: font }}>
          {font}
        </option>
      ))}
    </select>
  );
}
export function SpacingPicker({
  label,
  value,
  disabled,
  change,
}: Picker<LineStyle["spacing"]>) {
  return (
    <select
      className="spacing-picker"
      aria-label={label}
      title={label}
      value={value ?? ""}
      disabled={disabled}
      onChange={(e) =>
        change(
          (Number(e.target.value) || undefined) as
            LineStyle["spacing"] | undefined,
        )
      }
    >
      <option value="">↕ Auto</option>
      {[1, 1.15, 1.5, 2].map((n) => (
        <option key={n} value={n}>
          ↕ {String(n).replace(".", ",")}
        </option>
      ))}
    </select>
  );
}
export function IndentIcon({ by }: { by: number }) {
  return (
    <svg
      aria-hidden
      width="18"
      height="18"
      viewBox="0 0 20 20"
      stroke="currentColor"
      fill="none"
      strokeWidth="1.55"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2 3h16M9 8h9M9 12h9M2 17h16" />
      <path d={by > 0 ? "M2 7l3 3-3 3" : "M5 7l-3 3 3 3"} />
    </svg>
  );
}
