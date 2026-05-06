# 🏨 RoomVista — Hotel & Restaurant Management System

A full-stack web application for managing hotel operations including room reservations, restaurant orders, billing, staff, events, inventory, and customer feedback.

---

## 🚀 Tech Stack

| Layer     | Technology            |
|-----------|-----------------------|
| Frontend  | React + Vite          |
| Backend   | Spring Boot (Java 17) |
| Database  | MySQL                 |
| ORM       | Hibernate / JPA       |
| Build     | Maven                 |

---

## 📋 Modules

- 📊 **Dashboard** — Live stats for rooms, reservations, revenue
- 🛏️ **Room Management** — Add, edit, track room status
- 📅 **Reservations** — Book rooms, check-in/check-out, cancellations
- 🍽️ **Restaurant** — Food menu, dine-in orders, table management
- 💳 **Billing & Payments** — Generate bills, process payments, GST, loyalty points
- 👥 **Customers** — Customer profiles, loyalty program
- 👨‍💼 **Staff** — Staff management, departments, roles
- 💬 **Feedback** — Customer reviews, ratings, management responses
- 🎉 **Events** — Book events (weddings, conferences, parties)
- 🛎️ **Service Requests** — Room cleaning, laundry, maintenance tracking
- 📦 **Inventory** — Stock management with low-stock alerts
- 📈 **Reports** — Full analytics dashboard

---

## ⚙️ Setup & Installation

### Prerequisites
- Java JDK 17+
- Node.js 18+
- MySQL Server
- Maven

### 1. Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/RoomVista.git
cd RoomVista
```

### 2. Setup Database
Open MySQL and run:
```sql
CREATE DATABASE roomvista_db;
```

### 3. Configure Backend
Open `backend/src/main/resources/application.properties` and update:
```properties
spring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD
```

### 4. Run Backend
```bash
cd backend
mvn spring-boot:run
```
Backend runs on: `http://localhost:8080`

### 5. Run Frontend
```bash
cd frontend
npm install
npm run dev
```
Frontend runs on: `http://localhost:5173`

---

## 👤 Default Login
Register a new account from the Register page.

---

## 📸 Screenshots

> Dashboard showing live room and reservation stats

---

## 👨‍💻 Developed By
**Jaydip Jaywant Jujar**  
College Final Year Project — 2026
