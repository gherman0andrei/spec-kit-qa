Feature: Checkout Process
  As a customer
  I want to complete the checkout process
  So that I can purchase the items in my cart

  Background:
    Given I am on the "login" page
    When I login as "valid_user"
    Then I should be logged in
    And I am on the products page

  @smoke @checkout
  Scenario: Complete checkout with valid information
    When I add "Sauce Labs Backpack" to cart
    And I add "Sauce Labs Bike Light" to cart
    And I click the shopping cart icon
    And I click the "Checkout" button
    And I enter checkout information:
      | field      | value |
      | First Name | John  |
      | Last Name  | Doe   |
      | Zip Code   | 12345 |
    And I click the "Continue" button
    Then I should see the checkout overview page
    And I should see order summary with all items
    And I should see payment information
    And I should see shipping information
    And I should see the total price
    When I click the "Finish" button
    Then I should see the order confirmation page
    And I should see "Thank you for your order!" message

  @checkout
  Scenario: Checkout step one - Information form
    When I add "Sauce Labs Backpack" to cart
    And I click the shopping cart icon
    And I click the "Checkout" button
    Then I should see the checkout information form
    And I should see fields for "First Name", "Last Name", and "Zip/Postal Code"
    And I should see "Continue" button
    And I should see "Cancel" button

  @checkout
  Scenario: Checkout step two - Order overview
    When I add "Sauce Labs Backpack" to cart
    And I add "Sauce Labs Bike Light" to cart
    And I proceed to checkout overview
    Then I should see "Checkout: Overview" header
    And I should see all cart items with quantities
    And I should see payment information "SauceCard #31337"
    And I should see shipping information "Free Pony Express Delivery!"
    And I should see item total price
    And I should see tax amount
    And I should see total price including tax

  @checkout
  Scenario: Price calculation accuracy
    When I add "Sauce Labs Backpack" to cart
    And I add "Sauce Labs Bike Light" to cart
    And I proceed to checkout overview
    Then the item total should be "$39.98"
    And the tax should be "$3.20"
    And the total should be "$43.18"

  @checkout
  Scenario: Complete order and return to products
    When I add "Sauce Labs Backpack" to cart
    And I complete the checkout process
    And I click the "Back Home" button
    Then I should be on the products page
    And the cart should be empty

  @checkout
  Scenario: Cancel checkout from information page
    When I add "Sauce Labs Backpack" to cart
    And I click the shopping cart icon
    And I click the "Checkout" button
    And I click the "Cancel" button
    Then I should be on the cart page
    And the cart should still contain items

  @checkout
  Scenario: Cancel checkout from overview page
    When I add "Sauce Labs Backpack" to cart
    And I proceed to checkout overview
    And I click the "Cancel" button
    Then I should be on the products page
    And the cart should still contain items

  @negative @checkout
  Scenario: Checkout without items in cart
    When I click the shopping cart icon
    Then the "Checkout" button should not be visible

  @negative @checkout
  Scenario: Checkout with empty first name
    When I add "Sauce Labs Backpack" to cart
    And I click the shopping cart icon
    And I click the "Checkout" button
    And I enter checkout information:
      | field      | value |
      | First Name |       |
      | Last Name  | Doe   |
      | Zip Code   | 12345 |
    And I click the "Continue" button
    Then I should see an error message "Error: First Name is required"

  @negative @checkout
  Scenario: Checkout with empty last name
    When I add "Sauce Labs Backpack" to cart
    And I click the shopping cart icon
    And I click the "Checkout" button
    And I enter checkout information:
      | field      | value |
      | First Name | John  |
      | Last Name  |       |
      | Zip Code   | 12345 |
    And I click the "Continue" button
    Then I should see an error message "Error: Last Name is required"

  @negative @checkout
  Scenario: Checkout with empty zip code
    When I add "Sauce Labs Backpack" to cart
    And I click the shopping cart icon
    And I click the "Checkout" button
    And I enter checkout information:
      | field      | value |
      | First Name | John  |
      | Last Name  | Doe   |
      | Zip Code   |       |
    And I click the "Continue" button
    Then I should see an error message "Error: Postal Code is required"

  @negative @checkout
  Scenario: Checkout with all fields empty
    When I add "Sauce Labs Backpack" to cart
    And I click the shopping cart icon
    And I click the "Checkout" button
    And I click the "Continue" button
    Then I should see an error message "Error: First Name is required"

  @checkout
  Scenario: Checkout with single item
    When I add "Sauce Labs Backpack" to cart
    And I complete the checkout process
    Then I should see the order confirmation page
    And I should see "Thank you for your order!" message

  @checkout
  Scenario: Checkout with maximum items
    When I add all 6 products to cart
    And I proceed to checkout overview
    Then I should see all 6 items in the order summary
    And the total price should be calculated correctly

  @checkout
  Scenario Outline: Checkout with different user types
    When I logout
    And I login as "<user_type>"
    And I add "Sauce Labs Backpack" to cart
    And I complete the checkout process
    Then I should see the order confirmation page

    Examples:
      | user_type                  |
      | valid_user                 |
      | problem_user               |
      | performance_glitch_user    |
      | error_user                 |
      | visual_user                |

  @accessibility @checkout
  Scenario: Checkout form keyboard navigation
    When I add "Sauce Labs Backpack" to cart
    And I click the shopping cart icon
    And I click the "Checkout" button
    Then I should be able to navigate the form using Tab key
    And I should be able to submit using Enter key

  @visual @checkout
  Scenario: Order confirmation page layout
    When I add "Sauce Labs Backpack" to cart
    And I complete the checkout process
    Then I should see a confirmation icon
    And I should see "Thank you for your order!" header
    And I should see a success message
    And I should see "Back Home" button

