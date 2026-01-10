# E-commerce Database – MySQL

## Overview
This repository contains the complete MySQL database design and management scripts
for an E-commerce application.

The database is designed to support core e-commerce workflows such as:
- User management
- Product catalog
- Cart handling
- Order processing
- Payment tracking

All tables are normalized, relationally connected, and production-ready.

---

## Database Name
ecommerce_db

## Technology Stack
- Database: MySQL 8+
- Language: SQL
- Design: Relational Database Model (RDBMS)

---

## Folder Structure

```
ecommerce-database/
│
├── schema/
│   └── All table creation scripts
│
├── data/
│   └── Dummy / sample data
│
├── testing/
│   └── Testing & join verification queries
│
└── README.md
    └── Database documentation
```

---

## Tables Implemented

### 1. Users
- Stores registered user information
- Includes authentication-related fields
- Primary Key: `user_id`

### 2. Categories
- Stores product categories
- Used to classify products
- Primary Key: `category_id`

### 3. Products
- Stores product details (name, price, description, stock)
- Linked to categories
- Primary Key: `product_id`
- Foreign Key: `category_id`

### 4. Product Images
- Stores multiple images per product
- Supports image scalability
- Foreign Key: `product_id`

### 5. Cart
- Each user has one cart
- Tracks active shopping session
- Foreign Key: `user_id`

### 6. Cart Items
- Stores products added to cart
- Manages quantity per product
- Foreign Keys: `cart_id`, `product_id`

### 7. Orders
- Stores confirmed orders
- Linked to users
- Includes order status and timestamps
- Foreign Key: `user_id`

### 8. Order Items
- Stores products inside an order
- Maintains order history integrity
- Foreign Keys: `order_id`, `product_id`

### 9. Payments
- Stores payment transactions
- Linked to orders
- Supports payment status tracking
- Foreign Key: `order_id`


## Relationships Summary
- One User → One Cart
- One User → Many Orders
- One Category → Many Products
- One Product → Many Images
- One Cart → Many Cart Items
- One Order → Many Order Items
- One Order → One Payment

All relationships are enforced using **foreign key constraints**.

---

## How to Setup Database

### Step 1: Create Database
```sql
CREATE DATABASE ecommerce_db;
USE ecommerce_db;
```

### Step 2: Run Schema Files (Order Matters)
Execute files from schema/ folder in this order:

users.sql

categories.sql

products.sql

product_image.sql

cart.sql

cart_items.sql

orders.sql

order_items.sql

payments.sql

Step 3: Insert Dummy Data
```sql
SOURCE data/dummyentry.sql;
```

Testing
Join queries and validation scripts are available in testing/

Used to verify:

Foreign key relationships

Data integrity

Multi-table joins

Key Features Implemented
Proper Primary & Foreign Keys

Referential Integrity

Modular SQL scripts

Scalable schema design

Backend-ready for API integration

Backend Integration Notes
Designed for easy integration with frameworks like Spring Boot / Node.js

Supports REST API–based architecture

No ORM assumptions hard-coded at the DB level

Author
Database designed and implemented by the project database architect, Kanishk Karam, and Sejal Singh.
