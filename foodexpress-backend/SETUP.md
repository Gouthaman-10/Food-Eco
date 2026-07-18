# FoodExpress Backend — Java 21 Fix & Setup Guide

## Root Cause of `TypeTag :: UNKNOWN` Error
JJWT 0.11.x uses internal `com.sun.tools.javac.code.TypeTag` APIs
that were **removed in Java 21**. This project now uses JJWT **0.12.6**
which is fully rewritten and Java 21 compatible.

## Changes Made to Fix

| File | Change |
|------|--------|
| `pom.xml` | `java.version` → **21**, JJWT → **0.12.6**, Lombok → **1.18.34**, added `maven-compiler-plugin` with `annotationProcessorPaths` |
| `JwtUtils.java` | Updated to JJWT 0.12.x API (`Jwts.parser()`, `.verifyWith()`, `.parseSignedClaims()`) |

## Quick Start

### Step 1 — MySQL
```sql
CREATE DATABASE foodexpress_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;
```

### Step 2 — application.properties
Edit `src/main/resources/application.properties`:
```properties
spring.datasource.password=YOUR_MYSQL_ROOT_PASSWORD

# Email (optional — contact form still saves to DB without this)
spring.mail.username=your-email@gmail.com
spring.mail.password=your-16-char-app-password
app.mail.contact-recipient=your-email@gmail.com
```
> For Gmail app password: myaccount.google.com → Security → App Passwords

### Step 3 — Verify Java 21
```bash
java -version
# Must show: openjdk version "21.x.x"
```

### Step 4 — Run Backend
```bash
# Option A: If Maven installed
mvn spring-boot:run

# Option B: Using wrapper
./mvnw spring-boot:run

# Option C: Build JAR first
mvn clean package -DskipTests
java -jar target/foodexpress-backend-1.0.0.jar
```
Server starts at **http://localhost:8080**

### Step 5 — Run Frontend
```bash
npm install
npm start
```
App starts at **http://localhost:3000**

## Verify It Works
```bash
# Health check
curl http://localhost:8080/api/health

# Expected response:
# {"success":true,"message":"OK","data":{"status":"UP","service":"FoodExpress API"}}
```

## JJWT 0.12.x API Changes (for reference)
```java
// OLD (0.11.x) — causes TypeTag error on Java 21
Jwts.parserBuilder().setSigningKey(key).build().parseClaimsJws(token);

// NEW (0.12.x) — Java 21 safe
Jwts.parser().verifyWith(key).build().parseSignedClaims(token);
```
