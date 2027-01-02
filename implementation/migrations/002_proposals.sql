-- La solicitud conserva la base elegida aunque la respuesta llegue después de otra edición.
CREATE TABLE proposals (
 id TEXT PRIMARY KEY NOT NULL,
 notebook TEXT NOT NULL,
 base TEXT NOT NULL,
 origin TEXT NOT NULL CHECK(origin IN ('manual','simulation')),
 intervention TEXT UNIQUE,
 targets TEXT NOT NULL CHECK(json_valid(targets)),
 changes TEXT CHECK(changes IS NULL OR json_valid(changes)),
 created TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
 UNIQUE(notebook,id),
 CHECK((origin='simulation')=(intervention IS NOT NULL)),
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
PRAGMA user_version = 2;
