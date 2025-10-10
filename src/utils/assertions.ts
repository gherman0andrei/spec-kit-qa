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

