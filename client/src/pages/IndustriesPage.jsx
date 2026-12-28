import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import ServiceIcon from '../components/ServiceIcon';
import { INDUSTRIES } from '../data/companyData';

export default function IndustriesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Industries We Serve"
        title="Tailored Technology Solutions by Business Sector"
        description="Every industry brings distinct compliance standards, operational workflows, and user expectations. Sernite aligns engineering architecture directly with sector realities."
        breadcrumbs={[{ label: 'Industries We Serve' }]}
      />

      <section className="section">
        <div className="container grid grid-2">
          {INDUSTRIES.map((ind) => (
            <div className="card card-hover" key={ind.id}>
              <div className="card-icon"><ServiceIcon name={ind.icon} size={22} /></div>
              <h2 className="card-title" style={{ fontSize: '1.3rem' }}>{ind.name}</h2>
              <p className="card-text">{ind.intro}</p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.25rem', fontSize: '0.9rem' }}>
                <div>
                  <strong style={{ color: '#0f243e' }}>Key Challenges: </strong>
                  <span>{ind.challenges}</span>
                </div>
                <div>
                  <strong style={{ color: '#0f243e' }}>Sernite Solutions: </strong>
                  <span>{ind.solutions}</span>
                </div>
                <div>
                  <strong style={{ color: '#0f766e' }}>Business Outcomes: </strong>
                  <span>{ind.outcomes}</span>
                </div>
              </div>

              <div className="pill-list" style={{ marginBottom: '1.25rem' }}>
                {ind.relatedServices.map((rs) => (
                  <Link key={rs.route} to={rs.route} className="tech-pill">
                    {rs.label} →
                  </Link>
                ))}
              </div>

              <div style={{ marginTop: 'auto', paddingTop: '0.85rem', borderTop: '1px solid #f1f5f9' }}>
                <Link
                  to={`/request-quote?industry=${encodeURIComponent(ind.name)}`}
                  className="btn btn-primary btn-sm"
                >
                  Enquire for {ind.name} <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
