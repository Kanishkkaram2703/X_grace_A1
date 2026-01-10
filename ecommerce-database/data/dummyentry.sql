USE ecommerce_db;

INSERT INTO users (name, email, password_hash)
VALUES ('Amisha Singh', 'amisha.singh@gmail.com', 'Amisha123');

INSERT INTO categories (category_name)
VALUES ('Electronics');

INSERT INTO categories (category_name, parent_category_id)
VALUES ('Mobiles', 1);

INSERT INTO products (category_id, name, price, stock)
VALUES (2, 'iPhone 17 pro max', 169590, 10);

INSERT INTO cart (user_id)
VALUES (1);

INSERT INTO cart_items (cart_id, product_id, quantity)
VALUES (1, 1, 2);
