export const INDUSTRIES = [
  {
    id: 'fintech',
    name: 'FinTech & Banking',
    icon: 'Landmark',
    intro: 'Secure, compliant digital platforms for treasury teams, digital banks, payment processors, and wealth advisors.',
    challenges: 'Strict regulatory compliance, real-time multi-currency reconciliation, legacy core-banking silos, and high security expectations.',
    solutions: 'Encrypted Open Banking portals, real-time analytics dashboards, streamlined KYC onboarding UX, and SOC-2 ready audit trails.',
    outcomes: 'Faster reconciliation cycles, higher digital onboarding completion, and resilient 99.98% uptime.',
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
    intro: 'Patient-centric telehealth suites, clinician scheduling tools, and compliant health-data portals.',
    challenges: 'Fragmented EHR systems, high appointment no-show rates, strict data privacy rules, and accessibility needs for diverse patients.',
    solutions: 'Cross-platform patient apps, encrypted WebRTC video consultations, automated appointment reminders, and HL7/FHIR API bridges.',
    outcomes: 'Up to 40% reduction in missed appointments and streamlined remote clinical follow-ups.',
    relatedServices: [
      { label: 'Mobile App Development', route: '/services/mobile-app-development' },
      { label: 'Software Development', route: '/services/software-development' },
    ],
  },
  {
    id: 'retail',
    name: 'Retail & E-commerce',
    icon: 'ShoppingBag',
    intro: 'Omnichannel D2C and B2B commerce engines engineered for instant mobile browsing and peak-season resilience.',
    challenges: 'Slow storefront load times, high cart abandonment, and overselling caused by disconnected warehouse inventory.',
    solutions: 'Headless React storefronts, one-page multi-gateway checkout, personalized search, and real-time ERP inventory webhooks.',
    outcomes: 'Sub-2-second mobile load times, higher checkout conversion, and accurate stock visibility.',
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
    solutions: 'Auto-scaling Kubernetes dispatch backends, native Kotlin driver apps with Room offline sync, and automated proof-of-delivery.',
    outcomes: 'Zero unplanned peak-season outages and near-100% real-time delivery capture.',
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
    outcomes: 'Early fault detection 48+ hours ahead of failure and significant maintenance cost savings.',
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
    challenges: 'Tight launch windows, technical debt from early prototypes, and growing enterprise security requirements.',
    solutions: 'Full-stack MERN engineering squads, tokenized Figma + React design systems, and automated CI/CD cloud infrastructure.',
    outcomes: 'Faster product velocity, investor-ready architecture, and seamless enterprise onboarding.',
    relatedServices: [
      { label: 'Web Development', route: '/services/web-development' },
      { label: 'UI/UX Design', route: '/services/ui-ux-design' },
      { label: 'Cloud Computing', route: '/services/cloud-computing' },
    ],
  },
];

export const TEAM_MEMBERS = [
  {
    name: 'Arjun Mehta',
    initials: 'AM',
    role: 'Founder & Principal Solutions Architect',
    department: 'Architecture & Strategy',
    bio: 'Leads enterprise system architecture and full-stack delivery strategy, with 14+ years building high-throughput web platforms and cloud-native distributed systems.',
    expertise: ['MERN Architecture', 'System Design', 'Enterprise Modernization'],
  },
  {
    name: 'Priya Nair',
    initials: 'PN',
    role: 'Head of Cloud & DevOps Engineering',
    department: 'Cloud Infrastructure',
    bio: 'Directs multi-cloud migrations, Kubernetes orchestration, and FinOps governance for high-availability logistics, retail, and fintech deployments.',
    expertise: ['AWS & Azure', 'Kubernetes', 'Terraform IaC'],
  },
  {
    name: 'Dr. Rohan Kulkarni',
    initials: 'RK',
    role: 'Lead AI & Machine Learning Engineer',
    department: 'AI & Data Science',
    bio: 'Specializes in production machine learning, retrieval-augmented generation (RAG), and predictive telemetry pipelines with measurable business ROI.',
    expertise: ['PyTorch & ML', 'Enterprise RAG', 'MLOps'],
  },
  {
    name: 'Neha Sharma',
    initials: 'NS',
    role: 'Mobile Engineering Lead',
    department: 'Mobile Platforms',
    bio: 'Oversees native iOS (Swift), native Android (Kotlin), and React Native squads delivering offline-first and telehealth mobile applications.',
    expertise: ['Swift & Kotlin', 'React Native', 'Mobile Performance'],
  },
  {
    name: 'Ananya Verma',
    initials: 'AV',
    role: 'Principal Product Designer',
    department: 'UI/UX Design',
    bio: 'Champions accessibility-first product design, moderated user research, and tokenized design systems that bridge brand craft with engineering speed.',
    expertise: ['Design Systems', 'UX Research', 'WCAG Accessibility'],
  },
  {
    name: 'Vikram Desai',
    initials: 'VD',
    role: 'Director of Enterprise Delivery',
    department: 'CRM / ERP & Delivery',
    bio: 'Guides custom CRM, ERP, and e-commerce engagements from discovery workshops through data migration, UAT, and long-term SLA support.',
    expertise: ['Custom ERP/CRM', 'Agile Delivery', 'E-commerce'],
  },
];

export const FAQ_CATEGORIES = [
  {
    category: 'Services & Capabilities',
    items: [
      {
        q: 'What core technology services does Sernite provide?',
        a: 'Sernite delivers end-to-end digital engineering across 10 specialized practices: Web Development, Custom Software Development, Mobile App Development (Native Android, Native iOS, and Cross-Platform), Cloud Computing & DevOps, Artificial Intelligence & Machine Learning, UI/UX Design, E-commerce Development, and Custom CRM & ERP Systems.',
      },
      {
        q: 'Do you work with both startups and established enterprises?',
        a: 'Yes. We partner with seed-to-Series B startups launching MVPs and scaling product teams, as well as established mid-market and enterprise organizations modernizing legacy platforms, migrating to the cloud, or consolidating internal CRM/ERP workflows.',
      },
      {
        q: 'Who owns the source code and intellectual property after launch?',
        a: 'You do. Upon milestone completion, 100% of custom source code, design assets, infrastructure templates, and documentation belong exclusively to your organization.',
      },
    ],
  },
  {
    category: 'Project Process & Timelines',
    items: [
      {
        q: 'How does Sernite structure a typical software project?',
        a: 'Every engagement follows four transparent phases: (1) Discovery & Architecture scoping, (2) UI/UX Design & interactive prototyping, (3) Agile two-week engineering sprints with live staging demos, and (4) QA, security hardening, production deployment, and post-launch SLA support.',
      },
      {
        q: 'How long does it take to build a web or mobile application?',
        a: 'Focused corporate websites or UI/UX design systems typically take 4–8 weeks. Full-stack web applications, e-commerce platforms, or mobile apps generally span 10–16 weeks, while multi-module custom CRM/ERP platforms are rolled out in phased 12–20 week milestones.',
      },
      {
        q: 'Can we start with a discovery or architecture sprint before committing to a full build?',
        a: 'Absolutely. Many clients begin with a 2-week Discovery & Architecture Sprint that produces clickable wireframes, technical specifications, a realistic timeline, and a fixed-scope implementation estimate.',
      },
    ],
  },
  {
    category: 'Communication, Pricing & Support',
    items: [
      {
        q: 'How do you handle communication and progress visibility?',
        a: 'Every project has a dedicated Technical Lead and Delivery Manager. You receive weekly sprint demos on a live staging URL, shared issue tracking (Jira/Linear/GitHub), and direct Slack or Microsoft Teams channels.',
      },
      {
        q: 'What engagement and pricing models do you offer?',
        a: 'We support Fixed-Scope Milestone contracts for clearly defined projects, Dedicated Engineering Squads (monthly retainer) for evolving roadmaps, and Time & Materials engagements for cloud/AI advisory and modernization.',
      },
      {
        q: 'Do you provide post-launch maintenance, monitoring, and SLAs?',
        a: 'Yes. We offer flexible post-launch support tiers covering 24/7 uptime monitoring, security patching, OS/framework upgrades, cloud cost optimization, and iterative feature enhancements.',
      },
    ],
  },
];

export const TECH_STACK = [
  'React.js', 'Next.js', 'Node.js', 'Express.js', 'MongoDB', 'PostgreSQL',
  'TypeScript', 'Python', 'PyTorch', 'Swift', 'Kotlin', 'React Native',
  'AWS', 'Azure', 'Docker', 'Kubernetes', 'Terraform', 'Figma',
];
