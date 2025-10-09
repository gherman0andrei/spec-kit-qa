import { LogEntry } from '../types/config';

/**
 * Structured logger for test execution
 */
export class Logger {
  private static logs: LogEntry[] = [];

  static log(level: LogEntry['level'], message: string, metadata?: Record<string, unknown>): void {
    const entry: LogEntry = {
      timestamp: new Date(),
      level,
      message,
      metadata,
    };

    this.logs.push(entry);

    // Console output with color coding
    const colors = {
      info: '\x1b[36m',    // Cyan
      warn: '\x1b[33m',    // Yellow
      error: '\x1b[31m',   // Red
      debug: '\x1b[90m',   // Gray
    };
    const reset = '\x1b[0m';

    const timestamp = entry.timestamp.toISOString();
    const metadataStr = metadata ? ` | ${JSON.stringify(metadata)}` : '';
    console.log(`${colors[level]}[${level.toUpperCase()}] ${timestamp}${reset} - ${message}${metadataStr}`);
  }

  static info(message: string, metadata?: Record<string, unknown>): void {
    this.log('info', message, metadata);
  }

  static warn(message: string, metadata?: Record<string, unknown>): void {
    this.log('warn', message, metadata);
  }

  static error(message: string, metadata?: Record<string, unknown>): void {
    this.log('error', message, metadata);
  }

  static debug(message: string, metadata?: Record<string, unknown>): void {
    if (process.env.DEBUG === 'true') {
      this.log('debug', message, metadata);
    }
  }

  static getLogs(): LogEntry[] {
    return [...this.logs];
  }

  static clearLogs(): void {
    this.logs = [];
  }
}
