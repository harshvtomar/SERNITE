import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Linkedin, Github, Twitter } from 'lucide-react';
import { SERVICES } from '../data/servicesData';

const SOCIAL_LINKS = [
  { href: import.meta.env.VITE_LINKEDIN_URL, label: 'SERNITE on LinkedIn', Icon: Linkedin },
  { href: import.meta.env.VITE_GITHUB_URL, label: 'SERNITE on GitHub', Icon: Github },
  { href: import.meta.env.VITE_X_URL, label: 'SERNITE on X', Icon: Twitter },
].filter((item) => typeof item.href === 'string' && /^https?:\/\/.+/.test(item.href.trim()));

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
              Full-stack digital engineering partner building web, mobile, cloud, AI, and custom software solutions.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.86rem' }}>
              <a
                href="mailto:hello@sernite.com"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: '#e2e8f0' }}
              >
                <Mail size={15} color="#14b8a6" aria-hidden="true" /> hello@sernite.com
              </a>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: '#cbd5e1' }}>
                <MapPin size={15} color="#14b8a6" aria-hidden="true" /> India · Remote-First Engineering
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
              <li><Link to="/team">Engineering Practices</Link></li>
              <li><Link to="/careers">Careers / Jobs</Link></li>
              <li><Link to="/blog">Blog & Insights</Link></li>
              <li><Link to="/testimonials">Testimonials</Link></li>
              <li><Link to="/faq">FAQ</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
              <li><Link to="/request-quote">Request a Quote</Link></li>
              <li><Link to="/dashboard">Client Portal</Link></li>
              <li><Link to="/admin">Admin Portal</Link></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} SERNITE Technology Services. All rights reserved.</span>
          {SOCIAL_LINKS.length > 0 && (
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              {SOCIAL_LINKS.map(({ href, label, Icon }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
                  <Icon size={18} />
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </footer>
  );
}
