<div align="center">

# 🛍️ Forever — Full Stack E-Commerce Platform

A modern, full-stack MERN e-commerce application with a customer-facing storefront, a dedicated admin dashboard, and a secure Node.js/Express API — supporting product variants, cart management, and both **Stripe** and **Razorpay** checkouts.

[![Live Demo](https://img.shields.io/badge/demo-live-brightgreen?style=for-the-badge&logo=vercel)](https://e-commerce-lemon-two-96.vercel.app/)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-Express%205-339933?style=for-the-badge&logo=node.js&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)

</div>

---

## 📖 Overview

**Forever** is a three-part e-commerce system built for real-world use:

| App | Description |
|---|---|
| 🛒 **`frontend/`** | Customer storefront — browse, search, filter, cart, checkout |
| 🛠️ **`admin/`** | Admin dashboard — manage products, view & update orders |
| ⚙️ **`backend/`** | REST API — auth, products, cart, orders, and payments |

---

## ✨ Features

- 🔐 **JWT Authentication** — secure signup/login for users, separate admin login
- 🧾 **Product Catalog** — categories, sub-categories, bestsellers, and per-size **variants** with individual stock & images
- ☁️ **Cloudinary Image Uploads** — multi-image upload per product via Multer
- 🛒 **Persistent Cart** — server-synced cart data per user
- 💳 **Dual Payment Gateways** — integrated **Stripe** and **Razorpay** checkout flows
- 📦 **Order Management** — place orders, track status, and admin-side status updates
- 🖥️ **Admin Dashboard** — add/update/remove products and manage all orders from one place
- 📱 **Responsive UI** — built with Tailwind CSS 4 and animated with Framer Motion
- 🔍 **Search & Filtering** — collection browsing with search bar and related products

---

## 🧱 Tech Stack

<table>
<tr>
<td valign="top" width="33%">

**Frontend**
- React 19 + Vite
- React Router DOM 7
- Tailwind CSS 4
- Framer Motion
- Axios
- React Toastify

</td>
<td valign="top" width="33%">

**Admin Panel**
- React 19 + Vite
- React Router 7
- Tailwind CSS 4
- Axios

</td>
<td valign="top" width="33%">

**Backend**
- Node.js + Express 5
- MongoDB + Mongoose
- JWT + bcrypt
- Multer + Cloudinary
- Stripe & Razorpay

</td>
</tr>
</table>

---

## 🏗️ Architecture

```mermaid
graph TD
    A[Customer Storefront<br/>React + Vite] -->|REST API| D[Express Backend]
    B[Admin Dashboard<br/>React + Vite] -->|REST API + JWT| D
    D --> E[(MongoDB<br/>Users · Products · Orders)]
    D --> F[Cloudinary<br/>Image Storage]
    D --> G[Stripe]
    D --> H[Razorpay]

    style A fill:#61DAFB,color:#000
    style B fill:#61DAFB,color:#000
    style D fill:#339933,color:#fff
    style E fill:#47A248,color:#fff
    style F fill:#3448C5,color:#fff
    style G fill:#635BFF,color:#fff
    style H fill:#02042B,color:#fff
```

---

## 📁 Project Structure

```
e-commerce/
├── admin/                  # Admin dashboard (React + Vite)
│   └── src/
│       ├── components/     # Navbar, Sidebar, Login
│       └── pages/          # Add, List, Orders
├── backend/                 # REST API (Express + MongoDB)
│   ├── config/              # MongoDB & Cloudinary setup
│   ├── controllers/         # Business logic
│   ├── middleware/          # Auth, admin auth, multer
│   ├── models/               # User, Product, Order schemas
│   └── routes/                # API route definitions
└── frontend/                 # Customer storefront (React + Vite)
    └── src/
        ├── components/        # Navbar, Hero, ProductItem, Footer...
        ├── context/            # Global shop state
        └── pages/               # Home, Collection, Cart, Orders...
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js ≥ 18
- MongoDB database (local or Atlas)
- Cloudinary account
- Stripe & Razorpay API keys

### 1. Clone the repository
```bash
git clone https://github.com/shyam-ramani/e-commerce.git
cd e-commerce
```

### 2. Backend setup
```bash
cd backend
npm install
```
Create a `.env` file in `backend/`:
```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLOUDINARY_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_SECRET_KEY=your_cloudinary_secret
ADMIN_EMAIL=your_admin_email
ADMIN_PASSWORD=your_admin_password
STRIPE_SECRET_KEY=your_stripe_secret_key
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
```
```bash
npm run dev
```

### 3. Frontend setup
```bash
cd ../frontend
npm install
```
Create a `.env` file in `frontend/`:
```env
VITE_BACKEND_URL=http://localhost:5000
```
```bash
npm run dev
```

### 4. Admin panel setup
```bash
cd ../admin
npm install
```
Create a `.env` file in `admin/`:
```env
VITE_BACKEND_URL=http://localhost:5000
```
```bash
npm run dev
```

---

## 🔌 API Reference

### 👤 User
| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/user/signup` | Register a new user |
| `POST` | `/api/user/login` | User login |
| `POST` | `/api/user/adminlogin` | Admin login |

### 📦 Products
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/products/list` | List all products |
| `GET` | `/api/products/single/:id` | Get a single product |
| `POST` | `/api/products/add` | Add product *(admin, up to 5 images)* |
| `PUT` | `/api/products/update/:id` | Update product *(admin)* |
| `DELETE` | `/api/products/remove/:id` | Remove product *(admin)* |

### 🛒 Cart
| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/cart/add` | Add item to cart |
| `POST` | `/api/cart/update` | Update cart item |
| `GET` | `/api/cart/mycart` | Get current user's cart |

### 📑 Orders
| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/order/placeorder` | Place order (COD) |
| `POST` | `/api/order/placeorderstripe` | Place order via Stripe |
| `POST` | `/api/order/placeorderrazorpay` | Place order via Razorpay |
| `POST` | `/api/order/verifystripe` | Verify Stripe payment |
| `GET` | `/api/order/userorders` | Get logged-in user's orders |
| `GET` | `/api/order/allorders` | Get all orders *(admin)* |
| `PUT` | `/api/order/updateorderstatus/:id` | Update order status *(admin)* |

---

## 🌐 Live Demo

The storefront is deployed and live at:
**[e-commerce-lemon-two-96.vercel.app](https://e-commerce-lemon-two-96.vercel.app/)**

---

## 🗺️ Roadmap

- [ ] Product reviews & ratings
- [ ] Wishlist functionality
- [ ] Order tracking with email notifications
- [ ] Unit & integration test coverage

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!
1. Fork the repo
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License
This project is licensed under the **ISC License**.
---
