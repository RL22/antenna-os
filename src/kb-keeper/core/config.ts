/**
 * Configuration management for kb-keeper service
 * Extends BMad core-config.yaml with kb-keeper specific settings
 */

import { readFileSync, existsSync } from 'fs';
import { z } from 'zod';
import { join } from 'path';
import { ConfigurationError } from '../utils/errors.js';
import { ServiceConfig } from '../models/service.js';
import { createLogger } from '../utils/logger.js';

const logger = createLogger('config');

// Zod schema for kb-keeper configuration
const KbKeeperConfigSchema = z.object({
  enabled: z.boolean().default(true),
  vaultPath: z.string().default('.'),
  excludePatterns: z.array(z.string()).default([
    '.git/',
    'node_modules/',
    '.ai/',
    'dist/',
    '**/*.tmp',
    '**/*.log'
  ]),
  scanInterval: z.number().min(1000).default(5000),
  debounceDelay: z.number().min(100).default(1000),
  metadataStore: z.string().default('.ai/kb-keeper.db'),
  logLevel: z.enum(['debug', 'info', 'warn', 'error']).default('info'),
});

// BMad core config schema (partial - only what we need)
const CoreConfigSchema = z.object({
  kbKeeper: KbKeeperConfigSchema.optional(),
  devDebugLog: z.string().optional(),
  devStoryLocation: z.string().optional(),
});

export class ConfigManager {
  private config: ServiceConfig;
  private configPath: string;

  constructor(configPath: string = '.bmad-core/core-config.yaml') {
    this.configPath = configPath;
    this.config = this.loadConfig();
  }

  private loadConfig(): ServiceConfig {
    try {
      // Check if BMad core config exists
      if (!existsSync(this.configPath)) {
        logger.warn('BMad core config not found, using defaults', { 
          configPath: this.configPath 
        });
        return this.getDefaultConfig();
      }

      const configContent = readFileSync(this.configPath, 'utf8');
      const parsedConfig = this.parseYamlConfig(configContent);
      
      // Validate and merge with defaults
      const validation = CoreConfigSchema.safeParse(parsedConfig);
      if (!validation.success) {
        logger.warn('Invalid config format, using defaults', {
          errors: validation.error.errors
        });
        return this.getDefaultConfig();
      }

      const kbKeeperConfig = validation.data.kbKeeper || {};
      const validatedKbConfig = KbKeeperConfigSchema.parse(kbKeeperConfig);

      logger.info('Configuration loaded successfully', {
        configPath: this.configPath,
        enabled: validatedKbConfig.enabled
      });

      return validatedKbConfig;

    } catch (error) {
      logger.error('Failed to load configuration', { 
        error: error instanceof Error ? error.message : String(error),
        configPath: this.configPath
      });
      throw new ConfigurationError(
        `Failed to load configuration from ${this.configPath}`,
        { originalError: error }
      );
    }
  }

  private parseYamlConfig(content: string): unknown {
    // Simple YAML parser for basic key-value pairs
    // In a real implementation, you'd use a proper YAML library
    const lines = content.split('\n');
    const config: Record<string, unknown> = {};
    let currentSection: Record<string, unknown> | null = null;
    let currentSectionKey = '';

    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;

      if (trimmed.endsWith(':') && !trimmed.includes(' ')) {
        // New section
        currentSectionKey = trimmed.slice(0, -1);
        currentSection = {};
        config[currentSectionKey] = currentSection;
      } else if (currentSection && trimmed.includes(':')) {
        // Key-value in section
        const [key, ...valueParts] = trimmed.split(':');
        const value = valueParts.join(':').trim();
        
        // Parse basic types
        if (value === 'true') currentSection[key.trim()] = true;
        else if (value === 'false') currentSection[key.trim()] = false;
        else if (!isNaN(Number(value))) currentSection[key.trim()] = Number(value);
        else if (value.startsWith('[') && value.endsWith(']')) {
          // Simple array parsing
          const arrayContent = value.slice(1, -1);
          currentSection[key.trim()] = arrayContent.split(',').map(s => s.trim().replace(/['"]/g, ''));
        }
        else currentSection[key.trim()] = value.replace(/['"]/g, '');
      }
    }

    return config;
  }

  private getDefaultConfig(): ServiceConfig {
    return KbKeeperConfigSchema.parse({});
  }

  getConfig(): ServiceConfig {
    return { ...this.config };
  }

  updateConfig(updates: Partial<ServiceConfig>): void {
    const newConfig = { ...this.config, ...updates };
    
    // Validate the updated config
    const validation = KbKeeperConfigSchema.safeParse(newConfig);
    if (!validation.success) {
      throw new ConfigurationError(
        'Invalid configuration update',
        { errors: validation.error.errors }
      );
    }

    this.config = validation.data;
    logger.info('Configuration updated', { updates });
  }

  validateConfig(): boolean {
    try {
      KbKeeperConfigSchema.parse(this.config);
      return true;
    } catch {
      return false;
    }
  }

  // Helper method to resolve relative paths
  resolvePath(path: string): string {
    if (path.startsWith('/')) return path;
    return join(process.cwd(), path);
  }
}