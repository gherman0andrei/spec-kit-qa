Feature: Visual and UI Testing
  As a user
  I want the application to render correctly
  So that I have a good user experience

  Background:
    Given I am on the "login" page
    When I login as "valid_user"
    Then I should be logged in

  @visual @smoke
  Scenario: Product images load correctly
    When I am on the products page
    Then all product images should be visible
    And all product images should have proper dimensions
    And no broken image icons should be displayed

  @visual
  Scenario: Consistent header across pages
    When I am on the products page
    Then the header should contain logo, menu button, and cart icon
    When I navigate to the cart page
    Then the header should be consistent with products page
    When I click on a product
    Then the header should be consistent with products page

  @visual
  Scenario: Footer consistency across pages
    When I am on the products page
    Then I should see the footer with social media links
    And I should see copyright information
    When I navigate to different pages
    Then the footer should be consistent

  @visual
  Scenario: Product card layout consistency
    When I am on the products page
    Then all product cards should have equal height
    And all product images should be aligned
    And all product names should be visible
    And all prices should be formatted consistently

  @visual
  Scenario: Button states and styling
    When I am on the products page
    Then "Add to cart" buttons should have consistent styling
    When I hover over an "Add to cart" button
    Then the button should show hover state
    When I add a product to cart
    Then the button should change to "Remove"
    And the "Remove" button should have different styling

  @visual @problem_user
  Scenario: Visual issues with problem user
    When I logout
    And I login as "problem_user"
    And I am on the products page
    Then I should detect visual anomalies in product images
    And product layout issues should be documented

  @visual @visual_user
  Scenario: Visual regression with visual user
    When I logout
    And I login as "visual_user"
    And I am on the products page
    Then I should detect visual differences
    And layout inconsistencies should be captured

  @visual
  Scenario: Responsive cart badge
    When I am on the products page
    Then the cart badge should not be visible
    When I add 1 product to cart
    Then the cart badge should display "1"
    When I add 9 more products to cart
    Then the cart badge should properly display "10"

  @visual
  Scenario: Product detail page layout
    When I click on product "Sauce Labs Backpack"
    Then the product image should be displayed prominently
    And the product information should be well-formatted
    And the back button should be clearly visible
    And the layout should be balanced

  @visual
  Scenario: Cart page empty state
    When I navigate to the cart page
    Then I should see an empty cart message
    And the layout should handle empty state gracefully

  @visual
  Scenario: Checkout form layout
    When I add a product to cart
    And I proceed to checkout step one
    Then the form fields should be properly aligned
    And labels should be clearly associated with inputs
    And buttons should be properly positioned

  @visual
  Scenario: Order confirmation page design
    When I add a product to cart
    And I complete the checkout process
    Then the confirmation page should have a success icon
    And the thank you message should be prominent
    And the layout should be centered and balanced

  @visual
  Scenario: Color contrast and readability
    When I am on the products page
    Then text should have sufficient color contrast
    And prices should be easily readable
    And buttons should have clear text

  @visual
  Scenario: Product sorting visual feedback
    When I am on the products page
    And I select sort option "Price (high to low)"
    Then the sort dropdown should show the selected option
    And products should reorder with visual smoothness

  @visual
  Scenario: Error message styling
    When I logout
    And I am on the login page
    And I click the login button
    Then the error message should be clearly visible
    And the error should have distinctive styling
    And the error icon should be displayed

