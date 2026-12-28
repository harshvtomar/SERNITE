import React, { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { ChevronDown, Menu, X, Shield, User as UserIcon, LogOut, Search, Moon, Sun } from 'lucide-react';
import { SERVICES } from '../data/servicesData';
import { useAuth } from '../context/AuthContext';
import QuickSearch from './QuickSearch';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [theme, setTheme] = useState(() => localStorage.getItem('sernite_theme') || 'light');
  const { user, admin, logoutUser } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('sernite_theme', theme);
  }, [theme]);

  const closeMobile = () => setMobileOpen(false);
  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  return (
    <>
      <header className="navbar">
        <div className="container navbar-inner">
          <Link to="/" className="brand-logo" onClick={closeMobile}>
            <span className="brand-mark">S</span>
            <span className="brand-text">
              <span className="brand-name">SERNITE</span>
              <span className="brand-tagline">Technology Services</span>
            </span>
          </Link>

          <nav aria-label="Main navigation">
            <ul className="nav-links">
              <li className="nav-item">
                <NavLink to="/" end className="nav-link">Home</NavLink>
              </li>

              <li className="nav-item">
                <NavLink to="/services" className="nav-link">
                  Services <ChevronDown size={15} />
                </NavLink>
                <div className="nav-dropdown nav-dropdown-wide">
                  <Link
                    to="/services"
                    className="dropdown-link"
                    style={{ gridColumn: '1 / -1', fontWeight: 700, borderBottom: '1px solid var(--slate-200)', marginBottom: '0.25rem' }}
                  >
                    All Services Directory →
                  </Link>
                  {SERVICES.map((svc) => (
                    <Link key={svc.id} to={svc.route} className="dropdown-link">
                      {svc.title}
                    </Link>
                  ))}
                </div>
              </li>

              <li className="nav-item">
                <NavLink to="/portfolio" className="nav-link">
                  Work <ChevronDown size={15} />
                </NavLink>
                <div className="nav-dropdown">
                  <Link to="/portfolio" className="dropdown-link">Our Portfolio</Link>
                  <Link to="/case-studies" className="dropdown-link">Case Studies</Link>
                  <Link to="/projects" className="dropdown-link">Our Projects</Link>
                  <Link to="/industries" className="dropdown-link">Industries We Serve</Link>
                  <Link to="/testimonials" className="dropdown-link">Client Testimonials</Link>
                </div>
              </li>

              <li className="nav-item">
                <NavLink to="/about" className="nav-link">
                  Company <ChevronDown size={15} />
                </NavLink>
                <div className="nav-dropdown">
                  <Link to="/about" className="dropdown-link">About Us</Link>
                  <Link to="/team" className="dropdown-link">Our Team</Link>
                  <Link to="/careers" className="dropdown-link">Careers / Jobs</Link>
                  <Link to="/blog" className="dropdown-link">Blog & Insights</Link>
                  <Link to="/faq" className="dropdown-link">FAQ</Link>
                </div>
              </li>

              <li className="nav-item">
                <NavLink to="/contact" className="nav-link">Contact</NavLink>
              </li>
            </ul>
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => setSearchOpen(true)}
              aria-label="Quick search (Cmd+K)"
              title="Quick search (⌘K)"
            >
              <Search size={15} />
            </button>

            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
            >
              {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
            </button>

            {admin ? (
              <Link to="/admin" className="btn btn-navy btn-sm">
                <Shield size={15} /> Admin
              </Link>
            ) : (
              <Link to="/admin/login" className="nav-link" title="Administrator Portal" style={{ fontSize: '0.82rem' }}>
                <Shield size={15} /> Admin
              </Link>
            )}

            {user ? (
              <>
                <Link to="/dashboard" className="btn btn-outline btn-sm">
                  <UserIcon size={15} /> {user.name.split(' ')[0]}
                </Link>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => {
                    logoutUser();
                    navigate('/');
                  }}
                  title="Sign out"
                  aria-label="Sign out"
                >
                  <LogOut size={15} />
                </button>
              </>
            ) : (
              <Link to="/login" className="btn btn-outline btn-sm">
                Sign In
              </Link>
            )}

            <Link to="/request-quote" className="btn btn-primary btn-sm">
              Discuss Your Project
            </Link>
          </div>

          <div className="mobile-controls">
            <button
              type="button"
              className="mobile-toggle"
              onClick={() => setSearchOpen(true)}
              aria-label="Open quick search"
            >
              <Search size={20} />
            </button>
            <button
              type="button"
              className="mobile-toggle"
              onClick={toggleTheme}
              aria-label="Toggle color theme"
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button
              type="button"
              className="mobile-toggle"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Responsive Mobile Navigation */}
        <div className={`mobile-menu ${mobileOpen ? 'open' : ''}`}>
          <div className="mobile-nav-group">
            <div className="mobile-nav-title">Core Pages</div>
            <div className="mobile-nav-list">
              <Link to="/" onClick={closeMobile}>Home</Link>
              <Link to="/about" onClick={closeMobile}>About Us</Link>
              <Link to="/services" onClick={closeMobile}>Our Services</Link>
              <Link to="/industries" onClick={closeMobile}>Industries</Link>
              <Link to="/contact" onClick={closeMobile}>Contact Us</Link>
              <Link to="/request-quote" onClick={closeMobile}>Discuss Your Project</Link>
            </div>
          </div>

          <div className="mobile-nav-group">
            <div className="mobile-nav-title">Technology Services</div>
            <div className="mobile-nav-list">
              {SERVICES.map((svc) => (
                <Link key={svc.id} to={svc.route} onClick={closeMobile}>
                  {svc.shortTitle}
                </Link>
              ))}
            </div>
          </div>

          <div className="mobile-nav-group">
            <div className="mobile-nav-title">Work & Resources</div>
            <div className="mobile-nav-list">
              <Link to="/portfolio" onClick={closeMobile}>Portfolio</Link>
              <Link to="/case-studies" onClick={closeMobile}>Case Studies</Link>
              <Link to="/projects" onClick={closeMobile}>Projects</Link>
              <Link to="/team" onClick={closeMobile}>Our Team</Link>
              <Link to="/careers" onClick={closeMobile}>Careers</Link>
              <Link to="/blog" onClick={closeMobile}>Blog</Link>
              <Link to="/testimonials" onClick={closeMobile}>Testimonials</Link>
              <Link to="/faq" onClick={closeMobile}>FAQ</Link>
            </div>
          </div>

          <div className="mobile-nav-group" style={{ marginBottom: 0 }}>
            <div className="mobile-nav-title">Account & Portals</div>
            <div className="mobile-nav-list">
              {user ? (
                <Link to="/dashboard" onClick={closeMobile}>User Dashboard</Link>
              ) : (
                <>
                  <Link to="/login" onClick={closeMobile}>User Login</Link>
                  <Link to="/register" onClick={closeMobile}>Register</Link>
                </>
              )}
              <Link to={admin ? '/admin' : '/admin/login'} onClick={closeMobile}>Admin Dashboard</Link>
              <Link to="/admin/inquiries" onClick={closeMobile}>Manage Inquiries</Link>
            </div>
          </div>
        </div>
      </header>

      <QuickSearch
        open={searchOpen}
        onClose={(mode) => setSearchOpen((prev) => (mode === 'toggle' ? !prev : false))}
      />
    </>
  );
}
