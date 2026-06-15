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
  problem_user: {
    username: 'problem_user',
    password: 'secret_sauce',
  },
  performance_glitch_user: {
    username: 'performance_glitch_user',
    password: 'secret_sauce',
  },
  error_user: {
    username: 'error_user',
    password: 'secret_sauce',
  },
  visual_user: {
    username: 'visual_user',
    password: 'secret_sauce',
  },
};

/**
 * Product data mapping
 * Maps product names to complete product information
 * All 6 products from SauceDemo inventory
 */
export const productMappings = {
  'Sauce Labs Backpack': {
    id: 4,
    name: 'Sauce Labs Backpack',
    description: 'carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection.',
    price: 29.99,
    priceDisplay: '$29.99',
    image: '/static/media/sauce-backpack-1200x1500.0a4b9da3.jpg',
    selector: '[data-test="item-4-title-link"]',
    addToCartSelector: '[data-test="add-to-cart-sauce-labs-backpack"]',
    removeSelector: '[data-test="remove-sauce-labs-backpack"]',
  },
  'Sauce Labs Bike Light': {
    id: 0,
    name: 'Sauce Labs Bike Light',
    description: "A red light isn't the desired state in testing but it sure helps when riding your bike at night. Water-resistant with 3 lighting modes, 1 AAA battery included.",
    price: 9.99,
    priceDisplay: '$9.99',
    image: '/static/media/bike-light-1200x1500.37c843b0.jpg',
    selector: '[data-test="item-0-title-link"]',
    addToCartSelector: '[data-test="add-to-cart-sauce-labs-bike-light"]',
    removeSelector: '[data-test="remove-sauce-labs-bike-light"]',
  },
  'Sauce Labs Bolt T-Shirt': {
    id: 1,
    name: 'Sauce Labs Bolt T-Shirt',
    description: 'Get your testing superhero on with the Sauce Labs bolt T-shirt. From American Apparel, 100% ringspun combed cotton, heather gray with red bolt.',
    price: 15.99,
    priceDisplay: '$15.99',
    image: '/static/media/bolt-shirt-1200x1500.c2599ac5.jpg',
    selector: '[data-test="item-1-title-link"]',
    addToCartSelector: '[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]',
    removeSelector: '[data-test="remove-sauce-labs-bolt-t-shirt"]',
  },
  'Sauce Labs Fleece Jacket': {
    id: 5,
    name: 'Sauce Labs Fleece Jacket',
    description: "It's not every day that you come across a midweight quarter-zip fleece jacket capable of handling everything from a relaxing day outdoors to a busy day at the office.",
    price: 49.99,
    priceDisplay: '$49.99',
    image: '/static/media/sauce-pullover-1200x1500.51d7ffaf.jpg',
    selector: '[data-test="item-5-title-link"]',
    addToCartSelector: '[data-test="add-to-cart-sauce-labs-fleece-jacket"]',
    removeSelector: '[data-test="remove-sauce-labs-fleece-jacket"]',
  },
  'Sauce Labs Onesie': {
    id: 2,
    name: 'Sauce Labs Onesie',
    description: "Rib snap infant onesie for the junior automation engineer in development. Reinforced 3-snap bottom closure, two-needle hemmed sleeved and bottom won't unravel.",
    price: 7.99,
    priceDisplay: '$7.99',
    image: '/static/media/red-onesie-1200x1500.2ec615b2.jpg',
    selector: '[data-test="item-2-title-link"]',
    addToCartSelector: '[data-test="add-to-cart-sauce-labs-onesie"]',
    removeSelector: '[data-test="remove-sauce-labs-onesie"]',
  },
  'Test.allTheThings() T-Shirt (Red)': {
    id: 3,
    name: 'Test.allTheThings() T-Shirt (Red)',
    description: 'This classic Sauce Labs t-shirt is perfect to wear when cozying up to your keyboard to automate a few tests. Super-soft and comfy ringspun combed cotton.',
    price: 15.99,
    priceDisplay: '$15.99',
    image: '/static/media/red-tatt-1200x1500.30dadef4.jpg',
    selector: '[data-test="item-3-title-link"]',
    addToCartSelector: '[data-test="add-to-cart-test.allthethings()-t-shirt-(red)"]',
    removeSelector: '[data-test="remove-test.allthethings()-t-shirt-(red)"]',
  },
};

/**
 * Sort options mapping
 * Maps sort option names to their values and selectors
 */
export const sortMappings = {
  'Name (A to Z)': {
    value: 'az',
    label: 'Name (A to Z)',
    selector: 'option[value="az"]',
  },
  'Name (Z to A)': {
    value: 'za',
    label: 'Name (Z to A)',
    selector: 'option[value="za"]',
  },
  'Price (low to high)': {
    value: 'lohi',
    label: 'Price (low to high)',
    selector: 'option[value="lohi"]',
  },
  'Price (high to low)': {
    value: 'hilo',
    label: 'Price (high to low)',
    selector: 'option[value="hilo"]',
  },
};

/**
 * Menu items mapping
 * Maps navigation menu item names to their selectors and URLs
 */
export const menuMappings = {
  'All Items': {
    selector: '[data-test="inventory-sidebar-link"]',
    url: '/inventory.html',
    description: 'Navigate back to inventory page',
  },
  'About': {
    selector: '[data-test="about-sidebar-link"]',
    url: 'https://saucelabs.com/',
    description: 'Navigate to Sauce Labs website',
  },
  'Logout': {
    selector: '[data-test="logout-sidebar-link"]',
    url: '/',
    description: 'Logout and return to login page',
  },
  'Reset App State': {
    selector: '[data-test="reset-sidebar-link"]',
    description: 'Reset application state (clear cart, etc.)',
  },
};

/**
 * Checkout form field mappings
 * Maps checkout field names to their selectors and validation rules
 */
export const checkoutFieldMappings = {
  'First Name': {
    selector: '[data-test="firstName"]',
    type: 'text',
    required: true,
    errorMessage: 'Error: First Name is required',
  },
  'Last Name': {
    selector: '[data-test="lastName"]',
    type: 'text',
    required: true,
    errorMessage: 'Error: Last Name is required',
  },
  'Zip/Postal Code': {
    selector: '[data-test="postalCode"]',
    type: 'text',
    required: true,
    errorMessage: 'Error: Postal Code is required',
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
  products: {
    path: '/inventory.html',
    title: 'Swag Labs',
    loadIndicator: '[data-test="inventory-container"]',
  },
  inventory: {
    path: '/inventory.html',
    title: 'Swag Labs',
    loadIndicator: '[data-test="inventory-container"]',
  },
  cart: {
    path: '/cart.html',
    title: 'Swag Labs',
    loadIndicator: '[data-test="cart-list"]',
  },
  'checkout-step-one': {
    path: '/checkout-step-one.html',
    title: 'Swag Labs',
    loadIndicator: '[data-test="firstName"]',
  },
  'checkout-step-two': {
    path: '/checkout-step-two.html',
    title: 'Swag Labs',
    loadIndicator: '[data-test="payment-info-label"]',
  },
  'checkout-complete': {
    path: '/checkout-complete.html',
    title: 'Swag Labs',
    loadIndicator: '[data-test="complete-header"]',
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
  username: {
    selector: '[data-test="username"]',
    description: 'Username Input Field',
  },
  password: {
    selector: '[data-test="password"]',
    description: 'Password Input Field',
  },
  login: {
    selector: '[data-test="login-button"]',
    description: 'Login Button',
  },
  error_dismiss: {
    selector: '[data-test="error-button"]',
    description: 'Error Dismiss Button',
  },
  'Back to products': {
    selector: '[data-test="back-to-products"]',
    description: 'Back to Products Button',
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
    selector: '[data-test="error"]',
  },
  error_username_required: {
    text: 'Epic sadface: Username is required',
    type: 'error',
    selector: '[data-test="error"]',
  },
  error_password_required: {
    text: 'Epic sadface: Password is required',
    type: 'error',
    selector: '[data-test="error"]',
  },
  error_credentials_mismatch: {
    text: 'Epic sadface: Username and password do not match any user in this service',
    type: 'error',
    selector: '[data-test="error"]',
  },
  error_firstname_required: {
    text: 'Error: First Name is required',
    type: 'error',
    selector: '[data-test="error"]',
  },
  error_lastname_required: {
    text: 'Error: Last Name is required',
    type: 'error',
    selector: '[data-test="error"]',
  },
  error_postalcode_required: {
    text: 'Error: Postal Code is required',
    type: 'error',
    selector: '[data-test="error"]',
  },
  success_order_complete: {
    text: 'Thank you for your order!',
    type: 'success',
    selector: '[data-test="complete-header"]',
  },
  success_order_dispatched: {
    text: 'Your order has been dispatched, and will arrive just as fast as the pony can get there!',
    type: 'success',
    selector: '[data-test="complete-text"]',
  },
};

/**
 * Centralized test data mapping
 * Combines all data categories for easy access
 */
export const testDataMapping = {
  users: userMappings,
  products: productMappings,
  sorts: sortMappings,
  menu: menuMappings,
  checkoutFields: checkoutFieldMappings,
  pages: pageMappings,
  elements: elementMappings,
  messages: messageMappings,
};
