import { Page } from '@playwright/test';
import { IPageObject } from '../types';
import { Logger } from '../utils/logger';

/**
 * Base Page Object Class
 *
 * This abstract class provides common functionality that all Page Objects inherit.
 * It implements the IPageObject interface and provides helper methods for UI interactions.
 *
 * **Design Philosophy:**
 * - All page objects should extend this base class
 * - Provides consistent behavior across all pages
 * - Encapsulates common Playwright operations
 * - Uses protected methods so child classes can access them
 * - Implements smart waiting to reduce test flakiness
 *
 * **Usage Pattern:**
 * ```typescript
 * export class MyPage extends BasePage {
 *   constructor(page: Page) {
 *     super(page, '/my-page-url');
 *   }
 *
 *   async clickSubmit(): Promise<void> {
 *     await this.clickElement('[data-testid="submit"]', 'submit button');
 *   }
 * }
 * ```
 *
 * @abstract This class should not be instantiated directly
 */
export abstract class BasePage implements IPageObject {
  /**
   * Creates a new BasePage instance
   *
   * @param page - Playwright Page instance for browser interactions
   * @param url - Optional URL path for this page (relative to baseUrl)
   */
  constructor(
    public readonly page: Page,
    public readonly url?: string
  ) {}

  /**
   * Navigate to this page's URL
   *
   * Automatically waits for page to load after navigation.
   *
   * @throws Error if URL is not defined for this page
   */
  async navigate(): Promise<void> {
    if (!this.url) {
      throw new Error('Page URL not defined');
    }

    Logger.info(`Navigating to ${this.url}`);
    await this.page.goto(this.url);
    await this.waitForPageLoad();
  }

  /**
   * Check if the page is currently loaded
   *
   * Default implementation checks if current URL contains the expected URL.
   * Override in child classes for more specific checks.
   *
   * @returns true if page is loaded, false otherwise
   */
  async isLoaded(): Promise<boolean> {
    if (!this.url) {
      return true;
    }

    const currentUrl = this.page.url();
    return currentUrl.includes(this.url);
  }

  /**
   * Wait for page to fully load
   *
   * Default implementation waits for DOM content loaded and network idle.
   * Override in child classes to wait for page-specific elements.
   *
   * @example
   * ```typescript
   * async waitForPageLoad(): Promise<void> {
   *   await super.waitForPageLoad();
   *   await this.waitForElement('[data-testid="page-loaded"]');
   * }
   * ```
   */
  async waitForPageLoad(): Promise<void> {
    await this.page.waitForLoadState('domcontentloaded');
    await this.page.waitForLoadState('networkidle');
    Logger.debug('Page loaded');
  }

  /**
   * Click an element with optional logging
   *
   * @param selector - CSS selector or data-testid for the element
   * @param description - Optional human-readable description for logging
   *
   * @protected Available to child classes only
   */
  protected async clickElement(selector: string, description?: string): Promise<void> {
    Logger.debug(`Clicking ${description || selector}`);
    await this.page.click(selector);
  }

  /**
   * Fill an input field with a value
   *
   * Clears existing value before filling.
   *
   * @param selector - CSS selector or data-testid for the input field
   * @param value - The value to enter
   * @param description - Optional human-readable description for logging
   *
   * @protected Available to child classes only
   */
  protected async fillField(selector: string, value: string, description?: string): Promise<void> {
    Logger.debug(`Filling ${description || selector} with value`);
    await this.page.fill(selector, value);
  }

  /**
   * Get the text content of an element
   *
   * @param selector - CSS selector or data-testid for the element
   * @returns The text content, or empty string if not found
   *
   * @protected Available to child classes only
   */
  protected async getElementText(selector: string): Promise<string> {
    return (await this.page.textContent(selector)) || '';
  }

  /**
   * Check if an element is currently visible on the page
   *
   * Uses Playwright's auto-waiting (waits up to default timeout).
   *
   * @param selector - CSS selector or data-testid for the element
   * @returns true if element is visible, false otherwise
   *
   * @protected Available to child classes only
   */
  protected async isElementVisible(selector: string): Promise<boolean> {
    return await this.page.isVisible(selector);
  }

  /**
   * Wait for an element to become visible
   *
   * Uses smart waiting - polls until element appears or timeout.
   *
   * @param selector - CSS selector or data-testid for the element
   * @param timeout - Optional timeout in milliseconds (defaults to Playwright's default)
   *
   * @throws Error if element doesn't become visible within timeout
   *
   * @protected Available to child classes only
   */
  protected async waitForElement(selector: string, timeout?: number): Promise<void> {
    await this.page.waitForSelector(selector, { state: 'visible', timeout });
  }

  /**
   * Select an option from a dropdown
   *
   * @param selector - CSS selector or data-testid for the dropdown
   * @param value - The option value to select
   * @param description - Optional human-readable description for logging
   *
   * @protected Available to child classes only
   */
  protected async selectOption(selector: string, value: string, description?: string): Promise<void> {
    Logger.debug(`Selecting option ${value} in ${description || selector}`);
    await this.page.selectOption(selector, value);
  }

  /**
   * Get the current page title
   *
   * @returns The page title
   */
  async getPageTitle(): Promise<string> {
    return await this.page.title();
  }

  /**
   * Reload the current page
   *
   * Waits for page to load after reload.
   */
  async reload(): Promise<void> {
    Logger.debug('Reloading page');
    await this.page.reload();
    await this.waitForPageLoad();
  }
}
