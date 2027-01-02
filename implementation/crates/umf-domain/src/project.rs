//! Árbol de fuentes relativo al cuaderno. Nunca admite rutas del equipo.
use serde::{Deserialize, Serialize};
use std::collections::BTreeMap;

#[derive(Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct ProjectEntry {
    pub path: String,
    pub kind: String,
    pub text: String,
    #[serde(default, rename = "assetId", skip_serializing_if = "Option::is_none")]
    pub asset_id: Option<String>,
}

pub fn valid_project(entries: &[ProjectEntry]) -> bool {
    let mut paths = BTreeMap::new();
    let mut bytes = 0;
    if entries.len() > 512 {
        return false;
    }
    for entry in entries {
        let path = &entry.path;
        let folder = entry.kind == "folder";
        bytes += entry.text.len();
        if path.is_empty()
            || path.len() > 240
            || path.split('/').count() > 16
            || path.split('/').any(|name| {
                name.is_empty()
                    || name.starts_with('.')
                    || name.ends_with('.')
                    || name.trim() != name
                    || name
                        .chars()
                        .any(|c| !(c.is_alphanumeric() || " ._()-".contains(c)))
            })
            || matches!(
                path.split('/')
                    .next()
                    .unwrap_or_default()
                    .to_lowercase()
                    .as_str(),
                "main.typ"
                    | "main.md"
                    | "main.tex"
                    | "diagnostics"
                    | "output"
                    | "page.png"
                    | "book.pdf"
            )
            || (!path.contains('/') && (path.starts_with("figure-") || path.starts_with("media-")))
            || paths.insert(path.as_str(), folder).is_some()
            || bytes > 8 * 1024 * 1024
            || entry.text.len() > 1024 * 1024
            || (entry.asset_id.is_some() != (entry.kind == "image"))
            || if entry.kind == "image" {
                !path.ends_with(".png") || !entry.text.is_empty()
            } else if folder {
                !entry.text.is_empty()
            } else {
                entry.kind != "file"
                    || !matches!(
                        path.rsplit_once('.').map(|x| x.1),
                        Some(
                            "typ" | "md" | "tex" | "bib" | "txt" | "csv" | "json" | "yaml" | "yml"
                        )
                    )
            }
        {
            return false;
        }
    }
    paths.keys().all(|p| {
        p.rsplit_once('/')
            .is_none_or(|(parent, _)| paths.get(parent) == Some(&true))
    })
}

#[cfg(test)]
mod tests {
    use super::*;
    fn entry(path: &str, kind: &str) -> ProjectEntry {
        ProjectEntry {
            path: path.into(),
            kind: kind.into(),
            text: String::new(),
            asset_id: None,
        }
    }
    #[test]
    fn relative_paths_and_explicit_folders() {
        for path in [
            "../x.typ",
            "/x.typ",
            "sec/a.typ",
            "a\\\\b.typ",
            "main.typ",
            "book.pdf",
            "x.sh",
            "a\\nb.typ",
            "a/../x.typ",
            "zz/.x.typ",
            "figure-1.typ",
        ] {
            assert!(!valid_project(&[entry(path, "file")]), "{path}");
        }
        assert!(valid_project(&[
            entry("sec/teoría.typ", "file"),
            entry("sec", "folder")
        ]));
        assert!(!valid_project(&[
            entry("sec", "folder"),
            entry("sec", "folder")
        ]));
        assert!(!valid_project(&[
            entry("a.typ", "file"),
            entry("a.typ/b.typ", "file")
        ]));
    }
}
