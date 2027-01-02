-- Ampliar los orígenes sin reescribir las revisiones ni perder conciliaciones.
DROP TRIGGER fixed_proposal;
DROP TRIGGER fixed_resolution;
DROP TRIGGER keep_resolution;
DROP TRIGGER fixed_reconciliation;
ALTER TABLE proposal_resolutions RENAME TO old_resolutions;
ALTER TABLE reconciliations RENAME TO old_reconciliations;
ALTER TABLE proposals RENAME TO old_proposals;
-- La solicitud conserva la base elegida aunque la respuesta llegue después de otra edición.
CREATE TABLE proposals (
 id TEXT PRIMARY KEY NOT NULL,
 notebook TEXT NOT NULL,
 base TEXT NOT NULL,
 origin TEXT NOT NULL CHECK(origin IN ('manual','simulation','ai','fixture')),
 intervention TEXT UNIQUE,
 targets TEXT NOT NULL CHECK(json_valid(targets)),
 changes TEXT CHECK(changes IS NULL OR json_valid(changes)),
 created TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
 UNIQUE(notebook,id),
 CHECK((origin<>'manual')=(intervention IS NOT NULL)),
 CHECK(origin='simulation' OR changes IS NOT NULL),
 FOREIGN KEY(notebook,base) REFERENCES revisions(notebook,id)
);
CREATE TRIGGER fixed_proposal BEFORE UPDATE ON proposals
 WHEN OLD.changes IS NOT NULL OR NEW.changes IS NULL OR NEW.id<>OLD.id OR NEW.base<>OLD.base
 OR NEW.notebook<>OLD.notebook OR NEW.origin<>OLD.origin OR NEW.targets<>OLD.targets
 OR NEW.intervention IS NOT OLD.intervention OR NEW.created<>OLD.created
 BEGIN SELECT RAISE(ABORT,'immutable'); END;

-- Una conciliación queda ligada a la cabecera y a las decisiones que se mostraron.
CREATE TABLE reconciliations (
 id TEXT PRIMARY KEY NOT NULL,
 notebook TEXT NOT NULL,
 proposal TEXT NOT NULL,
 against TEXT NOT NULL,
 decisions TEXT NOT NULL CHECK(json_valid(decisions)),
 UNIQUE(proposal,against,id),
 FOREIGN KEY(notebook,proposal) REFERENCES proposals(notebook,id),
 FOREIGN KEY(notebook,against) REFERENCES revisions(notebook,id)
);
CREATE TABLE proposal_resolutions (
 proposal TEXT PRIMARY KEY NOT NULL,
 notebook TEXT NOT NULL,
 against TEXT NOT NULL,
 revision TEXT UNIQUE,
 reconciliation TEXT,
 status TEXT NOT NULL CHECK(status IN ('rejected','applied','partiallyApplied')),
 decisions TEXT NOT NULL CHECK(json_valid(decisions)),
 CHECK((status='rejected')=(revision IS NULL)),
 FOREIGN KEY(notebook,proposal) REFERENCES proposals(notebook,id),
 FOREIGN KEY(notebook,against) REFERENCES revisions(notebook,id),
 FOREIGN KEY(notebook,revision) REFERENCES revisions(notebook,id),
 FOREIGN KEY(proposal,against,reconciliation) REFERENCES reconciliations(proposal,against,id)
);
CREATE TRIGGER fixed_resolution BEFORE UPDATE ON proposal_resolutions BEGIN SELECT RAISE(ABORT,'immutable'); END;
CREATE TRIGGER keep_resolution BEFORE DELETE ON proposal_resolutions BEGIN SELECT RAISE(ABORT,'immutable'); END;
CREATE TRIGGER fixed_reconciliation BEFORE UPDATE ON reconciliations BEGIN SELECT RAISE(ABORT,'immutable'); END;

INSERT INTO proposals SELECT * FROM old_proposals ORDER BY rowid;
INSERT INTO reconciliations SELECT * FROM old_reconciliations;
INSERT INTO proposal_resolutions SELECT * FROM old_resolutions;
DROP TABLE old_resolutions;
DROP TABLE old_reconciliations;
DROP TABLE old_proposals;

CREATE TABLE interventions (
 id TEXT PRIMARY KEY NOT NULL,
 notebook TEXT NOT NULL,
 base TEXT NOT NULL,
 data TEXT NOT NULL CHECK(json_valid(data) AND json_extract(data,'$.interventionId') IS id
   AND json_extract(data,'$.notebookId') IS notebook AND json_extract(data,'$.baseRevisionId') IS base),
 FOREIGN KEY(notebook,base) REFERENCES revisions(notebook,id)
);
CREATE INDEX intervention_history ON interventions(notebook);
CREATE UNIQUE INDEX active_intervention ON interventions(notebook) WHERE json_extract(data,'$.status')='running';

CREATE TABLE collections (
 id TEXT PRIMARY KEY NOT NULL,
 kind TEXT NOT NULL CHECK(kind IN ('course','project')),
 title TEXT NOT NULL CHECK(length(trim(title))>0),
 description TEXT NOT NULL,
 retired INTEGER NOT NULL DEFAULT 0 CHECK(retired IN (0,1))
);
CREATE TABLE elements (
 id TEXT PRIMARY KEY NOT NULL,
 name TEXT NOT NULL CHECK(length(trim(name))>0),
 notebook TEXT NOT NULL,
 section TEXT NOT NULL,
 revision TEXT NOT NULL,
 UNIQUE(notebook,section),
 FOREIGN KEY(notebook,revision) REFERENCES revisions(notebook,id)
);
CREATE TABLE placements (
 collection TEXT NOT NULL REFERENCES collections(id),
 element TEXT NOT NULL REFERENCES elements(id),
 PRIMARY KEY(collection,element)
);
CREATE TABLE relations (
 id TEXT PRIMARY KEY NOT NULL,
 source TEXT NOT NULL REFERENCES elements(id),
 target TEXT NOT NULL REFERENCES elements(id),
 kind TEXT NOT NULL CHECK(kind IN ('dependsOn','derivedFrom','references','relatedTo','analogousTo')),
 justification TEXT NOT NULL,
 retired INTEGER NOT NULL DEFAULT 0 CHECK(retired IN (0,1)),
 CHECK(source<>target)
);
CREATE UNIQUE INDEX active_relation ON relations(source,target,kind) WHERE retired=0;
PRAGMA user_version = 3;
