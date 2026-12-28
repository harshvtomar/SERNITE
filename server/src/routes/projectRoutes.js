const express = require('express');
const { body } = require('express-validator');
const Project = require('../models/Project');
const { protectAdmin } = require('../middleware/auth');
const { handleValidation } = require('../middleware/validate');
const { escapeRegex, pickFields } = require('../utils/sanitize');

const PROJECT_FIELDS = [
  'title',
  'slug',
  'category',
  'client',
  'industry',
  'status',
  'isIllustrative',
  'published',
  'summary',
  'challenge',
  'solution',
  'architecture',
  'deliverables',
  'outcomes',
  'technologies',
  'highlights',
  'relatedServiceSlug',
  'imageUrl',
  'duration',
  'featured',
  'isCaseStudy',
];

const router = express.Router();

// GET /api/projects/admin/all - Admin list all projects including unpublished drafts
router.get('/admin/all', protectAdmin, async (_req, res, next) => {
  try {
    const projects = await Project.find().sort({ featured: -1, createdAt: -1 });
    res.json({ success: true, count: projects.length, projects });
  } catch (err) {
    next(err);
  }
});

// GET /api/projects - Public published list (supports ?category=, ?featured=true, ?isCaseStudy=true, ?service=, ?search=)
router.get('/', async (req, res, next) => {
  try {
    const filter = { published: { $ne: false } };
    if (req.query.category && req.query.category !== 'All') filter.category = req.query.category;
    if (req.query.featured === 'true') filter.featured = true;
    if (req.query.isCaseStudy === 'true') filter.isCaseStudy = true;
    if (req.query.service) filter.relatedServiceSlug = req.query.service;
    if (req.query.search) {
      const regex = new RegExp(escapeRegex(req.query.search), 'i');
      filter.$or = [{ title: regex }, { summary: regex }, { technologies: regex }, { industry: regex }];
    }

    const [projects, categories] = await Promise.all([
      Project.find(filter).sort({ featured: -1, createdAt: -1 }),
      Project.distinct('category', { published: { $ne: false } }),
    ]);

    res.json({ success: true, count: projects.length, projects, categories });
  } catch (err) {
    next(err);
  }
});

// GET /api/projects/:slug - Public single published project/case study
router.get('/:slug', async (req, res, next) => {
  try {
    const { slug } = req.params;
    const isObjectId = /^[0-9a-fA-F]{24}$/.test(slug);
    const query = isObjectId
      ? { _id: slug, published: { $ne: false } }
      : { slug: slug.toLowerCase(), published: { $ne: false } };
    const project = await Project.findOne(query);
    if (!project) return res.status(404).json({ success: false, message: 'Project not found.' });
    res.json({ success: true, project });
  } catch (err) {
    next(err);
  }
});

// POST /api/projects - Admin create project
router.post(
  '/',
  protectAdmin,
  [
    body('title').trim().isLength({ min: 3, max: 180 }).withMessage('Project title is required.'),
    body('category').trim().notEmpty().withMessage('Category is required.'),
    body('summary').trim().isLength({ min: 15 }).withMessage('Project summary must be at least 15 characters.'),
  ],
  handleValidation,
  async (req, res, next) => {
    try {
      const project = await Project.create(pickFields(req.body, PROJECT_FIELDS));
      res.status(201).json({ success: true, message: 'Project created successfully.', project });
    } catch (err) {
      next(err);
    }
  }
);

// PUT /api/projects/:id - Admin update project
router.put('/:id', protectAdmin, async (req, res, next) => {
  try {
    const project = await Project.findByIdAndUpdate(req.params.id, pickFields(req.body, PROJECT_FIELDS), {
      new: true,
      runValidators: true,
    });
    if (!project) return res.status(404).json({ success: false, message: 'Project not found.' });
    res.json({ success: true, message: 'Project updated successfully.', project });
  } catch (err) {
    next(err);
  }
});

// DELETE /api/projects/:id - Admin delete project
router.delete('/:id', protectAdmin, async (req, res, next) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);
    if (!project) return res.status(404).json({ success: false, message: 'Project not found.' });
    res.json({ success: true, message: 'Project deleted successfully.' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
