import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, TrendingUp, Clock } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { api } from '../services/api';

export default function CaseStudiesPage() {
  const [studies, setStudies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .getProjects('?isCaseStudy=true')
      .then((res) => setStudies(res.projects || []))
      .catch((err) => setError(err.message || 'Failed to load case studies.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <PageHeader
        eyebrow="Client Case Studies"
        title="Challenges Solved & Measurable Outcomes"
        description="In-depth accounts of how Sernite partnered with client teams to overcome architectural bottlenecks, modernize infrastructure, and accelerate revenue."
        breadcrumbs={[{ label: 'Case Studies' }]}
      />

      <section className="section">
        <div className="container">
          {loading && (
            <div className="spinner-wrap">
              <div className="spinner" />
              <span>Loading case studies...</span>
            </div>
          )}
          {error && <div className="alert alert-error">{error}</div>}

          {!loading && !error && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              {studies.map((cs) => (
                <article className="card" key={cs._id} style={{ padding: '2.25rem' }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                      <span className="badge">{cs.category}</span>
                      <span className="badge badge-navy">{cs.industry}</span>
                    </div>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.84rem', color: '#64748b' }}>
                      <Clock size={14} /> Delivery: {cs.duration || '12 Weeks'} · Client: <strong>{cs.client}</strong>
                    </span>
                  </div>

                  <h2 style={{ fontSize: '1.65rem', marginBottom: '0.75rem' }}>{cs.title}</h2>
                  <p style={{ fontSize: '1.02rem', color: '#334155', marginBottom: '1.5rem' }}>{cs.summary}</p>

                  <div className="grid grid-2" style={{ gap: '1.5rem', marginBottom: '1.5rem' }}>
                    <div style={{ background: '#f8fafc', padding: '1.25rem', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
                      <h4 style={{ marginBottom: '0.45rem', color: '#0f243e' }}>Business Challenge</h4>
                      <p style={{ fontSize: '0.92rem', color: '#475569' }}>{cs.challenge}</p>
                    </div>
                    <div style={{ background: '#f0fafa', padding: '1.25rem', borderRadius: '10px', border: '1px solid #99f6e4' }}>
                      <h4 style={{ marginBottom: '0.45rem', color: '#0f243e' }}>Proposed Solution & Architecture</h4>
                      <p style={{ fontSize: '0.92rem', color: '#334155' }}>{cs.solution}</p>
                    </div>
                  </div>

                  <div className="grid grid-2" style={{ gap: '1.5rem', marginBottom: '1.5rem' }}>
                    <div>
                      <h4 style={{ marginBottom: '0.6rem' }}>Key Deliverables</h4>
                      <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                        {(cs.deliverables || []).map((d, i) => (
                          <li key={i} style={{ display: 'flex', gap: '0.5rem', fontSize: '0.9rem' }}>
                            <CheckCircle2 size={16} color="#0d9488" style={{ flexShrink: 0, marginTop: '3px' }} />
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 style={{ marginBottom: '0.6rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                        <TrendingUp size={17} color="#0d9488" /> Verified Outcomes
                      </h4>
                      <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                        {(cs.outcomes || []).map((o, i) => (
                          <li key={i} style={{ display: 'flex', gap: '0.5rem', fontSize: '0.9rem', fontWeight: 600, color: '#0f243e' }}>
                            <CheckCircle2 size={16} color="#059669" style={{ flexShrink: 0, marginTop: '3px' }} />
                            <span>{o}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', paddingTop: '1.25rem', borderTop: '1px solid #e2e8f0' }}>
                    <div className="pill-list">
                      {(cs.technologies || []).map((t) => (
                        <span className="tech-pill" key={t}>{t}</span>
                      ))}
                    </div>
                    <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
                      {cs.relatedServiceSlug && (
                        <Link to={`/services/${cs.relatedServiceSlug}`} className="btn btn-outline btn-sm">
                          Related Service
                        </Link>
                      )}
                      <Link to={`/request-quote?service=${encodeURIComponent(cs.category)}`} className="btn btn-primary btn-sm">
                        Build Something Similar <ArrowRight size={14} />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
