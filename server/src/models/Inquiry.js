const mongoose = require('mongoose');

const inquirySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
      maxlength: 120,
    },
    email: {
      type: String,
      required: [true, 'Email address is required'],
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email address'],
    },
    phone: {
      type: String,
      trim: true,
      default: '',
    },
    company: {
      type: String,
      trim: true,
      default: '',
    },
    serviceInterest: {
      type: String,
      required: [true, 'Service interest is required'],
      trim: true,
    },
    industry: {
      type: String,
      trim: true,
      default: 'General / Other',
    },
    budgetRange: {
      type: String,
      trim: true,
      default: 'Not specified',
    },
    timeline: {
      type: String,
      trim: true,
      default: 'Flexible',
    },
    projectDescription: {
      type: String,
      required: [true, 'Project description is required'],
      trim: true,
      maxlength: 6000,
    },
    requirements: {
      type: String,
      trim: true,
      default: '',
    },
    status: {
      type: String,
      enum: ['New', 'In Review', 'Proposal Sent', 'Responded', 'Resolved', 'Archived'],
      default: 'New',
    },
    adminNotes: {
      type: String,
      trim: true,
      default: '',
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
  },
  { timestamps: true, collection: 'inquiries' }
);

inquirySchema.index({ status: 1, createdAt: -1 });
inquirySchema.index({ email: 1, createdAt: -1 });
inquirySchema.index({ userId: 1 });

module.exports = mongoose.model('Inquiry', inquirySchema);
