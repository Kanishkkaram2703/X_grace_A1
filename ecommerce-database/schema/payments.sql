USE ecommerce_db;

CREATE TABLE payments (
    payment_id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT UNIQUE,
    payment_method ENUM('CARD','UPI','NETBANKING','COD'),
    payment_status ENUM('SUCCESS','FAILED'),
    transaction_id VARCHAR(100),
    paid_at DATETIME,

    CONSTRAINT fk_payment_order
        FOREIGN KEY (order_id)
        REFERENCES orders(order_id)
        ON DELETE CASCADE
);
