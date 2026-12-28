const mongoose = require('mongoose');

const testimonialSchema = new mongoose.Schema(
  {
    clientName: {
      type: String,
      required: [true, 'Client name is required'],
      trim: true,
    },
    role: {
      type: String,
      required: [true, 'Client role is required'],
      trim: true,
    },
    company: {
      type: String,
      required: [true, 'Company name is required'],
      trim: true,
    },
    quote: {
      type: String,
      required: [true, 'Testimonial quote is required'],
      trim: true,
      maxlength: 1200,
    },
    rating: {
      type: Number,
      min: 1,
      max: 5,
      default: 5,
    },
    serviceUsed: {
      type: String,
      trim: true,
      default: 'Full-Stack Engineering',
    },
    featured: {
      type: Boolean,
      default: true,
    },
    approved: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true, collection: 'testimonials' }
);

testimonialSchema.index({ approved: 1, featured: -1, createdAt: -1 });

module.exports = mongoose.model('Testimonial', testimonialSchema);
