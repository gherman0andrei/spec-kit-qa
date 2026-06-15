/**
 * Sort Helper Utilities
 * Provides utility functions for validating sorting operations
 */

/**
 * Sort Helpers class
 * Contains static methods for sorting validation
 */
export class SortHelpers {
  /**
   * Check if array of strings is sorted alphabetically
   * @param items - Array of strings to check
   * @param ascending - True for A-Z, false for Z-A
   * @returns True if items are sorted correctly
   * @example
   * SortHelpers.isSortedAlphabetically(['Apple', 'Banana', 'Cherry'], true) // returns true
   * SortHelpers.isSortedAlphabetically(['Zebra', 'Yak', 'Xray'], false) // returns true
   */
  static isSortedAlphabetically(items: string[], ascending: boolean = true): boolean {
    if (!items || items.length <= 1) {
      return true;
    }

    for (let i = 0; i < items.length - 1; i++) {
      const current = items[i].toLowerCase();
      const next = items[i + 1].toLowerCase();

      if (ascending) {
        // A-Z: current should be <= next
        if (current > next) {
          return false;
        }
      } else {
        // Z-A: current should be >= next
        if (current < next) {
          return false;
        }
      }
    }

    return true;
  }

  /**
   * Check if array of numbers is sorted numerically
   * @param items - Array of numbers to check
   * @param ascending - True for low-to-high, false for high-to-low
   * @returns True if items are sorted correctly
   * @example
   * SortHelpers.isSortedNumerically([1, 2, 3], true) // returns true
   * SortHelpers.isSortedNumerically([9.99, 7.99, 5.99], false) // returns true
   */
  static isSortedNumerically(items: number[], ascending: boolean = true): boolean {
    if (!items || items.length <= 1) {
      return true;
    }

    for (let i = 0; i < items.length - 1; i++) {
      const current = items[i];
      const next = items[i + 1];

      if (ascending) {
        // Low to high: current should be <= next
        if (current > next) {
          return false;
        }
      } else {
        // High to low: current should be >= next
        if (current < next) {
          return false;
        }
      }
    }

    return true;
  }

  /**
   * Verify product names are sorted correctly by name
   * @param productNames - Array of product names
   * @param sortOption - Sort option (A-Z or Z-A)
   * @returns True if sorted correctly
   */
  static verifyNameSort(productNames: string[], sortOption: 'az' | 'za'): boolean {
    const ascending = sortOption === 'az';
    return this.isSortedAlphabetically(productNames, ascending);
  }

  /**
   * Verify product prices are sorted correctly
   * @param prices - Array of product prices
   * @param sortOption - Sort option (lohi or hilo)
   * @returns True if sorted correctly
   */
  static verifyPriceSort(prices: number[], sortOption: 'lohi' | 'hilo'): boolean {
    const ascending = sortOption === 'lohi';
    return this.isSortedNumerically(prices, ascending);
  }

  /**
   * Get the expected sorted order for an array
   * @param items - Array to sort
   * @param ascending - Sort direction
   * @returns Sorted copy of the array
   */
  static getExpectedAlphabeticalOrder(items: string[], ascending: boolean = true): string[] {
    const sorted = [...items].sort((a, b) => {
      const lowerA = a.toLowerCase();
      const lowerB = b.toLowerCase();

      if (ascending) {
        return lowerA.localeCompare(lowerB);
      } else {
        return lowerB.localeCompare(lowerA);
      }
    });

    return sorted;
  }

  /**
   * Get the expected numerical sorted order for an array
   * @param items - Array of numbers to sort
   * @param ascending - Sort direction
   * @returns Sorted copy of the array
   */
  static getExpectedNumericalOrder(items: number[], ascending: boolean = true): number[] {
    return [...items].sort((a, b) => ascending ? a - b : b - a);
  }

  /**
   * Compare two arrays for equality (order matters)
   * @param arr1 - First array
   * @param arr2 - Second array
   * @returns True if arrays are identical
   */
  static arraysEqual<T>(arr1: T[], arr2: T[]): boolean {
    if (arr1.length !== arr2.length) {
      return false;
    }

    return arr1.every((value, index) => value === arr2[index]);
  }

  /**
   * Find first index where sort order is violated
   * Useful for debugging sort failures
   * @param items - Array to check
   * @param ascending - Expected sort direction
   * @returns Index where sort is violated, or -1 if correctly sorted
   */
  static findSortViolationIndex(items: string[], ascending: boolean = true): number {
    for (let i = 0; i < items.length - 1; i++) {
      const current = items[i].toLowerCase();
      const next = items[i + 1].toLowerCase();

      if (ascending && current > next) {
        return i;
      }
      if (!ascending && current < next) {
        return i;
      }
    }

    return -1;
  }
}

