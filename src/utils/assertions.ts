import { Page } from '@playwright/test';
import { expect } from '@playwright/test';

/**
 * Assert element is visible
 */
export async function assertVisible(page: Page, selector: string, message?: string): Promise<void> {
  const isVisible = await page.isVisible(selector);
  expect(isVisible, message || `Element ${selector} should be visible`).toBe(true);
}

/**
 * Assert element is hidden
 */
export async function assertHidden(page: Page, selector: string, message?: string): Promise<void> {
  const isVisible = await page.isVisible(selector);
  expect(isVisible, message || `Element ${selector} should be hidden`).toBe(false);
}

/**
 * Assert element has text
 */
export async function assertElementText(
  page: Page,
  selector: string,
  expectedText: string,
  message?: string
): Promise<void> {
  const actualText = await page.textContent(selector);
  expect(actualText?.trim(), message || `Element ${selector} text mismatch`).toBe(expectedText);
}

/**
 * Assert page URL contains path
 */
export async function assertUrlContains(page: Page, path: string, message?: string): Promise<void> {
  const currentUrl = page.url();
  expect(currentUrl, message || `URL should contain ${path}`).toContain(path);
}

/**
 * Assert element count
 */
export async function assertElementCount(
  page: Page,
  selector: string,
  expectedCount: number,
  message?: string
): Promise<void> {
  const count = await page.locator(selector).count();
  expect(count, message || `Element count mismatch for ${selector}`).toBe(expectedCount);
}
import * as dotenv from 'dotenv';
import { EnvironmentConfig } from '../types';

dotenv.config();

/**
 * Load environment-specific configuration
 */
export function loadEnvironmentConfig(): EnvironmentConfig {
  const env = process.env.ENV || 'dev';
  const envConfigPath = `./src/config/environments/${env}.json`;

  let envSpecificConfig = {};
  try {
    envSpecificConfig = require(`../config/environments/${env}.json`);
  } catch (error) {
    console.warn(`No environment config found for ${env}, using defaults`);
  }

  return {
    name: env,
    baseUrl: process.env.BASE_URL || envSpecificConfig.baseUrl || 'http://localhost:3000',
    apiUrl: process.env.API_URL || envSpecificConfig.apiUrl,
    browser: {
      defaultBrowser: (process.env.BROWSER as 'chromium' | 'firefox' | 'webkit') || 'chromium',
      headless: process.env.HEADLESS !== 'false',
      viewport: { width: 1920, height: 1080 },
      slowMo: parseInt(process.env.SLOW_MO || '0'),
    },
    timeouts: {
      default: parseInt(process.env.DEFAULT_TIMEOUT || '30000'),
      navigation: parseInt(process.env.NAVIGATION_TIMEOUT || '60000'),
      assertion: parseInt(process.env.ASSERTION_TIMEOUT || '10000'),
    },
  };
}

/**
 * Get configuration value with fallback
 */
export function getConfig(key: string, defaultValue?: string): string {
  return process.env[key] || defaultValue || '';
}

