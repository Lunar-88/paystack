
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const verifyPayment = require('./verifyPayment');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Log middleware to show incoming requests
app.use((req, res, next) => {
  console.log(`📩 [${req.method}] ${req.url}`);
  if (req.method === 'POST') {
    console.log('📦 Request Body:', req.body);
  }
  next();
});

// Testing route
app.get('/', (req, res) => {
  console.log('⚙️ GET / hit');
  res.send('Payment Verification Server is running');
});

// Payment verification route
app.post('/verify-payment', verifyPayment);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
});
