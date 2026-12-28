import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, FolderKanban, Info } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { api } from '../services/api';
import { isIllustrativeProject } from '../data/companyData';

export default function PortfolioPage() {
  const [projects, setProjects] = useState([]);
  const [categories, setCategories] = useState([]);
  const [activeCat, setActiveCat] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    const query = activeCat !== 'All' ? `?category=${encodeURIComponent(activeCat)}` : '';
    api
      .getProjects(query)
      .then((res) => {
        setProjects(res.projects || []);
        if (categories.length === 0 && res.categories) setCategories(res.categories);
        setError('');
      })
      .catch((err) => setError(err.message || 'Unable to load portfolio items.'))
      .finally(() => setLoading(false));
  }, [activeCat]);

  return (
    <>
      <PageHeader
        eyebrow="Our Portfolio"
        title="Engineering Portfolio & Reference Architectures"
        description="Explore web, mobile, cloud, AI/ML, e-commerce, and custom CRM/ERP architectures built to demonstrate SERNITE’s full-stack capabilities."
        breadcrumbs={[{ label: 'Our Portfolio' }]}
        actions={
          <Link to="/case-studies" className="btn btn-primary">
            Read Detailed Case Studies <ArrowRight size={16} />
          </Link>
        }
      />

      <section className="section">
        <div className="container">
          <div className="alert alert-info" role="note" style={{ marginBottom: '1.75rem' }}>
            <Info size={18} style={{ flexShrink: 0 }} />
            <span>
              Projects marked <strong>Illustrative Project — Demonstration Portfolio</strong> are reference builds showcasing SERNITE’s architecture and engineering practices.
            </span>
          </div>

          <div className="tab-bar" role="tablist" aria-label="Filter portfolio by category">
            {['All', ...categories].map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCat === cat}
                className={`tab-btn ${activeCat === cat ? 'active' : ''}`}
                onClick={() => setActiveCat(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {loading && (
            <div className="spinner-wrap">
              <div className="spinner" />
              <span>Loading portfolio...</span>
            </div>
          )}

          {error && <div className="alert alert-error" role="alert">{error}</div>}

          {!loading && !error && (
            <div className="grid grid-3">
              {projects.map((proj) => {
                const illustrative = isIllustrativeProject(proj);
                return (
                  <div className="card card-hover" key={proj._id}>
                    <div className="visual-banner">
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                        <span className="badge" style={{ background: 'rgba(255,255,255,0.2)', color: '#fff' }}>
                          {proj.category}
                        </span>
                        <FolderKanban size={18} color="#99f6e4" />
                      </div>
                      <div>
                        <div style={{ fontSize: '0.76rem', color: '#cbd5e1' }}>{proj.industry}</div>
                        <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>
                          {illustrative ? 'Illustrative Project — Demonstration Portfolio' : proj.client}
                        </div>
                      </div>
                    </div>

                    <h3 className="card-title">{proj.title}</h3>
                    <p className="card-text">{proj.summary}</p>

                    {proj.highlights?.length > 0 && (
                      <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.35rem', marginBottom: '1rem' }}>
                        {proj.highlights.slice(0, 3).map((h, i) => (
                          <li key={i} style={{ display: 'flex', gap: '0.45rem', fontSize: '0.84rem', color: 'var(--slate-600)' }}>
                            <CheckCircle2 size={14} color="#0d9488" style={{ flexShrink: 0, marginTop: '3px' }} />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className="pill-list" style={{ marginBottom: '1rem' }}>
                      {(proj.technologies || []).slice(0, 4).map((t) => (
                        <span className="tech-pill" key={t}>{t}</span>
                      ))}
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto', paddingTop: '0.85rem', borderTop: '1px solid var(--slate-100)' }}>
                      <Link to={`/case-studies/${proj.slug}`} className="card-link" style={{ marginTop: 0 }}>
                        View Case Study <ArrowRight size={14} />
                      </Link>
                      <span className="badge">{proj.status || (illustrative ? 'Illustrative Demo' : 'Completed')}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
