-- El archivo personal conserva las referencias originales aunque cambie el mapa.
ALTER TABLE relations ADD COLUMN pinned_revision TEXT REFERENCES revisions(id)
 CHECK(pinned_revision IS NULL OR kind='references');
ALTER TABLE elements ADD COLUMN excluded INTEGER NOT NULL DEFAULT 0 CHECK(excluded IN (0,1));
CREATE INDEX incoming_active ON relations(target,id) WHERE retired=0 AND pinned_revision IS NULL;
CREATE INDEX placement_element ON placements(element,collection);
CREATE VIEW visible_impact_elements AS
 SELECT e.* FROM elements e JOIN notebooks n ON n.id=e.notebook
 WHERE n.workspace='b00' AND e.excluded=0
 AND EXISTS(SELECT 1 FROM placements p JOIN collections c ON c.id=p.collection
            WHERE p.element=e.id AND c.retired=0);

CREATE TABLE impact_reviews (
 id TEXT PRIMARY KEY NOT NULL,
 root TEXT NOT NULL REFERENCES elements(id),
 previous TEXT NOT NULL REFERENCES revisions(id),
 source TEXT NOT NULL REFERENCES revisions(id),
 affected TEXT NOT NULL REFERENCES elements(id),
 status TEXT NOT NULL CHECK(status IN ('reviewRequired','dismissed','resolved')),
 path TEXT NOT NULL CHECK(json_valid(path) AND json_array_length(path)>0),
 created TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
 CHECK(root<>affected AND previous<>source)
);
CREATE INDEX impact_history ON impact_reviews(root,source,affected);
CREATE TRIGGER fixed_review BEFORE UPDATE ON impact_reviews BEGIN SELECT RAISE(ABORT,'immutable'); END;
CREATE TRIGGER keep_review BEFORE DELETE ON impact_reviews BEGIN SELECT RAISE(ABORT,'immutable'); END;

-- La consigna queda fijada al inicio. Cada paso se agrega sin reescribir los anteriores.
CREATE TABLE attempts (
 id TEXT PRIMARY KEY NOT NULL,
 notebook TEXT NOT NULL,
 revision TEXT NOT NULL,
 section TEXT NOT NULL,
 section_title TEXT NOT NULL,
 activity TEXT NOT NULL CHECK(json_valid(activity)),
 created TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
 FOREIGN KEY(notebook,revision) REFERENCES revisions(notebook,id)
);
CREATE INDEX attempts_notebook ON attempts(notebook);
CREATE TABLE attempt_entries (
 id TEXT PRIMARY KEY NOT NULL,
 attempt TEXT NOT NULL REFERENCES attempts(id),
 position INTEGER NOT NULL CHECK(position>0),
 kind TEXT NOT NULL CHECK(kind IN ('response','hint','solution','submitted','ended','assessment','challenge')),
 data TEXT NOT NULL CHECK(json_valid(data)),
 created TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
 UNIQUE(attempt,position)
);
CREATE UNIQUE INDEX final_submission ON attempt_entries(attempt) WHERE kind IN ('submitted','ended');
CREATE TRIGGER fixed_attempt BEFORE UPDATE ON attempts BEGIN SELECT RAISE(ABORT,'immutable'); END;
CREATE TRIGGER keep_attempt BEFORE DELETE ON attempts BEGIN SELECT RAISE(ABORT,'immutable'); END;
CREATE TRIGGER fixed_entry BEFORE UPDATE ON attempt_entries BEGIN SELECT RAISE(ABORT,'immutable'); END;
CREATE TRIGGER keep_entry BEFORE DELETE ON attempt_entries BEGIN SELECT RAISE(ABORT,'immutable'); END;
PRAGMA user_version = 5;
