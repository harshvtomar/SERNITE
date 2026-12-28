#!/usr/bin/env node
/**
 * Non-Destructive Production Credibility Migration & Recovery Script
 *
 * Safely updates seeded demonstration projects, hides synthetic testimonials
 * (approved: false), and updates fictional blog author bylines WITHOUT dropping
 * collections or deleting users, inquiries, contacts, or custom records.
 *
 * Usage:
 *   node scripts/migrate_credibility_content.js --dry-run
 *   node scripts/migrate_credibility_content.js
 *   node scripts/migrate_credibility_content.js --restore backups/backup-<timestamp>
 */

require('dotenv').config();
const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const { connectDB } = require('../src/config/db');
const Project = require('../src/models/Project');
const Testimonial = require('../src/models/Testimonial');
const Blog = require('../src/models/Blog');
const { seedData } = require('../src/seed');

const SYNTHETIC_COMPANIES = [
  'Meridian Capital Group',
  'CareBridge Clinics Network',
  'Stratos Logistics Ltd.',
  'Verve Home & Living',
  'Apex Industrial Systems',
  'NorthStar Distribution Co.',
  'ClearPath Digital Bank',
  'SwiftHaul Express',
];

const AUTHOR_MAP = {
  'Arjun Mehta': { author: 'SERNITE Engineering Team', authorRole: 'Full-Stack Practice' },
  'Priya Nair': { author: 'SERNITE Cloud Practice', authorRole: 'Cloud & DevOps Engineering' },
  'Dr. Rohan Kulkarni': { author: 'SERNITE AI/ML Practice', authorRole: 'AI & Data Engineering' },
  'Neha Sharma': { author: 'SERNITE Mobile Practice', authorRole: 'Mobile Engineering' },
  'Ananya Verma': { author: 'SERNITE Design Practice', authorRole: 'Product Design' },
  'Vikram Desai': { author: 'SERNITE Enterprise Practice', authorRole: 'Enterprise Systems' },
};

async function backupCollections() {
  const stamp = new Date().toISOString().replace(/[:.]/g, '-');
  const backupDir = path.join(__dirname, '../backups', `backup-${stamp}`);
  fs.mkdirSync(backupDir, { recursive: true });

  const [projects, testimonials, blogs] = await Promise.all([
    Project.find().lean(),
    Testimonial.find().lean(),
    Blog.find().lean(),
  ]);

  fs.writeFileSync(path.join(backupDir, 'projects.json'), JSON.stringify(projects, null, 2));
  fs.writeFileSync(path.join(backupDir, 'testimonials.json'), JSON.stringify(testimonials, null, 2));
  fs.writeFileSync(path.join(backupDir, 'blogs.json'), JSON.stringify(blogs, null, 2));

  console.log(`Backup written to ${backupDir} (${projects.length} projects, ${testimonials.length} testimonials, ${blogs.length} blogs)`);
  return backupDir;
}

async function restoreBackup(backupDirArg) {
  const backupDir = path.resolve(__dirname, '..', backupDirArg);
  if (!fs.existsSync(backupDir)) {
    throw new Error(`Backup directory not found: ${backupDir}`);
  }
  const projects = JSON.parse(fs.readFileSync(path.join(backupDir, 'projects.json'), 'utf8'));
  const testimonials = JSON.parse(fs.readFileSync(path.join(backupDir, 'testimonials.json'), 'utf8'));
  const blogs = JSON.parse(fs.readFileSync(path.join(backupDir, 'blogs.json'), 'utf8'));

  for (const doc of projects) {
    await Project.replaceOne({ _id: doc._id }, doc, { upsert: true });
  }
  for (const doc of testimonials) {
    await Testimonial.replaceOne({ _id: doc._id }, doc, { upsert: true });
  }
  for (const doc of blogs) {
    await Blog.replaceOne({ _id: doc._id }, doc, { upsert: true });
  }
  console.log(`Restored ${projects.length} projects, ${testimonials.length} testimonials, and ${blogs.length} blogs from ${backupDir}`);
}

async function run() {
  const args = process.argv.slice(2);
  const dryRun = args.includes('--dry-run');
  const restoreIdx = args.indexOf('--restore');

  await connectDB();

  try {
    if (restoreIdx !== -1) {
      const dir = args[restoreIdx + 1];
      if (!dir) throw new Error('Provide a backup folder path after --restore');
      await restoreBackup(dir);
      return;
    }

    const seededBySlug = new Map(seedData.projects.map((p) => [p.slug, p]));
    const existingProjects = await Project.find({ slug: { $in: [...seededBySlug.keys()] } });
    const syntheticTestimonials = await Testimonial.find({
      company: { $in: SYNTHETIC_COMPANIES },
      approved: true,
    });
    const seededBlogs = await Blog.find({ author: { $in: Object.keys(AUTHOR_MAP) } });

    console.log('Migration preview:');
    console.log(` - Seeded demonstration projects to update: ${existingProjects.length}`);
    console.log(` - Synthetic testimonials to unapprove (hide publicly, preserve record): ${syntheticTestimonials.length}`);
    console.log(` - Seeded blog posts with fictional author bylines to update: ${seededBlogs.length}`);

    if (dryRun) {
      console.log('Dry run complete. No database records were modified.');
      return;
    }

    await backupCollections();

    let updatedProjects = 0;
    for (const doc of existingProjects) {
      const clean = seededBySlug.get(doc.slug);
      await Project.updateOne(
        { _id: doc._id },
        {
          $set: {
            title: clean.title,
            client: clean.client,
            status: clean.status,
            isIllustrative: true,
            published: doc.published !== false,
            summary: clean.summary,
            challenge: clean.challenge,
            solution: clean.solution,
            architecture: clean.architecture,
            deliverables: clean.deliverables,
            outcomes: clean.outcomes,
            highlights: clean.highlights,
            duration: clean.duration,
          },
        }
      );
      updatedProjects++;
    }

    const testimonialRes = await Testimonial.updateMany(
      { company: { $in: SYNTHETIC_COMPANIES }, approved: true },
      { $set: { approved: false, featured: false } }
    );

    let updatedBlogs = 0;
    for (const blog of seededBlogs) {
      const replacement = AUTHOR_MAP[blog.author];
      if (replacement) {
        await Blog.updateOne({ _id: blog._id }, { $set: replacement });
        updatedBlogs++;
      }
    }

    console.log(`Migration complete: ${updatedProjects} projects updated, ${testimonialRes.modifiedCount} synthetic testimonials hidden (approved: false), ${updatedBlogs} blog bylines updated.`);
    console.log('Users, admins, contacts, inquiries, and careers were left untouched.');
  } finally {
    await mongoose.connection.close();
  }
}

run().catch((err) => {
  console.error('Migration failed:', err);
  process.exit(1);
});
