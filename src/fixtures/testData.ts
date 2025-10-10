import * as dotenv from 'dotenv';

dotenv.config();

/**
 * User test data mapping
 * Maps placeholder names to user credentials
 */
export const userMappings = {
  valid_user: {
    username: process.env.VALID_USER_USERNAME || 'standard_user',
    password: process.env.VALID_USER_PASSWORD || 'secret_sauce',
  },
  admin_user: {
    username: process.env.ADMIN_USER_USERNAME || 'standard_user',
    password: process.env.ADMIN_USER_PASSWORD || 'secret_sauce',
  },
  locked_user: {
    username: process.env.LOCKED_USER_USERNAME || 'locked_out_user',
    password: process.env.LOCKED_USER_PASSWORD || 'secret_sauce',
  },
};

/**
 * Page data mapping
 * Maps placeholder names to page paths and metadata
 */
export const pageMappings = {
  home: {
    path: '/',
    title: 'Home Page',
    loadIndicator: '[data-testid="home-page"]',
  },
  login: {
    path: '/',
    title: 'Swag Labs',
    loadIndicator: '[data-test="username"]',
  },
  dashboard: {
    path: '/inventory.html',
    title: 'Swag Labs',
    loadIndicator: '[data-test="inventory-container"]',
  },
};

/**
 * Element data mapping
 * Maps placeholder names to element selectors
 */
export const elementMappings = {
  submit: {
    selector: '[data-testid="submit-button"]',
    description: 'Submit Button',
  },
  cancel: {
    selector: '[data-testid="cancel-button"]',
    description: 'Cancel Button',
  },
};

/**
 * Message data mapping
 * Maps placeholder names to expected messages
 */
export const messageMappings = {
  success_login: {
    text: 'Login successful',
    type: 'success',
  },
  error_invalid_credentials: {
    text: 'Invalid username or password',
    type: 'error',
  },
  error_account_locked: {
    text: 'Epic sadface: Sorry, this user has been locked out',
    type: 'error',
  },
};

/**
 * Centralized test data mapping
 * Combines all data categories for easy access
 */
export const testDataMapping = {
  users: userMappings,
  pages: pageMappings,
  elements: elementMappings,
  messages: messageMappings,
};

