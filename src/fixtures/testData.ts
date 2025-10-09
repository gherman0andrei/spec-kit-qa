import * as dotenv from 'dotenv';

dotenv.config();

/**
 * User test data mapping
 * Maps placeholder names to user credentials
 */
export const userMappings = {
  valid_user: {
    username: process.env.VALID_USER_USERNAME || 'testuser@example.com',
    password: process.env.VALID_USER_PASSWORD || 'TestPass123!',
  },
  admin_user: {
    username: process.env.ADMIN_USER_USERNAME || 'admin@example.com',
    password: process.env.ADMIN_USER_PASSWORD || 'AdminPass123!',
  },
  locked_user: {
    username: process.env.LOCKED_USER_USERNAME || 'locked@example.com',
    password: process.env.LOCKED_USER_PASSWORD || 'LockedPass123!',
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
    path: '/login',
    title: 'Login',
    loadIndicator: '[data-testid="username-input"]',
  },
  dashboard: {
    path: '/dashboard',
    title: 'Dashboard',
    loadIndicator: '[data-testid="dashboard-content"]',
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
    text: 'Your account has been locked',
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

