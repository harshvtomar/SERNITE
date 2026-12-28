import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, CheckCircle2, ShieldCheck, Zap, Users, Award, Star, Calendar,
} from 'lucide-react';
import { SERVICES } from '../data/servicesData';
import { INDUSTRIES, SYNTHETIC_CLIENT_NAMES, isIllustrativeProject } from '../data/companyData';
import ServiceIcon from '../components/ServiceIcon';
import { api } from '../services/api';

const TECH_CATEGORIES = [
  {
    title: 'Frontend & Mobile',
    items: ['React.js', 'Next.js', 'TypeScript', 'React Native', 'Swift / SwiftUI', 'Kotlin / Compose'],
  },
  {
    title: 'Backend & APIs',
    items: ['Node.js', 'Express.js', 'Python / FastAPI', 'REST & GraphQL', 'JWT & OAuth 2.0'],
  },
  {
    title: 'Data & AI / ML',
    items: ['MongoDB', 'PostgreSQL', 'Redis', 'PyTorch', 'LangChain / RAG'],
  },
  {
    title: 'Cloud, DevOps & Design',
    items: ['AWS & Azure', 'Docker', 'Kubernetes', 'Terraform', 'GitHub Actions', 'Figma'],
  },
];

const DEV_PROCESS = [
  { num: '01', stage: 'Discovery', desc: 'Align on business goals, user journeys, and technical constraints.' },
  { num: '02', stage: 'Planning', desc: 'Define system architecture, data schemas, milestones, and scope.' },
  { num: '03', stage: 'UI/UX Design', desc: 'Create accessible wireframes, prototypes, and tokenized design systems.' },
  { num: '04', stage: 'Development', desc: 'Ship modular frontend and backend features in agile two-week sprints.' },
  { num: '05', stage: 'Testing', desc: 'Run automated API/unit tests, security audits, and responsive QA.' },
  { num: '06', stage: 'Deployment', desc: 'Launch with CI/CD pipelines, HTTPS, monitoring, and controlled rollouts.' },
  { num: '07', stage: 'Maintenance', desc: 'Provide ongoing monitoring, security updates, and iterative roadmap delivery.' },
];

export default function HomePage() {
  const [featuredProjects, setFeaturedProjects] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [latestBlogs, setLatestBlogs] = useState([]);

  useEffect(() => {
    Promise.allSettled([
      api.getProjects('?featured=true'),
      api.getTestimonials('?featured=true'),
      api.getBlogs('?limit=3'),
    ]).then(([projRes, testRes, blogRes]) => {
      if (projRes.status === 'fulfilled') setFeaturedProjects((projRes.value.projects || []).slice(0, 3));
      if (testRes.status === 'fulfilled') {
        const authentic = (testRes.value.testimonials || []).filter(
          (t) => t.approved !== false && !SYNTHETIC_CLIENT_NAMES.has(t.company)
        );
        setTestimonials(authentic.slice(0, 3));
      }
      if (blogRes.status === 'fulfilled') setLatestBlogs((blogRes.value.blogs || []).slice(0, 3));
    });
  }, []);

  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <div className="eyebrow" style={{ color: '#14b8a6' }}>
              SERNITE Technology Services
            </div>
            <h1>Engineering Resilient Digital Products for Ambitious Businesses</h1>
            <p className="hero-desc">
              From full-stack web platforms and native mobile apps to cloud modernization, practical AI, and custom CRM/ERP systems—SERNITE turns complex technology roadmaps into dependable production software.
            </p>
            <div className="hero-ctas">
              <Link to="/request-quote" className="btn btn-primary">
                Discuss Your Project <ArrowRight size={17} />
              </Link>
              <Link to="/services" className="btn btn-outline-light">
                Explore Our Services
              </Link>
            </div>
            <div className="hero-metrics">
              <div>
                <div className="hero-metric-val">10</div>
                <div className="hero-metric-label">Specialized Tech Practices</div>
              </div>
              <div>
                <div className="hero-metric-val">Full-Stack</div>
                <div className="hero-metric-label">Web, Mobile, Cloud & AI</div>
              </div>
              <div>
                <div className="hero-metric-val">End-to-End</div>
                <div className="hero-metric-label">Discovery to Maintenance</div>
              </div>
            </div>
          </div>

          <div className="hero-panel">
            <h2 style={{ color: '#fff', marginBottom: '1rem', fontSize: '1.2rem' }}>
              How SERNITE Engineers Dependable Software
            </h2>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.9rem', color: '#e2e8f0', fontSize: '0.94rem' }}>
              <li style={{ display: 'flex', gap: '0.65rem' }}>
                <CheckCircle2 size={18} color="#14b8a6" style={{ flexShrink: 0, marginTop: '3px' }} />
                <span><strong>Full-Stack Ownership:</strong> Architecture, UI/UX, React/Node engineering, MongoDB, and DevOps under one roof.</span>
              </li>
              <li style={{ display: 'flex', gap: '0.65rem' }}>
                <CheckCircle2 size={18} color="#14b8a6" style={{ flexShrink: 0, marginTop: '3px' }} />
                <span><strong>Security-First Engineering:</strong> JWT/RBAC controls, hashed credentials, validated APIs, and rate-limited endpoints.</span>
              </li>
              <li style={{ display: 'flex', gap: '0.65rem' }}>
                <CheckCircle2 size={18} color="#14b8a6" style={{ flexShrink: 0, marginTop: '3px' }} />
                <span><strong>Transparent Delivery:</strong> Sprint demos on live staging, clean Git history, and 100% IP ownership.</span>
              </li>
            </ul>
            <div style={{ marginTop: '1.5rem', paddingTop: '1.25rem', borderTop: '1px solid rgba(255,255,255,0.14)', display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <Link to="/portfolio" className="btn btn-primary btn-sm">View Portfolio</Link>
              <Link to="/contact" className="btn btn-outline-light btn-sm">Schedule Discovery</Link>
            </div>
          </div>
        </div>
      </section>

      {/* About / Why Choose SERNITE */}
      <section className="section">
        <div className="container grid grid-2" style={{ alignItems: 'center', gap: '3rem' }}>
          <div>
            <div className="eyebrow">Who We Are</div>
            <h2 className="section-title">A Full-Lifecycle Technology Partner Built for Long-Term Velocity</h2>
            <p style={{ marginBottom: '1rem' }}>
              SERNITE partners with startups and growing businesses to architect, build, and modernize mission-critical software. Rather than delivering disconnected prototypes, we build maintainable systems backed by clean APIs, resilient databases, and accessible interfaces.
            </p>
            <p style={{ marginBottom: '1.5rem', color: 'var(--slate-600)' }}>
              Whether you need a customer-facing web platform, an offline-capable mobile app, a cloud migration, or a custom ERP replacing manual spreadsheets, our cross-functional practices deliver dependable software.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <Link to="/about" className="btn btn-navy">More About SERNITE</Link>
              <Link to="/team" className="btn btn-outline">Engineering Practices</Link>
            </div>
          </div>

          <div className="grid grid-2">
            <div className="card">
              <div className="card-icon"><ShieldCheck size={22} /></div>
              <h3 className="card-title">Engineering Quality</h3>
              <p className="card-text" style={{ marginBottom: 0 }}>Hardened authentication, server-side validation, automated tests, and clean code reviews.</p>
            </div>
            <div className="card">
              <div className="card-icon"><Zap size={22} /></div>
              <h3 className="card-title">Scalable Practices</h3>
              <p className="card-text" style={{ marginBottom: 0 }}>Reusable design tokens, indexed databases, and modular architectures built to grow.</p>
            </div>
            <div className="card">
              <div className="card-icon"><Users size={22} /></div>
              <h3 className="card-title">Transparent Communication</h3>
              <p className="card-text" style={{ marginBottom: 0 }}>Direct collaboration with engineers and designers without layers of handoff friction.</p>
            </div>
            <div className="card">
              <div className="card-icon"><Award size={22} /></div>
              <h3 className="card-title">Maintainability & IP</h3>
              <p className="card-text" style={{ marginBottom: 0 }}>Clean, documented repositories and infrastructure scripts transferred fully to your team.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 10 Technology Services Grid */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header centered">
            <div className="eyebrow">Our Services</div>
            <h2 className="section-title">Ten Specialized Technology Practices</h2>
            <p className="section-subtitle">
              Select any capability below to explore deliverables, tech stacks, engineering workflows, and related reference architectures.
            </p>
          </div>
          <div className="grid grid-3">
            {SERVICES.map((svc) => (
              <Link to={svc.route} key={svc.id} className="card card-hover">
                <div className="card-icon"><ServiceIcon name={svc.icon} size={22} /></div>
                <h3 className="card-title">{svc.title}</h3>
                <p className="card-text">{svc.tagline}</p>
                <span className="card-link">
                  Learn More <ArrowRight size={15} />
                </span>
              </Link>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '2.25rem' }}>
            <Link to="/services" className="btn btn-navy">
              View Full Services Directory <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Categorized Technology Stack */}
      <section className="section">
        <div className="container">
          <div className="section-header centered">
            <div className="eyebrow">Technology Stack</div>
            <h2 className="section-title">Modern Stack, Organized by Layer</h2>
            <p className="section-subtitle">
              Proven open-source frameworks and cloud tooling selected for long-term reliability and team maintainability.
            </p>
          </div>
          <div className="grid grid-4">
            {TECH_CATEGORIES.map((cat) => (
              <div className="card" key={cat.title}>
                <h3 className="card-title" style={{ fontSize: '1.05rem', marginBottom: '0.85rem' }}>{cat.title}</h3>
                <div className="pill-list">
                  {cat.items.map((tech) => (
                    <span key={tech} className="tech-pill">{tech}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7-Stage Development Process */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header centered">
            <div className="eyebrow">Development Process</div>
            <h2 className="section-title">How We Deliver Predictable Software</h2>
            <p className="section-subtitle">
              A clear seven-stage engineering lifecycle from initial discovery through post-launch maintenance.
            </p>
          </div>
          <div className="process-grid">
            {DEV_PROCESS.map((p) => (
              <div className="workflow-step" key={p.num}>
                <div className="step-num">{p.num}</div>
                <h3 className="card-title" style={{ fontSize: '1.02rem' }}>{p.stage}</h3>
                <p style={{ fontSize: '0.86rem', color: 'var(--slate-600)' }}>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Demonstration Projects */}
      <section className="section">
        <div className="container">
          <div className="section-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', maxWidth: 'none', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <div className="eyebrow">Demonstration Portfolio</div>
              <h2 className="section-title" style={{ marginBottom: 0 }}>Reference Projects & Case Studies</h2>
            </div>
            <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
              <Link to="/portfolio" className="btn btn-outline btn-sm">Our Portfolio</Link>
              <Link to="/case-studies" className="btn btn-navy btn-sm">All Case Studies</Link>
            </div>
          </div>

          <div className="grid grid-3">
            {featuredProjects.map((proj) => {
              const illustrative = isIllustrativeProject(proj);
              return (
                <div className="card card-hover" key={proj._id}>
                  <div className="visual-banner">
                    <span className="badge" style={{ background: 'rgba(255,255,255,0.18)', color: '#fff', alignSelf: 'flex-start' }}>
                      {proj.category}
                    </span>
                    <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>
                      {illustrative ? 'Illustrative Project — Demonstration Portfolio' : proj.client}
                    </div>
                  </div>
                  <h3 className="card-title">{proj.title}</h3>
                  <p className="card-text">{proj.summary}</p>
                  <div className="pill-list" style={{ marginBottom: '1rem' }}>
                    {(proj.technologies || []).slice(0, 3).map((t) => (
                      <span className="tech-pill" key={t}>{t}</span>
                    ))}
                  </div>
                  <Link to={`/case-studies/${proj.slug}`} className="card-link">
                    Read Case Study <ArrowRight size={15} />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Industries Served */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header centered">
            <div className="eyebrow">Industries We Serve</div>
            <h2 className="section-title">Domain-Aware Engineering Across Core Sectors</h2>
          </div>
          <div className="grid grid-3">
            {INDUSTRIES.map((ind) => (
              <div className="card card-hover" key={ind.id}>
                <div className="card-icon"><ServiceIcon name={ind.icon} size={22} /></div>
                <h3 className="card-title">{ind.name}</h3>
                <p className="card-text">{ind.intro}</p>
                <Link to="/industries" className="card-link">
                  Explore Solutions <ArrowRight size={15} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Verified Client Testimonials (renders only when authentic approved records exist) */}
      {testimonials.length > 0 && (
        <section className="section section-dark">
          <div className="container">
            <div className="section-header centered">
              <div className="eyebrow">Client Feedback</div>
              <h2 className="section-title">Verified Engagement Reviews</h2>
            </div>
            <div className="grid grid-3">
              {testimonials.map((t) => (
                <div
                  key={t._id}
                  className="card"
                  style={{ background: 'rgba(255,255,255,0.06)', borderColor: 'rgba(255,255,255,0.14)', color: '#e2e8f0' }}
                >
                  <div style={{ display: 'flex', gap: '0.2rem', marginBottom: '0.85rem' }}>
                    {Array.from({ length: t.rating || 5 }).map((_, i) => (
                      <Star key={i} size={15} fill="#14b8a6" color="#14b8a6" />
                    ))}
                  </div>
                  <p style={{ fontSize: '0.94rem', marginBottom: '1.25rem', flexGrow: 1 }}>“{t.quote}”</p>
                  <div>
                    <div style={{ fontWeight: 700, color: '#fff' }}>{t.clientName}</div>
                    <div style={{ fontSize: '0.82rem', color: '#94a3b8' }}>
                      {t.role}, {t.company}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ textAlign: 'center', marginTop: '2rem' }}>
              <Link to="/testimonials" className="btn btn-outline-light btn-sm">
                Read All Testimonials <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Latest Blog Posts */}
      {latestBlogs.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="section-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', maxWidth: 'none', flexWrap: 'wrap', gap: '1rem' }}>
              <div>
                <div className="eyebrow">Insights & Engineering Blog</div>
                <h2 className="section-title" style={{ marginBottom: 0 }}>Latest Articles from SERNITE</h2>
              </div>
              <Link to="/blog" className="btn btn-outline btn-sm">View All Articles</Link>
            </div>
            <div className="grid grid-3">
              {latestBlogs.map((post) => (
                <Link to={`/blog/${post.slug}`} key={post._id} className="card card-hover">
                  <span className="badge" style={{ alignSelf: 'flex-start', marginBottom: '0.75rem' }}>
                    {post.category}
                  </span>
                  <h3 className="card-title">{post.title}</h3>
                  <p className="card-text">{post.summary}</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--slate-500)', marginTop: 'auto', paddingTop: '0.75rem', borderTop: '1px solid var(--slate-100)' }}>
                    <span>{post.author}</span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                      <Calendar size={13} /> {new Date(post.publishedAt).toLocaleDateString()}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Inquiry CTA */}
      <section className="section section-alt">
        <div className="container">
          <div className="cta-banner">
            <div>
              <h2>Ready to Build Something Dependable?</h2>
              <p>
                Tell us about your project goals, timeline, or technical challenge. Our engineering team will review your submission and respond within one business day.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <Link to="/request-quote" className="btn btn-primary">Discuss Your Project</Link>
              <Link to="/contact" className="btn btn-outline-light">Contact Us</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
