/**
 * Artifact-related TypeScript interfaces for kb-keeper service
 */

export interface ArtifactMetadata {
  id: string;
  path: string;
  type: 'document' | 'code' | 'config' | 'test' | 'asset';
  size: number;
  created: Date;
  modified: Date;
  hash: string; // For duplicate detection
  tags: string[]; // For semantic organization
  relationships: string[]; // Related artifact IDs
}

export interface ArtifactFilter {
  type?: ArtifactMetadata['type'];
  tags?: string[];
  createdAfter?: Date;
  createdBefore?: Date;
  modifiedAfter?: Date;
  modifiedBefore?: Date;
  pathPattern?: string;
}

export interface ScanResult {
  scannedFiles: number;
  newArtifacts: number;
  updatedArtifacts: number;
  errors: string[];
  duration: number; // in milliseconds
}

export interface FileChangeEvent {
  path: string;
  eventType: 'add' | 'change' | 'unlink' | 'addDir' | 'unlinkDir';
  timestamp: Date;
}