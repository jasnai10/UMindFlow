-- El perfil inicial pertenece al cuaderno. Cada revisión puede conservar su propia maquetación.
ALTER TABLE notebooks ADD COLUMN source_format TEXT NOT NULL DEFAULT 'typst'
 CHECK (source_format IN ('typst','latex','markdown'));
CREATE TABLE media (
 id TEXT PRIMARY KEY NOT NULL,
 notebook TEXT NOT NULL REFERENCES notebooks(id),
 mime TEXT NOT NULL,
 bytes BLOB NOT NULL CHECK(length(bytes) BETWEEN 1 AND 33554432)
);
DROP INDEX incompatible_documents;
CREATE INDEX incompatible_documents ON revisions(id)
WHERE json_extract(snapshot,'$.schemaVersion') IS NOT 1
  AND json_extract(snapshot,'$.schemaVersion') IS NOT 2
  AND json_extract(snapshot,'$.schemaVersion') IS NOT 3
  AND json_extract(snapshot,'$.schemaVersion') IS NOT 4;
PRAGMA user_version = 7;
