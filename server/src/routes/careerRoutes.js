const fs = require('fs');
const express = require('express');
const { createRateLimiter } = require('../middleware/rateLimit');
const applyLimiter = createRateLimiter({ windowMs: 15 * 60 * 1000, max: 15, message: 'Too many applications submitted. Please try again later.' });
const { body } = require('express-validator');
const Career = require('../models/Career');
const { optionalUser, protectAdmin } = require('../middleware/auth');
const { handleValidation } = require('../middleware/validate');
const { resumeUpload } = require('../middleware/upload');
const { pickFields } = require('../utils/sanitize');

const CAREER_FIELDS = ['title', 'department', 'location', 'employmentType', 'experienceLevel', 'summary', 'responsibilities', 'requirements', 'isOpen'];

const router = express.Router();

// GET /api/careers - Public open job listings (without candidate PII)
router.get('/', async (req, res, next) => {
  try {
    const filter = { isOpen: true };
    if (req.query.department && req.query.department !== 'All') {
      filter.department = req.query.department;
    }
    const jobs = await Career.find(filter).select('-applications').sort({ createdAt: -1 });
    res.json({ success: true, count: jobs.length, jobs });
  } catch (err) {
    next(err);
  }
});

// GET /api/careers/admin/all - Admin list all jobs WITH candidate applications
router.get('/admin/all', protectAdmin, async (_req, res, next) => {
  try {
    const jobs = await Career.find().sort({ createdAt: -1 });
    res.json({ success: true, count: jobs.length, jobs });
  } catch (err) {
    next(err);
  }
});

// POST /api/careers/:id/apply - Public candidate application (supports resume upload or URL)
router.post(
  '/:id/apply',
  applyLimiter,
  optionalUser,
  resumeUpload.single('resume'),
  [
    body('applicantName').trim().isLength({ min: 2, max: 120 }).withMessage('Applicant full name is required.'),
    body('email').isEmail().normalizeEmail({ gmail_remove_dots: false }).withMessage('Valid email address is required.'),
    body('phone').trim().isLength({ min: 7, max: 30 }).withMessage('Valid phone number is required.'),
  ],
  handleValidation,
  async (req, res, next) => {
    try {
      const job = await Career.findById(req.params.id);
      if (!job || !job.isOpen) {
        if (req.file && req.file.path) fs.unlink(req.file.path, () => {});
        return res.status(404).json({ success: false, message: 'This job position is no longer open.' });
      }

      const application = {
        applicantName: req.body.applicantName,
        email: req.body.email,
        phone: req.body.phone,
        experienceYears: req.body.experienceYears || '0-2 years',
        portfolioUrl: req.body.portfolioUrl || '',
        resumeUrl: req.file ? `/uploads/resumes/${req.file.filename}` : req.body.resumeUrl || '',
        resumeFileName: req.file ? req.file.originalname : '',
        coverLetter: req.body.coverLetter || '',
        userId: req.user ? req.user._id : null,
      };

      job.applications.push(application);
      await job.save();

      res.status(201).json({
        success: true,
        message: `Your application for ${job.title} has been submitted successfully.`,
        application: job.applications[job.applications.length - 1],
      });
    } catch (err) {
      next(err);
    }
  }
);

// POST /api/careers - Admin create job listing
router.post(
  '/',
  protectAdmin,
  [
    body('title').trim().notEmpty().withMessage('Job title is required.'),
    body('department').trim().notEmpty().withMessage('Department is required.'),
    body('location').trim().notEmpty().withMessage('Location is required.'),
    body('summary').trim().isLength({ min: 15 }).withMessage('Job summary is required.'),
  ],
  handleValidation,
  async (req, res, next) => {
    try {
      const job = await Career.create(pickFields(req.body, CAREER_FIELDS));
      res.status(201).json({ success: true, message: 'Job listing created.', job });
    } catch (err) {
      next(err);
    }
  }
);

// PUT /api/careers/:id - Admin update job listing
router.put('/:id', protectAdmin, async (req, res, next) => {
  try {
    const job = await Career.findByIdAndUpdate(req.params.id, pickFields(req.body, CAREER_FIELDS), { new: true, runValidators: true });
    if (!job) return res.status(404).json({ success: false, message: 'Job listing not found.' });
    res.json({ success: true, message: 'Job listing updated.', job });
  } catch (err) {
    next(err);
  }
});

// PATCH /api/careers/:jobId/applications/:appId - Admin update application status
router.patch(
  '/:jobId/applications/:appId',
  protectAdmin,
  [
    body('status')
      .isIn(['Submitted', 'Shortlisted', 'Interviewing', 'Offered', 'Rejected'])
      .withMessage('Invalid application status.'),
  ],
  handleValidation,
  async (req, res, next) => {
    try {
      const job = await Career.findById(req.params.jobId);
      if (!job) return res.status(404).json({ success: false, message: 'Job listing not found.' });
      const app = job.applications.id(req.params.appId);
      if (!app) return res.status(404).json({ success: false, message: 'Application not found.' });

      app.status = req.body.status;
      await job.save();
      res.json({ success: true, message: 'Application status updated.', application: app });
    } catch (err) {
      next(err);
    }
  }
);

// DELETE /api/careers/:id - Admin delete job listing
router.delete('/:id', protectAdmin, async (req, res, next) => {
  try {
    const job = await Career.findByIdAndDelete(req.params.id);
    if (!job) return res.status(404).json({ success: false, message: 'Job listing not found.' });
    res.json({ success: true, message: 'Job listing deleted.' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
