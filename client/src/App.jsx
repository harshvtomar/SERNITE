import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Link } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import { UserProtectedRoute, AdminProtectedRoute } from './components/ProtectedRoute';

// Eagerly load HomePage for instant First Contentful Paint; code-split all other routes
import HomePage from './pages/HomePage';

const AboutPage = lazy(() => import('./pages/AboutPage'));
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const IndustriesPage = lazy(() => import('./pages/IndustriesPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));

const WebDevelopmentPage = lazy(() => import('./pages/services/WebDevelopmentPage'));
const SoftwareDevelopmentPage = lazy(() => import('./pages/services/SoftwareDevelopmentPage'));
const MobileAppDevelopmentPage = lazy(() => import('./pages/services/MobileAppDevelopmentPage'));
const AndroidAppDevelopmentPage = lazy(() => import('./pages/services/AndroidAppDevelopmentPage'));
const IOSAppDevelopmentPage = lazy(() => import('./pages/services/IOSAppDevelopmentPage'));
const CloudComputingPage = lazy(() => import('./pages/services/CloudComputingPage'));
const AIMLPage = lazy(() => import('./pages/services/AIMLPage'));
const UIUXDesignPage = lazy(() => import('./pages/services/UIUXDesignPage'));
const EcommerceDevelopmentPage = lazy(() => import('./pages/services/EcommerceDevelopmentPage'));
const CRMERPDevelopmentPage = lazy(() => import('./pages/services/CRMERPDevelopmentPage'));

const PortfolioPage = lazy(() => import('./pages/PortfolioPage'));
const CaseStudiesPage = lazy(() => import('./pages/CaseStudiesPage'));
const CaseStudyDetailPage = lazy(() => import('./pages/CaseStudyDetailPage'));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'));
const TeamPage = lazy(() => import('./pages/TeamPage'));
const CareersPage = lazy(() => import('./pages/CareersPage'));
const BlogListPage = lazy(() => import('./pages/BlogListPage'));
const BlogDetailPage = lazy(() => import('./pages/BlogDetailPage'));
const TestimonialsPage = lazy(() => import('./pages/TestimonialsPage'));
const FAQPage = lazy(() => import('./pages/FAQPage'));
const RequestQuotePage = lazy(() => import('./pages/RequestQuotePage'));

const RegisterPage = lazy(() => import('./pages/RegisterPage'));
const LoginPage = lazy(() => import('./pages/LoginPage'));
const UserDashboardPage = lazy(() => import('./pages/UserDashboardPage'));
const AdminLoginPage = lazy(() => import('./pages/AdminLoginPage'));
const AdminDashboardPage = lazy(() => import('./pages/AdminDashboardPage'));
const ManageInquiriesPage = lazy(() => import('./pages/ManageInquiriesPage'));

const SITE_ORIGIN = 'https://sernite-sooty.vercel.app';

const NOINDEX_PREFIXES = ['/admin', '/dashboard', '/login', '/register'];

const ROUTE_META = {
  '/': {
    title: 'SERNITE | Technology Services & Digital Engineering',
    desc: 'Full-stack web, custom software, mobile, cloud, AI/ML, UI/UX, e-commerce, and custom CRM/ERP digital engineering.',
  },
  '/about': { title: 'About Us | SERNITE', desc: 'Learn about SERNITE’s mission, engineering philosophy, and full-lifecycle technology capabilities.' },
  '/services': { title: 'Our Services | SERNITE', desc: 'Explore all 10 SERNITE technology practices spanning web, mobile, cloud, AI/ML, design, e-commerce, and CRM/ERP.' },
  '/industries': { title: 'Industries We Serve | SERNITE', desc: 'Domain-aware digital engineering for FinTech, Healthcare, Retail, Logistics, Manufacturing, and SaaS.' },
  '/contact': { title: 'Contact Us | SERNITE', desc: 'Reach SERNITE’s engineering team with your questions or partnership inquiries.' },
  '/services/web-development': { title: 'Web Development Services | SERNITE', desc: 'Responsive corporate websites, web portals, and full-stack React/Node web applications.' },
  '/services/software-development': { title: 'Software Development Services | SERNITE', desc: 'Custom business software, enterprise portals, and workflow automation built around your processes.' },
  '/services/mobile-app-development': { title: 'Mobile App Development | SERNITE', desc: 'Native iOS, native Android, and cross-platform mobile applications engineered for speed and retention.' },
  '/services/android-app-development': { title: 'Android App Development | SERNITE', desc: 'Offline-capable native Kotlin and Jetpack Compose Android applications.' },
  '/services/ios-app-development': { title: 'iOS App Development | SERNITE', desc: 'Refined native Swift and SwiftUI applications crafted to Apple Human Interface Guidelines.' },
  '/services/cloud-computing': { title: 'Cloud Computing Services | SERNITE', desc: 'AWS, Azure, and GCP architecture, zero-downtime migration, Kubernetes, Terraform, and FinOps.' },
  '/services/ai-ml': { title: 'Artificial Intelligence & Machine Learning | SERNITE', desc: 'Production ML models, predictive analytics, document automation, and grounded RAG assistants.' },
  '/services/ui-ux-design': { title: 'UI/UX Design Services | SERNITE', desc: 'UX research, interactive Figma prototypes, and WCAG 2.1 AA design systems.' },
  '/services/ecommerce-development': { title: 'E-commerce Development | SERNITE', desc: 'High-conversion headless D2C and B2B storefronts with multi-gateway checkout and ERP sync.' },
  '/services/crm-erp-development': { title: 'Custom CRM & ERP Development | SERNITE', desc: 'Tailored sales, inventory, operations, and executive reporting platforms.' },
  '/portfolio': { title: 'Our Portfolio | SERNITE', desc: 'Explore SERNITE’s demonstration portfolio and reference web, mobile, cloud, AI/ML, and ERP architectures.' },
  '/case-studies': { title: 'Case Studies | SERNITE', desc: 'Technical challenges, proposed architectures, and key deliverables across core industries.' },
  '/projects': { title: 'Our Projects | SERNITE', desc: 'Searchable technical directory of SERNITE engineering projects and reference builds.' },
  '/team': { title: 'Engineering Practices | SERNITE', desc: 'Explore the cross-functional engineering and design practices behind SERNITE.' },
  '/careers': { title: 'Careers & Job Opportunities | SERNITE', desc: 'Explore open engineering, cloud, mobile, AI/ML, and design roles at SERNITE.' },
  '/blog': { title: 'Blog & Engineering Insights | SERNITE', desc: 'Technical articles and playbooks on MERN architecture, cloud migration, mobile, and practical AI.' },
  '/testimonials': { title: 'Client Testimonials | SERNITE', desc: 'Verified client feedback and engagement reviews for SERNITE.' },
  '/faq': { title: 'Frequently Asked Questions | SERNITE', desc: 'Answers about SERNITE services, project process, timelines, IP ownership, and support.' },
  '/request-quote': { title: 'Request a Quote | SERNITE', desc: 'Share your project requirements and use our interactive scope estimator.' },
  '/register': { title: 'Create Account | SERNITE', desc: 'Register for a SERNITE client portal account to track quotes, messages, and job applications.' },
  '/login': { title: 'Sign In | SERNITE', desc: 'Sign in securely with email/password or Google to access your SERNITE dashboard.' },
  '/dashboard': { title: 'Client Dashboard | SERNITE', desc: 'Manage your profile and track submitted project quotes, messages, and applications.' },
  '/admin/login': { title: 'Admin Portal Login | SERNITE', desc: 'Authorized administrator sign-in for SERNITE.' },
  '/admin': { title: 'Admin Dashboard | SERNITE', desc: 'SERNITE administrative control centre for content, portfolio, blogs, and inquiries.' },
  '/admin/inquiries': { title: 'Manage Contact Inquiries | SERNITE', desc: 'Review, annotate, export, and update client contact messages and quote requests.' },
};

function setMetaTag(selector, attr, value, createTag) {
  let el = document.querySelector(selector);
  if (!el && createTag) {
    el = document.createElement('meta');
    Object.entries(createTag).forEach(([k, v]) => el.setAttribute(k, v));
    document.head.appendChild(el);
  }
  if (el) el.setAttribute(attr, value);
}

function RouteObserver() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    const meta =
      ROUTE_META[pathname] ||
      (pathname.startsWith('/blog/')
        ? { title: 'Engineering Article | SERNITE Blog', desc: 'Read technical insights from the SERNITE engineering team.' }
        : pathname.startsWith('/case-studies/')
        ? { title: 'Case Study | SERNITE', desc: 'Detailed engineering architecture and technical breakdown from SERNITE.' }
        : ROUTE_META['/']);

    const shouldNoIndex = NOINDEX_PREFIXES.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));

    document.title = meta.title;
    setMetaTag('meta[name="description"]', 'content', meta.desc);
    setMetaTag('meta[property="og:title"]', 'content', meta.title);
    setMetaTag('meta[property="og:description"]', 'content', meta.desc);
    setMetaTag('meta[property="og:url"]', 'content', `${SITE_ORIGIN}${pathname}`);
    setMetaTag('meta[name="twitter:title"]', 'content', meta.title);
    setMetaTag('meta[name="twitter:description"]', 'content', meta.desc);
    setMetaTag('meta[name="robots"]', 'content', shouldNoIndex ? 'noindex, nofollow' : 'index, follow', { name: 'robots' });

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', `${SITE_ORIGIN}${pathname}`);
  }, [pathname]);

  return null;
}

function PageLoader() {
  return (
    <div className="spinner-wrap" style={{ minHeight: '100vh' }}>
      <div className="spinner" />
      <span>Loading page...</span>
    </div>
  );
}

function NotFoundPage() {
  return (
    <section className="section">
      <div className="container" style={{ textAlign: 'center', maxWidth: '540px' }}>
        <div className="eyebrow">404 Error</div>
        <h1 className="section-title">Page Not Found</h1>
        <p style={{ marginBottom: '1.5rem', color: 'var(--slate-600)' }}>
          The page you requested could not be found. Return to the SERNITE homepage or explore our services.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
          <Link to="/" className="btn btn-primary">Go Home</Link>
          <Link to="/services" className="btn btn-outline">Our Services</Link>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <RouteObserver />
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
          <Navbar />
          <main id="main-content" style={{ flex: 1 }}>
            <Suspense fallback={<PageLoader />}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/services" element={<ServicesPage />} />
                <Route path="/industries" element={<IndustriesPage />} />
                <Route path="/contact" element={<ContactPage />} />

                <Route path="/services/web-development" element={<WebDevelopmentPage />} />
                <Route path="/services/software-development" element={<SoftwareDevelopmentPage />} />
                <Route path="/services/mobile-app-development" element={<MobileAppDevelopmentPage />} />
                <Route path="/services/android-app-development" element={<AndroidAppDevelopmentPage />} />
                <Route path="/services/ios-app-development" element={<IOSAppDevelopmentPage />} />
                <Route path="/services/cloud-computing" element={<CloudComputingPage />} />
                <Route path="/services/ai-ml" element={<AIMLPage />} />
                <Route path="/services/ui-ux-design" element={<UIUXDesignPage />} />
                <Route path="/services/ecommerce-development" element={<EcommerceDevelopmentPage />} />
                <Route path="/services/crm-erp-development" element={<CRMERPDevelopmentPage />} />

                <Route path="/portfolio" element={<PortfolioPage />} />
                <Route path="/case-studies" element={<CaseStudiesPage />} />
                <Route path="/case-studies/:slug" element={<CaseStudyDetailPage />} />
                <Route path="/projects" element={<ProjectsPage />} />
                <Route path="/team" element={<TeamPage />} />
                <Route path="/careers" element={<CareersPage />} />
                <Route path="/blog" element={<BlogListPage />} />
                <Route path="/blog/:slug" element={<BlogDetailPage />} />
                <Route path="/testimonials" element={<TestimonialsPage />} />
                <Route path="/faq" element={<FAQPage />} />
                <Route path="/request-quote" element={<RequestQuotePage />} />

                <Route path="/register" element={<RegisterPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route
                  path="/dashboard"
                  element={
                    <UserProtectedRoute>
                      <UserDashboardPage />
                    </UserProtectedRoute>
                  }
                />
                <Route path="/admin/login" element={<AdminLoginPage />} />
                <Route
                  path="/admin"
                  element={
                    <AdminProtectedRoute>
                      <AdminDashboardPage />
                    </AdminProtectedRoute>
                  }
                />
                <Route
                  path="/admin/inquiries"
                  element={
                    <AdminProtectedRoute>
                      <ManageInquiriesPage />
                    </AdminProtectedRoute>
                  }
                />

                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Suspense>
          </main>
          <Footer />
          <BackToTop />
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}
