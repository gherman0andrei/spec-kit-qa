/**
 * Price Helper Utilities
 * Provides utility functions for price calculations and formatting
 */

/**
 * Price Helpers class
 * Contains static methods for price parsing, formatting, and calculations
 */
export class PriceHelpers {
  /**
   * Default tax rate for SauceDemo (8%)
   */
  static readonly DEFAULT_TAX_RATE = 0.08;

  /**
   * Parse price string to numeric value
   * Removes currency symbols, commas, and whitespace
   * @param priceText - Price string (e.g., '$29.99', '1,234.56')
   * @returns Numeric price value
   * @example
   * PriceHelpers.parsePrice('$29.99') // returns 29.99
   * PriceHelpers.parsePrice('Item Total: $1,234.56') // returns 1234.56
   */
  static parsePrice(priceText: string): number {
    if (!priceText) {
      return 0;
    }

    // Remove currency symbols, commas, and extract numeric portion
    const cleaned = priceText.replace(/[$,]/g, '').trim();

    // Extract first number found (handles "Item total: $29.99" format)
    const match = cleaned.match(/[\d.]+/);
    if (!match) {
      return 0;
    }

    const parsed = parseFloat(match[0]);
    return isNaN(parsed) ? 0 : parsed;
  }

  /**
   * Format numeric amount as currency string
   * @param amount - Numeric price amount
   * @returns Formatted price string with $ symbol
   * @example
   * PriceHelpers.formatPrice(29.99) // returns '$29.99'
   * PriceHelpers.formatPrice(1234.5) // returns '$1234.50'
   */
  static formatPrice(amount: number): string {
    return `$${amount.toFixed(2)}`;
  }

  /**
   * Calculate subtotal from array of prices
   * @param prices - Array of item prices
   * @returns Sum of all prices rounded to 2 decimal places
   * @example
   * PriceHelpers.calculateSubtotal([29.99, 9.99, 15.99]) // returns 55.97
   */
  static calculateSubtotal(prices: number[]): number {
    if (!prices || prices.length === 0) {
      return 0;
    }

    const sum = prices.reduce((acc, price) => acc + price, 0);
    return Math.round(sum * 100) / 100;
  }

  /**
   * Calculate tax amount based on subtotal and rate
   * @param subtotal - Subtotal amount before tax
   * @param rate - Tax rate (default 0.08 for 8%)
   * @returns Tax amount rounded to 2 decimal places
   * @example
   * PriceHelpers.calculateTax(100) // returns 8.00
   * PriceHelpers.calculateTax(55.97, 0.08) // returns 4.48
   */
  static calculateTax(subtotal: number, rate: number = this.DEFAULT_TAX_RATE): number {
    const tax = subtotal * rate;
    return Math.round(tax * 100) / 100;
  }

  /**
   * Calculate grand total (subtotal + tax)
   * @param subtotal - Subtotal amount
   * @param tax - Tax amount
   * @returns Grand total rounded to 2 decimal places
   * @example
   * PriceHelpers.calculateGrandTotal(55.97, 4.48) // returns 60.45
   */
  static calculateGrandTotal(subtotal: number, tax: number): number {
    const total = subtotal + tax;
    return Math.round(total * 100) / 100;
  }

  /**
   * Calculate all checkout totals (subtotal, tax, total)
   * @param itemPrices - Array of item prices
   * @param taxRate - Tax rate (default 0.08)
   * @returns Object with subtotal, tax, and total
   * @example
   * PriceHelpers.calculateCheckoutTotals([29.99, 9.99, 15.99])
   * // returns { subtotal: 55.97, tax: 4.48, total: 60.45 }
   */
  static calculateCheckoutTotals(
    itemPrices: number[],
    taxRate: number = this.DEFAULT_TAX_RATE
  ): { subtotal: number; tax: number; total: number } {
    const subtotal = this.calculateSubtotal(itemPrices);
    const tax = this.calculateTax(subtotal, taxRate);
    const total = this.calculateGrandTotal(subtotal, tax);

    return { subtotal, tax, total };
  }

  /**
   * Verify if two price values are equal within tolerance
   * Accounts for floating-point precision issues
   * @param price1 - First price
   * @param price2 - Second price
   * @param tolerance - Acceptable difference (default 0.01)
   * @returns True if prices are equal within tolerance
   * @example
   * PriceHelpers.pricesEqual(29.99, 29.99) // returns true
   * PriceHelpers.pricesEqual(29.99, 30.00, 0.01) // returns true
   */
  static pricesEqual(price1: number, price2: number, tolerance: number = 0.01): boolean {
    return Math.abs(price1 - price2) < tolerance;
  }

  /**
   * Validate checkout price calculations
   * @param itemPrices - Array of item prices
   * @param displayedSubtotal - Subtotal shown in UI
   * @param displayedTax - Tax shown in UI
   * @param displayedTotal - Total shown in UI
   * @param taxRate - Tax rate (default 0.08)
   * @returns Object with validation result and details
   */
  static validateCheckoutPrices(
    itemPrices: number[],
    displayedSubtotal: number,
    displayedTax: number,
    displayedTotal: number,
    taxRate: number = this.DEFAULT_TAX_RATE
  ): { valid: boolean; errors: string[] } {
    const errors: string[] = [];
    const calculated = this.calculateCheckoutTotals(itemPrices, taxRate);

    if (!this.pricesEqual(calculated.subtotal, displayedSubtotal)) {
      errors.push(
        `Subtotal mismatch: expected ${calculated.subtotal}, got ${displayedSubtotal}`
      );
    }

    if (!this.pricesEqual(calculated.tax, displayedTax)) {
      errors.push(`Tax mismatch: expected ${calculated.tax}, got ${displayedTax}`);
    }

    if (!this.pricesEqual(calculated.total, displayedTotal)) {
      errors.push(`Total mismatch: expected ${calculated.total}, got ${displayedTotal}`);
    }

    return {
      valid: errors.length === 0,
      errors,
    };
  }

  /**
   * Parse multiple price strings from text
   * Useful for extracting all prices from a page section
   * @param text - Text containing prices
   * @returns Array of parsed prices
   * @example
   * PriceHelpers.parseAllPrices('Item 1: $29.99, Item 2: $9.99')
   * // returns [29.99, 9.99]
   */
  static parseAllPrices(text: string): number[] {
    if (!text) {
      return [];
    }

    const pricePattern = /\$\s*[\d,]+\.?\d*/g;
    const matches = text.match(pricePattern);

    if (!matches) {
      return [];
    }

    return matches.map((match) => this.parsePrice(match));
  }

  /**
   * Format price with thousands separator
   * @param amount - Numeric price amount
   * @returns Formatted price with commas
   * @example
   * PriceHelpers.formatPriceWithCommas(1234.56) // returns '$1,234.56'
   */
  static formatPriceWithCommas(amount: number): string {
    return `$${amount.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  }
}

