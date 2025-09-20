/**
 * SQLite database manager for kb-keeper metadata storage
 */

import sqlite3 from 'sqlite3';
import { promisify } from 'util';
import { existsSync, mkdirSync } from 'fs';
import { dirname } from 'path';
import { DatabaseError } from '../utils/errors.js';
import { createLogger } from '../utils/logger.js';

const logger = createLogger('database');

export interface DatabaseOptions {
  filename: string;
  mode?: number;
  verbose?: boolean;
}

export class DatabaseManager {
  private db?: sqlite3.Database;
  private readonly filename: string;
  private readonly options: DatabaseOptions;

  constructor(options: DatabaseOptions) {
    this.filename = options.filename;
    this.options = options;
  }

  async connect(): Promise<void> {
    if (this.db) {
      logger.warn('Database already connected');
      return;
    }

    try {
      // Ensure directory exists
      const dir = dirname(this.filename);
      if (!existsSync(dir)) {
        mkdirSync(dir, { recursive: true });
        logger.info('Created database directory', { dir });
      }

      logger.info('Connecting to database', { filename: this.filename });

      // Create database connection
      this.db = new sqlite3.Database(
        this.filename,
        this.options.mode || sqlite3.OPEN_READWRITE | sqlite3.OPEN_CREATE,
        (error) => {
          if (error) {
            logger.error('Database connection failed', {
              error: error.message,
              filename: this.filename,
            });
            throw new DatabaseError(
              `Failed to connect to database: ${this.filename}`,
              { originalError: error }
            );
          }
        }
      );

      if (this.options.verbose) {
        this.db.on('trace', (sql) => {
          logger.debug('SQL executed', { sql });
        });
      }

      // Configure database settings
      await this.execute('PRAGMA journal_mode = WAL');
      await this.execute('PRAGMA synchronous = NORMAL');
      await this.execute('PRAGMA temp_store = MEMORY');
      await this.execute('PRAGMA mmap_size = 268435456'); // 256MB

      logger.info('Database connected successfully');
    } catch (error) {
      logger.error('Database connection error', {
        error: error instanceof Error ? error.message : String(error),
      });
      throw new DatabaseError(
        'Failed to connect to database',
        { originalError: error }
      );
    }
  }

  async disconnect(): Promise<void> {
    if (!this.db) {
      logger.warn('Database not connected');
      return;
    }

    try {
      logger.info('Disconnecting from database');
      
      const close = promisify(this.db.close.bind(this.db));
      await close();
      
      this.db = undefined;
      logger.info('Database disconnected successfully');
    } catch (error) {
      logger.error('Database disconnection error', {
        error: error instanceof Error ? error.message : String(error),
      });
      throw new DatabaseError(
        'Failed to disconnect from database',
        { originalError: error }
      );
    }
  }

  async execute(sql: string, params: unknown[] = []): Promise<void> {
    if (!this.db) {
      throw new DatabaseError('Database not connected');
    }

    return new Promise((resolve, reject) => {
      this.db!.run(sql, params, function(error) {
        if (error) {
          logger.error('SQL execution failed', {
            sql,
            params,
            error: error.message,
          });
          reject(new DatabaseError(
            `SQL execution failed: ${error.message}`,
            { sql, params, originalError: error }
          ));
        } else {
          logger.debug('SQL executed successfully', {
            sql,
            params,
            changes: this.changes,
            lastID: this.lastID,
          });
          resolve();
        }
      });
    });
  }

  async query<T = unknown>(sql: string, params: unknown[] = []): Promise<T[]> {
    if (!this.db) {
      throw new DatabaseError('Database not connected');
    }

    return new Promise((resolve, reject) => {
      this.db!.all(sql, params, (error, rows) => {
        if (error) {
          logger.error('SQL query failed', {
            sql,
            params,
            error: error.message,
          });
          reject(new DatabaseError(
            `SQL query failed: ${error.message}`,
            { sql, params, originalError: error }
          ));
        } else {
          logger.debug('SQL query executed successfully', {
            sql,
            params,
            rowCount: rows.length,
          });
          resolve(rows as T[]);
        }
      });
    });
  }

  async queryOne<T = unknown>(sql: string, params: unknown[] = []): Promise<T | null> {
    if (!this.db) {
      throw new DatabaseError('Database not connected');
    }

    return new Promise((resolve, reject) => {
      this.db!.get(sql, params, (error, row) => {
        if (error) {
          logger.error('SQL query failed', {
            sql,
            params,
            error: error.message,
          });
          reject(new DatabaseError(
            `SQL query failed: ${error.message}`,
            { sql, params, originalError: error }
          ));
        } else {
          logger.debug('SQL query executed successfully', {
            sql,
            params,
            hasResult: !!row,
          });
          resolve(row as T || null);
        }
      });
    });
  }

  async transaction<T>(callback: () => Promise<T>): Promise<T> {
    if (!this.db) {
      throw new DatabaseError('Database not connected');
    }

    try {
      await this.execute('BEGIN TRANSACTION');
      const result = await callback();
      await this.execute('COMMIT');
      return result;
    } catch (error) {
      await this.execute('ROLLBACK');
      throw error;
    }
  }

  isConnected(): boolean {
    return !!this.db;
  }

  getFilename(): string {
    return this.filename;
  }
}