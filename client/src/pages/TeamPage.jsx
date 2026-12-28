import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Users, Sparkles, GitBranch } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { TEAM_MEMBERS } from '../data/companyData';

export default function TeamPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Team"
        title="The Engineers, Architects & Designers Behind Sernite"
        description="Senior practitioners who own architecture, code quality, security, and client communication directly—no layers of account-manager translation."
        breadcrumbs={[{ label: 'Our Team' }]}
      />

      <section className="section">
        <div className="container">
          <div className="grid grid-3">
            {TEAM_MEMBERS.map((member) => (
              <div className="card card-hover" key={member.name}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                  <div
                    style={{
                      width: '60px',
                      height: '60px',
                      borderRadius: '14px',
                      background: 'linear-gradient(135deg, #0f243e, #0d9488)',
                      color: '#fff',
                      fontWeight: 800,
                      fontSize: '1.25rem',
                      display: 'grid',
                      placeItems: 'center',
                      flexShrink: 0,
                    }}
                    aria-label={`${member.name} avatar`}
                  >
                    {member.initials}
                  </div>
                  <div>
                    <h3 className="card-title" style={{ marginBottom: '0.15rem' }}>{member.name}</h3>
                    <div style={{ fontSize: '0.84rem', color: '#0d9488', fontWeight: 600 }}>{member.role}</div>
                  </div>
                </div>
                <p className="card-text">{member.bio}</p>
                <div className="pill-list">
                  {member.expertise.map((skill) => (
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
            <h2 className="section-title">How Our Squads Collaborate</h2>
          </div>
          <div className="grid grid-3">
            <div className="card">
              <div className="card-icon"><Users size={20} /></div>
              <h3 className="card-title">Cross-Functional Pods</h3>
              <p className="card-text" style={{ marginBottom: 0 }}>Designers, frontend developers, backend engineers, and QA work together in a single shared sprint board.</p>
            </div>
            <div className="card">
              <div className="card-icon"><GitBranch size={20} /></div>
              <h3 className="card-title">Peer Code Review & CI</h3>
              <p className="card-text" style={{ marginBottom: 0 }}>Every pull request undergoes architectural review, automated checks, and staging verification before release.</p>
            </div>
            <div className="card">
              <div className="card-icon"><Sparkles size={20} /></div>
              <h3 className="card-title">Continuous Learning</h3>
              <p className="card-text" style={{ marginBottom: 0 }}>Dedicated weekly guild sessions across Cloud, AI/ML, React, and Mobile keep our practices current.</p>
            </div>
          </div>

          <div className="cta-banner" style={{ marginTop: '3rem' }}>
            <div>
              <h2>Interested in Joining the Sernite Team?</h2>
              <p>We’re hiring full-stack, mobile, cloud, AI/ML, and product design talent across Bengaluru, Delhi NCR, and remote India.</p>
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
