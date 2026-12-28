const express = require('express');
const { body } = require('express-validator');
const { OAuth2Client } = require('google-auth-library');
const User = require('../models/User');
const Contact = require('../models/Contact');
const Inquiry = require('../models/Inquiry');
const Career = require('../models/Career');
const { signToken, protectUser } = require('../middleware/auth');
const { handleValidation } = require('../middleware/validate');
const { createRateLimiter } = require('../middleware/rateLimit');

const router = express.Router();
const authLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 20,
  message: 'Too many authentication attempts. Please try again later.',
});

const VALID_GOOGLE_ISSUERS = new Set(['accounts.google.com', 'https://accounts.google.com']);

// POST /api/auth/register
router.post(
  '/register',
  authLimiter,
  [
    body('name').trim().isLength({ min: 2, max: 100 }).withMessage('Full name must be between 2 and 100 characters.'),
    body('email').isEmail().normalizeEmail({ gmail_remove_dots: false }).withMessage('Please enter a valid email address.'),
    body('password')
      .isLength({ min: 8 })
      .withMessage('Password must be at least 8 characters long.')
      .matches(/[A-Z]/)
      .withMessage('Password must include at least one uppercase letter.')
      .matches(/[0-9]/)
      .withMessage('Password must include at least one number.'),
    body('phone').optional({ checkFalsy: true }).trim().isLength({ max: 30 }),
    body('company').optional({ checkFalsy: true }).trim().isLength({ max: 120 }),
  ],
  handleValidation,
  async (req, res, next) => {
    try {
      const { name, email, password, phone, company } = req.body;
      const existing = await User.findOne({ email: email.toLowerCase() });
      if (existing) {
        return res.status(409).json({ success: false, message: 'An account with this email already exists.' });
      }

      // Explicitly enforce role='client' so client-supplied role values cannot escalate privileges
      const user = await User.create({
        name,
        email: email.toLowerCase(),
        password,
        phone,
        company,
        role: 'client',
      });
      const token = signToken({ id: user._id, role: user.role, accountType: 'user' });

      res.status(201).json({
        success: true,
        message: 'Account created successfully.',
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          phone: user.phone,
          company: user.company,
          role: user.role,
          createdAt: user.createdAt,
        },
      });
    } catch (err) {
      next(err);
    }
  }
);

// POST /api/auth/login
router.post(
  '/login',
  authLimiter,
  [
    body('email').isEmail().normalizeEmail({ gmail_remove_dots: false }).withMessage('Please enter a valid email address.'),
    body('password').notEmpty().withMessage('Password is required.'),
  ],
  handleValidation,
  async (req, res, next) => {
    try {
      const { email, password } = req.body;
      const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
      if (!user || !(await user.comparePassword(password))) {
        return res.status(401).json({ success: false, message: 'Invalid email or password.' });
      }
      if (!user.isActive) {
        return res.status(403).json({ success: false, message: 'This account has been deactivated.' });
      }

      user.lastLogin = new Date();
      await user.save({ validateBeforeSave: false });

      const token = signToken({ id: user._id, role: user.role, accountType: 'user' });

      res.json({
        success: true,
        message: 'Logged in successfully.',
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          phone: user.phone,
          company: user.company,
          role: user.role,
          lastLogin: user.lastLogin,
          createdAt: user.createdAt,
        },
      });
    } catch (err) {
      next(err);
    }
  }
);

// POST /api/auth/google - Authenticate or register using Google Identity Services ID token
router.post(
  '/google',
  authLimiter,
  [body('credential').isString().notEmpty().withMessage('Google credential token is required.')],
  handleValidation,
  async (req, res, next) => {
    try {
      const clientId = (process.env.GOOGLE_CLIENT_ID || '').trim();
      if (!clientId) {
        return res.status(503).json({
          success: false,
          message: 'Google Sign-In is not configured on the server yet.',
        });
      }

      const client = new OAuth2Client(clientId);
      let payload;
      try {
        const ticket = await client.verifyIdToken({
          idToken: req.body.credential,
          audience: clientId,
        });
        payload = ticket.getPayload();
      } catch (_verifyErr) {
        return res.status(401).json({
          success: false,
          message: 'Invalid or expired Google sign-in token.',
        });
      }

      // Explicitly validate audience, issuer, subject, expiration, and verified email
      const nowSec = Math.floor(Date.now() / 1000);
      if (
        !payload ||
        !payload.sub ||
        payload.aud !== clientId ||
        !VALID_GOOGLE_ISSUERS.has(payload.iss) ||
        (typeof payload.exp === 'number' && payload.exp <= nowSec)
      ) {
        return res.status(401).json({
          success: false,
          message: 'Google token failed issuer, audience, or expiration checks.',
        });
      }

      if (!payload.email || payload.email_verified !== true) {
        return res.status(401).json({
          success: false,
          message: 'Google account email must be verified.',
        });
      }

      const email = payload.email.toLowerCase();
      let user = await User.findOne({ $or: [{ googleId: payload.sub }, { email }] });

      if (user) {
        if (!user.isActive) {
          return res.status(403).json({ success: false, message: 'This account has been deactivated.' });
        }
        // Prevent hijacking if account is already linked to a different Google subject
        if (user.googleId && user.googleId !== payload.sub) {
          return res.status(409).json({
            success: false,
            message: 'This email is already linked to a different Google account.',
          });
        }
        if (!user.googleId) user.googleId = payload.sub;
        if (!user.avatar && payload.picture) user.avatar = payload.picture;
        user.lastLogin = new Date();
        await user.save({ validateBeforeSave: false });
      } else {
        user = await User.create({
          name: payload.name || email.split('@')[0],
          email,
          authProvider: 'google',
          googleId: payload.sub,
          avatar: payload.picture || '',
          role: 'client',
          lastLogin: new Date(),
        });
      }

      const token = signToken({ id: user._id, role: user.role, accountType: 'user' });
      res.json({
        success: true,
        message: 'Signed in with Google successfully.',
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          phone: user.phone,
          company: user.company,
          avatar: user.avatar,
          authProvider: user.authProvider,
          role: user.role,
          lastLogin: user.lastLogin,
          createdAt: user.createdAt,
        },
      });
    } catch (err) {
      next(err);
    }
  }
);

// GET /api/auth/me
router.get('/me', protectUser, (req, res) => {
  res.json({ success: true, user: req.user });
});

// PUT /api/auth/profile
router.put(
  '/profile',
  protectUser,
  [
    body('name').optional().trim().isLength({ min: 2, max: 100 }).withMessage('Name must be 2–100 characters.'),
    body('phone').optional().trim().isLength({ max: 30 }),
    body('company').optional().trim().isLength({ max: 120 }),
  ],
  handleValidation,
  async (req, res, next) => {
    try {
      const updates = {};
      if (req.body.name !== undefined) updates.name = req.body.name;
      if (req.body.phone !== undefined) updates.phone = req.body.phone;
      if (req.body.company !== undefined) updates.company = req.body.company;

      const user = await User.findByIdAndUpdate(req.user._id, updates, { new: true, runValidators: true });
      res.json({ success: true, message: 'Profile updated successfully.', user });
    } catch (err) {
      next(err);
    }
  }
);

// GET /api/auth/dashboard - User-specific profile, inquiries, contacts & job applications
router.get('/dashboard', protectUser, async (req, res, next) => {
  try {
    const email = req.user.email.toLowerCase();
    const userId = req.user._id;

    const [inquiries, contacts, careersWithApps] = await Promise.all([
      Inquiry.find({ $or: [{ userId }, { email }] }).sort({ createdAt: -1 }),
      Contact.find({ $or: [{ userId }, { email }] }).sort({ createdAt: -1 }),
      Career.find({
        $or: [{ 'applications.userId': userId }, { 'applications.email': email }],
      }).select('title department location employmentType applications'),
    ]);

    const applications = [];
    for (const job of careersWithApps) {
      for (const app of job.applications) {
        if (String(app.userId) === String(userId) || app.email.toLowerCase() === email) {
          applications.push({
            id: app._id,
            jobId: job._id,
            jobTitle: job.title,
            department: job.department,
            location: job.location,
            status: app.status,
            appliedAt: app.appliedAt,
          });
        }
      }
    }

    res.json({
      success: true,
      data: {
        user: req.user,
        inquiries,
        contacts,
        applications,
      },
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
