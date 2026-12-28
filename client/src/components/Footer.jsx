import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Linkedin, Github, Twitter } from 'lucide-react';
import { SERVICES } from '../data/servicesData';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/" className="brand-logo" style={{ marginBottom: '1rem' }}>
              <span className="brand-mark">S</span>
              <span className="brand-text">
                <span className="brand-name" style={{ color: '#fff' }}>SERNITE</span>
                <span className="brand-tagline" style={{ color: '#94a3b8' }}>Technology Services</span>
              </span>
            </Link>
            <p style={{ fontSize: '0.9rem', color: '#94a3b8', marginBottom: '1.25rem', maxWidth: '320px' }}>
              Full-stack digital engineering partner helping startups, mid-market companies, and enterprises build scalable web, mobile, cloud, and AI solutions.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', fontSize: '0.86rem' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                <Mail size={15} color="#14b8a6" /> hello@sernite.com
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                <Phone size={15} color="#14b8a6" /> +91 (80) 4120-8890
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                <MapPin size={15} color="#14b8a6" /> Bengaluru & Delhi NCR, India
              </span>
            </div>
          </div>

          <div>
            <h4>Services</h4>
            <ul className="footer-links">
              {SERVICES.slice(0, 5).map((s) => (
                <li key={s.id}><Link to={s.route}>{s.title}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4>More Solutions</h4>
            <ul className="footer-links">
              {SERVICES.slice(5).map((s) => (
                <li key={s.id}><Link to={s.route}>{s.title}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Company & Portals</h4>
            <ul className="footer-links">
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/industries">Industries We Serve</Link></li>
              <li><Link to="/portfolio">Portfolio & Case Studies</Link></li>
              <li><Link to="/projects">Our Projects</Link></li>
              <li><Link to="/team">Our Team</Link></li>
              <li><Link to="/careers">Careers / Jobs</Link></li>
              <li><Link to="/blog">Blog & Insights</Link></li>
              <li><Link to="/testimonials">Testimonials</Link></li>
              <li><Link to="/faq">FAQ</Link></li>
              <li><Link to="/request-quote">Request a Quote</Link></li>
              <li><Link to="/dashboard">Client Portal</Link></li>
              <li><Link to="/admin">Admin Portal</Link></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Sernite Technology Services. All rights reserved.</span>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <Linkedin size={18} />
            </a>
            <a href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub">
              <Github size={18} />
            </a>
            <a href="https://x.com" target="_blank" rel="noreferrer" aria-label="Twitter">
              <Twitter size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
