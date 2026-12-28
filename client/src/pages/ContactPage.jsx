import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Clock, CheckCircle2, AlertCircle, Send } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';

const PHONE_REGEX = /^[+\d\s().-]{7,25}$/;

export default function ContactPage() {
  const { user } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    company: user?.company || '',
    subject: '',
    message: '',
    _hp: '',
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
    if (status.loading) return;

    if (form.name.trim().length < 2) {
      return setStatus({ loading: false, success: '', error: 'Please enter your full name (at least 2 characters).' });
    }
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) {
      return setStatus({ loading: false, success: '', error: 'Please enter a valid email address.' });
    }
    if (form.phone.trim() && !PHONE_REGEX.test(form.phone.trim())) {
      return setStatus({ loading: false, success: '', error: 'Please enter a valid phone number (7–25 characters).' });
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
      if (!res?.success || !res?.contact?._id) {
        throw new Error('The server did not confirm that your message was saved. Please try again.');
      }
      setStatus({
        loading: false,
        success: res.message || 'Your message has been saved to our system.',
        error: '',
      });
      setForm({
        name: user?.name || '',
        email: user?.email || '',
        phone: user?.phone || '',
        company: user?.company || '',
        subject: '',
        message: '',
        _hp: '',
      });
    } catch (err) {
      setStatus({ loading: false, success: '', error: err.message || 'Could not submit inquiry. Please try again.' });
    }
  };

  return (
    <>
      <PageHeader
        eyebrow="Contact SERNITE"
        title="Start a Conversation With Our Team"
        description="Have a question about our capabilities, partnerships, or ongoing support? Send us a message and our team will review it within one business day."
        breadcrumbs={[{ label: 'Contact Us' }]}
      />

      <section className="section">
        <div className="container grid grid-2" style={{ gap: '2.5rem', alignItems: 'start' }}>
          {/* Contact Information */}
          <div>
            <div className="eyebrow">Direct Channels</div>
            <h2 className="section-title">We’re Ready to Help</h2>
            <p style={{ marginBottom: '2rem', color: 'var(--slate-600)' }}>
              Looking for a structured project estimate with scope, timeline, and budget fields? Use our dedicated{' '}
              <Link to="/request-quote" style={{ color: '#0d9488', fontWeight: 600 }}>Request a Quote</Link> form.
            </p>

            <div className="grid" style={{ gap: '1rem' }}>
              <div className="card" style={{ flexDirection: 'row', gap: '1rem', alignItems: 'center' }}>
                <div className="card-icon" style={{ marginBottom: 0 }}><Mail size={20} /></div>
                <div>
                  <h3 style={{ fontSize: '1rem', marginBottom: '0.15rem' }}>Email Us</h3>
                  <a href="mailto:hello@sernite.com" style={{ fontSize: '0.92rem', color: '#0d9488', fontWeight: 600 }}>
                    hello@sernite.com
                  </a>
                </div>
              </div>
              <div className="card" style={{ flexDirection: 'row', gap: '1rem', alignItems: 'center' }}>
                <div className="card-icon" style={{ marginBottom: 0 }}><MapPin size={20} /></div>
                <div>
                  <h3 style={{ fontSize: '1rem', marginBottom: '0.15rem' }}>Location</h3>
                  <p style={{ fontSize: '0.92rem', color: 'var(--slate-600)', marginBottom: 0 }}>India · Remote-First Digital Engineering</p>
                </div>
              </div>
              <div className="card" style={{ flexDirection: 'row', gap: '1rem', alignItems: 'center' }}>
                <div className="card-icon" style={{ marginBottom: 0 }}><Clock size={20} /></div>
                <div>
                  <h3 style={{ fontSize: '1rem', marginBottom: '0.15rem' }}>Business Hours</h3>
                  <p style={{ fontSize: '0.92rem', color: 'var(--slate-600)', marginBottom: 0 }}>Monday – Friday, 9:00 AM – 7:00 PM IST</p>
                </div>
              </div>
            </div>
          </div>

          {/* Working Contact Form */}
          <div className="form-card">
            <h2 style={{ fontSize: '1.35rem', marginBottom: '0.4rem' }}>Send Us a Message</h2>
            <p style={{ fontSize: '0.9rem', color: 'var(--slate-500)', marginBottom: '1.5rem' }}>
              Submitted messages are stored securely in MongoDB for review in the SERNITE Admin Portal.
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
              {/* Hidden honeypot field for spam bots */}
              <div style={{ position: 'absolute', left: '-9999px' }} aria-hidden="true">
                <label htmlFor="contact-hp">Leave this field empty</label>
                <input id="contact-hp" name="_hp" tabIndex={-1} autoComplete="off" value={form._hp} onChange={handleChange} />
              </div>

              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label" htmlFor="contact-name">Full Name *</label>
                  <input id="contact-name" name="name" className="form-input" value={form.name} onChange={handleChange} placeholder="Your full name" required />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="contact-email">Work Email *</label>
                  <input id="contact-email" name="email" type="email" className="form-input" value={form.email} onChange={handleChange} placeholder="you@company.com" required />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="contact-phone">Phone Number</label>
                  <input id="contact-phone" name="phone" className="form-input" value={form.phone} onChange={handleChange} placeholder="+91 98765 43210" />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="contact-company">Company / Organization</label>
                  <input id="contact-company" name="company" className="form-input" value={form.company} onChange={handleChange} placeholder="Your organization" />
                </div>
                <div className="form-group full">
                  <label className="form-label" htmlFor="contact-subject">Subject *</label>
                  <input id="contact-subject" name="subject" className="form-input" value={form.subject} onChange={handleChange} placeholder="How can SERNITE help?" required />
                </div>
                <div className="form-group full">
                  <label className="form-label" htmlFor="contact-message">Message *</label>
                  <textarea id="contact-message" name="message" className="form-textarea" value={form.message} onChange={handleChange} placeholder="Share details about your inquiry, goals, or preferred call times..." required />
                </div>
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={status.loading}>
                <Send size={16} />
                {status.loading ? 'Saving Message...' : 'Submit Inquiry'}
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
