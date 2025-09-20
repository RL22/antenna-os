/**
 * Event debouncing utility for file system changes
 * Prevents excessive processing of rapid file changes
 */

import { createLogger } from '../utils/logger.js';

const logger = createLogger('debouncer');

interface DebouncedEvent<T> {
  data: T;
  timestamp: Date;
  timer: NodeJS.Timeout;
}

export class EventDebouncer<T> {
  private pendingEvents = new Map<string, DebouncedEvent<T>>();
  private readonly delay: number;
  private readonly keyExtractor: (event: T) => string;
  private readonly handler: (events: T[]) => void | Promise<void>;

  constructor(
    delay: number,
    keyExtractor: (event: T) => string,
    handler: (events: T[]) => void | Promise<void>
  ) {
    this.delay = delay;
    this.keyExtractor = keyExtractor;
    this.handler = handler;
  }

  add(event: T): void {
    const key = this.keyExtractor(event);
    
    // Cancel existing timer for this key
    const existing = this.pendingEvents.get(key);
    if (existing) {
      clearTimeout(existing.timer);
      logger.debug('Cancelled previous timer for key', { key });
    }

    // Create new debounced event
    const timer = setTimeout(() => {
      this.flush(key);
    }, this.delay);

    this.pendingEvents.set(key, {
      data: event,
      timestamp: new Date(),
      timer,
    });

    logger.debug('Added debounced event', { 
      key, 
      delay: this.delay,
      pendingCount: this.pendingEvents.size 
    });
  }

  private async flush(key: string): Promise<void> {
    const event = this.pendingEvents.get(key);
    if (!event) return;

    this.pendingEvents.delete(key);
    
    try {
      logger.debug('Flushing debounced event', { key });
      await this.handler([event.data]);
    } catch (error) {
      logger.error('Error handling debounced event', {
        key,
        error: error instanceof Error ? error.message : String(error),
      });
    }
  }

  flushAll(): Promise<void[]> {
    const events = Array.from(this.pendingEvents.values());
    
    // Clear all timers and pending events
    for (const event of events) {
      clearTimeout(event.timer);
    }
    this.pendingEvents.clear();

    // Group events and process them
    const eventData = events.map(e => e.data);
    
    if (eventData.length === 0) {
      return Promise.resolve([]);
    }

    logger.info('Flushing all debounced events', { count: eventData.length });
    
    try {
      return Promise.resolve([this.handler(eventData)]);
    } catch (error) {
      logger.error('Error flushing all events', {
        error: error instanceof Error ? error.message : String(error),
      });
      return Promise.reject(error);
    }
  }

  getPendingCount(): number {
    return this.pendingEvents.size;
  }

  clear(): void {
    for (const event of this.pendingEvents.values()) {
      clearTimeout(event.timer);
    }
    this.pendingEvents.clear();
    logger.debug('Cleared all pending events');
  }
}