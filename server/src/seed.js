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
      client: 'Meridian Capital Group',
      industry: 'FinTech & Banking',
      summary: 'A high-throughput multi-currency treasury dashboard and liquidity forecasting web application built for mid-market financial teams.',
      challenge: 'Meridian Capital relied on fragmented spreadsheets and overnight batch exports across 14 regional bank accounts, causing delayed cash-position visibility and manual reconciliation errors.',
      solution: 'Sernite architected a React.js single-page application backed by Node.js microservices, MongoDB time-series collections, and encrypted Open Banking webhooks with role-based approvals.',
      deliverables: ['Responsive React Analytics Portal', 'Automated Bank Feed Ingestion Engine', 'Role-Based Approval Workflows', 'SOC-2 Ready Audit Logging'],
      outcomes: ['Reduced monthly reconciliation time by 68%', 'Sub-second cash position visibility across 14 banks', '99.98% production uptime since launch'],
      technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Redis', 'AWS ECS'],
      highlights: ['Real-time multi-currency ledger', 'Automated anomaly alerts', 'Exportable board reports'],
      relatedServiceSlug: 'web-development',
      duration: '14 Weeks',
      featured: true,
      isCaseStudy: true,
    },
    {
      title: 'MedSync Telehealth & Patient Care Mobile Suite',
      slug: 'medsync-telehealth-mobile-suite',
      category: 'Mobile App Development',
      client: 'CareBridge Clinics Network',
      industry: 'Healthcare',
      summary: 'Cross-platform iOS and Android patient companion app with HD video consultations, digital prescriptions, and automated appointment reminders.',
      challenge: 'CareBridge experienced a 27% appointment no-show rate and struggled to offer seamless remote follow-ups across 22 outpatient clinics.',
      solution: 'Our mobile engineering team built native-feeling iOS and Android applications integrated with HL7/FHIR EHR APIs, WebRTC video rooms, and push notification scheduling.',
      deliverables: ['iOS & Android Patient Applications', 'Clinician Scheduling Portal', 'Encrypted Video Consultation Module', 'Automated SMS & Push Reminders'],
      outcomes: ['Cut appointment no-shows by 41%', '4.8-star average rating across App Store & Play Store', 'Over 85,000 remote consultations completed'],
      technologies: ['React Native', 'Swift', 'Kotlin', 'Node.js', 'MongoDB', 'WebRTC'],
      highlights: ['HIPAA-aligned encryption', 'Biometric login', 'Offline prescription history'],
      relatedServiceSlug: 'mobile-app-development',
      duration: '16 Weeks',
      featured: true,
      isCaseStudy: true,
    },
    {
      title: 'NovaCloud Multi-Region Infrastructure Migration',
      slug: 'novacloud-infrastructure-migration',
      category: 'Cloud Computing',
      client: 'Stratos Logistics Ltd.',
      industry: 'Logistics & Supply Chain',
      summary: 'Zero-downtime migration of legacy monolithic dispatch systems to containerized AWS Kubernetes clusters with automated CI/CD.',
      challenge: 'Frequent peak-season outages and 4-hour manual deployment windows prevented Stratos from scaling shipment tracking during holiday surges.',
      solution: 'Sernite designed Terraform Infrastructure-as-Code templates, containerized core services on Amazon EKS, and implemented GitHub Actions blue-green deployment pipelines.',
      deliverables: ['Terraform IaC Blueprints', 'Multi-AZ Kubernetes Cluster', 'Zero-Downtime CI/CD Pipeline', '24/7 Prometheus & Grafana Observability'],
      outcomes: ['Zero unplanned downtime during peak season', 'Deployment time dropped from 4 hours to 9 minutes', '34% reduction in annual cloud infrastructure spend'],
      technologies: ['AWS EKS', 'Terraform', 'Docker', 'Kubernetes', 'GitHub Actions', 'Prometheus'],
      highlights: ['Auto-scaling under 10x load', 'Automated disaster recovery', 'FinOps cost governance'],
      relatedServiceSlug: 'cloud-computing',
      duration: '10 Weeks',
      featured: true,
      isCaseStudy: true,
    },
    {
      title: 'OmniCart Headless B2B & D2C Commerce Engine',
      slug: 'omnicart-headless-ecommerce',
      category: 'E-commerce Development',
      client: 'Verve Home & Living',
      industry: 'Retail & E-commerce',
      summary: 'High-conversion headless storefront with real-time ERP inventory sync, tiered B2B pricing, and one-page checkout.',
      challenge: 'Slow page loads (5.4s mobile LCP) and disconnected warehouse inventory led to high cart abandonment and overselling during flash sales.',
      solution: 'We engineered a React headless storefront with edge caching, Stripe & Razorpay multi-currency checkout, and real-time webhook inventory synchronization.',
      deliverables: ['Custom React Storefront', 'Real-Time Inventory & Order Engine', 'Multi-Gateway Checkout', 'Merchant Merchandising Dashboard'],
      outcomes: ['Mobile checkout conversion increased by 31%', 'Page load times improved to 1.2s LCP', 'Zero oversell incidents across 120,000+ orders'],
      technologies: ['React.js', 'Node.js', 'MongoDB', 'Stripe', 'Elasticsearch', 'CloudFront'],
      highlights: ['Sub-second faceted search', 'Custom B2B quote cart', 'Automated tax & shipping'],
      relatedServiceSlug: 'ecommerce-development',
      duration: '12 Weeks',
      featured: true,
      isCaseStudy: true,
    },
    {
      title: 'AetherAI Predictive Maintenance & Support Copilot',
      slug: 'aetherai-predictive-maintenance-copilot',
      category: 'AI & Machine Learning',
      client: 'Apex Industrial Systems',
      industry: 'Manufacturing',
      summary: 'Machine-learning anomaly detection pipeline and RAG-powered technical support assistant for field service engineers.',
      challenge: 'Unscheduled equipment failures cost Apex over $400K quarterly, while field technicians spent hours searching 10,000+ pages of PDF service manuals.',
      solution: 'Sernite trained gradient-boosted telemetry models for early bearing-fault prediction and deployed an internal retrieval-augmented AI copilot indexed over technical manuals.',
      deliverables: ['IoT Telemetry Anomaly Detection Model', 'RAG Technical Documentation Assistant', 'Maintenance Alert Dashboard', 'MLOps Retraining Pipeline'],
      outcomes: ['Predicted 89% of critical faults 48+ hours in advance', 'Cut technician diagnostic lookup time by 62%', 'Saved $1.1M in annual unplanned downtime'],
      technologies: ['Python', 'PyTorch', 'FastAPI', 'LangChain', 'MongoDB Atlas Vector Search', 'React.js'],
      highlights: ['Real-time sensor scoring', 'Cited manual answers', 'Human-in-the-loop feedback'],
      relatedServiceSlug: 'ai-ml',
      duration: '14 Weeks',
      featured: true,
      isCaseStudy: true,
    },
    {
      title: 'CoreFlow Custom Enterprise CRM & ERP Suite',
      slug: 'coreflow-enterprise-crm-erp',
      category: 'CRM & ERP',
      client: 'NorthStar Distribution Co.',
      industry: 'Wholesale & Distribution',
      summary: 'Unified CRM, warehouse inventory, procurement, and automated invoicing platform replacing five disconnected SaaS tools.',
      challenge: 'Sales reps lacked real-time stock visibility and finance teams manually re-keyed purchase orders between legacy accounting and warehouse tools.',
      solution: 'Sernite delivered a modular MERN-stack ERP/CRM platform with granular role permissions, barcode-ready warehouse intake, and automated GST/VAT invoice generation.',
      deliverables: ['Lead & Opportunity CRM Module', 'Multi-Warehouse Inventory Control', 'Automated Invoicing & Ledger Sync', 'Executive KPI Reporting Suite'],
      outcomes: ['Eliminated $96K/year in overlapping SaaS licenses', 'Order-to-invoice cycle reduced from 3 days to 2 hours', '100% real-time stock accuracy across 6 depots'],
      technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'PostgreSQL', 'Docker'],
      highlights: ['Custom approval matrix', 'Automated PO generation', 'Role-based audit trails'],
      relatedServiceSlug: 'crm-erp-development',
      duration: '18 Weeks',
      featured: true,
      isCaseStudy: true,
    },
    {
      title: 'Lumina Design System & Banking UX Overhaul',
      slug: 'lumina-design-system-ux',
      category: 'UI/UX Design',
      client: 'ClearPath Digital Bank',
      industry: 'FinTech & Banking',
      summary: 'WCAG 2.1 AA compliant multi-brand design system, interactive Figma component library, and customer onboarding redesign.',
      challenge: 'High drop-off during account verification and inconsistent visual patterns across web and mobile banking portals.',
      solution: 'Conducted moderated usability sessions with 36 customers, streamlined KYC onboarding from 9 steps to 4, and built a tokenized Figma + Storybook component library.',
      deliverables: ['User Research & Journey Maps', 'Interactive Figma Prototypes', 'Tokenized Design System (80+ Components)', 'Accessibility Audit & Compliance Report'],
      outcomes: ['Onboarding completion jumped from 54% to 81%', '45% faster front-end feature delivery', 'Full WCAG 2.1 AA compliance verified'],
      technologies: ['Figma', 'Storybook', 'React.js', 'CSS Tokens', 'Maze Usability Testing'],
      highlights: ['80+ reusable UI primitives', 'Dark & light theme tokens', 'Verified accessibility'],
      relatedServiceSlug: 'ui-ux-design',
      duration: '8 Weeks',
      featured: false,
      isCaseStudy: false,
    },
    {
      title: 'RoutePulse Android Fleet Driver Companion',
      slug: 'routepulse-android-fleet-app',
      category: 'Mobile App Development',
      client: 'SwiftHaul Express',
      industry: 'Logistics & Supply Chain',
      summary: 'Offline-first native Kotlin Android application for 1,200+ delivery drivers with barcode scanning and proof-of-delivery capture.',
      challenge: 'Drivers frequently lost cellular coverage in rural zones, causing failed delivery confirmations and missing dispatch timestamps.',
      solution: 'Built an offline-first Android app using Kotlin, Jetpack Compose, and Room local persistence with automatic background WorkManager sync.',
      deliverables: ['Native Kotlin Android App', 'Offline Room Sync Engine', 'CameraX Barcode & Signature Capture', 'Live Dispatch Tracking API'],
      outcomes: ['99.4% first-attempt proof-of-delivery capture', 'Zero lost delivery records in low-connectivity zones', '22% faster route completion per shift'],
      technologies: ['Kotlin', 'Jetpack Compose', 'Room DB', 'WorkManager', 'Node.js', 'MongoDB'],
      highlights: ['Offline-first architecture', 'Battery-optimized GPS', 'Instant barcode scan'],
      relatedServiceSlug: 'android-app-development',
      duration: '11 Weeks',
      featured: false,
      isCaseStudy: false,
    },
  ],

  blogs: [
    {
      title: 'Architecting Scalable MERN Applications for Enterprise Workloads',
      slug: 'architecting-scalable-mern-applications',
      summary: 'A practical blueprint for structuring MongoDB schemas, Express middleware, JWT security, and React state management for production growth.',
      content: `Building a prototype with MongoDB, Express.js, React.js, and Node.js is fast, but scaling a MERN application for enterprise traffic requires deliberate architectural discipline from day one.\n\n### 1. Schema Design & Indexing Strategy\nIn MongoDB, model data around your dominant read patterns. Embed tightly coupled subdocuments (such as job applications or line items) when bounded, and reference collections when entities grow independently. Always define compound indexes aligned with your API query filters and sort order.\n\n### 2. Layered Express Architecture\nKeep route handlers thin by separating validation middleware, authentication guards, business logic, and centralized error handling. Consistent HTTP status codes (400 for validation, 401 for missing/expired JWTs, 403 for insufficient role permissions, 409 for duplicates) make frontend integration predictable and debuggable.\n\n### 3. Security Foundations\nNever store plain-text credentials—use bcrypt with a work factor of 12+, apply Helmet HTTP security headers, strictly scope CORS origins, and validate every client input on the server regardless of frontend checks.\n\n### 4. Performant React Frontends\nOrganize React applications around reusable layout primitives, clean route boundaries, and centralized API clients that automatically attach tokens and handle 401 expiry gracefully. Combined with automated CI/CD and observability, this architecture powers resilient digital products that teams can maintain for years.`,
      category: 'Web Engineering',
      tags: ['MERN', 'Architecture', 'Node.js', 'MongoDB', 'React'],
      author: 'Arjun Mehta',
      authorRole: 'Principal Solutions Architect',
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
      author: 'Priya Nair',
      authorRole: 'Head of Cloud Infrastructure',
      readTime: '5 min read',
      published: true,
      publishedAt: new Date('2026-11-28'),
    },
    {
      title: 'Practical Enterprise AI: Moving Beyond Chatbots to Measurable ROI',
      slug: 'practical-enterprise-ai-measurable-roi',
      summary: 'Where businesses are seeing real operational gains from machine learning, retrieval-augmented generation (RAG), and workflow automation.',
      content: `Many organizations launch generic AI demos that never reach production because they lack clean domain data, clear evaluation metrics, or workflow integration.\n\n### Focus on High-Friction Bottlenecks\nThe highest-ROI AI deployments target repetitive, knowledge-heavy workflows: triaging inbound support tickets, extracting structured fields from invoices and contracts, forecasting inventory demand, and assisting technicians with grounded RAG documentation search.\n\n### Grounding & Evaluation First\nBefore choosing a model, build an evaluation dataset of real business queries and expected outputs. Retrieval-augmented architectures with citation links dramatically reduce hallucinations and build user trust.\n\n### Governance, Privacy & Latency\nEnterprise AI must respect role-based access control so employees only retrieve documents they are authorized to view. Pairing lightweight specialized models with human-in-the-loop review delivers reliable automation without compromising security.`,
      category: 'AI & Machine Learning',
      tags: ['AI', 'Machine Learning', 'RAG', 'Automation'],
      author: 'Dr. Rohan Kulkarni',
      authorRole: 'Lead AI/ML Engineer',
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
      author: 'Neha Sharma',
      authorRole: 'Mobile Engineering Lead',
      readTime: '4 min read',
      published: true,
      publishedAt: new Date('2026-12-12'),
    },
    {
      title: 'Why Accessibility-First UI/UX Design Boosts Both Conversion and Retention',
      slug: 'accessibility-first-ui-ux-design-conversion',
      summary: 'How clear visual hierarchy, WCAG contrast compliance, keyboard navigation, and frictionless forms directly improve business metrics.',
      content: `Accessibility is often treated as a late-stage compliance checkbox, yet the principles of inclusive design—clear typography, predictable navigation, high contrast, and forgiving form validation—make digital products measurably better for every user.\n\n### Clear Form UX Reduces Abandonment\nDescriptive labels, inline validation feedback, visible focus rings, and explicit loading and success states eliminate hesitation on high-intent pages like checkout, quote requests, and registration.\n\n### Tokenized Design Systems Enforce Consistency\nBy codifying spacing scales, color contrast ratios (≥ 4.5:1 for body text), and responsive breakpoints in both Figma and CSS variables, engineering teams ship cohesive interfaces faster while avoiding visual regressions across devices.`,
      category: 'UI/UX Design',
      tags: ['UI/UX', 'Accessibility', 'Design Systems', 'Conversion'],
      author: 'Ananya Verma',
      authorRole: 'Principal Product Designer',
      readTime: '4 min read',
      published: true,
      publishedAt: new Date('2026-12-19'),
    },
    {
      title: 'When to Build a Custom CRM or ERP Instead of Buying Off-the-Shelf SaaS',
      slug: 'when-to-build-custom-crm-erp',
      summary: 'Evaluating total cost of ownership, operational fit, and integration flexibility before committing to rigid enterprise software licenses.',
      content: `Off-the-shelf CRM and ERP platforms work well when your workflows match standard templates. However, once growing companies bolt on dozens of paid plugins, per-seat fees, and manual spreadsheet workarounds, custom software often delivers a lower 3-year total cost of ownership.\n\n### Signs You Have Outgrown Off-the-Shelf Tools\n1. Teams maintain shadow spreadsheets to bridge gaps between sales, inventory, and billing.\n2. Per-user licensing costs escalate sharply every time you onboard regional staff or partners.\n3. Proprietary pricing rules, approval chains, or compliance reports require brittle third-party workarounds.\n\n### Modular Rollout Reduces Risk\nRather than replacing everything overnight, Sernite builds custom CRM/ERP modules incrementally—starting with the highest-pain workflow and integrating cleanly with your existing accounting or payment systems via REST APIs.`,
      category: 'Enterprise Software',
      tags: ['CRM', 'ERP', 'Custom Software', 'Digital Transformation'],
      author: 'Vikram Desai',
      authorRole: 'Director of Enterprise Delivery',
      readTime: '5 min read',
      published: true,
      publishedAt: new Date('2026-12-23'),
    },
  ],

  testimonials: [
    {
      clientName: 'Rajeshwari Menon',
      role: 'VP of Finance Operations',
      company: 'Meridian Capital Group',
      quote: 'Sernite transformed our multi-bank treasury operations. What previously took our analysts four days of manual spreadsheet reconciliation now updates live in seconds with complete audit trails.',
      rating: 5,
      serviceUsed: 'Web Development Services',
      featured: true,
      approved: true,
    },
    {
      clientName: 'Dr. David Morales',
      role: 'Chief Medical Information Officer',
      company: 'CareBridge Clinics Network',
      quote: 'Their mobile engineering team understood clinical workflows and patient privacy from day one. Our telehealth app achieved a 4.8-star rating and cut missed appointments by over 40%.',
      rating: 5,
      serviceUsed: 'Mobile App Development',
      featured: true,
      approved: true,
    },
    {
      clientName: 'Siddharth Kapoor',
      role: 'Chief Technology Officer',
      company: 'Stratos Logistics Ltd.',
      quote: 'Sernite executed our AWS Kubernetes migration with zero customer disruption and trimmed our infrastructure spend by 34%. Their DevOps discipline is genuinely enterprise-grade.',
      rating: 5,
      serviceUsed: 'Cloud Computing Services',
      featured: true,
      approved: true,
    },
    {
      clientName: 'Claire Bennett',
      role: 'Head of Digital Commerce',
      company: 'Verve Home & Living',
      quote: 'Our new headless e-commerce storefront feels instantaneous on mobile. Checkout conversions climbed 31% in the first quarter and our warehouse inventory finally stays in sync during flash sales.',
      rating: 5,
      serviceUsed: 'E-commerce Development',
      featured: true,
      approved: true,
    },
    {
      clientName: 'Marcus Lindqvist',
      role: 'Director of Operations',
      company: 'NorthStar Distribution Co.',
      quote: 'Replacing five disconnected tools with Sernite’s custom ERP and CRM saved us nearly $100K annually in licensing fees and gave every depot real-time inventory visibility.',
      rating: 5,
      serviceUsed: 'Custom CRM & ERP Development',
      featured: true,
      approved: true,
    },
    {
      clientName: 'Hannah Park',
      role: 'VP of Product',
      company: 'ClearPath Digital Bank',
      quote: 'The UX research and design system Sernite delivered lifted our customer onboarding completion from 54% to 81%. Our engineers now build new screens in half the time.',
      rating: 5,
      serviceUsed: 'UI/UX Design Services',
      featured: false,
      approved: true,
    },
  ],

  careers: [
    {
      title: 'Senior Full-Stack MERN Engineer',
      department: 'Engineering',
      location: 'Bengaluru / Hybrid (Remote Friendly)',
      employmentType: 'Full-Time',
      experienceLevel: '4-7 Years',
      summary: 'Architect and deliver high-performance React.js, Node.js, Express, and MongoDB applications for enterprise and high-growth startup clients.',
      responsibilities: [
        'Design scalable REST APIs, MongoDB data models, and modular React frontends.',
        'Lead code reviews, automated testing practices, and performance optimization.',
        'Collaborate directly with product designers and client stakeholders.',
      ],
      requirements: [
        '4+ years production experience with React.js, Node.js, Express.js, and MongoDB.',
        'Strong grasp of JWT authentication, RBAC, REST design, and database indexing.',
        'Experience with Docker, CI/CD pipelines, and cloud deployment (AWS/Azure/GCP).',
      ],
      isOpen: true,
      applications: [
        {
          applicantName: 'Karan Malhotra',
          email: 'karan.malhotra@example.com',
          phone: '+91 98112 34567',
          experienceYears: '5 years',
          portfolioUrl: 'https://github.com/karan-dev',
          resumeUrl: 'https://example.com/resumes/karan-malhotra.pdf',
          coverLetter: 'Excited to bring 5 years of MERN architecture experience to Sernite.',
          status: 'Shortlisted',
        },
      ],
    },
    {
      title: 'Mobile Application Developer (React Native / Kotlin / Swift)',
      department: 'Mobile Engineering',
      location: 'Delhi NCR / Hybrid',
      employmentType: 'Full-Time',
      experienceLevel: '2-5 Years',
      summary: 'Build responsive, offline-capable iOS and Android applications for healthcare, logistics, and fintech clients.',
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
      summary: 'Own cloud architecture, Infrastructure-as-Code, container orchestration, and observability across client production environments.',
      responsibilities: [
        'Author reusable Terraform modules and multi-region Kubernetes configurations.',
        'Implement automated CI/CD pipelines with security scanning and zero-downtime rollouts.',
        'Monitor SLAs, cost optimization, and incident response readiness.',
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
      location: 'Bengaluru / Remote',
      employmentType: 'Full-Time',
      experienceLevel: '2-5 Years',
      summary: 'Design and productionize machine-learning models, NLP/LLM retrieval pipelines, and intelligent automation services.',
      responsibilities: [
        'Build and evaluate predictive ML models and RAG-based enterprise assistants.',
        'Expose scalable inference APIs using Python (FastAPI) and containerized runtimes.',
        'Partner with data engineers on feature pipelines and model monitoring.',
      ],
      requirements: [
        'Strong Python proficiency with PyTorch, scikit-learn, and modern LLM tooling.',
        'Experience with vector databases, prompt evaluation, and MLOps.',
        'Ability to translate client business problems into measurable ML metrics.',
      ],
      isOpen: true,
      applications: [],
    },
    {
      title: 'Product Designer (UI/UX)',
      department: 'Design',
      location: 'Mumbai / Hybrid',
      employmentType: 'Full-Time',
      experienceLevel: '2-4 Years',
      summary: 'Craft intuitive user flows, wireframes, interactive prototypes, and accessible design systems for web and mobile products.',
      responsibilities: [
        'Lead user discovery workshops, journey mapping, and usability testing.',
        'Maintain tokenized Figma component libraries aligned with engineering.',
        'Ensure WCAG 2.1 AA accessibility across all client interfaces.',
      ],
      requirements: [
        'Portfolio demonstrating end-to-end B2B/B2C web and mobile product design.',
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
      throw new Error('SEED_ADMIN_PASSWORD and SEED_USER_PASSWORD environment variables must be set (min 10 characters) before running seed.');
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
        name: 'Aarav Verma',
        email: userEmail,
        password: userPassword,
        phone: '+91 98765 43210',
        company: 'Vertex Retail Technologies',
      });
      console.log('Seeded Demo User:', userEmail);
    }

    // 3. Seed Projects
    if ((await Project.countDocuments()) === 0) {
      await Project.insertMany(seedData.projects);
      console.log(`Seeded ${seedData.projects.length} projects/case studies`);
    }

    // 4. Seed Blogs
    if ((await Blog.countDocuments()) === 0) {
      await Blog.insertMany(seedData.blogs);
      console.log(`Seeded ${seedData.blogs.length} blog articles`);
    }

    // 5. Seed Testimonials
    if ((await Testimonial.countDocuments()) === 0) {
      await Testimonial.insertMany(seedData.testimonials);
      console.log(`Seeded ${seedData.testimonials.length} testimonials`);
    }

    // 6. Seed Careers
    if ((await Career.countDocuments()) === 0) {
      await Career.insertMany(seedData.careers);
      console.log(`Seeded ${seedData.careers.length} career openings`);
    }

    // 7. Seed Sample Contacts
    if ((await Contact.countDocuments()) === 0) {
      await Contact.insertMany([
        {
          name: 'Aarav Verma',
          email: userEmail,
          phone: '+91 98765 43210',
          company: 'Vertex Retail Technologies',
          subject: 'Partnership Inquiry – Headless E-commerce Modernization',
          message: 'We are looking to modernize our multi-brand storefront and integrate real-time inventory with our warehouse ERP. Could we schedule a discovery call next week?',
          status: 'In Review',
          adminNotes: 'Assigned to Solutions Architecture team for initial scoping.',
          userId: demoUser._id,
        },
        {
          name: 'Meera Krishnan',
          email: 'meera.k@medvantix.io',
          phone: '+91 99001 12233',
          company: 'MedVantix Health',
          subject: 'HIPAA-Aligned Patient Portal Consultation',
          message: 'Interested in understanding Sernite’s approach to secure healthcare web and mobile portals with EHR integrations.',
          status: 'New',
        },
      ]);
      console.log('Seeded sample contact messages');
    }

    // 8. Seed Sample Quote Inquiries
    if ((await Inquiry.countDocuments()) === 0) {
      await Inquiry.insertMany([
        {
          name: 'Aarav Verma',
          email: userEmail,
          phone: '+91 98765 43210',
          company: 'Vertex Retail Technologies',
          serviceInterest: 'E-commerce Development',
          industry: 'Retail & E-commerce',
          budgetRange: '$25,000 – $50,000',
          timeline: '3 – 6 Months',
          projectDescription: 'Full rebuild of our D2C and B2B online commerce platform with React frontend, Node.js APIs, multi-warehouse stock sync, and automated GST invoicing.',
          requirements: 'Multi-currency checkout, role-based B2B buyer portal, mobile-first performance.',
          status: 'Proposal Sent',
          adminNotes: 'Shared Phase 1 discovery estimate and architecture deck.',
          userId: demoUser._id,
        },
        {
          name: 'Daniel Brooks',
          email: 'dbrooks@halcyonlogistics.com',
          phone: '+1 (415) 555-0192',
          company: 'Halcyon Logistics',
          serviceInterest: 'Cloud Computing Services',
          industry: 'Logistics & Supply Chain',
          budgetRange: '$50,000+',
          timeline: '1 – 3 Months',
          projectDescription: 'Migrate three legacy dispatch services to AWS EKS with Terraform automation, automated failover, and 24/7 monitoring.',
          requirements: 'Zero-downtime cutover plan and SOC-2 compliance readiness.',
          status: 'New',
        },
      ]);
      console.log('Seeded sample quote inquiries');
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
