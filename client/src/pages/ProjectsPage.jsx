import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowRight, Shield, Info } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { isIllustrativeProject } from '../data/companyData';

export default function ProjectsPage() {
  const { admin } = useAuth();
  const [projects, setProjects] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadProjects = (q = '') => {
    setLoading(true);
    setError('');
    const param = q ? `?search=${encodeURIComponent(q)}` : '';
    api
      .getProjects(param)
      .then((res) => setProjects(res.projects || []))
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
        description="Search our catalogue of engineering architectures and demonstration projects by technology, industry, or keyword."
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
          <div className="alert alert-info" role="note" style={{ marginBottom: '1.5rem' }}>
            <Info size={18} style={{ flexShrink: 0 }} />
            <span>
              Each project opens its own dedicated technical breakdown page. Demonstration builds are clearly marked <strong>Illustrative Project — Demonstration Portfolio</strong>.
            </span>
          </div>

          <form onSubmit={handleSearch} style={{ display: 'flex', gap: '0.75rem', marginBottom: '2rem', maxWidth: '560px' }}>
            <div style={{ position: 'relative', flex: 1 }}>
              <Search size={17} color="#64748b" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
              <input
                type="text"
                className="form-input"
                style={{ paddingLeft: '2.4rem' }}
                placeholder="Search by project title, technology (e.g. React, AWS, Kotlin)..."
                aria-label="Search projects"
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
              {projects.map((proj) => {
                const illustrative = isIllustrativeProject(proj);
                return (
                  <div className="card card-hover" key={proj._id}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.6rem' }}>
                      <span className="badge">{proj.category}</span>
                      <span style={{ fontSize: '0.78rem', color: 'var(--slate-500)' }}>
                        {illustrative ? 'Illustrative Demo' : proj.industry}
                      </span>
                    </div>
                    <h3 className="card-title" style={{ fontSize: '1.22rem' }}>
                      <Link to={`/case-studies/${proj.slug}`} style={{ color: 'inherit' }}>{proj.title}</Link>
                    </h3>
                    <p className="card-text">{proj.summary}</p>
                    <div className="pill-list" style={{ marginBottom: '1.25rem' }}>
                      {(proj.technologies || []).map((t) => (
                        <span className="tech-pill" key={t}>{t}</span>
                      ))}
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto', paddingTop: '0.85rem', borderTop: '1px solid var(--slate-100)' }}>
                      <Link to={`/case-studies/${proj.slug}`} className="btn btn-navy btn-sm">
                        View Full Details <ArrowRight size={14} />
                      </Link>
                      {proj.relatedServiceSlug && (
                        <Link to={`/services/${proj.relatedServiceSlug}`} className="card-link" style={{ marginTop: 0 }}>
                          Related Service <ArrowRight size={14} />
                        </Link>
                      )}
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
