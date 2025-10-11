import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../fixtures/world';
import { Logger } from '../utils/logger';
import { waitForVisible } from '../utils/waitHelpers';

/**
 * Common reusable step definitions with placeholder support
 * These steps can be used across all feature files
 */

/**
 * Navigate to a page using page mapping
 * Example: Given I am on the "login" page
 */
Given('I am on the {string} page', async function (this: CustomWorld, pageName: string) {
  const pageData = this.resolveData<{ path: string; title: string }>(pageName, 'pages');
  const url = `${this.config.baseUrl}${pageData.path}`;

  Logger.info(`Navigating to ${pageName} page`, { url });
  await this.page?.goto(url);
  await this.page?.waitForLoadState('networkidle');
});

/**
 * Navigate to a page using direct page mapping
 * Example: Given I navigate to "dashboard"
 */
Given('I navigate to {string}', async function (this: CustomWorld, pageName: string) {
  const pageData = this.resolveData<{ path: string }>(pageName, 'pages');
  const url = `${this.config.baseUrl}${pageData.path}`;

  Logger.info(`Navigating to ${pageName}`, { url });
  await this.page?.goto(url);
  await this.page?.waitForLoadState('networkidle');
});

/**
 * Click a button using element mapping
 * Example: When I click the "submit" button
 */
When('I click the {string} button', async function (this: CustomWorld, elementName: string) {
  // Try to resolve from element mapping first
  try {
    const elementData = this.resolveData<{ selector: string }>(elementName, 'elements');
    Logger.info(`Clicking ${elementName} button`, { selector: elementData.selector });
    await this.page?.click(elementData.selector);
  } catch {
    // Fallback to common selector patterns if not in element mapping
    const selector = `[data-test="${elementName}-button"], [data-test="${elementName}"], [data-testid="${elementName}-button"], button:has-text("${elementName}")`;
    Logger.info(`Clicking ${elementName} button`, { selector });
    await this.page?.click(selector);
  }
});

/**
 * Enter text into a form field
 * Example: When I enter "valid_user" in the "username" field
 */
When('I enter {string} in the {string} field', async function (this: CustomWorld, value: string, fieldName: string) {
  // Try to resolve as user data placeholder first, otherwise use literal value
  let actualValue: string;
  try {
    const userData = this.resolveData<{ username?: string; password?: string }>(value, 'users');
    actualValue = userData.username || userData.password || value;
  } catch {
    // Use literal value if not a placeholder
    actualValue = value;
  }

  // Try multiple selector patterns to support different frameworks
  const selector = `[data-test="${fieldName}"], [data-testid="${fieldName}-input"], [name="${fieldName}"], #${fieldName}`;

  Logger.info(`Entering value in ${fieldName} field`);
  await this.page?.fill(selector, actualValue);
});

/**
 * Select option from dropdown
 * Example: When I select "option1" from "country" dropdown
 */
When('I select {string} from {string} dropdown', async function (this: CustomWorld, option: string, dropdownName: string) {
  const selector = `[data-testid="${dropdownName}-dropdown"], select[name="${dropdownName}"]`;

  Logger.info(`Selecting ${option} from ${dropdownName} dropdown`);
  await this.page?.selectOption(selector, option);
});

/**
 * Assert page title
 * Example: Then I should see the page title "Dashboard"
 */
Then('I should see the page title {string}', async function (this: CustomWorld, expectedTitle: string) {
  const actualTitle = await this.page?.title();

  Logger.info('Verifying page title', { expected: expectedTitle, actual: actualTitle });
  expect(actualTitle).toContain(expectedTitle);
});

/**
 * Assert text is visible on page (simple version)
 * Example: Then I should see "Welcome back"
 */
Then('I should see {string}', async function (this: CustomWorld, text: string) {
  Logger.info(`Verifying text is visible: ${text}`);
  const element = this.page?.locator(`text=${text}`);
  await expect(element!).toBeVisible();
});

/**
 * Assert text is visible on page
 * Example: Then I should see "Welcome back" on the page
 */
Then('I should see {string} on the page', async function (this: CustomWorld, text: string) {
  Logger.info(`Verifying text is visible: ${text}`);
  const element = this.page?.locator(`text=${text}`);
  await expect(element!).toBeVisible();
});

/**
 * Assert message using message mapping
 * Example: Then I should see the "success_login" message
 */
Then('I should see the {string} message', async function (this: CustomWorld, messageName: string) {
  const messageData = this.resolveData<{ text: string }>(messageName, 'messages');

  Logger.info(`Verifying message: ${messageName}`, { text: messageData.text });
  const element = this.page?.locator(`text=${messageData.text}`);
  await expect(element!).toBeVisible();
});

/**
 * Assert URL contains text
 * Example: Then the current URL should contain "/dashboard"
 */
Then('the current URL should contain {string}', async function (this: CustomWorld, urlPart: string) {
  const currentUrl = this.page?.url() || '';

  Logger.info('Verifying URL', { expected: urlPart, actual: currentUrl });
  expect(currentUrl).toContain(urlPart);
});

/**
 * Assert element visibility using element mapping
 * Example: Then the "submit" element should be visible
 */
Then('the {string} element should be visible', async function (this: CustomWorld, elementName: string) {
  const elementData = this.resolveData<{ selector: string }>(elementName, 'elements');

  Logger.info(`Verifying ${elementName} element is visible`);
  await waitForVisible(this.page!, elementData.selector);
  const element = this.page?.locator(elementData.selector);
  await expect(element!).toBeVisible();
});

/**
 * Wait for specified seconds
 * Example: When I wait for 2 seconds
 */
When('I wait for {int} seconds', async function (this: CustomWorld, seconds: number) {
  Logger.info(`Waiting for ${seconds} seconds`);
  await this.page?.waitForTimeout(seconds * 1000);
});

/**
 * Wait for element to be visible
 * Example: When I wait for "submit" to be visible
 */
When('I wait for {string} to be visible', async function (this: CustomWorld, elementName: string) {
  const elementData = this.resolveData<{ selector: string }>(elementName, 'elements');

  Logger.info(`Waiting for ${elementName} to be visible`);
  await waitForVisible(this.page!, elementData.selector);
});
