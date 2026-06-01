// server.js
const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');
const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1']); // Forces Node to use Google & Cloudflare DNS
dotenv.config();
connectDB();

const app = express();

app.use(express.json());
app.use(cors());

// Logging Middleware
app.use((req, res, next) => {
  console.log(`${req.method} request made to: ${req.url}`);
  next();
});

// Base Test Route
app.get('/', (req, res) => {
  res.status(200).json({ message: "Welcome to the Fitness Challenge Tracker API!" });
});

// 🚨 CHECK THESE LINES BELOW HERE:
// Make sure both of these route files are linked properly!
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/challenges', require('./routes/challengeRoutes')); 

// Global Error Handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, error: err.message || 'Server Error' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});