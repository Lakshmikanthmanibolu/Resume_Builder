const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      // Get token from header
      token = req.headers.authorization.split(' ')[1];

      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret_key_resume_builder_2026');

      // Get user details
      if (global.dbConnected) {
        req.user = await User.findById(decoded.id);
      } else {
        global.inMemoryUsers = global.inMemoryUsers || [];
        const user = global.inMemoryUsers.find(u => u._id === decoded.id);
        req.user = user ? { id: user._id, name: user.name, email: user.email } : null;
      }
      
      if (!req.user) {
        return res.status(401).json({ success: false, error: 'User not found' });
      }

      next();
    } catch (error) {
      console.error('Auth error:', error.message);
      return res.status(401).json({ success: false, error: 'Not authorized, token validation failed' });
    }
  }

  if (!token) {
    return res.status(401).json({ success: false, error: 'Not authorized, token missing' });
  }
};

module.exports = { protect };
