/**
 * Service-related TypeScript interfaces for kb-keeper service
 */

import { ArtifactMetadata, ArtifactFilter, ScanResult } from './artifact.js';

export interface ServiceStatus {
  running: boolean;
  lastScan: Date;
  artifactCount: number;
  errors?: string[];
  uptime?: number; // in milliseconds
  memoryUsage?: {
    heapUsed: number;
    heapTotal: number;
    external: number;
  };
}

export interface KbKeeperService {
  start(): Promise<void>;
  stop(): Promise<void>;
  getStatus(): ServiceStatus;
  scanVault(): Promise<ScanResult>;
  getArtifacts(filter?: ArtifactFilter): Promise<ArtifactMetadata[]>;
}

export interface ServiceConfig {
  enabled: boolean;
  vaultPath: string;
  excludePatterns: string[];
  scanInterval: number;
  debounceDelay: number;
  metadataStore: string;
  logLevel: 'debug' | 'info' | 'warn' | 'error';
}

export interface HealthCheck {
  service: string;
  status: 'healthy' | 'degraded' | 'unhealthy';
  timestamp: Date;
  details?: Record<string, unknown>;
}