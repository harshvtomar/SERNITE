import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { LogIn, AlertCircle, Shield } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { useAuth } from '../context/AuthContext';
import GoogleAuthButton from '../components/GoogleAuthButton';

export default function LoginPage() {
  const { loginUser, loginWithGoogle } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from || '/dashboard';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [status, setStatus] = useState({ loading: false, error: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email) || !password) {
      return setStatus({ loading: false, error: 'Please enter both your email address and password.' });
    }
    setStatus({ loading: true, error: '' });
    try {
      await loginUser({ email, password });
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setStatus({ loading: false, error: err.message || 'Invalid credentials.' });
    }
  };

  return (
    <>
      <PageHeader
        eyebrow="Client Sign In"
        title="Welcome Back to Sernite"
        description="Sign in securely with your registered account to access your personal dashboard, submitted quote requests, and application history."
        breadcrumbs={[{ label: 'User Login' }]}
      />

      <section className="section">
        <div className="container" style={{ maxWidth: '480px' }}>
          <div className="form-card">
            <h2 style={{ fontSize: '1.4rem', marginBottom: '1.25rem' }}>Sign In to Your Account</h2>

            {status.error && (
              <div className="alert alert-error" role="alert">
                <AlertCircle size={18} style={{ flexShrink: 0 }} />
                <span>{status.error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              <div className="form-group">
                <label className="form-label" htmlFor="login-email">Email Address</label>
                <input id="login-email" type="email" className="form-input" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" required />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="login-password">Password</label>
                <input id="login-password" type="password" className="form-input" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" required />
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={status.loading}>
                <LogIn size={16} />
                {status.loading ? 'Signing In...' : 'Sign In'}
              </button>
            </form>

            <GoogleAuthButton
              text="signin_with"
              onCredential={async (credential) => {
                setStatus({ loading: true, error: '' });
                try {
                  await loginWithGoogle(credential);
                  navigate(redirectTo, { replace: true });
                } catch (err) {
                  setStatus({ loading: false, error: err.message || 'Google sign-in failed.' });
                }
              }}
              onError={(msg) => setStatus({ loading: false, error: msg })}
            />

            <div style={{ marginTop: '1.5rem', paddingTop: '1.25rem', borderTop: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.9rem', textAlign: 'center' }}>
              <span>
                New to Sernite? <Link to="/register" style={{ color: '#0d9488', fontWeight: 600 }}>Create an account</Link>
              </span>
              <span style={{ fontSize: '0.84rem', color: '#64748b' }}>
                Administrator?{' '}
                <Link to="/admin/login" style={{ color: '#0f243e', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                  <Shield size={13} /> Admin Portal Login
                </Link>
              </span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
