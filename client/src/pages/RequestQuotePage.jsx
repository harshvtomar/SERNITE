import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { CheckCircle2, AlertCircle, ShieldCheck, Send } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { SERVICES } from '../data/servicesData';
import { INDUSTRIES } from '../data/companyData';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function RequestQuotePage() {
  const { user } = useAuth();
  const [searchParams] = useSearchParams();

  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    company: user?.company || '',
    serviceInterest: searchParams.get('service') || SERVICES[0].title,
    industry: searchParams.get('industry') || 'General / Other',
    budgetRange: '$10,000 – $25,000',
    timeline: '1 – 3 Months',
    projectDescription: '',
    requirements: '',
  });
  const [status, setStatus] = useState({ loading: false, success: '', error: '' });

  useEffect(() => {
    if (user) {
      setForm((prev) => ({
        ...prev,
        name: prev.name || user.name || '',
        email: prev.email || user.email || '',
        phone: prev.phone || user.phone || '',
        company: prev.company || user.company || '',
      }));
    }
  }, [user]);

  const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.name.trim().length < 2) {
      return setStatus({ loading: false, success: '', error: 'Please enter your full name.' });
    }
    if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      return setStatus({ loading: false, success: '', error: 'Please enter a valid email address.' });
    }
    if (form.projectDescription.trim().length < 15) {
      return setStatus({ loading: false, success: '', error: 'Please describe your project scope (at least 15 characters).' });
    }

    setStatus({ loading: true, success: '', error: '' });
    try {
      const res = await api.submitInquiry(form);
      setStatus({ loading: false, success: res.message, error: '' });
      setForm((prev) => ({ ...prev, projectDescription: '', requirements: '' }));
    } catch (err) {
      setStatus({ loading: false, success: '', error: err.message || 'Could not submit quote request.' });
    }
  };

  return (
    <>
      <PageHeader
        eyebrow="Request a Quote"
        title="Tell Us About Your Project Requirements"
        description="Provide structured details about your goals, preferred services, and timeline. A Sernite solutions architect will prepare a clear technical approach and estimate."
        breadcrumbs={[{ label: 'Request a Quote' }]}
      />

      <section className="section">
        <div className="container grid grid-3" style={{ gap: '2rem', alignItems: 'start' }}>
          <div className="form-card span-2">
            <h2 style={{ fontSize: '1.4rem', marginBottom: '0.4rem' }}>Project Scoping Form</h2>
            <p style={{ fontSize: '0.9rem', color: '#64748b', marginBottom: '1.5rem' }}>
              Submitted requests are stored securely in MongoDB and reviewed directly by our solutions engineering team.
            </p>

            {status.success && (
              <div className="alert alert-success" role="status">
                <CheckCircle2 size={20} style={{ flexShrink: 0 }} />
                <div>
                  <div>{status.success}</div>
                  {user && (
                    <Link to="/dashboard" style={{ textDecoration: 'underline', fontWeight: 700, display: 'inline-block', marginTop: '0.35rem' }}>
                      Track this request in your User Dashboard →
                    </Link>
                  )}
                </div>
              </div>
            )}

            {status.error && (
              <div className="alert alert-error" role="alert">
                <AlertCircle size={20} style={{ flexShrink: 0 }} />
                <span>{status.error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label" htmlFor="q-name">Full Name *</label>
                  <input id="q-name" name="name" className="form-input" value={form.name} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="q-email">Work Email *</label>
                  <input id="q-email" name="email" type="email" className="form-input" value={form.email} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="q-phone">Phone Number</label>
                  <input id="q-phone" name="phone" className="form-input" value={form.phone} onChange={handleChange} placeholder="+91 / +1 ..." />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="q-company">Company Name</label>
                  <input id="q-company" name="company" className="form-input" value={form.company} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="q-service">Primary Service Interest *</label>
                  <select id="q-service" name="serviceInterest" className="form-select" value={form.serviceInterest} onChange={handleChange}>
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.title}>{s.title}</option>
                    ))}
                    <option value="Multiple Services / Full Digital Transformation">Multiple Services / Full Digital Transformation</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="q-industry">Industry Sector</label>
                  <select id="q-industry" name="industry" className="form-select" value={form.industry} onChange={handleChange}>
                    <option value="General / Other">General / Other</option>
                    {INDUSTRIES.map((ind) => (
                      <option key={ind.id} value={ind.name}>{ind.name}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="q-budget">Estimated Budget Range</label>
                  <select id="q-budget" name="budgetRange" className="form-select" value={form.budgetRange} onChange={handleChange}>
                    <option>Under $10,000</option>
                    <option>$10,000 – $25,000</option>
                    <option>$25,000 – $50,000</option>
                    <option>$50,000 – $100,000</option>
                    <option>$100,000+</option>
                    <option>Not sure yet — need estimate</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="q-timeline">Target Timeline</label>
                  <select id="q-timeline" name="timeline" className="form-select" value={form.timeline} onChange={handleChange}>
                    <option>Urgent (&lt; 1 Month)</option>
                    <option>1 – 3 Months</option>
                    <option>3 – 6 Months</option>
                    <option>6+ Months</option>
                    <option>Flexible</option>
                  </select>
                </div>
                <div className="form-group full">
                  <label className="form-label" htmlFor="q-desc">Project Overview & Goals *</label>
                  <textarea
                    id="q-desc"
                    name="projectDescription"
                    className="form-textarea"
                    value={form.projectDescription}
                    onChange={handleChange}
                    placeholder="Describe what you want to build or modernize, target users, and key business goals..."
                    required
                  />
                </div>
                <div className="form-group full">
                  <label className="form-label" htmlFor="q-req">Specific Technical or Compliance Requirements (Optional)</label>
                  <textarea
                    id="q-req"
                    name="requirements"
                    className="form-textarea"
                    style={{ minHeight: '90px' }}
                    value={form.requirements}
                    onChange={handleChange}
                    placeholder="e.g., Payment gateway integrations, SSO, HIPAA/SOC-2 alignment, existing ERP APIs..."
                  />
                </div>
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={status.loading}>
                <Send size={16} />
                {status.loading ? 'Submitting Quote Request...' : 'Submit Quote Request'}
              </button>
            </form>
          </div>

          <aside style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div className="card" style={{ background: '#f0fafa', borderColor: '#99f6e4' }}>
              <div className="card-icon"><ShieldCheck size={22} /></div>
              <h3 className="card-title">Privacy & Confidentiality</h3>
              <p style={{ fontSize: '0.9rem', color: '#334155' }}>
                Your project requirements are handled strictly under confidentiality. We never share prospect details with third parties and happily execute mutual NDAs prior to deep technical discovery.
              </p>
            </div>
            <div className="card">
              <h3 className="card-title">What Happens Next?</h3>
              <ol style={{ paddingLeft: '1.2rem', fontSize: '0.9rem', color: '#475569', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                <li>A solutions architect reviews your submission within 24 hours.</li>
                <li>We schedule a 30-minute scoping call to clarify integrations and priorities.</li>
                <li>You receive a milestone roadmap, architecture summary, and transparent quote.</li>
              </ol>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
