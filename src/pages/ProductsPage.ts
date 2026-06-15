import { Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { Logger } from '../utils/logger';

/**
 * Products Page Object
 *
 * Represents the SauceDemo inventory/products page where users can browse and add items to cart.
 * This page displays all available products with sorting and filtering capabilities.
 *
 * **URL**: /inventory.html
 *
 * **Key Features**:
 * - View all products with name, description, price, and image
 * - Add/remove products to/from cart
 * - Sort products by name or price
 * - View cart badge count
 * - Navigate to product details
 *
 * @extends BasePage
 */
export class ProductsPage extends BasePage {
  /**
   * Page element locators
   * All selectors use data-test attributes for reliability
   */
  private readonly locators = {
    // Container elements
    inventoryContainer: '[data-test="inventory-container"]',
    inventoryList: '[data-test="inventory-list"]',
    inventoryItem: '.inventory_item',

    // Product information
    productName: '.inventory_item_name',
    productDescription: '.inventory_item_desc',
    productPrice: '.inventory_item_price',
    productImage: '.inventory_item_img',

    // Dynamic selectors for specific products
    productLink: (productName: string) => `[data-test="item-${this.getProductId(productName)}-title-link"]`,
    addToCartButton: (productName: string) => `[data-test="add-to-cart-${this.slugify(productName)}"]`,
    removeButton: (productName: string) => `[data-test="remove-${this.slugify(productName)}"]`,

    // Cart and navigation
    cartBadge: '[data-test="shopping-cart-badge"]',
    cartLink: '[data-test="shopping-cart-link"]',

    // Sorting
    sortDropdown: '[data-test="product-sort-container"]',

    // Header elements
    menuButton: '#react-burger-menu-btn',
    productsHeader: '[data-test="title"]',
    appLogo: '.app_logo',
  } as const;

  /**
   * Product ID mapping for selector construction
   * Maps product names to their IDs in the SauceDemo system
   */
  private readonly productIds: Record<string, number> = {
    'Sauce Labs Backpack': 4,
    'Sauce Labs Bike Light': 0,
    'Sauce Labs Bolt T-Shirt': 1,
    'Sauce Labs Fleece Jacket': 5,
    'Sauce Labs Onesie': 2,
    'Test.allTheThings() T-Shirt (Red)': 3,
  };

  /**
   * Creates a new ProductsPage instance
   *
   * @param page - Playwright Page instance
   */
  constructor(page: Page) {
    super(page, '/inventory.html');
  }

  /**
   * Wait for products page to fully load
   * Waits for inventory container to be visible
   */
  async waitForPageLoad(): Promise<void> {
    await super.waitForPageLoad();
    await this.waitForElement(this.locators.inventoryContainer);
    Logger.debug('Products page loaded');
  }

  /**
   * Add a product to the shopping cart
   *
   * @param productName - Name of the product to add
   * @throws Error if product not found or button not clickable
   *
   * @example
   * await productsPage.addProductToCart('Sauce Labs Backpack');
   */
  async addProductToCart(productName: string): Promise<void> {
    const selector = this.locators.addToCartButton(productName);
    Logger.info(`Adding product to cart: ${productName}`);
    await this.clickElement(selector, `Add to cart: ${productName}`);
  }

  /**
   * Remove a product from the shopping cart
   *
   * @param productName - Name of the product to remove
   * @throws Error if product not in cart or button not clickable
   *
   * @example
   * await productsPage.removeProductFromCart('Sauce Labs Backpack');
   */
  async removeProductFromCart(productName: string): Promise<void> {
    const selector = this.locators.removeButton(productName);
    Logger.info(`Removing product from cart: ${productName}`);
    await this.clickElement(selector, `Remove from cart: ${productName}`);
  }

  /**
   * Get the current cart badge count
   *
   * @returns Number of items in cart, or 0 if badge not visible
   *
   * @example
   * const count = await productsPage.getCartBadgeCount(); // Returns 3
   */
  async getCartBadgeCount(): Promise<number> {
    const isVisible = await this.isElementVisible(this.locators.cartBadge);
    if (!isVisible) {
      Logger.debug('Cart badge not visible, returning 0');
      return 0;
    }

    const text = await this.getElementText(this.locators.cartBadge);
    const count = parseInt(text, 10);
    Logger.debug(`Cart badge count: ${count}`);
    return isNaN(count) ? 0 : count;
  }

  /**
   * Select a sort option from the dropdown
   *
   * @param sortOption - The visible label of the sort option (e.g., "Name (A to Z)")
   *
   * @example
   * await productsPage.selectSortOption('Price (low to high)');
   */
  async selectSortOption(sortOption: string): Promise<void> {
    Logger.info(`Selecting sort option: ${sortOption}`);
    await this.page.selectOption(this.locators.sortDropdown, { label: sortOption });
  }

  /**
   * Get all product names currently displayed
   *
   * @returns Array of product names in display order
   *
   * @example
   * const names = await productsPage.getProductNames();
   * // Returns: ['Sauce Labs Backpack', 'Sauce Labs Bike Light', ...]
   */
  async getProductNames(): Promise<string[]> {
    const names = await this.page.locator(this.locators.productName).allTextContents();
    Logger.debug(`Found ${names.length} products`);
    return names;
  }

  /**
   * Get all product prices currently displayed
   *
   * @returns Array of prices as numbers (without $ symbol)
   *
   * @example
   * const prices = await productsPage.getProductPrices();
   * // Returns: [29.99, 9.99, 15.99, ...]
   */
  async getProductPrices(): Promise<number[]> {
    const priceTexts = await this.page.locator(this.locators.productPrice).allTextContents();
    const prices = priceTexts.map(price => parseFloat(price.replace('$', '')));
    Logger.debug(`Retrieved ${prices.length} prices`);
    return prices;
  }

  /**
   * Click on a product to view its details
   *
   * @param productName - Name of the product to click
   *
   * @example
   * await productsPage.clickProduct('Sauce Labs Backpack');
   */
  async clickProduct(productName: string): Promise<void> {
    Logger.info(`Clicking product: ${productName}`);
    const selector = this.locators.productName;
    await this.page.locator(selector, { hasText: productName }).click();
  }

  /**
   * Open the navigation menu
   *
   * @example
   * await productsPage.openMenu();
   */
  async openMenu(): Promise<void> {
    Logger.info('Opening navigation menu');
    await this.clickElement(this.locators.menuButton, 'menu button');
  }

  /**
   * Click the shopping cart icon to navigate to cart page
   *
   * @example
   * await productsPage.clickCartIcon();
   */
  async clickCartIcon(): Promise<void> {
    Logger.info('Clicking cart icon');
    await this.clickElement(this.locators.cartLink, 'cart icon');
  }

  /**
   * Check if a product's "Add to cart" button is visible
   *
   * @param productName - Name of the product to check
   * @returns true if Add to cart button is visible
   */
  async isAddToCartButtonVisible(productName: string): Promise<boolean> {
    const selector = this.locators.addToCartButton(productName);
    return await this.isElementVisible(selector);
  }

  /**
   * Check if a product's "Remove" button is visible
   *
   * @param productName - Name of the product to check
   * @returns true if Remove button is visible (product is in cart)
   */
  async isRemoveButtonVisible(productName: string): Promise<boolean> {
    const selector = this.locators.removeButton(productName);
    return await this.isElementVisible(selector);
  }

  /**
   * Get the total number of products displayed on the page
   *
   * @returns Number of products
   */
  async getProductCount(): Promise<number> {
    const count = await this.page.locator(this.locators.inventoryItem).count();
    Logger.debug(`Product count: ${count}`);
    return count;
  }

  /**
   * Get the page header text
   *
   * @returns Header text (should be "Products")
   */
  async getPageHeader(): Promise<string> {
    return await this.getElementText(this.locators.productsHeader);
  }

  /**
   * Check if the cart badge is visible
   *
   * @returns true if cart badge is displayed
   */
  async isCartBadgeVisible(): Promise<boolean> {
    return await this.isElementVisible(this.locators.cartBadge);
  }

  /**
   * Get product ID for selector construction
   *
   * @param productName - Full product name
   * @returns Product ID or 0 if not found
   * @private
   */
  private getProductId(productName: string): number {
    return this.productIds[productName] || 0;
  }

  /**
   * Convert product name to slug format for selectors
   * SauceDemo uses lowercase with hyphens for data-test attributes
   *
   * @param text - Product name to slugify
   * @returns Slugified text
   * @private
   *
   * @example
   * slugify('Sauce Labs Backpack') // Returns 'sauce-labs-backpack'
   */
  private slugify(text: string): string {
    return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  }
}

