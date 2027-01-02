-- Las ubicaciones de cuadernos son independientes de los conceptos compartidos.
ALTER TABLE placements RENAME TO old_placements;
ALTER TABLE collections RENAME TO old_collections;
CREATE TABLE collections (
 id TEXT PRIMARY KEY NOT NULL,
 kind TEXT NOT NULL CHECK(kind IN ('course','project','discipline','research')),
 title TEXT NOT NULL CHECK(length(trim(title))>0),
 description TEXT NOT NULL,
 retired INTEGER NOT NULL DEFAULT 0 CHECK(retired IN (0,1))
);
INSERT INTO collections SELECT * FROM old_collections ORDER BY rowid;
CREATE TABLE placements (
 collection TEXT NOT NULL REFERENCES collections(id),
 element TEXT NOT NULL REFERENCES elements(id),
 PRIMARY KEY(collection,element)
);
INSERT INTO placements SELECT * FROM old_placements ORDER BY rowid;
DROP TABLE old_placements;
DROP TABLE old_collections;
CREATE TABLE notebook_locations (
 id INTEGER PRIMARY KEY,
 notebook TEXT NOT NULL REFERENCES notebooks(id),
 collection TEXT NOT NULL REFERENCES collections(id),
 added TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
 removed TEXT
);
CREATE UNIQUE INDEX current_location ON notebook_locations(notebook,collection) WHERE removed IS NULL;

-- Cada revisión solo conserva la identidad de la figura y el pie de esa edición.
CREATE TABLE figures (
 id TEXT PRIMARY KEY NOT NULL,
 notebook TEXT NOT NULL REFERENCES notebooks(id),
 png BLOB NOT NULL CHECK(length(png) BETWEEN 1 AND 8388608),
 created TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);
CREATE TRIGGER fixed_figure BEFORE UPDATE ON figures BEGIN SELECT RAISE(ABORT,'immutable'); END;
CREATE TRIGGER keep_figure BEFORE DELETE ON figures BEGIN SELECT RAISE(ABORT,'immutable'); END;
PRAGMA user_version = 4;
