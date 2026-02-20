# 🏗️ XGRACE ARCHITECTURE & FLOW DIAGRAMS

---

## System Architecture Diagram

```
┌───────────────────────────────────────────────────────────────────────┐
│                          USER TIER                                     │
│  ┌──────────────────────────────────────────────────────────────────┐ │
│  │  Web Browser (Chrome, Firefox, Safari, Edge)                     │ │
│  │  User Agent: Desktop/Mobile/Tablet                              │ │
│  └──────────────────────────────────────────────────────────────────┘ │
└───────────────────────────────────────────────────────────────────────┘
                          ↓ ↑
                 HTTP/HTTPS (Port 80/443)
                          ↓ ↑
┌───────────────────────────────────────────────────────────────────────┐
│                    PRESENTATION TIER (Frontend)                        │
│                    Port: 5173 (Development)                           │
│                                                                        │
│  ┌─────────────────────────────────────────────────────────────────┐ │
│  │  React Application                                              │ │
│  │  ├── App.jsx (Main Component)                                   │ │
│  │  └── Router                                                     │ │
│  │      ├── /home → HomePage.jsx                                   │ │
│  │      ├── /products → ProductListPage.jsx                        │ │
│  │      ├── /products/:id → ProductDetailPage.jsx                  │ │
│  │      ├── /cart → CartPage.jsx                                   │ │
│  │      ├── /checkout → CheckoutPage.jsx                           │ │
│  │      ├── /orders → OrdersPage.jsx                               │ │
│  │      ├── /login → LoginPage.jsx                                 │ │
│  │      ├── /register → RegisterPage.jsx                           │ │
│  │      ├── /profile → ProfilePage.jsx                             │ │
│  │      ├── /admin/* → AdminPages                                  │ │
│  │      └── ... (20+ routes)                                       │ │
│  │                                                                  │ │
│  ├─ UI Components (Reusable)                                       │ │
│  │  ├── Header.jsx                                                 │ │
│  │  ├── Footer.jsx                                                 │ │
│  │  ├── ProductCard.jsx                                            │ │
│  │  ├── Button.jsx                                                 │ │
│  │  ├── Modal.jsx                                                  │ │
│  │  ├── Input.jsx                                                  │ │
│  │  └── ... (16+ components)                                       │ │
│  │                                                                  │ │
│  ├─ State Management                                               │ │
│  │  ├── localStorage (user token, user object)                    │ │
│  │  └── React Context (global state)                              │ │
│  │                                                                  │ │
│  └─ Services                                                       │ │
│     └── api.js (Centralized API calls)                            │ │
│        ├── Authentication (login, register, logout)                │ │
│        ├── Products (get, search, filter)                          │ │
│        ├── Cart (add, remove, update)                              │ │
│        ├── Orders (create, view, cancel)                           │ │
│        ├── Categories (get all, get by id)                         │ │
│        └── Admin services                                          │ │
│                                                                    │ │
│  Styling:                                                          │ │
│  └── Tailwind CSS 4.1.18                                          │ │
│      ├── Responsive design (mobile/tablet/desktop)                │ │
│      ├── Dark/Light theme support                                 │ │
│      └── Custom animations                                        │ │
│                                                                    │ │
│  Build Tool:                                                       │ │
│  └── Vite (Fast bundler, HMR)                                     │ │
│      ├── Development: npm run dev                                 │ │
│      ├── Production: npm run build                                │ │
│      └── ESLint: npm run lint                                     │ │
│                                                                    │ │
│  Dependencies:                                                     │ │
│  ├── react@19.2.0                                                 │ │
│  ├── react-dom@19.2.0                                             │ │
│  ├── react-router-dom@7.13.0                                      │ │
│  ├── tailwindcss@4.1.18                                           │ │
│  └── prop-types@15.8.1                                            │ │
│                                                                    │ │
└─────────────────────────────────────────────────────────────────────┘ │
└───────────────────────────────────────────────────────────────────────┘
                          ↓ ↑
                   REST API Calls
                   (JSON over HTTP)
                          ↓ ↑
┌───────────────────────────────────────────────────────────────────────┐
│                    APPLICATION TIER (Backend)                         │
│                     Port: 8080                                        │
│                  Spring Boot 3.5.10 Server                           │
│                                                                        │
│  ┌─────────────────────────────────────────────────────────────────┐ │
│  │  Spring Boot Application                                        │ │
│  │  └── EcommerceApplication.java (Main entry point)              │ │
│  │                                                                  │ │
│  ├─ REST Controllers (9 classes)                                  │ │
│  │  ├── AuthController                                            │ │
│  │  │   ├── POST /api/auth/register                               │ │
│  │  │   ├── POST /api/auth/login                                  │ │
│  │  │   └── POST /api/auth/logout                                 │ │
│  │  │                                                              │ │
│  │  ├── ProductController                                         │ │
│  │  │   ├── GET /api/products (paginated)                         │ │
│  │  │   ├── GET /api/products/{id}                                │ │
│  │  │   ├── POST /api/products (admin)                            │ │
│  │  │   ├── PUT /api/products/{id} (admin)                        │ │
│  │  │   ├── DELETE /api/products/{id} (admin)                     │ │
│  │  │   └── Image management endpoints                            │ │
│  │  │                                                              │ │
│  │  ├── CategoryController                                        │ │
│  │  │   ├── GET /api/categories                                   │ │
│  │  │   ├── POST /api/categories (admin)                          │ │
│  │  │   ├── PUT /api/categories/{id} (admin)                      │ │
│  │  │   └── DELETE /api/categories/{id} (admin)                   │ │
│  │  │                                                              │ │
│  │  ├── CartController                                            │ │
│  │  │   ├── GET /api/cart                                         │ │
│  │  │   ├── POST /api/cart/items                                  │ │
│  │  │   ├── PUT /api/cart/items/{id}                              │ │
│  │  │   ├── DELETE /api/cart/items/{id}                           │ │
│  │  │   └── DELETE /api/cart                                      │ │
│  │  │                                                              │ │
│  │  ├── OrderController                                           │ │
│  │  │   ├── GET /api/orders                                       │ │
│  │  │   ├── GET /api/orders/{id}                                  │ │
│  │  │   ├── POST /api/orders/checkout                             │ │
│  │  │   ├── POST /api/orders/{id}/cancel                          │ │
│  │  │   └── PUT /api/orders/{id}/status                           │ │
│  │  │                                                              │ │
│  │  ├── ProfileController                                         │ │
│  │  │   ├── GET /api/profile                                      │ │
│  │  │   └── PUT /api/profile                                      │ │
│  │  │                                                              │ │
│  │  ├── AdminController                                           │ │
│  │  │   ├── GET /api/admin/users                                  │ │
│  │  │   ├── GET /api/admin/stats                                  │ │
│  │  │   └── PUT /api/admin/users/{id}/role                        │ │
│  │  │                                                              │ │
│  │  ├── ContactController                                         │ │
│  │  │   └── POST /api/contact                                     │ │
│  │  │                                                              │ │
│  │  └── HomeController                                            │ │
│  │      ├── GET /                                                  │ │
│  │      ├── GET /api/health                                       │ │
│  │      └── GET /favicon.ico                                      │ │
│  │                                                                  │ │
│  ├─ Service Layer (Business Logic - 5 classes)                   │ │
│  │  ├── AuthService                                               │ │
│  │  │   ├── registerUser()                                        │ │
│  │  │   ├── authenticateUser()                                    │ │
│  │  │   ├── generateToken()                                       │ │
│  │  │   └── validateToken()                                       │ │
│  │  │                                                              │ │
│  │  ├── ProductService                                            │ │
│  │  │   ├── getAllProducts()                                      │ │
│  │  │   ├── getProductById()                                      │ │
│  │  │   ├── createProduct()                                       │ │
│  │  │   ├── updateProduct()                                       │ │
│  │  │   ├── deleteProduct()                                       │ │
│  │  │   └── searchProducts()                                      │ │
│  │  │                                                              │ │
│  │  ├── CategoryService                                           │ │
│  │  │   ├── getAllCategories()                                    │ │
│  │  │   ├── getCategoryById()                                     │ │
│  │  │   ├── createCategory()                                      │ │
│  │  │   ├── updateCategory()                                      │ │
│  │  │   └── deleteCategory()                                      │ │
│  │  │                                                              │ │
│  │  ├── CartService                                               │ │
│  │  │   ├── getCart()                                             │ │
│  │  │   ├── addToCart()                                           │ │
│  │  │   ├── updateCartItem()                                      │ │
│  │  │   ├── removeFromCart()                                      │ │
│  │  │   ├── clearCart()                                           │ │
│  │  │   └── calculateTotal()                                      │ │
│  │  │                                                              │ │
│  │  └── OrderService                                              │ │
│  │      ├── createOrder()                                         │ │
│  │      ├── getOrder()                                            │ │
│  │      ├── getUserOrders()                                       │ │
│  │      ├── updateOrderStatus()                                   │ │
│  │      ├── cancelOrder()                                         │ │
│  │      └── validateOrder()                                       │ │
│  │                                                                  │ │
│  ├─ Data Access Layer (Repositories - 9 interfaces)              │ │
│  │  ├── UserRepository (extends JpaRepository<User, Long>)        │ │
│  │  ├── ProductRepository                                         │ │
│  │  ├── CategoryRepository                                        │ │
│  │  ├── CartRepository                                            │ │
│  │  ├── CartItemRepository                                        │ │
│  │  ├── OrderRepository                                           │ │
│  │  ├── OrderItemRepository                                       │ │
│  │  ├── ProductImageRepository                                    │ │
│  │  └── PaymentRepository                                         │ │
│  │                                                                  │ │
│  ├─ Entity Layer (Database Models - 13 classes)                  │ │
│  │  ├── User                                                       │ │
│  │  ├── Product                                                    │ │
│  │  ├── Category                                                   │ │
│  │  ├── Cart                                                       │ │
│  │  ├── CartItem                                                   │ │
│  │  ├── Order                                                      │ │
│  │  ├── OrderItem                                                  │ │
│  │  ├── ProductImage                                               │ │
│  │  ├── Payment                                                    │ │
│  │  ├── Role (ENUM)                                                │ │
│  │  ├── OrderStatus (ENUM)                                         │ │
│  │  ├── PaymentStatus (ENUM)                                       │ │
│  │  └── PaymentMethod (ENUM)                                       │ │
│  │                                                                  │ │
│  ├─ DTO Layer (Data Transfer Objects)                            │ │
│  │  ├── Request DTOs                                              │ │
│  │  │   ├── LoginRequest                                          │ │
│  │  │   ├── RegisterRequest                                       │ │
│  │  │   ├── ProductRequest                                        │ │
│  │  │   ├── OrderRequest                                          │ │
│  │  │   └── ...                                                   │ │
│  │  └── Response DTOs                                             │ │
│  │      ├── ApiResponse<T>                                        │ │
│  │      ├── UserResponse                                          │ │
│  │      ├── ProductResponse                                       │ │
│  │      └── ...                                                   │ │
│  │                                                                  │ │
│  ├─ Security & Configuration                                     │ │
│  │  ├── SecurityConfig.java                                       │ │
│  │  │   ├── JWT authentication filter                             │ │
│  │  │   ├── Password encoder (BCrypt)                             │ │
│  │  │   ├── Protected endpoints configuration                     │ │
│  │  │   └── Role-based access control                             │ │
│  │  │                                                              │ │
│  │  ├── CorsConfig.java                                           │ │
│  │  │   ├── Allow frontend requests from port 5173               │ │
│  │  │   ├── Allow credentials in requests                         │ │
│  │  │   └── Content-Type headers configuration                    │ │
│  │  │                                                              │ │
│  │  ├── JwtConfig.java                                            │ │
│  │  │   ├── Token generation                                      │ │
│  │  │   ├── Token validation                                      │ │
│  │  │   ├── Token expiration (24 hours)                           │ │
│  │  │   └── Secret key configuration                              │ │
│  │  │                                                              │ │
│  │  └── DataSeeder.java                                           │ │
│  │      └── Initialize sample data on startup                     │ │
│  │                                                                  │ │
│  ├─ Exception Handling                                            │ │
│  │  ├── GlobalExceptionHandler                                    │ │
│  │  ├── ResourceNotFoundException                                 │ │
│  │  ├── ValidationException                                       │ │
│  │  ├── UnauthorizedException                                     │ │
│  │  └── ...                                                       │ │
│  │                                                                  │ │
│  ├─ Dependencies (Maven)                                          │ │
│  │  ├── Spring Boot Starters                                      │ │
│  │  │   ├── spring-boot-starter-web (REST APIs)                  │ │
│  │  │   ├── spring-boot-starter-data-jpa (Database ORM)          │ │
│  │  │   ├── spring-boot-starter-security (Authentication)        │ │
│  │  │   └── spring-boot-starter-validation (Input validation)    │ │
│  │  ├── Database                                                  │ │
│  │  │   └── mysql-connector-j                                     │ │
│  │  ├── Security                                                  │ │
│  │  │   ├── jjwt-api (JWT)                                        │ │
│  │  │   └── jjwt-impl                                             │ │
│  │  ├── ORM & Database                                            │ │
│  │  │   └── Hibernate (from JPA starter)                          │ │
│  │  └── Utilities                                                 │ │
│  │      └── Lombok (code generation)                              │ │
│  │                                                                  │ │
│  └─ Configuration (application.properties)                        │ │
│     ├── Database connection                                       │ │
│     │   ├── spring.datasource.url                                 │ │
│     │   ├── spring.datasource.username                            │ │
│     │   └── spring.datasource.password                            │ │
│     ├── JPA/Hibernate                                             │ │
│     │   ├── spring.jpa.hibernate.ddl-auto=update                 │ │
│     │   ├── spring.jpa.show-sql=true                              │ │
│     │   └── spring.jpa.properties.hibernate.dialect               │ │
│     ├── JWT                                                        │ │
│     │   ├── jwt.secret                                            │ │
│     │   └── jwt.expiration=86400000 (24 hours)                   │ │
│     ├── Server                                                     │ │
│     │   └── server.port=8080                                      │ │
│     └── Logging                                                    │ │
│         ├── logging.level.org.springframework.security            │ │
│         └── logging.level.com.xgrace.ecommerce                   │ │
│                                                                    │ │
└─────────────────────────────────────────────────────────────────────┘ │
└───────────────────────────────────────────────────────────────────────┘
                          ↓ ↑
                     SQL Queries
                    (JDBC Driver)
                          ↓ ↑
┌───────────────────────────────────────────────────────────────────────┐
│                    DATA TIER (Database)                               │
│                     MySQL 8.0+                                       │
│                    Port: 3306                                        │
│                                                                        │
│  ┌─────────────────────────────────────────────────────────────────┐ │
│  │  Database: ecommerce_db                                         │ │
│  │                                                                  │ │
│  ├─ Entity Tables (9 tables)                                      │ │
│  │  ├── users (customer & admin accounts)                         │ │
│  │  │   └── Fields: id, email, username, password, first_name,   │ │
│  │  │            last_name, phone, role, created_at, updated_at   │ │
│  │  │                                                              │ │
│  │  ├── categories (product categories)                           │ │
│  │  │   └── Fields: id, name, description, parent_id, created_at │ │
│  │  │                                                              │ │
│  │  ├── products (products for sale)                              │ │
│  │  │   └── Fields: id, name, description, price, stock,         │ │
│  │  │            category_id, rating, discount, created_at        │ │
│  │  │                                                              │ │
│  │  ├── product_images (images per product)                       │ │
│  │  │   └── Fields: id, product_id, image_url, alt_text, created │ │
│  │  │                                                              │ │
│  │  ├── cart (shopping carts)                                     │ │
│  │  │   └── Fields: id, user_id, total_price, created_at         │ │
│  │  │                                                              │ │
│  │  ├── cart_items (items in carts)                               │ │
│  │  │   └── Fields: id, cart_id, product_id, quantity,           │ │
│  │  │            unit_price, created_at                           │ │
│  │  │                                                              │ │
│  │  ├── orders (customer orders)                                  │ │
│  │  │   └── Fields: id, user_id, total_amount, status,           │ │
│  │  │            delivery_address, created_at, updated_at         │ │
│  │  │                                                              │ │
│  │  ├── order_items (items in orders)                             │ │
│  │  │   └── Fields: id, order_id, product_id, quantity,          │ │
│  │  │            unit_price, created_at                           │ │
│  │  │                                                              │ │
│  │  └── payments (payment information)                            │ │
│  │      └── Fields: id, order_id, amount, method, status,        │ │
│  │               created_at, updated_at                           │ │
│  │                                                                  │ │
│  ├─ Indexes (for performance)                                     │ │
│  │  ├── users (PRIMARY KEY: id, UNIQUE: email, UNIQUE: username) │ │
│  │  ├── products (PRIMARY KEY: id, INDEX: category_id)           │ │
│  │  ├── orders (PRIMARY KEY: id, INDEX: user_id)                 │ │
│  │  ├── cart (PRIMARY KEY: id, UNIQUE: user_id)                  │ │
│  │  └── ... (more indexes for performance)                        │ │
│  │                                                                  │ │
│  ├─ Foreign Keys (Relationships)                                  │ │
│  │  ├── products → categories (FOREIGN KEY: category_id)         │ │
│  │  ├── product_images → products (FOREIGN KEY: product_id)      │ │
│  │  ├── cart → users (FOREIGN KEY: user_id)                      │ │
│  │  ├── cart_items → cart (FOREIGN KEY: cart_id)                 │ │
│  │  ├── cart_items → products (FOREIGN KEY: product_id)          │ │
│  │  ├── orders → users (FOREIGN KEY: user_id)                    │ │
│  │  ├── order_items → orders (FOREIGN KEY: order_id)             │ │
│  │  ├── order_items → products (FOREIGN KEY: product_id)         │ │
│  │  └── payments → orders (FOREIGN KEY: order_id)                │ │
│  │                                                                  │ │
│  ├─ Stored Procedures (if any)                                    │ │
│  │  └── (Currently using direct SQL queries)                      │ │
│  │                                                                  │ │
│  └─ Views (Simplified data queries)                               │ │
│     └── (Currently using JPA queries instead of views)            │ │
│                                                                    │ │
└─────────────────────────────────────────────────────────────────────┘ │
└───────────────────────────────────────────────────────────────────────┘
```

---

## Request-Response Flow Diagram

### 1️⃣ Authentication Flow (Login)

```
┌─────────────────────────────────────────────────────────────────┐
│  FRONTEND (React - Port 5173)                                   │
│                                                                  │
│  User fills LoginForm:                                          │
│  ┌────────────────────────┐                                    │
│  │ Email: user@abc.com    │                                    │
│  │ Password: ****         │                                    │
│  └────────────────────────┘                                    │
│                 ↓                                               │
│  <Form onSubmit>                                               │
│  api.login(email, password)                                    │
│                 ↓                                               │
│  fetch('http://localhost:8080/api/auth/login', {              │
│    method: 'POST',                                             │
│    headers: {'Content-Type': 'application/json'},             │
│    body: JSON.stringify({email, password})                    │
│  })                                                             │
│                                                                  │
└──────────────────────────┬──────────────────────────────────────┘
                           ↓
         ════════════════════════════════════════════
              NETWORK (HTTP POST Request)
         ════════════════════════════════════════════
                           ↓
┌──────────────────────────┬───────────────────────────────────────┐
│  BACKEND (Spring Boot - Port 8080)                              │
│                                                                  │
│  AuthController.login(LoginRequest)                            │
│         ↓                                                       │
│  @PostMapping("/api/auth/login")                              │
│  public ResponseEntity<ApiResponse> login(                    │
│      @RequestBody LoginRequest request                        │
│  ) {                                                            │
│      // Request object: {email, password}                      │
│         ↓                                                       │
│      AuthService.authenticate(email, password)                │
│         ↓                                                       │
│      UserRepository.findByEmail(email)  // DB Query            │
│         ↓ (returns User from DB)                               │
│      Check if user exists & password correct                  │
│      (using BCrypt to compare encrypted password)              │
│         ↓                                                       │
│      If incorrect → throw BadCredentialsException             │
│         ↓ (caught by GlobalExceptionHandler)                   │
│      Return 401 Unauthorized                                   │
│                                                                  │
│      If correct:                                               │
│         ↓                                                       │
│      JwtProvider.generateToken(user)  // Generate JWT         │
│         ↓                                                       │
│      JWT contains: {user_id, email, role, exp_time}          │
│      Encoded as: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."  │
│         ↓                                                       │
│      Build Response:                                           │
│      {                                                          │
│        "success": true,                                        │
│        "message": "Login successful",                          │
│        "data": {                                               │
│          "token": "eyJ...",                                    │
│          "user": {                                             │
│            "id": 1,                                            │
│            "email": "user@abc.com",                            │
│            "firstName": "John",                                │
│            "role": "CUSTOMER"                                  │
│          }                                                      │
│        },                                                       │
│        "timestamp": "2026-02-20T10:30:00"                     │
│      }                                                          │
│         ↓                                                       │
│      Return 200 OK + Response Body                            │
│  }                                                              │
│                                                                  │
└──────────────────────────┬──────────────────────────────────────┘
                           ↓
         ════════════════════════════════════════════
              NETWORK (HTTP Response - 200 OK)
         ════════════════════════════════════════════
                           ↓
┌──────────────────────────┬──────────────────────────────────────┐
│  FRONTEND (React - Port 5173)                                   │
│                                                                  │
│  Receive Response:                                              │
│  {                                                              │
│    "success": true,                                            │
│    "data": {                                                   │
│      "token": "eyJ...",                                        │
│      "user": {id: 1, email: "user@abc.com", ...}             │
│    }                                                            │
│  }                                                              │
│         ↓                                                       │
│  Extract token & user from response                           │
│         ↓                                                       │
│  saveAuth(token, user)                                        │
│  {                                                              │
│    localStorage.setItem('token', token)                       │
│    localStorage.setItem('user', JSON.stringify(user))         │
│  }                                                              │
│         ↓                                                       │
│  Update React state:                                           │
│  setIsLoggedIn(true)                                          │
│  setUser(user)                                                │
│         ↓                                                       │
│  Navigate to HomePage                                         │
│         ↓                                                       │
│  Page shows: "Welcome, John!"                                 │
│  Cart, Profile, Orders buttons now visible                    │
│  All future API requests automatically include JWT            │
│                                                                  │
│  Future requests:                                              │
│  fetch('/api/cart', {                                         │
│    headers: {                                                  │
│      'Authorization': 'Bearer eyJ...'  ← JWT added auto        │
│    }                                                            │
│  })                                                             │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
```

### 2️⃣ Product Browsing Flow

```
User opens: http://localhost:5173/products

┌────────────────────────────────┐
│ ProductListPage.jsx loaded     │
└────────────────────────────────┘
           ↓
useEffect(() => {
  fetchProducts()
})
           ↓
API call: GET /api/products?page=0&size=20
           ↓
ProductController.getAllProducts(pageable)
           ↓
ProductService.getAllProducts(pageable)
           ↓
ProductRepository.findAll(pageable)  
           ↓
MySQL query: SELECT * FROM products LIMIT 20 OFFSET 0;
           ↓
Returns Page<Product> with:
{
  "content": [
    {id: 1, name: "Nike", price: 5999, category: {...}, images: [...]},
    {id: 2, name: "Adidas", price: 4999, category: {...}, images: [...]},
    ...
  ],
  "totalElements": 150,
  "totalPages": 8,
  "currentPage": 0
}
           ↓
Frontend receives response
           ↓
setProducts(data.content)
           ↓
Render ProductCard components:
<ProductCard key={product.id} product={product} />
           ↓
User sees beautiful product grid with:
- Product image
- Product name
- Star rating
- Price
- "Add to Cart" button
```

### 3️⃣ Add to Cart Flow

```
User clicks "Add to Cart" on ProductCard

┌─────────────────┐
│ quantity: 2     │  (user selected 2 units)
└─────────────────┘
         ↓
<Button onClick={handleAddToCart} />
         ↓
api.addToCart(productId, quantity)
         ↓
POST /api/cart/items
{
  "productId": 5,
  "quantity": 2
}
Headers: {
  "Authorization": "Bearer eyJ...",  ← JWT from login
  "Content-Type": "application/json"
}
         ↓
CartController.addItemToCart(addCartItemRequest)
         ↓
Spring Security verifies JWT token
         ↓
Extracts user_id from token
         ↓
CartService.addToCart(userId, productId, quantity)
         ↓
CartRepository.findByUserId(userId)
         ↓
MySQL: SELECT * FROM cart WHERE user_id = 1;
         ↓
Found cart (id: 1) or create new one
         ↓
ProductRepository.findById(productId)
         ↓
MySQL: SELECT * FROM products WHERE id = 5;
         ↓
Validate: stock (10) >= quantity (2) ✓
         ↓
CartItemRepository.save(new CartItem(...))
         ↓
MySQL: INSERT INTO cart_items (cart_id, product_id, quantity, unit_price)
       VALUES (1, 5, 2, 5999);
         ↓
CartService.calculateCartTotal()
         ↓
MySQL: SELECT SUM(quantity * unit_price) FROM cart_items WHERE cart_id = 1;
         ↓
Result: 11998
         ↓
Update cart total: 11998
         ↓
MySQL: UPDATE cart SET total_price = 11998 WHERE id = 1;
         ↓
Return updated cart:
{
  "success": true,
  "data": {
    "cartId": 1,
    "items": [
      {productId: 5, name: "Nike", quantity: 2, price: 5999, subtotal: 11998}
    ],
    "totalPrice": 11998,
    "itemCount": 1
  }
}
         ↓
Frontend receives response
         ↓
setCart(data)
         ↓
Update UI:
- Show "Added to cart!" notification
- Update cart badge (showing 1 item, ₹11998)
- Update quantity in ProductCard
```

### 4️⃣ Order Checkout Flow

```
User on CheckoutPage clicks "Place Order"

┌──────────────────────────────────────┐
│ Cart: 2 Nike Shoes (₹11998)          │
│ Delivery Address: "123 Main St"      │
│ Payment Method: CREDIT_CARD          │
└──────────────────────────────────────┘
         ↓
api.createOrder(checkoutData)
         ↓
POST /api/orders/checkout
{
  "paymentMethod": "CREDIT_CARD",
  "deliveryAddress": "123 Main St",
  "paymentCardDetails": {...}
}
         ↓
OrderController.checkout(OrderRequest)
         ↓
OrderService.createOrder(userId, orderRequest)
         ↓
1. Get user's cart:
   CartRepository.findByUserId(userId)
   MySQL: SELECT * FROM cart WHERE user_id = 1;
   Returns: Cart with 2 items
         ↓
2. Validate order:
   - Check all items exist
   - Check all items in stock
   - If all good → proceed
         ↓
3. Create Order record:
   Order newOrder = new Order()
   newOrder.setUserId(userId)
   newOrder.setTotalAmount(11998)
   newOrder.setStatus(OrderStatus.PENDING)
   newOrder.setDeliveryAddress("123 Main St")
   
   OrderRepository.save(newOrder)
   
   MySQL: INSERT INTO orders (user_id, total_amount, status, delivery_address)
          VALUES (1, 11998, 'PENDING', '123 Main St');
   Returns: Order with id = 456
         ↓
4. Create OrderItems for each CartItem:
   FOR EACH cart item:
   
   CartItem {productId: 5, quantity: 2, unitPrice: 5999}
         ↓
   OrderItem newItem = new OrderItem()
   newItem.setOrderId(456)
   newItem.setProductId(5)
   newItem.setQuantity(2)
   newItem.setUnitPrice(5999)
   
   OrderItemRepository.save(newItem)
   
   MySQL: INSERT INTO order_items (order_id, product_id, quantity, unit_price)
          VALUES (456, 5, 2, 5999);
         ↓
5. Reduce product stock:
   FOR EACH order item:
   
   Product product = ProductRepository.findById(5)
   MySQL: SELECT * FROM products WHERE id = 5;
   Returns: Product {stock: 10}
         ↓
   product.setStock(10 - 2)  // New stock: 8
   ProductRepository.save(product)
   
   MySQL: UPDATE products SET stock = 8 WHERE id = 5;
         ↓
6. Create Payment record:
   Payment payment = new Payment()
   payment.setOrderId(456)
   payment.setAmount(11998)
   payment.setMethod(PaymentMethod.CREDIT_CARD)
   payment.setStatus(PaymentStatus.PENDING)
   
   PaymentRepository.save(payment)
   
   MySQL: INSERT INTO payments (order_id, amount, method, status)
          VALUES (456, 11998, 'CREDIT_CARD', 'PENDING');
   
   [In real app: Call payment gateway (Stripe, Razorpay, etc.)]
   If payment approved → status = SUCCESS
   If payment failed → status = FAILED
         ↓
7. Clear user's cart:
   CartItemRepository.deleteByCartId(cartId)
   MySQL: DELETE FROM cart_items WHERE cart_id = 1;
   
   CartRepository.deleteById(cartId)
   MySQL: DELETE FROM cart WHERE id = 1;
         ↓
8. Return success response:
{
  "success": true,
  "message": "Order placed successfully!",
  "data": {
    "orderId": 456,
    "orderNumber": "ORD-20260220-456",
    "totalAmount": 11998,
    "status": "PENDING",
    "deliveryAddress": "123 Main St",
    "items": [
      {productId: 5, name: "Nike", quantity: 2, price: 5999},
    ],
    "payment": {
      "method": "CREDIT_CARD",
      "status": "PENDING"
    },
    "createdAt": "2026-02-20T10:35:00"
  }
}
         ↓
Frontend receives response
         ↓
Navigate to: /order-confirmation/456
         ↓
OrderConfirmationPage shows:
- Order ID: ORD-20260220-456
- Status: PENDING (Order received)
- Total: ₹11998
- Items: 2 Nike Shoes
- Estimated Delivery: 7-10 days
- "Track Order" & "Continue Shopping" buttons
         ↓
User's order is in database!
Order status will be updated by admin:
PENDING → CONFIRMED → SHIPPED → DELIVERED
```

---

## Data Flow Summary

```
                    FRONTEND
                   (React)
                       ↓
           HTTP (REST API Calls)
                       ↓
          BACKEND (Spring Boot)
                       ↓
        SERVICE LAYER (Business Logic)
                       ↓
       REPOSITORY LAYER (Data Access)
                       ↓
           DATABASE (MySQL)
           ↓
    PERSISTED IN STORAGE
```

---

## API Response Format (All Endpoints)

```json
{
  "success": true,
  "message": "Operation description",
  "data": {
    // Actual data here based on endpoint
  },
  "timestamp": "2026-02-20T10:30:00.000Z",
  "statusCode": 200
}
```

### Error Response:
```json
{
  "success": false,
  "message": "Error description",
  "error": "BAD_REQUEST",
  "statusCode": 400,
  "timestamp": "2026-02-20T10:30:00.000Z"
}
```

---

## Security Flow

```
Login Request
     ↓
Spring Security Filter Chain
     ↓
1. Check if endpoint requires authentication
     ↓
2. If protected endpoint & no token → Reject (401)
     ↓
3. If token present → Extract
     ↓
4. JwtProvider.validateToken(token)
     ↓
5. Check signature (ensure not tampered)
     ↓
6. Check expiration (token not older than 24 hours)
     ↓
7. Extract user_id & role from token
     ↓
8. Check role for endpoint (e.g., admin endpoint needs ADMIN role)
     ↓
9. If all valid → Allow request
     ↓
10. If invalid → Throw JwtException → GlobalExceptionHandler
     ↓
11. Return 401 Unauthorized or 403 Forbidden
```

---

## Deployment Layers

```
LAYER 1 (Frontend)
- Vite builds React code into static HTML/CSS/JS
- Deployed to web server (Nginx, Apache, or CDN)
- Users access from browser

LAYER 2 (Application)
- Spring Boot JAR runs as service/process
- Can be deployed on:
  - Local server
  - Cloud (AWS, Azure, GCP)
  - Docker container
  - Linux/Windows VM

LAYER 3 (Database)
- MySQL database server
- Can be:
  - Local installation
  - Cloud database (RDS, Azure DB, etc.)
  - Managed service
```

---

This architecture is designed for:
- ✅ **Scalability** - Can handle thousands of users
- ✅ **Security** - JWT tokens, encrypted passwords, CORS
- ✅ **Maintainability** - Clear separation of concerns
- ✅ **Performance** - Database indexes, pagination, caching
- ✅ **Reliability** - Exception handling, validation, transactions

