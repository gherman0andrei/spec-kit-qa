/**
 * Page Object Interface
 *
 * All Page Objects must implement this interface to ensure consistent
 * navigation and page load handling across the framework.
 */
export interface IPageObject {
  /**
   * Navigate to the page
   */
  navigate(): Promise<void>;

  /**
   * Check if page is currently loaded
   */
  isLoaded(): Promise<boolean>;

  /**
   * Wait for page to fully load
   */
  waitForPageLoad(): Promise<void>;
}
