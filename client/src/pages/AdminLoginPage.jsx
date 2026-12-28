import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { Shield, AlertCircle, Lock } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { useAuth } from '../context/AuthContext';

export default function AdminLoginPage() {
  const { loginAdmin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from || '/admin';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [status, setStatus] = useState({ loading: false, error: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      return setStatus({ loading: false, error: 'Please enter administrator email and password.' });
    }
    setStatus({ loading: true, error: '' });
    try {
      await loginAdmin({ email, password });
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setStatus({ loading: false, error: err.message || 'Administrator authentication failed.' });
    }
  };

  return (
    <>
      <PageHeader
        eyebrow="Restricted Access"
        title="Sernite Administrator Portal"
        description="Sign in with an authorized administrator account to manage inquiries, blog posts, portfolio projects, testimonials, and career applications."
        breadcrumbs={[{ label: 'Admin Login' }]}
      />

      <section className="section">
        <div className="container" style={{ maxWidth: '460px' }}>
          <div className="form-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '1.25rem' }}>
              <div className="card-icon" style={{ marginBottom: 0 }}><Shield size={22} /></div>
              <div>
                <h2 style={{ fontSize: '1.3rem', marginBottom: 0 }}>Admin Authentication</h2>
                <span style={{ fontSize: '0.82rem', color: '#64748b' }}>Role-Based Access Control (RBAC)</span>
              </div>
            </div>

            {status.error && (
              <div className="alert alert-error" role="alert">
                <AlertCircle size={18} style={{ flexShrink: 0 }} />
                <span>{status.error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              <div className="form-group">
                <label className="form-label" htmlFor="admin-email">Admin Email</label>
                <input id="admin-email" type="email" className="form-input" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="admin@sernite.com" required />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="admin-password">Password</label>
                <input id="admin-password" type="password" className="form-input" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" required />
              </div>

              <button type="submit" className="btn btn-navy" style={{ width: '100%' }} disabled={status.loading}>
                <Lock size={16} />
                {status.loading ? 'Verifying Credentials...' : 'Sign In to Admin Dashboard'}
              </button>
            </form>

            <p style={{ textAlign: 'center', marginTop: '1.25rem', fontSize: '0.86rem', color: '#64748b' }}>
              Standard client account? <Link to="/login" style={{ color: '#0d9488', fontWeight: 600 }}>User Sign In</Link>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
