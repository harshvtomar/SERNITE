import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, Quote, ChevronLeft, ChevronRight, ArrowRight, MessageSquare } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { api } from '../services/api';
import { SYNTHETIC_CLIENT_NAMES } from '../data/companyData';

export default function TestimonialsPage() {
  const [testimonials, setTestimonials] = useState([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .getTestimonials()
      .then((res) => {
        // Defensively exclude known synthetic demo organizations so fabricated reviews never appear publicly
        const authentic = (res.testimonials || []).filter(
          (t) => t.approved !== false && !SYNTHETIC_CLIENT_NAMES.has(t.company)
        );
        setTestimonials(authentic);
      })
      .catch((err) => setError(err.message || 'Unable to load testimonials.'))
      .finally(() => setLoading(false));
  }, []);

  const next = () => setActiveIndex((i) => (testimonials.length ? (i + 1) % testimonials.length : 0));
  const prev = () => setActiveIndex((i) => (testimonials.length ? (i - 1 + testimonials.length) % testimonials.length : 0));

  return (
    <>
      <PageHeader
        eyebrow="Client Testimonials"
        title="Client Feedback & Engagement Reviews"
        description="SERNITE publishes only verified feedback from completed client engagements—never fabricated quotes or synthetic ratings."
        breadcrumbs={[{ label: 'Testimonials' }]}
      />

      <section className="section">
        <div className="container">
          {error && <div className="alert alert-error" role="alert">{error}</div>}
          {loading ? (
            <div className="spinner-wrap"><div className="spinner" /><span>Loading testimonials...</span></div>
          ) : testimonials.length === 0 ? (
            <div className="card" style={{ textAlign: 'center', padding: '3rem 2rem', maxWidth: '720px', margin: '0 auto' }}>
              <div className="card-icon" style={{ margin: '0 auto 1rem' }}>
                <MessageSquare size={24} />
              </div>
              <h2 style={{ fontSize: '1.45rem', marginBottom: '0.75rem' }}>
                Verified Client Testimonials Coming Soon
              </h2>
              <p style={{ color: 'var(--slate-600)', marginBottom: '1.5rem' }}>
                We do not display synthetic or unverified testimonials. Authentic client reviews are published here once verified and approved through the SERNITE Admin Portal. In the meantime, explore our technical architectures and demonstration portfolio.
              </p>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                <Link to="/portfolio" className="btn btn-primary">
                  Explore Demonstration Portfolio <ArrowRight size={16} />
                </Link>
                <Link to="/request-quote" className="btn btn-outline">
                  Request a Quote
                </Link>
              </div>
            </div>
          ) : (
            <>
              <div
                className="card"
                style={{
                  background: 'linear-gradient(135deg, #0f243e, #163254)',
                  color: '#fff',
                  padding: '2.5rem',
                  marginBottom: '3rem',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                  <Quote size={34} color="#14b8a6" />
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button type="button" className="btn btn-outline-light btn-sm" onClick={prev} aria-label="Previous testimonial">
                      <ChevronLeft size={16} />
                    </button>
                    <button type="button" className="btn btn-outline-light btn-sm" onClick={next} aria-label="Next testimonial">
                      <ChevronRight size={16} />
                    </button>
                  </div>
                </div>
                <p style={{ fontSize: '1.25rem', lineHeight: 1.6, marginBottom: '1.5rem', maxWidth: '880px' }}>
                  “{testimonials[activeIndex].quote}”
                </p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '1.05rem' }}>{testimonials[activeIndex].clientName}</div>
                    <div style={{ fontSize: '0.88rem', color: '#94a3b8' }}>
                      {testimonials[activeIndex].role} · {testimonials[activeIndex].company}
                    </div>
                  </div>
                  <span className="badge" style={{ background: 'rgba(20,184,166,0.2)', color: '#5eead4' }}>
                    {testimonials[activeIndex].serviceUsed}
                  </span>
                </div>
              </div>

              <div className="grid grid-3">
                {testimonials.map((t) => (
                  <div className="card card-hover" key={t._id}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
                      <div style={{ display: 'flex', gap: '0.2rem' }}>
                        {Array.from({ length: t.rating || 5 }).map((_, i) => (
                          <Star key={i} size={15} fill="#0d9488" color="#0d9488" />
                        ))}
                      </div>
                      <span className="badge">{t.serviceUsed}</span>
                    </div>
                    <p className="card-text">“{t.quote}”</p>
                    <div style={{ marginTop: 'auto', paddingTop: '0.85rem', borderTop: '1px solid var(--slate-100)' }}>
                      <div style={{ fontWeight: 700 }}>{t.clientName}</div>
                      <div style={{ fontSize: '0.82rem', color: 'var(--slate-500)' }}>
                        {t.role}, {t.company}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          <div className="cta-banner" style={{ marginTop: '3.5rem' }}>
            <div>
              <h2>Ready to Discuss Your Software Roadmap?</h2>
              <p>Let’s review how SERNITE can help architect, build, or modernize your next digital product.</p>
            </div>
            <Link to="/request-quote" className="btn btn-primary">
              Request a Quote <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
