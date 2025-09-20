/**
 * Artifact repository for CRUD operations on artifact metadata
 */

import { DatabaseManager } from '../database.js';
import { ArtifactMetadata, ArtifactFilter } from '../../models/artifact.js';
import { createLogger } from '../../utils/logger.js';
import { DatabaseError } from '../../utils/errors.js';

const logger = createLogger('artifact-repository');

interface ArtifactRow {
  id: string;
  path: string;
  type: string;
  size: number;
  created: string;
  modified: string;
  hash: string;
  tags: string;
  relationships: string;
  created_at: string;
  updated_at: string;
}

export class ArtifactRepository {
  private db: DatabaseManager;

  constructor(db: DatabaseManager) {
    this.db = db;
  }

  async create(artifact: ArtifactMetadata): Promise<void> {
    try {
      logger.debug('Creating artifact', { id: artifact.id, path: artifact.path });

      await this.db.execute(
        `INSERT INTO artifacts (id, path, type, size, created, modified, hash, tags, relationships)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          artifact.id,
          artifact.path,
          artifact.type,
          artifact.size,
          artifact.created.toISOString(),
          artifact.modified.toISOString(),
          artifact.hash,
          JSON.stringify(artifact.tags),
          JSON.stringify(artifact.relationships),
        ]
      );

      logger.info('Artifact created successfully', { id: artifact.id });
    } catch (error) {
      logger.error('Failed to create artifact', {
        id: artifact.id,
        error: error instanceof Error ? error.message : String(error),
      });
      throw new DatabaseError(
        `Failed to create artifact: ${artifact.id}`,
        { originalError: error, artifact }
      );
    }
  }

  async update(artifact: ArtifactMetadata): Promise<void> {
    try {
      logger.debug('Updating artifact', { id: artifact.id, path: artifact.path });

      await this.db.execute(
        `UPDATE artifacts 
         SET path = ?, type = ?, size = ?, created = ?, modified = ?, hash = ?, 
             tags = ?, relationships = ?, updated_at = CURRENT_TIMESTAMP
         WHERE id = ?`,
        [
          artifact.path,
          artifact.type,
          artifact.size,
          artifact.created.toISOString(),
          artifact.modified.toISOString(),
          artifact.hash,
          JSON.stringify(artifact.tags),
          JSON.stringify(artifact.relationships),
          artifact.id,
        ]
      );

      logger.info('Artifact updated successfully', { id: artifact.id });
    } catch (error) {
      logger.error('Failed to update artifact', {
        id: artifact.id,
        error: error instanceof Error ? error.message : String(error),
      });
      throw new DatabaseError(
        `Failed to update artifact: ${artifact.id}`,
        { originalError: error, artifact }
      );
    }
  }

  async findById(id: string): Promise<ArtifactMetadata | null> {
    try {
      logger.debug('Finding artifact by ID', { id });

      const row = await this.db.queryOne<ArtifactRow>(
        'SELECT * FROM artifacts WHERE id = ?',
        [id]
      );

      if (!row) {
        logger.debug('Artifact not found', { id });
        return null;
      }

      return this.mapRowToArtifact(row);
    } catch (error) {
      logger.error('Failed to find artifact by ID', {
        id,
        error: error instanceof Error ? error.message : String(error),
      });
      throw new DatabaseError(
        `Failed to find artifact: ${id}`,
        { originalError: error }
      );
    }
  }

  async findByPath(path: string): Promise<ArtifactMetadata | null> {
    try {
      logger.debug('Finding artifact by path', { path });

      const row = await this.db.queryOne<ArtifactRow>(
        'SELECT * FROM artifacts WHERE path = ?',
        [path]
      );

      if (!row) {
        logger.debug('Artifact not found by path', { path });
        return null;
      }

      return this.mapRowToArtifact(row);
    } catch (error) {
      logger.error('Failed to find artifact by path', {
        path,
        error: error instanceof Error ? error.message : String(error),
      });
      throw new DatabaseError(
        `Failed to find artifact by path: ${path}`,
        { originalError: error }
      );
    }
  }

  async findByHash(hash: string): Promise<ArtifactMetadata[]> {
    try {
      logger.debug('Finding artifacts by hash', { hash });

      const rows = await this.db.query<ArtifactRow>(
        'SELECT * FROM artifacts WHERE hash = ? ORDER BY created DESC',
        [hash]
      );

      return rows.map(row => this.mapRowToArtifact(row));
    } catch (error) {
      logger.error('Failed to find artifacts by hash', {
        hash,
        error: error instanceof Error ? error.message : String(error),
      });
      throw new DatabaseError(
        `Failed to find artifacts by hash: ${hash}`,
        { originalError: error }
      );
    }
  }

  async findByFilter(filter: ArtifactFilter): Promise<ArtifactMetadata[]> {
    try {
      logger.debug('Finding artifacts by filter', { filter });

      let sql = 'SELECT * FROM artifacts WHERE 1=1';
      const params: unknown[] = [];

      if (filter.type) {
        sql += ' AND type = ?';
        params.push(filter.type);
      }

      if (filter.createdAfter) {
        sql += ' AND created >= ?';
        params.push(filter.createdAfter.toISOString());
      }

      if (filter.createdBefore) {
        sql += ' AND created <= ?';
        params.push(filter.createdBefore.toISOString());
      }

      if (filter.modifiedAfter) {
        sql += ' AND modified >= ?';
        params.push(filter.modifiedAfter.toISOString());
      }

      if (filter.modifiedBefore) {
        sql += ' AND modified <= ?';
        params.push(filter.modifiedBefore.toISOString());
      }

      if (filter.pathPattern) {
        sql += ' AND path LIKE ?';
        params.push(`%${filter.pathPattern}%`);
      }

      if (filter.tags && filter.tags.length > 0) {
        // Simple tag matching - in production, you might want more sophisticated JSON querying
        const tagConditions = filter.tags.map(() => 'tags LIKE ?').join(' AND ');
        sql += ` AND (${tagConditions})`;
        filter.tags.forEach(tag => params.push(`%"${tag}"%`));
      }

      sql += ' ORDER BY modified DESC';

      const rows = await this.db.query<ArtifactRow>(sql, params);
      return rows.map(row => this.mapRowToArtifact(row));
    } catch (error) {
      logger.error('Failed to find artifacts by filter', {
        filter,
        error: error instanceof Error ? error.message : String(error),
      });
      throw new DatabaseError(
        'Failed to find artifacts by filter',
        { originalError: error, filter }
      );
    }
  }

  async delete(id: string): Promise<void> {
    try {
      logger.debug('Deleting artifact', { id });

      await this.db.execute('DELETE FROM artifacts WHERE id = ?', [id]);

      logger.info('Artifact deleted successfully', { id });
    } catch (error) {
      logger.error('Failed to delete artifact', {
        id,
        error: error instanceof Error ? error.message : String(error),
      });
      throw new DatabaseError(
        `Failed to delete artifact: ${id}`,
        { originalError: error }
      );
    }
  }

  async deleteByPath(path: string): Promise<void> {
    try {
      logger.debug('Deleting artifact by path', { path });

      await this.db.execute('DELETE FROM artifacts WHERE path = ?', [path]);

      logger.info('Artifact deleted by path successfully', { path });
    } catch (error) {
      logger.error('Failed to delete artifact by path', {
        path,
        error: error instanceof Error ? error.message : String(error),
      });
      throw new DatabaseError(
        `Failed to delete artifact by path: ${path}`,
        { originalError: error }
      );
    }
  }

  async count(): Promise<number> {
    try {
      const result = await this.db.queryOne<{ count: number }>(
        'SELECT COUNT(*) as count FROM artifacts'
      );
      return result?.count || 0;
    } catch (error) {
      logger.error('Failed to count artifacts', {
        error: error instanceof Error ? error.message : String(error),
      });
      throw new DatabaseError(
        'Failed to count artifacts',
        { originalError: error }
      );
    }
  }

  private mapRowToArtifact(row: ArtifactRow): ArtifactMetadata {
    return {
      id: row.id,
      path: row.path,
      type: row.type as ArtifactMetadata['type'],
      size: row.size,
      created: new Date(row.created),
      modified: new Date(row.modified),
      hash: row.hash,
      tags: JSON.parse(row.tags),
      relationships: JSON.parse(row.relationships),
    };
  }
}