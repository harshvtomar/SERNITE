require('dotenv').config();
const mongoose = require('mongoose');
const { connectDB } = require('./config/db');
const User = require('./models/User');
const Admin = require('./models/Admin');
const Contact = require('./models/Contact');
const Inquiry = require('./models/Inquiry');
const Blog = require('./models/Blog');
const Project = require('./models/Project');
const Testimonial = require('./models/Testimonial');
const Career = require('./models/Career');

const seedData = {
  projects: [
    {
      title: 'FinPulse Real-Time Treasury & Analytics Platform',
      slug: 'finpulse-treasury-analytics',
      category: 'Web Development',
      client: 'Illustrative Demonstration',
      industry: 'FinTech & Banking',
      status: 'Illustrative Demo',
      isIllustrative: true,
      published: true,
      summary: 'Reference architecture for a multi-currency treasury dashboard and liquidity forecasting web application designed for mid-market financial teams.',
      challenge: 'Financial operations teams often rely on fragmented spreadsheets and manual exports across multiple bank accounts, delaying cash-position visibility and introducing reconciliation errors.',
      solution: 'Demonstrates a React.js single-page application backed by Node.js REST APIs, MongoDB time-series collections, and encrypted webhook ingestion with role-based approval workflows.',
      architecture: 'React 18 SPA + Node.js/Express API Gateway + MongoDB indexed collections + Redis caching + role-based audit logging.',
      deliverables: ['Responsive React Analytics Portal', 'Automated Feed Ingestion Engine', 'Role-Based Approval Workflows', 'Immutable Activity Audit Logs'],
      outcomes: ['Consolidates multi-account reporting into one interface', 'Reduces manual spreadsheet reconciliation steps', 'Provides structured role-based approval traceability'],
      technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Redis', 'Docker'],
      highlights: ['Multi-currency ledger blueprint', 'Anomaly alert rules', 'Exportable CSV/PDF reports'],
      relatedServiceSlug: 'web-development',
      duration: 'Reference Architecture',
      featured: true,
      isCaseStudy: true,
    },
    {
      title: 'MedSync Telehealth & Patient Care Mobile Suite',
      slug: 'medsync-telehealth-mobile-suite',
      category: 'Mobile App Development',
      client: 'Illustrative Demonstration',
      industry: 'Healthcare',
      status: 'Illustrative Demo',
      isIllustrative: true,
      published: true,
      summary: 'Demonstration mobile architecture for cross-platform iOS and Android patient companion apps with video consultations, appointment booking, and reminders.',
      challenge: 'Outpatient clinics frequently face missed appointments and fragmented follow-up communication when patients lack a unified mobile scheduling and consultation experience.',
      solution: 'Illustrates a cross-platform mobile client integrated with structured scheduling APIs, encrypted WebRTC video rooms, and automated push/SMS reminder pipelines.',
      architecture: 'React Native client + Node.js API + WebRTC signaling service + MongoDB appointment store + push notification queue.',
      deliverables: ['iOS & Android Patient App Prototype', 'Clinician Scheduling Portal', 'Encrypted Video Consultation Module', 'Automated Reminder Scheduler'],
      outcomes: ['Streamlines appointment booking and remote follow-ups', 'Centralizes visit history for patients and clinicians', 'Supports role-separated patient and provider views'],
      technologies: ['React Native', 'Swift', 'Kotlin', 'Node.js', 'MongoDB', 'WebRTC'],
      highlights: ['End-to-end encrypted transport', 'Biometric authentication flow', 'Offline-ready appointment view'],
      relatedServiceSlug: 'mobile-app-development',
      duration: 'Reference Architecture',
      featured: true,
      isCaseStudy: true,
    },
    {
      title: 'NovaCloud Multi-Region Infrastructure Blueprint',
      slug: 'novacloud-infrastructure-migration',
      category: 'Cloud Computing',
      client: 'Illustrative Demonstration',
      industry: 'Logistics & Supply Chain',
      status: 'Illustrative Demo',
      isIllustrative: true,
      published: true,
      summary: 'Reference cloud modernization blueprint for containerizing monolithic dispatch services onto Kubernetes with Infrastructure-as-Code and automated CI/CD.',
      challenge: 'Legacy single-server dispatch applications struggle to handle seasonal traffic spikes and rely on slow, error-prone manual deployment procedures.',
      solution: 'Demonstrates modular Terraform Infrastructure-as-Code templates, containerized workloads on Kubernetes, and automated blue-green CI/CD pipelines with observability dashboards.',
      architecture: 'Terraform IaC + Dockerized microservices + Kubernetes horizontal pod autoscaling + GitHub Actions CI/CD + Prometheus/Grafana.',
      deliverables: ['Terraform IaC Modules', 'Containerized Kubernetes Manifests', 'Automated CI/CD Deployment Pipeline', 'Observability & Alerting Stack'],
      outcomes: ['Standardizes repeatable infrastructure provisioning', 'Automates testing and rollout pipelines', 'Enables horizontal scaling under variable load'],
      technologies: ['AWS EKS', 'Terraform', 'Docker', 'Kubernetes', 'GitHub Actions', 'Prometheus'],
      highlights: ['Horizontal autoscaling blueprint', 'Automated rollback strategy', 'Infrastructure cost tagging'],
      relatedServiceSlug: 'cloud-computing',
      duration: 'Reference Architecture',
      featured: true,
      isCaseStudy: true,
    },
    {
      title: 'OmniCart Headless B2B & D2C Commerce Engine',
      slug: 'omnicart-headless-ecommerce',
      category: 'E-commerce Development',
      client: 'Illustrative Demonstration',
      industry: 'Retail & E-commerce',
      status: 'Illustrative Demo',
      isIllustrative: true,
      published: true,
      summary: 'Illustrative headless commerce platform featuring fast catalog search, tiered B2B pricing, multi-gateway checkout integration, and inventory sync.',
      challenge: 'Disconnected storefront and warehouse inventory systems frequently lead to slow mobile browsing, cart friction, and inaccurate stock availability during promotions.',
      solution: 'Demonstrates a React headless storefront paired with a Node.js order/inventory API, payment gateway webhooks, and a merchant merchandising dashboard.',
      architecture: 'React SPA Storefront + Express REST API + MongoDB catalog/orders + Webhook inventory sync + Payment gateway SDK.',
      deliverables: ['Responsive React Storefront', 'Inventory & Order Management API', 'Multi-Gateway Checkout Flow', 'Merchant Catalog Dashboard'],
      outcomes: ['Unifies D2C and B2B catalog management', 'Keeps storefront stock aligned via event webhooks', 'Provides modular checkout extensibility'],
      technologies: ['React.js', 'Node.js', 'MongoDB', 'Stripe', 'REST APIs', 'CDN Caching'],
      highlights: ['Faceted catalog filtering', 'B2B quote cart workflow', 'Role-based merchant controls'],
      relatedServiceSlug: 'ecommerce-development',
      duration: 'Reference Architecture',
      featured: true,
      isCaseStudy: true,
    },
    {
      title: 'AetherAI Predictive Maintenance & Support Copilot',
      slug: 'aetherai-predictive-maintenance-copilot',
      category: 'AI & Machine Learning',
      client: 'Illustrative Demonstration',
      industry: 'Manufacturing',
      status: 'Illustrative Demo',
      isIllustrative: true,
      published: true,
      summary: 'Demonstration architecture combining sensor anomaly scoring with a retrieval-augmented (RAG) technical documentation assistant for field engineers.',
      challenge: 'Industrial maintenance teams often face delayed fault detection and time-consuming manual searches across thousands of pages of technical service manuals.',
      solution: 'Illustrates a Python telemetry anomaly-scoring pipeline paired with a vector-indexed RAG assistant that cites specific manual sections for technicians.',
      architecture: 'Python FastAPI inference service + Vector search index + React operator dashboard + scheduled model evaluation pipeline.',
      deliverables: ['Telemetry Anomaly Scoring Pipeline', 'RAG Technical Documentation Assistant', 'Maintenance Alert Dashboard', 'Evaluation & Feedback Loop'],
      outcomes: ['Surfaces sensor anomalies before routine inspection cycles', 'Provides grounded citations to technical manuals', 'Captures technician feedback for ongoing tuning'],
      technologies: ['Python', 'PyTorch', 'FastAPI', 'LangChain', 'MongoDB Atlas Vector Search', 'React.js'],
      highlights: ['Real-time sensor scoring', 'Cited manual answers', 'Human-in-the-loop feedback'],
      relatedServiceSlug: 'ai-ml',
      duration: 'Reference Architecture',
      featured: true,
      isCaseStudy: true,
    },
    {
      title: 'CoreFlow Custom Enterprise CRM & ERP Suite',
      slug: 'coreflow-enterprise-crm-erp',
      category: 'CRM & ERP',
      client: 'Illustrative Demonstration',
      industry: 'Wholesale & Distribution',
      status: 'Illustrative Demo',
      isIllustrative: true,
      published: true,
      summary: 'Reference MERN-stack CRM, multi-warehouse inventory, procurement, and invoicing suite designed to consolidate fragmented internal tools.',
      challenge: 'Growing distribution teams frequently struggle with disconnected sales, warehouse, and billing spreadsheets that require duplicate manual data entry.',
      solution: 'Demonstrates a modular MERN CRM/ERP platform with role-based permissions, stock ledger tracking, and structured invoice generation.',
      architecture: 'React role-based portal + Express RBAC API + MongoDB transactional collections + CSV/PDF export utilities.',
      deliverables: ['Lead & Opportunity CRM Module', 'Multi-Warehouse Inventory Control', 'Automated Invoicing Workflow', 'Executive Operations Dashboard'],
      outcomes: ['Centralizes sales, stock, and billing in one system', 'Enforces granular role-based approval workflows', 'Eliminates duplicate manual spreadsheet entry'],
      technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'PostgreSQL', 'Docker'],
      highlights: ['Custom approval matrix', 'Automated PO generation', 'Role-based audit trails'],
      relatedServiceSlug: 'crm-erp-development',
      duration: 'Reference Architecture',
      featured: true,
      isCaseStudy: true,
    },
    {
      title: 'Lumina Accessible Design System & Onboarding UX',
      slug: 'lumina-design-system-ux',
      category: 'UI/UX Design',
      client: 'Illustrative Demonstration',
      industry: 'FinTech & Banking',
      status: 'Illustrative Demo',
      isIllustrative: true,
      published: true,
      summary: 'Demonstration tokenized Figma and React component library designed around WCAG 2.1 AA contrast, keyboard accessibility, and streamlined onboarding flows.',
      challenge: 'Multi-step digital onboarding flows often suffer from inconsistent UI patterns, poor keyboard navigation, and visual drift between design and code.',
      solution: 'Illustrates a tokenized design system with reusable React primitives, light/dark theme variables, and simplified multi-step form validation.',
      architecture: 'CSS custom property tokens + React accessible component primitives + Storybook documentation.',
      deliverables: ['User Journey Wireframes', 'Interactive Figma Prototypes', 'Tokenized React Component Library', 'Accessibility Checklist & Contrast Tokens'],
      outcomes: ['Establishes consistent UI patterns across screens', 'Reduces front-end styling duplication', 'Supports keyboard navigation and reduced-motion preferences'],
      technologies: ['Figma', 'Storybook', 'React.js', 'CSS Tokens', 'ARIA'],
      highlights: ['Reusable UI primitives', 'Dark & light theme tokens', 'Keyboard-accessible controls'],
      relatedServiceSlug: 'ui-ux-design',
      duration: 'Reference Architecture',
      featured: false,
      isCaseStudy: false,
    },
    {
      title: 'RoutePulse Android Fleet Driver Companion',
      slug: 'routepulse-android-fleet-app',
      category: 'Mobile App Development',
      client: 'Illustrative Demonstration',
      industry: 'Logistics & Supply Chain',
      status: 'Illustrative Demo',
      isIllustrative: true,
      published: true,
      summary: 'Reference offline-first native Kotlin Android application architecture for delivery drivers with barcode scanning and queued proof-of-delivery sync.',
      challenge: 'Field delivery teams operating in low-connectivity regions risk losing delivery confirmations when mobile apps depend on constant network availability.',
      solution: 'Demonstrates an offline-first Android app using Kotlin, Jetpack Compose, Room local persistence, and background WorkManager synchronization.',
      architecture: 'Kotlin + Jetpack Compose + Room local DB + WorkManager sync queue + Node.js/MongoDB dispatch API.',
      deliverables: ['Native Kotlin Android Blueprint', 'Offline Room Sync Engine', 'Barcode & Signature Capture Flow', 'Dispatch Tracking REST API'],
      outcomes: ['Queues delivery updates reliably during offline periods', 'Synchronizes automatically once connectivity returns', 'Provides structured barcode and signature capture'],
      technologies: ['Kotlin', 'Jetpack Compose', 'Room DB', 'WorkManager', 'Node.js', 'MongoDB'],
      highlights: ['Offline-first architecture', 'Battery-conscious location updates', 'Barcode scan workflow'],
      relatedServiceSlug: 'android-app-development',
      duration: 'Reference Architecture',
      featured: false,
      isCaseStudy: false,
    },
  ],

  blogs: [
    {
      title: 'Architecting Scalable MERN Applications for Production Workloads',
      slug: 'architecting-scalable-mern-applications',
      summary: 'A practical blueprint for structuring MongoDB schemas, Express middleware, JWT security, and React state management for production growth.',
      content: `Building a prototype with MongoDB, Express.js, React.js, and Node.js is fast, but scaling a MERN application for production traffic requires deliberate architectural discipline from day one.\n\n### 1. Schema Design & Indexing Strategy\nIn MongoDB, model data around your dominant read patterns. Embed tightly coupled subdocuments (such as job applications or line items) when bounded, and reference collections when entities grow independently. Always define compound indexes aligned with your API query filters and sort order.\n\n### 2. Layered Express Architecture\nKeep route handlers thin by separating validation middleware, authentication guards, business logic, and centralized error handling. Consistent HTTP status codes (400 for validation, 401 for missing/expired JWTs, 403 for insufficient role permissions, 409 for duplicates) make frontend integration predictable and debuggable.\n\n### 3. Security Foundations\nNever store plain-text credentials—use bcrypt with a work factor of 12+, apply Helmet HTTP security headers, strictly scope CORS origins, and validate every client input on the server regardless of frontend checks.\n\n### 4. Performant React Frontends\nOrganize React applications around reusable layout primitives, clean route boundaries, and centralized API clients that automatically attach tokens and handle 401 expiry gracefully. Combined with automated CI/CD and observability, this architecture powers resilient digital products that teams can maintain for years.`,
      category: 'Web Engineering',
      tags: ['MERN', 'Architecture', 'Node.js', 'MongoDB', 'React'],
      author: 'SERNITE Engineering Team',
      authorRole: 'Full-Stack Practice',
      readTime: '6 min read',
      published: true,
      publishedAt: new Date('2026-11-18'),
    },
    {
      title: 'Zero-Downtime Cloud Migration: A 5-Phase Playbook for Growing Businesses',
      slug: 'zero-downtime-cloud-migration-playbook',
      summary: 'How to move mission-critical applications and databases to AWS or Azure without disrupting active customers or blowing your cloud budget.',
      content: `Migrating legacy on-premise or single-server workloads to the cloud is one of the highest-leverage modernization steps a business can take—yet poorly planned cutovers cause costly downtime and runaway bills.\n\n### Phase 1: Discovery & Dependency Mapping\nInventory every application service, cron job, third-party webhook, and database read/write path. Establish baseline latency, throughput, and peak traffic profiles.\n\n### Phase 2: Infrastructure as Code (IaC)\nDefine VPC networks, security groups, container clusters, and managed databases using Terraform so staging and production environments remain identical and auditable.\n\n### Phase 3: Dual-Write & Continuous Replication\nUse change-data-capture (CDC) replication to keep your cloud database synchronized with the legacy system prior to cutover.\n\n### Phase 4: Blue-Green Traffic Shifting\nRoute a small canary percentage of live traffic to the cloud stack while monitoring error budgets, p95 latency, and memory pressure before completing DNS cutover.\n\n### Phase 5: FinOps & Continuous Optimization\nRight-size compute instances, enable horizontal autoscaling, and configure budget anomaly alerts so your cloud bill scales strictly with business growth.`,
      category: 'Cloud & DevOps',
      tags: ['Cloud Migration', 'AWS', 'Kubernetes', 'Terraform', 'DevOps'],
      author: 'SERNITE Cloud Practice',
      authorRole: 'Cloud & DevOps Engineering',
      readTime: '5 min read',
      published: true,
      publishedAt: new Date('2026-11-28'),
    },
    {
      title: 'Practical Enterprise AI: Moving Beyond Chatbots to Measurable Value',
      slug: 'practical-enterprise-ai-measurable-roi',
      summary: 'Where engineering teams see practical operational gains from machine learning, retrieval-augmented generation (RAG), and workflow automation.',
      content: `Many organizations launch generic AI demos that never reach production because they lack clean domain data, clear evaluation metrics, or workflow integration.\n\n### Focus on High-Friction Bottlenecks\nEffective AI deployments target repetitive, knowledge-heavy workflows: triaging inbound support tickets, extracting structured fields from invoices and contracts, forecasting inventory demand, and assisting technicians with grounded RAG documentation search.\n\n### Grounding & Evaluation First\nBefore choosing a model, build an evaluation dataset of real business queries and expected outputs. Retrieval-augmented architectures with citation links dramatically reduce hallucinations and build user trust.\n\n### Governance, Privacy & Latency\nProduction AI must respect role-based access control so employees only retrieve documents they are authorized to view. Pairing lightweight specialized models with human-in-the-loop review delivers reliable automation without compromising security.`,
      category: 'AI & Machine Learning',
      tags: ['AI', 'Machine Learning', 'RAG', 'Automation'],
      author: 'SERNITE AI/ML Practice',
      authorRole: 'AI & Data Engineering',
      readTime: '5 min read',
      published: true,
      publishedAt: new Date('2026-12-05'),
    },
    {
      title: 'Native vs. Cross-Platform Mobile Development in 2026: Choosing the Right Stack',
      slug: 'native-vs-cross-platform-mobile-development',
      summary: 'A candid engineering comparison of Swift, Kotlin, React Native, and Flutter across performance, budget, team velocity, and long-term maintenance.',
      content: `Choosing between native iOS/Android development and a cross-platform framework is one of the first architectural decisions in any mobile product roadmap.\n\n### When Native (Swift & Kotlin) Wins\nChoose native development when your app relies heavily on low-latency hardware integrations (Bluetooth peripherals, ARKit/ARCore, complex background location tracking), ultra-fluid custom animations, or immediate day-one adoption of OS platform features.\n\n### When Cross-Platform (React Native / Flutter) Wins\nCross-platform shines for customer portals, e-commerce apps, booking platforms, and B2B SaaS companions where sharing 80–90% of business logic and UI cuts time-to-market and ongoing maintenance costs substantially.\n\n### The Hybrid Pragmatic Approach\nModern cross-platform apps easily bridge into native Swift and Kotlin modules for performance-critical screens, giving growing teams the best of both worlds without maintaining two completely separate codebases.`,
      category: 'Mobile Development',
      tags: ['Mobile', 'iOS', 'Android', 'React Native', 'Swift', 'Kotlin'],
      author: 'SERNITE Mobile Practice',
      authorRole: 'Mobile Engineering',
      readTime: '4 min read',
      published: true,
      publishedAt: new Date('2026-12-12'),
    },
    {
      title: 'Why Accessibility-First UI/UX Design Improves Usability and Retention',
      slug: 'accessibility-first-ui-ux-design-conversion',
      summary: 'How clear visual hierarchy, WCAG contrast compliance, keyboard navigation, and frictionless forms make digital products easier for everyone.',
      content: `Accessibility is often treated as a late-stage compliance checkbox, yet the principles of inclusive design—clear typography, predictable navigation, high contrast, and forgiving form validation—make digital products measurably better for every user.\n\n### Clear Form UX Reduces Abandonment\nDescriptive labels, inline validation feedback, visible focus rings, and explicit loading and success states eliminate hesitation on high-intent pages like checkout, quote requests, and registration.\n\n### Tokenized Design Systems Enforce Consistency\nBy codifying spacing scales, color contrast ratios (≥ 4.5:1 for body text), and responsive breakpoints in both Figma and CSS variables, engineering teams ship cohesive interfaces faster while avoiding visual regressions across devices.`,
      category: 'UI/UX Design',
      tags: ['UI/UX', 'Accessibility', 'Design Systems', 'Conversion'],
      author: 'SERNITE Design Practice',
      authorRole: 'Product Design',
      readTime: '4 min read',
      published: true,
      publishedAt: new Date('2026-12-19'),
    },
    {
      title: 'When to Build a Custom CRM or ERP Instead of Buying Off-the-Shelf SaaS',
      slug: 'when-to-build-custom-crm-erp',
      summary: 'Evaluating total cost of ownership, operational fit, and integration flexibility before committing to rigid software licenses.',
      content: `Off-the-shelf CRM and ERP platforms work well when your workflows match standard templates. However, once growing companies bolt on dozens of paid plugins, per-seat fees, and manual spreadsheet workarounds, custom software often delivers a better long-term fit.\n\n### Signs You Have Outgrown Off-the-Shelf Tools\n1. Teams maintain shadow spreadsheets to bridge gaps between sales, inventory, and billing.\n2. Per-user licensing costs escalate sharply every time you onboard regional staff or partners.\n3. Proprietary pricing rules, approval chains, or reporting workflows require brittle third-party workarounds.\n\n### Modular Rollout Reduces Risk\nRather than replacing everything overnight, custom CRM/ERP modules can be rolled out incrementally—starting with the highest-pain workflow and integrating cleanly with existing accounting or payment systems via REST APIs.`,
      category: 'Enterprise Software',
      tags: ['CRM', 'ERP', 'Custom Software', 'Digital Transformation'],
      author: 'SERNITE Enterprise Practice',
      authorRole: 'Enterprise Systems',
      readTime: '5 min read',
      published: true,
      publishedAt: new Date('2026-12-23'),
    },
  ],

  // Do not seed synthetic testimonials as public customer feedback.
  // Authentic client testimonials should be added and approved through the Admin Dashboard.
  testimonials: [],

  careers: [
    {
      title: 'Full-Stack MERN Engineer',
      department: 'Engineering',
      location: 'Remote / Hybrid (India)',
      employmentType: 'Full-Time',
      experienceLevel: '2-5 Years',
      summary: 'Architect and deliver high-performance React.js, Node.js, Express, and MongoDB applications.',
      responsibilities: [
        'Design scalable REST APIs, MongoDB data models, and modular React frontends.',
        'Lead code reviews, automated testing practices, and performance optimization.',
        'Collaborate directly with product designers and engineering stakeholders.',
      ],
      requirements: [
        'Production experience with React.js, Node.js, Express.js, and MongoDB.',
        'Strong grasp of JWT authentication, RBAC, REST design, and database indexing.',
        'Experience with Docker, CI/CD pipelines, and cloud deployment.',
      ],
      isOpen: true,
      applications: [],
    },
    {
      title: 'Mobile Application Developer (React Native / Kotlin / Swift)',
      department: 'Mobile Engineering',
      location: 'Remote / Hybrid (India)',
      employmentType: 'Full-Time',
      experienceLevel: '2-5 Years',
      summary: 'Build responsive, offline-capable iOS and Android applications across web and mobile ecosystems.',
      responsibilities: [
        'Develop clean, maintainable mobile interfaces and native device integrations.',
        'Optimize app launch times, animations, and offline data synchronization.',
        'Manage App Store and Google Play Store release pipelines.',
      ],
      requirements: [
        '2+ years shipping production Android or iOS apps (React Native, Kotlin, or Swift).',
        'Experience integrating REST/GraphQL APIs and push notifications.',
        'Strong attention to mobile UX guidelines and automated UI testing.',
      ],
      isOpen: true,
      applications: [],
    },
    {
      title: 'Cloud & DevOps Engineer (AWS / Kubernetes)',
      department: 'Cloud Infrastructure',
      location: 'Remote (India)',
      employmentType: 'Full-Time',
      experienceLevel: '3-6 Years',
      summary: 'Own cloud architecture, Infrastructure-as-Code, container orchestration, and observability.',
      responsibilities: [
        'Author reusable Terraform modules and Kubernetes configurations.',
        'Implement automated CI/CD pipelines with security scanning and zero-downtime rollouts.',
        'Monitor availability, cost optimization, and incident response readiness.',
      ],
      requirements: [
        'Hands-on expertise with AWS or Azure, Docker, Kubernetes, and Terraform.',
        'Proficiency with Prometheus, Grafana, and centralized log aggregation.',
        'Strong Linux administration and cloud security best practices.',
      ],
      isOpen: true,
      applications: [],
    },
    {
      title: 'AI / Machine Learning Engineer',
      department: 'AI & Data Science',
      location: 'Remote (India)',
      employmentType: 'Full-Time',
      experienceLevel: '2-5 Years',
      summary: 'Design and productionize machine-learning models, NLP/LLM retrieval pipelines, and workflow automation services.',
      responsibilities: [
        'Build and evaluate predictive ML models and RAG-based assistants.',
        'Expose scalable inference APIs using Python (FastAPI) and containerized runtimes.',
        'Partner with data engineers on feature pipelines and model monitoring.',
      ],
      requirements: [
        'Strong Python proficiency with PyTorch, scikit-learn, and modern LLM tooling.',
        'Experience with vector databases, evaluation datasets, and MLOps.',
        'Ability to translate business problems into measurable ML metrics.',
      ],
      isOpen: true,
      applications: [],
    },
    {
      title: 'Product Designer (UI/UX)',
      department: 'Design',
      location: 'Remote / Hybrid (India)',
      employmentType: 'Full-Time',
      experienceLevel: '2-4 Years',
      summary: 'Craft intuitive user flows, wireframes, interactive prototypes, and accessible design systems.',
      responsibilities: [
        'Lead user discovery workshops, journey mapping, and usability testing.',
        'Maintain tokenized Figma component libraries aligned with engineering.',
        'Ensure WCAG 2.1 AA accessibility across all interfaces.',
      ],
      requirements: [
        'Portfolio demonstrating end-to-end web and mobile product design.',
        'Expert proficiency in Figma, prototyping, and responsive design systems.',
        'Clear communication and close collaboration with frontend developers.',
      ],
      isOpen: true,
      applications: [],
    },
  ],
};

async function seed({ closeConnection = true } = {}) {
  try {
    await connectDB();

    const adminPassword = process.env.SEED_ADMIN_PASSWORD;
    const userPassword = process.env.SEED_USER_PASSWORD;
    if (!adminPassword || adminPassword.length < 10 || !userPassword || userPassword.length < 10) {
      throw new Error(
        'SEED_ADMIN_PASSWORD and SEED_USER_PASSWORD environment variables must be set (min 10 characters) before running seed.'
      );
    }

    // 1. Seed Admin Account (idempotent)
    const adminEmail = 'admin@sernite.com';
    let admin = await Admin.findOne({ email: adminEmail });
    if (!admin) {
      admin = await Admin.create({
        name: 'Sernite Administrator',
        email: adminEmail,
        password: adminPassword,
        role: 'superadmin',
        permissions: ['inquiries', 'blogs', 'projects', 'testimonials', 'careers', 'users'],
      });
      console.log('Seeded Admin:', adminEmail);
    }

    // 2. Seed Demo User Account (idempotent)
    const userEmail = 'client@sernite.com';
    let demoUser = await User.findOne({ email: userEmail });
    if (!demoUser) {
      demoUser = await User.create({
        name: 'Demo Client Account',
        email: userEmail,
        password: userPassword,
        company: 'Demo Workspace',
      });
      console.log('Seeded Demo User:', userEmail);
    }

    // 3. Seed Illustrative Demonstration Projects
    if ((await Project.countDocuments()) === 0) {
      await Project.insertMany(seedData.projects);
      console.log(`Seeded ${seedData.projects.length} illustrative demonstration projects`);
    }

    // 4. Seed Blogs
    if ((await Blog.countDocuments()) === 0) {
      await Blog.insertMany(seedData.blogs);
      console.log(`Seeded ${seedData.blogs.length} blog articles`);
    }

    // 5. Testimonials intentionally not seeded with synthetic reviews
    if (seedData.testimonials.length > 0 && (await Testimonial.countDocuments()) === 0) {
      await Testimonial.insertMany(seedData.testimonials);
    }

    // 6. Seed Careers
    if ((await Career.countDocuments()) === 0) {
      await Career.insertMany(seedData.careers);
      console.log(`Seeded ${seedData.careers.length} career openings`);
    }

    console.log('Database seeding completed successfully.');
  } catch (err) {
    console.error('Seeding error:', err);
    process.exitCode = 1;
  } finally {
    if (closeConnection) await mongoose.connection.close();
  }
}

if (require.main === module) {
  seed();
}

module.exports = { seed, seedData };
