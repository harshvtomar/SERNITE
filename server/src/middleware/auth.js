const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Admin = require('../models/Admin');

function getJwtSecret() {
  const secret = process.env.JWT_SECRET;
  if (process.env.NODE_ENV === 'production') {
    if (!secret || secret.length < 32) {
      throw new Error('CRITICAL: JWT_SECRET environment variable must be set (min 32 characters) in production.');
    }
    return secret;
  }
  return secret || 'sernite_dev_jwt_secret_change_in_production';
}

const JWT_EXPIRES_IN = () => process.env.JWT_EXPIRES_IN || '7d';

function signToken(payload) {
  return jwt.sign(payload, getJwtSecret(), { expiresIn: JWT_EXPIRES_IN() });
}

function extractToken(req) {
  const authHeader = req.headers.authorization || '';
  if (authHeader.startsWith('Bearer ')) {
    return authHeader.slice(7).trim();
  }
  return null;
}

async function protectUser(req, res, next) {
  try {
    const token = extractToken(req);
    if (!token) {
      return res.status(401).json({ success: false, message: 'Authentication required. Please log in.' });
    }
    const decoded = jwt.verify(token, getJwtSecret());
    if (decoded.accountType !== 'user') {
      return res.status(403).json({ success: false, message: 'User account token required.' });
    }
    const user = await User.findById(decoded.id);
    if (!user || !user.isActive) {
      return res.status(401).json({ success: false, message: 'Account not found or inactive.' });
    }
    req.user = user;
    next();
  } catch (err) {
    const isExpired = err.name === 'TokenExpiredError';
    return res.status(401).json({
      success: false,
      message: isExpired ? 'Session expired. Please log in again.' : 'Invalid authentication token.',
    });
  }
}

async function optionalUser(req, res, next) {
  try {
    const token = extractToken(req);
    if (token) {
      const decoded = jwt.verify(token, getJwtSecret());
      if (decoded.accountType === 'user') {
        const user = await User.findById(decoded.id);
        if (user && user.isActive) req.user = user;
      }
    }
  } catch (_err) {
    // Ignore invalid optional tokens on public endpoints
  }
  next();
}

async function protectAdmin(req, res, next) {
  try {
    const token = extractToken(req);
    if (!token) {
      return res.status(401).json({ success: false, message: 'Admin authentication required.' });
    }
    const decoded = jwt.verify(token, getJwtSecret());
    if (decoded.accountType !== 'admin') {
      return res.status(403).json({ success: false, message: 'Access denied. Administrator privileges required.' });
    }
    const admin = await Admin.findById(decoded.id);
    if (!admin || !admin.isActive) {
      return res.status(401).json({ success: false, message: 'Administrator account not found or inactive.' });
    }
    req.admin = admin;
    next();
  } catch (err) {
    const isExpired = err.name === 'TokenExpiredError';
    return res.status(401).json({
      success: false,
      message: isExpired ? 'Admin session expired. Please log in again.' : 'Invalid admin authentication token.',
    });
  }
}

function requireAdminRole(...allowedRoles) {
  return (req, res, next) => {
    if (!req.admin || !allowedRoles.includes(req.admin.role)) {
      return res.status(403).json({
        success: false,
        message: 'You do not have sufficient role permissions for this action.',
      });
    }
    next();
  };
}

module.exports = {
  getJwtSecret,
  signToken,
  protectUser,
  optionalUser,
  protectAdmin,
  requireAdminRole,
};
