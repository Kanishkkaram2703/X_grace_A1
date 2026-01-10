USE ecommerce_db;

-- Check tables
SHOW TABLES;

-- Check structure of each table
DESC users;
DESC products;
DESC orders;

-- INDEXING (PERFORMANCE MANAGEMENT)
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_products_category ON products(category_id);
CREATE INDEX idx_orders_user ON orders(user_id);
CREATE INDEX idx_orders_date ON orders(order_date);

-- DATA INTEGRITY & VALIDATION (GUARDRAILS)
INSERT INTO users (name, email)
VALUES ('Test', 'amisha.singh@gmail.com');

-- CORE MANAGEMENT QUERIES 
-- ORDER HISTORY
SELECT 
    u.user_id,
    u.name,
    o.order_id,
    o.total_amount,
    o.order_status,
    o.order_date
FROM users u
JOIN orders o ON u.user_id = o.user_id
ORDER BY o.order_date DESC;

-- FULL ORDER DETAILS (Orders + Products)
SELECT 
    o.order_id,
    p.name AS product_name,
    oi.quantity,
    oi.price
FROM orders o
JOIN order_items oi ON o.order_id = oi.order_id
JOIN products p ON oi.product_id = p.product_id;

-- REVENUE CALCULATION
SELECT 
    DATE(order_date) AS order_day,
    SUM(total_amount) AS daily_revenue
FROM orders
WHERE payment_status = 'SUCCESS'
GROUP BY DATE(order_date);

-- LOW STOCK ALERT (Inventory Management)
SELECT product_id, name, stock
FROM products
WHERE stock < 5;

-- STOCK UPDATE AFTER ORDER (TRANSACTION LOGIC)
UPDATE products
SET stock = stock - 1
WHERE product_id = 1;

-- TRANSACTIONS
-- Example: Safe order placement

START TRANSACTION;

UPDATE products
SET stock = stock - 2
WHERE product_id = 1 AND stock >= 2;

INSERT INTO orders (user_id, total_amount, order_status, payment_status)
VALUES (1, 159998, 'PLACED', 'PENDING');

COMMIT;

-- MONITORING & HOUSEKEEPING
-- Table size check
SHOW TABLE STATUS;



