const express = require("express");
const app = express();
const cors = require("cors");
require("dotenv").config();
const mongoose = require("mongoose");
const bodyParser = require("body-parser");

const router = require("./router/routes");

// CORS configuration for production
app.use(cors({
  origin: [
    'https://www.vfms.co.in',
    'https://vfms.onrender.com',
    'http://localhost:3000' // For development
  ],
  credentials: true
}));

const PORT = process.env.PORT || 8000;
const DB = process.env.MONGO_URL;

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'Server is running',
    timestamp: new Date().toISOString()
  });
});

app.use(router);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    success: false, 
    message: 'Something went wrong!' 
  });
});

mongoose.connect(DB, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
}).then(() => {
    console.log("MongoDB connection successful");
}).catch(e => {
    console.log("MongoDB connection error:", e);
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server is running on port => ${PORT}`);
});
