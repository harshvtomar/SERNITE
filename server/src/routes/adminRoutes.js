const express = require('express');
const { createRateLimiter } = require('../middleware/rateLimit');
const adminLoginLimiter = createRateLimiter({ windowMs: 15 * 60 * 1000, max: 15, message: 'Too many admin login attempts. Please try again later.' });
const { body } = require('express-validator');
const Admin = require('../models/Admin');
const User = require('../models/User');
const Contact = require('../models/Contact');
const Inquiry = require('../models/Inquiry');
const Blog = require('../models/Blog');
const Project = require('../models/Project');
const Testimonial = require('../models/Testimonial');
const Career = require('../models/Career');
const { signToken, protectAdmin } = require('../middleware/auth');
const { handleValidation } = require('../middleware/validate');

const router = express.Router();

// POST /api/admin/login
router.post(
  '/login',
  adminLoginLimiter,
  [
    body('email').isEmail().normalizeEmail({ gmail_remove_dots: false }).withMessage('Valid admin email is required.'),
    body('password').notEmpty().withMessage('Password is required.'),
  ],
  handleValidation,
  async (req, res, next) => {
    try {
      const { email, password } = req.body;
      const admin = await Admin.findOne({ email: email.toLowerCase() }).select('+password');
      if (!admin || !(await admin.comparePassword(password))) {
        return res.status(401).json({ success: false, message: 'Invalid administrator credentials.' });
      }
      if (!admin.isActive) {
        return res.status(403).json({ success: false, message: 'Administrator account is inactive.' });
      }

      admin.lastLogin = new Date();
      await admin.save({ validateBeforeSave: false });

      const token = signToken({ id: admin._id, role: admin.role, accountType: 'admin' });

      res.json({
        success: true,
        message: 'Admin login successful.',
        token,
        admin: {
          id: admin._id,
          name: admin.name,
          email: admin.email,
          role: admin.role,
          permissions: admin.permissions,
          lastLogin: admin.lastLogin,
        },
      });
    } catch (err) {
      next(err);
    }
  }
);

// GET /api/admin/me
router.get('/me', protectAdmin, (req, res) => {
  res.json({ success: true, admin: req.admin });
});

// GET /api/admin/stats - Dashboard overview metrics
router.get('/stats', protectAdmin, async (_req, res, next) => {
  try {
    const [
      totalUsers,
      totalContacts,
      newContacts,
      totalInquiries,
      newInquiries,
      totalBlogs,
      totalProjects,
      totalCaseStudies,
      totalTestimonials,
      careers,
      recentContacts,
      recentInquiries,
    ] = await Promise.all([
      User.countDocuments(),
      Contact.countDocuments(),
      Contact.countDocuments({ status: 'New' }),
      Inquiry.countDocuments(),
      Inquiry.countDocuments({ status: 'New' }),
      Blog.countDocuments(),
      Project.countDocuments(),
      Project.countDocuments({ isCaseStudy: true }),
      Testimonial.countDocuments(),
      Career.find().select('isOpen applications'),
      Contact.find().sort({ createdAt: -1 }).limit(5),
      Inquiry.find().sort({ createdAt: -1 }).limit(5),
    ]);

    const openJobs = careers.filter((c) => c.isOpen).length;
    const totalApplications = careers.reduce((sum, c) => sum + (c.applications?.length || 0), 0);

    res.json({
      success: true,
      stats: {
        totalUsers,
        totalContacts,
        newContacts,
        totalInquiries,
        newInquiries,
        totalAllInquiries: totalContacts + totalInquiries,
        totalBlogs,
        totalProjects,
        totalCaseStudies,
        totalTestimonials,
        openJobs,
        totalJobs: careers.length,
        totalApplications,
      },
      recentContacts,
      recentInquiries,
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/admin/users
router.get('/users', protectAdmin, async (_req, res, next) => {
  try {
    const users = await User.find().sort({ createdAt: -1 }).select('-password');
    res.json({ success: true, count: users.length, users });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
