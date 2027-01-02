CREATE TABLE workspaces (id TEXT PRIMARY KEY NOT NULL CHECK(id='b00'));
INSERT INTO workspaces VALUES ('b00');
CREATE TABLE notebooks (
 id TEXT PRIMARY KEY NOT NULL,
 workspace TEXT NOT NULL REFERENCES workspaces(id),
 title TEXT NOT NULL CHECK(length(trim(title))>0),
 head TEXT,
 FOREIGN KEY(id,head) REFERENCES revisions(notebook,id)
);
CREATE TABLE revisions (
 id TEXT PRIMARY KEY NOT NULL,
 notebook TEXT NOT NULL REFERENCES notebooks(id),
 parent TEXT,
 source TEXT,
 snapshot TEXT NOT NULL CHECK(json_valid(snapshot) AND json_extract(snapshot,'$.notebookId') IS notebook),
 created TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
 UNIQUE(notebook,id),
 UNIQUE(notebook,parent),
 CHECK(parent IS NULL OR parent<>id),
 CHECK(source IS NULL OR (source<>id AND parent IS NOT NULL)),
 FOREIGN KEY(notebook,parent) REFERENCES revisions(notebook,id),
 FOREIGN KEY(notebook,source) REFERENCES revisions(notebook,id)
);
CREATE UNIQUE INDEX single_root ON revisions(notebook) WHERE parent IS NULL;
CREATE TRIGGER immutable_update BEFORE UPDATE ON revisions BEGIN SELECT RAISE(ABORT,'immutable'); END;
CREATE TRIGGER immutable_delete BEFORE DELETE ON revisions BEGIN SELECT RAISE(ABORT,'immutable'); END;
CREATE TABLE receipts (
 request TEXT PRIMARY KEY NOT NULL,
 operation TEXT NOT NULL,
 input TEXT NOT NULL,
 result TEXT NOT NULL
);
CREATE TABLE jobs (
 id TEXT PRIMARY KEY NOT NULL,
 status TEXT NOT NULL CHECK(status IN ('queued','running','completed','cancelRequested','cancelled','failed'))
);
PRAGMA user_version = 1;
