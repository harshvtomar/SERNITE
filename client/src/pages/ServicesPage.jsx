import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import ServiceIcon from '../components/ServiceIcon';
import { SERVICES } from '../data/servicesData';

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Technology Services Directory"
        title="End-to-End Digital Engineering Services"
        description="Explore all ten Sernite service practices—spanning web, custom software, native & cross-platform mobile, cloud infrastructure, AI/ML, UI/UX design, e-commerce, and custom CRM/ERP."
        breadcrumbs={[{ label: 'Our Services' }]}
        actions={
          <Link to="/request-quote" className="btn btn-primary">
            Request a Custom Quote <ArrowRight size={17} />
          </Link>
        }
      />

      <section className="section">
        <div className="container">
          <div className="grid grid-2">
            {SERVICES.map((svc) => (
              <div className="card card-hover" key={svc.id}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                  <div className="card-icon" style={{ marginBottom: 0 }}>
                    <ServiceIcon name={svc.icon} size={22} />
                  </div>
                  <span className="badge">{svc.technologies.slice(0, 2).join(' · ')}</span>
                </div>
                <h2 className="card-title" style={{ fontSize: '1.3rem' }}>{svc.title}</h2>
                <p className="card-text">{svc.overview}</p>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.45rem', marginBottom: '1.25rem' }}>
                  {svc.benefits.map((b, i) => (
                    <li key={i} style={{ display: 'flex', gap: '0.5rem', fontSize: '0.88rem', color: '#334155' }}>
                      <CheckCircle2 size={16} color="#0d9488" style={{ flexShrink: 0, marginTop: '3px' }} />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid #f1f5f9' }}>
                  <Link to={svc.route} className="card-link" style={{ marginTop: 0 }}>
                    Explore {svc.shortTitle} <ArrowRight size={15} />
                  </Link>
                  <Link to={`/request-quote?service=${encodeURIComponent(svc.title)}`} className="btn btn-outline btn-sm">
                    Get Quote
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
