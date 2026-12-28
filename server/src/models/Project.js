const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Project title is required'],
      trim: true,
      maxlength: 180,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      trim: true,
    },
    client: {
      type: String,
      trim: true,
      default: 'Illustrative Demonstration',
    },
    industry: {
      type: String,
      trim: true,
      default: 'Technology',
    },
    status: {
      type: String,
      enum: ['Illustrative Demo', 'In Progress', 'Completed'],
      default: 'Illustrative Demo',
    },
    isIllustrative: {
      type: Boolean,
      default: true,
    },
    published: {
      type: Boolean,
      default: true,
    },
    summary: {
      type: String,
      required: [true, 'Project summary is required'],
      trim: true,
    },
    challenge: {
      type: String,
      trim: true,
      default: '',
    },
    solution: {
      type: String,
      trim: true,
      default: '',
    },
    architecture: {
      type: String,
      trim: true,
      default: '',
    },
    deliverables: {
      type: [String],
      default: [],
    },
    outcomes: {
      type: [String],
      default: [],
    },
    technologies: {
      type: [String],
      default: [],
    },
    highlights: {
      type: [String],
      default: [],
    },
    relatedServiceSlug: {
      type: String,
      trim: true,
      default: 'web-development',
    },
    imageUrl: {
      type: String,
      trim: true,
      default: '',
    },
    duration: {
      type: String,
      trim: true,
      default: 'Reference Architecture',
    },
    featured: {
      type: Boolean,
      default: false,
    },
    isCaseStudy: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true, collection: 'projects' }
);

projectSchema.pre('validate', function generateSlug() {
  if (!this.slug && this.title) {
    this.slug =
      this.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)+/g, '') || `item-${Date.now()}`;
  }
});

projectSchema.index({ published: 1, featured: -1, createdAt: -1 });
projectSchema.index({ category: 1 });
projectSchema.index({ isCaseStudy: 1 });
projectSchema.index({ relatedServiceSlug: 1 });

module.exports = mongoose.model('Project', projectSchema);
