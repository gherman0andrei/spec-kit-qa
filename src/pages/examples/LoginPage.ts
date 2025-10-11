import { Page } from '@playwright/test';
import { BasePage } from '../BasePage';

/**
 * Login Page Object
 *
 * This class demonstrates the Page Object Model (POM) pattern for test automation.
 *
 * **Key POM Principles:**
 * - Encapsulates all UI element locators in one place
 * - Exposes high-level methods representing user actions
 * - When UI changes, only this file needs updating (not all tests)
 * - Uses typed methods for better IDE support and compile-time safety
 *
 * **Locator Strategy:**
 * - Prefer data-testid attributes: `[data-testid="element-id"]`
 * - Fallback to stable CSS selectors or IDs
 * - Avoid fragile XPath or complex CSS selectors
 *
 * @example
 * ```typescript
 * const loginPage = new LoginPage(page);
 * await loginPage.navigate();
 * await loginPage.login('user@example.com', 'password123');
 * const isSuccess = await loginPage.isLoginSuccessful();
 * ```
 */
export class LoginPage extends BasePage {
  /**
   * UI element locators using data-testid attributes
   * - Marked as private readonly to prevent external access
   * - Centralized here so changes are easy to maintain
   */
  private readonly locators = {
    usernameInput: '[data-test="username"]',
    passwordInput: '[data-test="password"]',
    submitButton: '[data-test="login-button"]',
    errorMessage: '[data-test="error"]',
    successMessage: '[data-test="inventory-container"]',
    errorDismissButton: '[data-test="error-button"]',
  } as const;

  /**
   * Creates a new LoginPage instance
   * @param page - Playwright Page instance for browser interactions
   */
  constructor(page: Page) {
    super(page, '/');
  }

  /**
   * Wait for login page to be fully loaded
   * Overrides the base implementation to wait for page-specific elements
   */
  async waitForPageLoad(): Promise<void> {
    await super.waitForPageLoad();
    await this.waitForElement(this.locators.usernameInput);
  }

  /**
   * Fill the username input field
   * @param username - The username or email to enter
   */
  async fillUsername(username: string): Promise<void> {
    await this.fillField(this.locators.usernameInput, username, 'username field');
  }

  /**
   * Fill the password input field
   * @param password - The password to enter
   */
  async fillPassword(password: string): Promise<void> {
    await this.fillField(this.locators.passwordInput, password, 'password field');
  }

  /**
   * Click the login submit button
   */
  async clickLoginButton(): Promise<void> {
    await this.clickElement(this.locators.submitButton, 'login button');
  }

  /**
   * Complete the login flow with credentials
   * This is a high-level method combining multiple actions
   *
   * @param username - The username or email
   * @param password - The password
   *
   * @example
   * ```typescript
   * await loginPage.login('testuser@example.com', 'SecurePass123!');
   * ```
   */
  async login(username: string, password: string): Promise<void> {
    await this.fillUsername(username);
    await this.fillPassword(password);
    await this.clickLoginButton();
  }

  /**
   * Get the error message text displayed on the page
   * @returns The error message text, or empty string if not found
   */
  async getErrorMessage(): Promise<string> {
    await this.waitForElement(this.locators.errorMessage, 5000);
    return await this.getElementText(this.locators.errorMessage);
  }

  /**
   * Check if an error message is currently displayed
   * @returns true if error message is visible, false otherwise
   */
  async isErrorDisplayed(): Promise<boolean> {
    return await this.isElementVisible(this.locators.errorMessage);
  }

  /**
   * Check if login was successful by looking for success indicator
   * @returns true if success message is visible, false otherwise
   */
  async isLoginSuccessful(): Promise<boolean> {
    try {
      await this.waitForElement(this.locators.successMessage, 5000);
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Check if a specific field is masked (type="password")
   * @param fieldName - The name of the field to check (e.g., "password", "username")
   * @returns true if field has type="password", false otherwise
   */
  async isFieldMasked(fieldName: string): Promise<boolean> {
    let selector: string;

    if (fieldName.toLowerCase() === 'password') {
      selector = this.locators.passwordInput;
    } else if (fieldName.toLowerCase() === 'username') {
      selector = this.locators.usernameInput;
    } else {
      throw new Error(`Unknown field: ${fieldName}`);
    }

    const field = this.page.locator(selector);
    const inputType = await field.getAttribute('type');
    return inputType === 'password';
  }

  /**
   * Click the error dismiss button (X button on error message)
   */
  async clickErrorDismissButton(): Promise<void> {
    await this.clickElement(this.locators.errorDismissButton, 'error dismiss button');
  }

  /**
   * Check if login button is enabled
   * @returns true if login button is enabled, false otherwise
   */
  async isLoginButtonEnabled(): Promise<boolean> {
    const button = this.page.locator(this.locators.submitButton);
    return await button.isEnabled();
  }

  /**
   * Check if login button is visible
   * @returns true if login button is visible, false otherwise
   */
  async isLoginButtonVisible(): Promise<boolean> {
    return await this.isElementVisible(this.locators.submitButton);
  }
}
