/**
 * Vault scanner for initial artifact discovery and periodic scanning
 */

import { readdir, stat } from 'fs/promises';
import { join, relative } from 'path';
import { minimatch } from 'minimatch';
import { ScanResult } from '../models/artifact.js';
import { ServiceConfig } from '../models/service.js';
import { createLogger } from '../utils/logger.js';
import { FileSystemError } from '../utils/errors.js';

const logger = createLogger('scanner');

export interface ScanOptions {
  maxDepth?: number;
  includeDirectories?: boolean;
  fileTypes?: string[];
}

export class VaultScanner {
  private config: ServiceConfig;

  constructor(config: ServiceConfig) {
    this.config = config;
  }

  async scanVault(options: ScanOptions = {}): Promise<ScanResult> {
    const startTime = Date.now();
    const result: ScanResult = {
      scannedFiles: 0,
      newArtifacts: 0,
      updatedArtifacts: 0,
      errors: [],
      duration: 0,
    };

    try {
      logger.info('Starting vault scan', {
        vaultPath: this.config.vaultPath,
        options,
      });

      const files = await this.discoverFiles(this.config.vaultPath, options);
      result.scannedFiles = files.length;

      logger.info('Vault scan completed', {
        scannedFiles: result.scannedFiles,
        duration: Date.now() - startTime,
      });

      // Emit discovered files for processing
      for (const file of files) {
        // This would trigger artifact processing in the main service
        logger.debug('Discovered file', { path: file.path, type: file.type });
      }

    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : String(error);
      logger.error('Vault scan failed', { error: errorMessage });
      result.errors.push(errorMessage);
    }

    result.duration = Date.now() - startTime;
    return result;
  }

  private async discoverFiles(
    rootPath: string,
    options: ScanOptions,
    currentDepth = 0
  ): Promise<Array<{ path: string; type: string; size: number; modified: Date }>> {
    const files: Array<{ path: string; type: string; size: number; modified: Date }> = [];
    const maxDepth = options.maxDepth ?? 10;

    if (currentDepth > maxDepth) {
      logger.debug('Max depth reached', { path: rootPath, currentDepth, maxDepth });
      return files;
    }

    try {
      const entries = await readdir(rootPath, { withFileTypes: true });

      for (const entry of entries) {
        const fullPath = join(rootPath, entry.name);
        const relativePath = relative(this.config.vaultPath, fullPath);

        // Check if path should be excluded
        if (this.shouldExclude(relativePath)) {
          logger.debug('Excluding path', { path: relativePath });
          continue;
        }

        try {
          const stats = await stat(fullPath);

          if (entry.isDirectory()) {
            if (options.includeDirectories) {
              files.push({
                path: relativePath,
                type: 'directory',
                size: 0,
                modified: stats.mtime,
              });
            }

            // Recursively scan subdirectory
            const subFiles = await this.discoverFiles(fullPath, options, currentDepth + 1);
            files.push(...subFiles);
          } else if (entry.isFile()) {
            const fileType = this.determineFileType(relativePath);
            
            // Check file type filter
            if (options.fileTypes && !options.fileTypes.includes(fileType)) {
              continue;
            }

            files.push({
              path: relativePath,
              type: fileType,
              size: stats.size,
              modified: stats.mtime,
            });
          }
        } catch (error) {
          logger.warn('Error processing entry', {
            path: fullPath,
            error: error instanceof Error ? error.message : String(error),
          });
        }
      }
    } catch (error) {
      logger.error('Error reading directory', {
        path: rootPath,
        error: error instanceof Error ? error.message : String(error),
      });
      throw new FileSystemError(
        `Failed to read directory: ${rootPath}`,
        { originalError: error }
      );
    }

    return files;
  }

  private shouldExclude(path: string): boolean {
    for (const pattern of this.config.excludePatterns) {
      if (minimatch(path, pattern)) {
        return true;
      }
    }

    // Additional exclusion rules
    const pathParts = path.split('/');
    for (const part of pathParts) {
      // Exclude hidden files (except specific ones)
      if (part.startsWith('.') && !this.isAllowedHiddenFile(part)) {
        return true;
      }
    }

    return false;
  }

  private isAllowedHiddenFile(filename: string): boolean {
    const allowedHidden = ['.bmad-core', '.gitignore', '.env.example'];
    return allowedHidden.includes(filename);
  }

  private determineFileType(path: string): string {
    const extension = path.split('.').pop()?.toLowerCase() || '';
    
    // Document types
    if (['md', 'txt', 'doc', 'docx', 'pdf'].includes(extension)) {
      return 'document';
    }
    
    // Code types
    if (['ts', 'js', 'tsx', 'jsx', 'py', 'java', 'cpp', 'c', 'rs', 'go'].includes(extension)) {
      return 'code';
    }
    
    // Configuration types
    if (['json', 'yaml', 'yml', 'toml', 'ini', 'conf', 'config'].includes(extension)) {
      return 'config';
    }
    
    // Test types
    if (path.includes('test') || path.includes('spec') || ['test.ts', 'spec.ts'].some(suffix => path.endsWith(suffix))) {
      return 'test';
    }
    
    // Asset types
    if (['png', 'jpg', 'jpeg', 'gif', 'svg', 'ico', 'css', 'scss', 'less'].includes(extension)) {
      return 'asset';
    }
    
    return 'unknown';
  }

  updateConfig(config: ServiceConfig): void {
    this.config = config;
    logger.info('Scanner configuration updated');
  }
}