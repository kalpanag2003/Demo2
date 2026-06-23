// ===== ELARA BACKEND SERVER =====
// Node.js + Express + SQLite
// Run: npm install && node server.js

const express    = require("express");
const Database   = require("better-sqlite3");
const cors       = require("cors");
const path       = require("path");

const app  = express();
const PORT = 3000;

// ===== MIDDLEWARE =====
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// ===== DATABASE SETUP =====
const db = new Database(path.join(__dirname, "elara_shop.db"));

db.exec(`
  CREATE TABLE IF NOT EXISTS orders (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    customer_name    TEXT NOT NULL,
    customer_phone   TEXT NOT NULL,
    customer_address TEXT NOT NULL,
    payment_method   TEXT NOT NULL,
    total_amount     REAL NOT NULL,
    status           TEXT DEFAULT 'pending',
    whatsapp_sent    INTEGER DEFAULT 0,
    created_at       DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS order_items (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    order_id   INTEGER NOT NULL,
    product_id INTEGER NOT NULL,
    product_name TEXT NOT NULL,
    size       TEXT,
    color      TEXT,
    quantity   INTEGER NOT NULL,
    unit_price REAL NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS products (
    id           INTEGER PRIMARY KEY,
    name         TEXT NOT NULL,
    category     TEXT,
    price        REAL NOT NULL,
    original_price REAL,
    description  TEXT,
    image_url    TEXT,
    stock        INTEGER DEFAULT 50,
    active       INTEGER DEFAULT 1,
    created_at   DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS admin_users (
    id       INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL
  );
`);

// Insert default admin
try {
  db.prepare("INSERT OR IGNORE INTO admin_users (username, password) VALUES (?, ?)").run("admin", "elara2025");
} catch (e) {}

// ===== PREPARED STATEMENTS =====
const insertOrder  = db.prepare(`
  INSERT INTO orders (customer_name, customer_phone, customer_address, payment_method, total_amount, whatsapp_sent)
  VALUES (@name, @phone, @address, @payment, @total, 1)
`);
const insertItem   = db.prepare(`
  INSERT INTO order_items (order_id, product_id, product_name, size, color, quantity, unit_price)
  VALUES (@orderId, @productId, @productName, @size, @color, @quantity, @unitPrice)
`);
const getAllOrders  = db.prepare(`
  SELECT o.*, GROUP_CONCAT(
    oi.product_name || ' (x' || oi.quantity || ')', ', '
  ) as items_summary
  FROM orders o
  LEFT JOIN order_items oi ON oi.order_id = o.id
  GROUP BY o.id
  ORDER BY o.created_at DESC
`);
const getOrderById = db.prepare(`SELECT * FROM orders WHERE id = ?`);
const getOrderItems= db.prepare(`SELECT * FROM order_items WHERE order_id = ?`);
const updateStatus = db.prepare(`UPDATE orders SET status = ? WHERE id = ?`);

// ===== ROUTES =====

// POST /api/orders — Place a new order
app.post("/api/orders", (req, res) => {
  const { name, phone, address, payment, cart, total } = req.body;

  if (!name || !phone || !address || !payment || !cart?.length) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  try {
    const insertOrderTx = db.transaction(() => {
      const info = insertOrder.run({ name, phone, address, payment, total });
      const orderId = info.lastInsertRowid;
      for (const item of cart) {
        insertItem.run({
          orderId,
          productId: item.id,
          productName: item.name,
          size: item.size || null,
          color: item.color || null,
          quantity: item.qty,
          unitPrice: item.price
        });
      }
      return orderId;
    });

    const orderId = insertOrderTx();
    console.log(`✅ Order #${orderId} placed by ${name} — ₹${total}`);
    res.status(201).json({ success: true, orderId, message: "Order saved successfully" });

  } catch (err) {
    console.error("DB Error:", err);
    res.status(500).json({ error: "Failed to save order" });
  }
});

// GET /api/orders — All orders (admin)
app.get("/api/orders", (req, res) => {
  try {
    const orders = getAllOrders.all();
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch orders" });
  }
});

// GET /api/orders/:id — Single order with items
app.get("/api/orders/:id", (req, res) => {
  const order = getOrderById.get(req.params.id);
  if (!order) return res.status(404).json({ error: "Order not found" });
  order.items = getOrderItems.all(order.id);
  res.json(order);
});

// PATCH /api/orders/:id/status — Update status
app.patch("/api/orders/:id/status", (req, res) => {
  const { status } = req.body;
  const valid = ["pending","confirmed","shipped","delivered","cancelled"];
  if (!valid.includes(status)) return res.status(400).json({ error: "Invalid status" });
  updateStatus.run(status, req.params.id);
  res.json({ success: true });
});

// GET /api/stats — Dashboard stats
app.get("/api/stats", (req, res) => {
  const totalOrders  = db.prepare("SELECT COUNT(*) as c FROM orders").get().c;
  const totalRevenue = db.prepare("SELECT SUM(total_amount) as s FROM orders WHERE status != 'cancelled'").get().s || 0;
  const pending      = db.prepare("SELECT COUNT(*) as c FROM orders WHERE status = 'pending'").get().c;
  const today        = db.prepare("SELECT COUNT(*) as c FROM orders WHERE DATE(created_at) = DATE('now')").get().c;
  res.json({ totalOrders, totalRevenue, pending, today });
});

// Serve frontend
app.get("/", (req, res) => res.sendFile(path.join(__dirname, "public", "index.html")));
app.get("/admin", (req, res) => res.sendFile(path.join(__dirname, "public", "admin.html")));

// ===== START =====
app.listen(PORT, () => {
  console.log(`\n🌸 Elara Shop running at http://localhost:${PORT}`);
  console.log(`📦 Admin panel: http://localhost:${PORT}/admin`);
  console.log(`🗄️  Database: elara_shop.db\n`);
});
