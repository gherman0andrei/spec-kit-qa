Feature: Product Sorting
  As a customer
  I want to sort products by different criteria
  So that I can find products that match my preferences

  Background:
    Given I am on the "login" page
    When I login as "valid_user"
    Then I should be logged in
    And I am on the products page

  @smoke @sorting
  Scenario: Default product sort order
    Then products should be sorted by "Name (A to Z)"
    And the sort dropdown should show "Name (A to Z)"

  @sorting
  Scenario: Sort products by name A to Z
    When I select sort option "Name (A to Z)"
    Then products should be sorted alphabetically ascending
    And "Sauce Labs Backpack" should appear before "Test.allTheThings() T-Shirt (Red)"

  @sorting
  Scenario: Sort products by name Z to A
    When I select sort option "Name (Z to A)"
    Then products should be sorted alphabetically descending
    And "Test.allTheThings() T-Shirt (Red)" should appear before "Sauce Labs Backpack"

  @sorting
  Scenario: Sort products by price low to high
    When I select sort option "Price (low to high)"
    Then products should be sorted by price ascending
    And the first product should have the lowest price
    And the last product should have the highest price
    And "Sauce Labs Onesie" should appear first

  @sorting
  Scenario: Sort products by price high to low
    When I select sort option "Price (high to low)"
    Then products should be sorted by price descending
    And the first product should have the highest price
    And the last product should have the lowest price
    And "Sauce Labs Fleece Jacket" should appear first

  @sorting
  Scenario: Sort persistence after adding to cart
    When I select sort option "Price (high to low)"
    And I add "Sauce Labs Fleece Jacket" to cart
    Then products should still be sorted by "Price (high to low)"

  @sorting
  Scenario: Sort order maintained on page refresh
    When I select sort option "Price (low to high)"
    And I refresh the page
    Then products should be sorted by "Price (low to high)"

  @sorting
  Scenario Outline: Verify all sort options work
    When I select sort option "<sort_option>"
    Then the sort dropdown should show "<sort_option>"
    And products should be sorted correctly by "<sort_option>"

    Examples:
      | sort_option           |
      | Name (A to Z)         |
      | Name (Z to A)         |
      | Price (low to high)   |
      | Price (high to low)   |

  @negative @sorting
  Scenario: Sort order with problem user
    When I logout
    And I login as "problem_user"
    And I am on the products page
    When I select sort option "Name (Z to A)"
    Then the sorting behavior should be validated

  @accessibility @sorting
  Scenario: Sort dropdown keyboard navigation
    When I focus on the sort dropdown using keyboard
    Then I should be able to navigate sort options using arrow keys
    And I should be able to select an option using Enter key

