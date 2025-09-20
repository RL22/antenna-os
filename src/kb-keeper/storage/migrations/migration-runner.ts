/**
 * Database migration runner for kb-keeper
 */

import { readFileSync, readdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { DatabaseManager } from '../database.js';
import { createLogger } from '../../utils/logger.js';
import { DatabaseError } from '../../utils/errors.js';

const logger = createLogger('migrations');

interface Migration {
  version: number;
  filename: string;
  description: string;
  sql: string;
}

export class MigrationRunner {
  private db: DatabaseManager;
  private migrationsDir: string;

  constructor(db: DatabaseManager) {
    this.db = db;
    // Get the directory of this file
    const currentFile = fileURLToPath(import.meta.url);
    this.migrationsDir = dirname(currentFile);
  }

  async runMigrations(): Promise<void> {
    try {
      logger.info('Starting database migrations');

      // Ensure database is connected
      if (!this.db.isConnected()) {
        await this.db.connect();
      }

      // Get current schema version
      const currentVersion = await this.getCurrentVersion();
      logger.info('Current schema version', { version: currentVersion });

      // Load available migrations
      const migrations = await this.loadMigrations();
      const pendingMigrations = migrations.filter(m => m.version > currentVersion);

      if (pendingMigrations.length === 0) {
        logger.info('No pending migrations');
        return;
      }

      logger.info('Running pending migrations', { count: pendingMigrations.length });

      // Run migrations in transaction
      await this.db.transaction(async () => {
        for (const migration of pendingMigrations) {
          await this.runMigration(migration);
        }
      });

      logger.info('All migrations completed successfully');
    } catch (error) {
      logger.error('Migration failed', {
        error: error instanceof Error ? error.message : String(error),
      });
      throw new DatabaseError(
        'Database migration failed',
        { originalError: error }
      );
    }
  }

  private async getCurrentVersion(): Promise<number> {
    try {
      const result = await this.db.queryOne<{ version: number }>(
        'SELECT MAX(version) as version FROM schema_version'
      );
      return result?.version || 0;
    } catch (error) {
      // If schema_version table doesn't exist, we're at version 0
      logger.debug('Schema version table not found, assuming version 0');
      return 0;
    }
  }

  private async loadMigrations(): Promise<Migration[]> {
    try {
      const files = readdirSync(this.migrationsDir)
        .filter(file => file.endsWith('.sql'))
        .sort();

      const migrations: Migration[] = [];

      for (const file of files) {
        const match = file.match(/^(\d+)-(.+)\.sql$/);
        if (!match) {
          logger.warn('Invalid migration filename', { file });
          continue;
        }

        const version = parseInt(match[1], 10);
        const description = match[2].replace(/-/g, ' ');
        const sql = readFileSync(join(this.migrationsDir, file), 'utf8');

        migrations.push({
          version,
          filename: file,
          description,
          sql,
        });
      }

      logger.debug('Loaded migrations', { count: migrations.length });
      return migrations;
    } catch (error) {
      throw new DatabaseError(
        'Failed to load migration files',
        { originalError: error }
      );
    }
  }

  private async runMigration(migration: Migration): Promise<void> {
    logger.info('Running migration', {
      version: migration.version,
      description: migration.description,
    });

    try {
      // Execute migration SQL
      const statements = migration.sql.split(';').filter(s => s.trim());
      
      for (const statement of statements) {
        if (statement.trim()) {
          await this.db.execute(statement.trim());
        }
      }

      // Record migration in schema_version table
      await this.db.execute(
        'INSERT INTO schema_version (version, description) VALUES (?, ?)',
        [migration.version, migration.description]
      );

      logger.info('Migration completed', {
        version: migration.version,
        description: migration.description,
      });
    } catch (error) {
      logger.error('Migration failed', {
        version: migration.version,
        error: error instanceof Error ? error.message : String(error),
      });
      throw new DatabaseError(
        `Migration ${migration.version} failed: ${migration.description}`,
        { originalError: error, migration }
      );
    }
  }

  async getSchemaInfo(): Promise<{ version: number; migrations: Array<{ version: number; description: string; applied_at: string }> }> {
    const currentVersion = await this.getCurrentVersion();
    const appliedMigrations = await this.db.query<{
      version: number;
      description: string;
      applied_at: string;
    }>('SELECT version, description, applied_at FROM schema_version ORDER BY version');

    return {
      version: currentVersion,
      migrations: appliedMigrations,
    };
  }
}