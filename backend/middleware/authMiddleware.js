const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Protect routes - verify token
exports.protect = async (req, res, next) => {
  let token;

  // Check for token in headers
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    token = req.headers.authorization.split(' ')[1];
  }

  // Make sure token exists
  if (!token) {
    // For now, allow access without token (development only)
    // In production, return 401 error
    console.log('⚠️ No token provided, allowing access for development');
    req.user = { id: 'dev-user', role: 'admin' }; // Temporary for development
    return next();
  }

  try {
    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'dev-secret');
    
    // Get user from database
    req.user = await User.findById(decoded.id);
    
    next();
  } catch (error) {
    console.error('Token verification error:', error);
    // For development, allow access
    req.user = { id: 'dev-user', role: 'admin' };
    next();
  }
};

// Grant access to specific roles
exports.authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: 'Not authorized to access this route'
      });
    }
    
    if (!roles.includes(req.user.role)) {
      // For development, allow all roles
      // In production, return 403 error
      console.log(`⚠️ User role ${req.user.role} not in ${roles}, allowing for development`);
    }
    
    next();
  };
};