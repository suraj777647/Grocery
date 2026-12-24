# GroNest — Freshness at Your Doorstep.

A full-stack MERN (MongoDB, Express.js, React, Node.js) Grocery E-commerce & Real-Time Delivery Tracking application built with **Socket.IO**, **Leaflet + OpenStreetMap**, **Tailwind CSS v4**, and **Vite**.

---

## Key Features

### Customer Storefront (`frontend/`)
- **GroNest Indian Quick-Commerce UI**: Green & white theme (`#16A34A`, `#DCFCE7`, `#F8FAFC`, `#1E293B`) with a 3D animated grocery aisle hero banner and **Inside Today's Store • Offers** showcase.
- **100+ Grocery Catalog**: 7 categories (*Organic veggies*, *Fresh Fruits*, *Cold Drinks*, *Instant Food*, *Dairy Products*, *Bakery & Breads*, *Grains & Cereals*) with sidebar filters, price range slider, sorting, and live search.
- **Cart & GPS Checkout**:
  - **Use My Current Location** button using browser Geolocation API + Nominatim reverse geocoding.
  - Interactive Leaflet map with draggable pin, house/flat number, apartment, landmark, and delivery instructions.
  - Saves a snapshot of the delivery address and validated coordinates with each order.
- **My Orders & Cancel Order**:
  - Order statistics, status filter tabs (`All Orders`, `Processing`, `Shipped`, `Delivered`, `Cancelled`), search, expandable details, and **Buy Again**.
  - **Cancel Order** for eligible orders (`Order Placed`, `Pending`, `Confirmed`, `Processing`) with confirmation modal, reason selection, and refund status tracking.
- **Live Order Tracking (`/track-order/:orderId`)**:
  - Real-time delivery partner location updates over authenticated **Socket.IO** rooms (`order:<orderId>`).
  - Road route, distance remaining, estimated arrival time (OSRM), partner contact, and 5-step delivery timeline.
- **User Profile & Edit Profile (`/profile`)**:
  - Update full name, phone number, date of birth, gender, and upload/replace/remove profile picture (Multer, max 2MB JPG/PNG/WebP), synced immediately with the navbar.

### Delivery Partner Portal (`/delivery`)
- Delivery partner registration and JWT cookie authentication.
- View assigned orders, customer address, and destination map pin.
- **Start Delivery**, **Share Live Location** (GPS `watchPosition` over Socket.IO), and **Mark as Delivered** (automatically terminates live tracking).

### Admin / Seller Dashboard (`/seller`)
- Seller authentication (`admin@grocery.com` / `admin123` configured in `backend/.env`).
- Add products, manage stock, view all orders (including cancelled orders, reasons, and refund status), assign delivery partners, and monitor active deliveries on a live fleet map.

---

## Tech Stack

- **Frontend**: React 19, Vite 6, Tailwind CSS v4, React Router v7, Axios, Socket.IO Client, Leaflet, React Hot Toast
- **Backend**: Node.js, Express 5, MongoDB & Mongoose, Socket.IO, JWT (`jsonwebtoken`), `bcryptjs`, Multer, Cookie-Parser, CORS

---

## Project Structure

```text
Grocery/
├── backend/
│   ├── config/          # connectDB.js, cloudinary.js, multer.js
│   ├── controller/      # user, seller, product, cart, address, order, delivery
│   ├── middlewares/     # authUser.js, authSeller.js, authDelivery.js
│   ├── models/          # user, product, address, order, deliveryBoy
│   ├── routes/          # Express route definitions
│   ├── uploads/         # Uploaded product & profile images
│   ├── utils/           # geo.js coordinate validation
│   └── index.js         # Express + HTTP + Socket.IO server
└── frontend/
    ├── public/          # favicon.svg (GroNest logo)
    └── src/
        ├── assets/      # Product images & 100+ item catalog
        ├── components/  # Navbar, Banner, Grocery3DBackground, LiveMap, ProductCard, Footer
        ├── context/     # AppContext.jsx (auth, cart, products, currency)
        ├── modals/      # Auth.jsx (Login / Sign Up)
        ├── pages/       # Home, Products, ProductCategory, SingleProduct, Cart, Address, MyOrders, Profile, TrackOrder, DeliveryPortal
        └── utils/       # socket.js
```

---

## Environment Variables

### `backend/.env`
```env
PORT=4000
NODE_ENV=development
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLOUDINARY_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
STRIPE_SECRET_KEY=your_stripe_secret_key
FRONTEND_URL=http://localhost:5173
SELLER_EMAIL=admin@grocery.com
SELLER_PASSWORD=your_seller_password
```

### `frontend/.env`
```env
VITE_BACKEND_URL=http://localhost:4000
VITE_CURRENCY=₹
```

---

## Setup & Run Locally

1. **Start Backend**
   ```bash
   cd backend
   npm install
   npm run dev
   ```
   Backend runs on `http://localhost:4000`.

2. **Start Frontend**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   Frontend runs on `http://localhost:5173`.

---

## API Endpoints

| Module | Method & Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| **User** | `POST /api/user/register` | Public | Register user & set JWT cookie |
| | `POST /api/user/login` | Public | Login user & set JWT cookie |
| | `GET /api/user/is-auth` | `authUser` | Get authenticated user profile |
| | `GET /api/user/logout` | `authUser` | Clear user auth cookie |
| | `PUT /api/user/profile` | `authUser` | Update profile fields & profile image |
| **Products** | `GET /api/product/list` | Public | Fetch all products |
| | `POST /api/product/add-product` | `authSeller` | Add a new product with images |
| | `POST /api/product/stock` | `authSeller` | Toggle product stock status |
| **Cart & Address** | `POST /api/cart/update` | `authUser` | Sync user cart items |
| | `POST /api/address/add` | `authUser` | Add delivery address |
| | `GET /api/address/get` | `authUser` | Get user's saved addresses |
| **Orders** | `POST /api/order/cod` | `authUser` | Place COD order (with optional GPS location) |
| | `GET /api/order/user` | `authUser` | Get logged-in user's orders |
| | `GET /api/order/seller` | `authSeller` | Get all orders (Admin) |
| | `GET /api/order/track/:orderId` | `authUser` | Get live tracking info for user's order |
| | `POST /api/order/cancel/:orderId` | `authUser` | Cancel eligible order with reason |
| **Delivery** | `POST /api/delivery/register` | Public | Register delivery partner |
| | `POST /api/delivery/login` | Public | Login delivery partner |
| | `GET /api/delivery/orders` | `authDelivery` | List assigned orders |
| | `POST /api/delivery/orders/:orderId/start` | `authDelivery` | Start delivery (`Out for Delivery`) |
| | `POST /api/delivery/orders/:orderId/location` | `authDelivery` | Update live GPS coordinates |
| | `POST /api/delivery/orders/:orderId/complete` | `authDelivery` | Mark order as `Delivered` |
| | `GET /api/delivery/boys` | `authSeller` | List delivery partners (Admin) |
| | `POST /api/delivery/assign` | `authSeller` | Assign delivery partner to order (Admin) |

### Socket.IO Events
- `joinOrderRoom` / `joinAdminRoom` — JWT-authenticated room subscriptions
- `deliveryLocationUpdate` — Delivery partner emits live `{ orderId, latitude, longitude }`
- `deliveryLocationUpdated` — Broadcast to authorized customer & admin rooms
- `orderStatusUpdated` / `trackingEnded` — Real-time status & completion updates

---

## Frontend Routes

- `/` — Home Page (3D Store Banner, Offers, Categories, Best Sellers)
- `/products` & `/products/:category` — Shop & Category Catalog
- `/product/:category/:id` — Product Details
- `/cart` & `/add-address` — Shopping Cart, GPS Location Picker & Checkout
- `/my-orders` — User Orders Dashboard & Cancel Order
- `/track-order/:orderId` — Live GPS Order Tracking
- `/profile` — User Profile & Edit Profile
- `/delivery` — Delivery Partner Portal
- `/seller`, `/seller/product-list`, `/seller/orders` — Admin Dashboard
