import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Link } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { UserProtectedRoute, AdminProtectedRoute } from './components/ProtectedRoute';

// Pages 1–5: Core Company & Contact
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import IndustriesPage from './pages/IndustriesPage';
import ContactPage from './pages/ContactPage';

// Pages 6–15: Ten Individual Technology Service Pages
import WebDevelopmentPage from './pages/services/WebDevelopmentPage';
import SoftwareDevelopmentPage from './pages/services/SoftwareDevelopmentPage';
import MobileAppDevelopmentPage from './pages/services/MobileAppDevelopmentPage';
import AndroidAppDevelopmentPage from './pages/services/AndroidAppDevelopmentPage';
import IOSAppDevelopmentPage from './pages/services/IOSAppDevelopmentPage';
import CloudComputingPage from './pages/services/CloudComputingPage';
import AIMLPage from './pages/services/AIMLPage';
import UIUXDesignPage from './pages/services/UIUXDesignPage';
import EcommerceDevelopmentPage from './pages/services/EcommerceDevelopmentPage';
import CRMERPDevelopmentPage from './pages/services/CRMERPDevelopmentPage';

// Pages 16–25: Work, People, Content & Conversion
import PortfolioPage from './pages/PortfolioPage';
import CaseStudiesPage from './pages/CaseStudiesPage';
import ProjectsPage from './pages/ProjectsPage';
import TeamPage from './pages/TeamPage';
import CareersPage from './pages/CareersPage';
import BlogListPage from './pages/BlogListPage';
import BlogDetailPage from './pages/BlogDetailPage';
import TestimonialsPage from './pages/TestimonialsPage';
import FAQPage from './pages/FAQPage';
import RequestQuotePage from './pages/RequestQuotePage';

// Pages 26–30: Authentication, User Dashboard, Admin Dashboard & Inquiries
import RegisterPage from './pages/RegisterPage';
import LoginPage from './pages/LoginPage';
import UserDashboardPage from './pages/UserDashboardPage';
import AdminLoginPage from './pages/AdminLoginPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import ManageInquiriesPage from './pages/ManageInquiriesPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function NotFoundPage() {
  return (
    <section className="section">
      <div className="container" style={{ textAlign: 'center', maxWidth: '540px' }}>
        <div className="eyebrow">404 Error</div>
        <h1 className="section-title">Page Not Found</h1>
        <p style={{ marginBottom: '1.5rem', color: '#475569' }}>
          The page you requested could not be found. Return to the Sernite homepage or explore our services.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem' }}>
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
        <ScrollToTop />
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
          <Navbar />
          <main style={{ flex: 1 }}>
            <Routes>
              {/* Pages 1–5 */}
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/industries" element={<IndustriesPage />} />
              <Route path="/contact" element={<ContactPage />} />

              {/* Pages 6–15: 10 Dedicated Technology Service Pages */}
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

              {/* Pages 16–25 */}
              <Route path="/portfolio" element={<PortfolioPage />} />
              <Route path="/case-studies" element={<CaseStudiesPage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/team" element={<TeamPage />} />
              <Route path="/careers" element={<CareersPage />} />
              <Route path="/blog" element={<BlogListPage />} />
              <Route path="/blog/:slug" element={<BlogDetailPage />} />
              <Route path="/testimonials" element={<TestimonialsPage />} />
              <Route path="/faq" element={<FAQPage />} />
              <Route path="/request-quote" element={<RequestQuotePage />} />

              {/* Pages 26–30 */}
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
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}
