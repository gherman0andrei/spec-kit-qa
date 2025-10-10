/**
 * Environment-specific configuration
 */
export interface EnvironmentConfig {
  name: string;
  baseUrl: string;
  apiUrl?: string;
  browser: BrowserConfig;
  timeouts: TimeoutConfig;
  retryAttempts?: number;
  screenshotOnFailure?: boolean;
  videoOnFailure?: boolean;
  traceOnFailure?: boolean;
}

/**
 * Browser-specific configuration
 */
export interface BrowserConfig {
  defaultBrowser: 'chromium' | 'firefox' | 'webkit';
  headless: boolean;
  viewport: {
    width: number;
    height: number;
  };
  slowMo?: number;
  args?: string[];
}

/**
 * Timeout configuration
 */
export interface TimeoutConfig {
  default: number;
  navigation: number;
  action: number;
  assertion: number;
}

/**
 * Log entry structure
 */
export interface LogEntry {
  level: 'info' | 'warn' | 'error' | 'debug';
  message: string;
  timestamp: Date;
  metadata?: Record<string, unknown>;
}

