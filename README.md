# 🍔 Foodie3D — MERN Food Delivery App with 3D Animation

A full-stack food delivery application built with the **MERN** stack
(MongoDB, Express, React, Node) featuring an interactive **3D hero scene**
powered by **React Three Fiber / Three.js**.

## ✨ Features

- **Interactive 3D hero** — a floating burger, donuts, drink and sparkles
  rendered with React Three Fiber (`@react-three/fiber` + `@react-three/drei`),
  with auto-rotation and orbit controls.
- **JWT authentication** — register / login, protected routes, roles
  (`user` / `admin`).
- **Menu browsing** — search + category filters over a seeded menu.
- **Cart** — persistent (localStorage) cart with quantity controls.
- **Checkout & orders** — place orders (server re-prices from DB), view order
  history with live status badges.
- **Admin dashboard** — full CRUD on dishes and order-status management.
- **Responsive UI** — Tailwind CSS, mobile-friendly.

## 🧱 Tech Stack

| Layer     | Tech |
|-----------|------|
| Frontend  | React 18, Vite, React Router, Tailwind CSS, React Three Fiber, drei, axios |
| Backend   | Node, Express, Mongoose, JWT, bcryptjs |
| Database  | MongoDB |

## 📁 Structure

```
food-delivery-3d/
├── server/            # Express + Mongoose API
│   └── src/
│       ├── models/        # User, Food, Order
│       ├── controllers/   # auth, food, order logic
│       ├── routes/        # /api/auth, /api/foods, /api/orders
│       ├── middleware/    # auth (JWT), error handling
│       └── seed.js        # seed foods + demo users
└── client/            # Vite React app
    └── src/
        ├── three/         # FoodScene.jsx (3D)
        ├── pages/         # Home, Menu, Cart, Checkout, Orders, Login, Register, Admin
        ├── components/    # Navbar, Footer, FoodCard, ProtectedRoute
        └── context/       # AuthContext, CartContext
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- A running MongoDB instance (local `mongod`, Docker, or Atlas)

Quick MongoDB via Docker:
```bash
docker run -d --name mongo -p 27017:27017 mongo:7
```

### 1. Backend
```bash
cd server
cp .env.example .env        # adjust MONGO_URI / JWT_SECRET if needed
npm install
npm run seed                # seeds menu + demo users
npm run dev                 # starts API on http://localhost:5000
```

### 2. Frontend
```bash
cd client
npm install
npm run dev                 # starts app on http://localhost:5173
```

The Vite dev server proxies `/api` to `http://localhost:5000`.

## 🔐 Demo Accounts (after seeding)

| Role  | Email           | Password  |
|-------|-----------------|-----------|
| Admin | admin@food.com  | admin123  |
| User  | user@food.com   | user123   |

## 🔌 API Overview

| Method | Endpoint                  | Access | Description            |
|--------|---------------------------|--------|------------------------|
| POST   | `/api/auth/register`      | public | Register               |
| POST   | `/api/auth/login`         | public | Login                  |
| GET    | `/api/auth/me`            | user   | Current user           |
| GET    | `/api/foods`              | public | List / filter dishes   |
| POST   | `/api/foods`              | admin  | Create dish            |
| PUT    | `/api/foods/:id`          | admin  | Update dish            |
| DELETE | `/api/foods/:id`          | admin  | Delete dish            |
| POST   | `/api/orders`             | user   | Place order            |
| GET    | `/api/orders/mine`        | user   | My orders              |
| GET    | `/api/orders/all`         | admin  | All orders             |
| PUT    | `/api/orders/:id/status`  | admin  | Update order status    |

## 🧪 Scripts

Backend (`server/`): `npm run dev`, `npm start`, `npm run seed`
Frontend (`client/`): `npm run dev`, `npm run build`, `npm run preview`, `npm run lint`
