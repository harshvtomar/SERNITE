import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ArrowRight } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { FAQ_CATEGORIES } from '../data/companyData';

export default function FAQPage() {
  const [openKey, setOpenKey] = useState('0-0');

  const toggle = (key) => setOpenKey((prev) => (prev === key ? null : key));

  return (
    <>
      <PageHeader
        eyebrow="Frequently Asked Questions"
        title="Clear Answers About Working With Sernite"
        description="Everything you need to know about our technology services, engagement models, delivery timelines, IP ownership, and post-launch support."
        breadcrumbs={[{ label: 'FAQ' }]}
      />

      <section className="section">
        <div className="container" style={{ maxWidth: '880px' }}>
          {FAQ_CATEGORIES.map((group, gIdx) => (
            <div key={group.category} style={{ marginBottom: '2.5rem' }}>
              <h2 style={{ fontSize: '1.35rem', marginBottom: '1rem', color: '#0f243e' }}>{group.category}</h2>
              {group.items.map((item, iIdx) => {
                const key = `${gIdx}-${iIdx}`;
                const isOpen = openKey === key;
                return (
                  <div className="accordion-item" key={key}>
                    <button
                      type="button"
                      className="accordion-trigger"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${key}`}
                      onClick={() => toggle(key)}
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        size={18}
                        color="#0d9488"
                        style={{
                          flexShrink: 0,
                          transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                          transition: 'transform 0.2s ease',
                        }}
                      />
                    </button>
                    {isOpen && (
                      <div id={`faq-panel-${key}`} className="accordion-body">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ))}

          <div className="cta-banner" style={{ marginTop: '2.5rem' }}>
            <div>
              <h2>Still Have Questions?</h2>
              <p>Reach out to our team directly or request a tailored project consultation with our architects.</p>
            </div>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <Link to="/contact" className="btn btn-primary">Contact Us <ArrowRight size={16} /></Link>
              <Link to="/request-quote" className="btn btn-outline-light">Request a Quote</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
