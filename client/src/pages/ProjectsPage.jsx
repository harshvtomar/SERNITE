import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, X, ArrowRight, CheckCircle2, Shield } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function ProjectsPage() {
  const { admin } = useAuth();
  const [searchParams] = useSearchParams();
  const [projects, setProjects] = useState([]);
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadProjects = (q = '') => {
    setLoading(true);
    setError('');
    const param = q ? `?search=${encodeURIComponent(q)}` : '';
    api
      .getProjects(param)
      .then((res) => {
        const list = res.projects || [];
        setProjects(list);
        const highlight = searchParams.get('highlight');
        if (highlight) {
          const match = list.find((p) => p.slug === highlight);
          if (match) setSelected(match);
        }
      })
      .catch((err) => setError(err.message || 'Unable to load projects.'))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadProjects();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    loadProjects(search);
  };

  return (
    <>
      <PageHeader
        eyebrow="Our Projects"
        title="Project Directory & Technical Showcase"
        description="Search our full catalogue of client engineering projects by technology, industry, or keyword. Authorized administrators can create, edit, and remove project records."
        breadcrumbs={[{ label: 'Our Projects' }]}
        actions={
          admin && (
            <Link to="/admin?tab=projects" className="btn btn-primary btn-sm">
              <Shield size={15} /> Manage Projects in Admin
            </Link>
          )
        }
      />

      <section className="section">
        <div className="container">
          <form onSubmit={handleSearch} style={{ display: 'flex', gap: '0.75rem', marginBottom: '2rem', maxWidth: '560px' }}>
            <div style={{ position: 'relative', flex: 1 }}>
              <Search size={17} color="#64748b" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
              <input
                type="text"
                className="form-input"
                style={{ paddingLeft: '2.4rem' }}
                placeholder="Search by project title, technology (e.g. React, AWS, Kotlin)..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <button type="submit" className="btn btn-navy">Search</button>
          </form>

          {error && <div className="alert alert-error" role="alert">{error}</div>}
          {loading ? (
            <div className="spinner-wrap"><div className="spinner" /><span>Loading projects...</span></div>
          ) : projects.length === 0 ? (
            <div className="alert alert-info">No projects matched your search query.</div>
          ) : (
            <div className="grid grid-2">
              {projects.map((proj) => (
                <div className="card card-hover" key={proj._id}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.6rem' }}>
                    <span className="badge">{proj.category}</span>
                    <span style={{ fontSize: '0.8rem', color: '#64748b' }}>{proj.industry} · {proj.duration}</span>
                  </div>
                  <h3 className="card-title" style={{ fontSize: '1.22rem' }}>{proj.title}</h3>
                  <p className="card-text">{proj.summary}</p>
                  <div className="pill-list" style={{ marginBottom: '1.25rem' }}>
                    {(proj.technologies || []).map((t) => (
                      <span className="tech-pill" key={t}>{t}</span>
                    ))}
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto', paddingTop: '0.85rem', borderTop: '1px solid #f1f5f9' }}>
                    <button type="button" className="btn btn-navy btn-sm" onClick={() => setSelected(proj)}>
                      View Full Details
                    </button>
                    {proj.relatedServiceSlug && (
                      <Link to={`/services/${proj.relatedServiceSlug}`} className="card-link" style={{ marginTop: 0 }}>
                        Related Service <ArrowRight size={14} />
                      </Link>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {selected && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" onClick={() => setSelected(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', marginBottom: '1rem' }}>
              <div>
                <span className="badge" style={{ marginBottom: '0.5rem' }}>{selected.category}</span>
                <h2>{selected.title}</h2>
                <p style={{ fontSize: '0.86rem', color: '#64748b' }}>
                  Client: {selected.client} · Industry: {selected.industry} · Timeline: {selected.duration}
                </p>
              </div>
              <button type="button" className="btn btn-outline btn-sm" onClick={() => setSelected(null)} aria-label="Close modal">
                <X size={16} />
              </button>
            </div>

            <p style={{ marginBottom: '1.25rem' }}>{selected.summary}</p>
            {selected.challenge && (
              <div style={{ marginBottom: '1rem' }}>
                <h4>Challenge</h4>
                <p style={{ fontSize: '0.92rem', color: '#475569' }}>{selected.challenge}</p>
              </div>
            )}
            {selected.solution && (
              <div style={{ marginBottom: '1rem' }}>
                <h4>Solution</h4>
                <p style={{ fontSize: '0.92rem', color: '#475569' }}>{selected.solution}</p>
              </div>
            )}
            {selected.outcomes?.length > 0 && (
              <div style={{ marginBottom: '1.25rem' }}>
                <h4 style={{ marginBottom: '0.45rem' }}>Key Outcomes</h4>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                  {selected.outcomes.map((o, i) => (
                    <li key={i} style={{ display: 'flex', gap: '0.45rem', fontSize: '0.9rem' }}>
                      <CheckCircle2 size={16} color="#0d9488" style={{ flexShrink: 0, marginTop: '3px' }} />
                      <span>{o}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', paddingTop: '1rem', borderTop: '1px solid #e2e8f0' }}>
              <Link to={`/request-quote?service=${encodeURIComponent(selected.category)}`} className="btn btn-primary btn-sm">
                Request Similar Project
              </Link>
              {selected.isCaseStudy && (
                <Link to="/case-studies" className="btn btn-outline btn-sm">Open Full Case Study</Link>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
