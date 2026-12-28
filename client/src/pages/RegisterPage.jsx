import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus, CheckCircle2, AlertCircle, ShieldCheck } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { useAuth } from '../context/AuthContext';
import GoogleAuthButton from '../components/GoogleAuthButton';

export default function RegisterPage() {
  const { registerUser, loginWithGoogle } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    password: '',
    confirmPassword: '',
  });
  const [status, setStatus] = useState({ loading: false, success: '', error: '' });

  const checks = {
    length: form.password.length >= 8,
    upper: /[A-Z]/.test(form.password),
    number: /[0-9]/.test(form.password),
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.name.trim().length < 2) {
      return setStatus({ loading: false, success: '', error: 'Full name must be at least 2 characters.' });
    }
    if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      return setStatus({ loading: false, success: '', error: 'Please enter a valid email address.' });
    }
    if (!checks.length || !checks.upper || !checks.number) {
      return setStatus({
        loading: false,
        success: '',
        error: 'Password must be at least 8 characters and include an uppercase letter and a number.',
      });
    }
    if (form.password !== form.confirmPassword) {
      return setStatus({ loading: false, success: '', error: 'Passwords do not match.' });
    }

    setStatus({ loading: true, success: '', error: '' });
    try {
      await registerUser({
        name: form.name,
        email: form.email,
        phone: form.phone,
        company: form.company,
        password: form.password,
      });
      setStatus({ loading: false, success: 'Account created successfully! Redirecting to your dashboard...', error: '' });
      setTimeout(() => navigate('/dashboard'), 900);
    } catch (err) {
      setStatus({ loading: false, success: '', error: err.message || 'Registration failed.' });
    }
  };

  return (
    <>
      <PageHeader
        eyebrow="Client Account"
        title="Create Your Sernite Account"
        description="Register to track submitted project quotes, contact inquiries, and career applications from a secure personal dashboard."
        breadcrumbs={[{ label: 'User Registration' }]}
      />

      <section className="section">
        <div className="container" style={{ maxWidth: '620px' }}>
          <div className="form-card">
            <h2 style={{ fontSize: '1.4rem', marginBottom: '0.35rem' }}>Account Registration</h2>
            <p style={{ fontSize: '0.88rem', color: '#64748b', marginBottom: '1.5rem' }}>
              Passwords are encrypted with bcrypt before storage. We never store plain-text credentials.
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
                  <label className="form-label" htmlFor="reg-name">Full Name *</label>
                  <input id="reg-name" className="form-input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="reg-email">Email Address *</label>
                  <input id="reg-email" type="email" className="form-input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="reg-phone">Phone Number</label>
                  <input id="reg-phone" className="form-input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="reg-company">Company / Organization</label>
                  <input id="reg-company" className="form-input" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="reg-pass">Password *</label>
                  <input id="reg-pass" type="password" className="form-input" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="reg-confirm">Confirm Password *</label>
                  <input id="reg-confirm" type="password" className="form-input" value={form.confirmPassword} onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })} required />
                </div>
              </div>

              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '0.85rem 1rem', marginBottom: '1.25rem', fontSize: '0.84rem' }}>
                <div style={{ fontWeight: 600, marginBottom: '0.35rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <ShieldCheck size={15} color="#0d9488" /> Password Requirements:
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.9rem' }}>
                  <span style={{ color: checks.length ? '#059669' : '#64748b' }}>✓ 8+ characters</span>
                  <span style={{ color: checks.upper ? '#059669' : '#64748b' }}>✓ 1 uppercase letter</span>
                  <span style={{ color: checks.number ? '#059669' : '#64748b' }}>✓ 1 number</span>
                </div>
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={status.loading}>
                <UserPlus size={16} />
                {status.loading ? 'Creating Account...' : 'Create Account'}
              </button>
            </form>

            <GoogleAuthButton
              text="signup_with"
              onCredential={async (credential) => {
                setStatus({ loading: true, success: '', error: '' });
                try {
                  await loginWithGoogle(credential);
                  setStatus({ loading: false, success: 'Signed in with Google! Redirecting...', error: '' });
                  setTimeout(() => navigate('/dashboard'), 600);
                } catch (err) {
                  setStatus({ loading: false, success: '', error: err.message || 'Google sign-up failed.' });
                }
              }}
              onError={(msg) => setStatus({ loading: false, success: '', error: msg })}
            />

            <p style={{ textAlign: 'center', marginTop: '1.25rem', fontSize: '0.9rem', color: '#475569' }}>
              Already have an account?{' '}
              <Link to="/login" style={{ color: '#0f766e', fontWeight: 600 }}>Sign in here</Link>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
