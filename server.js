require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const mongoose = require('mongoose');

const app = express();

/* ================= SECURITY ================= */
app.use(helmet());
app.use(cors({ origin: '*' }));
app.use(express.json());

app.use(rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 1000
}));

if (process.env.NODE_ENV !== 'production') {
  app.use(morgan('dev'));
}

/* ================= ROUTES ================= */
app.use('/api/auth', require('./src/routes/auth'));
app.use('/api/outfits', require('./src/routes/outfits'));
app.use('/api/closet', require('./src/routes/closet'));
app.use('/api/calendar', require('./src/routes/calendar'));
app.use('/api/ai', require('./src/routes/ai'));
app.use('/api/stats', require('./src/routes/stats'));
app.use('/api/upload', require('./src/routes/upload'));

/* ================= HEALTH ================= */
app.get('/health', (req, res) => {
  res.json({
    success: true,
    status: 'StyleMuse API ✨',
    env: process.env.NODE_ENV
  });
});

/* ================= ERROR HANDLER ================= */
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

/* ================= CRASH HANDLERS ================= */
process.on('uncaughtException', err => {
  console.error('❌ Uncaught Exception:', err);
});

process.on('unhandledRejection', err => {
  console.error('❌ Unhandled Rejection:', err);
});

/* ================= CONNECT DB + START SERVER ================= */
const PORT = process.env.PORT || 3000;
async function startServer() {
  try {
    console.log("⏳ Connecting MongoDB...");

    await mongoose.connect(process.env.MONGODB_URI);

    console.log("✅ MongoDB connected");

    app.listen(PORT, '0.0.0.0', () => {
      console.log(`🚀 StyleMuse API running on port ${PORT}`);
    });

  } catch (err) {
    console.error("❌ DB Connection Failed:", err);
    process.exit(1);
  }
}
console.log("AUTH ROUTES LOADED");
startServer();