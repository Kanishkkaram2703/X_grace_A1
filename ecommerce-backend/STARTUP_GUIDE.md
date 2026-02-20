# X-Grace E-Commerce Backend - Startup Guide

## 📋 Prerequisites

Before starting the application, ensure you have:

1. **Java 21** installed
   ```bash
   java -version
   ```

2. **MySQL** running on port 3306
   - Database name: `ecommerce_db`
   - Username: `root`
   - Password: `@tejas890@`

3. **Create the database** (if not exists):
   ```sql
   CREATE DATABASE IF NOT EXISTS ecommerce_db;
   ```

---

## 🚀 How to Start the Application

### Option 1: Using Maven Wrapper (Recommended)

Open terminal in the `ecommerce-backend` folder and run:

```bash
# Windows (PowerShell)
java "-Dmaven.multiModuleProjectDirectory=." -classpath ".mvn\wrapper\maven-wrapper.jar" org.apache.maven.wrapper.MavenWrapperMain spring-boot:run

# Or using cmd
cmd /c mvnw.cmd spring-boot:run
```

### Option 2: Using Maven (if installed globally)

```bash
mvn spring-boot:run
```

### Option 3: Build and Run JAR

```bash
# Build the project
mvn clean package -DskipTests

# Run the JAR
java -jar target/ecommerce-0.0.1-SNAPSHOT.jar
```

---

## 🌐 Accessing the Application

Once started, the server runs at: **http://localhost:8080**

### Public Endpoints (No Authentication Required)

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/` | GET | Welcome page with API info |
| `/api/health` | GET | Health check |
| `/api/products` | GET | Get all products |
| `/api/products/{id}` | GET | Get product by ID |
| `/api/categories` | GET | Get all categories |
| `/api/auth/register` | POST | Register new user |
| `/api/auth/login` | POST | Login and get JWT token |

### Protected Endpoints (Requires JWT Token)

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/cart` | GET | Get user's cart |
| `/api/cart/add` | POST | Add item to cart |
| `/api/orders` | GET | Get user's orders |
| `/api/orders` | POST | Place an order |
| `/api/profile` | GET | Get user profile |

---

## 🔐 Authentication Flow

### 1. Register a New User

```bash
POST http://localhost:8080/api/auth/register
Content-Type: application/json

{
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "password": "password123",
    "phone": "1234567890"
}
```

### 2. Login to Get JWT Token

```bash
POST http://localhost:8080/api/auth/login
Content-Type: application/json

{
    "email": "john@example.com",
    "password": "password123"
}
```

**Response:**
```json
{
    "success": true,
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": { ... }
}
```

### 3. Use Token for Protected Endpoints

Add the token to the `Authorization` header:

```bash
GET http://localhost:8080/api/cart
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

---

## 🔧 Configuration

Configuration is in `src/main/resources/application.properties`:

| Property | Value | Description |
|----------|-------|-------------|
| `server.port` | 8080 | Server port |
| `spring.datasource.url` | jdbc:mysql://localhost:3306/ecommerce_db | Database URL |
| `jwt.expiration` | 86400000 | Token expiry (24 hours) |

---

## 🛑 Stopping the Application

Press `Ctrl + C` in the terminal where the application is running.

---

## 📁 Project Structure

```
ecommerce-backend/
├── src/main/java/com/xgrace/ecommerce/
│   ├── controller/     # REST API Controllers
│   ├── service/        # Business Logic
│   ├── repository/     # Database Access
│   ├── entity/         # JPA Entities
│   ├── dto/            # Data Transfer Objects
│   ├── security/       # JWT & Security Config
│   └── exception/      # Exception Handlers
├── src/main/resources/
│   └── application.properties
├── pom.xml
└── mvnw.cmd            # Maven Wrapper
```

---

## ✅ Quick Test

After starting, open your browser:

1. **Home**: http://localhost:8080/
2. **Products**: http://localhost:8080/api/products
3. **Categories**: http://localhost:8080/api/categories

---

## 🐛 Troubleshooting

### Error: "Connection refused" on database
- Ensure MySQL is running
- Check database name and credentials in `application.properties`

### Error: "Port 8080 already in use"
- Stop other applications using port 8080
- Or change the port in `application.properties`

### Error: "Maven not found"
- Use the Maven Wrapper command shown in Option 1 above
