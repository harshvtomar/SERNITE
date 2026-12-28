const express = require('express');
const { createRateLimiter } = require('../middleware/rateLimit');
const inquiryLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 20,
  message: 'Too many quote requests. Please try again later.',
});
const { body } = require('express-validator');
const Inquiry = require('../models/Inquiry');
const { optionalUser, protectAdmin } = require('../middleware/auth');
const { handleValidation } = require('../middleware/validate');
const { escapeRegex } = require('../utils/sanitize');

const router = express.Router();

const checkHoneypot = (req, res, next) => {
  if (req.body && req.body._hp) {
    return res.status(200).json({ success: true, message: 'Thank you. Your submission has been received.' });
  }
  next();
};

// POST /api/inquiries - Public Request a Quote submission
router.post(
  '/',
  inquiryLimiter,
  checkHoneypot,
  optionalUser,
  [
    body('name').trim().isLength({ min: 2, max: 120 }).withMessage('Full name is required.'),
    body('email').isEmail().normalizeEmail({ gmail_remove_dots: false }).withMessage('Valid email address is required.'),
    body('phone')
      .optional({ checkFalsy: true })
      .trim()
      .matches(/^[+\d\s().-]{7,25}$/)
      .withMessage('Please enter a valid phone number (7–25 digits/symbols).'),
    body('company').optional({ checkFalsy: true }).trim().isLength({ max: 120 }),
    body('serviceInterest').trim().notEmpty().withMessage('Please select a service of interest.'),
    body('projectDescription')
      .trim()
      .isLength({ min: 15, max: 6000 })
      .withMessage('Please describe your project requirements (at least 15 characters).'),
  ],
  handleValidation,
  async (req, res, next) => {
    try {
      const inquiry = await Inquiry.create({
        name: req.body.name,
        email: req.body.email,
        phone: req.body.phone || '',
        company: req.body.company || '',
        serviceInterest: req.body.serviceInterest,
        industry: req.body.industry || 'General / Other',
        budgetRange: req.body.budgetRange || 'Not specified',
        timeline: req.body.timeline || 'Flexible',
        projectDescription: req.body.projectDescription,
        requirements: req.body.requirements || '',
        userId: req.user ? req.user._id : null,
      });

      res.status(201).json({
        success: true,
        message: 'Your quote request has been saved. Our engineering team will review your scope and follow up within one business day.',
        inquiry,
      });
    } catch (err) {
      next(err);
    }
  }
);

// GET /api/inquiries - Admin list all quote inquiries
router.get('/', protectAdmin, async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.status && req.query.status !== 'All') {
      filter.status = req.query.status;
    }
    if (req.query.search) {
      const regex = new RegExp(escapeRegex(req.query.search), 'i');
      filter.$or = [
        { name: regex },
        { email: regex },
        { company: regex },
        { serviceInterest: regex },
        { projectDescription: regex },
      ];
    }
    const inquiries = await Inquiry.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, count: inquiries.length, inquiries });
  } catch (err) {
    next(err);
  }
});

// GET /api/inquiries/:id - Admin view single quote inquiry
router.get('/:id', protectAdmin, async (req, res, next) => {
  try {
    const inquiry = await Inquiry.findById(req.params.id);
    if (!inquiry) return res.status(404).json({ success: false, message: 'Quote inquiry not found.' });
    res.json({ success: true, inquiry });
  } catch (err) {
    next(err);
  }
});

// PATCH /api/inquiries/:id - Admin update status & notes
router.patch(
  '/:id',
  protectAdmin,
  [
    body('status')
      .optional()
      .isIn(['New', 'In Review', 'Proposal Sent', 'Responded', 'Resolved', 'Archived'])
      .withMessage('Invalid status value.'),
    body('adminNotes').optional().isString().isLength({ max: 2000 }),
  ],
  handleValidation,
  async (req, res, next) => {
    try {
      const updates = {};
      if (req.body.status) updates.status = req.body.status;
      if (req.body.adminNotes !== undefined) updates.adminNotes = req.body.adminNotes;

      const inquiry = await Inquiry.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true });
      if (!inquiry) return res.status(404).json({ success: false, message: 'Quote inquiry not found.' });

      res.json({ success: true, message: 'Quote inquiry updated.', inquiry });
    } catch (err) {
      next(err);
    }
  }
);

// DELETE /api/inquiries/:id
router.delete('/:id', protectAdmin, async (req, res, next) => {
  try {
    const inquiry = await Inquiry.findByIdAndDelete(req.params.id);
    if (!inquiry) return res.status(404).json({ success: false, message: 'Quote inquiry not found.' });
    res.json({ success: true, message: 'Quote inquiry deleted.' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
