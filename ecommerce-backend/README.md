# E-Commerce Backend API

Spring Boot 3.x backend for the X_Grace E-Commerce application.

## Tech Stack

- **Java**: 21
- **Framework**: Spring Boot 3.2.1
- **ORM**: Spring Data JPA (Hibernate)
- **Security**: Spring Security + JWT
- **Database**: MySQL 8+
- **Build**: Maven

## Prerequisites

1. **Java 21** - [Download](https://adoptium.net/)
2. **Maven 3.9+** - [Download](https://maven.apache.org/download.cgi)
3. **MySQL 8+** - Running with `ecommerce_db` database created

## Quick Start

### 1. Configure Database Connection

Edit `src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/ecommerce_db
spring.datasource.username=root
spring.datasource.password=YOUR_PASSWORD_HERE
```

### 2. Build & Run

```bash
# Build the project
mvn clean compile

# Run the application
mvn spring-boot:run
```

The API will start at `http://localhost:8080`

## Project Structure

```
src/main/java/com/xgrace/ecommerce/
├── EcommerceApplication.java    # Main entry point
├── config/                      # Configuration classes
│   └── CorsConfig.java
├── entity/                      # JPA Entities (9 entities)
│   ├── User.java, Category.java, Product.java
│   ├── ProductImage.java, Cart.java, CartItem.java
│   └── Order.java, OrderItem.java, Payment.java
├── repository/                  # JPA Repositories (9 interfaces)
├── dto/                         # Data Transfer Objects
│   ├── request/                 # LoginRequest, RegisterRequest
│   └── response/                # ApiResponse, UserResponse
└── exception/                   # Exception handling
    └── GlobalExceptionHandler.java
```

## Database Tables Mapped

| Entity | Table | Key Relationships |
|--------|-------|-------------------|
| User | `users` | → Cart (1:1), → Orders (1:N) |
| Category | `categories` | → Products (1:N), self-ref parent |
| Product | `products` | → Category, → Images (1:N) |
| ProductImage | `product_images` | → Product |
| Cart | `cart` | → User (1:1), → CartItems (1:N) |
| CartItem | `cart_items` | → Cart, → Product |
| Order | `orders` | → User, → OrderItems (1:N), → Payment (1:1) |
| OrderItem | `order_items` | → Order, → Product |
| Payment | `payments` | → Order (1:1) |

## Next Steps

1. ✅ Entity Layer (Complete)
2. ✅ Repository Layer (Complete)
3. ✅ DTOs & Exception Handling (Complete)
4. 🔲 JWT Security Setup
5. 🔲 Service Layer
6. 🔲 Controller Layer (REST APIs)

## API Response Format

All endpoints return a consistent response:

```json
{
  "success": true,
  "message": "Operation completed",
  "data": { ... },
  "timestamp": "2026-01-12T19:00:00"
}
```

## Authors

X_Grace Internship Team
