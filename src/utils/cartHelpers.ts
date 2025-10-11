/**
 * Cart Helper Utilities
 * Provides utility functions for shopping cart operations
 */

/**
 * Cart Helpers class
 * Contains static methods for cart-related calculations and parsing
 */
export class CartHelpers {
  /**
   * Parse cart badge text to extract item count
   * @param text - The text content from the cart badge
   * @returns The numeric count of items in the cart
   * @example
   * CartHelpers.parseCartBadge('3') // returns 3
   */
  static parseCartBadge(text: string): number {
    if (!text || text.trim() === '') {
      return 0;
    }
    const parsed = parseInt(text.trim(), 10);
    return isNaN(parsed) ? 0 : parsed;
  }

  /**
   * Calculate total from array of prices
   * @param prices - Array of item prices
   * @returns Sum of all prices rounded to 2 decimal places
   * @example
   * CartHelpers.calculateTotal([29.99, 9.99]) // returns 39.98
   */
  static calculateTotal(prices: number[]): number {
    if (!prices || prices.length === 0) {
      return 0;
    }
    const sum = prices.reduce((acc, price) => acc + price, 0);
    return Math.round(sum * 100) / 100;
  }

  /**
   * Format price amount to currency string
   * @param amount - Numeric price amount
   * @returns Formatted price string with $ symbol
   * @example
   * CartHelpers.formatPrice(29.99) // returns '$29.99'
   */
  static formatPrice(amount: number): string {
    return `$${amount.toFixed(2)}`;
  }

  /**
   * Calculate tax amount based on subtotal and tax rate
   * SauceDemo uses 8% tax rate by default
   * @param subtotal - Subtotal amount before tax
   * @param taxRate - Tax rate (default 0.08 for 8%)
   * @returns Tax amount rounded to 2 decimal places
   * @example
   * CartHelpers.calculateTax(100, 0.08) // returns 8.00
   */
  static calculateTax(subtotal: number, taxRate: number = 0.08): number {
    const tax = subtotal * taxRate;
    return Math.round(tax * 100) / 100;
  }

  /**
   * Calculate grand total including tax
   * @param subtotal - Subtotal amount
   * @param taxRate - Tax rate (default 0.08 for 8%)
   * @returns Grand total rounded to 2 decimal places
   * @example
   * CartHelpers.calculateGrandTotal(100, 0.08) // returns 108.00
   */
  static calculateGrandTotal(subtotal: number, taxRate: number = 0.08): number {
    const tax = this.calculateTax(subtotal, taxRate);
    const total = subtotal + tax;
    return Math.round(total * 100) / 100;
  }

  /**
   * Parse price string to numeric value
   * Removes currency symbols and parses to float
   * @param priceText - Price string (e.g., '$29.99')
   * @returns Numeric price value
   * @example
   * CartHelpers.parsePrice('$29.99') // returns 29.99
   */
  static parsePrice(priceText: string): number {
    if (!priceText) {
      return 0;
    }
    const cleaned = priceText.replace(/[$,]/g, '').trim();
    const parsed = parseFloat(cleaned);
    return isNaN(parsed) ? 0 : parsed;
  }

  /**
   * Verify if cart badge count matches expected
   * @param badgeText - Text from cart badge
   * @param expectedCount - Expected number of items
   * @returns True if counts match
   */
  static verifyCartBadgeCount(badgeText: string, expectedCount: number): boolean {
    const actualCount = this.parseCartBadge(badgeText);
    return actualCount === expectedCount;
  }

  /**
   * Calculate item total (subtotal) from cart items
   * @param items - Array of cart items with price property
   * @returns Subtotal amount
   */
  static calculateItemTotal(items: Array<{ price: number }>): number {
    const prices = items.map((item) => item.price);
    return this.calculateTotal(prices);
  }
}

