const mongoose = require('mongoose');

const applicationSubSchema = new mongoose.Schema(
  {
    applicantName: {
      type: String,
      required: [true, 'Applicant name is required'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      lowercase: true,
      trim: true,
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
    },
    experienceYears: {
      type: String,
      trim: true,
      default: '0-2 years',
    },
    portfolioUrl: {
      type: String,
      trim: true,
      default: '',
    },
    resumeUrl: {
      type: String,
      trim: true,
      default: '',
    },
    resumeFileName: {
      type: String,
      trim: true,
      default: '',
    },
    coverLetter: {
      type: String,
      trim: true,
      default: '',
    },
    status: {
      type: String,
      enum: ['Submitted', 'Shortlisted', 'Interviewing', 'Offered', 'Rejected'],
      default: 'Submitted',
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    appliedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { _id: true }
);

const careerSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Job title is required'],
      trim: true,
    },
    department: {
      type: String,
      required: [true, 'Department is required'],
      trim: true,
    },
    location: {
      type: String,
      required: [true, 'Location is required'],
      trim: true,
    },
    employmentType: {
      type: String,
      enum: ['Full-Time', 'Part-Time', 'Contract', 'Internship', 'Remote'],
      default: 'Full-Time',
    },
    experienceLevel: {
      type: String,
      trim: true,
      default: '2-5 Years',
    },
    summary: {
      type: String,
      required: [true, 'Job summary is required'],
      trim: true,
    },
    responsibilities: {
      type: [String],
      default: [],
    },
    requirements: {
      type: [String],
      default: [],
    },
    isOpen: {
      type: Boolean,
      default: true,
    },
    applications: {
      type: [applicationSubSchema],
      default: [],
    },
  },
  { timestamps: true, collection: 'careers' }
);

careerSchema.index({ isOpen: 1, department: 1, createdAt: -1 });
careerSchema.index({ 'applications.email': 1 });
careerSchema.index({ 'applications.userId': 1 });

module.exports = mongoose.model('Career', careerSchema);
