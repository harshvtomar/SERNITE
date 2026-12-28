const express = require('express');
const { createRateLimiter } = require('../middleware/rateLimit');
const contactLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 20,
  message: 'Too many contact submissions. Please try again later.',
});
const { body } = require('express-validator');
const Contact = require('../models/Contact');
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

// POST /api/contacts - Public contact form submission
router.post(
  '/',
  contactLimiter,
  checkHoneypot,
  optionalUser,
  [
    body('name').trim().isLength({ min: 2, max: 120 }).withMessage('Please enter your full name.'),
    body('email').isEmail().normalizeEmail({ gmail_remove_dots: false }).withMessage('Please enter a valid email address.'),
    body('phone')
      .optional({ checkFalsy: true })
      .trim()
      .matches(/^[+\d\s().-]{7,25}$/)
      .withMessage('Please enter a valid phone number (7–25 digits/symbols).'),
    body('company').optional({ checkFalsy: true }).trim().isLength({ max: 120 }),
    body('subject').trim().isLength({ min: 3, max: 200 }).withMessage('Subject must be at least 3 characters.'),
    body('message').trim().isLength({ min: 10, max: 5000 }).withMessage('Message must be at least 10 characters.'),
  ],
  handleValidation,
  async (req, res, next) => {
    try {
      const contact = await Contact.create({
        name: req.body.name,
        email: req.body.email,
        phone: req.body.phone || '',
        company: req.body.company || '',
        subject: req.body.subject,
        message: req.body.message,
        userId: req.user ? req.user._id : null,
      });

      res.status(201).json({
        success: true,
        message: 'Your message has been saved. Our team will review it and follow up within one business day.',
        contact,
      });
    } catch (err) {
      next(err);
    }
  }
);

// GET /api/contacts - Admin list all contact messages
router.get('/', protectAdmin, async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.status && req.query.status !== 'All') {
      filter.status = req.query.status;
    }
    if (req.query.search) {
      const regex = new RegExp(escapeRegex(req.query.search), 'i');
      filter.$or = [{ name: regex }, { email: regex }, { subject: regex }, { message: regex }];
    }
    const contacts = await Contact.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, count: contacts.length, contacts });
  } catch (err) {
    next(err);
  }
});

// GET /api/contacts/:id - Admin view single contact
router.get('/:id', protectAdmin, async (req, res, next) => {
  try {
    const contact = await Contact.findById(req.params.id);
    if (!contact) return res.status(404).json({ success: false, message: 'Contact message not found.' });
    res.json({ success: true, contact });
  } catch (err) {
    next(err);
  }
});

// PATCH /api/contacts/:id - Admin update contact status & notes
router.patch(
  '/:id',
  protectAdmin,
  [
    body('status')
      .optional()
      .isIn(['New', 'In Review', 'Responded', 'Resolved', 'Archived'])
      .withMessage('Invalid status value.'),
    body('adminNotes').optional().isString().isLength({ max: 2000 }),
  ],
  handleValidation,
  async (req, res, next) => {
    try {
      const updates = {};
      if (req.body.status) updates.status = req.body.status;
      if (req.body.adminNotes !== undefined) updates.adminNotes = req.body.adminNotes;

      const contact = await Contact.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true });
      if (!contact) return res.status(404).json({ success: false, message: 'Contact message not found.' });

      res.json({ success: true, message: 'Contact inquiry updated.', contact });
    } catch (err) {
      next(err);
    }
  }
);

// DELETE /api/contacts/:id - Admin delete contact
router.delete('/:id', protectAdmin, async (req, res, next) => {
  try {
    const contact = await Contact.findByIdAndDelete(req.params.id);
    if (!contact) return res.status(404).json({ success: false, message: 'Contact message not found.' });
    res.json({ success: true, message: 'Contact message deleted.' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
