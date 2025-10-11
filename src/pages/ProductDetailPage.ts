import { Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { Logger } from '../utils/logger';

/**
 * Product Detail Page Object
 *
 * Represents the SauceDemo product detail page where users can view detailed information
 * about a specific product and add it to their cart.
 *
 * **URL Pattern**: /inventory-item.html?id={productId}
 *
 * **Key Features**:
 * - View product name, description, price, and image
 * - Add/remove product to/from cart
 * - Navigate back to products page
 *
 * @extends BasePage
 */
export class ProductDetailPage extends BasePage {
  /**
   * Page element locators
   * All selectors use data-test attributes for reliability
   */
  private readonly locators = {
    // Product information elements
    productName: '[data-test="inventory-item-name"]',
    productDescription: '[data-test="inventory-item-desc"]',
    productPrice: '[data-test="inventory-item-price"]',
    productImage: '.inventory_details_img',

    // Action buttons
    addToCartButton: '[data-test^="add-to-cart"]',
    removeButton: '[data-test^="remove"]',
    backToProductsButton: '[data-test="back-to-products"]',

    // Container
    inventoryDetailsContainer: '.inventory_details',
    inventoryDetailsName: '.inventory_details_name',
    inventoryDetailsDesc: '.inventory_details_desc',
    inventoryDetailsPrice: '.inventory_details_price',

    // Cart badge
    cartBadge: '[data-test="shopping-cart-badge"]',
    cartLink: '[data-test="shopping-cart-link"]',
  } as const;

  /**
   * Creates a new ProductDetailPage instance
   *
   * @param page - Playwright Page instance
   */
  constructor(page: Page) {
    super(page, '/inventory-item.html');
  }

  /**
   * Wait for product detail page to fully load
   * Waits for product details container to be visible
   */
  async waitForPageLoad(): Promise<void> {
    await super.waitForPageLoad();
    await this.waitForElement(this.locators.inventoryDetailsContainer);
    Logger.debug('Product detail page loaded');
  }

  /**
   * Get the product name
   *
   * @returns Product name
   *
   * @example
   * const name = await productDetailPage.getProductName();
   * // Returns: "Sauce Labs Backpack"
   */
  async getProductName(): Promise<string> {
    const name = await this.getElementText(this.locators.productName);
    Logger.debug(`Product name: ${name}`);
    return name;
  }

  /**
   * Get the product description
   *
   * @returns Product description text
   *
   * @example
   * const description = await productDetailPage.getProductDescription();
   */
  async getProductDescription(): Promise<string> {
    const description = await this.getElementText(this.locators.productDescription);
    Logger.debug(`Product description length: ${description.length} characters`);
    return description;
  }

  /**
   * Get the product price
   *
   * @returns Price as string with $ symbol (e.g., "$29.99")
   *
   * @example
   * const price = await productDetailPage.getProductPrice();
   * // Returns: "$29.99"
   */
  async getProductPrice(): Promise<string> {
    const price = await this.getElementText(this.locators.productPrice);
    Logger.debug(`Product price: ${price}`);
    return price;
  }

  /**
   * Get the product price as a numeric value
   * Strips the $ symbol and converts to number
   *
   * @returns Price as number
   *
   * @example
   * const price = await productDetailPage.getProductPriceValue();
   * // Returns: 29.99
   */
  async getProductPriceValue(): Promise<number> {
    const priceText = await this.getProductPrice();
    const priceValue = parseFloat(priceText.replace('$', ''));
    return priceValue;
  }

  /**
   * Add the product to the shopping cart
   *
   * @throws Error if add to cart button is not visible
   *
   * @example
   * await productDetailPage.addToCart();
   */
  async addToCart(): Promise<void> {
    Logger.info('Adding product to cart from detail page');
    await this.clickElement(this.locators.addToCartButton, 'Add to cart');
  }

  /**
   * Remove the product from the shopping cart
   *
   * @throws Error if remove button is not visible
   *
   * @example
   * await productDetailPage.removeFromCart();
   */
  async removeFromCart(): Promise<void> {
    Logger.info('Removing product from cart on detail page');
    await this.clickElement(this.locators.removeButton, 'Remove from cart');
  }

  /**
   * Click the back button to return to products page
   *
   * @example
   * await productDetailPage.clickBack();
   */
  async clickBack(): Promise<void> {
    Logger.info('Clicking back to products');
    await this.clickElement(this.locators.backToProductsButton, 'Back to products');
  }

  /**
   * Check if the Add to Cart button is visible
   *
   * @returns true if Add to Cart button is visible
   */
  async isAddToCartButtonVisible(): Promise<boolean> {
    return await this.isElementVisible(this.locators.addToCartButton);
  }

  /**
   * Check if the Remove button is visible (product is in cart)
   *
   * @returns true if Remove button is visible
   */
  async isRemoveButtonVisible(): Promise<boolean> {
    return await this.isElementVisible(this.locators.removeButton);
  }

  /**
   * Check if the product image is visible
   *
   * @returns true if product image is loaded and visible
   */
  async isProductImageVisible(): Promise<boolean> {
    return await this.isElementVisible(this.locators.productImage);
  }

  /**
   * Get the product image source URL
   *
   * @returns Image source URL
   */
  async getProductImageSrc(): Promise<string> {
    const imgElement = await this.page.locator(this.locators.productImage);
    const src = await imgElement.getAttribute('src');
    return src || '';
  }

  /**
   * Get all product details as an object
   * Useful for validation and comparison
   *
   * @returns Object containing name, description, and price
   *
   * @example
   * const details = await productDetailPage.getProductDetails();
   * // Returns: { name: "Sauce Labs Backpack", description: "...", price: "$29.99" }
   */
  async getProductDetails(): Promise<{ name: string; description: string; price: string }> {
    const [name, description, price] = await Promise.all([
      this.getProductName(),
      this.getProductDescription(),
      this.getProductPrice(),
    ]);

    Logger.debug(`Retrieved product details: ${name}`);
    return { name, description, price };
  }

  /**
   * Get the cart badge count
   *
   * @returns Number of items in cart, or 0 if badge not visible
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
   * Click the cart icon to navigate to cart page
   *
   * @example
   * await productDetailPage.clickCartIcon();
   */
  async clickCartIcon(): Promise<void> {
    Logger.info('Clicking cart icon');
    await this.clickElement(this.locators.cartLink, 'cart icon');
  }

  /**
   * Verify that the product page is loaded for a specific product
   * Checks URL contains inventory-item.html and product name is visible
   *
   * @returns true if product detail page is properly loaded
   */
  async isProductDetailPageLoaded(): Promise<boolean> {
    const url = this.page.url();
    const hasCorrectUrl = url.includes('inventory-item.html');
    const hasProductName = await this.isElementVisible(this.locators.productName);

    return hasCorrectUrl && hasProductName;
  }
}

