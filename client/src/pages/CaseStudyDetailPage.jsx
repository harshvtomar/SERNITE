import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Layers,
  Info,
  Target,
  Cpu,
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { api } from '../services/api';
import { isIllustrativeProject } from '../data/companyData';

export default function CaseStudyDetailPage() {
  const { slug } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    setNotFound(false);
    setError('');

    api
      .getProjectBySlug(slug)
      .then((res) => {
        if (!active) return;
        const proj = res.project || null;
        if (!proj) {
          setNotFound(true);
          return;
        }
        setProject(proj);
        document.title = `${proj.title} | SERNITE Case Studies`;
        const descEl = document.querySelector('meta[name="description"]');
        if (descEl && proj.summary) descEl.setAttribute('content', proj.summary);
      })
      .catch((err) => {
        if (!active) return;
        if (err.status === 404) {
          setNotFound(true);
        } else {
          setError(err.message || 'Unable to load project details.');
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <section className="section">
        <div className="container">
          <div className="spinner-wrap" style={{ minHeight: '45vh' }}>
            <div className="spinner" />
            <span>Loading project details...</span>
          </div>
        </div>
      </section>
    );
  }

  if (notFound) {
    return (
      <section className="section">
        <div className="container" style={{ textAlign: 'center', maxWidth: '560px' }}>
          <div className="eyebrow">404 · Project Not Found</div>
          <h1 className="section-title">Case Study Not Found</h1>
          <p style={{ marginBottom: '1.5rem', color: 'var(--slate-600)' }}>
            We couldn’t find a published project matching <code>{slug}</code>. Browse our full portfolio or case studies below.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
            <Link to="/case-studies" className="btn btn-primary">All Case Studies</Link>
            <Link to="/portfolio" className="btn btn-outline">Our Portfolio</Link>
          </div>
        </div>
      </section>
    );
  }

  if (error || !project) {
    return (
      <section className="section">
        <div className="container" style={{ maxWidth: '640px' }}>
          <div className="alert alert-error" role="alert">{error || 'Unable to load this project.'}</div>
          <Link to="/portfolio" className="btn btn-outline btn-sm" style={{ marginTop: '1rem' }}>
            <ArrowLeft size={15} /> Back to Portfolio
          </Link>
        </div>
      </section>
    );
  }

  const illustrative = isIllustrativeProject(project);
  const statusLabel = project.status || (illustrative ? 'Illustrative Demo' : 'Completed');

  return (
    <>
      <PageHeader
        eyebrow={illustrative ? 'Illustrative Project — Demonstration Portfolio' : 'Verified Case Study'}
        title={project.title}
        description={project.summary}
        breadcrumbs={[
          { label: 'Case Studies', to: '/case-studies' },
          { label: project.title },
        ]}
        actions={
          <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
            <Link to={`/request-quote?service=${encodeURIComponent(project.category)}`} className="btn btn-primary btn-sm">
              Discuss a Similar Build <ArrowRight size={15} />
            </Link>
            <Link to="/case-studies" className="btn btn-outline-light btn-sm">
              <ArrowLeft size={15} /> All Case Studies
            </Link>
          </div>
        }
      />

      <section className="section">
        <div className="container" style={{ maxWidth: '980px' }}>
          {illustrative && (
            <div className="alert alert-info" role="note" style={{ marginBottom: '2rem' }}>
              <Info size={18} style={{ flexShrink: 0 }} />
              <span>
                <strong>Illustrative Project — Demonstration Portfolio:</strong> This architecture showcase demonstrates SERNITE’s technical capabilities and design patterns rather than a verified third-party client engagement.
              </span>
            </div>
          )}

          {/* Metadata Strip */}
          <div
            className="card"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '1.5rem',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '2rem',
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}>
              <span className="badge">{project.category}</span>
              <span className="badge badge-navy">{project.industry}</span>
              <span className="badge" style={{ background: illustrative ? '#fef3c7' : '#dcfce7', color: illustrative ? '#92400e' : '#166534' }}>
                {statusLabel}
              </span>
            </div>
            <div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap', fontSize: '0.88rem', color: 'var(--slate-600)' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                <Clock size={15} /> {project.duration || 'Reference Architecture'}
              </span>
              {!illustrative && project.client && (
                <span>
                  Client: <strong>{project.client}</strong>
                </span>
              )}
            </div>
          </div>

          {project.imageUrl && (
            <div style={{ marginBottom: '2rem', borderRadius: '14px', overflow: 'hidden', border: '1px solid var(--slate-200)' }}>
              <img
                src={project.imageUrl}
                alt={`${project.title} screenshot`}
                loading="lazy"
                style={{ width: '100%', height: 'auto', display: 'block' }}
              />
            </div>
          )}

          {/* Problem & Solution */}
          <div className="grid grid-2" style={{ gap: '1.5rem', marginBottom: '2rem' }}>
            <div className="card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.6rem' }}>
                <Target size={18} color="#0d9488" />
                <h2 style={{ fontSize: '1.15rem', marginBottom: 0 }}>Technical Challenge</h2>
              </div>
              <p style={{ fontSize: '0.94rem', color: 'var(--slate-600)', marginBottom: 0 }}>
                {project.challenge || 'Detailed architectural problem statement available on request.'}
              </p>
            </div>

            <div className="card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.6rem' }}>
                <Layers size={18} color="#0d9488" />
                <h2 style={{ fontSize: '1.15rem', marginBottom: 0 }}>Implemented / Proposed Solution</h2>
              </div>
              <p style={{ fontSize: '0.94rem', color: 'var(--slate-600)', marginBottom: 0 }}>
                {project.solution || project.summary}
              </p>
            </div>
          </div>

          {project.architecture && (
            <div className="card" style={{ marginBottom: '2rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.6rem' }}>
                <Cpu size={18} color="#0d9488" />
                <h2 style={{ fontSize: '1.15rem', marginBottom: 0 }}>System Architecture</h2>
              </div>
              <p style={{ fontSize: '0.94rem', color: 'var(--slate-600)', marginBottom: 0 }}>
                {project.architecture}
              </p>
            </div>
          )}

          {/* Deliverables & Outcomes */}
          <div className="grid grid-2" style={{ gap: '1.5rem', marginBottom: '2rem' }}>
            <div className="card">
              <h2 style={{ fontSize: '1.12rem', marginBottom: '0.85rem' }}>Key Deliverables</h2>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                {(project.deliverables || []).map((item, i) => (
                  <li key={i} style={{ display: 'flex', gap: '0.5rem', fontSize: '0.92rem' }}>
                    <CheckCircle2 size={16} color="#0d9488" style={{ flexShrink: 0, marginTop: '3px' }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card">
              <h2 style={{ fontSize: '1.12rem', marginBottom: '0.85rem' }}>
                {illustrative ? 'Target Engineering Capabilities' : 'Verified Outcomes'}
              </h2>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                {(project.outcomes || []).map((item, i) => (
                  <li key={i} style={{ display: 'flex', gap: '0.5rem', fontSize: '0.92rem' }}>
                    <CheckCircle2 size={16} color="#059669" style={{ flexShrink: 0, marginTop: '3px' }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Technology Stack */}
          <div className="card" style={{ marginBottom: '2.5rem' }}>
            <h2 style={{ fontSize: '1.12rem', marginBottom: '0.85rem' }}>Technology Stack</h2>
            <div className="pill-list">
              {(project.technologies || []).map((tech) => (
                <span className="tech-pill" key={tech}>{tech}</span>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="cta-banner">
            <div>
              <h2>Need a Similar Architecture for Your Team?</h2>
              <p>Share your requirements and our engineers will outline a tailored implementation plan.</p>
            </div>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              {project.relatedServiceSlug && (
                <Link to={`/services/${project.relatedServiceSlug}`} className="btn btn-outline-light">
                  Related Service
                </Link>
              )}
              <Link to={`/request-quote?service=${encodeURIComponent(project.category)}`} className="btn btn-primary">
                Request a Quote <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
