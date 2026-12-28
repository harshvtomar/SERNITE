import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Clock, CheckCircle2, AlertCircle, Send } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function ContactPage() {
  const { user } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    company: user?.company || '',
    subject: '',
    message: '',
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

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.name.trim().length < 2) {
      return setStatus({ loading: false, success: '', error: 'Please enter your full name.' });
    }
    if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      return setStatus({ loading: false, success: '', error: 'Please enter a valid email address.' });
    }
    if (form.subject.trim().length < 3) {
      return setStatus({ loading: false, success: '', error: 'Please enter a clear subject (at least 3 characters).' });
    }
    if (form.message.trim().length < 10) {
      return setStatus({ loading: false, success: '', error: 'Please provide at least 10 characters in your message.' });
    }

    setStatus({ loading: true, success: '', error: '' });
    try {
      const res = await api.submitContact(form);
      setStatus({ loading: false, success: res.message, error: '' });
      setForm({ name: user?.name || '', email: user?.email || '', phone: user?.phone || '', company: user?.company || '', subject: '', message: '' });
    } catch (err) {
      setStatus({ loading: false, success: '', error: err.message || 'Could not submit inquiry. Please try again.' });
    }
  };

  return (
    <>
      <PageHeader
        eyebrow="Contact Sernite"
        title="Start a Conversation With Our Team"
        description="Have a question about our capabilities, partnerships, or ongoing support? Send us a message and a Sernite advisor will respond within one business day."
        breadcrumbs={[{ label: 'Contact Us' }]}
      />

      <section className="section">
        <div className="container grid grid-2" style={{ gap: '2.5rem', alignItems: 'start' }}>
          {/* Contact Information */}
          <div>
            <div className="eyebrow">Direct Channels</div>
            <h2 className="section-title">We’re Ready to Help</h2>
            <p style={{ marginBottom: '2rem', color: '#475569' }}>
              Looking for a structured project estimate with scope, timeline, and budget fields? Use our dedicated{' '}
              <Link to="/request-quote" style={{ color: '#0d9488', fontWeight: 600 }}>Request a Quote</Link> form.
            </p>

            <div className="grid" style={{ gap: '1rem' }}>
              <div className="card" style={{ flexDirection: 'row', gap: '1rem', alignItems: 'center' }}>
                <div className="card-icon" style={{ marginBottom: 0 }}><Mail size={20} /></div>
                <div>
                  <h4 style={{ marginBottom: '0.15rem' }}>Email Us</h4>
                  <p style={{ fontSize: '0.92rem', color: '#475569' }}>hello@sernite.com · sales@sernite.com</p>
                </div>
              </div>
              <div className="card" style={{ flexDirection: 'row', gap: '1rem', alignItems: 'center' }}>
                <div className="card-icon" style={{ marginBottom: 0 }}><Phone size={20} /></div>
                <div>
                  <h4 style={{ marginBottom: '0.15rem' }}>Phone</h4>
                  <p style={{ fontSize: '0.92rem', color: '#475569' }}>+91 (80) 4120-8890</p>
                </div>
              </div>
              <div className="card" style={{ flexDirection: 'row', gap: '1rem', alignItems: 'center' }}>
                <div className="card-icon" style={{ marginBottom: 0 }}><MapPin size={20} /></div>
                <div>
                  <h4 style={{ marginBottom: '0.15rem' }}>Engineering Hubs</h4>
                  <p style={{ fontSize: '0.92rem', color: '#475569' }}>Outer Ring Road, Bengaluru & Cyber City, Gurugram (Delhi NCR)</p>
                </div>
              </div>
              <div className="card" style={{ flexDirection: 'row', gap: '1rem', alignItems: 'center' }}>
                <div className="card-icon" style={{ marginBottom: 0 }}><Clock size={20} /></div>
                <div>
                  <h4 style={{ marginBottom: '0.15rem' }}>Business Hours</h4>
                  <p style={{ fontSize: '0.92rem', color: '#475569' }}>Monday – Friday, 9:00 AM – 7:00 PM IST</p>
                </div>
              </div>
            </div>
          </div>

          {/* Working Contact Form */}
          <div className="form-card">
            <h3 style={{ fontSize: '1.35rem', marginBottom: '0.4rem' }}>Send Us a Message</h3>
            <p style={{ fontSize: '0.9rem', color: '#64748b', marginBottom: '1.5rem' }}>
              All inquiries are securely logged in our system and routed directly to the relevant practice lead.
            </p>

            {status.success && (
              <div className="alert alert-success" role="status">
                <CheckCircle2 size={20} style={{ flexShrink: 0 }} />
                <span>{status.success}</span>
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
                  <label className="form-label" htmlFor="contact-name">Full Name *</label>
                  <input id="contact-name" name="name" className="form-input" value={form.name} onChange={handleChange} placeholder="Jane Doe" required />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="contact-email">Work Email *</label>
                  <input id="contact-email" name="email" type="email" className="form-input" value={form.email} onChange={handleChange} placeholder="jane@company.com" required />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="contact-phone">Phone Number</label>
                  <input id="contact-phone" name="phone" className="form-input" value={form.phone} onChange={handleChange} placeholder="+91 98765 43210" />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="contact-company">Company / Organization</label>
                  <input id="contact-company" name="company" className="form-input" value={form.company} onChange={handleChange} placeholder="Acme Technologies" />
                </div>
                <div className="form-group full">
                  <label className="form-label" htmlFor="contact-subject">Subject *</label>
                  <input id="contact-subject" name="subject" className="form-input" value={form.subject} onChange={handleChange} placeholder="How can Sernite help?" required />
                </div>
                <div className="form-group full">
                  <label className="form-label" htmlFor="contact-message">Message *</label>
                  <textarea id="contact-message" name="message" className="form-textarea" value={form.message} onChange={handleChange} placeholder="Share details about your inquiry, goals, or preferred call times..." required />
                </div>
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={status.loading}>
                <Send size={16} />
                {status.loading ? 'Submitting Message...' : 'Submit Inquiry'}
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
