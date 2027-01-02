//! Selección sobre bloques de una revisión ya identificada. Ninguna operación de aprendizaje.
use super::{Change, Content, LineStyle, Snapshot, new_content};
use serde::Deserialize;
use std::collections::{BTreeMap, BTreeSet};

#[derive(Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct Suggestion {
    pub change_id: String,
    pub target_block_id: String,
    required_change_ids: Vec<String>,
    #[serde(flatten)]
    operation: Operation,
}

#[derive(Deserialize)]
#[serde(
    tag = "operation",
    rename_all = "camelCase",
    rename_all_fields = "camelCase"
)]
enum Operation {
    ReplaceBlock {
        #[serde(deserialize_with = "new_content")]
        new_content: Content,
    },
    RemoveBlock,
}

#[derive(Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct Decision {
    change_id: String,
    #[serde(flatten)]
    choice: Choice,
}

#[derive(Deserialize)]
#[serde(
    tag = "action",
    rename_all = "camelCase",
    rename_all_fields = "camelCase"
)]
enum Choice {
    Accept,
    Reject,
    Edit {
        #[serde(deserialize_with = "new_content")]
        new_content: Content,
    },
}

#[derive(Debug)]
pub enum MergeError {
    Dependencies,
    Decisions,
    Missing,
    Invalid,
}

impl Suggestion {
    /// Las propuestas de texto anteriores omitían estilos. Si se concilia
    /// sobre otra revisión, prevalece el formato de esa revisión.
    pub fn preserve_text_styles(&mut self, current: &Snapshot, stale: bool) {
        if let Operation::ReplaceBlock {
            new_content: Content::Paragraph { text, styles },
        } = &mut self.operation
            && (stale || styles.is_empty())
        {
            *styles = current.replacement_styles(&self.target_block_id, text, None);
        }
    }
}

impl Snapshot {
    /// La asistencia cambia texto. Cada línea que queda fuera de la edición
    /// conserva su formato aunque cambie el número de saltos del fragmento.
    pub fn replacement_styles(
        &self,
        target: &str,
        next: &str,
        after: Option<&str>,
    ) -> Vec<LineStyle> {
        let Some(block) = self
            .sections
            .iter()
            .flat_map(|section| &section.blocks)
            .find(|block| block.block_id == target)
        else {
            return Vec::new();
        };
        let Content::Paragraph { text, styles } = &block.body else {
            return Vec::new();
        };
        if styles.is_empty() {
            return Vec::new();
        }
        let old_count = text.matches('\n').count() + 1;
        let new_count = next.matches('\n').count() + 1;
        if old_count == new_count {
            return styles.clone();
        }

        // Al editar a mano solo conocemos el resultado completo. En una
        // selección usamos su posición para desambiguar líneas repetidas.
        let suffix = if let Some(right) = after {
            right
                .matches('\n')
                .count()
                .min(old_count.min(new_count) - 1)
        } else {
            let prefix = text
                .split('\n')
                .zip(next.split('\n'))
                .take_while(|(a, b)| a == b)
                .count();
            text.rsplit('\n')
                .zip(next.rsplit('\n'))
                .take(old_count.min(new_count) - prefix)
                .take_while(|(a, b)| a == b)
                .count()
        };
        let mut result = block.styles();
        let tail = result.split_off(old_count - suffix);
        // Una división hereda el estilo de la última línea afectada. En
        // una unión prevalece el de la primera, igual que en MergeBlocks.
        let inherited = result.last().or(tail.first());
        result.resize(new_count - suffix, inherited.cloned().unwrap_or_default());
        result.extend(tail);
        result
    }

    pub fn contains_block(&self, id: &str) -> bool {
        self.sections
            .iter()
            .any(|s| s.blocks.iter().any(|b| b.block_id == id))
    }
    pub fn validate_proposal(&self, changes: &[Suggestion]) -> Result<(), MergeError> {
        let mut targets = BTreeSet::new();
        let mut remaining = BTreeMap::new();
        if changes.is_empty() || changes.len() > 32 {
            return Err(MergeError::Invalid);
        }
        for c in changes {
            if !self.contains_block(&c.target_block_id) {
                return Err(MergeError::Missing);
            }
            if !targets.insert(&c.target_block_id)
                || remaining
                    .insert(&c.change_id, &c.required_change_ids)
                    .is_some()
            {
                return Err(MergeError::Invalid);
            }
        }
        // Extraer primero los cambios ya justificados detecta ciclos y referencias ajenas.
        let mut found = BTreeSet::new();
        while !remaining.is_empty() {
            let size = remaining.len();
            remaining.retain(|id, deps| {
                if deps.iter().all(|dep| found.contains(dep)) {
                    found.insert(*id);
                    false
                } else {
                    true
                }
            });
            if size == remaining.len() {
                return Err(MergeError::Dependencies);
            }
        }
        Ok(())
    }

    pub fn merge(
        self,
        changes: Vec<Suggestion>,
        decisions: Vec<Decision>,
        stale: bool,
    ) -> Result<Self, MergeError> {
        let mut choices = BTreeMap::new();
        for d in decisions {
            if choices.insert(d.change_id, d.choice).is_some() {
                return Err(MergeError::Decisions);
            }
        }
        if changes.len() != choices.len() {
            return Err(MergeError::Decisions);
        }
        for c in &changes {
            let action = choices.get(&c.change_id).ok_or(MergeError::Decisions)?;
            if !matches!(action, Choice::Reject)
                && c.required_change_ids
                    .iter()
                    .any(|id| matches!(choices.get(id), Some(Choice::Reject) | None))
            {
                return Err(MergeError::Dependencies);
            }
        }
        let mut edits = Vec::new();
        for c in changes {
            let target_block_id = c.target_block_id;
            let mut operation = match choices.remove(&c.change_id).ok_or(MergeError::Decisions)? {
                Choice::Reject => continue,
                Choice::Accept => c.operation,
                Choice::Edit { mut new_content } => {
                    // El editor de texto de la propuesta puede omitir estilos.
                    if let Content::Paragraph { text, styles } = &mut new_content
                        && styles.is_empty()
                    {
                        *styles = self.replacement_styles(&target_block_id, text, None);
                    }
                    Operation::ReplaceBlock { new_content }
                }
            };
            let current = self
                .sections
                .iter()
                .flat_map(|s| &s.blocks)
                .find(|b| b.block_id == target_block_id)
                .ok_or(MergeError::Missing)?;
            // La conciliación de un nuevo texto respeta el formato que el
            // estudiante aplicó al título después de solicitar el cambio.
            if let Content::Heading { style: live, .. } = &current.body
                && let Operation::ReplaceBlock {
                    new_content: Content::Heading { style, .. },
                } = &mut operation
                && (stale || style.is_empty())
            {
                style.clone_from(live);
            }
            edits.push(match operation {
                Operation::ReplaceBlock { new_content } => Change::ReplaceBlock {
                    target_block_id,
                    new_content,
                },
                Operation::RemoveBlock => Change::RemoveBlock { target_block_id },
            });
        }
        if edits.is_empty() {
            return Err(MergeError::Decisions);
        }
        self.edit(edits)
            .map(|(snapshot, _)| snapshot)
            .map_err(|_| MergeError::Invalid)
    }
}
