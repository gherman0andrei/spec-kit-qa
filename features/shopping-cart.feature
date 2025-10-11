Feature: Shopping Cart Management
  As a customer
  I want to manage items in my shopping cart
  So that I can select products I want to purchase

  Background:
    Given I am on the "login" page
    When I login as "valid_user"
    Then I should be logged in
    And I am on the products page

  @smoke @cart
  Scenario: Add single item to cart from products page
    When I add "Sauce Labs Backpack" to cart
    Then the cart badge should show "1"
    And the button should change to "Remove"

  @smoke @cart
  Scenario: Add multiple items to cart
    When I add "Sauce Labs Backpack" to cart
    And I add "Sauce Labs Bike Light" to cart
    Then the cart badge should show "2"

  @cart
  Scenario: Remove item from cart on products page
    When I add "Sauce Labs Backpack" to cart
    And I click the "Remove" button for "Sauce Labs Backpack"
    Then the cart badge should show "0" or be hidden
    And the button should change to "Add to cart"

  @cart
  Scenario: Add item from product detail page
    When I click on product "Sauce Labs Backpack"
    And I click the "Add to cart" button
    Then the cart badge should show "1"
    And the button should change to "Remove"

  @cart
  Scenario: View cart contents
    When I add "Sauce Labs Backpack" to cart
    And I add "Sauce Labs Bike Light" to cart
    And I click the shopping cart icon
    Then I should be on the cart page
    And I should see "Sauce Labs Backpack" in the cart
    And I should see "Sauce Labs Bike Light" in the cart
    And each item should show quantity "1"

  @cart
  Scenario: Remove item from cart page
    When I add "Sauce Labs Backpack" to cart
    And I add "Sauce Labs Bike Light" to cart
    And I click the shopping cart icon
    And I remove "Sauce Labs Backpack" from cart
    Then I should see only "1" item in the cart
    And "Sauce Labs Bike Light" should still be in the cart
    And the cart badge should show "1"

  @cart
  Scenario: Continue shopping from cart
    When I add "Sauce Labs Backpack" to cart
    And I click the shopping cart icon
    And I click the "Continue Shopping" button
    Then I should be on the products page
    And the cart badge should still show "1"

  @cart
  Scenario: Empty cart completely
    When I add "Sauce Labs Backpack" to cart
    And I add "Sauce Labs Bike Light" to cart
    And I click the shopping cart icon
    And I remove all items from cart
    Then the cart should be empty
    And the cart badge should not be visible

  @cart
  Scenario: Cart persistence across pages
    When I add "Sauce Labs Backpack" to cart
    And I navigate to different product pages
    Then the cart badge should always show "1"

  @cart
  Scenario: Add all products to cart
    When I add all 6 products to cart
    Then the cart badge should show "6"
    And I click the shopping cart icon
    Then I should see all 6 products in the cart

  @cart
  Scenario: Cart item display information
    When I add "Sauce Labs Backpack" to cart
    And I click the shopping cart icon
    Then each cart item should display:
      | field       |
      | quantity    |
      | name        |
      | description |
      | price       |

  @cart
  Scenario: Cart price calculations
    When I add "Sauce Labs Backpack" to cart
    And I add "Sauce Labs Bike Light" to cart
    And I click the shopping cart icon
    Then the items should show correct individual prices
    And "Sauce Labs Backpack" should show "$29.99"
    And "Sauce Labs Bike Light" should show "$9.99"

  @negative @cart
  Scenario: Access cart when empty
    When I click the shopping cart icon
    Then I should be on the cart page
    And the cart should be empty
    And I should see the "Continue Shopping" button
    And I should not see the "Checkout" button

  @cart
  Scenario: Cart persistence after logout and login
    When I add "Sauce Labs Backpack" to cart
    And I logout
    And I login as "valid_user"
    Then the cart should be empty

  @accessibility @cart
  Scenario: Cart icon keyboard accessibility
    When I navigate using keyboard to the cart icon
    Then I should be able to activate it using Enter key
    And I should navigate to the cart page

  @performance @cart
  Scenario: Add items to cart with performance glitch user
    When I logout
    And I login as "performance_glitch_user"
    And I am on the products page
    When I add "Sauce Labs Backpack" to cart
    Then the cart badge should eventually show "1"
    And the operation should complete within acceptable time

