export * from './pageObjects';
export * from './testData';
export * from './config';

// Re-export commonly used Playwright types
export type { Page, BrowserContext, Browser } from '@playwright/test';
import { Page } from '@playwright/test';

/**
 * Base interface that all Page Objects must implement
 */
export interface IPageObject {
  readonly page: Page;
  readonly url?: string;

  navigate(): Promise<void>;
  isLoaded(): Promise<boolean>;
  waitForPageLoad(): Promise<void>;
}

/**
 * Page locator definition
 */
export interface PageLocator {
  selector: string;
  type: 'button' | 'input' | 'link' | 'text' | 'custom';
  label?: string;
}

