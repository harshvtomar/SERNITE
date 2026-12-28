import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import ServicePageLayout from '../../components/ServicePageLayout';

export default function MobileAppDevelopmentPage() {
  const platformLinks = (
    <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginTop: '1rem' }}>
      <Link to="/services/android-app-development" className="btn btn-navy btn-sm">
        Explore Android Development <ArrowRight size={15} />
      </Link>
      <Link to="/services/ios-app-development" className="btn btn-outline btn-sm">
        Explore iOS Development <ArrowRight size={15} />
      </Link>
    </div>
  );
  return <ServicePageLayout serviceId="mobile-app-development" extraBanner={platformLinks} />;
}
