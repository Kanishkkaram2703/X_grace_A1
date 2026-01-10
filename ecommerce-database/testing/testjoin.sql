USE ecommerce_db;

SELECT u.name, p.name AS product, ci.quantity
FROM users u
JOIN cart c ON u.user_id = c.user_id
JOIN cart_items ci ON c.cart_id = ci.cart_id
JOIN products p ON ci.product_id = p.product_id;
