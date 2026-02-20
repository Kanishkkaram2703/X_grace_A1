# 🛍️ XGRACE E-COMMERCE WEBSITE - COMPLETE DOCUMENTATION

---

## 📌 TABLE OF CONTENTS
1. [Project Overview](#project-overview)
2. [What is Xgrace?](#what-is-xgrace)
3. [Technology Stack](#technology-stack)
4. [System Architecture](#system-architecture)
5. [Database Design](#database-design)
6. [Backend (Java Spring Boot)](#backend-java-spring-boot)
7. [Frontend (React + Vite)](#frontend-react--vite)
8. [All Features Implemented](#all-features-implemented)
9. [How Everything Works Together](#how-everything-works-together)
10. [How to Run/Start](#how-to-runstart)

---

## 📱 PROJECT OVERVIEW

**Xgrace** is a **modern, full-stack e-commerce website** that allows users to:
- Browse and purchase products
- Manage shopping carts
- Place orders
- Track order status
- Manage user accounts and addresses
- Admins can manage products, categories, orders, and users

It's built with a **3-tier architecture**:
1. **Frontend** (React + Vite) - What users see and interact with
2. **Backend API** (Java Spring Boot) - Server that handles business logic
3. **Database** (MySQL) - Stores all data (users, products, orders, etc.)

---

## ❓ WHAT IS XGRACE?

**Xgrace** is a complete **e-commerce shopping platform** similar to Amazon, Flipkart, or Myntra. It includes:

- **For Customers:**
  - Product browsing and searching by categories
  - Detailed product information with images
  - Shopping cart management
  - Order checkout and payment
  - Order history and tracking
  - User profile management
  - Address management
  - Wishlist functionality

- **For Admins:**
  - Dashboard with analytics
  - Product management (add, edit, delete)
  - Category management
  - Order management and status updates
  - User management

---

## 🏗️ TECHNOLOGY STACK

### BACKEND (Server)
| Technology | Purpose | Version |
|-----------|---------|---------|
| **Java** | Programming Language | 21 |
| **Spring Boot** | Web Framework | 3.5.10 |
| **Spring Security** | Authentication & Authorization | Latest |
| **JWT (JSON Web Tokens)** | Secure user authentication | 0.12.3 |
| **Spring Data JPA** | Database interaction | Latest |
| **Hibernate** | ORM (Object-Relational Mapping) | Latest |
| **Maven** | Build & Dependency Management | 3.9+ |
| **MySQL** | Database | 8+ |

### FRONTEND (What Users See)
| Technology | Purpose | Version |
|-----------|---------|---------|
| **React** | UI Framework | 19.2.0 |
| **Vite** | Build Tool (Fast compilation) | Latest |
| **React Router** | Page navigation | 7.13.0 |
| **Tailwind CSS** | Styling & UI Design | 4.1.18 |
| **ESLint** | Code quality checking | 9.39.1 |
| **Babel** | JavaScript compiler | Latest |

### DATABASE
| Technology | Purpose |
|-----------|---------|
| **MySQL** | Relational database to store all data |
| **SQL Scripts** | Database schema and initial data |

---

## 🏛️ SYSTEM ARCHITECTURE

```
┌─────────────────────────────────────────────────────────┐
│          WEB BROWSER (User's Computer)                  │
│  ┌───────────────────────────────────────────────────┐  │
│  │    FRONTEND (React + Vite)                        │  │
│  │  • Pages: Home, Products, Cart, Checkout, etc.   │  │
│  │  • Components: Header, Footer, ProductCard, etc. │  │
│  │  • Styling: Tailwind CSS                         │  │
│  └───────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
                          ↓
              (HTTP Requests via Fetch API)
                          ↓
┌─────────────────────────────────────────────────────────┐
│         SERVER (Java Spring Boot - Port 8080)           │
│  ┌───────────────────────────────────────────────────┐  │
│  │  REST API Controllers                             │  │
│  │  • AuthController - Login, Register              │  │
│  │  • ProductController - Products management       │  │
│  │  • CartController - Shopping cart operations     │  │
│  │  • OrderController - Order processing            │  │
│  │  • CategoryController - Categories management    │  │
│  │  • ProfileController - User profile              │  │
│  │  • AdminController - Admin operations            │  │
│  └───────────────────────────────────────────────────┘  │
│  ┌───────────────────────────────────────────────────┐  │
│  │  Business Logic (Services)                        │  │
│  │  • AuthService - User authentication             │  │
│  │  • ProductService - Product operations           │  │
│  │  • CartService - Cart management                 │  │
│  │  • OrderService - Order processing               │  │
│  │  • CategoryService - Category operations         │  │
│  └───────────────────────────────────────────────────┘  │
│  ┌───────────────────────────────────────────────────┐  │
│  │  Security & Config                               │  │
│  │  • JWT Authentication                            │  │
│  │  • Spring Security Configuration                 │  │
│  │  • CORS Configuration (cross-origin requests)    │  │
│  └───────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
                          ↓
              (SQL Queries via JDBC)
                          ↓
┌─────────────────────────────────────────────────────────┐
│         DATABASE (MySQL - Port 3306)                    │
│  ┌───────────────────────────────────────────────────┐  │
│  │  Database: ecommerce_db                          │  │
│  │  • users - Customer & Admin data                 │  │
│  │  • products - Product information               │  │
│  │  • categories - Product categories              │  │
│  │  • cart - Shopping carts                        │  │
│  │  • cart_items - Items in carts                  │  │
│  │  • orders - Customer orders                     │  │
│  │  • order_items - Items in orders                │  │
│  │  • payments - Payment information               │  │
│  │  • product_images - Product images              │  │
│  └───────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
```

---

## 💾 DATABASE DESIGN

### 9 Main Tables:

#### 1. **USERS** (Customer & Admin Accounts)
```
┌─────────────┬────────────────┐
│ Column      │ Type           │
├─────────────┼────────────────┤
│ id          │ BIGINT (Primary Key) │
│ email       │ VARCHAR (Unique) │
│ username    │ VARCHAR        │
│ password    │ VARCHAR (Encrypted) │
│ first_name  │ VARCHAR        │
│ last_name   │ VARCHAR        │
│ phone       │ VARCHAR        │
│ role        │ ENUM (CUSTOMER/ADMIN) │
│ created_at  │ TIMESTAMP      │
│ updated_at  │ TIMESTAMP      │
└─────────────┴────────────────┘
```

#### 2. **CATEGORIES** (Product Categories)
```
┌──────────────┬─────────┐
│ id           │ BIGINT  │
│ name         │ VARCHAR │
│ description  │ TEXT    │
│ parent_id    │ BIGINT  │ (for subcategories)
│ created_at   │ TIMESTAMP │
└──────────────┴─────────┘
```

#### 3. **PRODUCTS** (Products for Sale)
```
┌──────────────┬──────────┐
│ id           │ BIGINT   │
│ name         │ VARCHAR  │
│ description  │ TEXT     │
│ price        │ DECIMAL  │
│ stock        │ INT      │
│ category_id  │ BIGINT   │ (Foreign Key)
│ rating       │ FLOAT    │
│ discount     │ DECIMAL  │
│ created_at   │ TIMESTAMP│
└──────────────┴──────────┘
```

#### 4. **PRODUCT_IMAGES** (Multiple Images per Product)
```
┌──────────────┬──────────┐
│ id           │ BIGINT   │
│ product_id   │ BIGINT   │ (Foreign Key)
│ image_url    │ VARCHAR  │
│ alt_text     │ VARCHAR  │
│ created_at   │ TIMESTAMP│
└──────────────┴──────────┘
```

#### 5. **CART** (Shopping Cart per User)
```
┌──────────────┬──────────┐
│ id           │ BIGINT   │
│ user_id      │ BIGINT   │ (Foreign Key)
│ total_price  │ DECIMAL  │
│ created_at   │ TIMESTAMP│
│ updated_at   │ TIMESTAMP│
└──────────────┴──────────┘
```

#### 6. **CART_ITEMS** (Items Inside Cart)
```
┌──────────────┬──────────┐
│ id           │ BIGINT   │
│ cart_id      │ BIGINT   │ (Foreign Key)
│ product_id   │ BIGINT   │ (Foreign Key)
│ quantity     │ INT      │
│ unit_price   │ DECIMAL  │
│ created_at   │ TIMESTAMP│
└──────────────┴──────────┘
```

#### 7. **ORDERS** (Customer Orders)
```
┌──────────────┬──────────┐
│ id           │ BIGINT   │
│ user_id      │ BIGINT   │ (Foreign Key)
│ total_amount │ DECIMAL  │
│ status       │ ENUM     │ (PENDING/CONFIRMED/SHIPPED/DELIVERED)
│ delivery_address │ VARCHAR │
│ created_at   │ TIMESTAMP│
│ updated_at   │ TIMESTAMP│
└──────────────┴──────────┘
```

#### 8. **ORDER_ITEMS** (Items in Each Order)
```
┌──────────────┬──────────┐
│ id           │ BIGINT   │
│ order_id     │ BIGINT   │ (Foreign Key)
│ product_id   │ BIGINT   │ (Foreign Key)
│ quantity     │ INT      │
│ unit_price   │ DECIMAL  │
│ created_at   │ TIMESTAMP│
└──────────────┴──────────┘
```

#### 9. **PAYMENTS** (Payment Information)
```
┌──────────────┬──────────┐
│ id           │ BIGINT   │
│ order_id     │ BIGINT   │ (Foreign Key - Unique)
│ amount       │ DECIMAL  │
│ method       │ ENUM     │ (CREDIT_CARD/DEBIT_CARD/UPI/COD)
│ status       │ ENUM     │ (PENDING/SUCCESS/FAILED)
│ created_at   │ TIMESTAMP│
│ updated_at   │ TIMESTAMP│
└──────────────┴──────────┘
```

### Relationships:
```
User 1──→ ∞ Cart
User 1──→ ∞ Order
Cart 1──→ ∞ CartItem
CartItem ∞──→ 1 Product
Category 1──→ ∞ Product
Product 1──→ ∞ ProductImage
Product ∞──→ 1 Category
Order 1──→ ∞ OrderItem
OrderItem ∞──→ 1 Product
Order 1──→ 1 Payment
```

---

## 🔧 BACKEND (JAVA SPRING BOOT)

### Project Structure:
```
ecommerce-backend/
├── src/main/java/com/xgrace/ecommerce/
│   ├── EcommerceApplication.java        ← Main entry point
│   ├── config/
│   │   ├── CorsConfig.java              ← Allow frontend requests
│   │   ├── DataSeeder.java              ← Initialize sample data
│   │   ├── JwtConfig.java               ← JWT configuration
│   │   └── SecurityConfig.java          ← Security setup
│   │
│   ├── entity/                          ← Database models (13 files)
│   │   ├── User.java
│   │   ├── Product.java
│   │   ├── Category.java
│   │   ├── Cart.java
│   │   ├── CartItem.java
│   │   ├── Order.java
│   │   ├── OrderItem.java
│   │   ├── ProductImage.java
│   │   ├── Payment.java
│   │   ├── Role.java
│   │   ├── OrderStatus.java
│   │   ├── PaymentMethod.java
│   │   └── PaymentStatus.java
│   │
│   ├── repository/                      ← Database access (9 interfaces)
│   │   ├── UserRepository.java
│   │   ├── ProductRepository.java
│   │   ├── CategoryRepository.java
│   │   ├── CartRepository.java
│   │   ├── CartItemRepository.java
│   │   ├── OrderRepository.java
│   │   ├── OrderItemRepository.java
│   │   ├── ProductImageRepository.java
│   │   └── PaymentRepository.java
│   │
│   ├── service/                         ← Business logic (5 files)
│   │   ├── AuthService.java             ← Login/Register logic
│   │   ├── ProductService.java          ← Product operations
│   │   ├── CategoryService.java         ← Category operations
│   │   ├── CartService.java             ← Cart management
│   │   └── OrderService.java            ← Order processing
│   │
│   ├── controller/                      ← REST API Endpoints (9 files)
│   │   ├── AuthController.java          ← Auth endpoints
│   │   ├── ProductController.java       ← Product APIs
│   │   ├── CategoryController.java      ← Category APIs
│   │   ├── CartController.java          ← Cart APIs
│   │   ├── OrderController.java         ← Order APIs
│   │   ├── ProfileController.java       ← User profile APIs
│   │   ├── AdminController.java         ← Admin endpoints
│   │   ├── ContactController.java       ← Contact form
│   │   └── HomeController.java          ← Home page
│   │
│   ├── dto/                             ← Data Transfer Objects
│   │   ├── request/                     ← Request payloads
│   │   │   ├── LoginRequest.java
│   │   │   ├── RegisterRequest.java
│   │   │   └── ...
│   │   └── response/                    ← Response payloads
│   │       ├── ApiResponse.java
│   │       ├── UserResponse.java
│   │       └── ...
│   │
│   └── exception/                       ← Error handling
│       ├── GlobalExceptionHandler.java
│       ├── ResourceNotFoundException.java
│       └── ...
│
├── src/main/resources/
│   └── application.properties           ← Database config, JWT settings
│
├── pom.xml                              ← Maven dependencies
├── STARTUP_GUIDE.md
└── README.md
```

### Controllers & API Endpoints:

#### **AuthController** - User Authentication
```
POST   /api/auth/register         → Create new account
POST   /api/auth/login            → Login user
POST   /api/auth/logout           → Logout user
```

#### **ProductController** - Product Management
```
GET    /api/products              → Get all products with pagination
GET    /api/products/admin/all    → Get all products (admin)
GET    /api/products/{productId}  → Get single product details
POST   /api/products              → Create new product (admin)
PUT    /api/products/{productId}  → Update product (admin)
DELETE /api/products/{productId}  → Delete product (admin)
POST   /api/products/{id}/images  → Add product images
DELETE /api/products/{id}/images/{imageId} → Delete image
```

#### **CategoryController** - Category Management
```
GET    /api/categories            → Get all categories
GET    /api/categories/{id}       → Get category details
POST   /api/categories            → Create category (admin)
PUT    /api/categories/{id}       → Update category (admin)
DELETE /api/categories/{id}       → Delete category (admin)
```

#### **CartController** - Shopping Cart
```
GET    /api/cart                  → Get user's cart
POST   /api/cart/items            → Add item to cart
PUT    /api/cart/items/{itemId}   → Update cart item quantity
DELETE /api/cart/items/{itemId}   → Remove item from cart
DELETE /api/cart                  → Clear entire cart
```

#### **OrderController** - Order Processing
```
GET    /api/orders                → Get user's orders
GET    /api/orders/{orderId}      → Get order details
GET    /api/orders/admin/all      → Get all orders (admin)
POST   /api/orders/checkout       → Create new order
POST   /api/orders/{id}/cancel    → Cancel order
PUT    /api/orders/{id}/status    → Update order status (admin)
```

#### **ProfileController** - User Profile
```
GET    /api/profile               → Get current user profile
PUT    /api/profile               → Update user profile
```

#### **AdminController** - Admin Operations
```
GET    /api/admin/users           → Get all users (admin)
GET    /api/admin/stats           → Get dashboard statistics
PUT    /api/admin/users/{id}/role → Change user role
```

#### **ContactController** - Contact Form
```
POST   /api/contact               → Submit contact message
```

### Key Features in Backend:

✅ **User Authentication**
- Register new users
- Login with email/password
- JWT token generation (valid for 24 hours)
- Password hashing & security

✅ **Product Management**
- CRUD operations (Create, Read, Update, Delete)
- Product images support
- Category filtering
- Stock management
- Ratings and discounts

✅ **Shopping Cart**
- Add/remove items
- Update quantities
- Persistent storage per user
- Cart total calculation

✅ **Order Processing**
- Order creation from cart
- Order status tracking (PENDING → CONFIRMED → SHIPPED → DELIVERED)
- Payment information
- Order history

✅ **Admin Dashboard**
- User management
- Product management
- Order management
- Statistics & analytics

✅ **Security**
- JWT token-based authentication
- Spring Security integration
- CORS (Cross-Origin Resource Sharing) for frontend
- Role-based access (CUSTOMER vs ADMIN)
- Password encryption

---

## ⚛️ FRONTEND (REACT + VITE)

### Project Structure:
```
my-project/
├── src/
│   ├── App.jsx                  ← Main application component
│   ├── App.css                  ← Global styles
│   ├── main.jsx                 ← React entry point
│   ├── index.css                ← Base styles
│   │
│   ├── pages/                   ← Full page components (20+ pages)
│   │   ├── HomePage.jsx         ← Product listing & home
│   │   ├── ProductDetailPage.jsx ← Single product view
│   │   ├── CartPage.jsx         ← Shopping cart display
│   │   ├── CheckoutPage.jsx     ← Checkout process
│   │   ├── LoginPage.jsx        ← User login
│   │   ├── RegisterPage.jsx     ← User registration
│   │   ├── ProfilePage.jsx      ← User profile
│   │   ├── OrdersPage.jsx       ← Order history
│   │   ├── WishlistPage.jsx     ← Wishlist feature
│   │   ├── AddressesPage.jsx    ← Address management
│   │   ├── CategoriesPage.jsx   ← Browse by category
│   │   ├── DealsPage.jsx        ← Special deals
│   │   ├── NewArrivalsPage.jsx  ← New products
│   │   ├── DeliveryPage.jsx     ← Delivery info
│   │   ├── OrderConfirmationPage.jsx ← After purchase
│   │   ├── DashboardPage.jsx    ← User dashboard
│   │   ├── AboutPage.jsx        ← About company
│   │   ├── ContactPage.jsx      ← Contact form
│   │   └── admin/               ← Admin pages
│   │       ├── AdminDashboard.jsx     ← Admin overview
│   │       ├── AdminProductsPage.jsx  ← Manage products
│   │       ├── AdminCategoriesPage.jsx ← Manage categories
│   │       ├── AdminOrdersPage.jsx    ← Manage orders
│   │       ├── AdminUsersPage.jsx     ← Manage users
│   │       └── AdminProductForm.jsx   ← Add/Edit products
│   │
│   ├── components/              ← Reusable UI components (16 files)
│   │   ├── Header.jsx           ← Top navigation bar
│   │   ├── Footer.jsx           ← Bottom footer
│   │   ├── ProductCard.jsx      ← Product display card
│   │   ├── ProductSkeleton.jsx  ← Loading placeholder
│   │   ├── Button.jsx           ← Reusable button
│   │   ├── Input.jsx            ← Form input field
│   │   ├── Modal.jsx            ← Dialog/popup
│   │   ├── Card.jsx             ← Generic card container
│   │   ├── Badge.jsx            ← Label/badge
│   │   ├── Checkbox.jsx         ← Checkbox input
│   │   ├── Breadcrumb.jsx       ← Navigation breadcrumb
│   │   ├── FilterBar.jsx        ← Product filter
│   │   ├── QuantitySelector.jsx ← Quantity chooser
│   │   ├── StarRating.jsx       ← Rating display
│   │   ├── ColorSwatch.jsx      ← Color picker
│   │   └── ScrollReveal.jsx     ← Scroll animation
│   │
│   ├── services/
│   │   └── api.js               ← Centralized API communication
│   │       • All API calls to backend
│   │       • Authentication headers
│   │       • Error handling
│   │
│   ├── utils/
│   │   ├── auth.js              ← Authentication helpers
│   │   └── fallbackImage.js     ← Image handling
│   │
│   └── assets/                  ← Images, fonts, media
│
├── public/                      ← Static files
├── vite.config.js              ← Vite build configuration
├── package.json                ← Dependencies
├── eslint.config.js            ← Code quality rules
└── index.html                  ← HTML entry point
```

### All Pages & Their Features:

#### **Customer Pages:**

1. **HomePage** - Landing page with featured products
2. **ProductListPage** - Browse all products with filters
3. **ProductDetailPage** - Detailed view of a single product
4. **CartPage** - View & manage shopping cart
5. **CheckoutPage** - Complete purchase process
6. **OrderConfirmationPage** - Purchase confirmation
7. **OrdersPage** - View order history
8. **LoginPage** - User login
9. **RegisterPage** - Create new account
10. **ProfilePage** - User account settings
11. **AddressesPage** - Manage delivery addresses
12. **WishlistPage** - Saved favorite items
13. **CategoriesPage** - Browse by product categories
14. **DealsPage** - See special offers
15. **NewArrivalsPage** - Latest products
16. **DeliveryPage** - Shipping information
17. **DashboardPage** - User personal dashboard
18. **AboutPage** - About the company
19. **ContactPage** - Send inquiry/feedback

#### **Admin Pages:**

1. **AdminDashboard** - Statistics & overview
2. **AdminProductsPage** - Manage all products
3. **AdminCategoriesPage** - Manage categories
4. **AdminOrdersPage** - View & manage orders
5. **AdminUsersPage** - Manage user accounts
6. **AdminProductForm** - Add/edit products

### UI Components:

Each component is **reusable** and **styled with Tailwind CSS**:

- **Header** - Navigation bar with search & user menu
- **Footer** - Site footer with links
- **ProductCard** - Displays product in grid format
- **ProductSkeleton** - Loading animation
- **Button** - Consistent button styling
- **Input** - Form input fields
- **Modal** - Popup dialogs
- **Card** - Generic card container
- **Badge** - Small labels/tags
- **Checkbox** - Selection input
- **Breadcrumb** - Navigation path
- **FilterBar** - Product filtering options
- **QuantitySelector** - Plus/minus quantity picker
- **StarRating** - 5-star rating display
- **ColorSwatch** - Color selection
- **ScrollReveal** - Animations on scroll

### Central API Service (`api.js`):

All frontend-to-backend communication goes through **one file** for consistency:

```javascript
// Authentication
Login(email, password)
Register(userData)
GetUserProfile()
UpdateProfile(userData)

// Products
GetAllProducts(filters)
GetProductById(id)
SearchProducts(query)

// Cart
GetCart()
AddToCart(productId, quantity)
UpdateCartItem(itemId, quantity)
RemoveFromCart(itemId)
ClearCart()

// Orders
CreateOrder(cartData)
GetOrders()
GetOrderById(orderId)
CancelOrder(orderId)

// Categories
GetCategories()
GetProductsByCategory(categoryId)

// Admin
GetAllUsers()
GetAllOrders()
UpdateOrderStatus(orderId, status)
```

### Styling:

- **Tailwind CSS 4.1.18** - Utility-first CSS framework
- **Responsive Design** - Works on mobile, tablet, desktop
- **Dark Mode Support** - Theme switching capability
- **Custom Components** - Pre-styled reusable elements

---

## 💡 ALL FEATURES IMPLEMENTED

### ✅ USER FEATURES:

**Authentication & Account:**
- ✓ User registration (sign up)
- ✓ User login with JWT
- ✓ Password security
- ✓ User profile management
- ✓ Logout functionality

**Shopping:**
- ✓ Browse products by category
- ✓ Product search & filtering
- ✓ Product details with images
- ✓ Add items to cart
- ✓ View shopping cart
- ✓ Update quantities in cart
- ✓ Remove items from cart
- ✓ Clear cart

**Orders & Checkout:**
- ✓ Checkout process
- ✓ Order creation from cart
- ✓ Select payment method
- ✓ Order confirmation
- ✓ View order history
- ✓ Track order status
- ✓ Cancel orders

**Additional Features:**
- ✓ Wishlist/Favorites
- ✓ Product ratings & reviews
- ✓ Multiple delivery addresses
- ✓ Deals & discounts
- ✓ New arrivals section
- ✓ Contact form
- ✓ User dashboard

### ✅ ADMIN FEATURES:

**Product Management:**
- ✓ Add new products
- ✓ Edit existing products
- ✓ Delete products
- ✓ Upload product images
- ✓ Manage stock levels
- ✓ Set prices & discounts

**Category Management:**
- ✓ Create categories
- ✓ Edit categories
- ✓ Delete categories
- ✓ Hierarchical categories (parent/child)

**Order Management:**
- ✓ View all orders
- ✓ Update order status
- ✓ Track shipments
- ✓ Cancel orders

**User Management:**
- ✓ View all users
- ✓ Manage user roles
- ✓ Deactivate accounts

**Dashboard & Analytics:**
- ✓ View statistics
- ✓ Revenue reports
- ✓ User analytics
- ✓ Product performance

### ✅ TECHNICAL FEATURES:

**Security:**
- ✓ JWT authentication (24-hour tokens)
- ✓ Password encryption
- ✓ CORS configured
- ✓ Role-based access control
- ✓ Protected API endpoints

**Performance:**
- ✓ Pagination (list items) - show 10-20 per page
- ✓ Lazy loading (images load as needed)
- ✓ Caching
- ✓ Optimized database queries

**Quality:**
- ✓ Error handling & validation
- ✓ Global exception handling
- ✓ Consistent API responses
- ✓ Code documentation
- ✓ ESLint code quality checks

**Responsive Design:**
- ✓ Mobile-friendly
- ✓ Tablet optimized
- ✓ Desktop view
- ✓ All screen sizes

---

## 🔌 HOW EVERYTHING WORKS TOGETHER

### **Scenario 1: User Browsing Products**

```
1. User opens homepage in browser
   ↓
2. React loads and calls API: GET /api/products
   ↓
3. Spring Boot backend receives request
   ↓
4. ProductController calls ProductService
   ↓
5. ProductService uses ProductRepository to query database
   ↓
6. MySQL returns product list with images & categories
   ↓
7. Backend returns JSON response: {success: true, data: [...products...]}
   ↓
8. React renders ProductCard components on screen
   ↓
9. User sees styled product cards with images, prices, ratings
```

### **Scenario 2: User Logging In**

```
1. User enters email & password in LoginPage form
   ↓
2. React calls API: POST /api/auth/login {email, password}
   ↓
3. AuthController receives request
   ↓
4. AuthService queries database for user
   ↓
5. AuthService verifies password (encrypted check)
   ↓
6. AuthService generates JWT token: "eyJhbGc..."
   ↓
7. Backend returns: {success: true, token: "...", user: {...}}
   ↓
8. React stores token in localStorage
   ↓
9. React adds Authorization header to future requests
   ↓
10. User is logged in! 🎉
```

### **Scenario 3: Adding Item to Cart**

```
1. User clicks "Add to Cart" button on ProductCard
   ↓
2. React calls API: POST /api/cart/items
   {productId: 5, quantity: 2}
   with Authorization header: "Bearer JWT_TOKEN"
   ↓
3. Spring Security verifies JWT token is valid
   ↓
4. CartController extracts current user from token
   ↓
5. CartService gets user's cart (or creates if new)
   ↓
6. CartService checks product exists & has stock
   ↓
7. CartService adds CartItem to cart
   ↓
8. CartItemRepository saves to database
   ↓
9. Backend calculates new cart total price
   ↓
10. Returns updated cart: {id: 1, items: [...], totalPrice: 599.99}
   ↓
11. React updates shopping cart display
   ↓
12. Shows success message "Added to cart!"
```

### **Scenario 4: Placing an Order**

```
1. User clicks "Place Order" on CheckoutPage
   ↓
2. React calls API: POST /api/orders/checkout
   {paymentMethod: "CREDIT_CARD", deliveryAddress: "..."}
   ↓
3. OrderController receives request (user authenticated via JWT)
   ↓
4. OrderService gets user's cart
   ↓
5. OrderService validates all items exist & are in stock
   ↓
6. OrderService creates Order record
   ↓
7. For each cart item:
     - Creates OrderItem
     - Reduces product stock
   ↓
8. Creates Payment record
   ↓
9. Clears user's cart
   ↓
10. Database saves: Order + OrderItems + Payment
   ↓
11. Backend returns: {success: true, orderId: 234, message: "Order placed!"}
   ↓
12. React navigates to OrderConfirmationPage
   ↓
13. Shows: "Your order #234 is confirmed!"
   ↓
14. User can view order in OrdersPage with status tracking
```

### **Scenario 5: Admin Managing Products**

```
1. Admin logs in (has ADMIN role)
   ↓
2. Admin navigates to AdminProductsPage
   ↓
3. React calls API: GET /api/products/admin/all
   with JWT token (admin role verified by Spring Security)
   ↓
4. BackendReturns all products (even out of stock)
   ↓
5. Admin clicks "Edit" on a product
   ↓
6. Form loads current product data
   ↓
7. Admin updates price, description, stock
   ↓
8. Clicks "Save" → React calls: PUT /api/products/5
   {name: "...", price: 499.99, stock: 50, ...}
   ↓
9. ProductController validates data
   ↓
10. ProductService updates product & saves to database
   ↓
11. ProductRepository updates product record
   ↓
12. Backend returns: {success: true, message: "Product updated!"}
   ↓
13. React refreshes product list
   ↓
14. Admin sees "Product updated successfully!"
```

---

## 🚀 HOW TO RUN/START

### Prerequisites:
- Java 21 installed
- MySQL 8+ running
- Node.js 16+ installed
- Git installed

### **STEP 1: Setup Database**

```bash
# 1. Open MySQL client or MySQL Workbench
# 2. Create database:
CREATE DATABASE ecommerce_db;

# 3. Navigate to ecommerce-database folder
cd ecommerce-database

# 4. Run all SQL files to create tables:
# Execute in this order:
# - schema/users.sql
# - schema/categories.sql
# - schema/products.sql
# - schema/product_images.sql
# - schema/cart.sql
# - schema/cart_items.sql
# - schema/orders.sql
# - schema/order_items.sql
# - schema/payments.sql
# - insert_categories.sql (sample data)
```

### **STEP 2: Start Backend (Spring Boot)**

```bash
# Open terminal in ecommerce-backend folder
cd ecommerce-backend

# Option A: Using Maven Wrapper (Windows)
mvnw.cmd spring-boot:run

# Option B: Using batch file (Windows)
start-backend.bat

# Option C: Using Maven globally
mvn spring-boot:run

# Server starts at: http://localhost:8080
# Test it: http://localhost:8080/api/health
# Should see: {"success": true, "message": "Backend is running!"}
```

### **STEP 3: Start Frontend (React + Vite)**

```bash
# Open new terminal in my-project folder
cd my-project

# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# Frontend starts at: http://localhost:5173
# Open in browser and start shopping!

# To build for production:
npm run build
```

### **Testing the Application:**

#### Test as Customer:
1. Go to http://localhost:5173
2. Click "Register" → Create account
3. Login with your email/password
4. Browse products
5. Add items to cart
6. Proceed to checkout
7. Place order
8. View order history

#### Test as Admin:
1. Go to http://localhost:5173
2. Login with admin account (created in database)
3. Navigate to /admin
4. Manage products, categories, orders, users

---

## 📊 Summary of What Was Built:

| Aspect | Count | Details |
|--------|-------|---------|
| **Database Tables** | 9 | users, products, categories, cart, orders, payments, etc. |
| **Backend Controllers** | 9 | Auth, Product, Category, Cart, Order, Profile, Admin, Contact, Home |
| **Backend Services** | 5 | Auth, Product, Category, Cart, Order |
| **API Endpoints** | 40+ | RESTful endpoints for all operations |
| **Frontend Pages** | 20+ | User pages + admin pages |
| **React Components** | 16+ | Reusable UI components |
| **Security Features** | 5+ | JWT, encryption, CORS, roles, validation |
| **Frontend+Backend Languages** | 3 | React/JavaScript, Java, SQL |
| **CSS Framework** | 1 | Tailwind CSS |

---

## 🎯 Key Technologies Used:

### Backend Stack:
- Java 21
- Spring Boot 3.5.10
- Spring Security
- JWT Tokens
- Spring Data JPA
- Hibernate ORM
- MySQL 8+
- Maven

### Frontend Stack:
- React 19.2.0
- Vite (Build tool)
- Tailwind CSS 4.1.18
- React Router 7.13.0
- ESLint (Code quality)

### Database:
- MySQL 8+
- SQL for schema & queries

---

## 📈 Flow Diagram:

```
[USER BROWSER]
     ↓
[React App - Port 5173]
     ↓ (HTTP Requests)
[Spring Boot API - Port 8080]
     ↓
[Database - MySQL Port 3306]
```

Everything works together to create a complete e-commerce experience! 🛍️

---

**Created:** February 20, 2026  
**Project:** Xgrace E-Commerce Platform  
**Version:** 1.0.0

