import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Target, Eye, Compass, CheckCircle2, Shield, Code2, Users } from 'lucide-react';
import PageHeader from '../components/PageHeader';

export default function AboutPage() {
  const values = [
    { icon: Shield, title: 'Engineering Integrity', desc: 'We never ship insecure shortcuts or brittle demos. Every system is validated, tested, and documented.' },
    { icon: Code2, title: 'Pragmatic Craft', desc: 'We choose proven, maintainable architectures over hype—optimizing for your team’s long-term velocity.' },
    { icon: Users, title: 'Radical Transparency', desc: 'Clear milestone estimates, direct access to engineers, and honest trade-off discussions from day one.' },
  ];

  const principles = [
    'Discovery before code: align technical architecture strictly to measurable business KPIs.',
    'Modular design systems and reusable full-stack components that reduce maintenance overhead.',
    'Security-by-design with encrypted credentials, JWT/RBAC enforcement, and server-side validation.',
    'Continuous delivery with live staging environments so stakeholders inspect real progress weekly.',
  ];

  return (
    <>
      <PageHeader
        eyebrow="About Sernite"
        title="Technology Services Engineered for Real-World Scale"
        description="Sernite is a full-stack technology services company helping startups, growing businesses, and enterprises turn ambitious software goals into dependable production systems."
        breadcrumbs={[{ label: 'About Us' }]}
      />

      <section className="section">
        <div className="container grid grid-2" style={{ gap: '3rem', alignItems: 'center' }}>
          <div>
            <div className="eyebrow">Company Background</div>
            <h2 className="section-title">Bridging Business Strategy and Deep Technical Execution</h2>
            <p style={{ marginBottom: '1rem' }}>
              Founded by senior software architects and product leaders, Sernite was created to close the gap between strategy consultancies that don’t ship code and agencies that ship fragile prototypes.
            </p>
            <p style={{ color: '#475569', marginBottom: '1.5rem' }}>
              Today, our multidisciplinary teams span web engineering, custom software, native & cross-platform mobile apps, cloud infrastructure, artificial intelligence, UI/UX design, e-commerce, and custom CRM/ERP development—serving clients across FinTech, Healthcare, Retail, Logistics, and Manufacturing.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <Link to="/services" className="btn btn-primary">Explore Services</Link>
              <Link to="/portfolio" className="btn btn-outline">View Portfolio</Link>
              <Link to="/team" className="btn btn-outline">Meet Our Team</Link>
            </div>
          </div>

          <div className="grid" style={{ gap: '1.25rem' }}>
            <div className="card" style={{ borderLeft: '4px solid #0d9488' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.5rem' }}>
                <Target size={20} color="#0d9488" />
                <h3 className="card-title" style={{ marginBottom: 0 }}>Our Mission</h3>
              </div>
              <p className="card-text" style={{ marginBottom: 0 }}>
                To empower growing organizations with resilient, secure, and intuitive software that accelerates operations and creates lasting competitive advantage.
              </p>
            </div>
            <div className="card" style={{ borderLeft: '4px solid #0f243e' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.5rem' }}>
                <Eye size={20} color="#0f243e" />
                <h3 className="card-title" style={{ marginBottom: 0 }}>Our Vision</h3>
              </div>
              <p className="card-text" style={{ marginBottom: 0 }}>
                To be the most trusted engineering partner for businesses modernizing their digital platforms, cloud infrastructure, and intelligent workflows.
              </p>
            </div>
            <div className="card" style={{ borderLeft: '4px solid #14b8a6' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.5rem' }}>
                <Compass size={20} color="#0d9488" />
                <h3 className="card-title" style={{ marginBottom: 0 }}>Our Approach</h3>
              </div>
              <p className="card-text" style={{ marginBottom: 0 }}>
                Small, senior, cross-functional squads combining architecture, UX research, full-stack engineering, and DevOps for seamless end-to-end accountability.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-header centered">
            <div className="eyebrow">Core Values</div>
            <h2 className="section-title">How We Work With Every Client</h2>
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
          <div className="card" style={{ padding: '2.25rem', background: '#f8fafc' }}>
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
