import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, Quote, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { api } from '../services/api';

export default function TestimonialsPage() {
  const [testimonials, setTestimonials] = useState([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .getTestimonials()
      .then((res) => setTestimonials(res.testimonials || []))
      .catch((err) => setError(err.message || 'Unable to load testimonials.'))
      .finally(() => setLoading(false));
  }, []);

  const next = () => setActiveIndex((i) => (testimonials.length ? (i + 1) % testimonials.length : 0));
  const prev = () => setActiveIndex((i) => (testimonials.length ? (i - 1 + testimonials.length) % testimonials.length : 0));

  return (
    <>
      <PageHeader
        eyebrow="Client Testimonials"
        title="Verified Client Experiences & Feedback"
        description="Hear directly from CTOs, VPs of Product, and operations leaders who partnered with Sernite to launch and modernize mission-critical software."
        breadcrumbs={[{ label: 'Testimonials' }]}
      />

      <section className="section">
        <div className="container">
          {error && <div className="alert alert-error" role="alert">{error}</div>}
          {loading ? (
            <div className="spinner-wrap"><div className="spinner" /><span>Loading testimonials...</span></div>
          ) : (
            <>
              {/* Spotlight Carousel */}
              {testimonials.length > 0 && (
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
              )}

              {/* All Testimonial Cards */}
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
                    <div style={{ marginTop: 'auto', paddingTop: '0.85rem', borderTop: '1px solid #f1f5f9' }}>
                      <div style={{ fontWeight: 700, color: '#0f243e' }}>{t.clientName}</div>
                      <div style={{ fontSize: '0.82rem', color: '#64748b' }}>
                        {t.role}, {t.company}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="cta-banner" style={{ marginTop: '3.5rem' }}>
                <div>
                  <h2>Ready to Write Your Own Success Story?</h2>
                  <p>Let’s discuss how Sernite can accelerate your product roadmap or infrastructure modernization.</p>
                </div>
                <Link to="/request-quote" className="btn btn-primary">
                  Request a Quote <ArrowRight size={16} />
                </Link>
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
