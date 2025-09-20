/**
 * File system watcher for monitoring Vault directory changes
 */

import chokidar from 'chokidar';
import { EventEmitter } from 'events';
import { minimatch } from 'minimatch';
import { FileChangeEvent } from '../models/artifact.js';
import { ServiceConfig } from '../models/service.js';
import { EventDebouncer } from './debouncer.js';
import { createLogger } from '../utils/logger.js';
import { FileSystemError } from '../utils/errors.js';

const logger = createLogger('watcher');

export class FileSystemWatcher extends EventEmitter {
  private watcher?: chokidar.FSWatcher;
  private debouncer: EventDebouncer<FileChangeEvent>;
  private config: ServiceConfig;
  private isRunning = false;

  constructor(config: ServiceConfig) {
    super();
    this.config = config;
    
    // Initialize debouncer
    this.debouncer = new EventDebouncer<FileChangeEvent>(
      config.debounceDelay,
      (event) => event.path, // Key by file path
      (events) => this.processEvents(events)
    );
  }

  async start(): Promise<void> {
    if (this.isRunning) {
      logger.warn('File watcher already running');
      return;
    }

    try {
      logger.info('Starting file system watcher', {
        vaultPath: this.config.vaultPath,
        excludePatterns: this.config.excludePatterns,
      });

      this.watcher = chokidar.watch(this.config.vaultPath, {
        ignored: this.createIgnoreFunction(),
        persistent: true,
        ignoreInitial: false, // We want to know about existing files
        followSymlinks: false,
        depth: 99, // Deep recursive watching
        awaitWriteFinish: {
          stabilityThreshold: 100,
          pollInterval: 100,
        },
      });

      this.setupEventHandlers();
      this.isRunning = true;

      logger.info('File system watcher started successfully');
    } catch (error) {
      logger.error('Failed to start file watcher', {
        error: error instanceof Error ? error.message : String(error),
      });
      throw new FileSystemError(
        'Failed to start file system watcher',
        { originalError: error }
      );
    }
  }

  async stop(): Promise<void> {
    if (!this.isRunning) {
      logger.warn('File watcher not running');
      return;
    }

    try {
      logger.info('Stopping file system watcher');

      // Flush any pending debounced events
      await this.debouncer.flushAll();
      
      // Close the watcher
      if (this.watcher) {
        await this.watcher.close();
        this.watcher = undefined;
      }

      this.debouncer.clear();
      this.isRunning = false;

      logger.info('File system watcher stopped successfully');
    } catch (error) {
      logger.error('Error stopping file watcher', {
        error: error instanceof Error ? error.message : String(error),
      });
      throw new FileSystemError(
        'Failed to stop file system watcher',
        { originalError: error }
      );
    }
  }

  private createIgnoreFunction(): (path: string) => boolean {
    return (path: string) => {
      // Check against exclude patterns
      for (const pattern of this.config.excludePatterns) {
        if (minimatch(path, pattern)) {
          logger.debug('File ignored by exclude pattern', { path, pattern });
          return true;
        }
      }
      
      // Ignore hidden files (except .bmad-core)
      const pathParts = path.split('/');
      for (const part of pathParts) {
        if (part.startsWith('.') && part !== '.bmad-core') {
          return true;
        }
      }
      
      return false;
    };
  }

  private setupEventHandlers(): void {
    if (!this.watcher) return;

    this.watcher
      .on('add', (path) => this.handleFileEvent(path, 'add'))
      .on('change', (path) => this.handleFileEvent(path, 'change'))
      .on('unlink', (path) => this.handleFileEvent(path, 'unlink'))
      .on('addDir', (path) => this.handleFileEvent(path, 'addDir'))
      .on('unlinkDir', (path) => this.handleFileEvent(path, 'unlinkDir'))
      .on('error', (error) => {
        logger.error('File watcher error', {
          error: error instanceof Error ? error.message : String(error),
        });
        this.emit('error', error);
      })
      .on('ready', () => {
        logger.info('File watcher ready');
        this.emit('ready');
      });
  }

  private handleFileEvent(path: string, eventType: FileChangeEvent['eventType']): void {
    const event: FileChangeEvent = {
      path,
      eventType,
      timestamp: new Date(),
    };

    logger.debug('File system event detected', event);
    
    // Add to debouncer for processing
    this.debouncer.add(event);
  }

  private async processEvents(events: FileChangeEvent[]): Promise<void> {
    try {
      logger.debug('Processing debounced file events', { count: events.length });
      
      // Emit events for the service to handle
      for (const event of events) {
        this.emit('fileChange', event);
      }
    } catch (error) {
      logger.error('Error processing file events', {
        error: error instanceof Error ? error.message : String(error),
        eventCount: events.length,
      });
    }
  }

  updateConfig(config: ServiceConfig): void {
    this.config = config;
    logger.info('File watcher configuration updated');
  }

  getStatus(): { running: boolean; watchedPaths: string[]; pendingEvents: number } {
    return {
      running: this.isRunning,
      watchedPaths: this.watcher ? this.watcher.getWatched() as unknown as string[] : [],
      pendingEvents: this.debouncer.getPendingCount(),
    };
  }
}