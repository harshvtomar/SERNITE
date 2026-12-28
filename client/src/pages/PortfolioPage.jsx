import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, FolderKanban } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { api } from '../services/api';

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
        title="Production Platforms Built for Real Business Growth"
        description="Explore representative web, mobile, cloud, AI/ML, e-commerce, and enterprise CRM/ERP work delivered by Sernite—managed dynamically through our backend."
        breadcrumbs={[{ label: 'Our Portfolio' }]}
        actions={
          <Link to="/case-studies" className="btn btn-primary">
            Read Detailed Case Studies <ArrowRight size={16} />
          </Link>
        }
      />

      <section className="section">
        <div className="container">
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

          {error && <div className="alert alert-error">{error}</div>}

          {!loading && !error && (
            <div className="grid grid-3">
              {projects.map((proj) => (
                <div className="card card-hover" key={proj._id}>
                  <div className="visual-banner">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span className="badge" style={{ background: 'rgba(255,255,255,0.2)', color: '#fff' }}>
                        {proj.category}
                      </span>
                      <FolderKanban size={18} color="#99f6e4" />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.78rem', color: '#cbd5e1' }}>{proj.industry}</div>
                      <div style={{ fontWeight: 700, fontSize: '1rem' }}>{proj.client}</div>
                    </div>
                  </div>

                  <h3 className="card-title">{proj.title}</h3>
                  <p className="card-text">{proj.summary}</p>

                  {proj.highlights?.length > 0 && (
                    <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.35rem', marginBottom: '1rem' }}>
                      {proj.highlights.slice(0, 3).map((h, i) => (
                        <li key={i} style={{ display: 'flex', gap: '0.45rem', fontSize: '0.84rem', color: '#334155' }}>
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

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto', paddingTop: '0.85rem', borderTop: '1px solid #f1f5f9' }}>
                    <Link to={`/projects?highlight=${proj.slug}`} className="card-link" style={{ marginTop: 0 }}>
                      Project Details <ArrowRight size={14} />
                    </Link>
                    {proj.isCaseStudy && (
                      <Link to="/case-studies" className="badge">Case Study</Link>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
