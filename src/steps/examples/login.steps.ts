import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../../fixtures/world';
import { LoginPage } from '../../pages/examples/LoginPage';
import { UserData, MessageData } from '../../types/testData';

/**
 * Login Step Definitions
 *
 * This file demonstrates how to create reusable Cucumber step definitions
 * using parameterized placeholders for maximum code reuse.
 *
 * **Step Definition Patterns:**
 * - Use Cucumber expressions with {string}, {int}, etc. for parameters
 * - Keep steps under 15 lines (delegate complex logic to Page Objects)
 * - Make steps reusable across multiple scenarios
 * - Use placeholder names that map to test data (e.g., "valid_user")
 *
 * **Reusability Example:**
 * The step "When I login as {string}" can be used with ANY user type:
 * - When I login as "valid_user"
 * - When I login as "admin_user"
 * - When I login as "locked_user"
 *
 * The step definition stays the same, only the data changes!
 *
 * @see src/fixtures/testData.ts for user mappings
 * @see src/pages/examples/LoginPage.ts for page object implementation
 */

/**
 * Step: Login with a specific user type using placeholder
 *
 * @param userType - Placeholder name that maps to real user data (e.g., "valid_user")
 *
 * @example
 * When I login as "valid_user"
 * When I login as "admin_user"
 */
When('I login as {string}', async function (this: CustomWorld, userType: string) {
  const userData = this.resolveData<UserData>(userType, 'users');
  const loginPage = this.getPageObject(LoginPage);

  await loginPage.login(userData.username, userData.password);
});

/**
 * Step: Enter credentials without submitting
 *
 * @param userType - Placeholder name for user data
 *
 * @example
 * When I enter credentials for "valid_user"
 */
When('I enter credentials for {string}', async function (this: CustomWorld, userType: string) {
  const userData = this.resolveData<UserData>(userType, 'users');
  const loginPage = this.getPageObject(LoginPage);

  await loginPage.fillUsername(userData.username);
  await loginPage.fillPassword(userData.password);
});

/**
 * Step: Click the login button
 *
 * @example
 * When I click the login button
 */
When('I click the login button', async function (this: CustomWorld) {
  const loginPage = this.getPageObject(LoginPage);
  await loginPage.clickLoginButton();
});

/**
 * Step: Assert that login was successful
 *
 * @example
 * Then I should be logged in
 */
Then('I should be logged in', async function (this: CustomWorld) {
  const loginPage = this.getPageObject(LoginPage);
  const isSuccessful = await loginPage.isLoginSuccessful();
  expect(isSuccessful, 'Login should be successful').toBe(true);
});

/**
 * Step: Assert that a specific login error is displayed
 *
 * @param errorType - Placeholder name for error message (e.g., "error_invalid_credentials")
 *
 * @example
 * Then I should see login error "error_invalid_credentials"
 * Then I should see login error "error_account_locked"
 */
Then('I should see login error {string}', async function (this: CustomWorld, errorType: string) {
  const loginPage = this.getPageObject(LoginPage);
  const errorMessage = this.resolveData<MessageData>(errorType, 'messages');

  const isErrorDisplayed = await loginPage.isErrorDisplayed();
  expect(isErrorDisplayed, 'Error message should be displayed').toBe(true);

  const actualError = await loginPage.getErrorMessage();
  expect(actualError).toContain(errorMessage.text);
});

/**
 * Step: Assert that login failed (generic error check)
 *
 * @example
 * Then the login should fail
 */
Then('the login should fail', async function (this: CustomWorld) {
  const loginPage = this.getPageObject(LoginPage);
  const isErrorDisplayed = await loginPage.isErrorDisplayed();
  expect(isErrorDisplayed, 'Login error should be displayed').toBe(true);
});


/**
 * Step: Assert error message with specific text
 *
 * @param errorText - Expected error message text
 *
 * @example
 * Then I should see an error message "Username is required"
 */
Then('I should see an error message {string}', async function (this: CustomWorld, errorText: string) {
  const loginPage = this.getPageObject(LoginPage);
  const actualError = await loginPage.getErrorMessage();
  expect(actualError).toContain(errorText);
});

/**
 * Step: Assert error message is visible (generic)
 *
 * @example
 * Then I should see an error message
 */
Then('I should see an error message', async function (this: CustomWorld) {
  const loginPage = this.getPageObject(LoginPage);
  const isErrorDisplayed = await loginPage.isErrorDisplayed();
  expect(isErrorDisplayed, 'Error message should be displayed').toBe(true);
});

/**
 * Step: Assert password field is masked
 *
 * @param fieldName - Field name (should be "password")
 *
 * @example
 * Then the "password" field should be masked
 */
Then('the {string} field should be masked', async function (this: CustomWorld, fieldName: string) {
  const loginPage = this.getPageObject(LoginPage);
  const isMasked = await loginPage.isFieldMasked(fieldName);
  expect(isMasked, `${fieldName} field should be masked`).toBe(true);
});

/**
 * Step: Assert password is not visible in page source
 *
 * @example
 * Then the password should not be visible in the page source
 */
Then('the password should not be visible in the page source', async function (this: CustomWorld) {
  const pageContent = await this.page?.content() || '';
  expect(pageContent).not.toContain('secret_sauce');
});

/**
 * Step: Click error dismiss button
 *
 * @example
 * When I click the error dismiss button
 */
When('I click the error dismiss button', async function (this: CustomWorld) {
  const loginPage = this.getPageObject(LoginPage);
  await loginPage.clickErrorDismissButton();
});

/**
 * Step: Assert error message is not visible
 *
 * @example
 * Then the error message should not be visible
 */
Then('the error message should not be visible', async function (this: CustomWorld) {
  const loginPage = this.getPageObject(LoginPage);
  const isErrorDisplayed = await loginPage.isErrorDisplayed();
  expect(isErrorDisplayed, 'Error message should not be visible').toBe(false);
});

/**
 * Step: Tab to a specific field
 *
 * @param fieldName - Field name to tab to
 *
 * @example
 * When I tab to the "username" field
 */
When('I tab to the {string} field', async function (this: CustomWorld, _fieldName: string) {
  await this.page?.keyboard.press('Tab');
});

/**
 * Step: Enter text in focused field
 *
 * @param value - Text to enter
 *
 * @example
 * When I enter "standard_user" in the focused field
 */
When('I enter {string} in the focused field', async function (this: CustomWorld, value: string) {
  await this.page?.keyboard.type(value);
});

/**
 * Step: Press a key
 *
 * @param key - Key to press (e.g., "Enter", "Tab")
 *
 * @example
 * When I press "Enter"
 */
When('I press {string}', async function (this: CustomWorld, key: string) {
  await this.page?.keyboard.press(key);
});

/**
 * Step: Assert button is enabled
 *
 * @param buttonName - Button name
 *
 * @example
 * Then the "login" button should be enabled
 */
Then('the {string} button should be enabled', async function (this: CustomWorld, buttonName: string) {
  const loginPage = this.getPageObject(LoginPage);
  const isEnabled = await loginPage.isLoginButtonEnabled();
  expect(isEnabled, `${buttonName} button should be enabled`).toBe(true);
});

/**
 * Step: Assert button is visible
 *
 * @param buttonName - Button name
 *
 * @example
 * Then the "login" button should be visible
 */
Then('the {string} button should be visible', async function (this: CustomWorld, buttonName: string) {
  const loginPage = this.getPageObject(LoginPage);
  const isVisible = await loginPage.isLoginButtonVisible();
  expect(isVisible, `${buttonName} button should be visible`).toBe(true);
});

/**
 * Step: Logout from the application
 *
 * @example
 * When I logout
 */
When('I logout', async function (this: CustomWorld) {
  // Click the hamburger menu to open the sidebar
  await this.page?.click('[id="react-burger-menu-btn"]');

  // Wait for the menu to appear
  await this.page?.waitForSelector('[id="logout_sidebar_link"]', { state: 'visible' });

  // Click the logout link
  await this.page?.click('[id="logout_sidebar_link"]');

  // Wait for navigation back to login page
  await this.page?.waitForLoadState('networkidle');
});
