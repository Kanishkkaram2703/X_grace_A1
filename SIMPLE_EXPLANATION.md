# 🛍️ XGRACE - QUICK START GUIDE (SIMPLE VERSION)

---

## What is Xgrace?

**Xgrace** is an **online shopping website** like Amazon or Flipkart where:
- Customers can browse & buy products
- Admins can manage products, categories, and orders
- Everything is stored in a database
- Super secure with login/passwords

---

## What Was Built? (The Parts)

### Part 1: **WEBSITE (Frontend)** - What you see 👀
- **Technology:** React + Tailwind CSS
- **Location:** Port 5173
- **What it does:**
  - Shows products beautifully
  - Shopping cart
  - Checkout page
  - User login/register
  - Order history
  - Admin dashboard
  - 20+ pages total

### Part 2: **SERVER (Backend)** - The brain 🧠
- **Technology:** Java Spring Boot
- **Location:** Port 8080
- **What it does:**
  - Handles login/password
  - Manages products in database
  - Processes orders
  - Checks if items are in stock
  - Generates security tokens (JWT)
  - 40+ API endpoints (rules that frontend follows)

### Part 3: **DATABASE (Data Storage)** - The memory 💾
- **Technology:** MySQL
- **Location:** Port 3306
- **What it stores:**
  - User accounts (email, password)
  - Products (name, price, images)
  - Shopping carts
  - Orders
  - Payments
  - 9 different tables

---

## How It Works (Simple Explanation)

### When You Shop:

```
1. Customer opens website (React shows pretty pages)
   ↓
2. Customer clicks "Login"
   ↓
3. Website sends email+password to server
   ↓
4. Server checks database (is this user real?)
   ↓
5. If real → Server gives secret token to browser
   ↓
6. Browser shows: "Welcome!" & logged in pages
   ↓
7. Customer browses products (server sends from database)
   ↓
8. Customer clicks "Add to Cart"
   ↓
9. Server saves cart (in database with user's cart table)
   ↓
10. Customer clicks "Checkout"
    ↓
11. Server creates order (saves in orders table)
    ↓
12. Server clears cart
    ↓
13. Website shows: "Order #123 placed! ✓"
```

---

## All Features You Can Do

### 👤 Customer Features:
- ✅ Sign up / Login / Logout
- ✅ Browse all products
- ✅ Filter by category
- ✅ Search for products
- ✅ See product details + images
- ✅ Add to cart
- ✅ Remove from cart
- ✅ Proceed to checkout
- ✅ Place order
- ✅ See order history
- ✅ Track order status
- ✅ Manage addresses
- ✅ Wishlist for favorites
- ✅ See deals & special offers

### 👨‍💼 Admin Features:
- ✅ Login with admin account
- ✅ Add new products
- ✅ Edit products (price, description, stock)
- ✅ Delete products
- ✅ Upload product images
- ✅ Create categories
- ✅ Edit/delete categories
- ✅ View all orders
- ✅ Update order status (pending → shipped → delivered)
- ✅ View all users
- ✅ See statistics & reports

---

## Tech Stack (What Languages/Tools)

| Part | What | Technology |
|------|------|-----------|
| **Frontend** | Website appearance | React, Tailwind CSS |
| **Backend** | Server logic | Java, Spring Boot |
| **Database** | Data storage | MySQL |
| **Build Tools** | Making it work | Vite, Maven |
| **Security** | Login tokens | JWT (JSON Web Tokens) |

---

## Database Explained (Simple)

Think of database like an **Excel spreadsheet with multiple sheets**:

### Sheet 1: **USERS**
```
ID | Email         | Password | Role
1  | user@abc.com  | ***hash  | CUSTOMER
2  | admin@abc.com | ***hash  | ADMIN
```

### Sheet 2: **PRODUCTS**
```
ID | Name        | Price | Stock | Category_ID
1  | Nike Shoes  | 5999  | 50    | 1
2  | Apple Watch | 25999 | 10    | 2
```

### Sheet 3: **CART**
```
ID | User_ID | Total_Price
1  | 1       | 31998
```

### Sheet 4: **CART_ITEMS**
```
ID | Cart_ID | Product_ID | Quantity
1  | 1       | 1          | 2
2  | 1       | 2          | 1
```

### Sheet 5: **ORDERS**
```
ID  | User_ID | Total | Status      | Date
101 | 1       | 31998 | DELIVERED   | 2026-01-15
```

**And more sheets for:** Categories, Order Items, Payments, Product Images

---

## How to Start (Step by Step)

### ✅ Step 1: Setup Database
```
1. Open MySQL
2. Run: CREATE DATABASE ecommerce_db;
3. Run all the SQL files from ecommerce-database/schema folder
4. This creates all 9 tables needed
```

### ✅ Step 2: Start Backend Server
```
1. Open folder: ecommerce-backend
2. Run: mvnw.cmd spring-boot:run
   OR: start-backend.bat
3. Wait... until you see: "🚀 E-Commerce Backend Started Successfully!"
4. Server running at: http://localhost:8080
```

### ✅ Step 3: Start Frontend Website
```
1. Open folder: my-project
2. Run: npm install
3. Run: npm run dev
4. Website opens at: http://localhost:5173
```

### ✅ Step 4: Test It!
```
1. Go to http://localhost:5173
2. Click "Register" → Make account
3. Login
4. Browse products
5. Add to cart
6. Checkout
7. Done! 🎉
```

---

## File Structure (Where Everything Is)

```
X_grace_A1/
│
├── ecommerce-backend/        ← Server (Java)
│   ├── src/main/java/
│   │   └── com/xgrace/ecommerce/
│   │       ├── controller/   ← API endpoints (40+ routes)
│   │       ├── service/      ← Business logic
│   │       ├── entity/       ← Database tables definitions
│   │       ├── repository/   ← Database queries
│   │       └── config/       ← Security settings
│   ├── pom.xml               ← Java dependencies
│   └── README.md
│
├── ecommerce-database/       ← Database setup (SQL)
│   └── schema/               ← 9 SQL files for tables
│
└── my-project/               ← Website (React)
    ├── src/
    │   ├── pages/            ← 20+ pages
    │   ├── components/       ← UI building blocks
    │   ├── services/         ← API communication
    │   └── App.jsx           ← Main app
    ├── package.json          ← JS dependencies
    └── vite.config.js        ← Build settings
```

---

## API Example (How Frontend Talks to Backend)

### Get All Products:
```
Frontend sends:
  GET http://localhost:8080/api/products

Backend returns:
  {
    "success": true,
    "data": [
      {
        "id": 1,
        "name": "Nike Shoes",
        "price": 5999,
        "category": "Footwear"
      },
      ...
    ]
  }

Frontend shows: Beautiful product cards
```

### Add to Cart:
```
Frontend sends:
  POST http://localhost:8080/api/cart/items
  Body: {
    "productId": 1,
    "quantity": 2
  }
  Header: "Authorization: Bearer JWT_TOKEN"

Backend:
  1. Checks if user is logged in (JWT token)
  2. Gets user's cart from database
  3. Adds product to cart
  4. Updates total price

Returns:
  {
    "success": true,
    "message": "Added to cart!",
    "data": { cart details }
  }
```

---

## Important Passwords & Logins

### Database:
```
Host: localhost
Port: 3306
Database: ecommerce_db
Username: root
Password: @tejas890@
```

### Backend:
```
Runs on: http://localhost:8080
Test endpoint: http://localhost:8080/api/health
```

### Frontend:
```
Runs on: http://localhost:5173
Open in browser and start shopping!
```

---

## Common Commands

### Start Backend:
```powershell
cd ecommerce-backend
mvnw.cmd spring-boot:run
```

### Start Frontend:
```powershell
cd my-project
npm install
npm run dev
```

### Stop Servers:
```
Press: Ctrl + C (in both terminals)
```

### Build Frontend for Production:
```powershell
cd my-project
npm run build
```

---

## Troubleshooting

### Backend won't start?
- ✓ Check Maven is installed: `mvn --version`
- ✓ Check Java is installed: `java -version`
- ✓ Check MySQL is running
- ✓ Check ecommerce_db exists

### Frontend won't load?
- ✓ Check Node.js installed: `node --version`
- ✓ Run: `npm install` (in my-project folder)
- ✓ Ports might be busy: Use different port in vite.config.js

### Login not working?
- ✓ Check MySQL database has users table
- ✓ Check backend is running on port 8080
- ✓ Open browser DevTools (F12) → Network tab → Check API calls

---

## What Each Technology Does

| Technology | Purpose | Why Used |
|-----------|---------|----------|
| **React** | Build website UI | Beautiful, fast, interactive |
| **Vite** | Compile React code | Super quick compilation |
| **Tailwind** | Styling (colors, fonts) | Easy to use, looks professional |
| **Java** | Write backend code | Reliable, secure, handles millions of requests |
| **Spring Boot** | Java framework | Builds APIs in minutes, not weeks |
| **Spring Security** | Handle logins | Prevents hackers, encrypts passwords |
| **JWT Tokens** | Keep users logged in | Better than cookies, works for mobile too |
| **MySQL** | Store data | Reliable, fast, industry standard |
| **Maven** | Manage Java libraries | Easy dependency management |

---

## What Happens When You Add Product to Cart?

**Timeline:**

```
T=0s  → User clicks "Add to Cart" button

T=0.1s → React sends request to server:
         POST /api/cart/items
         Body: {productId: 1, quantity: 2}

T=0.2s → Server receives request
         ↓ Checks JWT token (is user logged in?)
         ↓ Gets user's current cart from database
         ↓ Checks product exists
         ↓ Checks product has enough stock
         ↓ Adds to cart or updates quantity
         ↓ Recalculates total price
         ↓ Saves to database

T=0.3s → Server returns success response

T=0.35s → React receives response
         ↓ Updates cart display on screen
         ↓ Shows notification: "Added 2x Nike Shoes!"

T=0.4s → Done! ✓ User sees updated cart
```

**Total time:** < 1 second! ⚡

---

## Admin Dashboard Features

When admin logs in, they can:

1. **View Stats**
   - Total sales this month
   - Number of orders
   - Active users
   - Stock levels

2. **Manage Products**
   - See all products in table
   - Edit any product (price, name, description, stock)
   - Delete product
   - Upload new images
   - Sort and search

3. **Manage Categories**
   - Create new category
   - Edit category name
   - Delete empty categories

4. **Manage Orders**
   - See all customer orders
   - View order details (what items, total price)
   - Update order status (pending → confirmed → shipped → delivered)
   - Print order labels

5. **Manage Users**
   - View all registered users
   - See user details (email, phone, address)
   - Promote user to admin
   - Block/unblock users

---

## Security Features

### What's Protected:
- ✅ Passwords are encrypted (no one can see actual password)
- ✅ Passwords checked on server (not in browser)
- ✅ JWT tokens (special codes for logged-in users)
- ✅ Tokens expire after 24 hours (automatic logout)
- ✅ Admin pages need ADMIN role
- ✅ Payment info is secure
- ✅ Your personal data is private

### How It Works:
```
1. You create password: "MyPassword123"
   ↓
2. Server encrypts it: "a7f8q9z2p1k0x..." (random gibberish)
   ↓
3. Only gibberish is saved in database (original password gone forever)
   ↓
4. When you login, server:
   - Takes password you typed
   - Encrypts it same way
   - Compares with gibberish in database
   - If matches → You're in!
   ↓
5. Backend gives JWT token: "eyJhbGci..." (special code)
   ↓
6. Frontend saves JWT in browser (localStorage)
   ↓
7. Every request includes JWT (proves you're you)
   ↓
8. Server checks JWT (is it valid? not expired?)
   ↓
9. If yes → Process your request
   If no → "Login expired. Please login again"
```

---

## Summary

**What it is:** Online shopping website with products, cart, checkout, orders  
**How many parts:** 3 (Frontend, Backend, Database)  
**Languages used:** JavaScript (React), Java (Backend), SQL (Database)  
**Database tables:** 9 (Users, Products, Categories, Cart, Orders, etc.)  
**Total features:** 30+ for customers, 10+ for admins  
**Security:** Passwords encrypted, JWT tokens, role-based access  
**To run:** Start MySQL → Start Backend (Java) → Start Frontend (React)  

---

## Quick Links to Files

- [Backend API Documentation](./ecommerce-backend/README.md)
- [Database Setup](./ecommerce-database/README.md)
- [Frontend Setup](./my-project/README.md)
- [Startup Guide](./ecommerce-backend/STARTUP_GUIDE.md)

---

**That's it!** 🎉 You now understand the entire Xgrace e-commerce website!

