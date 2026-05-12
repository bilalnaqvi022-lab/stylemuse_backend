require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const connectDB = require('./src/config/db');
const errorHandler = require('./src/middleware/error');

const app = express();

// Connect DB
connectDB();

// Security
app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
app.use(cors({ origin: '*', methods: ['GET','POST','PUT','DELETE','PATCH'], allowedHeaders: ['Content-Type','Authorization'] }));

// Rate limiting
app.use(rateLimit({ windowMs: 15*60*1000, max: 1000, standardHeaders: true, legacyHeaders: false }));

// Body parsing
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Logging
if (process.env.NODE_ENV !== 'production') app.use(morgan('dev'));

// Health check
app.get('/health', (req, res) => res.json({
  success: true,
  status: 'StyleMuse API ✨',
  environment: process.env.NODE_ENV,
  timestamp: new Date().toISOString(),
}));

// Routes
app.use('/api/auth',     require('./src/routes/auth'));
app.use('/api/outfits',  require('./src/routes/outfits'));
app.use('/api/closet',   require('./src/routes/closet'));
app.use('/api/calendar', require('./src/routes/calendar'));
app.use('/api/ai',       require('./src/routes/ai'));
app.use('/api/stats',    require('./src/routes/stats'));
app.use('/api/upload',   require('./src/routes/upload'));

// 404
app.use('*', (req, res) => res.status(404).json({ success: false, message: `Route ${req.originalUrl} not found` }));

// Error handler
app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`\n🚀 StyleMuse API → http://localhost:${PORT}`);
  console.log(`📋 Env: ${process.env.NODE_ENV || 'development'}\n`);
});

module.exports = app;
