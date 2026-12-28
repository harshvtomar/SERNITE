import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Info, Clock } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { api } from '../services/api';
import { isIllustrativeProject } from '../data/companyData';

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
        eyebrow="Engineering Case Studies"
        title="Technical Challenges & Reference Architectures"
        description="Explore architectural breakdowns showing how SERNITE designs scalable web, mobile, cloud, AI/ML, and enterprise systems."
        breadcrumbs={[{ label: 'Case Studies' }]}
      />

      <section className="section">
        <div className="container">
          <div className="alert alert-info" role="note" style={{ marginBottom: '2rem' }}>
            <Info size={18} style={{ flexShrink: 0 }} />
            <span>
              Entries labeled <strong>Illustrative Project — Demonstration Portfolio</strong> are engineering blueprints illustrating our technical approach, distinct from completed third-party client engagements.
            </span>
          </div>

          {loading && (
            <div className="spinner-wrap">
              <div className="spinner" />
              <span>Loading case studies...</span>
            </div>
          )}
          {error && <div className="alert alert-error" role="alert">{error}</div>}

          {!loading && !error && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              {studies.map((cs) => {
                const illustrative = isIllustrativeProject(cs);
                return (
                  <article className="card" key={cs._id} style={{ padding: '2.25rem' }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                        <span className="badge">{cs.category}</span>
                        <span className="badge badge-navy">{cs.industry}</span>
                        {illustrative && (
                          <span className="badge" style={{ background: '#fef3c7', color: '#92400e' }}>
                            Illustrative Project — Demonstration Portfolio
                          </span>
                        )}
                      </div>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.84rem', color: 'var(--slate-500)' }}>
                        <Clock size={14} /> {cs.duration || 'Reference Architecture'}
                      </span>
                    </div>

                    <h2 style={{ fontSize: '1.6rem', marginBottom: '0.75rem' }}>
                      <Link to={`/case-studies/${cs.slug}`} style={{ color: 'inherit' }}>{cs.title}</Link>
                    </h2>
                    <p style={{ fontSize: '1rem', color: 'var(--slate-600)', marginBottom: '1.5rem' }}>{cs.summary}</p>

                    <div className="grid grid-2" style={{ gap: '1.5rem', marginBottom: '1.5rem' }}>
                      <div>
                        <h3 style={{ fontSize: '1rem', marginBottom: '0.6rem' }}>Key Deliverables</h3>
                        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                          {(cs.deliverables || []).slice(0, 4).map((d, i) => (
                            <li key={i} style={{ display: 'flex', gap: '0.5rem', fontSize: '0.9rem' }}>
                              <CheckCircle2 size={16} color="#0d9488" style={{ flexShrink: 0, marginTop: '3px' }} />
                              <span>{d}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h3 style={{ fontSize: '1rem', marginBottom: '0.6rem' }}>
                          {illustrative ? 'Target Capabilities' : 'Verified Outcomes'}
                        </h3>
                        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                          {(cs.outcomes || []).slice(0, 3).map((o, i) => (
                            <li key={i} style={{ display: 'flex', gap: '0.5rem', fontSize: '0.9rem' }}>
                              <CheckCircle2 size={16} color="#059669" style={{ flexShrink: 0, marginTop: '3px' }} />
                              <span>{o}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', paddingTop: '1.25rem', borderTop: '1px solid var(--slate-200)' }}>
                      <div className="pill-list">
                        {(cs.technologies || []).map((t) => (
                          <span className="tech-pill" key={t}>{t}</span>
                        ))}
                      </div>
                      <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
                        <Link to={`/case-studies/${cs.slug}`} className="btn btn-navy btn-sm">
                          Open Full Case Study <ArrowRight size={14} />
                        </Link>
                        <Link to={`/request-quote?service=${encodeURIComponent(cs.category)}`} className="btn btn-primary btn-sm">
                          Build Something Similar
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
