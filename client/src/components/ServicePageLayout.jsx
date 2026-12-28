import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Layers, ShieldCheck, Sparkles } from 'lucide-react';
import PageHeader from './PageHeader';
import ServiceIcon from './ServiceIcon';
import { SERVICE_BY_ID } from '../data/servicesData';
import { api } from '../services/api';

export default function ServicePageLayout({ serviceId, extraBanner }) {
  const service = SERVICE_BY_ID[serviceId];
  const [relatedProjects, setRelatedProjects] = useState([]);

  useEffect(() => {
    let active = true;
    api
      .getProjects(`?service=${serviceId}`)
      .then((res) => {
        if (active) setRelatedProjects(res.projects || []);
      })
      .catch(() => {
        if (active) setRelatedProjects([]);
      });
    return () => {
      active = false;
    };
  }, [serviceId]);

  if (!service) return null;

  return (
    <>
      <PageHeader
        eyebrow="Technology Service"
        title={service.title}
        description={service.tagline}
        breadcrumbs={[
          { label: 'Our Services', to: '/services' },
          { label: service.shortTitle },
        ]}
        actions={
          <>
            <Link to={`/request-quote?service=${encodeURIComponent(service.title)}`} className="btn btn-primary">
              Request a Quote <ArrowRight size={17} />
            </Link>
            <Link to="/contact" className="btn btn-outline-light">
              Talk to an Architect
            </Link>
          </>
        }
      />

      {/* Overview & Business Problem */}
      <section className="section">
        <div className="container grid grid-2" style={{ alignItems: 'start', gap: '2.5rem' }}>
          <div>
            <div className="eyebrow">
              <ServiceIcon name={service.icon} size={16} /> Service Overview
            </div>
            <h2 className="section-title">Engineered for Measurable Business Impact</h2>
            <p style={{ marginBottom: '1.25rem', fontSize: '1.02rem' }}>{service.overview}</p>
            {extraBanner}
          </div>

          <div className="card" style={{ background: '#f0fafa', borderColor: '#99f6e4' }}>
            <div className="eyebrow">Business Challenge Solved</div>
            <h3 className="card-title" style={{ fontSize: '1.25rem' }}>Why Organizations Partner with Sernite</h3>
            <p style={{ color: '#334155', marginBottom: '1.25rem' }}>{service.businessProblem}</p>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              {service.benefits.map((b, i) => (
                <li key={i} style={{ display: 'flex', gap: '0.6rem', alignItems: 'flex-start', fontSize: '0.94rem' }}>
                  <CheckCircle2 size={18} color="#0d9488" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Core Solutions */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <div className="eyebrow"><Layers size={15} /> Core Capabilities</div>
            <h2 className="section-title">What We Build & Deliver</h2>
            <p className="section-subtitle">
              Tailored offerings structured around your technical requirements, compliance needs, and target timeline.
            </p>
          </div>
          <div className="grid grid-2">
            {service.solutions.map((sol, idx) => (
              <div className="card card-hover" key={idx}>
                <h3 className="card-title">{sol.title}</h3>
                <p className="card-text" style={{ marginBottom: 0 }}>{sol.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features, Deliverables & Tech Stack */}
      <section className="section">
        <div className="container grid grid-3">
          <div className="card">
            <div className="card-icon"><Sparkles size={20} /></div>
            <h3 className="card-title">Key Features</h3>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {service.features.map((f, i) => (
                <li key={i} style={{ display: 'flex', gap: '0.5rem', fontSize: '0.92rem' }}>
                  <CheckCircle2 size={16} color="#0d9488" style={{ flexShrink: 0, marginTop: '4px' }} />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="card">
            <div className="card-icon"><ShieldCheck size={20} /></div>
            <h3 className="card-title">Project Deliverables</h3>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {service.deliverables.map((d, i) => (
                <li key={i} style={{ display: 'flex', gap: '0.5rem', fontSize: '0.92rem' }}>
                  <CheckCircle2 size={16} color="#0d9488" style={{ flexShrink: 0, marginTop: '4px' }} />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="card">
            <div className="card-icon"><ServiceIcon name={service.icon} size={20} /></div>
            <h3 className="card-title">Technologies & Tools</h3>
            <p className="card-text">
              Proven, production-grade frameworks and infrastructure selected for reliability and maintainability.
            </p>
            <div className="pill-list">
              {service.technologies.map((tech) => (
                <span className="tech-pill" key={tech}>{tech}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Delivery Workflow */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header centered">
            <div className="eyebrow">Execution Process</div>
            <h2 className="section-title">Our {service.shortTitle} Workflow</h2>
            <p className="section-subtitle">
              Transparent, milestone-driven delivery with regular demos and predictable engineering quality.
            </p>
          </div>
          <div className="grid grid-4">
            {service.workflow.map((w) => (
              <div className="workflow-step" key={w.step}>
                <div className="step-num">{w.step}</div>
                <h3 className="card-title">{w.title}</h3>
                <p style={{ fontSize: '0.9rem', color: '#475569' }}>{w.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Projects from Backend */}
      {relatedProjects.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="section-header">
              <div className="eyebrow">Proven Work</div>
              <h2 className="section-title">Related Projects & Case Studies</h2>
            </div>
            <div className="grid grid-2">
              {relatedProjects.map((proj) => (
                <div className="card card-hover" key={proj._id}>
                  <span className="badge" style={{ alignSelf: 'flex-start', marginBottom: '0.75rem' }}>
                    {proj.industry}
                  </span>
                  <h3 className="card-title">{proj.title}</h3>
                  <p className="card-text">{proj.summary}</p>
                  <div className="pill-list" style={{ marginBottom: '1rem' }}>
                    {(proj.technologies || []).slice(0, 4).map((t) => (
                      <span className="tech-pill" key={t}>{t}</span>
                    ))}
                  </div>
                  <Link to={proj.isCaseStudy ? '/case-studies' : '/projects'} className="card-link">
                    Explore {proj.isCaseStudy ? 'Case Study' : 'Project Details'} <ArrowRight size={15} />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related Services + CTA */}
      <section className="section section-alt">
        <div className="container">
          <div style={{ marginBottom: '2.5rem' }}>
            <h3 style={{ marginBottom: '1rem' }}>Related Sernite Services</h3>
            <div className="grid grid-3">
              {service.relatedServices.map((relId) => {
                const rel = SERVICE_BY_ID[relId];
                if (!rel) return null;
                return (
                  <Link to={rel.route} key={rel.id} className="card card-hover">
                    <h4 className="card-title" style={{ fontSize: '1.05rem' }}>{rel.title}</h4>
                    <p className="card-text" style={{ fontSize: '0.88rem' }}>{rel.tagline}</p>
                    <span className="card-link">View Service <ArrowRight size={14} /></span>
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="cta-banner">
            <div>
              <h2>Ready to Discuss Your {service.shortTitle} Project?</h2>
              <p>
                Share your requirements and receive a tailored technical approach, timeline, and transparent estimate from our engineering leads.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <Link to={`/request-quote?service=${encodeURIComponent(service.title)}`} className="btn btn-primary">
                Request a Quote
              </Link>
              <Link to="/contact" className="btn btn-outline-light">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
