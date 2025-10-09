import { World, IWorldOptions, setWorldConstructor } from '@cucumber/cucumber';
import { Browser, BrowserContext, Page } from '@playwright/test';
import type { EnvironmentConfig } from '../types/config';
import { loadEnvironmentConfig } from '../utils/envConfig';
import { Logger } from '../utils/logger';
import { testDataMapping } from './testData';
import { IPageObject } from '../types/pageObjects';

/**
 * CustomWorld extends Cucumber's World to provide test context
 *
 * Holds references to Playwright browser instances, test data, and configuration.
 * Provides helper methods for accessing page objects and resolving test data placeholders.
 */
export class CustomWorld extends World {
  public browser?: Browser;
  public context?: BrowserContext;
  public page?: Page;
  public config: EnvironmentConfig;
  public testData = testDataMapping;
  private pageObjects = new Map<string, IPageObject>();

  constructor(options: IWorldOptions) {
    super(options);

    // Load environment-specific configuration
    this.config = loadEnvironmentConfig();

    Logger.info('CustomWorld initialized', {
      environment: this.config.environment,
      baseUrl: this.config.baseUrl,
    });
  }

  /**
   * Get or create a Page Object instance
   *
   * Implements lazy instantiation - creates the page object only when first needed.
   * Subsequent calls return the same instance for efficiency.
   *
   * @param PageClass - Page Object class constructor
   * @returns Instance of the page object
   *
   * @example
   * ```typescript
   * const loginPage = this.getPageObject(LoginPage);
   * await loginPage.fillUsername('admin');
   * ```
   */
  getPageObject<T extends IPageObject>(PageClass: new (page: Page) => T): T {
    const className = PageClass.name;

    if (!this.page) {
      throw new Error('Page is not initialized. Ensure Before hook has run.');
    }

    if (!this.pageObjects.has(className)) {
      Logger.debug(`Creating new instance of ${className}`);
      const instance = new PageClass(this.page);
      this.pageObjects.set(className, instance);
    }

    return this.pageObjects.get(className) as T;
  }

  /**
   * Resolve a placeholder to its actual test data value
   *
   * Looks up placeholders like "valid_user" or "error_invalid_credentials"
   * in the centralized test data mappings.
   *
   * @param placeholder - The placeholder name (e.g., "valid_user")
   * @param category - The data category (e.g., "users", "pages", "elements", "messages")
   * @returns The resolved data value
   * @throws Error if category or placeholder not found
   *
   * @example
   * ```typescript
   * const userData = this.resolveData('valid_user', 'users');
   * console.log(userData.username); // "admin@example.com"
   *
   * const pageData = this.resolveData('login', 'pages');
   * console.log(pageData.path); // "/login"
   * ```
   */
  resolveData<T>(placeholder: string, category: keyof typeof testDataMapping): T {
    // Check if category exists
    if (!this.testData[category]) {
      const availableCategories = Object.keys(this.testData).join(', ');
      throw new Error(
        `Category "${category}" not found in test data mapping.\n` +
        `Available categories: ${availableCategories}`
      );
    }

    // Get the category data with proper typing
    const categoryData = this.testData[category] as Record<string, unknown>;

    // Check if placeholder exists in category
    if (!categoryData[placeholder]) {
      const availablePlaceholders = Object.keys(categoryData).join(', ');
      throw new Error(
        `Placeholder "${placeholder}" not found in category "${category}".\n` +
        `Available placeholders: ${availablePlaceholders}`
      );
    }

    return categoryData[placeholder] as T;
  }

  /**
   * Clear all cached page objects
   *
   * Called during cleanup to ensure fresh page objects for next scenario.
   */
  clearPageObjects(): void {
    Logger.debug('Clearing page object cache');
    this.pageObjects.clear();
  }
}

// Register CustomWorld as the Cucumber World constructor
setWorldConstructor(CustomWorld);
