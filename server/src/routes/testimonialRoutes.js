const express = require('express');
const { body } = require('express-validator');
const Testimonial = require('../models/Testimonial');
const { protectAdmin } = require('../middleware/auth');
const { handleValidation } = require('../middleware/validate');
const { pickFields } = require('../utils/sanitize');

const TESTIMONIAL_FIELDS = ['clientName', 'role', 'company', 'quote', 'rating', 'serviceUsed', 'featured', 'approved'];

const router = express.Router();

// GET /api/testimonials - Public approved testimonials (admin can pass ?all=true)
router.get('/', async (req, res, next) => {
  try {
    const filter = { approved: true };
    if (req.query.featured === 'true') filter.featured = true;
    const testimonials = await Testimonial.find(filter).sort({ featured: -1, createdAt: -1 });
    res.json({ success: true, count: testimonials.length, testimonials });
  } catch (err) {
    next(err);
  }
});

// GET /api/testimonials/admin/all - Admin list all testimonials including unapproved
router.get('/admin/all', protectAdmin, async (_req, res, next) => {
  try {
    const testimonials = await Testimonial.find().sort({ createdAt: -1 });
    res.json({ success: true, count: testimonials.length, testimonials });
  } catch (err) {
    next(err);
  }
});

// POST /api/testimonials - Admin create testimonial
router.post(
  '/',
  protectAdmin,
  [
    body('clientName').trim().notEmpty().withMessage('Client name is required.'),
    body('role').trim().notEmpty().withMessage('Client role is required.'),
    body('company').trim().notEmpty().withMessage('Company name is required.'),
    body('quote').trim().isLength({ min: 15, max: 1200 }).withMessage('Quote must be 15–1200 characters.'),
    body('rating').optional().isInt({ min: 1, max: 5 }),
  ],
  handleValidation,
  async (req, res, next) => {
    try {
      const testimonial = await Testimonial.create(pickFields(req.body, TESTIMONIAL_FIELDS));
      res.status(201).json({ success: true, message: 'Testimonial added.', testimonial });
    } catch (err) {
      next(err);
    }
  }
);

// PUT /api/testimonials/:id - Admin update testimonial
router.put('/:id', protectAdmin, async (req, res, next) => {
  try {
    const testimonial = await Testimonial.findByIdAndUpdate(req.params.id, pickFields(req.body, TESTIMONIAL_FIELDS), {
      new: true,
      runValidators: true,
    });
    if (!testimonial) return res.status(404).json({ success: false, message: 'Testimonial not found.' });
    res.json({ success: true, message: 'Testimonial updated.', testimonial });
  } catch (err) {
    next(err);
  }
});

// DELETE /api/testimonials/:id - Admin delete testimonial
router.delete('/:id', protectAdmin, async (req, res, next) => {
  try {
    const testimonial = await Testimonial.findByIdAndDelete(req.params.id);
    if (!testimonial) return res.status(404).json({ success: false, message: 'Testimonial not found.' });
    res.json({ success: true, message: 'Testimonial deleted.' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
