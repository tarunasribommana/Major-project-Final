// server.js
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

// Import routes
const bookRoutes = require("./routes/bookRoutes");
const memberRoutes = require("./routes/memberRoutes");
const borrowRoutes = require("./routes/borrowRoutes");

const app = express();

// ✅ Middleware
app.use(express.json());

// ✅ Configure CORS (restrict to React frontend at localhost:3000)
app.use(cors({
  origin: "http://localhost:3000",   // allow only your React app
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));

// ✅ Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/LibraryDB")
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.error("❌ MongoDB connection error:", err));

// ✅ Mount routes
app.use("/books", bookRoutes);
app.use("/members", memberRoutes);
app.use("/borrow", borrowRoutes);

// ✅ Root route
app.get("/", (req, res) => {
  res.send("📚 Library Management System Backend Running");
});

// ✅ Start server
const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
