/**
 * Health check implementation for kb-keeper service
 */

import { HealthCheck, ServiceStatus } from '../models/service.js';
import { createLogger } from '../utils/logger.js';

const logger = createLogger('health');

export class HealthChecker {
  private startTime: Date;
  private lastError?: Error;

  constructor() {
    this.startTime = new Date();
  }

  checkHealth(): HealthCheck {
    const status = this.determineStatus();
    const details = this.gatherDetails();

    const healthCheck: HealthCheck = {
      service: 'kb-keeper',
      status,
      timestamp: new Date(),
      details,
    };

    logger.debug('Health check performed', { status, details });
    return healthCheck;
  }

  private determineStatus(): HealthCheck['status'] {
    // Check if we've had recent errors
    if (this.lastError) {
      const errorAge = Date.now() - (this.lastError as any).timestamp;
      if (errorAge < 30000) { // Less than 30 seconds ago
        return 'degraded';
      }
    }

    // Check memory usage
    const memoryUsage = process.memoryUsage();
    const heapUsedMB = memoryUsage.heapUsed / 1024 / 1024;
    
    if (heapUsedMB > 200) { // Over 200MB
      logger.warn('High memory usage detected', { heapUsedMB });
      return 'degraded';
    }

    return 'healthy';
  }

  private gatherDetails(): Record<string, unknown> {
    const memoryUsage = process.memoryUsage();
    const uptime = Date.now() - this.startTime.getTime();

    return {
      uptime: uptime,
      memory: {
        heapUsed: Math.round(memoryUsage.heapUsed / 1024 / 1024), // MB
        heapTotal: Math.round(memoryUsage.heapTotal / 1024 / 1024), // MB
        external: Math.round(memoryUsage.external / 1024 / 1024), // MB
      },
      nodeVersion: process.version,
      platform: process.platform,
      lastError: this.lastError ? {
        message: this.lastError.message,
        timestamp: (this.lastError as any).timestamp,
      } : null,
    };
  }

  recordError(error: Error): void {
    (error as any).timestamp = Date.now();
    this.lastError = error;
    logger.warn('Error recorded for health monitoring', {
      error: error.message,
      timestamp: (error as any).timestamp,
    });
  }

  getServiceStatus(artifactCount: number, lastScan: Date): ServiceStatus {
    const healthCheck = this.checkHealth();
    const uptime = Date.now() - this.startTime.getTime();
    const memoryUsage = process.memoryUsage();

    return {
      running: true,
      lastScan,
      artifactCount,
      uptime,
      memoryUsage: {
        heapUsed: memoryUsage.heapUsed,
        heapTotal: memoryUsage.heapTotal,
        external: memoryUsage.external,
      },
      errors: this.lastError ? [this.lastError.message] : undefined,
    };
  }

  reset(): void {
    this.lastError = undefined;
    this.startTime = new Date();
    logger.info('Health checker reset');
  }
}