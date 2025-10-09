import * as fs from 'fs';
import * as path from 'path';
import * as dotenv from 'dotenv';
import type { EnvironmentConfig } from '../types/config';
import { Logger } from './logger';

// Load environment variables from .env file
dotenv.config();

/**
 * Get a configuration value from environment variables with optional default
 *
 * @param key - Environment variable key
 * @param defaultValue - Default value if key not found
 * @returns The environment variable value or default
 *
 * @example
 * ```typescript
 * const env = getConfig('ENV', 'dev');
 * const timeout = getConfig('TIMEOUT', '30000');
 * ```
 */
export function getConfig(key: string, defaultValue?: string): string {
  const value = process.env[key];

  if (value === undefined || value === '') {
    if (defaultValue !== undefined) {
      Logger.debug(`Environment variable ${key} not found, using default: ${defaultValue}`);
      return defaultValue;
    }
    Logger.warn(`Environment variable ${key} not found and no default provided`);
    return '';
  }

  return value;
}

/**
 * Load environment-specific configuration from JSON files
 *
 * Reads configuration from src/config/environments/{env}.json based on ENV variable.
 * Falls back to dev.json if ENV is not set.
 *
 * @returns The environment configuration object
 * @throws Error if configuration file cannot be read or parsed
 *
 * @example
 * ```typescript
 * // With ENV=staging in .env or environment
 * const config = loadEnvironmentConfig();
 * console.log(config.baseUrl); // https://staging.example.com
 * ```
 */
export function loadEnvironmentConfig(): EnvironmentConfig {
  const env = getConfig('ENV', 'dev');
  const configDir = path.resolve(__dirname, '../config/environments');
  const configPath = path.join(configDir, `${env}.json`);

  Logger.info(`Loading environment configuration for: ${env}`);

  // Check if config file exists
  if (!fs.existsSync(configPath)) {
    const fallbackPath = path.join(configDir, 'dev.json');
    Logger.warn(`Configuration file not found: ${configPath}`);

    if (fs.existsSync(fallbackPath)) {
      Logger.warn(`Falling back to dev.json`);
      return loadConfigFile(fallbackPath, 'dev');
    }

    throw new Error(
      `Environment configuration not found for '${env}'. ` +
      `Please create ${configPath} or set ENV to an existing environment (dev, staging, production).`
    );
  }

  return loadConfigFile(configPath, env);
}

/**
 * Load and parse a configuration file
 *
 * @param filePath - Absolute path to the config JSON file
 * @param env - Environment name for logging
 * @returns Parsed configuration object
 * @throws Error if file cannot be read or contains invalid JSON
 */
function loadConfigFile(filePath: string, env: string): EnvironmentConfig {
  try {
    const fileContent = fs.readFileSync(filePath, 'utf-8');
    const config = JSON.parse(fileContent) as EnvironmentConfig;

    Logger.debug(`Successfully loaded configuration for ${env}`, {
      baseUrl: config.baseUrl,
      environment: config.environment,
    });

    return config;
  } catch (error) {
    if (error instanceof SyntaxError) {
      throw new Error(
        `Invalid JSON in configuration file ${filePath}: ${error.message}`
      );
    }
    throw new Error(
      `Failed to read configuration file ${filePath}: ${error}`
    );
  }
}

/**
 * Get the current environment name
 *
 * @returns The current environment (dev, staging, production, etc.)
 */
export function getCurrentEnvironment(): string {
  return getConfig('ENV', 'dev');
}

/**
 * Check if running in a specific environment
 *
 * @param envName - Environment name to check
 * @returns true if current environment matches
 *
 * @example
 * ```typescript
 * if (isEnvironment('production')) {
 *   // Production-specific logic
 * }
 * ```
 */
export function isEnvironment(envName: string): boolean {
  return getCurrentEnvironment().toLowerCase() === envName.toLowerCase();
}
