# FoodExpress Backend — IntelliJ IDEA Setup + Postman Testing Guide

---

## PART 1 — INTELLIJ IDEA SETUP

### Step 1 — Open Project in IntelliJ IDEA

1. Launch **IntelliJ IDEA** (Community or Ultimate)
2. Click **File → Open**
3. Navigate to the `foodexpress-backend` folder
4. Select the folder and click **OK**
5. When prompted: **"Open as Maven Project"** — click **Yes**
6. Wait for IntelliJ to index the project (bottom progress bar)

---

### Step 2 — Set Java 21 SDK

1. **File → Project Structure** (Ctrl+Alt+Shift+S)
2. Under **Project → SDK**: select **Java 21** (if not listed, click **Add SDK → Download JDK → choose 21**)
3. Under **Project → Language level**: select **21**
4. Click **Apply → OK**

Also set compiler:
1. **File → Settings → Build, Execution, Deployment → Compiler → Java Compiler**
2. Set **Project bytecode version** to `21`

---

### Step 3 — Enable Annotation Processing (Lombok)

1. **File → Settings → Build, Execution, Deployment → Compiler → Annotation Processors**
2. Tick **Enable annotation processing**
3. Click **Apply → OK**

---

### Step 4 — Install Lombok Plugin

1. **File → Settings → Plugins**
2. Search for **Lombok**
3. Click **Install** → Restart IntelliJ

---

### Step 5 — Load Maven Dependencies

In the **Maven panel** (right sidebar):
1. Click the **Reload All Maven Projects** button (circular arrows icon)
2. Wait for all dependencies to download (~2-3 minutes first time)
3. Verify no red errors in the Maven panel

Or via terminal in IntelliJ:
```bash
mvn clean install -DskipTests
```

---

### Step 6 — MySQL Database Setup

Open **MySQL Workbench** or any MySQL client and run:

```sql
-- Create database
CREATE DATABASE IF NOT EXISTS foodexpress_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

-- Verify
SHOW DATABASES;
```

Hibernate will auto-create all tables on first startup (`ddl-auto=update`).

---

### Step 7 — Configure application.properties

Open `src/main/resources/application.properties` and update:

```properties
# === REQUIRED — change these ===
spring.datasource.password=YOUR_MYSQL_ROOT_PASSWORD

# === EMAIL — optional (app works fine without it) ===
# To enable email: set to true and fill credentials below
app.mail.enabled=false

# When enabled, set these:
spring.mail.username=youremail@gmail.com
spring.mail.password=abcd efgh ijkl mnop   ← 16-char Gmail App Password
app.mail.contact-recipient=youremail@gmail.com
```

#### How to generate Gmail App Password:
1. Go to **myaccount.google.com**
2. Click **Security**
3. Under "How you sign in to Google", click **2-Step Verification** → enable it
4. Go back to Security → search **App passwords**
5. Select app: **Mail** | Select device: **Other** → type "FoodExpress"
6. Click **Generate** → copy the 16-character password
7. Paste into `spring.mail.password` (include spaces or remove them — both work)

---

### Step 8 — Environment Variables (Optional but Recommended)

Instead of storing credentials in application.properties, use IntelliJ run configuration:

1. **Run → Edit Configurations**
2. Select **FoodExpressApplication**
3. Click **Modify options → Environment variables**
4. Add:
```
MYSQL_PASSWORD=your_password
MAIL_USERNAME=your@gmail.com
MAIL_PASSWORD=your_app_password
MAIL_ENABLED=true
```
5. In application.properties, reference them:
```properties
spring.datasource.password=${MYSQL_PASSWORD:your_password_here}
spring.mail.username=${MAIL_USERNAME:}
spring.mail.password=${MAIL_PASSWORD:}
app.mail.enabled=${MAIL_ENABLED:false}
```

---

### Step 9 — Run the Backend

#### Option A — Using IntelliJ Run button:
1. Open `FoodExpressApplication.java`
2. Click the green **Run** button (▶) next to the `main` method
3. Or press **Shift + F10**

#### Option B — Using Maven in terminal:
```bash
mvn spring-boot:run
```

#### Option C — Build and run JAR:
```bash
mvn clean package -DskipTests
java -jar target/foodexpress-backend-1.0.0.jar
```

#### Expected startup output:
```
Started FoodExpressApplication in 4.2 seconds
Tomcat started on port 8080
```

#### Verify it's running:
```
GET http://localhost:8080/api/health
```
Expected: `{"success":true,"message":"OK","data":{"status":"UP"}}`

---

### Step 10 — Run the Frontend

Open a **new terminal** (not the IntelliJ one):
```bash
cd foodexpress-frontend
npm install
npm start
```
App opens at **http://localhost:3000**

---

---

## PART 2 — POSTMAN TESTING GUIDE

### Initial Setup

1. Download **Postman** from postman.com
2. Create a new **Collection** named `FoodExpress API`
3. Set a **Collection Variable**: `baseUrl = http://localhost:8080/api`
4. Create another variable: `token = ` (empty for now — filled after login)

### Global Headers (apply to all requests)
```
Content-Type: application/json
Accept: application/json
```

### Auth Header (for protected endpoints)
```
Authorization: Bearer {{token}}
```

---

### TEST 1 — Health Check

```
Method: GET
URL: {{baseUrl}}/health
Auth: None
```

**Expected Response (200):**
```json
{
  "success": true,
  "message": "OK",
  "data": {
    "status": "UP",
    "service": "FoodExpress API"
  }
}
```

---

### TEST 2 — Signup

```
Method: POST
URL: {{baseUrl}}/auth/signup
Auth: None
Body (raw JSON):
```
```json
{
  "name": "Rajan Kumar",
  "email": "rajan@example.com",
  "password": "test1234",
  "phone": "9876543210",
  "address": "42 Anna Salai, Chennai"
}
```

**Expected Response (201):**
```json
{
  "success": true,
  "message": "Account created successfully",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiJ9...",
    "type": "Bearer",
    "id": 1,
    "name": "Rajan Kumar",
    "email": "rajan@example.com",
    "role": "USER",
    "loyaltyPoints": 0,
    "totalOrders": 0,
    "memberSince": "2025-01-15"
  }
}
```

**IMPORTANT:** Copy the `token` value from the response.
In Postman Collection Variables, set `token = <paste token here>`

**Error Cases:**
- Duplicate email → `409 Conflict` with `"Email already registered"`
- Missing name → `400 Bad Request` with validation errors

---

### TEST 3 — Login

```
Method: POST
URL: {{baseUrl}}/auth/login
Auth: None
Body:
```
```json
{
  "email": "rajan@example.com",
  "password": "test1234"
}
```

**Expected Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiJ9...",
    "type": "Bearer",
    "id": 1,
    "name": "Rajan Kumar",
    "email": "rajan@example.com",
    "role": "USER",
    "loyaltyPoints": 0,
    "totalOrders": 0
  }
}
```

**Postman Tip — Auto-save token:**
In the Login request → Tests tab, add:
```javascript
if (pm.response.code === 200) {
    const data = pm.response.json();
    pm.collectionVariables.set("token", data.data.token);
    console.log("Token saved:", data.data.token.substring(0, 30) + "...");
}
```

**Error Cases:**
- Wrong password → `401 Unauthorized` `"Invalid email or password"`
- Invalid email format → `400 Bad Request`

---

### TEST 4 — Get Profile

```
Method: GET
URL: {{baseUrl}}/auth/profile
Auth: Bearer Token → {{token}}
```

**Expected Response (200):**
```json
{
  "success": true,
  "message": "OK",
  "data": {
    "id": 1,
    "name": "Rajan Kumar",
    "email": "rajan@example.com",
    "loyaltyPoints": 0,
    "totalOrders": 0
  }
}
```

---

### TEST 5 — Update Profile

```
Method: PUT
URL: {{baseUrl}}/auth/profile
Auth: Bearer Token → {{token}}
Body:
```
```json
{
  "name": "Rajan R Kumar",
  "phone": "9123456789",
  "address": "15 T Nagar, Chennai 600017"
}
```

**Expected Response (200):**
```json
{
  "success": true,
  "message": "Profile updated successfully",
  "data": {
    "name": "Rajan R Kumar",
    "phone": "9123456789",
    "address": "15 T Nagar, Chennai 600017"
  }
}
```

---

### TEST 6 — Get All Foods

```
Method: GET
URL: {{baseUrl}}/foods
Auth: None (public endpoint)
```

**Expected Response (200):**
```json
{
  "success": true,
  "data": []
}
```
> Note: Empty until you add foods via the admin endpoint (requires ADMIN role).

---

### TEST 7 — Place an Order

```
Method: POST
URL: {{baseUrl}}/orders
Auth: Bearer Token → {{token}}
Body:
```
```json
{
  "deliveryAddress": "42 Anna Salai, Chennai 600002",
  "pointsToRedeem": 0,
  "items": [
    {
      "foodId": 1,
      "foodName": "Chicken Biryani",
      "quantity": 2,
      "unitPrice": 299.00,
      "foodImage": "https://example.com/biryani.jpg",
      "customInstructions": "Extra gravy please"
    },
    {
      "foodId": 2,
      "foodName": "Paneer Butter Masala",
      "quantity": 1,
      "unitPrice": 249.00,
      "customInstructions": null
    }
  ]
}
```

**Expected Response (201):**
```json
{
  "success": true,
  "message": "Order placed successfully",
  "data": {
    "id": 1,
    "trackingId": "FX-482910",
    "totalAmount": 849.99,
    "deliveryFee": 2.99,
    "deliveryAddress": "42 Anna Salai, Chennai 600002",
    "status": "CONFIRMED",
    "estimatedDeliveryTime": "2025-01-15T14:35:00",
    "createdAt": "2025-01-15T14:00:00",
    "items": [...],
    "pointsEarned": 10,
    "pointsRedeemed": 0,
    "discountApplied": 0.00
  }
}
```

**Place Order with Loyalty Points Redemption:**
```json
{
  "deliveryAddress": "42 Anna Salai, Chennai",
  "pointsToRedeem": 100,
  "items": [
    {
      "foodId": 1,
      "foodName": "Burger",
      "quantity": 1,
      "unitPrice": 199.00
    }
  ]
}
```
`100 points = Rs.1 discount` applied automatically.

---

### TEST 8 — Get Order History

```
Method: GET
URL: {{baseUrl}}/orders
Auth: Bearer Token → {{token}}
```

**Expected Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "trackingId": "FX-482910",
      "totalAmount": 849.99,
      "status": "CONFIRMED",
      "createdAt": "2025-01-15T14:00:00",
      "items": [...]
    }
  ]
}
```

---

### TEST 9 — Track Order

```
Method: GET
URL: {{baseUrl}}/orders/track/FX-482910
Auth: Bearer Token → {{token}}
```

Replace `FX-482910` with your actual tracking ID.

---

### TEST 10 — Add to Cart

```
Method: POST
URL: {{baseUrl}}/cart/add
Auth: Bearer Token → {{token}}
Body:
```
```json
{
  "foodId": 1,
  "foodName": "Chicken Biryani",
  "price": 299.00,
  "quantity": 1,
  "image": "https://example.com/biryani.jpg",
  "customInstructions": "Less spicy"
}
```

**Expected Response (200):**
```json
{
  "success": true,
  "message": "Added to cart",
  "data": {
    "cartId": 1,
    "items": [
      {
        "id": 1,
        "foodId": 1,
        "foodName": "Chicken Biryani",
        "price": 299.00,
        "quantity": 1,
        "image": "...",
        "addedAt": "2025-01-15T14:00:00"
      }
    ],
    "subtotal": 299.00
  }
}
```

---

### TEST 11 — Get Cart

```
Method: GET
URL: {{baseUrl}}/cart
Auth: Bearer Token → {{token}}
```

---

### TEST 12 — Update Cart Item Quantity

```
Method: PATCH
URL: {{baseUrl}}/cart/item/1?quantity=3
Auth: Bearer Token → {{token}}
```

To remove an item, set `quantity=0`.

---

### TEST 13 — Clear Cart

```
Method: DELETE
URL: {{baseUrl}}/cart/clear
Auth: Bearer Token → {{token}}
```

---

### TEST 14 — Add to Favorites

```
Method: POST
URL: {{baseUrl}}/favorites
Auth: Bearer Token → {{token}}
Body:
```
```json
{
  "foodId": 1,
  "foodName": "Chicken Biryani",
  "image": "https://example.com/biryani.jpg",
  "price": 299.00
}
```

---

### TEST 15 — Get Favorites

```
Method: GET
URL: {{baseUrl}}/favorites
Auth: Bearer Token → {{token}}
```

---

### TEST 16 — Remove from Favorites

```
Method: DELETE
URL: {{baseUrl}}/favorites/1
Auth: Bearer Token → {{token}}
```
Replace `1` with the actual `foodId`.

---

### TEST 17 — Check if Food is Favorite

```
Method: GET
URL: {{baseUrl}}/favorites/check/1
Auth: Bearer Token → {{token}}
```

**Response:** `{"isFavorite": true}`

---

### TEST 18 — Loyalty Summary

```
Method: GET
URL: {{baseUrl}}/loyalty/summary
Auth: Bearer Token → {{token}}
```

**Expected Response:**
```json
{
  "success": true,
  "data": {
    "currentPoints": 10,
    "totalEarned": 10,
    "totalRedeemed": 0,
    "pointsValueInDollars": 0.1,
    "nextRewardAt": 90
  }
}
```

---

### TEST 19 — Loyalty Transaction History

```
Method: GET
URL: {{baseUrl}}/loyalty/history
Auth: Bearer Token → {{token}}
```

**Expected Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "points": 10,
      "transactionType": "EARNED",
      "description": "Earned for order FX-482910",
      "orderId": 1,
      "createdAt": "2025-01-15T14:00:00"
    }
  ]
}
```

---

### TEST 20 — Add a Review

```
Method: POST
URL: {{baseUrl}}/reviews
Auth: Bearer Token → {{token}}
Body:
```
```json
{
  "foodId": 1,
  "foodName": "Chicken Biryani",
  "orderId": 1,
  "rating": 5,
  "reviewText": "Amazing biryani! The rice was perfectly cooked and the chicken was so tender."
}
```

---

### TEST 21 — Get Food Reviews

```
Method: GET
URL: {{baseUrl}}/reviews/food/1
Auth: None (public endpoint)
```

---

### TEST 22 — Get Notifications

```
Method: GET
URL: {{baseUrl}}/notifications
Auth: Bearer Token → {{token}}
```

---

### TEST 23 — Mark All Notifications as Read

```
Method: POST
URL: {{baseUrl}}/notifications/mark-all-read
Auth: Bearer Token → {{token}}
```

---

### TEST 24 — Contact Form

```
Method: POST
URL: {{baseUrl}}/contact
Auth: None (public endpoint)
Body:
```
```json
{
  "name": "Priya Selvam",
  "email": "priya@example.com",
  "subject": "Late delivery complaint",
  "message": "My order FX-482910 was supposed to arrive at 2 PM but came at 3:30 PM. Please improve delivery times."
}
```

**Expected Response (200):**
```json
{
  "success": true,
  "message": "Message sent successfully!",
  "data": null
}
```

---

### TEST 25 — Error Handling Examples

**Wrong token (401):**
```
Authorization: Bearer invalid.token.here
```
Response: `401 Unauthorized`

**Duplicate signup (409):**
```json
{ "email": "rajan@example.com", ... }  ← already exists
```
Response:
```json
{
  "success": false,
  "message": "Email already registered: rajan@example.com"
}
```

**Validation error (400):**
```json
{ "email": "not-an-email", "password": "abc" }
```
Response:
```json
{
  "success": false,
  "message": "Validation failed",
  "data": {
    "email": "Invalid email format",
    "password": "Password must be 6-50 characters"
  }
}
```

**Order not found (404):**
```
GET /api/orders/track/FX-999999
```
Response:
```json
{
  "success": false,
  "message": "Order not found: FX-999999"
}
```

---

## PART 3 — COMPLETE AUTH FLOW WALKTHROUGH

```
1. POST /auth/signup   → Get JWT token
2. Save token in Postman Collection Variable
3. GET  /auth/profile  → Verify profile with token
4. POST /cart/add      → Add items (token required)
5. GET  /cart          → View cart
6. POST /orders        → Place order (cart items in body)
7. DELETE /cart/clear  → Clear cart after ordering
8. GET  /orders        → View order history
9. GET  /loyalty/summary → Check points earned
10. POST /reviews      → Submit review for ordered food
11. GET  /notifications → See order + loyalty notifications
```

---

## PART 4 — EMAIL TRIGGER SUMMARY

| Event | Email Sent | To |
|-------|-----------|-----|
| Signup | Welcome email | New user |
| Place order | Order confirmation + Loyalty earned | User |
| Contact form | Forwarded message | Admin (contact-recipient) |
| Password reset (future) | OTP email | User |

All emails are async — they never delay API responses.
Set `app.mail.enabled=false` in dev to skip sending (emails are logged to console).

---

## PART 5 — TROUBLESHOOTING

| Error | Cause | Fix |
|-------|-------|-----|
| `TypeTag :: UNKNOWN` | JJWT 0.11.x on Java 21 | Already fixed — uses JJWT 0.12.6 |
| `Access denied` to MySQL | Wrong password | Check `spring.datasource.password` |
| `Communications link failure` | MySQL not running | Start MySQL service |
| `401 Unauthorized` on protected routes | Missing/expired token | Login again, copy fresh token |
| `403 Forbidden` | Endpoint needs ADMIN role | Use USER role endpoints |
| Email not sending | `app.mail.enabled=false` or wrong credentials | Set `true` and fix SMTP config |
| `Could not autowire JavaMailSender` | `app.mail.enabled=false` | Normal — mail is conditional |
| Port 8080 in use | Another app running | Change `server.port=8081` |
