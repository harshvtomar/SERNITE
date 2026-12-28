import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, FileText, Mail, Briefcase, LogOut, CheckCircle2, AlertCircle } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function UserDashboardPage() {
  const { user, setUser, logoutUser } = useAuth();
  const navigate = useNavigate();
  const [data, setData] = useState({ inquiries: [], contacts: [], applications: [] });
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [profileForm, setProfileForm] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    company: user?.company || '',
  });
  const [saveMsg, setSaveMsg] = useState({ success: '', error: '', saving: false });

  useEffect(() => {
    api
      .getUserDashboard()
      .then((res) => {
        setData(res.data || { inquiries: [], contacts: [], applications: [] });
        if (res.data?.user) {
          setProfileForm({
            name: res.data.user.name || '',
            phone: res.data.user.phone || '',
            company: res.data.user.company || '',
          });
        }
      })
      .catch((err) => setLoadError(err.message || 'Unable to load your dashboard records.'))
      .finally(() => setLoading(false));
  }, []);

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setSaveMsg({ success: '', error: '', saving: true });
    try {
      const res = await api.updateProfile(profileForm);
      setUser(res.user);
      setSaveMsg({ success: 'Profile updated successfully.', error: '', saving: false });
    } catch (err) {
      setSaveMsg({ success: '', error: err.message || 'Update failed.', saving: false });
    }
  };

  return (
    <>
      <PageHeader
        eyebrow="Protected Client Area"
        title={`Welcome, ${user?.name || 'Client'}`}
        description="Manage your account profile and track all project quote requests, contact inquiries, and job applications submitted to Sernite."
        breadcrumbs={[{ label: 'User Dashboard' }]}
        actions={
          <>
            <Link to="/request-quote" className="btn btn-primary btn-sm">New Quote Request</Link>
            <Link to="/contact" className="btn btn-outline-light btn-sm">Send Message</Link>
            <button
              type="button"
              className="btn btn-outline-light btn-sm"
              onClick={() => {
                logoutUser();
                navigate('/');
              }}
            >
              <LogOut size={15} /> Sign Out
            </button>
          </>
        }
      />

      <section className="section">
        <div className="container">
          {/* Summary KPIs */}
          <div className="grid grid-3" style={{ marginBottom: '2.5rem' }}>
            <div className="stat-card">
              <div className="stat-label" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <FileText size={16} color="#0d9488" /> Quote Requests
              </div>
              <div className="stat-value">{data.inquiries.length}</div>
            </div>
            <div className="stat-card">
              <div className="stat-label" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Mail size={16} color="#0d9488" /> Contact Messages
              </div>
              <div className="stat-value">{data.contacts.length}</div>
            </div>
            <div className="stat-card">
              <div className="stat-label" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Briefcase size={16} color="#0d9488" /> Career Applications
              </div>
              <div className="stat-value">{data.applications.length}</div>
            </div>
          </div>

          {loadError && <div className="alert alert-error" role="alert">{loadError}</div>}
          {loading ? (
            <div className="spinner-wrap"><div className="spinner" /><span>Loading your records...</span></div>
          ) : (
            <div className="grid grid-3" style={{ gap: '2rem', alignItems: 'start' }}>
              {/* Profile Card */}
              <div className="card">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '1rem' }}>
                  <div className="card-icon" style={{ marginBottom: 0 }}><User size={20} /></div>
                  <div>
                    <h3 className="card-title" style={{ marginBottom: 0 }}>Account Profile</h3>
                    <div style={{ fontSize: '0.82rem', color: '#64748b' }}>{user?.email}</div>
                  </div>
                </div>

                {saveMsg.success && <div className="alert alert-success"><CheckCircle2 size={16} />{saveMsg.success}</div>}
                {saveMsg.error && <div className="alert alert-error"><AlertCircle size={16} />{saveMsg.error}</div>}

                <form onSubmit={handleProfileUpdate}>
                  <div className="form-group">
                    <label className="form-label" htmlFor="prof-name">Full Name</label>
                    <input id="prof-name" className="form-input" value={profileForm.name} onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })} required />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="prof-phone">Phone</label>
                    <input id="prof-phone" className="form-input" value={profileForm.phone} onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })} />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="prof-company">Company</label>
                    <input id="prof-company" className="form-input" value={profileForm.company} onChange={(e) => setProfileForm({ ...profileForm, company: e.target.value })} />
                  </div>
                  <button type="submit" className="btn btn-navy btn-sm" style={{ width: '100%' }} disabled={saveMsg.saving}>
                    {saveMsg.saving ? 'Saving...' : 'Save Profile Changes'}
                  </button>
                </form>
              </div>

              {/* Activity Tables */}
              <div className="span-2" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                <div>
                  <h3 style={{ marginBottom: '0.85rem' }}>Submitted Quote Requests</h3>
                  {data.inquiries.length === 0 ? (
                    <div className="alert alert-info">You have not submitted any quote requests yet.</div>
                  ) : (
                    <div className="table-wrap">
                      <table className="data-table">
                        <thead>
                          <tr>
                            <th>Service</th>
                            <th>Budget & Timeline</th>
                            <th>Status</th>
                            <th>Submitted</th>
                          </tr>
                        </thead>
                        <tbody>
                          {data.inquiries.map((inq) => (
                            <tr key={inq._id}>
                              <td><strong>{inq.serviceInterest}</strong></td>
                              <td>{inq.budgetRange} · {inq.timeline}</td>
                              <td><span className="badge">{inq.status}</span></td>
                              <td>{new Date(inq.createdAt).toLocaleDateString()}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>

                <div>
                  <h3 style={{ marginBottom: '0.85rem' }}>Contact Messages</h3>
                  {data.contacts.length === 0 ? (
                    <div className="alert alert-info">No contact messages submitted under your account yet.</div>
                  ) : (
                    <div className="table-wrap">
                      <table className="data-table">
                        <thead>
                          <tr>
                            <th>Subject</th>
                            <th>Status</th>
                            <th>Submitted</th>
                          </tr>
                        </thead>
                        <tbody>
                          {data.contacts.map((c) => (
                            <tr key={c._id}>
                              <td><strong>{c.subject}</strong></td>
                              <td><span className="badge">{c.status}</span></td>
                              <td>{new Date(c.createdAt).toLocaleDateString()}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>

                <div>
                  <h3 style={{ marginBottom: '0.85rem' }}>Career Applications</h3>
                  {data.applications.length === 0 ? (
                    <div className="alert alert-info">No career applications submitted yet.</div>
                  ) : (
                    <div className="table-wrap">
                      <table className="data-table">
                        <thead>
                          <tr>
                            <th>Position</th>
                            <th>Department</th>
                            <th>Status</th>
                            <th>Applied</th>
                          </tr>
                        </thead>
                        <tbody>
                          {data.applications.map((a) => (
                            <tr key={a.id}>
                              <td><strong>{a.jobTitle}</strong></td>
                              <td>{a.department}</td>
                              <td><span className="badge">{a.status}</span></td>
                              <td>{new Date(a.appliedAt).toLocaleDateString()}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
