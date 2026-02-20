-- CartNest E-Commerce Database Setup
-- Categories, Products, and Product Images
-- Run this after creating the schema tables

USE ecommerce_db;

-- ===============================
-- CLEAR EXISTING DATA (safe reset)
-- ===============================
SET FOREIGN_KEY_CHECKS = 0;
TRUNCATE TABLE product_images;
TRUNCATE TABLE cart_items;
TRUNCATE TABLE products;
TRUNCATE TABLE categories;
SET FOREIGN_KEY_CHECKS = 1;

-- ===============================
-- INSERT CATEGORIES
-- Uses column: category_name (matches JPA entity)
-- ===============================
INSERT INTO categories (category_name, parent_category_id) VALUES
('Mobiles, Computers', NULL),
('TV, Appliances, Electronics', NULL),
('Men''s Fashion', NULL),
('Women''s Fashion', NULL),
('Home, Kitchen, Pets', NULL),
('Beauty, Health, Grocery', NULL),
('Sports, Fitness, Bags, Luggage', NULL),
('Toys, Baby Products, Kids'' Fashion', NULL),
('Car, Motorbike, Industrial', NULL),
('Books', NULL);

-- Get the category IDs
SET @mobiles_id := (SELECT category_id FROM categories WHERE category_name = 'Mobiles, Computers' LIMIT 1);
SET @electronics_id := (SELECT category_id FROM categories WHERE category_name = 'TV, Appliances, Electronics' LIMIT 1);
SET @mens_fashion_id := (SELECT category_id FROM categories WHERE category_name = 'Men''s Fashion' LIMIT 1);
SET @womens_fashion_id := (SELECT category_id FROM categories WHERE category_name = 'Women''s Fashion' LIMIT 1);
SET @home_kitchen_id := (SELECT category_id FROM categories WHERE category_name = 'Home, Kitchen, Pets' LIMIT 1);
SET @beauty_id := (SELECT category_id FROM categories WHERE category_name = 'Beauty, Health, Grocery' LIMIT 1);
SET @sports_id := (SELECT category_id FROM categories WHERE category_name = 'Sports, Fitness, Bags, Luggage' LIMIT 1);
SET @toys_id := (SELECT category_id FROM categories WHERE category_name = 'Toys, Baby Products, Kids'' Fashion' LIMIT 1);
SET @car_id := (SELECT category_id FROM categories WHERE category_name = 'Car, Motorbike, Industrial' LIMIT 1);
SET @books_id := (SELECT category_id FROM categories WHERE category_name = 'Books' LIMIT 1);

-- ===============================
-- INSERT PRODUCTS
-- ===============================

-- Mobiles, Computers Category
INSERT INTO products (name, description, price, stock, category_id, is_active, created_at) VALUES
('Samsung Galaxy S24 Ultra', '6.8" Dynamic AMOLED 2X, 200MP camera, 12GB RAM, 256GB storage, Titanium Black', 134999, 50, @mobiles_id, 1, NOW()),
('Apple iPhone 15 Pro Max', '6.7" Super Retina XDR, A17 Pro chip, 256GB, Natural Titanium', 156900, 30, @mobiles_id, 1, NOW()),
('OnePlus 12', '6.82" 2K LTPO Display, Snapdragon 8 Gen 3, 16GB RAM, 512GB, Flowy Emerald', 64999, 40, @mobiles_id, 1, NOW()),
('HP Pavilion Gaming Laptop', '15.6" FHD IPS, AMD Ryzen 5, NVIDIA GTX 1650, 8GB RAM, 512GB SSD', 62990, 25, @mobiles_id, 1, NOW()),
('Lenovo IdeaPad Slim 3', '15.6" FHD, Intel Core i5-12th Gen, 8GB RAM, 512GB SSD, Windows 11', 54990, 35, @mobiles_id, 1, NOW()),
('Apple MacBook Air M2', '13.6" Liquid Retina, M2 chip, 8GB RAM, 256GB SSD, Space Gray', 99900, 20, @mobiles_id, 1, NOW());

-- TV, Appliances, Electronics Category
INSERT INTO products (name, description, price, stock, category_id, is_active, created_at) VALUES
('Sony Bravia 55" 4K Ultra HD Smart LED Google TV', 'KD-55X80L with Cognitive Processor XR, Triluminos Pro, HDMI 2.1', 74990, 20, @electronics_id, 1, NOW()),
('Samsung 43" Crystal 4K Smart TV', 'UA43CUE70AKLXL, Crystal Processor 4K, Smart Hub, HDR10+', 35990, 30, @electronics_id, 1, NOW()),
('LG 32" HD Smart TV', '32LQ576BPSA, WebOS Smart TV, Active HDR, Virtual Surround', 16990, 45, @electronics_id, 1, NOW()),
('Samsung 7.5 Kg Washing Machine', 'Front Load, AI Control, EcoBubble, Digital Inverter Motor, Hygiene Steam', 42990, 15, @electronics_id, 1, NOW()),
('LG 260L Double Door Refrigerator', 'Frost Free, Smart Inverter Compressor, Convertible, Shiny Steel', 32990, 20, @electronics_id, 1, NOW()),
('Voltas 1.5 Ton 5 Star Inverter Split AC', 'Copper Condenser, Adjustable Cooling, Anti-dust Filter, White', 45990, 25, @electronics_id, 1, NOW()),
('Sony WH-1000XM5 Wireless Headphones', 'Industry Leading Noise Cancelling, 30-hour battery, Hi-Res Audio, Black', 29990, 40, @electronics_id, 1, NOW()),
('JBL Flip 6 Portable Bluetooth Speaker', 'IP67 Waterproof, PartyBoost, 12 hours playtime, Blue', 11999, 60, @electronics_id, 1, NOW());

-- Men's Fashion Category
INSERT INTO products (name, description, price, stock, category_id, is_active, created_at) VALUES
('Allen Solly Men Slim Fit Formal Shirt', 'Cotton blend, Full sleeves, Regular collar, Blue checkered pattern', 1799, 100, @mens_fashion_id, 1, NOW()),
('Levi''s 511 Slim Fit Jeans', 'Stretch denim, Low rise, Dark indigo wash, Zip fly closure', 3299, 80, @mens_fashion_id, 1, NOW()),
('Nike Air Max 270 Running Shoes', 'Mesh upper, Air cushioning, Rubber outsole, Black/White', 14995, 45, @mens_fashion_id, 1, NOW()),
('Tommy Hilfiger Leather Belt', 'Genuine leather, Pin buckle, Brown, Classic style', 2999, 70, @mens_fashion_id, 1, NOW()),
('Raymond Wool Blend Blazer', 'Single breasted, 2-button closure, Slim fit, Navy Blue', 8999, 35, @mens_fashion_id, 1, NOW()),
('Puma Men Training T-shirt', 'DryCELL technology, Crew neck, Short sleeves, Black', 1499, 120, @mens_fashion_id, 1, NOW());

-- Women's Fashion Category
INSERT INTO products (name, description, price, stock, category_id, is_active, created_at) VALUES
('W Women Anarkali Kurta', 'Rayon fabric, Printed design, 3/4th sleeves, Maroon', 1999, 90, @womens_fashion_id, 1, NOW()),
('Biba Women Palazzo Pants', 'Cotton blend, Printed, Elastic waistband, Multicolor', 1299, 100, @womens_fashion_id, 1, NOW()),
('ALDO Women Heeled Sandals', 'Block heel, Ankle strap, Synthetic upper, Nude Pink', 6999, 50, @womens_fashion_id, 1, NOW()),
('Tanishq Gold Hoop Earrings', '18K Gold, Lightweight design, Classic hoops, 4.2 grams', 22500, 20, @womens_fashion_id, 1, NOW()),
('Fastrack Analog Watch for Women', 'Stainless steel case, Leather strap, Silver dial', 2495, 60, @womens_fashion_id, 1, NOW()),
('FabIndia Cotton Silk Saree', 'Hand woven, Zari border, Lightweight, Green with gold border', 4999, 40, @womens_fashion_id, 1, NOW());

-- Home, Kitchen, Pets Category
INSERT INTO products (name, description, price, stock, category_id, is_active, created_at) VALUES
('Philips Air Fryer HD9252/90', '4.1L capacity, Rapid Air Technology, Touch screen, Black', 7999, 35, @home_kitchen_id, 1, NOW()),
('Prestige Induction Cooktop', '2000W, Push button control, Anti-magnetic wall, Black', 2999, 50, @home_kitchen_id, 1, NOW()),
('Cello Opalware Dinner Set 27 Pcs', 'Microwave safe, Break resistant, Floral print', 2299, 40, @home_kitchen_id, 1, NOW()),
('Borosil Glass Storage Containers Set', '5 pieces, Airtight lids, Microwave safe, Klip N Store', 1199, 70, @home_kitchen_id, 1, NOW()),
('Pedigree Adult Dog Food', '10kg pack, Chicken & Vegetables, Complete nutrition', 1899, 45, @home_kitchen_id, 1, NOW()),
('Whiskas Cat Food Tuna Flavor', '3kg pack, Complete balanced nutrition, For adult cats', 1299, 55, @home_kitchen_id, 1, NOW());

-- Beauty, Health, Grocery Category
INSERT INTO products (name, description, price, stock, category_id, is_active, created_at) VALUES
('Lakme 9 to 5 Mousse Foundation', 'Matte finish, Oil-free, SPF 15, Natural Almond', 775, 80, @beauty_id, 1, NOW()),
('Maybelline Colossal Kajal', '12-hour smudge proof, Rich black, Waterproof', 275, 150, @beauty_id, 1, NOW()),
('Nivea Body Lotion 400ml', 'Deep moisture, 48-hour hydration, Shea butter', 349, 100, @beauty_id, 1, NOW()),
('Omron Digital Blood Pressure Monitor', 'Upper arm type, Memory function, Irregular heartbeat detection', 2199, 40, @beauty_id, 1, NOW()),
('Himalaya Ashwagandha Tablets', '60 tablets, Pure herbs, Stress relief, General wellness', 299, 80, @beauty_id, 1, NOW()),
('Tata Sampann Moong Dal', 'Unpolished, High protein, 1kg pack', 189, 200, @beauty_id, 1, NOW());

-- Sports, Fitness, Bags, Luggage Category
INSERT INTO products (name, description, price, stock, category_id, is_active, created_at) VALUES
('Yonex Muscle Power 700 Badminton Racket', 'Full graphite, Head heavy, Strung, Black/Gray', 3999, 30, @sports_id, 1, NOW()),
('Cosco Cricket Bat Kashmir Willow', 'Full size, Short handle, Grade 2, With cover', 1899, 45, @sports_id, 1, NOW()),
('Decathlon Foam Roller', '90cm length, High density foam, For muscle recovery', 999, 60, @sports_id, 1, NOW()),
('Safari Trolley Bag 75cm', 'Polycarbonate, 4 wheels, TSA lock, Blue', 4999, 40, @sports_id, 1, NOW()),
('American Tourister Backpack', '28L capacity, Laptop compartment, Water resistant, Gray', 1899, 70, @sports_id, 1, NOW()),
('Wildcraft Duffle Bag 50L', 'Polyester, Shoulder strap, Multiple pockets, Black', 1599, 55, @sports_id, 1, NOW());

-- Toys, Baby Products, Kids' Fashion Category
INSERT INTO products (name, description, price, stock, category_id, is_active, created_at) VALUES
('LEGO Classic Creative Bricks', '300 pieces, Multiple colors, Ages 4+, Storage box', 1999, 50, @toys_id, 1, NOW()),
('Hot Wheels Track Builder', '5-Lane race track, Booster included, Ages 5+', 2499, 35, @toys_id, 1, NOW()),
('Funskool Monopoly Classic', 'Board game, 2-6 players, Ages 8+, Family game', 899, 60, @toys_id, 1, NOW()),
('Pampers Active Baby Diapers XL', '56 count pack, Up to 12 hours dry, Soft cotton feel', 1299, 80, @toys_id, 1, NOW()),
('Johnson''s Baby Shampoo 500ml', 'No more tears formula, Gentle cleansing, Mild', 425, 100, @toys_id, 1, NOW()),
('UCB Kids T-shirt and Shorts Set', 'Pure cotton, Printed design, Ages 4-6, Blue', 999, 70, @toys_id, 1, NOW());

-- Car, Motorbike, Industrial Category
INSERT INTO products (name, description, price, stock, category_id, is_active, created_at) VALUES
('Castrol EDGE 5W-30 Engine Oil 4L', 'Full synthetic, Titanium FST, For petrol cars', 3199, 40, @car_id, 1, NOW()),
('Philips Crystal Vision H4 Headlight', 'Set of 2, 4300K white light, 60/55W', 1899, 55, @car_id, 1, NOW()),
('CEAT Milaze X3 Tyre 165/80 R14', 'Tubeless, Fuel efficient, High mileage, For Maruti cars', 4599, 25, @car_id, 1, NOW()),
('Studds Thunder Helmet', 'Full face, ISI certified, Matt black, Free size', 1399, 60, @car_id, 1, NOW()),
('Bosch GSB 501 Impact Drill', '500W, 13mm chuck, Variable speed, Professional', 2999, 30, @car_id, 1, NOW()),
('Stanley 68 Piece Tool Kit', 'Screwdrivers, pliers, wrenches, Carry case included', 4499, 25, @car_id, 1, NOW());

-- Books Category
INSERT INTO products (name, description, price, stock, category_id, is_active, created_at) VALUES
('Atomic Habits by James Clear', 'Paperback, Self-help, Building good habits, Bestseller', 449, 100, @books_id, 1, NOW()),
('The Psychology of Money by Morgan Housel', 'Paperback, Finance, Timeless lessons on wealth', 399, 80, @books_id, 1, NOW()),
('Harry Potter Complete Collection', '7 books box set, Paperback, J.K. Rowling', 2799, 40, @books_id, 1, NOW()),
('NCERT Physics Class 12', 'Textbook, Part 1 & 2 set, Latest edition', 349, 150, @books_id, 1, NOW()),
('Rich Dad Poor Dad by Robert Kiyosaki', 'Paperback, Personal finance, Investing guide', 399, 90, @books_id, 1, NOW()),
('Wings of Fire by A.P.J. Abdul Kalam', 'Paperback, Autobiography, Inspirational', 299, 70, @books_id, 1, NOW());

-- ===============================
-- INSERT PRODUCT IMAGES
-- Using real product images from public CDNs
-- ===============================

-- Mobiles, Computers images
INSERT INTO product_images (product_id, image_url, is_primary) VALUES
((SELECT product_id FROM products WHERE name = 'Samsung Galaxy S24 Ultra' LIMIT 1), 'https://images.samsung.com/is/image/samsung/p6pim/in/2401/gallery/in-galaxy-s24-ultra-s928-sm-s928bztdins-539573174', TRUE),
((SELECT product_id FROM products WHERE name = 'Apple iPhone 15 Pro Max' LIMIT 1), 'https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/iphone-15-pro-finish-select-202309-6-7inch-naturaltitanium', TRUE),
((SELECT product_id FROM products WHERE name = 'OnePlus 12' LIMIT 1), 'https://oasis.opstatics.com/content/dam/oasis/page/2024/in/oneplus-12/specs/green-img.png', TRUE),
((SELECT product_id FROM products WHERE name = 'HP Pavilion Gaming Laptop' LIMIT 1), 'https://ssl-product-images.www8-hp.com/digmedialib/prodimg/lowres/c08425654.png', TRUE),
((SELECT product_id FROM products WHERE name = 'Lenovo IdeaPad Slim 3' LIMIT 1), 'https://p1-ofp.static.pub/medias/bWFzdGVyfHJvb3R8fGltYWdlL3BuZ3xoZTcvaDRhLzE0MDQ2NDMwMjA4MDMwLnBuZ3w/lenovo-laptop-ideapad-slim3-15-display.png', TRUE),
((SELECT product_id FROM products WHERE name = 'Apple MacBook Air M2' LIMIT 1), 'https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/macbook-air-space-gray-select-201810', TRUE);

-- TV, Appliances, Electronics images
INSERT INTO product_images (product_id, image_url, is_primary) VALUES
((SELECT product_id FROM products WHERE name = 'Sony Bravia 55" 4K Ultra HD Smart LED Google TV' LIMIT 1), 'https://m.media-amazon.com/images/I/81wxS8abrgL._SL1500_.jpg', TRUE),
((SELECT product_id FROM products WHERE name = 'Samsung 43" Crystal 4K Smart TV' LIMIT 1), 'https://m.media-amazon.com/images/I/71RwrRDQ0rL._SL1500_.jpg', TRUE),
((SELECT product_id FROM products WHERE name = 'LG 32" HD Smart TV' LIMIT 1), 'https://m.media-amazon.com/images/I/71d5fMDvq9L._SL1500_.jpg', TRUE),
((SELECT product_id FROM products WHERE name = 'Samsung 7.5 Kg Washing Machine' LIMIT 1), 'https://m.media-amazon.com/images/I/71TiPKQP8aL._SL1500_.jpg', TRUE),
((SELECT product_id FROM products WHERE name = 'LG 260L Double Door Refrigerator' LIMIT 1), 'https://m.media-amazon.com/images/I/71f1FD3qvFL._SL1500_.jpg', TRUE),
((SELECT product_id FROM products WHERE name = 'Voltas 1.5 Ton 5 Star Inverter Split AC' LIMIT 1), 'https://m.media-amazon.com/images/I/51JFb7FctDL._SL1500_.jpg', TRUE),
((SELECT product_id FROM products WHERE name = 'Sony WH-1000XM5 Wireless Headphones' LIMIT 1), 'https://m.media-amazon.com/images/I/61+btxzpfDL._SL1500_.jpg', TRUE),
((SELECT product_id FROM products WHERE name = 'JBL Flip 6 Portable Bluetooth Speaker' LIMIT 1), 'https://m.media-amazon.com/images/I/71V-VhUNzBL._SL1500_.jpg', TRUE);

-- Men's Fashion images
INSERT INTO product_images (product_id, image_url, is_primary) VALUES
((SELECT product_id FROM products WHERE name = 'Allen Solly Men Slim Fit Formal Shirt' LIMIT 1), 'https://m.media-amazon.com/images/I/51iLGcB6ecS._UL1100_.jpg', TRUE),
((SELECT product_id FROM products WHERE name = 'Levi''s 511 Slim Fit Jeans' LIMIT 1), 'https://m.media-amazon.com/images/I/71QmL6VkzYL._UL1500_.jpg', TRUE),
((SELECT product_id FROM products WHERE name = 'Nike Air Max 270 Running Shoes' LIMIT 1), 'https://m.media-amazon.com/images/I/71LIjR+3DOL._UL1500_.jpg', TRUE),
((SELECT product_id FROM products WHERE name = 'Tommy Hilfiger Leather Belt' LIMIT 1), 'https://m.media-amazon.com/images/I/71xZB8QbsyL._UL1500_.jpg', TRUE),
((SELECT product_id FROM products WHERE name = 'Raymond Wool Blend Blazer' LIMIT 1), 'https://m.media-amazon.com/images/I/51sQc+s67fL._UL1100_.jpg', TRUE),
((SELECT product_id FROM products WHERE name = 'Puma Men Training T-shirt' LIMIT 1), 'https://m.media-amazon.com/images/I/61SqO046kUL._UL1200_.jpg', TRUE);

-- Women's Fashion images
INSERT INTO product_images (product_id, image_url, is_primary) VALUES
((SELECT product_id FROM products WHERE name = 'W Women Anarkali Kurta' LIMIT 1), 'https://m.media-amazon.com/images/I/61B14NrhtyL._UL1100_.jpg', TRUE),
((SELECT product_id FROM products WHERE name = 'Biba Women Palazzo Pants' LIMIT 1), 'https://m.media-amazon.com/images/I/71Jh2u37paL._UL1500_.jpg', TRUE),
((SELECT product_id FROM products WHERE name = 'ALDO Women Heeled Sandals' LIMIT 1), 'https://m.media-amazon.com/images/I/71Ai9bQYTWL._UL1500_.jpg', TRUE),
((SELECT product_id FROM products WHERE name = 'Tanishq Gold Hoop Earrings' LIMIT 1), 'https://m.media-amazon.com/images/I/51HS3y4NfML._UL1000_.jpg', TRUE),
((SELECT product_id FROM products WHERE name = 'Fastrack Analog Watch for Women' LIMIT 1), 'https://m.media-amazon.com/images/I/61ZC7FXJL5L._UL1500_.jpg', TRUE),
((SELECT product_id FROM products WHERE name = 'FabIndia Cotton Silk Saree' LIMIT 1), 'https://m.media-amazon.com/images/I/81c5e5yZFdL._UL1500_.jpg', TRUE);

-- Home, Kitchen, Pets images
INSERT INTO product_images (product_id, image_url, is_primary) VALUES
((SELECT product_id FROM products WHERE name = 'Philips Air Fryer HD9252/90' LIMIT 1), 'https://m.media-amazon.com/images/I/512DXHK59DL._SL1100_.jpg', TRUE),
((SELECT product_id FROM products WHERE name = 'Prestige Induction Cooktop' LIMIT 1), 'https://m.media-amazon.com/images/I/71iKFfm-tDL._SL1500_.jpg', TRUE),
((SELECT product_id FROM products WHERE name = 'Cello Opalware Dinner Set 27 Pcs' LIMIT 1), 'https://m.media-amazon.com/images/I/61QUDs75PIL._SL1500_.jpg', TRUE),
((SELECT product_id FROM products WHERE name = 'Borosil Glass Storage Containers Set' LIMIT 1), 'https://m.media-amazon.com/images/I/81T5rh+PlgL._SL1500_.jpg', TRUE),
((SELECT product_id FROM products WHERE name = 'Pedigree Adult Dog Food' LIMIT 1), 'https://m.media-amazon.com/images/I/71L9kMn-TlL._SL1500_.jpg', TRUE),
((SELECT product_id FROM products WHERE name = 'Whiskas Cat Food Tuna Flavor' LIMIT 1), 'https://m.media-amazon.com/images/I/71hfYJh4SQL._SL1500_.jpg', TRUE);

-- Beauty, Health, Grocery images
INSERT INTO product_images (product_id, image_url, is_primary) VALUES
((SELECT product_id FROM products WHERE name = 'Lakme 9 to 5 Mousse Foundation' LIMIT 1), 'https://m.media-amazon.com/images/I/51Y1MbOS5hL._SL1200_.jpg', TRUE),
((SELECT product_id FROM products WHERE name = 'Maybelline Colossal Kajal' LIMIT 1), 'https://m.media-amazon.com/images/I/51jLgGE9URL._SL1500_.jpg', TRUE),
((SELECT product_id FROM products WHERE name = 'Nivea Body Lotion 400ml' LIMIT 1), 'https://m.media-amazon.com/images/I/51kU3JMmDdL._SL1200_.jpg', TRUE),
((SELECT product_id FROM products WHERE name = 'Omron Digital Blood Pressure Monitor' LIMIT 1), 'https://m.media-amazon.com/images/I/51ciqiP5QnL._SL1500_.jpg', TRUE),
((SELECT product_id FROM products WHERE name = 'Himalaya Ashwagandha Tablets' LIMIT 1), 'https://m.media-amazon.com/images/I/61F27jlYiUL._SL1500_.jpg', TRUE),
((SELECT product_id FROM products WHERE name = 'Tata Sampann Moong Dal' LIMIT 1), 'https://m.media-amazon.com/images/I/61eK6x3vh6L._SL1000_.jpg', TRUE);

-- Sports images
INSERT INTO product_images (product_id, image_url, is_primary) VALUES
((SELECT product_id FROM products WHERE name = 'Yonex Muscle Power 700 Badminton Racket' LIMIT 1), 'https://m.media-amazon.com/images/I/41kzyrSH6fL._SL1500_.jpg', TRUE),
((SELECT product_id FROM products WHERE name = 'Cosco Cricket Bat Kashmir Willow' LIMIT 1), 'https://m.media-amazon.com/images/I/41J7aQx7yFL._SL1500_.jpg', TRUE),
((SELECT product_id FROM products WHERE name = 'Decathlon Foam Roller' LIMIT 1), 'https://m.media-amazon.com/images/I/31qrSPPw3gL._SL500_.jpg', TRUE),
((SELECT product_id FROM products WHERE name = 'Safari Trolley Bag 75cm' LIMIT 1), 'https://m.media-amazon.com/images/I/71FKBiRxzHL._SL1500_.jpg', TRUE),
((SELECT product_id FROM products WHERE name = 'American Tourister Backpack' LIMIT 1), 'https://m.media-amazon.com/images/I/81RaO0YxCML._SL1500_.jpg', TRUE),
((SELECT product_id FROM products WHERE name = 'Wildcraft Duffle Bag 50L' LIMIT 1), 'https://m.media-amazon.com/images/I/71GgDfjxUPL._SL1500_.jpg', TRUE);

-- Toys, Baby Products images
INSERT INTO product_images (product_id, image_url, is_primary) VALUES
((SELECT product_id FROM products WHERE name = 'LEGO Classic Creative Bricks' LIMIT 1), 'https://m.media-amazon.com/images/I/91HwsLVMVnL._SL1500_.jpg', TRUE),
((SELECT product_id FROM products WHERE name = 'Hot Wheels Track Builder' LIMIT 1), 'https://m.media-amazon.com/images/I/81FIBjqbZ1L._SL1500_.jpg', TRUE),
((SELECT product_id FROM products WHERE name = 'Funskool Monopoly Classic' LIMIT 1), 'https://m.media-amazon.com/images/I/81oC5pYhh2L._SL1500_.jpg', TRUE),
((SELECT product_id FROM products WHERE name = 'Pampers Active Baby Diapers XL' LIMIT 1), 'https://m.media-amazon.com/images/I/71kNJc12SQL._SL1500_.jpg', TRUE),
((SELECT product_id FROM products WHERE name = 'Johnson''s Baby Shampoo 500ml' LIMIT 1), 'https://m.media-amazon.com/images/I/51ISF9FGAAL._SL1100_.jpg', TRUE),
((SELECT product_id FROM products WHERE name = 'UCB Kids T-shirt and Shorts Set' LIMIT 1), 'https://m.media-amazon.com/images/I/71q+G4KYFSL._UL1500_.jpg', TRUE);

-- Car, Motorbike, Industrial images
INSERT INTO product_images (product_id, image_url, is_primary) VALUES
((SELECT product_id FROM products WHERE name = 'Castrol EDGE 5W-30 Engine Oil 4L' LIMIT 1), 'https://m.media-amazon.com/images/I/61Jt0LVqURL._SL1500_.jpg', TRUE),
((SELECT product_id FROM products WHERE name = 'Philips Crystal Vision H4 Headlight' LIMIT 1), 'https://m.media-amazon.com/images/I/61MH2Di7R7L._SL1500_.jpg', TRUE),
((SELECT product_id FROM products WHERE name = 'CEAT Milaze X3 Tyre 165/80 R14' LIMIT 1), 'https://m.media-amazon.com/images/I/71kK8dXCURL._SL1500_.jpg', TRUE),
((SELECT product_id FROM products WHERE name = 'Studds Thunder Helmet' LIMIT 1), 'https://m.media-amazon.com/images/I/51VFQW46RgL._SL1100_.jpg', TRUE),
((SELECT product_id FROM products WHERE name = 'Bosch GSB 501 Impact Drill' LIMIT 1), 'https://m.media-amazon.com/images/I/51NzNJQ7WjL._SL1500_.jpg', TRUE),
((SELECT product_id FROM products WHERE name = 'Stanley 68 Piece Tool Kit' LIMIT 1), 'https://m.media-amazon.com/images/I/91YiD4J07KL._SL1500_.jpg', TRUE);

-- Books images
INSERT INTO product_images (product_id, image_url, is_primary) VALUES
((SELECT product_id FROM products WHERE name = 'Atomic Habits by James Clear' LIMIT 1), 'https://m.media-amazon.com/images/I/81YkqyaFVEL._SL1500_.jpg', TRUE),
((SELECT product_id FROM products WHERE name = 'The Psychology of Money by Morgan Housel' LIMIT 1), 'https://m.media-amazon.com/images/I/81Dky+tD+pL._SL1500_.jpg', TRUE),
((SELECT product_id FROM products WHERE name = 'Harry Potter Complete Collection' LIMIT 1), 'https://m.media-amazon.com/images/I/71rOzy4cyAL._SL1000_.jpg', TRUE),
((SELECT product_id FROM products WHERE name = 'NCERT Physics Class 12' LIMIT 1), 'https://m.media-amazon.com/images/I/81DVFsECXmL._SL1500_.jpg', TRUE),
((SELECT product_id FROM products WHERE name = 'Rich Dad Poor Dad by Robert Kiyosaki' LIMIT 1), 'https://m.media-amazon.com/images/I/81bsw6fnUiL._SL1500_.jpg', TRUE),
((SELECT product_id FROM products WHERE name = 'Wings of Fire by A.P.J. Abdul Kalam' LIMIT 1), 'https://m.media-amazon.com/images/I/81Ld1ULAALSL._SL1500_.jpg', TRUE);

-- ===============================
-- VERIFY DATA
-- ===============================
SELECT 'Categories:' as Info, COUNT(*) as Count FROM categories;
SELECT 'Products:' as Info, COUNT(*) as Count FROM products;
SELECT 'Product Images:' as Info, COUNT(*) as Count FROM product_images;
SELECT c.category_name as Category, COUNT(p.product_id) as Products
FROM categories c 
LEFT JOIN products p ON c.category_id = p.category_id 
GROUP BY c.category_id, c.category_name
ORDER BY c.category_id;
