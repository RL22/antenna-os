/**
 * Main kb-keeper service implementation
 * Orchestrates file monitoring, artifact detection, and metadata storage
 */

import { EventEmitter } from 'events';
import { createHash } from 'crypto';
import { readFile, stat } from 'fs/promises';
import { v4 as uuidv4 } from 'uuid';
import { DatabaseManager } from '../storage/database.js';
import { MigrationRunner } from '../storage/migrations/migration-runner.js';
import { ArtifactRepository } from '../storage/repositories/artifact-repository.js';
import { FileSystemWatcher } from '../monitoring/watcher.js';
import { VaultScanner } from '../monitoring/scanner.js';
import { ConfigManager } from './config.js';
import { HealthChecker } from './health.js';
import { KbKeeperService, ServiceStatus } from '../models/service.js';
import { ArtifactMetadata, ArtifactFilter, ScanResult, FileChangeEvent } from '../models/artifact.js';
import { createLogger } from '../utils/logger.js';
import { ServiceError, createResult, createError, Result } from '../utils/errors.js';

const logger = createLogger('kb-keeper-service');

export class KbKeeperServiceImpl extends EventEmitter implements KbKeeperService {
  private configManager: ConfigManager;
  private database: DatabaseManager;
  private migrationRunner: MigrationRunner;
  private artifactRepository: ArtifactRepository;
  private fileWatcher: FileSystemWatcher;
  private vaultScanner: VaultScanner;
  private healthChecker: HealthChecker;
  
  private isRunning = false;
  private lastScan = new Date(0);
  private scanInterval?: NodeJS.Timeout;

  constructor(configPath?: string) {
    super();
    
    // Initialize components
    this.configManager = new ConfigManager(configPath);
    const config = this.configManager.getConfig();
    
    // Set up logging level
    logger.setLevel(config.logLevel);
    
    // Initialize database and related components
    this.database = new DatabaseManager({
      filename: this.configManager.resolvePath(config.metadataStore),
      verbose: config.logLevel === 'debug',
    });
    
    this.migrationRunner = new MigrationRunner(this.database);
    this.artifactRepository = new ArtifactRepository(this.database);
    
    // Initialize monitoring components
    this.fileWatcher = new FileSystemWatcher(config);
    this.vaultScanner = new VaultScanner(config);
    
    // Initialize health checker
    this.healthChecker = new HealthChecker();
    
    this.setupEventHandlers();
  }

  private setupEventHandlers(): void {
    // File watcher events
    this.fileWatcher.on('fileChange', this.handleFileChange.bind(this));
    this.fileWatcher.on('error', this.handleWatcherError.bind(this));
    this.fileWatcher.on('ready', () => {
      logger.info('File watcher ready');
      this.emit('watcherReady');
    });

    // Process events
    process.on('SIGINT', this.gracefulShutdown.bind(this));
    process.on('SIGTERM', this.gracefulShutdown.bind(this));
  }

  async start(): Promise<void> {
    if (this.isRunning) {
      logger.warn('Service already running');
      return;
    }

    try {
      logger.info('Starting kb-keeper service');
      
      // Check if service is enabled
      const config = this.configManager.getConfig();
      if (!config.enabled) {
        logger.warn('kb-keeper service is disabled in configuration');
        return;
      }

      // Connect to database and run migrations
      await this.database.connect();
      await this.migrationRunner.runMigrations();

      // Start file monitoring
      await this.fileWatcher.start();

      // Perform initial vault scan
      await this.performInitialScan();

      // Set up periodic scanning
      this.setupPeriodicScanning();

      this.isRunning = true;
      logger.info('kb-keeper service started successfully');
      this.emit('started');

    } catch (error) {
      logger.error('Failed to start service', {
        error: error instanceof Error ? error.message : String(error),
      });
      this.healthChecker.recordError(error as Error);
      throw new ServiceError(
        'Failed to start kb-keeper service',
        { originalError: error }
      );
    }
  }

  async stop(): Promise<void> {
    if (!this.isRunning) {
      logger.warn('Service not running');
      return;
    }

    try {
      logger.info('Stopping kb-keeper service');

      // Clear periodic scanning
      if (this.scanInterval) {
        clearInterval(this.scanInterval);
        this.scanInterval = undefined;
      }

      // Stop file monitoring
      await this.fileWatcher.stop();

      // Disconnect from database
      await this.database.disconnect();

      this.isRunning = false;
      logger.info('kb-keeper service stopped successfully');
      this.emit('stopped');

    } catch (error) {
      logger.error('Error stopping service', {
        error: error instanceof Error ? error.message : String(error),
      });
      this.healthChecker.recordError(error as Error);
      throw new ServiceError(
        'Failed to stop kb-keeper service',
        { originalError: error }
      );
    }
  }

  getStatus(): ServiceStatus {
    const artifactCount = this.isRunning ? 
      this.artifactRepository.count().catch(() => 0) : 
      Promise.resolve(0);

    // This is a simplified synchronous version
    // In practice, you might want to cache this information
    return this.healthChecker.getServiceStatus(0, this.lastScan);
  }

  async scanVault(): Promise<ScanResult> {
    try {
      logger.info('Starting manual vault scan');
      
      const result = await this.vaultScanner.scanVault({
        includeDirectories: false,
        maxDepth: 10,
      });

      this.lastScan = new Date();
      logger.info('Manual vault scan completed', result);
      
      return result;
    } catch (error) {
      logger.error('Manual vault scan failed', {
        error: error instanceof Error ? error.message : String(error),
      });
      this.healthChecker.recordError(error as Error);
      throw new ServiceError(
        'Vault scan failed',
        { originalError: error }
      );
    }
  }

  async getArtifacts(filter?: ArtifactFilter): Promise<ArtifactMetadata[]> {
    try {
      logger.debug('Getting artifacts', { filter });
      
      if (filter) {
        return await this.artifactRepository.findByFilter(filter);
      } else {
        return await this.artifactRepository.findByFilter({});
      }
    } catch (error) {
      logger.error('Failed to get artifacts', {
        error: error instanceof Error ? error.message : String(error),
        filter,
      });
      this.healthChecker.recordError(error as Error);
      throw new ServiceError(
        'Failed to retrieve artifacts',
        { originalError: error, filter }
      );
    }
  }

  private async performInitialScan(): Promise<void> {
    try {
      logger.info('Performing initial vault scan');
      
      const result = await this.scanVault();
      logger.info('Initial scan completed', {
        scannedFiles: result.scannedFiles,
        duration: result.duration,
      });
      
    } catch (error) {
      logger.error('Initial scan failed', {
        error: error instanceof Error ? error.message : String(error),
      });
      // Don't throw here - service can still start without initial scan
      this.healthChecker.recordError(error as Error);
    }
  }

  private setupPeriodicScanning(): void {
    const config = this.configManager.getConfig();
    
    if (config.scanInterval > 0) {
      this.scanInterval = setInterval(async () => {
        try {
          await this.scanVault();
        } catch (error) {
          logger.warn('Periodic scan failed', {
            error: error instanceof Error ? error.message : String(error),
          });
        }
      }, config.scanInterval);

      logger.info('Periodic scanning enabled', { 
        interval: config.scanInterval 
      });
    }
  }

  private async handleFileChange(event: FileChangeEvent): Promise<void> {
    try {
      logger.debug('Processing file change event', event);
      
      if (event.eventType === 'unlink' || event.eventType === 'unlinkDir') {
        // Handle file deletion
        await this.handleFileDeleted(event.path);
      } else if (event.eventType === 'add' || event.eventType === 'change') {
        // Handle file addition or modification
        await this.handleFileAddedOrChanged(event.path);
      }
      
    } catch (error) {
      logger.error('Error processing file change', {
        event,
        error: error instanceof Error ? error.message : String(error),
      });
      this.healthChecker.recordError(error as Error);
    }
  }

  private async handleFileAddedOrChanged(path: string): Promise<void> {
    try {
      const result = await this.processArtifact(path);
      
      if (result.success) {
        logger.debug('Artifact processed successfully', { path });
        this.emit('artifactProcessed', result.data);
      } else {
        logger.warn('Failed to process artifact', { 
          path, 
          error: result.error.message 
        });
      }
    } catch (error) {
      logger.error('Error handling file change', {
        path,
        error: error instanceof Error ? error.message : String(error),
      });
    }
  }

  private async handleFileDeleted(path: string): Promise<void> {
    try {
      await this.artifactRepository.deleteByPath(path);
      logger.info('Artifact deleted from database', { path });
      this.emit('artifactDeleted', path);
    } catch (error) {
      logger.error('Error handling file deletion', {
        path,
        error: error instanceof Error ? error.message : String(error),
      });
    }
  }

  private async processArtifact(path: string): Promise<Result<ArtifactMetadata>> {
    try {
      // Get file stats
      const stats = await stat(path);
      if (stats.isDirectory()) {
        return createError(new Error('Directories not processed as artifacts'));
      }

      // Read file content for hash calculation
      const content = await readFile(path);
      const hash = createHash('sha256').update(content).digest('hex');

      // Check for existing artifact
      const existing = await this.artifactRepository.findByPath(path);
      
      if (existing && existing.hash === hash) {
        // File unchanged, just update timestamp
        existing.modified = stats.mtime;
        await this.artifactRepository.update(existing);
        return createResult(existing);
      }

      // Create or update artifact metadata
      const artifact: ArtifactMetadata = {
        id: existing?.id || uuidv4(),
        path,
        type: this.determineArtifactType(path),
        size: stats.size,
        created: existing?.created || stats.birthtime,
        modified: stats.mtime,
        hash,
        tags: existing?.tags || [],
        relationships: existing?.relationships || [],
      };

      if (existing) {
        await this.artifactRepository.update(artifact);
        logger.debug('Artifact updated', { path, hash });
      } else {
        await this.artifactRepository.create(artifact);
        logger.debug('Artifact created', { path, hash });
      }

      return createResult(artifact);

    } catch (error) {
      return createError(error as Error);
    }
  }

  private determineArtifactType(path: string): ArtifactMetadata['type'] {
    const extension = path.split('.').pop()?.toLowerCase() || '';
    
    if (['md', 'txt', 'doc', 'docx', 'pdf'].includes(extension)) {
      return 'document';
    }
    
    if (['ts', 'js', 'tsx', 'jsx', 'py', 'java', 'cpp', 'c', 'rs', 'go'].includes(extension)) {
      return 'code';
    }
    
    if (['json', 'yaml', 'yml', 'toml', 'ini', 'conf', 'config'].includes(extension)) {
      return 'config';
    }
    
    if (path.includes('test') || path.includes('spec')) {
      return 'test';
    }
    
    return 'asset';
  }

  private handleWatcherError(error: Error): void {
    logger.error('File watcher error', { error: error.message });
    this.healthChecker.recordError(error);
    this.emit('error', error);
  }

  private async gracefulShutdown(): Promise<void> {
    logger.info('Received shutdown signal, stopping service gracefully');
    
    try {
      await this.stop();
      process.exit(0);
    } catch (error) {
      logger.error('Error during graceful shutdown', {
        error: error instanceof Error ? error.message : String(error),
      });
      process.exit(1);
    }
  }

  // Additional utility methods
  async getArtifactCount(): Promise<number> {
    return await this.artifactRepository.count();
  }

  async updateConfiguration(updates: Parameters<ConfigManager['updateConfig']>[0]): Promise<void> {
    this.configManager.updateConfig(updates);
    
    // Update components with new configuration
    const config = this.configManager.getConfig();
    this.fileWatcher.updateConfig(config);
    this.vaultScanner.updateConfig(config);
    
    logger.info('Configuration updated and applied to components');
  }
}