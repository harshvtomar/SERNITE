import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, CheckCircle2, ShieldCheck, Zap, Users, Award, Star, Calendar,
} from 'lucide-react';
import { SERVICES } from '../data/servicesData';
import { INDUSTRIES, TECH_STACK } from '../data/companyData';
import ServiceIcon from '../components/ServiceIcon';
import { api } from '../services/api';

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
      if (testRes.status === 'fulfilled') setTestimonials((testRes.value.testimonials || []).slice(0, 3));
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
              Sernite Technology Services
            </div>
            <h1>Engineering Resilient Digital Products for Ambitious Businesses</h1>
            <p className="hero-desc">
              From full-stack web platforms and native mobile apps to cloud modernization, enterprise AI, and custom CRM/ERP systems—Sernite turns complex technology roadmaps into dependable software.
            </p>
            <div className="hero-ctas">
              <Link to="/request-quote" className="btn btn-primary">
                Request a Project Quote <ArrowRight size={17} />
              </Link>
              <Link to="/services" className="btn btn-outline-light">
                Explore Our 10 Services
              </Link>
            </div>
            <div className="hero-metrics">
              <div>
                <div className="hero-metric-val">10+</div>
                <div className="hero-metric-label">Specialized Tech Practices</div>
              </div>
              <div>
                <div className="hero-metric-val">99.95%</div>
                <div className="hero-metric-label">Production Uptime Target</div>
              </div>
              <div>
                <div className="hero-metric-val">End-to-End</div>
                <div className="hero-metric-label">Discovery to Cloud SLA</div>
              </div>
            </div>
          </div>

          <div className="hero-panel">
            <h3 style={{ color: '#fff', marginBottom: '1rem', fontSize: '1.2rem' }}>
              Why Technology Leaders Choose Sernite
            </h3>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.9rem', color: '#e2e8f0', fontSize: '0.94rem' }}>
              <li style={{ display: 'flex', gap: '0.65rem' }}>
                <CheckCircle2 size={18} color="#14b8a6" style={{ flexShrink: 0, marginTop: '3px' }} />
                <span><strong>Full-Stack Ownership:</strong> Architecture, UI/UX, React/Node engineering, MongoDB, and DevOps under one roof.</span>
              </li>
              <li style={{ display: 'flex', gap: '0.65rem' }}>
                <CheckCircle2 size={18} color="#14b8a6" style={{ flexShrink: 0, marginTop: '3px' }} />
                <span><strong>Security & Compliance First:</strong> JWT/RBAC controls, hashed credentials, validated APIs, and cloud least-privilege.</span>
              </li>
              <li style={{ display: 'flex', gap: '0.65rem' }}>
                <CheckCircle2 size={18} color="#14b8a6" style={{ flexShrink: 0, marginTop: '3px' }} />
                <span><strong>Transparent Delivery:</strong> Bi-weekly live staging demos, clean Git history, and zero vendor lock-in.</span>
              </li>
            </ul>
            <div style={{ marginTop: '1.5rem', paddingTop: '1.25rem', borderTop: '1px solid rgba(255,255,255,0.14)', display: 'flex', gap: '0.75rem' }}>
              <Link to="/portfolio" className="btn btn-primary btn-sm">View Portfolio</Link>
              <Link to="/contact" className="btn btn-outline-light btn-sm">Schedule Discovery</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Company Introduction */}
      <section className="section">
        <div className="container grid grid-2" style={{ alignItems: 'center', gap: '3rem' }}>
          <div>
            <div className="eyebrow">Who We Are</div>
            <h2 className="section-title">A Full-Lifecycle Technology Partner Built for Long-Term Velocity</h2>
            <p style={{ marginBottom: '1rem' }}>
              Sernite partners with funded startups, growing mid-market companies, and enterprise leaders to architect, build, and modernize mission-critical software. Rather than delivering disconnected prototypes, we build maintainable systems backed by clean APIs, resilient databases, and intuitive interfaces.
            </p>
            <p style={{ marginBottom: '1.5rem', color: '#475569' }}>
              Whether you need a customer-facing web platform, an offline-capable mobile app, a zero-downtime cloud migration, or a custom ERP replacing manual spreadsheets, our cross-functional squads deliver measurable business outcomes.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <Link to="/about" className="btn btn-navy">More About Sernite</Link>
              <Link to="/team" className="btn btn-outline">Meet Our Team</Link>
            </div>
          </div>

          <div className="grid grid-2">
            <div className="card">
              <div className="card-icon"><ShieldCheck size={22} /></div>
              <h3 className="card-title">Enterprise Security</h3>
              <p className="card-text" style={{ marginBottom: 0 }}>Hardened authentication, server-side validation, and clean audit logging built into every release.</p>
            </div>
            <div className="card">
              <div className="card-icon"><Zap size={22} /></div>
              <h3 className="card-title">Rapid Execution</h3>
              <p className="card-text" style={{ marginBottom: 0 }}>Reusable design tokens and modular engineering accelerators that cut time-to-market.</p>
            </div>
            <div className="card">
              <div className="card-icon"><Users size={22} /></div>
              <h3 className="card-title">Senior Squads</h3>
              <p className="card-text" style={{ marginBottom: 0 }}>Direct collaboration with principal architects, product designers, and full-stack engineers.</p>
            </div>
            <div className="card">
              <div className="card-icon"><Award size={22} /></div>
              <h3 className="card-title">100% IP Ownership</h3>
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
              Select any capability below to explore deliverables, tech stacks, engineering workflows, and related case studies.
            </p>
          </div>
          <div className="grid grid-3">
            {SERVICES.map((svc) => (
              <Link to={svc.route} key={svc.id} className="card card-hover">
                <div className="card-icon"><ServiceIcon name={svc.icon} size={22} /></div>
                <h3 className="card-title">{svc.title}</h3>
                <p className="card-text">{svc.tagline}</p>
                <span className="card-link">
                  Explore Service <ArrowRight size={15} />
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

      {/* Technology Expertise */}
      <section className="section">
        <div className="container">
          <div className="section-header centered">
            <div className="eyebrow">Technology Expertise</div>
            <h2 className="section-title">Modern Stack, Proven in Production</h2>
            <p className="section-subtitle">
              We standardize on battle-tested open-source frameworks and cloud platforms that scale cleanly and are easy for internal teams to adopt.
            </p>
          </div>
          <div className="pill-list" style={{ justifyContent: 'center', gap: '0.65rem' }}>
            {TECH_STACK.map((tech) => (
              <span key={tech} className="tech-pill" style={{ padding: '0.55rem 1.05rem', fontSize: '0.9rem' }}>
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', maxWidth: 'none', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <div className="eyebrow">Featured Work</div>
              <h2 className="section-title" style={{ marginBottom: 0 }}>Recent Client Platforms & Case Studies</h2>
            </div>
            <div style={{ display: 'flex', gap: '0.65rem' }}>
              <Link to="/portfolio" className="btn btn-outline btn-sm">Our Portfolio</Link>
              <Link to="/case-studies" className="btn btn-navy btn-sm">All Case Studies</Link>
            </div>
          </div>

          <div className="grid grid-3">
            {featuredProjects.map((proj) => (
              <div className="card card-hover" key={proj._id}>
                <div className="visual-banner">
                  <span className="badge" style={{ background: 'rgba(255,255,255,0.18)', color: '#fff', alignSelf: 'flex-start' }}>
                    {proj.category}
                  </span>
                  <div style={{ fontWeight: 700, fontSize: '1.05rem' }}>{proj.client}</div>
                </div>
                <h3 className="card-title">{proj.title}</h3>
                <p className="card-text">{proj.summary}</p>
                <div className="pill-list" style={{ marginBottom: '1rem' }}>
                  {(proj.technologies || []).slice(0, 3).map((t) => (
                    <span className="tech-pill" key={t}>{t}</span>
                  ))}
                </div>
                <Link to="/case-studies" className="card-link">
                  Read Case Study <ArrowRight size={15} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Served */}
      <section className="section">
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

      {/* Client Testimonials */}
      {testimonials.length > 0 && (
        <section className="section section-dark">
          <div className="container">
            <div className="section-header centered">
              <div className="eyebrow">Client Voices</div>
              <h2 className="section-title">Trusted by Engineering & Business Leaders</h2>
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
                Read All Client Testimonials <ArrowRight size={15} />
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
                <h2 className="section-title" style={{ marginBottom: 0 }}>Latest Articles from Sernite</h2>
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
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: '#64748b', marginTop: 'auto', paddingTop: '0.75rem', borderTop: '1px solid #f1f5f9' }}>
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
                Tell us about your project goals, timeline, or technical challenge. Our solutions architects will respond within one business day.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <Link to="/request-quote" className="btn btn-primary">Request a Quote</Link>
              <Link to="/contact" className="btn btn-outline-light">Contact Us</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
