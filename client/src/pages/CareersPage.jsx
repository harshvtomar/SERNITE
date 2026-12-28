import React, { useEffect, useState } from 'react';
import { Briefcase, MapPin, Clock, CheckCircle2, AlertCircle, Upload, X } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function CareersPage() {
  const { user } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [applyingJob, setApplyingJob] = useState(null);
  const [form, setForm] = useState({
    applicantName: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    experienceYears: '2-4 years',
    portfolioUrl: '',
    resumeUrl: '',
    coverLetter: '',
  });
  const [resumeFile, setResumeFile] = useState(null);
  const [status, setStatus] = useState({ loading: false, success: '', error: '' });

  useEffect(() => {
    if (user) {
      setForm((prev) => ({
        ...prev,
        applicantName: prev.applicantName || user.name || '',
        email: prev.email || user.email || '',
        phone: prev.phone || user.phone || '',
      }));
    }
  }, [user]);

  useEffect(() => {
    api
      .getJobs()
      .then((res) => setJobs(res.jobs || []))
      .catch((err) => setLoadError(err.message || 'Unable to load open positions.'))
      .finally(() => setLoading(false));
  }, []);

  const openApplyModal = (job) => {
    setApplyingJob(job);
    setStatus({ loading: false, success: '', error: '' });
    setResumeFile(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.applicantName.trim() || !/^\S+@\S+\.\S+$/.test(form.email) || form.phone.trim().length < 7) {
      return setStatus({ loading: false, success: '', error: 'Please provide a valid name, email, and phone number.' });
    }

    setStatus({ loading: true, success: '', error: '' });
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      if (resumeFile) fd.append('resume', resumeFile);

      const res = await api.applyForJob(applyingJob._id, fd);
      setStatus({ loading: false, success: res.message, error: '' });
      setResumeFile(null);
      setForm((prev) => ({ ...prev, portfolioUrl: '', resumeUrl: '', coverLetter: '' }));
    } catch (err) {
      setStatus({ loading: false, success: '', error: err.message || 'Application submission failed.' });
    }
  };

  return (
    <>
      <PageHeader
        eyebrow="Careers at Sernite"
        title="Build High-Impact Software With Senior Peers"
        description="Join a product-minded engineering team solving challenging full-stack, mobile, cloud, and AI problems for modern businesses."
        breadcrumbs={[{ label: 'Careers / Job Opportunities' }]}
      />

      <section className="section">
        <div className="container">
          <div className="section-header">
            <div className="eyebrow">Open Positions</div>
            <h2 className="section-title">Current Job Opportunities</h2>
            <p className="section-subtitle">
              All job listings and submitted candidate applications are stored directly in our MongoDB Careers system.
            </p>
          </div>

          {loadError && <div className="alert alert-error" role="alert">{loadError}</div>}
          {loading ? (
            <div className="spinner-wrap"><div className="spinner" /><span>Loading open positions...</span></div>
          ) : jobs.length === 0 ? (
            <div className="alert alert-info">No open positions are listed at the moment. Please check back soon.</div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {jobs.map((job) => (
                <div className="card" key={job._id}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', marginBottom: '0.85rem' }}>
                    <div>
                      <span className="badge" style={{ marginBottom: '0.5rem' }}>{job.department}</span>
                      <h3 style={{ fontSize: '1.35rem' }}>{job.title}</h3>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginTop: '0.45rem', fontSize: '0.86rem', color: '#64748b' }}>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}><MapPin size={15} /> {job.location}</span>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}><Briefcase size={15} /> {job.employmentType}</span>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}><Clock size={15} /> {job.experienceLevel}</span>
                      </div>
                    </div>
                    <button type="button" className="btn btn-primary" onClick={() => openApplyModal(job)}>
                      Apply Now
                    </button>
                  </div>

                  <p style={{ marginBottom: '1rem', color: '#334155' }}>{job.summary}</p>

                  <div className="grid grid-2" style={{ gap: '1.25rem' }}>
                    {job.responsibilities?.length > 0 && (
                      <div>
                        <h4 style={{ fontSize: '0.92rem', marginBottom: '0.45rem' }}>Key Responsibilities</h4>
                        <ul style={{ paddingLeft: '1.1rem', fontSize: '0.88rem', color: '#475569' }}>
                          {job.responsibilities.map((r, i) => <li key={i} style={{ marginBottom: '0.25rem' }}>{r}</li>)}
                        </ul>
                      </div>
                    )}
                    {job.requirements?.length > 0 && (
                      <div>
                        <h4 style={{ fontSize: '0.92rem', marginBottom: '0.45rem' }}>Requirements</h4>
                        <ul style={{ paddingLeft: '1.1rem', fontSize: '0.88rem', color: '#475569' }}>
                          {job.requirements.map((r, i) => <li key={i} style={{ marginBottom: '0.25rem' }}>{r}</li>)}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {applyingJob && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" onClick={() => setApplyingJob(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <div>
                <div className="eyebrow" style={{ marginBottom: '0.25rem' }}>Job Application</div>
                <h3>{applyingJob.title}</h3>
              </div>
              <button type="button" className="btn btn-outline btn-sm" onClick={() => setApplyingJob(null)}>
                <X size={16} />
              </button>
            </div>

            {status.success && (
              <div className="alert alert-success">
                <CheckCircle2 size={20} style={{ flexShrink: 0 }} />
                <span>{status.success}</span>
              </div>
            )}
            {status.error && (
              <div className="alert alert-error">
                <AlertCircle size={20} style={{ flexShrink: 0 }} />
                <span>{status.error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label" htmlFor="app-name">Full Name *</label>
                  <input id="app-name" className="form-input" value={form.applicantName} onChange={(e) => setForm({ ...form, applicantName: e.target.value })} required />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="app-email">Email Address *</label>
                  <input id="app-email" type="email" className="form-input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="app-phone">Phone Number *</label>
                  <input id="app-phone" className="form-input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="app-exp">Years of Experience</label>
                  <select id="app-exp" className="form-select" value={form.experienceYears} onChange={(e) => setForm({ ...form, experienceYears: e.target.value })}>
                    <option>0-1 years (Fresher / Intern)</option>
                    <option>1-2 years</option>
                    <option>2-4 years</option>
                    <option>4-7 years</option>
                    <option>7+ years</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="app-portfolio">GitHub / Portfolio URL</label>
                  <input id="app-portfolio" className="form-input" placeholder="https://github.com/username" value={form.portfolioUrl} onChange={(e) => setForm({ ...form, portfolioUrl: e.target.value })} />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="app-resume-url">Resume Link (Optional)</label>
                  <input id="app-resume-url" className="form-input" placeholder="https://drive.google.com/..." value={form.resumeUrl} onChange={(e) => setForm({ ...form, resumeUrl: e.target.value })} />
                </div>
                <div className="form-group full">
                  <label className="form-label" htmlFor="app-file">Upload Resume File (PDF, DOC, DOCX — max 5MB)</label>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <input
                      id="app-file"
                      type="file"
                      accept=".pdf,.doc,.docx,.txt"
                      onChange={(e) => setResumeFile(e.target.files?.[0] || null)}
                      className="form-input"
                    />
                  </div>
                </div>
                <div className="form-group full">
                  <label className="form-label" htmlFor="app-cover">Brief Cover Note</label>
                  <textarea id="app-cover" className="form-textarea" value={form.coverLetter} onChange={(e) => setForm({ ...form, coverLetter: e.target.value })} placeholder="Highlight relevant projects or experience..." />
                </div>
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={status.loading}>
                <Upload size={16} />
                {status.loading ? 'Submitting Application...' : 'Submit Application'}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
