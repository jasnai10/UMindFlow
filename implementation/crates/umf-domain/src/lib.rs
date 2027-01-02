//! Edición pura de una copia. La posición solo tiene sentido entre hermanos.
pub mod project;
use serde::{Deserialize, Serialize};
use std::collections::{BTreeMap, HashMap, HashSet};
use uuid::Uuid;

pub type Assignments = BTreeMap<String, String>;

#[derive(Debug, PartialEq)]
pub enum EditError {
    Missing,
    Cycle,
    InvalidPosition,
    Duplicate,
    InvalidText,
}

#[derive(Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct Snapshot {
    pub schema_version: u32,
    pub notebook_id: String,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    layout: Option<PageLayout>,
    sections: Vec<Section>,
}
#[derive(Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
struct Section {
    #[serde(default, skip_serializing_if = "std::ops::Not::not")]
    is_body: bool,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    division_id: Option<String>,
    section_id: String,
    title: String,
    #[serde(default, skip_serializing_if = "TitleStyle::is_empty")]
    title_style: TitleStyle,
    parent_section_id: Option<String>,
    blocks: Vec<Block>,
}
#[derive(Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
struct Block {
    block_id: String,
    #[serde(default, skip_serializing_if = "Vec::is_empty")]
    predecessor_ids: Vec<String>,
    #[serde(flatten)]
    body: Content,
}

#[derive(Serialize, Deserialize)]
#[serde(tag = "type", content = "content", rename_all = "camelCase")]
pub enum Content {
    Resource {
        kind: String,
        detail: String,
        text: String,
        #[serde(default, skip_serializing_if = "Option::is_none")]
        start: Option<f64>,
        #[serde(default, skip_serializing_if = "Option::is_none")]
        end: Option<f64>,
    },
    Paragraph {
        text: String,
        #[serde(default, skip_serializing_if = "Vec::is_empty")]
        styles: Vec<LineStyle>,
    },
    Heading {
        level: u8,
        text: String,
        #[serde(default, skip_serializing_if = "TitleStyle::is_empty")]
        style: TitleStyle,
    },
    List {
        items: Vec<String>,
    },
    Image {
        #[serde(rename = "assetId")]
        asset_id: String,
        caption: String,
    },
    Note {
        role: String,
        text: String,
    },
    Equation {
        #[serde(default = "latex")]
        format: String,
        source: String,
    },
}

#[derive(Serialize, Deserialize)]
pub struct PageLayout {
    #[serde(default, rename = "baseTab", skip_serializing_if = "Option::is_none")]
    base_tab: Option<Tab>,
    #[serde(default, skip_serializing_if = "Vec::is_empty")]
    divisions: Vec<Division>,
    #[serde(flatten)]
    document: DocumentLayout,
}
#[derive(Serialize, Deserialize)]
struct Tab {
    title: String,
    color: String,
}
#[derive(Serialize, Deserialize)]
struct Division {
    id: String,
    title: String,
    color: String,
    layout: DocumentLayout,
}

/// Los atributos ausentes heredan el estilo de la plantilla. Un valor falso
/// explícito permite desactivar, por ejemplo, la negrita de un título.
#[derive(Serialize, Deserialize, Default, Clone, PartialEq)]
#[serde(default, deny_unknown_fields)]
pub struct TitleStyle {
    #[serde(default, skip_serializing_if = "Option::is_none")]
    font: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    spacing: Option<f64>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    indent: Option<u8>,
    #[serde(skip_serializing_if = "Option::is_none")]
    size: Option<u8>,
    #[serde(skip_serializing_if = "Option::is_none")]
    bold: Option<bool>,
    #[serde(skip_serializing_if = "Option::is_none")]
    italic: Option<bool>,
    #[serde(skip_serializing_if = "Option::is_none")]
    underline: Option<bool>,
    #[serde(skip_serializing_if = "Option::is_none")]
    color: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    align: Option<String>,
}
impl TitleStyle {
    fn is_empty(&self) -> bool {
        self == &Self::default()
    }
}

#[derive(Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
struct DocumentLayout {
    #[serde(default, skip_serializing_if = "TitleStyle::is_empty")]
    print_title_style: TitleStyle,
    #[serde(default, skip_serializing_if = "TitleStyle::is_empty")]
    header_style: TitleStyle,
    #[serde(default, skip_serializing_if = "TitleStyle::is_empty")]
    footer_style: TitleStyle,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    front: Option<FrontMatter>,
    #[serde(default, skip_serializing_if = "Vec::is_empty")]
    entries: Vec<project::ProjectEntry>,
    #[serde(default, skip_serializing_if = "String::is_empty")]
    print_title: String,
    format: String,
    columns: u8,
    header: String,
    footer: String,
    preamble: String,
}

#[derive(Serialize, Deserialize, Default)]
#[serde(default)]
struct FrontMatter {
    #[serde(skip_serializing_if = "std::ops::Not::not")]
    cover: bool,
    #[serde(skip_serializing_if = "std::ops::Not::not")]
    contents: bool,
    #[serde(skip_serializing_if = "std::ops::Not::not")]
    figures: bool,
    #[serde(skip_serializing_if = "std::ops::Not::not")]
    tables: bool,
    #[serde(skip_serializing_if = "std::ops::Not::not")]
    folios: bool,
    #[serde(skip_serializing_if = "String::is_empty")]
    institution: String,
    #[serde(skip_serializing_if = "String::is_empty")]
    program: String,
    #[serde(skip_serializing_if = "String::is_empty")]
    course: String,
    #[serde(skip_serializing_if = "String::is_empty")]
    label: String,
    #[serde(skip_serializing_if = "String::is_empty")]
    team: String,
    #[serde(skip_serializing_if = "String::is_empty")]
    date: String,
    #[serde(skip_serializing_if = "String::is_empty")]
    emblem: String,
    #[serde(skip_serializing_if = "String::is_empty")]
    author: String,
    #[serde(skip_serializing_if = "String::is_empty")]
    summary: String,
}
impl DocumentLayout {
    fn has_title_styles(&self) -> bool {
        !self.print_title_style.is_empty()
            || !self.header_style.is_empty()
            || !self.footer_style.is_empty()
    }
    fn valid(&self) -> bool {
        (1..=6).contains(&self.columns)
            && project::valid_project(&self.entries)
            && self.front.as_ref().is_none_or(|f| {
                f.emblem.is_empty()
                    || self
                        .entries
                        .iter()
                        .any(|e| e.kind == "image" && e.path == f.emblem)
            })
    }
}

#[derive(Serialize, Deserialize, Clone)]
pub struct LineStyle {
    #[serde(default, skip_serializing_if = "Option::is_none")]
    font: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    columns: Option<u8>,
    align: String,
    spacing: f64,
    indent: u8,
}
impl Default for LineStyle {
    fn default() -> Self {
        Self {
            font: None,
            columns: None,
            align: "left".into(),
            spacing: 1.15,
            indent: 0,
        }
    }
}

fn latex() -> String {
    "latex".into()
}

// En el intercambio de edición los campos de contenido viajan junto al tipo.
fn new_content<'de, D: serde::Deserializer<'de>>(d: D) -> Result<Content, D::Error> {
    let mut fields = serde_json::Map::deserialize(d)?;
    let kind = fields.remove("type");
    serde_json::from_value(serde_json::json!({"type": kind, "content": fields}))
        .map_err(serde::de::Error::custom)
}

impl Block {
    fn styles(&self) -> Vec<LineStyle> {
        if let Content::Paragraph { text, styles } = &self.body {
            let mut result = styles.clone();
            result.resize(text.matches('\n').count() + 1, LineStyle::default());
            result
        } else {
            Vec::new()
        }
    }
    fn paragraph(&self) -> Result<&str, EditError> {
        match &self.body {
            Content::Paragraph { text, .. } => Ok(text),
            _ => Err(EditError::InvalidText),
        }
    }
}

#[derive(Deserialize)]
#[serde(
    tag = "operation",
    rename_all = "camelCase",
    rename_all_fields = "camelCase"
)]
pub enum Change {
    SetLayout {
        layout: Box<PageLayout>,
    },
    CreateSection {
        #[serde(default)]
        is_body: bool,
        #[serde(default)]
        division_id: Option<String>,
        section_id: String,
        parent_section_id: Option<String>,
        title: String,
        index: usize,
    },
    MoveSection {
        section_id: String,
        parent_section_id: Option<String>,
        index: usize,
    },
    RenameSection {
        section_id: String,
        title: String,
    },
    StyleSection {
        section_id: String,
        style: TitleStyle,
    },
    RemoveSection {
        section_id: String,
    },
    InsertBlock {
        section_id: String,
        block_id: String,
        #[serde(deserialize_with = "new_content")]
        new_content: Content,
        index: usize,
    },
    ReplaceBlock {
        target_block_id: String,
        #[serde(deserialize_with = "new_content")]
        new_content: Content,
    },
    MoveBlock {
        target_block_id: String,
        index: usize,
        section_id: Option<String>,
    },
    RemoveBlock {
        target_block_id: String,
    },
    SplitBlock {
        target_block_id: String,
        offset: usize,
        left_block_id: String,
        right_block_id: String,
    },
    MergeBlocks {
        first_block_id: String,
        second_block_id: String,
        block_id: String,
    },
}

fn assign(ids: &mut Assignments, local: String) -> Result<String, EditError> {
    let id = Uuid::new_v4().to_string();
    if ids.insert(local, id.clone()).is_some() {
        return Err(EditError::Duplicate);
    }
    Ok(id)
}
impl Snapshot {
    pub fn empty(notebook_id: &str) -> Self {
        Self {
            schema_version: 6,
            layout: None,
            notebook_id: notebook_id.to_owned(),
            sections: vec![],
        }
    }

    // Cada grupo de hermanos conserva su orden en la lista plana.
    fn place(
        &mut self,
        mut item: Section,
        parent: Option<String>,
        index: usize,
    ) -> Result<(), EditError> {
        // En cada división, un único cuerpo libre puede preceder a las secciones con nombre.
        if (item.is_body && (parent.is_some() || index != 0))
            || self.sections.iter().any(|s| {
                s.division_id == item.division_id
                    && s.is_body
                    && (item.is_body
                        || parent.as_ref() == Some(&s.section_id)
                        || (parent.is_none() && index == 0))
            })
        {
            return Err(EditError::InvalidPosition);
        }
        let mut next = parent.as_deref();
        let mut depth = 0;
        while let Some(id) = next {
            if id == item.section_id || depth >= self.sections.len() {
                return Err(EditError::Cycle);
            }
            next = self
                .sections
                .iter()
                .find(|s| s.section_id == id && s.division_id == item.division_id)
                .ok_or(EditError::Missing)?
                .parent_section_id
                .as_deref();
            depth += 1;
        }
        let positions: Vec<_> = self
            .sections
            .iter()
            .enumerate()
            .filter(|(_, s)| s.parent_section_id == parent && s.division_id == item.division_id)
            .map(|(i, _)| i)
            .collect();
        if index > positions.len() {
            return Err(EditError::InvalidPosition);
        }
        let at = positions.get(index).copied().unwrap_or(self.sections.len());
        item.parent_section_id = parent;
        self.sections.insert(at, item);
        Ok(())
    }

    fn remove_section(&mut self, id: &str) -> Result<(), EditError> {
        let root = self
            .sections
            .iter()
            .find(|s| s.section_id == id)
            .ok_or(EditError::Missing)?;
        // Los descendientes pueden aparecer antes del padre tras mover una sección.
        // Recorrer por identidad evita depender del orden o de la profundidad.
        let mut children: HashMap<&str, Vec<&Section>> = HashMap::new();
        for section in &self.sections {
            if let Some(parent) = section.parent_section_id.as_deref() {
                children.entry(parent).or_default().push(section);
            }
        }
        let mut removed = HashSet::new();
        let mut pending = vec![root];
        while let Some(section) = pending.pop() {
            if section.is_body || section.division_id != root.division_id {
                return Err(EditError::InvalidPosition);
            }
            if !removed.insert(section.section_id.clone()) {
                return Err(EditError::Cycle);
            }
            if let Some(branch) = children.get(section.section_id.as_str()) {
                pending.extend_from_slice(branch);
            }
        }
        self.sections.retain(|s| !removed.contains(&s.section_id));
        Ok(())
    }

    fn block_position(&self, id: &str) -> Result<(usize, usize), EditError> {
        self.sections
            .iter()
            .enumerate()
            .find_map(|(i, s)| {
                s.blocks
                    .iter()
                    .position(|b| b.block_id == id)
                    .map(|j| (i, j))
            })
            .ok_or(EditError::Missing)
    }

    fn locate(&mut self, id: &str) -> Result<(&mut Vec<Block>, usize), EditError> {
        let (section, index) = self.block_position(id)?;
        Ok((&mut self.sections[section].blocks, index))
    }

    fn move_block(
        &mut self,
        id: &str,
        destination: Option<String>,
        index: usize,
    ) -> Result<(), EditError> {
        let (from, previous) = self.block_position(id)?;
        let to = if let Some(section_id) = destination {
            self.sections
                .iter()
                .position(|s| s.section_id == section_id)
                .ok_or(EditError::Missing)?
        } else {
            from
        };
        // El índice se expresa sobre el destino una vez retirado el bloque.
        let length = self.sections[to].blocks.len() - usize::from(from == to);
        if self.sections[from].division_id != self.sections[to].division_id || index > length {
            return Err(EditError::InvalidPosition);
        }
        let block = self.sections[from].blocks.remove(previous);
        self.sections[to].blocks.insert(index, block);
        Ok(())
    }

    fn has_title_styles(&self) -> bool {
        self.layout.as_ref().is_some_and(|layout| {
            layout.document.has_title_styles()
                || layout.divisions.iter().any(|d| d.layout.has_title_styles())
        }) || self.sections.iter().any(|section| {
            !section.title_style.is_empty()
                || section.blocks.iter().any(|block| {
                    matches!(&block.body, Content::Heading { style, .. } if !style.is_empty())
                })
        })
    }

    pub fn edit(mut self, changes: Vec<Change>) -> Result<(Self, Assignments), EditError> {
        let mut ids = Assignments::new();
        for change in changes {
            let resolve = |id: String| ids.get(&id).cloned().unwrap_or(id);
            match change {
                Change::SetLayout { layout } => {
                    let mut names = std::collections::BTreeSet::new();
                    if !layout.document.valid()
                        || !layout.divisions.iter().all(|d| {
                            names.insert(&d.id) && !d.title.trim().is_empty() && d.layout.valid()
                        })
                    {
                        return Err(EditError::InvalidText);
                    }
                    self.layout = Some(*layout);
                }
                Change::CreateSection {
                    is_body,
                    division_id,
                    section_id,
                    parent_section_id,
                    title,
                    index,
                } => {
                    if title.trim().is_empty() {
                        return Err(EditError::InvalidText);
                    }
                    let parent = parent_section_id.map(resolve);
                    let section_id = assign(&mut ids, section_id)?;
                    self.place(
                        Section {
                            is_body,
                            division_id,
                            section_id,
                            title,
                            title_style: TitleStyle::default(),
                            parent_section_id: None,
                            blocks: vec![],
                        },
                        parent,
                        index,
                    )?;
                }
                Change::MoveSection {
                    section_id,
                    parent_section_id,
                    index,
                } => {
                    let id = resolve(section_id);
                    let pos = self
                        .sections
                        .iter()
                        .position(|s| s.section_id == id)
                        .ok_or(EditError::Missing)?;
                    let section = self.sections.remove(pos);
                    self.place(section, parent_section_id.map(resolve), index)?;
                }
                Change::RenameSection { section_id, title } => {
                    if title.trim().is_empty() {
                        return Err(EditError::InvalidText);
                    }
                    let id = resolve(section_id);
                    self.sections
                        .iter_mut()
                        .find(|s| s.section_id == id)
                        .ok_or(EditError::Missing)?
                        .title = title;
                }
                Change::StyleSection { section_id, style } => {
                    let id = resolve(section_id);
                    let section = self
                        .sections
                        .iter_mut()
                        .find(|s| s.section_id == id)
                        .ok_or(EditError::Missing)?;
                    if section.is_body {
                        return Err(EditError::InvalidPosition);
                    }
                    section.title_style = style;
                }
                Change::RemoveSection { section_id } => {
                    self.remove_section(&resolve(section_id))?
                }
                Change::InsertBlock {
                    section_id,
                    block_id,
                    new_content,
                    index,
                } => {
                    let id = resolve(section_id);
                    let section = self
                        .sections
                        .iter_mut()
                        .find(|s| s.section_id == id)
                        .ok_or(EditError::Missing)?;
                    if index > section.blocks.len() {
                        return Err(EditError::InvalidPosition);
                    }
                    section.blocks.insert(
                        index,
                        Block {
                            block_id: assign(&mut ids, block_id)?,
                            predecessor_ids: vec![],
                            body: new_content,
                        },
                    );
                }
                Change::ReplaceBlock {
                    target_block_id,
                    new_content,
                } => {
                    let (blocks, index) = self.locate(&resolve(target_block_id))?;
                    blocks[index].body = new_content;
                }
                Change::MoveBlock {
                    target_block_id,
                    index,
                    section_id,
                } => self.move_block(&resolve(target_block_id), section_id.map(resolve), index)?,
                Change::RemoveBlock { target_block_id } => {
                    let (blocks, index) = self.locate(&resolve(target_block_id))?;
                    blocks.remove(index);
                }
                Change::SplitBlock {
                    target_block_id,
                    offset,
                    left_block_id,
                    right_block_id,
                } => {
                    let id = resolve(target_block_id);
                    let (blocks, index) = self.locate(&id)?;
                    let text = blocks[index].paragraph()?;
                    // El desplazamiento cuenta valores escalares Unicode, nunca bytes.
                    let (at, _) = text
                        .char_indices()
                        .nth(offset)
                        .filter(|(at, _)| *at > 0)
                        .ok_or(EditError::InvalidPosition)?;
                    let (left, right) = text.split_at(at);
                    let mut styles = blocks[index].styles();
                    let rest = styles.split_off(left.matches('\n').count());
                    styles.push(rest[0].clone());
                    let mut successor =
                        |local, part: &str, styles: Vec<LineStyle>| -> Result<Block, EditError> {
                            Ok(Block {
                                block_id: assign(&mut ids, local)?,
                                predecessor_ids: vec![id.clone()],
                                body: Content::Paragraph {
                                    text: part.into(),
                                    styles,
                                },
                            })
                        };
                    let pair = [
                        successor(left_block_id, left, styles)?,
                        successor(right_block_id, right, rest)?,
                    ];
                    blocks.splice(index..=index, pair);
                }
                Change::MergeBlocks {
                    first_block_id,
                    second_block_id,
                    block_id,
                } => {
                    let first = resolve(first_block_id);
                    let second = resolve(second_block_id);
                    let (blocks, index) = self.locate(&first)?;
                    let next = blocks
                        .get(index + 1)
                        .filter(|b| b.block_id == second)
                        .ok_or(EditError::InvalidPosition)?;
                    let text = format!("{}{}", blocks[index].paragraph()?, next.paragraph()?);
                    let mut styles = blocks[index].styles();
                    styles.extend(next.styles().into_iter().skip(1));
                    let merged = Block {
                        block_id: assign(&mut ids, block_id)?,
                        predecessor_ids: vec![first, second],
                        body: Content::Paragraph { text, styles },
                    };
                    blocks.splice(index..=index + 1, [merged]);
                }
            }
        }
        // El diseño puede llegar al final del lote que añade la primera sección.
        if self
            .sections
            .iter()
            .filter_map(|s| s.division_id.as_ref())
            .any(|id| {
                !self
                    .layout
                    .as_ref()
                    .is_some_and(|l| l.divisions.iter().any(|d| d.id == *id))
            })
        {
            return Err(EditError::InvalidPosition);
        }
        // La versión depende del estado final del lote, incluso al quitar
        // el último estilo, sin modificar las revisiones anteriores.
        self.schema_version = if self.layout.as_ref().is_some_and(|layout| {
            layout.document.columns > 2 || layout.divisions.iter().any(|d| d.layout.columns > 2)
        }) {
            8
        } else if self.has_title_styles() {
            7
        } else {
            6
        };
        Ok((self, ids))
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use serde_json::json;

    #[test]
    fn remove_section_follows_descendants_after_moving_their_parent() {
        let changes = json!([
            {"operation":"createSection","sectionId":"local-a","title":"A","parentSectionId":null,"index":0},
            {"operation":"createSection","sectionId":"local-b","title":"B","parentSectionId":null,"index":1},
            {"operation":"createSection","sectionId":"local-c","title":"C","parentSectionId":"local-a","index":0},
            {"operation":"createSection","sectionId":"local-d","title":"D","parentSectionId":"local-c","index":0},
            {"operation":"styleSection","sectionId":"local-d","style":{"size":28}},
            {"operation":"moveSection","sectionId":"local-a","parentSectionId":null,"index":1},
            {"operation":"removeSection","sectionId":"local-a"}
        ]);
        let (result, ids) = Snapshot::empty("n")
            .edit(serde_json::from_value(changes).unwrap())
            .unwrap();
        assert_eq!(result.sections.len(), 1);
        assert_eq!(result.sections[0].section_id, ids["local-b"]);
        assert_eq!(result.schema_version, 6);
        let (empty, _) = result
            .edit(vec![Change::RemoveSection {
                section_id: ids["local-b"].clone(),
            }])
            .unwrap();
        assert!(empty.sections.is_empty());
    }

    #[test]
    fn block_transfer_and_removal_respect_divisions_and_free_body() {
        let page = json!({"format":"typst","columns":1,"header":"","footer":"","preamble":""});
        let mut layout = page.clone();
        layout["divisions"] = json!([{"id":"wave","title":"Ondas","color":"blue","layout":page}]);
        let changes = json!([
            {"operation":"setLayout","layout":layout},
            {"operation":"createSection","sectionId":"local-a","title":"A","parentSectionId":null,"index":0},
            {"operation":"createSection","sectionId":"local-b","title":"B","parentSectionId":null,"index":1},
            {"operation":"createSection","sectionId":"local-other","title":"A","divisionId":"wave","parentSectionId":null,"index":0},
            {"operation":"insertBlock","sectionId":"local-a","blockId":"local-h","index":0,
                "newContent":{"type":"heading","text":"Campo","level":2,"style":{"align":"center"}}},
            {"operation":"moveBlock","targetBlockId":"local-h","sectionId":"local-b","index":0},
            {"operation":"createSection","sectionId":"local-body","title":"Texto libre","parentSectionId":null,"index":0,"isBody":true},
            {"operation":"moveBlock","targetBlockId":"local-h","sectionId":"local-body","index":0},
            {"operation":"removeSection","sectionId":"local-a"}
        ]);
        let run = |ops| Snapshot::empty("n").edit(serde_json::from_value(ops).unwrap());
        let (result, ids) = run(changes.clone()).unwrap();
        let data = json!(result)["sections"].take();
        assert_eq!(data[0]["blocks"][0]["blockId"], ids["local-h"]);
        assert_eq!(data[0]["blocks"][0]["content"]["style"]["align"], "center");
        assert_eq!(data[1]["sectionId"], ids["local-b"]);
        assert_eq!(data[1]["blocks"], json!([]));
        assert_eq!(data[2]["sectionId"], ids["local-other"]);
        for (op, expected) in [
            (
                json!({"operation":"removeSection","sectionId":"local-body"}),
                EditError::InvalidPosition,
            ),
            (
                json!({"operation":"removeSection","sectionId":"local-a"}),
                EditError::Missing,
            ),
            (
                json!({"operation":"moveBlock","targetBlockId":"local-h","sectionId":"local-a","index":0}),
                EditError::Missing,
            ),
            (
                json!({"operation":"moveBlock","targetBlockId":"local-h","sectionId":"local-b","index":1}),
                EditError::InvalidPosition,
            ),
            (
                json!({"operation":"moveBlock","targetBlockId":"local-h","sectionId":"local-other","index":0}),
                EditError::InvalidPosition,
            ),
        ] {
            let mut batch = changes.clone();
            batch.as_array_mut().unwrap().push(op);
            assert_eq!(run(batch).err(), Some(expected));
        }
    }

    #[test]
    fn title_style_version_includes_body_headings_and_secondary_divisions() {
        let body = json!({"operation":"createSection","sectionId":"local-b","title":"Texto libre",
            "parentSectionId":null,"isBody":true,"index":0});
        let apply = |ops| Snapshot::empty("n").edit(serde_json::from_value(ops).unwrap());
        let invalid = json!({"operation":"styleSection","sectionId":"local-b","style":{"size":14}});
        assert_eq!(
            apply(json!([body, invalid])).err(),
            Some(EditError::InvalidPosition)
        );
        let heading = json!({"operation":"insertBlock","sectionId":"local-b","blockId":"local-h",
            "index":0,"newContent":{"type":"heading","level":2,"text":"Campos","style":{"bold":false}}});
        let base = json!({"format":"typst","columns":1,"header":"","footer":"","preamble":""});
        let mut layout = base.clone();
        layout["divisions"] = json!([{"id":"wave","title":"Ondas","color":"teal","layout":base}]);
        layout["divisions"][0]["layout"]["footer"] = json!("Notas");
        layout["divisions"][0]["layout"]["footerStyle"] = json!({"size":8});
        for op in [heading, json!({"operation":"setLayout","layout":layout})] {
            let (snapshot, _) = apply(json!([body, op])).unwrap();
            assert_eq!(snapshot.schema_version, 7);
        }
    }

    #[test]
    fn divisions_have_independent_bodies_and_parents() {
        let id = "ef47bf78-c891-4fa9-94c9-4e0916113b38";
        let base = json!({"format":"typst","columns":1,"header":"","footer":"","preamble":""});
        let mut layout = base.clone();
        layout["divisions"] = json!([{"id":id,"title":"Ondas","color":"teal","layout":base}]);
        let body = json!({"operation":"createSection","sectionId":"local-b","divisionId":id,"title":"Texto libre","parentSectionId":null,"isBody":true,"index":0});
        let change = json!({"operation":"setLayout","layout":layout});
        let apply = |ops| Snapshot::empty("n").edit(serde_json::from_value(ops).unwrap());
        assert_eq!(apply(json!([body])).err(), Some(EditError::InvalidPosition));
        let (snapshot, _) = apply(json!([
            {"operation":"createSection","sectionId":"local-a","title":"Texto libre","parentSectionId":null,"isBody":true,"index":0},
            body, change
        ])).unwrap();
        assert_eq!(snapshot.sections.len(), 2);
        assert_eq!(apply(json!([change,
            {"operation":"createSection","sectionId":"local-c","title":"Tema","parentSectionId":null,"index":0},
            {"operation":"createSection","sectionId":"local-d","title":"Parte","divisionId":id,"parentSectionId":"local-c","index":0}
        ])).err(), Some(EditError::Missing));
    }

    #[test]
    fn reject_descendant_duplicate_and_invalid_index() {
        for (id, parent, index, expected) in [
            ("local-a", "local-b", 0, EditError::Cycle),
            ("local-c", "local-a", 0, EditError::Missing),
            ("local-b", "local-a", 2, EditError::InvalidPosition),
        ] {
            let changes=serde_json::from_value(json!([
      {"operation":"createSection","sectionId":"local-a","parentSectionId":null,"index":0,"title":"A"},
      {"operation":"createSection","sectionId":"local-b","parentSectionId":"local-a","index":0,"title":"B"},
      {"operation":"moveSection","sectionId":id,"parentSectionId":parent,"index":index}
    ])).unwrap();
            assert_eq!(Snapshot::empty("n").edit(changes).err(), Some(expected));
        }
        let mut ids = Assignments::new();
        assign(&mut ids, "local-a".into()).unwrap();
        assert_eq!(
            assign(&mut ids, "local-a".into()),
            Err(EditError::Duplicate)
        );
    }
}

pub mod impact;
pub mod learning;
pub mod proposals;

pub mod diagnosis;
