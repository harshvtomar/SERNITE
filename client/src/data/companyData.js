export const INDUSTRIES = [
  {
    id: 'fintech',
    name: 'FinTech & Banking',
    icon: 'Landmark',
    intro: 'Secure digital platforms for treasury teams, digital banks, payment processors, and financial operations.',
    challenges: 'Complex regulatory requirements, multi-currency reconciliation, legacy core-banking silos, and high security expectations.',
    solutions: 'Encrypted financial portals, real-time analytics dashboards, streamlined KYC onboarding UX, and structured activity audit logs.',
    outcomes: 'Faster reconciliation workflows, clearer digital onboarding journeys, and resilient cloud architectures.',
    relatedServices: [
      { label: 'Web Development', route: '/services/web-development' },
      { label: 'Cloud Computing', route: '/services/cloud-computing' },
      { label: 'UI/UX Design', route: '/services/ui-ux-design' },
    ],
  },
  {
    id: 'healthcare',
    name: 'Healthcare & Life Sciences',
    icon: 'HeartPulse',
    intro: 'Patient-centric telehealth suites, clinician scheduling tools, and privacy-focused health-data portals.',
    challenges: 'Fragmented clinical systems, missed appointments, strict data privacy requirements, and accessibility needs for diverse patients.',
    solutions: 'Cross-platform patient apps, encrypted WebRTC video consultations, automated appointment reminders, and standards-based API bridges.',
    outcomes: 'Streamlined remote clinical follow-ups, clearer patient scheduling, and role-separated data access.',
    relatedServices: [
      { label: 'Mobile App Development', route: '/services/mobile-app-development' },
      { label: 'Software Development', route: '/services/software-development' },
    ],
  },
  {
    id: 'retail',
    name: 'Retail & E-commerce',
    icon: 'ShoppingBag',
    intro: 'Omnichannel D2C and B2B commerce engines engineered for responsive mobile browsing and peak-season traffic.',
    challenges: 'Slow storefront load times, checkout friction, and overselling caused by disconnected warehouse inventory.',
    solutions: 'Headless React storefronts, streamlined multi-gateway checkout, fast catalog filtering, and real-time ERP inventory webhooks.',
    outcomes: 'Responsive mobile storefronts, simpler checkout flows, and synchronized stock visibility.',
    relatedServices: [
      { label: 'E-commerce Development', route: '/services/ecommerce-development' },
      { label: 'Custom CRM & ERP', route: '/services/crm-erp-development' },
    ],
  },
  {
    id: 'logistics',
    name: 'Logistics & Supply Chain',
    icon: 'Truck',
    intro: 'Real-time dispatch platforms, offline-first fleet apps, and cloud-native warehouse automation.',
    challenges: 'Peak-season infrastructure bottlenecks, poor cellular coverage on rural delivery routes, and manual shipment tracking.',
    solutions: 'Auto-scaling Kubernetes dispatch backends, native Kotlin driver apps with Room offline sync, and digital proof-of-delivery.',
    outcomes: 'Reliable offline delivery capture, repeatable cloud deployments, and unified shipment visibility.',
    relatedServices: [
      { label: 'Cloud Computing', route: '/services/cloud-computing' },
      { label: 'Android Development', route: '/services/android-app-development' },
    ],
  },
  {
    id: 'manufacturing',
    name: 'Manufacturing & Industrial',
    icon: 'Factory',
    intro: 'Predictive maintenance pipelines, IoT telemetry dashboards, and custom plant operations ERP systems.',
    challenges: 'Costly unplanned equipment downtime, siloed floor telemetry, and slow manual searches across technical service manuals.',
    solutions: 'Machine-learning anomaly detection models, RAG technical support copilots, and unified procurement/inventory ERPs.',
    outcomes: 'Earlier visibility into equipment anomalies, faster manual lookup for technicians, and consolidated operations tooling.',
    relatedServices: [
      { label: 'AI & Machine Learning', route: '/services/ai-ml' },
      { label: 'Custom CRM & ERP', route: '/services/crm-erp-development' },
    ],
  },
  {
    id: 'saas',
    name: 'Enterprise SaaS & Startups',
    icon: 'Layers',
    intro: 'From zero-to-one MVP launches to multi-tenant SaaS scaling and design-system overhauls.',
    challenges: 'Tight launch windows, technical debt from early prototypes, and evolving security and multi-tenant requirements.',
    solutions: 'Full-stack MERN engineering squads, tokenized Figma + React design systems, and automated CI/CD cloud infrastructure.',
    outcomes: 'Cleaner product velocity, maintainable architectures, and repeatable release pipelines.',
    relatedServices: [
      { label: 'Web Development', route: '/services/web-development' },
      { label: 'UI/UX Design', route: '/services/ui-ux-design' },
      { label: 'Cloud Computing', route: '/services/cloud-computing' },
    ],
  },
];

// Honest practice-pod structure (replaces synthetic executive personas)
export const TEAM_MEMBERS = [
  {
    name: 'Full-Stack Web Practice',
    initials: 'FS',
    role: 'React, Node.js, Express & MongoDB',
    department: 'Architecture & Web Engineering',
    bio: 'Designs modular React interfaces, validated Express REST APIs, indexed MongoDB schemas, and role-based authentication workflows.',
    expertise: ['React.js & Vite', 'Node.js & Express', 'MongoDB & REST APIs'],
  },
  {
    name: 'Cloud & DevOps Practice',
    initials: 'CD',
    role: 'Infrastructure, Containers & CI/CD',
    department: 'Cloud Infrastructure',
    bio: 'Implements Infrastructure-as-Code templates, containerized deployments, automated GitHub Actions workflows, and application observability.',
    expertise: ['Docker & Kubernetes', 'Terraform IaC', 'CI/CD Automation'],
  },
  {
    name: 'AI & Data Engineering Practice',
    initials: 'AI',
    role: 'Machine Learning & RAG Pipelines',
    department: 'AI & Data Science',
    bio: 'Builds evaluated machine-learning pipelines, grounded retrieval-augmented generation (RAG) assistants, and automated workflow services.',
    expertise: ['Python & PyTorch', 'RAG & Vector Search', 'FastAPI Inference'],
  },
  {
    name: 'Mobile Platforms Practice',
    initials: 'MB',
    role: 'Native iOS, Native Android & Cross-Platform',
    department: 'Mobile Engineering',
    bio: 'Develops responsive mobile applications using Swift, Kotlin, and React Native with offline caching and smooth API synchronization.',
    expertise: ['Swift & Kotlin', 'React Native', 'Offline-First Sync'],
  },
  {
    name: 'UI/UX & Accessibility Practice',
    initials: 'UX',
    role: 'Design Systems & Inclusive Interfaces',
    department: 'Product Design',
    bio: 'Crafts clear user journeys, interactive prototypes, and tokenized light/dark design systems aligned with WCAG accessibility standards.',
    expertise: ['Design Systems', 'WCAG Accessibility', 'Interactive Prototyping'],
  },
  {
    name: 'Enterprise Systems Practice',
    initials: 'ES',
    role: 'Custom CRM, ERP & E-commerce',
    department: 'Business Applications',
    bio: 'Consolidates fragmented internal operations into role-based CRM, inventory, procurement, and headless e-commerce platforms.',
    expertise: ['Custom CRM & ERP', 'Headless Commerce', 'Workflow Automation'],
  },
];

export const SYNTHETIC_CLIENT_NAMES = new Set([
  'Meridian Capital Group',
  'CareBridge Clinics Network',
  'Stratos Logistics Ltd.',
  'Verve Home & Living',
  'Apex Industrial Systems',
  'NorthStar Distribution Co.',
  'ClearPath Digital Bank',
  'SwiftHaul Express',
]);

export function isIllustrativeProject(project) {
  if (!project) return true;
  if (project.isIllustrative === false) return false;
  if (project.isIllustrative === true) return true;
  if (project.status === 'Illustrative Demo') return true;
  if (SYNTHETIC_CLIENT_NAMES.has(project.client)) return true;
  return true;
}

export const FAQ_CATEGORIES = [
  {
    category: 'Services & Capabilities',
    items: [
      {
        q: 'What core technology services does SERNITE provide?',
        a: 'SERNITE delivers full-stack digital engineering across 10 specialized practices: Web Development, Custom Software Development, Mobile App Development (Native Android, Native iOS, and Cross-Platform), Cloud Computing & DevOps, Artificial Intelligence & Machine Learning, UI/UX Design, E-commerce Development, and Custom CRM & ERP Systems.',
      },
      {
        q: 'Do you work with both startups and established businesses?',
        a: 'Yes. We support early-stage startups launching MVPs as well as growing businesses modernizing legacy platforms, migrating to the cloud, or consolidating internal CRM/ERP workflows.',
      },
      {
        q: 'Who owns the source code and intellectual property after launch?',
        a: 'You do. Upon milestone completion, 100% of custom source code, design assets, infrastructure templates, and documentation belong to your organization.',
      },
    ],
  },
  {
    category: 'Project Process & Timelines',
    items: [
      {
        q: 'How does SERNITE structure a typical software project?',
        a: 'Every engagement follows four transparent phases: (1) Discovery & Architecture scoping, (2) UI/UX Design & interactive prototyping, (3) Agile two-week engineering sprints with live staging demos, and (4) QA, security hardening, production deployment, and post-launch support.',
      },
      {
        q: 'How long does it take to build a web or mobile application?',
        a: 'Focused corporate websites or UI/UX design systems typically take 4–8 weeks. Full-stack web applications, e-commerce platforms, or mobile apps generally span 10–16 weeks, while multi-module custom CRM/ERP platforms are rolled out in phased 12–20 week milestones.',
      },
      {
        q: 'Can we start with a discovery or architecture sprint before committing to a full build?',
        a: 'Yes. Many teams begin with a 2-week Discovery & Architecture Sprint that produces clickable wireframes, technical specifications, a realistic timeline, and a fixed-scope implementation estimate.',
      },
    ],
  },
  {
    category: 'Communication, Pricing & Support',
    items: [
      {
        q: 'How do you handle communication and progress visibility?',
        a: 'Projects include regular sprint demos on a live staging URL, shared issue tracking (GitHub/Jira/Linear), and direct collaboration with the engineering team.',
      },
      {
        q: 'What engagement and pricing models do you offer?',
        a: 'We support Fixed-Scope Milestone contracts for clearly defined projects, Dedicated Engineering Squads for evolving roadmaps, and Time & Materials engagements for cloud/AI advisory and modernization.',
      },
      {
        q: 'Do you provide post-launch maintenance and monitoring?',
        a: 'Yes. We offer flexible post-launch support tiers covering uptime monitoring, security patching, dependency upgrades, cloud cost optimization, and iterative feature enhancements.',
      },
    ],
  },
];

export const TECH_STACK = [
  'React.js', 'Next.js', 'Node.js', 'Express.js', 'MongoDB', 'PostgreSQL',
  'TypeScript', 'Python', 'PyTorch', 'Swift', 'Kotlin', 'React Native',
  'AWS', 'Azure', 'Docker', 'Kubernetes', 'Terraform', 'Figma',
];
