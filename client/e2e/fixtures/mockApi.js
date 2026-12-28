export const MOCK_PROJECTS = [
  {
    _id: 'mock-proj-1',
    slug: 'finpulse-treasury-analytics',
    title: 'FinPulse Real-Time Treasury & Analytics Platform',
    category: 'Web Development',
    client: 'Illustrative Demonstration',
    industry: 'FinTech & Banking',
    status: 'Illustrative Demo',
    isIllustrative: true,
    published: true,
    summary: 'Reference architecture for a multi-currency treasury dashboard and liquidity forecasting web application.',
    challenge: 'Fragmented spreadsheet workflows delay cash-position visibility across multiple bank accounts.',
    solution: 'React SPA backed by Node.js REST APIs, indexed MongoDB collections, and role-based approval workflows.',
    architecture: 'React 18 SPA + Express API + MongoDB + Redis cache.',
    deliverables: ['Responsive React Analytics Portal', 'Role-Based Approval Workflows'],
    outcomes: ['Consolidates multi-account reporting into one interface'],
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    highlights: ['Multi-currency ledger blueprint', 'Exportable CSV/PDF reports'],
    relatedServiceSlug: 'web-development',
    duration: 'Reference Architecture',
    featured: true,
    isCaseStudy: true,
  },
  {
    _id: 'mock-proj-2',
    slug: 'novacloud-infrastructure-migration',
    title: 'NovaCloud Multi-Region Infrastructure Blueprint',
    category: 'Cloud Computing',
    client: 'Illustrative Demonstration',
    industry: 'Logistics & Supply Chain',
    status: 'Illustrative Demo',
    isIllustrative: true,
    published: true,
    summary: 'Reference cloud modernization blueprint for containerizing monolithic dispatch services onto Kubernetes.',
    challenge: 'Legacy single-server dispatch services struggle with variable traffic spikes.',
    solution: 'Modular Terraform IaC templates, containerized Kubernetes workloads, and automated CI/CD.',
    architecture: 'Terraform IaC + Docker + Kubernetes + GitHub Actions.',
    deliverables: ['Terraform IaC Modules', 'Automated CI/CD Pipeline'],
    outcomes: ['Standardizes repeatable infrastructure provisioning'],
    technologies: ['AWS EKS', 'Terraform', 'Docker', 'Kubernetes'],
    highlights: ['Horizontal autoscaling blueprint', 'Automated rollback strategy'],
    relatedServiceSlug: 'cloud-computing',
    duration: 'Reference Architecture',
    featured: true,
    isCaseStudy: true,
  },
];

export const MOCK_BLOGS = [
  {
    _id: 'mock-blog-1',
    slug: 'architecting-scalable-mern-applications',
    title: 'Architecting Scalable MERN Applications for Production Workloads',
    summary: 'A practical blueprint for structuring MongoDB schemas, Express middleware, JWT security, and React state.',
    content: '### 1. Schema Design\nModel data around your dominant read patterns.\n\n- Define compound indexes\n- Keep handlers thin with `express-validator`',
    category: 'Web Engineering',
    tags: ['MERN', 'Architecture', 'React'],
    author: 'SERNITE Engineering Team',
    authorRole: 'Full-Stack Practice',
    readTime: '6 min read',
    published: true,
    publishedAt: '2026-11-18T00:00:00.000Z',
  },
];

export const MOCK_JOBS = [
  {
    _id: 'mock-job-1',
    title: 'Full-Stack MERN Engineer',
    department: 'Engineering',
    location: 'Remote / Hybrid (India)',
    employmentType: 'Full-Time',
    experienceLevel: '2-5 Years',
    summary: 'Build and maintain React, Node.js, Express, and MongoDB applications.',
    responsibilities: ['Design REST APIs', 'Lead code reviews'],
    requirements: ['Production React & Node.js experience'],
    isOpen: true,
  },
];

/**
 * Intercepts /api/* requests in Local/CI mode so Playwright tests NEVER touch
 * or mutate the production database. In production read-only mode
 * (PLAYWRIGHT_BASE_URL set), public GETs pass through to the real API.
 */
export async function setupApiMocks(page, options = {}) {
  const { forceMock = !process.env.PLAYWRIGHT_BASE_URL, failContact = false } = options;
  if (!forceMock) return;

  await page.route('**/api/**', async (route) => {
    const req = route.request();
    const url = new URL(req.url());
    const pathname = url.pathname;
    const method = req.method();

    if (pathname.endsWith('/api/health')) {
      return route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ success: true, service: 'Sernite API (Mock)', status: 'operational' }),
      });
    }

    if (pathname.endsWith('/api/projects') && method === 'GET') {
      return route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          success: true,
          count: MOCK_PROJECTS.length,
          projects: MOCK_PROJECTS,
          categories: ['Web Development', 'Cloud Computing'],
        }),
      });
    }

    if (pathname.includes('/api/projects/') && method === 'GET') {
      const slug = pathname.split('/api/projects/')[1];
      const match = MOCK_PROJECTS.find((p) => p.slug === slug);
      if (!match) {
        return route.fulfill({
          status: 404,
          contentType: 'application/json',
          body: JSON.stringify({ success: false, message: 'Project not found.' }),
        });
      }
      return route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ success: true, project: match }),
      });
    }

    if (pathname.endsWith('/api/testimonials') && method === 'GET') {
      return route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ success: true, count: 0, testimonials: [] }),
      });
    }

    if (pathname.endsWith('/api/blogs') && method === 'GET') {
      return route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          success: true,
          count: MOCK_BLOGS.length,
          blogs: MOCK_BLOGS,
          categories: ['Web Engineering'],
        }),
      });
    }

    if (pathname.includes('/api/blogs/') && method === 'GET') {
      const slug = pathname.split('/api/blogs/')[1];
      const match = MOCK_BLOGS.find((b) => b.slug === slug);
      if (!match) {
        return route.fulfill({
          status: 404,
          contentType: 'application/json',
          body: JSON.stringify({ success: false, message: 'Article not found.' }),
        });
      }
      return route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ success: true, blog: match }),
      });
    }

    if (pathname.endsWith('/api/careers') && method === 'GET') {
      return route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ success: true, count: MOCK_JOBS.length, jobs: MOCK_JOBS }),
      });
    }

    if (pathname.endsWith('/api/contacts') && method === 'POST') {
      if (failContact) {
        return route.fulfill({
          status: 503,
          contentType: 'application/json',
          body: JSON.stringify({ success: false, message: 'Service temporarily unavailable.' }),
        });
      }
      return route.fulfill({
        status: 201,
        contentType: 'application/json',
        body: JSON.stringify({
          success: true,
          message: 'Your message has been saved. Our team will review it and follow up within one business day.',
          contact: { _id: 'mock-contact-1' },
        }),
      });
    }

    if (pathname.endsWith('/api/inquiries') && method === 'POST') {
      return route.fulfill({
        status: 201,
        contentType: 'application/json',
        body: JSON.stringify({
          success: true,
          message: 'Your quote request has been saved.',
          inquiry: { _id: 'mock-inquiry-1' },
        }),
      });
    }

    if (pathname.includes('/api/auth/me') || pathname.includes('/api/admin/me')) {
      return route.fulfill({
        status: 401,
        contentType: 'application/json',
        body: JSON.stringify({ success: false, message: 'Authentication required.' }),
      });
    }

    return route.fulfill({
      status: 404,
      contentType: 'application/json',
      body: JSON.stringify({ success: false, message: 'Mock endpoint not configured.' }),
    });
  });
}
