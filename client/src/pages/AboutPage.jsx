import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Target, Eye, Compass, CheckCircle2, Shield, Code2, Users } from 'lucide-react';
import PageHeader from '../components/PageHeader';

export default function AboutPage() {
  const values = [
    { icon: Shield, title: 'Engineering Integrity', desc: 'We prioritize secure, maintainable engineering over brittle demos—every system is validated, tested, and documented.' },
    { icon: Code2, title: 'Pragmatic Craft', desc: 'We choose proven, maintainable architectures over hype—optimizing for your team’s long-term velocity.' },
    { icon: Users, title: 'Radical Transparency', desc: 'Clear milestone estimates, direct access to engineers, and honest trade-off discussions from day one.' },
  ];

  const principles = [
    'Discovery before code: align technical architecture strictly to concrete product and operational goals.',
    'Modular design systems and reusable full-stack components that reduce maintenance overhead.',
    'Security-by-design with hashed credentials, JWT/RBAC enforcement, and server-side validation.',
    'Iterative delivery with live staging environments so stakeholders inspect working progress every sprint.',
  ];

  return (
    <>
      <PageHeader
        eyebrow="About SERNITE"
        title="Technology Services Engineered for Maintainable Scale"
        description="SERNITE is a full-stack technology services practice focused on helping startups and growing businesses turn software roadmaps into dependable production systems."
        breadcrumbs={[{ label: 'About Us' }]}
      />

      <section className="section">
        <div className="container grid grid-2" style={{ gap: '3rem', alignItems: 'center' }}>
          <div>
            <div className="eyebrow">Who We Are</div>
            <h2 className="section-title">Bridging Product Strategy and Full-Stack Execution</h2>
            <p style={{ marginBottom: '1rem' }}>
              SERNITE brings together product architecture, UI/UX design, full-stack engineering, and cloud deployment under a single cohesive workflow—avoiding the handoff gaps between strategy, design, and code.
            </p>
            <p style={{ color: 'var(--slate-600)', marginBottom: '1.5rem' }}>
              Our capabilities span web engineering, custom software, native & cross-platform mobile apps, cloud infrastructure, artificial intelligence, UI/UX design, e-commerce, and custom CRM/ERP development across FinTech, Healthcare, Retail, Logistics, and Manufacturing.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <Link to="/services" className="btn btn-primary">Explore Services</Link>
              <Link to="/portfolio" className="btn btn-outline">View Portfolio</Link>
              <Link to="/team" className="btn btn-outline">Engineering Practices</Link>
            </div>
          </div>

          <div className="grid" style={{ gap: '1.25rem' }}>
            <div className="card" style={{ borderLeft: '4px solid #0d9488' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.5rem' }}>
                <Target size={20} color="#0d9488" />
                <h3 className="card-title" style={{ marginBottom: 0 }}>Our Mission</h3>
              </div>
              <p className="card-text" style={{ marginBottom: 0 }}>
                To help organizations build resilient, secure, and accessible software that simplifies operations and scales cleanly.
              </p>
            </div>
            <div className="card" style={{ borderLeft: '4px solid #0f243e' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.5rem' }}>
                <Eye size={20} color="#0f243e" />
                <h3 className="card-title" style={{ marginBottom: 0 }}>Our Vision</h3>
              </div>
              <p className="card-text" style={{ marginBottom: 0 }}>
                To be a dependable engineering partner for businesses modernizing their digital platforms, cloud infrastructure, and intelligent workflows.
              </p>
            </div>
            <div className="card" style={{ borderLeft: '4px solid #14b8a6' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.5rem' }}>
                <Compass size={20} color="#0d9488" />
                <h3 className="card-title" style={{ marginBottom: 0 }}>Our Approach</h3>
              </div>
              <p className="card-text" style={{ marginBottom: 0 }}>
                Focused cross-functional pods combining architecture, UX design, full-stack engineering, and DevOps for clear end-to-end accountability.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-header centered">
            <div className="eyebrow">Core Values</div>
            <h2 className="section-title">How We Work on Every Project</h2>
          </div>
          <div className="grid grid-3">
            {values.map((v, idx) => {
              const Icon = v.icon;
              return (
                <div className="card" key={idx}>
                  <div className="card-icon"><Icon size={22} /></div>
                  <h3 className="card-title">{v.title}</h3>
                  <p className="card-text" style={{ marginBottom: 0 }}>{v.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="card" style={{ padding: '2.25rem' }}>
            <div className="eyebrow">Working Principles</div>
            <h2 className="section-title">What You Can Expect in Every Engagement</h2>
            <div className="grid grid-2" style={{ marginTop: '1.25rem' }}>
              {principles.map((p, i) => (
                <div key={i} style={{ display: 'flex', gap: '0.7rem', alignItems: 'flex-start' }}>
                  <CheckCircle2 size={20} color="#0d9488" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <span>{p}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="cta-banner" style={{ marginTop: '3rem' }}>
            <div>
              <h2>Let’s Build Your Next Digital Platform Together</h2>
              <p>Connect with our engineering team to review your goals, architecture options, and delivery roadmap.</p>
            </div>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <Link to="/contact" className="btn btn-primary">Contact Us <ArrowRight size={16} /></Link>
              <Link to="/request-quote" className="btn btn-outline-light">Request a Quote</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
