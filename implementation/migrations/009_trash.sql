-- Una entrada por eliminación. Las ramas borradas en momentos distintos
-- conservan lotes distintos aunque antes compartieran una misma carpeta.
CREATE TABLE library_trash (
 id TEXT PRIMARY KEY NOT NULL,
 folder TEXT UNIQUE REFERENCES folders(id),
 notebook TEXT UNIQUE REFERENCES notebooks(id),
 removed TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
 CHECK((folder IS NULL) <> (notebook IS NULL))
);
ALTER TABLE folders ADD COLUMN trash_id TEXT REFERENCES library_trash(id) ON DELETE SET NULL;
ALTER TABLE notebooks ADD COLUMN trash_id TEXT REFERENCES library_trash(id) ON DELETE SET NULL;
CREATE INDEX trash_folders ON folders(trash_id);
CREATE INDEX trash_notebooks ON notebooks(trash_id);
DROP INDEX folder_names;
CREATE UNIQUE INDEX folder_names ON folders(ifnull(parent,''), title COLLATE NOCASE)
 WHERE trash_id IS NULL;

-- Las asociaciones del mapa reaparecen al restaurar el cuaderno.
CREATE VIEW hidden_elements AS
 SELECT e.id FROM elements e JOIN notebooks n ON n.id=e.notebook WHERE n.trash_id IS NOT NULL;

DROP VIEW visible_impact_elements;
CREATE VIEW visible_impact_elements AS
 SELECT e.* FROM elements e JOIN notebooks n ON n.id=e.notebook
 WHERE n.workspace='b00' AND n.trash_id IS NULL AND e.excluded=0
 AND EXISTS(SELECT 1 FROM placements p JOIN collections c ON c.id=p.collection
            WHERE p.element=e.id AND c.retired=0);

PRAGMA user_version = 9;
