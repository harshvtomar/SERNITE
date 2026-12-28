const express = require('express');
const { body } = require('express-validator');
const Blog = require('../models/Blog');
const { protectAdmin } = require('../middleware/auth');
const { handleValidation } = require('../middleware/validate');
const { escapeRegex, pickFields } = require('../utils/sanitize');

const BLOG_FIELDS = ['title', 'slug', 'summary', 'content', 'category', 'tags', 'author', 'authorRole', 'thumbnail', 'readTime', 'published', 'publishedAt'];

const router = express.Router();

// GET /api/blogs - Public blog listing with search, category filter & pagination
router.get('/', async (req, res, next) => {
  try {
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.min(50, Math.max(1, parseInt(req.query.limit, 10) || 9));
    const filter = { published: true };

    if (req.query.category && req.query.category !== 'All') {
      filter.category = req.query.category;
    }
    if (req.query.search) {
      const regex = new RegExp(escapeRegex(req.query.search), 'i');
      filter.$or = [{ title: regex }, { summary: regex }, { content: regex }, { tags: regex }];
    }

    const [blogs, total, categories] = await Promise.all([
      Blog.find(filter)
        .sort({ publishedAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit),
      Blog.countDocuments(filter),
      Blog.distinct('category', { published: true }),
    ]);

    res.json({
      success: true,
      blogs,
      categories,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit) || 1,
      },
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/blogs/admin/all - Admin list all blogs including drafts
router.get('/admin/all', protectAdmin, async (_req, res, next) => {
  try {
    const blogs = await Blog.find().sort({ createdAt: -1 });
    res.json({ success: true, count: blogs.length, blogs });
  } catch (err) {
    next(err);
  }
});

// GET /api/blogs/:slug - Public blog detail by slug (or ObjectId)
router.get('/:slug', async (req, res, next) => {
  try {
    const { slug } = req.params;
    const isObjectId = /^[0-9a-fA-F]{24}$/.test(slug);
    const blog = isObjectId ? await Blog.findOne({ _id: slug, published: true }) : await Blog.findOne({ slug, published: true });

    if (!blog) {
      return res.status(404).json({ success: false, message: 'Blog article not found.' });
    }

    const related = await Blog.find({
      _id: { $ne: blog._id },
      published: true,
      category: blog.category,
    })
      .sort({ publishedAt: -1 })
      .limit(3)
      .select('title slug summary category author publishedAt readTime thumbnail');

    res.json({ success: true, blog, related });
  } catch (err) {
    next(err);
  }
});

// POST /api/blogs - Admin create blog post
router.post(
  '/',
  protectAdmin,
  [
    body('title').trim().isLength({ min: 5, max: 200 }).withMessage('Blog title must be 5–200 characters.'),
    body('summary').trim().isLength({ min: 15, max: 500 }).withMessage('Summary must be 15–500 characters.'),
    body('content').trim().isLength({ min: 40 }).withMessage('Article body must be at least 40 characters.'),
    body('category').trim().notEmpty().withMessage('Category is required.'),
    body('author').trim().notEmpty().withMessage('Author name is required.'),
  ],
  handleValidation,
  async (req, res, next) => {
    try {
      const blog = await Blog.create(pickFields(req.body, BLOG_FIELDS));
      res.status(201).json({ success: true, message: 'Blog post published.', blog });
    } catch (err) {
      next(err);
    }
  }
);

// PUT /api/blogs/:id - Admin update blog post
router.put('/:id', protectAdmin, async (req, res, next) => {
  try {
    const blog = await Blog.findByIdAndUpdate(req.params.id, pickFields(req.body, BLOG_FIELDS), { new: true, runValidators: true });
    if (!blog) return res.status(404).json({ success: false, message: 'Blog post not found.' });
    res.json({ success: true, message: 'Blog post updated.', blog });
  } catch (err) {
    next(err);
  }
});

// DELETE /api/blogs/:id - Admin delete blog post
router.delete('/:id', protectAdmin, async (req, res, next) => {
  try {
    const blog = await Blog.findByIdAndDelete(req.params.id);
    if (!blog) return res.status(404).json({ success: false, message: 'Blog post not found.' });
    res.json({ success: true, message: 'Blog post deleted.' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
