Feature: Product Catalog
  As a customer
  I want to browse and view products
  So that I can find items I want to purchase

  Background:
    Given I am on the "login" page
    When I login as "valid_user"
    Then I should be logged in

  @smoke @products
  Scenario: View product catalog
    When I am on the products page
    Then I should see a list of products
    And each product should display a name, description, price, and image
    And I should see 6 products in total

  @products
  Scenario: View individual product details
    When I am on the products page
    And I click on product "Sauce Labs Backpack"
    Then I should see the product detail page
    And I should see the product name "Sauce Labs Backpack"
    And I should see the product price "$29.99"
    And I should see the product description
    And I should see a product image
    And I should see an "Add to cart" button

  @products
  Scenario: Navigate back from product details
    When I am on the products page
    And I click on product "Sauce Labs Backpack"
    And I click the "Back to products" button
    Then I should be on the products page
    And I should see all products

  @products
  Scenario: Product images are displayed
    When I am on the products page
    Then all product images should be visible
    And all product images should load successfully

  @products
  Scenario: Product information completeness
    When I am on the products page
    Then each product should have:
      | field       |
      | name        |
      | description |
      | price       |
      | image       |
      | add button  |

  @products
  Scenario Outline: View different product details
    When I am on the products page
    And I click on product "<product_name>"
    Then I should see the product name "<product_name>"
    And I should see a valid price
    And I should see the product description

    Examples:
      | product_name                      |
      | Sauce Labs Backpack               |
      | Sauce Labs Bike Light             |
      | Sauce Labs Bolt T-Shirt           |
      | Sauce Labs Fleece Jacket          |
      | Sauce Labs Onesie                 |
      | Test.allTheThings() T-Shirt (Red) |

  @products @visual
  Scenario: Product layout consistency
    When I am on the products page
    Then all products should have consistent layout
    And all product cards should be the same size
    And product information should be aligned properly

  @accessibility @products
  Scenario: Product images have alt text
    When I am on the products page
    Then all product images should have descriptive alt text

  @accessibility @products
  Scenario: Product links are keyboard accessible
    When I am on the products page
    Then I should be able to navigate products using keyboard
    And I should be able to activate product links using Enter key

