# FoodExpress Backend — Spring Boot + MySQL + JWT

## Quick Start

### 1. MySQL Setup
```sql
CREATE DATABASE foodexpress_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 2. Configure application.properties
```properties
spring.datasource.password=YOUR_MYSQL_PASSWORD
spring.mail.username=your-email@gmail.com
spring.mail.password=your-gmail-app-password   # Generate at myaccount.google.com/apppasswords
app.mail.contact-recipient=your-email@gmail.com
app.cors.allowed-origins=http://localhost:3000
```

### 3. Run Backend
```bash
cd foodexpress-backend
./mvnw spring-boot:run
# Server starts at http://localhost:8080
```

### 4. Run Frontend
```bash
cd foodexpress-frontend    # your existing React project
npm install && npm start
# App starts at http://localhost:3000
```

---

## API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET  | /api/health              | Public | Server health check |
| POST | /api/auth/signup         | Public | Register |
| POST | /api/auth/login          | Public | Login → JWT |
| GET  | /api/auth/profile        | JWT | Get my profile |
| PUT  | /api/auth/profile        | JWT | Update profile |
| GET  | /api/foods               | Public | All foods |
| GET  | /api/foods/category/{id} | Public | By category |
| GET  | /api/foods/search?q=     | Public | Search |
| POST | /api/foods               | ADMIN | Add food |
| PUT  | /api/foods/{id}          | ADMIN | Update food |
| DELETE | /api/foods/{id}        | ADMIN | Soft-delete food |
| GET  | /api/orders              | JWT | My orders |
| POST | /api/orders              | JWT | Place order |
| GET  | /api/orders/track/{id}   | JWT | Track order |
| GET  | /api/cart                | JWT | Get cart |
| POST | /api/cart/add            | JWT | Add to cart |
| PATCH| /api/cart/item/{id}      | JWT | Update qty |
| DELETE | /api/cart/clear        | JWT | Clear cart |
| GET  | /api/favorites           | JWT | Get favorites |
| POST | /api/favorites           | JWT | Add favorite |
| DELETE | /api/favorites/{foodId}| JWT | Remove favorite |
| GET  | /api/loyalty/history     | JWT | Loyalty history |
| GET  | /api/loyalty/summary     | JWT | Loyalty summary |
| POST | /api/reviews             | JWT | Add review |
| GET  | /api/reviews/food/{id}   | Public | Food reviews |
| GET  | /api/notifications       | JWT | My notifications |
| PATCH| /api/notifications/mark-all-read | JWT | Mark all read |
| POST | /api/contact             | Public | Send contact message |

## Database Schema (Auto-created by Hibernate)
- users, carts, cart_items
- foods, orders, order_items
- favorites, loyalty_transactions
- reviews, notifications, contact_messages

## JWT Usage
Add header to protected requests:
```
Authorization: Bearer <your-jwt-token>
```
Token valid for 24 hours (configurable via app.jwt.expiration).
