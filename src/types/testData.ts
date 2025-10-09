/**
 * Test Data Type Definitions
 *
 * This file defines the structure for centralized test data management.
 * All test data placeholders follow snake_case naming convention.
 *
 * PLACEHOLDER NAMING CONVENTION:
 * - Use snake_case (e.g., valid_user, error_message, submit_button)
 * - Be descriptive and specific (e.g., admin_user not just admin)
 * - Use category prefixes for clarity when needed (e.g., error_invalid_credentials)
 *
 * HOW TO ADD NEW DATA CATEGORIES:
 *
 * 1. Define the interface for your data type:
 *    ```typescript
 *    export interface ApiData {
 *      endpoint: string;
 *      method: string;
 *      expectedStatus: number;
 *    }
 *    ```
 *
 * 2. Add to TestDataMapping interface:
 *    ```typescript
 *    export interface TestDataMapping {
 *      // ...existing categories...
 *      apis: Record<string, ApiData>;  // Add new category
 *    }
 *    ```
 *
 * 3. Add mappings in src/fixtures/testData.ts:
 *    ```typescript
 *    export const apiMappings = {
 *      get_users: { endpoint: '/api/users', method: 'GET', expectedStatus: 200 }
 *    };
 *
 *    export const testDataMapping = {
 *      // ...existing mappings...
 *      apis: apiMappings
 *    };
 *    ```
 *
 * 4. Use in tests via CustomWorld.resolveData():
 *    ```typescript
 *    const apiData = this.resolveData<ApiData>('get_users', 'apis');
 *    ```
 */

/**
 * User data structure for test mappings
 */
export interface UserData {
  username: string;
  password: string;
  role?: string;
  displayName?: string;
  email?: string;
}

/**
 * Page data structure for navigation mappings
 */
export interface PageData {
  path: string;
  title: string;
  loadIndicator?: string;
}

/**
 * Element data structure for UI element mappings
 */
export interface ElementData {
  selector: string;
  type: 'button' | 'input' | 'link' | 'text' | 'checkbox' | 'dropdown';
  label?: string;
}

/**
 * Message data for assertion mappings
 */
export interface MessageData {
  text: string;
  type: 'success' | 'error' | 'warning' | 'info';
}

/**
 * Complete test data mapping structure
 */
export interface TestDataMapping {
  users: Record<string, UserData>;
  pages: Record<string, PageData>;
  elements: Record<string, ElementData>;
  messages: Record<string, MessageData>;
  [key: string]: Record<string, any>;
}

/**
 * Type guard to validate UserData structure
 *
 * @param data - Object to validate
 * @returns True if data matches UserData interface
 *
 * @example
 * ```typescript
 * const user = { username: 'test@example.com', password: 'pass123' };
 * if (isUserData(user)) {
 *   console.log(user.username); // Type-safe access
 * }
 * ```
 */
export function isUserData(data: any): data is UserData {
  return (
    typeof data === 'object' &&
    data !== null &&
    typeof data.username === 'string' &&
    typeof data.password === 'string'
  );
}

/**
 * Type guard to validate PageData structure
 *
 * @param data - Object to validate
 * @returns True if data matches PageData interface
 */
export function isPageData(data: any): data is PageData {
  return (
    typeof data === 'object' &&
    data !== null &&
    typeof data.path === 'string' &&
    typeof data.title === 'string'
  );
}

/**
 * Type guard to validate ElementData structure
 *
 * @param data - Object to validate
 * @returns True if data matches ElementData interface
 */
export function isElementData(data: any): data is ElementData {
  const validTypes = ['button', 'input', 'link', 'text', 'checkbox', 'dropdown'];
  return (
    typeof data === 'object' &&
    data !== null &&
    typeof data.selector === 'string' &&
    validTypes.includes(data.type)
  );
}

/**
 * Type guard to validate MessageData structure
 *
 * @param data - Object to validate
 * @returns True if data matches MessageData interface
 */
export function isMessageData(data: any): data is MessageData {
  const validTypes = ['success', 'error', 'warning', 'info'];
  return (
    typeof data === 'object' &&
    data !== null &&
    typeof data.text === 'string' &&
    validTypes.includes(data.type)
  );
}
