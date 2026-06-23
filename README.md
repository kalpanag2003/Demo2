# 🌸 Elara — Women's Dress E-Commerce

A full-stack e-commerce app built with **Bootstrap 5** frontend + **Node.js / SQLite** backend. Orders are automatically sent via **WhatsApp**.

---

## 📁 Project Structure

```
elara-shop/
├── public/
│   ├── index.html        ← Main storefront
│   ├── admin.html        ← Admin orders dashboard
│   ├── css/style.css     ← All styles
│   └── js/
│       ├── products.js   ← Product data
│       └── app.js        ← Cart, modal, WhatsApp logic
├── backend/
│   └── server.js         ← Express API + SQLite DB
├── package.json
└── README.md
```

---

## 🚀 Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Configure WhatsApp number
Open `public/js/app.js` and change:
```js
const CONFIG = {
  WHATSAPP_NUMBER: "919999999999",  // ← Your number with country code (no +)
  ...
};
```

### 3. Start the server
```bash
npm start
# or for development with auto-reload:
npm run dev
```

### 4. Open the app
- **Store:** http://localhost:3000
- **Admin:** http://localhost:3000/admin

---

## ✨ Features

### 🛍️ Storefront (`index.html`)
- Animated hero section with marquee
- 8 products across 4 categories: Casual, Party, Office, Ethnic
- Category filter buttons
- Quick View modal with size/color/qty selector
- Add to Bag (with localStorage persistence)
- Cart offcanvas panel
- **Checkout form → Order saved to DB → WhatsApp message opens automatically**
- "Buy via WhatsApp" button for single-item quick purchase
- Toast notifications

### 🗄️ Backend (`server.js`)
- **SQLite** database (`elara_shop.db`)
- Tables: `orders`, `order_items`, `products`, `admin_users`
- REST API:
  - `POST /api/orders` — Save order + items
  - `GET /api/orders` — All orders
  - `GET /api/orders/:id` — Order detail with items
  - `PATCH /api/orders/:id/status` — Update status
  - `GET /api/stats` — Dashboard stats

### 📊 Admin Panel (`admin.html`)
- Live orders table with search
- Update order status (pending → confirmed → shipped → delivered)
- View full order details
- Resend WhatsApp message to customer
- Revenue / stats dashboard

---

## 📱 WhatsApp Order Flow

When a customer places an order:
1. Order is **saved to SQLite database**
2. WhatsApp opens with a **pre-filled message** containing full order details
3. You receive the order on WhatsApp instantly

Example message:
```
🛍️ New Order — Elara Dresses

👤 Customer: Priya Sharma
📞 Phone: +91 98765 43210
📍 Address: 42 MG Road, Chennai 600001
💳 Payment: COD

🧾 Items:
  • Floral Sundress (Size: M) × 2 = ₹1,998
  • Midnight Satin Slip (Size: S) × 1 = ₹2,199

💰 Total: ₹4,197
```

---

## 🛠️ Customization

| What | Where |
|------|-------|
| WhatsApp number | `public/js/app.js` → `CONFIG.WHATSAPP_NUMBER` |
| Products | `public/js/products.js` → `PRODUCTS` array |
| Colors/theme | `public/css/style.css` → `:root` variables |
| Store name | `public/js/app.js` → `CONFIG.STORE_NAME` |
| Admin password | `backend/server.js` → admin_users insert |

---

## 📦 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | HTML5, Bootstrap 5.3, DM Sans + Cormorant Garamond |
| JavaScript | Vanilla JS (no framework) |
| Backend | Node.js + Express |
| Database | SQLite via better-sqlite3 |
| Messaging | WhatsApp Web API (wa.me) |
