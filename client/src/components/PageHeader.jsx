import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export default function PageHeader({ eyebrow, title, description, breadcrumbs = [], actions }) {
  return (
    <section className="page-header">
      <div className="container">
        {breadcrumbs.length > 0 && (
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            {breadcrumbs.map((crumb, idx) => (
              <React.Fragment key={idx}>
                <ChevronRight size={14} />
                {crumb.to ? <Link to={crumb.to}>{crumb.label}</Link> : <span>{crumb.label}</span>}
              </React.Fragment>
            ))}
          </nav>
        )}
        {eyebrow && <div className="eyebrow" style={{ color: '#14b8a6' }}>{eyebrow}</div>}
        <h1>{title}</h1>
        {description && <p>{description}</p>}
        {actions && <div style={{ marginTop: '1.5rem', display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>{actions}</div>}
      </div>
    </section>
  );
}
