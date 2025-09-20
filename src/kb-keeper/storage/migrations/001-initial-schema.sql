-- Initial schema for kb-keeper metadata storage
-- Creates artifacts table with indexes for efficient querying

CREATE TABLE IF NOT EXISTS artifacts (
    id TEXT PRIMARY KEY,
    path TEXT NOT NULL UNIQUE,
    type TEXT NOT NULL CHECK (type IN ('document', 'code', 'config', 'test', 'asset')),
    size INTEGER NOT NULL,
    created DATETIME NOT NULL,
    modified DATETIME NOT NULL,
    hash TEXT NOT NULL,
    tags TEXT DEFAULT '[]', -- JSON array of strings
    relationships TEXT DEFAULT '[]', -- JSON array of artifact IDs
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Index for efficient path-based lookups
CREATE INDEX IF NOT EXISTS idx_artifacts_path ON artifacts(path);

-- Index for type-based filtering
CREATE INDEX IF NOT EXISTS idx_artifacts_type ON artifacts(type);

-- Index for hash-based duplicate detection
CREATE INDEX IF NOT EXISTS idx_artifacts_hash ON artifacts(hash);

-- Index for modification time queries
CREATE INDEX IF NOT EXISTS idx_artifacts_modified ON artifacts(modified);

-- Composite index for common queries
CREATE INDEX IF NOT EXISTS idx_artifacts_type_modified ON artifacts(type, modified);

-- Schema version tracking table
CREATE TABLE IF NOT EXISTS schema_version (
    version INTEGER PRIMARY KEY,
    applied_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    description TEXT
);

-- Insert initial schema version
INSERT OR IGNORE INTO schema_version (version, description) 
VALUES (1, 'Initial schema with artifacts table and indexes');