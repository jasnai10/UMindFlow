"""Genera o compara las compilaciones internas a partir de originales."""
import argparse
import os
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "10_WORKSPACE" / "struct"
GROUPS = ("00_GOVERNANCE", "01_FOUNDATIONS", "02_REQUIREMENTS", "03_ARCHITECTURE")


def render(group):
    folder = ROOT / group
    parts = [f"# {group} — Compilación auxiliar\n\n"
             "Vista generada. Consultar y editar los originales enlazados. "
             "Los enlaces se resuelven desde esta compilación."]
    for path in sorted(folder.rglob("*.md"), key=lambda p: (p != folder / "README.md", p)):
        def redirect(match):
            target = match[1]
            if re.match(r"^[a-zA-Z][a-zA-Z0-9+.-]*:", target):
                return match[0]
            name, sep, anchor = target.partition("#")
            absolute = path.parent / name if name else path
            return "](" + os.path.relpath(absolute, OUTPUT) + sep + anchor + ")"

        body = re.sub(r"\]\(([^)\n]+)\)", redirect, path.read_text(encoding="utf-8"))
        parts.append(f"---\n\nOriginal [{path.relative_to(ROOT)}]"
                     f"({os.path.relpath(path, OUTPUT)})\n\n{body.rstrip()}")
    return "\n\n".join(parts) + "\n"


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Solo comprobar divergencias")
    args = parser.parse_args()
    differences = []
    for group in GROUPS:
        path = OUTPUT / f"{group.lower()}_compiled.md"
        content = render(group).encode("utf-8")
        if args.check:
            if not path.is_file() or path.read_bytes() != content:
                differences.append(path.name)
        else:
            OUTPUT.mkdir(exist_ok=True)
            path.write_bytes(content)
    if differences:
        raise SystemExit("Compilaciones desactualizadas: " + ", ".join(differences))
    print("Cuatro compilaciones comprobadas." if args.check else "Cuatro compilaciones generadas.")


if __name__ == "__main__":
    main()

