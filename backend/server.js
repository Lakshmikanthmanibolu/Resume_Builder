const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const authRoutes = require('./routes/auth');
const resumeRoutes = require('./routes/resumes');

// Load env vars
dotenv.config();

// Connect to Database
connectDB();

const app = express();

// Enable CORS for all requests
app.use(cors());

// Parse JSON request bodies
app.use(express.json());

// Mount routers
app.use('/api/auth', authRoutes);
app.use('/api/resumes', resumeRoutes);

// Base route for server health check
app.get('/', (req, res) => {
  res.json({ success: true, message: 'Resume Builder API is running successfully' });
});

// Fallback Error Handler middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, error: 'An unexpected server error occurred' });
});

// Port selection
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server successfully started on port ${PORT}`);
});
