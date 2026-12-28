import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, ArrowRight } from 'lucide-react';
import { SERVICES } from '../data/servicesData';

const STATIC_DIRECTORY = [
  { title: 'Home Page', route: '/', group: 'Core' },
  { title: 'About Us', route: '/about', group: 'Company' },
  { title: 'Our Services Directory', route: '/services', group: 'Services' },
  { title: 'Industries We Serve', route: '/industries', group: 'Work' },
  { title: 'Contact Us', route: '/contact', group: 'Conversion' },
  { title: 'Request a Quote', route: '/request-quote', group: 'Conversion' },
  { title: 'Our Portfolio', route: '/portfolio', group: 'Work' },
  { title: 'Case Studies', route: '/case-studies', group: 'Work' },
  { title: 'Our Projects', route: '/projects', group: 'Work' },
  { title: 'Our Team', route: '/team', group: 'Company' },
  { title: 'Careers / Job Opportunities', route: '/careers', group: 'Company' },
  { title: 'Blog & Engineering Insights', route: '/blog', group: 'Resources' },
  { title: 'Client Testimonials', route: '/testimonials', group: 'Work' },
  { title: 'Frequently Asked Questions (FAQ)', route: '/faq', group: 'Resources' },
  { title: 'User Registration', route: '/register', group: 'Account' },
  { title: 'User Login', route: '/login', group: 'Account' },
  { title: 'User Dashboard', route: '/dashboard', group: 'Account' },
  { title: 'Admin Dashboard', route: '/admin', group: 'Admin' },
  { title: 'Manage Contact Inquiries', route: '/admin/inquiries', group: 'Admin' },
  ...SERVICES.map((s) => ({
    title: s.title,
    route: s.route,
    group: 'Technology Service',
    keywords: s.technologies.join(' '),
  })),
];

export default function QuickSearch({ open, onClose }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (open) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (open) onClose();
        else onClose('toggle');
      } else if (e.key === 'Escape' && open) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return STATIC_DIRECTORY.slice(0, 10);
    return STATIC_DIRECTORY.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        (item.keywords && item.keywords.toLowerCase().includes(q))
    ).slice(0, 12);
  }, [query]);

  if (!open) return null;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Quick site search" onClick={() => onClose()}>
      <div className="modal-content" style={{ maxWidth: '580px', padding: '1.25rem' }} onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', paddingBottom: '0.85rem', borderBottom: '1px solid var(--slate-200)' }}>
          <Search size={18} color="#0d9488" />
          <input
            ref={inputRef}
            type="text"
            className="form-input"
            style={{ border: 'none', boxShadow: 'none', padding: '0.35rem 0' }}
            placeholder="Jump to any page, service, or technology (e.g. Cloud, Mobile, Quote)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search pages and services"
          />
          <button type="button" className="btn btn-outline btn-sm" onClick={() => onClose()} aria-label="Close search">
            <X size={15} />
          </button>
        </div>

        <div style={{ marginTop: '0.85rem', maxHeight: '360px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
          {matches.length === 0 ? (
            <div style={{ padding: '1.5rem', textAlign: 'center', color: 'var(--slate-500)', fontSize: '0.92rem' }}>
              No pages matched “{query}”.
            </div>
          ) : (
            matches.map((item) => (
              <button
                key={item.route}
                type="button"
                className="quick-search-item"
                onClick={() => {
                  navigate(item.route);
                  onClose();
                }}
              >
                <div>
                  <div style={{ fontWeight: 600, color: 'var(--navy-900)', textAlign: 'left' }}>{item.title}</div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--slate-500)', textAlign: 'left' }}>
                    {item.group} · {item.route}
                  </div>
                </div>
                <ArrowRight size={15} color="#0d9488" />
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
