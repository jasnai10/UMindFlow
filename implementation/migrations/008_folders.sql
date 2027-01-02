-- La biblioteca ordena libros. Las ubicaciones académicas se mantienen en el mapa.
CREATE TABLE folders (
 id TEXT PRIMARY KEY NOT NULL,
 parent TEXT REFERENCES folders(id),
 title TEXT NOT NULL CHECK(length(trim(title)) BETWEEN 1 AND 240),
 CHECK(parent IS NOT id)
);
CREATE INDEX folder_children ON folders(parent);
CREATE UNIQUE INDEX folder_names ON folders(ifnull(parent,''), title COLLATE NOCASE);
ALTER TABLE notebooks ADD COLUMN folder TEXT REFERENCES folders(id);
CREATE INDEX folder_books ON notebooks(folder);

-- Conservar las agrupaciones visibles de varios libros solo si no hay ambigüedad.
-- Un libro con varias clasificaciones se deja en la raíz, con todos sus vínculos.
CREATE TEMP TABLE legacy_groups AS
WITH numbered AS (
 SELECT l.notebook, 'group-' || c.rowid AS folder, c.title,
        count(*) OVER (PARTITION BY l.notebook) AS locations
 FROM notebook_locations l JOIN collections c ON c.id = l.collection
 WHERE l.removed IS NULL AND c.retired = 0
), candidates AS (
 SELECT *, count(*) OVER (PARTITION BY folder) AS members
 FROM numbered WHERE locations = 1 AND length(trim(title)) BETWEEN 1 AND 240
)
SELECT notebook, folder, trim(title) AS title FROM candidates WHERE members > 1;

INSERT INTO folders(id,title)
SELECT min(folder),title FROM legacy_groups GROUP BY title COLLATE NOCASE
HAVING count(DISTINCT folder) = 1;

UPDATE notebooks SET folder = g.folder
FROM legacy_groups g JOIN folders f ON f.id = g.folder
WHERE notebooks.id = g.notebook;
DROP TABLE temp.legacy_groups;
PRAGMA user_version = 8;
