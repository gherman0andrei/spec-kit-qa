# Data Model

## Overview
This document defines the data structures, entities, and relationships for the SauceDemo test automation suite.

---

## Core Entities

### 1. User Entity

**Purpose**: Represents test user accounts with different behaviors

```typescript
interface User {
  username: string;
  password: string;
  canLogin: boolean;
  userType: 'standard' | 'locked' | 'problem' | 'performance_glitch' | 'error' | 'visual';
  expectedBehavior: string;
  issues?: string[];
  expectedError?: string;
}
```

**Attributes**:
- `username`: Unique identifier for login
- `password`: Authentication credential
- `canLogin`: Boolean indicating if user can successfully authenticate
- `userType`: Category of user behavior
- `expectedBehavior`: Description of expected system behavior for this user
- `issues`: Array of known issues for this user type (optional)
- `expectedError`: Expected error message if login fails (optional)

**Validation Rules**:
- Username is required (non-empty)
- Password is required (non-empty)
- If canLogin is false, expectedError must be provided

**State Transitions**:
```
Not Authenticated → Authenticated (successful login)
Authenticated → Not Authenticated (logout)
Not Authenticated → Locked (failed login with locked_user)
```

**Examples**:
```typescript
{
  username: 'standard_user',
  password: 'secret_sauce',
  canLogin: true,
  userType: 'standard',
  expectedBehavior: 'normal'
}

{
  username: 'locked_out_user',
  password: 'secret_sauce',
  canLogin: false,
  userType: 'locked',
  expectedBehavior: 'locked_account',
  expectedError: 'Epic sadface: Sorry, this user has been locked out'
}
```

---

### 2. Product Entity

**Purpose**: Represents items in the product catalog

```typescript
interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  priceDisplay: string;
  image: string;
  selector: string;
  addToCartSelector: string;
  removeSelector: string;
}
```

**Attributes**:
- `id`: Unique product identifier (0-5)
- `name`: Display name of the product
- `description`: Product description text
- `price`: Numeric price value
- `priceDisplay`: Formatted price string (e.g., "$29.99")
- `image`: Image URL or path
- `selector`: CSS selector for product title link
- `addToCartSelector`: Selector for "Add to cart" button
- `removeSelector`: Selector for "Remove" button

**Validation Rules**:
- ID must be unique (0-5 for SauceDemo)
- Name is required
- Price must be positive number
- All selectors must use data-test attributes

**Relationships**:
- Product → CartItem (1:N) - A product can appear in multiple carts
- Product → OrderItem (1:N) - A product can be in multiple orders

**Examples**:
```typescript
{
  id: 4,
  name: 'Sauce Labs Backpack',
  description: 'carry.allTheThings() with the sleek, streamlined Sly Pack...',
  price: 29.99,
  priceDisplay: '$29.99',
  image: '/static/media/sauce-backpack-1200x1500.jpg',
  selector: '[data-test="item-4-title-link"]',
  addToCartSelector: '[data-test="add-to-cart-sauce-labs-backpack"]',
  removeSelector: '[data-test="remove-sauce-labs-backpack"]'
}
```

---

### 3. Cart Entity

**Purpose**: Represents shopping cart state

```typescript
interface Cart {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  tax: number;
  total: number;
}

interface CartItem {
  product: Product;
  quantity: number;
  lineTotal: number;
}
```

**Attributes (Cart)**:
- `items`: Array of cart items
- `itemCount`: Total number of items in cart
- `subtotal`: Sum of all line totals
- `tax`: Calculated tax amount (8%)
- `total`: Subtotal + Tax

**Attributes (CartItem)**:
- `product`: Reference to Product entity
- `quantity`: Number of units (always 1 in SauceDemo)
- `lineTotal`: product.price * quantity

**Validation Rules**:
- Quantity must be >= 1
- Line total must equal product.price * quantity
- Tax must be calculated as subtotal * 0.08 (rounded to 2 decimals)
- Total must equal subtotal + tax

**State Transitions**:
```
Empty → Has Items (add first product)
Has Items → Has Items (add/remove products)
Has Items → Empty (remove all products OR complete order)
Has Items → Checkout (proceed to checkout)
```

**Calculations**:
```typescript
// Subtotal
subtotal = items.reduce((sum, item) => sum + item.lineTotal, 0)

// Tax (8% rate)
tax = parseFloat((subtotal * 0.08).toFixed(2))

// Total
total = parseFloat((subtotal + tax).toFixed(2))
```

---

### 4. Page Entity

**Purpose**: Represents application pages with metadata

```typescript
interface Page {
  name: string;
  path: string;
  title: string;
  loadIndicator: string;
  requiresAuth: boolean;
}
```

**Attributes**:
- `name`: Friendly name for the page (e.g., "login", "products")
- `path`: URL path relative to base URL
- `title`: Expected page title
- `loadIndicator`: Selector to wait for to confirm page loaded
- `requiresAuth`: Whether user must be authenticated to access

**Validation Rules**:
- Name must be unique
- Path must start with '/'
- Load indicator must be valid selector

**Examples**:
```typescript
{
  name: 'login',
  path: '/',
  title: 'Swag Labs',
  loadIndicator: '[data-test="username"]',
  requiresAuth: false
}

{
  name: 'products',
  path: '/inventory.html',
  title: 'Swag Labs',
  loadIndicator: '[data-test="inventory-container"]',
  requiresAuth: true
}
```

---

### 5. Element Entity

**Purpose**: Represents UI elements with metadata

```typescript
interface Element {
  name: string;
  selector: string;
  description: string;
  type?: 'button' | 'input' | 'link' | 'dropdown' | 'text';
}
```

**Attributes**:
- `name`: Friendly name for step definition usage
- `selector`: CSS selector (preferably data-test attribute)
- `description`: Human-readable description
- `type`: Element type for validation (optional)

---

### 6. Checkout Entity

**Purpose**: Represents checkout process data

```typescript
interface CheckoutInfo {
  firstName: string;
  lastName: string;
  postalCode: string;
}

interface CheckoutSummary {
  items: CartItem[];
  paymentInfo: string;
  shippingInfo: string;
  itemTotal: number;
  tax: number;
  total: number;
}

interface Order {
  id: string;
  items: CartItem[];
  checkoutInfo: CheckoutInfo;
  summary: CheckoutSummary;
  status: 'pending' | 'complete';
  completedAt?: Date;
}
```

**Validation Rules (CheckoutInfo)**:
- First name is required (non-empty)
- Last name is required (non-empty)
- Postal code is required (non-empty)

**State Transitions**:
```
Cart → Checkout Step 1 (click checkout)
Checkout Step 1 → Checkout Step 2 (submit valid info)
Checkout Step 2 → Order Complete (click finish)
```

---

### 7. Sort Option Entity

**Purpose**: Represents product sorting options

```typescript
interface SortOption {
  name: string;
  value: string;
  direction: 'asc' | 'desc';
  field: 'name' | 'price';
}
```

**Attributes**:
- `name`: Display name (e.g., "Name (A to Z)")
- `value`: HTML select value attribute
- `direction`: Sort direction
- `field`: Which product field to sort by

**Examples**:
```typescript
{
  name: 'Name (A to Z)',
  value: 'az',
  direction: 'asc',
  field: 'name'
}

{
  name: 'Price (high to low)',
  value: 'hilo',
  direction: 'desc',
  field: 'price'
}
```

---

### 8. Menu Item Entity

**Purpose**: Represents navigation menu items

```typescript
interface MenuItem {
  name: string;
  selector: string;
  action: 'navigate' | 'reset' | 'logout';
  targetUrl?: string;
}
```

**Attributes**:
- `name`: Display text (e.g., "All Items", "Logout")
- `selector`: CSS selector for the menu item
- `action`: What happens when clicked
- `targetUrl`: URL for navigate actions (optional)

---

### 9. Error Message Entity

**Purpose**: Represents error/success messages

```typescript
interface Message {
  key: string;
  text: string;
  type: 'error' | 'success' | 'info' | 'warning';
  selector: string;
}
```

**Attributes**:
- `key`: Unique identifier for message mapping
- `text`: Expected message text
- `type`: Message severity/category
- `selector`: CSS selector where message appears

---

## Entity Relationships

```
User (1) ─────── (N) Session
User (1) ─────── (N) Order

Product (1) ──── (N) CartItem
Product (1) ──── (N) OrderItem

Cart (1) ──────── (N) CartItem
Cart (1) ──────── (0..1) Order

Order (1) ─────── (N) OrderItem
Order (1) ─────── (1) CheckoutInfo
Order (1) ─────── (1) CheckoutSummary

Page (1) ──────── (N) Element
```

---

## Data Flow

### Add to Cart Flow
```
1. User clicks "Add to cart" on Product
2. Product → CartItem created
3. CartItem added to Cart.items
4. Cart.itemCount incremented
5. Cart.subtotal recalculated
6. UI updates cart badge
```

### Checkout Flow
```
1. User clicks "Checkout" from Cart
2. Navigate to Checkout Step 1
3. User submits CheckoutInfo
4. Navigate to Checkout Step 2
5. System creates CheckoutSummary from Cart
6. User clicks "Finish"
7. Order entity created
8. Cart cleared
9. Navigate to Order Complete page
```

### Sort Flow
```
1. User selects SortOption from dropdown
2. System retrieves all Products
3. Products sorted by SortOption.field and SortOption.direction
4. UI re-renders with sorted products
```

---

## Data Validation Matrix

| Entity | Required Fields | Format Validation | Business Rules |
|--------|----------------|-------------------|----------------|
| User | username, password | Non-empty strings | Unique username |
| Product | id, name, price | ID: 0-5, Price: > 0 | Unique ID and name |
| Cart | items | Array | Quantity >= 1 |
| CheckoutInfo | firstName, lastName, postalCode | Non-empty | All required |
| Order | items, checkoutInfo | Valid nested entities | Items not empty |
| SortOption | name, value, field | Enum values | Valid field name |

---

## Test Data Mapping Structure

```typescript
export const testDataMapping = {
  users: {
    valid_user: User,
    locked_user: User,
    problem_user: User,
    // ... all user types
  },
  products: {
    'Sauce Labs Backpack': Product,
    'Sauce Labs Bike Light': Product,
    // ... all products
  },
  pages: {
    login: Page,
    products: Page,
    cart: Page,
    // ... all pages
  },
  elements: {
    username: Element,
    password: Element,
    login: Element,
    // ... all elements
  },
  messages: {
    error_account_locked: Message,
    error_username_required: Message,
    // ... all messages
  },
  sortOptions: {
    'Name (A to Z)': SortOption,
    // ... all sort options
  },
  menuItems: {
    'All Items': MenuItem,
    'Logout': MenuItem,
    // ... all menu items
  },
};
```

---

## Data Access Patterns

### Pattern 1: Resolve by Key
```typescript
// In step definitions
const user = this.resolveData<User>('valid_user', 'users');
const product = this.resolveData<Product>('Sauce Labs Backpack', 'products');
```

### Pattern 2: Dynamic Resolution
```typescript
// Generic step with parameter
When('I login as {string}', async function(userKey: string) {
  const user = this.resolveData<User>(userKey, 'users');
  await loginPage.login(user.username, user.password);
});
```

### Pattern 3: Nested Data
```typescript
// Access nested properties
const productName = testDataMapping.products['Sauce Labs Backpack'].name;
const addButton = testDataMapping.products['Sauce Labs Backpack'].addToCartSelector;
```

---

## Immutability Rules

### Immutable Data
- Product catalog (fixed 6 products)
- User credentials (predefined users)
- Page paths and titles
- Element selectors

### Mutable Data
- Cart contents (changes during test)
- Cart calculations (recalculated on change)
- Sort order (changes based on user selection)
- Session state (login/logout)

---

**Document Status**: ✅ COMPLETE
**Last Updated**: January 11, 2025
**Related**: IMPLEMENTATION_PLAN.md, research.md

