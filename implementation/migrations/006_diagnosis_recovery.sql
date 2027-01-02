-- Una observación pertenece a una valoración concreta. Cada nuevo contraste se agrega.
CREATE TABLE diagnoses (
 id TEXT PRIMARY KEY NOT NULL,
 attempt TEXT NOT NULL REFERENCES attempts(id),
 assessment TEXT NOT NULL UNIQUE REFERENCES attempt_entries(id),
 evidence TEXT REFERENCES attempt_entries(id),
 data TEXT NOT NULL CHECK(json_valid(data)),
 created TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);
CREATE TABLE contrasts (
 id TEXT PRIMARY KEY NOT NULL,
 diagnosis TEXT NOT NULL REFERENCES diagnoses(id),
 position INTEGER NOT NULL CHECK(position>0),
 data TEXT NOT NULL CHECK(json_valid(data)),
 created TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
 UNIQUE(diagnosis,position)
);
CREATE TRIGGER fixed_diagnosis BEFORE UPDATE ON diagnoses BEGIN SELECT RAISE(ABORT,'immutable'); END;
CREATE TRIGGER keep_diagnosis BEFORE DELETE ON diagnoses BEGIN SELECT RAISE(ABORT,'immutable'); END;
CREATE TRIGGER fixed_contrast BEFORE UPDATE ON contrasts BEGIN SELECT RAISE(ABORT,'immutable'); END;
CREATE TRIGGER keep_contrast BEFORE DELETE ON contrasts BEGIN SELECT RAISE(ABORT,'immutable'); END;

-- La protección frente a interrupciones es independiente de las revisiones publicadas.
CREATE TABLE drafts (
 generation TEXT NOT NULL UNIQUE,
 notebook TEXT PRIMARY KEY NOT NULL REFERENCES notebooks(id),
 base TEXT,
 data TEXT NOT NULL CHECK(json_valid(data)),
 updated TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
 FOREIGN KEY(notebook,base) REFERENCES revisions(notebook,id)
);
CREATE INDEX all_incoming ON relations(target,source) WHERE retired=0;
CREATE INDEX relations_by_kind ON relations(kind) WHERE retired=0;
PRAGMA user_version = 6;
-- El arranque solo busca el subconjunto de versiones desconocidas.
CREATE INDEX incompatible_documents ON revisions(id)
WHERE json_extract(snapshot,'$.schemaVersion') IS NOT 1
  AND json_extract(snapshot,'$.schemaVersion') IS NOT 2
  AND json_extract(snapshot,'$.schemaVersion') IS NOT 3;
