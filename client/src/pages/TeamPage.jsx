import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Users, Sparkles, GitBranch } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { TEAM_MEMBERS } from '../data/companyData';

export default function TeamPage() {
  return (
    <>
      <PageHeader
        eyebrow="Engineering Practices"
        title="Specialized Pods Behind SERNITE’s Delivery"
        description="Rather than layering account managers between you and your codebase, SERNITE organizes delivery around focused engineering and design practices."
        breadcrumbs={[{ label: 'Engineering Practices' }]}
      />

      <section className="section">
        <div className="container">
          <div className="grid grid-3">
            {TEAM_MEMBERS.map((practice) => (
              <div className="card card-hover" key={practice.name}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                  <div
                    style={{
                      width: '56px',
                      height: '56px',
                      borderRadius: '14px',
                      background: 'linear-gradient(135deg, #0f243e, #0d9488)',
                      color: '#fff',
                      fontWeight: 800,
                      fontSize: '1.15rem',
                      display: 'grid',
                      placeItems: 'center',
                      flexShrink: 0,
                    }}
                    aria-hidden="true"
                  >
                    {practice.initials}
                  </div>
                  <div>
                    <h3 className="card-title" style={{ marginBottom: '0.15rem' }}>{practice.name}</h3>
                    <div style={{ fontSize: '0.84rem', color: '#0d9488', fontWeight: 600 }}>{practice.role}</div>
                  </div>
                </div>
                <p className="card-text">{practice.bio}</p>
                <div className="pill-list">
                  {practice.expertise.map((skill) => (
                    <span className="tech-pill" key={skill}>{skill}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-header centered">
            <div className="eyebrow">Engineering Culture</div>
            <h2 className="section-title">How Our Pods Collaborate</h2>
          </div>
          <div className="grid grid-3">
            <div className="card">
              <div className="card-icon"><Users size={20} /></div>
              <h3 className="card-title">Cross-Functional Pods</h3>
              <p className="card-text" style={{ marginBottom: 0 }}>Designers, frontend developers, backend engineers, and QA collaborate on a single shared sprint board.</p>
            </div>
            <div className="card">
              <div className="card-icon"><GitBranch size={20} /></div>
              <h3 className="card-title">Peer Code Review & CI</h3>
              <p className="card-text" style={{ marginBottom: 0 }}>Every pull request undergoes architectural review, automated checks, and staging verification before release.</p>
            </div>
            <div className="card">
              <div className="card-icon"><Sparkles size={20} /></div>
              <h3 className="card-title">Continuous Improvement</h3>
              <p className="card-text" style={{ marginBottom: 0 }}>Regular engineering reviews across Cloud, AI/ML, React, and Mobile keep our standards and tooling current.</p>
            </div>
          </div>

          <div className="cta-banner" style={{ marginTop: '3rem' }}>
            <div>
              <h2>Interested in Working With SERNITE?</h2>
              <p>Explore our open engineering and design roles across remote-first and hybrid India teams.</p>
            </div>
            <Link to="/careers" className="btn btn-primary">
              View Open Positions <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
