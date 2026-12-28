import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  LayoutDashboard, Users, Mail, FileText, FolderKanban, MessageSquareQuote,
  Briefcase, LogOut, Plus, Trash2, Edit3, CheckCircle2, AlertCircle, ArrowRight,
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function AdminDashboardPage() {
  const { admin, logoutAdmin } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState(searchParams.get('tab') || 'overview');

  const [stats, setStats] = useState(null);
  const [recentContacts, setRecentContacts] = useState([]);
  const [recentInquiries, setRecentInquiries] = useState([]);
  const [blogs, setBlogs] = useState([]);
  const [projects, setProjects] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState({ type: '', text: '' });

  // Inline create/edit form states
  const [blogPreview, setBlogPreview] = useState(false);
  const [blogForm, setBlogForm] = useState({ id: null, title: '', category: 'Web Engineering', author: admin?.name || 'Sernite Team', summary: '', content: '', readTime: '5 min read' });
  const [projForm, setProjForm] = useState({ id: null, title: '', category: 'Web Development', client: '', industry: '', summary: '', technologies: '', challenge: '', solution: '', isCaseStudy: false, featured: false });
  const [testForm, setTestForm] = useState({ id: null, clientName: '', role: '', company: '', serviceUsed: 'Web Development Services', rating: 5, quote: '' });
  const [jobForm, setJobForm] = useState({ id: null, title: '', department: 'Engineering', location: 'Remote / Hybrid', employmentType: 'Full-Time', experienceLevel: '2-5 Years', summary: '' });

  const flash = (type, text) => {
    setNotice({ type, text });
    setTimeout(() => setNotice({ type: '', text: '' }), 4000);
  };

  const loadAll = async () => {
    setLoading(true);
    try {
      const [statsRes, blogsRes, projRes, testRes, jobsRes, usersRes] = await Promise.all([
        api.getAdminStats(),
        api.getAdminBlogs(),
        api.getAdminProjects(),
        api.getAdminTestimonials(),
        api.getAdminJobs(),
        api.getAdminUsers(),
      ]);
      setStats(statsRes.stats);
      setRecentContacts(statsRes.recentContacts || []);
      setRecentInquiries(statsRes.recentInquiries || []);
      setBlogs(blogsRes.blogs || []);
      setProjects(projRes.projects || []);
      setTestimonials(testRes.testimonials || []);
      setJobs(jobsRes.jobs || []);
      setUsers(usersRes.users || []);
    } catch (err) {
      flash('error', err.message || 'Failed to load admin data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  // --- BLOG HANDLERS ---
  const saveBlog = async (e) => {
    e.preventDefault();
    try {
      if (blogForm.id) {
        await api.updateBlog(blogForm.id, blogForm);
        flash('success', 'Blog post updated.');
      } else {
        await api.createBlog(blogForm);
        flash('success', 'New blog post published.');
      }
      setBlogForm({ id: null, title: '', category: 'Web Engineering', author: admin?.name || 'Sernite Team', summary: '', content: '', readTime: '5 min read' });
      loadAll();
    } catch (err) {
      flash('error', err.message);
    }
  };

  const removeBlog = async (id) => {
    if (!window.confirm('Are you sure you want to permanently delete this blog post?')) return;
    try {
      await api.deleteBlog(id);
      flash('success', 'Blog post deleted.');
      loadAll();
    } catch (err) {
      flash('error', err.message);
    }
  };

  // --- PROJECT HANDLERS ---
  const saveProject = async (e) => {
    e.preventDefault();
    const payload = {
      ...projForm,
      technologies: projForm.technologies.split(',').map((t) => t.trim()).filter(Boolean),
    };
    try {
      if (projForm.id) {
        await api.updateProject(projForm.id, payload);
        flash('success', 'Project updated.');
      } else {
        await api.createProject(payload);
        flash('success', 'New project added to portfolio.');
      }
      setProjForm({ id: null, title: '', category: 'Web Development', client: '', industry: '', summary: '', technologies: '', challenge: '', solution: '', isCaseStudy: false, featured: false });
      loadAll();
    } catch (err) {
      flash('error', err.message);
    }
  };

  const removeProject = async (id) => {
    if (!window.confirm('Are you sure you want to permanently delete this project?')) return;
    try {
      await api.deleteProject(id);
      flash('success', 'Project deleted.');
      loadAll();
    } catch (err) {
      flash('error', err.message);
    }
  };

  const toggleProjectVisibility = async (proj) => {
    try {
      const nextPublished = proj.published === false;
      await api.updateProject(proj._id, { published: nextPublished });
      flash('success', `Project ${nextPublished ? 'published' : 'hidden from public pages'}.`);
      loadAll();
    } catch (err) {
      flash('error', err.message);
    }
  };

  const toggleTestimonialVisibility = async (t) => {
    try {
      const nextApproved = !t.approved;
      await api.updateTestimonial(t._id, { approved: nextApproved });
      flash('success', `Testimonial ${nextApproved ? 'approved for public display' : 'hidden from public pages'}.`);
      loadAll();
    } catch (err) {
      flash('error', err.message);
    }
  };

  // --- TESTIMONIAL HANDLERS ---
  const saveTestimonial = async (e) => {
    e.preventDefault();
    try {
      if (testForm.id) {
        await api.updateTestimonial(testForm.id, testForm);
        flash('success', 'Testimonial updated.');
      } else {
        await api.createTestimonial(testForm);
        flash('success', 'Testimonial added.');
      }
      setTestForm({ id: null, clientName: '', role: '', company: '', serviceUsed: 'Web Development Services', rating: 5, quote: '' });
      loadAll();
    } catch (err) {
      flash('error', err.message);
    }
  };

  const removeTestimonial = async (id) => {
    if (!window.confirm('Are you sure you want to permanently delete this testimonial?')) return;
    try {
      await api.deleteTestimonial(id);
      flash('success', 'Testimonial removed.');
      loadAll();
    } catch (err) {
      flash('error', err.message);
    }
  };

  // --- CAREER HANDLERS ---
  const saveJob = async (e) => {
    e.preventDefault();
    try {
      if (jobForm.id) {
        await api.updateJob(jobForm.id, jobForm);
        flash('success', 'Job listing updated.');
      } else {
        await api.createJob(jobForm);
        flash('success', 'Job listing published.');
      }
      setJobForm({ id: null, title: '', department: 'Engineering', location: 'Remote / Hybrid', employmentType: 'Full-Time', experienceLevel: '2-5 Years', summary: '' });
      loadAll();
    } catch (err) {
      flash('error', err.message);
    }
  };

  const removeJob = async (id) => {
    if (!window.confirm('Are you sure you want to permanently delete this job listing and its applications?')) return;
    try {
      await api.deleteJob(id);
      flash('success', 'Job listing deleted.');
      loadAll();
    } catch (err) {
      flash('error', err.message);
    }
  };

  const updateAppStatus = async (jobId, appId, status) => {
    try {
      await api.updateApplicationStatus(jobId, appId, status);
      flash('success', `Application status updated to ${status}.`);
      loadAll();
    } catch (err) {
      flash('error', err.message);
    }
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'blogs', label: `Blogs (${blogs.length})`, icon: FileText },
    { id: 'projects', label: `Portfolio / Projects (${projects.length})`, icon: FolderKanban },
    { id: 'testimonials', label: `Testimonials (${testimonials.length})`, icon: MessageSquareQuote },
    { id: 'careers', label: `Careers & Apps (${jobs.length})`, icon: Briefcase },
    { id: 'users', label: `Users (${users.length})`, icon: Users },
  ];

  return (
    <>
      <PageHeader
        eyebrow={`Admin Control Centre · Role: ${admin?.role || 'admin'}`}
        title="Sernite Admin Dashboard"
        description="Manage live website content, review platform metrics, publish blogs and portfolio projects, and process client inquiries."
        breadcrumbs={[{ label: 'Admin Dashboard' }]}
        actions={
          <>
            <Link to="/admin/inquiries" className="btn btn-primary btn-sm">
              <Mail size={15} /> Manage Contact & Quote Inquiries <ArrowRight size={15} />
            </Link>
            <button
              type="button"
              className="btn btn-outline-light btn-sm"
              onClick={() => {
                logoutAdmin();
                navigate('/admin/login');
              }}
            >
              <LogOut size={15} /> Admin Sign Out
            </button>
          </>
        }
      />

      <section className="section">
        <div className="container">
          {notice.text && (
            <div className={`alert ${notice.type === 'error' ? 'alert-error' : 'alert-success'}`}>
              {notice.type === 'error' ? <AlertCircle size={18} /> : <CheckCircle2 size={18} />}
              <span>{notice.text}</span>
            </div>
          )}

          <div className="tab-bar">
            {tabs.map((t) => {
              const Icon = t.icon;
              return (
                <button
                  key={t.id}
                  type="button"
                  className={`tab-btn ${activeTab === t.id ? 'active' : ''}`}
                  onClick={() => setActiveTab(t.id)}
                >
                  <Icon size={15} /> {t.label}
                </button>
              );
            })}
            <Link to="/admin/inquiries" className="tab-btn" style={{ borderColor: '#0d9488', color: '#0d9488' }}>
              <Mail size={15} /> Inquiries Console →
            </Link>
          </div>

          {loading ? (
            <div className="spinner-wrap"><div className="spinner" /><span>Loading dashboard data...</span></div>
          ) : (
            <>
              {/* OVERVIEW TAB */}
              {activeTab === 'overview' && stats && (
                <div>
                  <div className="grid grid-4" style={{ marginBottom: '2.25rem' }}>
                    <div className="stat-card">
                      <div className="stat-label">Registered Users</div>
                      <div className="stat-value">{stats.totalUsers}</div>
                    </div>
                    <div className="stat-card">
                      <div className="stat-label">Total Inquiries & Contacts</div>
                      <div className="stat-value">{stats.totalAllInquiries}</div>
                      <div style={{ fontSize: '0.8rem', color: '#0d9488', fontWeight: 600 }}>
                        {stats.newContacts + stats.newInquiries} New awaiting review
                      </div>
                    </div>
                    <div className="stat-card">
                      <div className="stat-label">Published Blogs & Projects</div>
                      <div className="stat-value">{stats.totalBlogs + stats.totalProjects}</div>
                      <div style={{ fontSize: '0.8rem', color: '#64748b' }}>
                        {stats.totalBlogs} Blogs · {stats.totalProjects} Projects
                      </div>
                    </div>
                    <div className="stat-card">
                      <div className="stat-label">Open Roles & Applications</div>
                      <div className="stat-value">{stats.totalApplications}</div>
                      <div style={{ fontSize: '0.8rem', color: '#64748b' }}>
                        Across {stats.openJobs} open job listings
                      </div>
                    </div>
                  </div>


                  {/* Platform Activity & Content Overview Chart */}
                  <div className="card" style={{ marginBottom: '2rem' }}>
                    <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>Platform Activity & Content Overview</h3>
                    {(() => {
                      const bars = [
                        { label: 'Users', value: stats.totalUsers || 0, color: '#0f243e' },
                        { label: 'Quotes', value: stats.totalInquiries || 0, color: '#0d9488' },
                        { label: 'Contacts', value: stats.totalContacts || 0, color: '#14b8a6' },
                        { label: 'Blogs', value: stats.totalBlogs || 0, color: '#1e426d' },
                        { label: 'Projects', value: stats.totalProjects || 0, color: '#0284c7' },
                        { label: 'Testimonials', value: stats.totalTestimonials || 0, color: '#059669' },
                        { label: 'Open Jobs', value: stats.openJobs || 0, color: '#6366f1' },
                      ];
                      const maxVal = Math.max(1, ...bars.map((b) => b.value));
                      return (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                          {bars.map((b) => (
                            <div key={b.label} style={{ display: 'grid', gridTemplateColumns: '105px 1fr 42px', alignItems: 'center', gap: '0.75rem', fontSize: '0.86rem' }}>
                              <span style={{ fontWeight: 600, color: 'var(--slate-600)' }}>{b.label}</span>
                              <div style={{ background: 'var(--slate-100)', borderRadius: '999px', height: '12px', overflow: 'hidden' }}>
                                <div style={{ width: `${Math.max(4, Math.round((b.value / maxVal) * 100))}%`, height: '100%', background: b.color, borderRadius: '999px', transition: 'width 0.3s ease' }} />
                              </div>
                              <strong style={{ textAlign: 'right', color: 'var(--navy-900)' }}>{b.value}</strong>
                            </div>
                          ))}
                        </div>
                      );
                    })()}
                  </div>

                  <div className="grid grid-2" style={{ gap: '2rem' }}>
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
                        <h3>Recent Quote Inquiries</h3>
                        <Link to="/admin/inquiries" className="card-link" style={{ marginTop: 0 }}>Manage All →</Link>
                      </div>
                      <div className="table-wrap">
                        <table className="data-table">
                          <thead><tr><th>Client</th><th>Service</th><th>Status</th></tr></thead>
                          <tbody>
                            {recentInquiries.map((q) => (
                              <tr key={q._id}>
                                <td><strong>{q.name}</strong><div style={{ fontSize: '0.78rem', color: '#64748b' }}>{q.company || q.email}</div></td>
                                <td>{q.serviceInterest}</td>
                                <td><span className="badge">{q.status}</span></td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
                        <h3>Recent Contact Messages</h3>
                        <Link to="/admin/inquiries" className="card-link" style={{ marginTop: 0 }}>Manage All →</Link>
                      </div>
                      <div className="table-wrap">
                        <table className="data-table">
                          <thead><tr><th>Sender</th><th>Subject</th><th>Status</th></tr></thead>
                          <tbody>
                            {recentContacts.map((c) => (
                              <tr key={c._id}>
                                <td><strong>{c.name}</strong><div style={{ fontSize: '0.78rem', color: '#64748b' }}>{c.email}</div></td>
                                <td>{c.subject}</td>
                                <td><span className="badge">{c.status}</span></td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* BLOGS TAB */}
              {activeTab === 'blogs' && (
                <div className="grid grid-3" style={{ gap: '2rem', alignItems: 'start' }}>
                  <form className="form-card" onSubmit={saveBlog}>
                    <h3 style={{ marginBottom: '1rem' }}>{blogForm.id ? 'Edit Blog Post' : 'Publish New Blog Post'}</h3>
                    <div className="form-group">
                      <label className="form-label">Title *</label>
                      <input className="form-input" value={blogForm.title} onChange={(e) => setBlogForm({ ...blogForm, title: e.target.value })} required />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Category *</label>
                      <input className="form-input" value={blogForm.category} onChange={(e) => setBlogForm({ ...blogForm, category: e.target.value })} required />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Author *</label>
                      <input className="form-input" value={blogForm.author} onChange={(e) => setBlogForm({ ...blogForm, author: e.target.value })} required />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Summary *</label>
                      <textarea className="form-textarea" style={{ minHeight: '75px' }} value={blogForm.summary} onChange={(e) => setBlogForm({ ...blogForm, summary: e.target.value })} required />
                    </div>
                    <div className="form-group">
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <label className="form-label" htmlFor="blog-body">Body Content (Markdown) *</label>
                        <button type="button" className="btn btn-outline btn-sm" style={{ padding: '0.2rem 0.55rem', fontSize: '0.75rem' }} onClick={() => setBlogPreview((p) => !p)}>
                          {blogPreview ? 'Write' : 'Preview'}
                        </button>
                      </div>
                      {blogPreview ? (
                        <div style={{ minHeight: '120px', padding: '0.75rem', border: '1px solid var(--slate-300)', borderRadius: '6px', background: 'var(--slate-50)', fontSize: '0.88rem', whiteSpace: 'pre-line' }}>
                          {blogForm.content || 'Nothing to preview yet...'}
                        </div>
                      ) : (
                        <textarea id="blog-body" className="form-textarea" value={blogForm.content} onChange={(e) => setBlogForm({ ...blogForm, content: e.target.value })} placeholder="Use ### for headings and - for bullets..." required />
                      )}
                    </div>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button type="submit" className="btn btn-primary btn-sm" style={{ flex: 1 }}>
                        <Plus size={15} /> {blogForm.id ? 'Update Post' : 'Publish Post'}
                      </button>
                      {blogForm.id && (
                        <button type="button" className="btn btn-outline btn-sm" onClick={() => setBlogForm({ id: null, title: '', category: 'Web Engineering', author: admin?.name || 'Sernite Team', summary: '', content: '', readTime: '5 min read' })}>Cancel</button>
                      )}
                    </div>
                  </form>

                  <div className="table-wrap span-2">
                    <table className="data-table">
                      <thead><tr><th>Title</th><th>Category</th><th>Author</th><th>Actions</th></tr></thead>
                      <tbody>
                        {blogs.map((b) => (
                          <tr key={b._id}>
                            <td><strong>{b.title}</strong><div style={{ fontSize: '0.78rem', color: '#64748b' }}>/blog/{b.slug}</div></td>
                            <td><span className="badge">{b.category}</span></td>
                            <td>{b.author}</td>
                            <td style={{ whiteSpace: 'nowrap' }}>
                              <button type="button" className="btn btn-outline btn-sm" style={{ marginRight: '0.35rem' }} onClick={() => setBlogForm({ id: b._id, title: b.title, category: b.category, author: b.author, summary: b.summary, content: b.content, readTime: b.readTime || '5 min read' })}><Edit3 size={14} /></button>
                              <button type="button" className="btn btn-danger btn-sm" onClick={() => removeBlog(b._id)}><Trash2 size={14} /></button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* PROJECTS TAB */}
              {activeTab === 'projects' && (
                <div className="grid grid-3" style={{ gap: '2rem', alignItems: 'start' }}>
                  <form className="form-card" onSubmit={saveProject}>
                    <h3 style={{ marginBottom: '1rem' }}>{projForm.id ? 'Edit Project' : 'Add Portfolio Project'}</h3>
                    <div className="form-group">
                      <label className="form-label">Project Title *</label>
                      <input className="form-input" value={projForm.title} onChange={(e) => setProjForm({ ...projForm, title: e.target.value })} required />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Category *</label>
                      <input className="form-input" value={projForm.category} onChange={(e) => setProjForm({ ...projForm, category: e.target.value })} required />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Client & Industry</label>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                        <input className="form-input" placeholder="Client" value={projForm.client} onChange={(e) => setProjForm({ ...projForm, client: e.target.value })} />
                        <input className="form-input" placeholder="Industry" value={projForm.industry} onChange={(e) => setProjForm({ ...projForm, industry: e.target.value })} />
                      </div>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Technologies (comma-separated)</label>
                      <input className="form-input" placeholder="React.js, Node.js, MongoDB" value={projForm.technologies} onChange={(e) => setProjForm({ ...projForm, technologies: e.target.value })} />
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="proj-summary">Summary *</label>
                      <textarea id="proj-summary" className="form-textarea" style={{ minHeight: '80px' }} value={projForm.summary} onChange={(e) => setProjForm({ ...projForm, summary: e.target.value })} required />
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="proj-challenge">Client Challenge (Case Study)</label>
                      <textarea id="proj-challenge" className="form-textarea" style={{ minHeight: '65px' }} placeholder="Business problem solved..." value={projForm.challenge} onChange={(e) => setProjForm({ ...projForm, challenge: e.target.value })} />
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="proj-solution">Proposed Solution (Case Study)</label>
                      <textarea id="proj-solution" className="form-textarea" style={{ minHeight: '65px' }} placeholder="Architecture & engineering approach..." value={projForm.solution} onChange={(e) => setProjForm({ ...projForm, solution: e.target.value })} />
                    </div>
                    <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', fontSize: '0.88rem' }}>
                      <label htmlFor="proj-featured"><input id="proj-featured" type="checkbox" checked={projForm.featured} onChange={(e) => setProjForm({ ...projForm, featured: e.target.checked })} /> Featured</label>
                      <label htmlFor="proj-casestudy"><input id="proj-casestudy" type="checkbox" checked={projForm.isCaseStudy} onChange={(e) => setProjForm({ ...projForm, isCaseStudy: e.target.checked })} /> Case Study</label>
                    </div>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button type="submit" className="btn btn-primary btn-sm" style={{ flex: 1 }}>
                        <Plus size={15} /> {projForm.id ? 'Update Project' : 'Save Project'}
                      </button>
                      {projForm.id && (
                        <button type="button" className="btn btn-outline btn-sm" onClick={() => setProjForm({ id: null, title: '', category: 'Web Development', client: '', industry: '', summary: '', technologies: '', challenge: '', solution: '', isCaseStudy: false, featured: false })}>Cancel</button>
                      )}
                    </div>
                  </form>

                  <div className="table-wrap span-2">
                    <table className="data-table">
                      <thead><tr><th>Project</th><th>Category</th><th>Flags</th><th>Actions</th></tr></thead>
                      <tbody>
                        {projects.map((p) => (
                          <tr key={p._id}>
                            <td><strong>{p.title}</strong><div style={{ fontSize: '0.78rem', color: '#64748b' }}>{p.client} · {p.industry}</div></td>
                            <td><span className="badge">{p.category}</span></td>
                            <td>
                              <div>{p.isCaseStudy ? 'Case Study' : 'Portfolio'}</div>
                              <button
                                type="button"
                                className="btn btn-outline btn-sm"
                                style={{ marginTop: '0.25rem', fontSize: '0.72rem', padding: '0.2rem 0.5rem' }}
                                onClick={() => toggleProjectVisibility(p)}
                              >
                                {p.published === false ? 'Hidden · Publish' : 'Published · Hide'}
                              </button>
                            </td>
                            <td style={{ whiteSpace: 'nowrap' }}>
                              <button type="button" className="btn btn-outline btn-sm" style={{ marginRight: '0.35rem' }} onClick={() => setProjForm({ id: p._id, title: p.title, category: p.category, client: p.client || '', industry: p.industry || '', summary: p.summary, technologies: (p.technologies || []).join(', '), challenge: p.challenge || '', solution: p.solution || '', isCaseStudy: !!p.isCaseStudy, featured: !!p.featured })}><Edit3 size={14} /></button>
                              <button type="button" className="btn btn-danger btn-sm" onClick={() => removeProject(p._id)}><Trash2 size={14} /></button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* TESTIMONIALS TAB */}
              {activeTab === 'testimonials' && (
                <div className="grid grid-3" style={{ gap: '2rem', alignItems: 'start' }}>
                  <form className="form-card" onSubmit={saveTestimonial}>
                    <h3 style={{ marginBottom: '1rem' }}>{testForm.id ? 'Edit Testimonial' : 'Add Client Testimonial'}</h3>
                    <div className="form-group">
                      <label className="form-label">Client Name *</label>
                      <input className="form-input" value={testForm.clientName} onChange={(e) => setTestForm({ ...testForm, clientName: e.target.value })} required />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Role & Company *</label>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                        <input className="form-input" placeholder="Role" value={testForm.role} onChange={(e) => setTestForm({ ...testForm, role: e.target.value })} required />
                        <input className="form-input" placeholder="Company" value={testForm.company} onChange={(e) => setTestForm({ ...testForm, company: e.target.value })} required />
                      </div>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Service Used</label>
                      <input className="form-input" value={testForm.serviceUsed} onChange={(e) => setTestForm({ ...testForm, serviceUsed: e.target.value })} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Quote *</label>
                      <textarea className="form-textarea" value={testForm.quote} onChange={(e) => setTestForm({ ...testForm, quote: e.target.value })} required />
                    </div>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button type="submit" className="btn btn-primary btn-sm" style={{ flex: 1 }}>
                        <Plus size={15} /> {testForm.id ? 'Update Testimonial' : 'Add Testimonial'}
                      </button>
                      {testForm.id && (
                        <button type="button" className="btn btn-outline btn-sm" onClick={() => setTestForm({ id: null, clientName: '', role: '', company: '', serviceUsed: 'Web Development Services', rating: 5, quote: '' })}>Cancel</button>
                      )}
                    </div>
                  </form>

                  <div className="table-wrap span-2">
                    <table className="data-table">
                      <thead><tr><th>Client</th><th>Quote</th><th>Actions</th></tr></thead>
                      <tbody>
                        {testimonials.map((t) => (
                          <tr key={t._id}>
                            <td><strong>{t.clientName}</strong><div style={{ fontSize: '0.78rem', color: '#64748b' }}>{t.role}, {t.company}</div></td>
                            <td style={{ fontSize: '0.86rem' }}>
                              <div>{t.quote}</div>
                              <button
                                type="button"
                                className="btn btn-outline btn-sm"
                                style={{ marginTop: '0.4rem', fontSize: '0.72rem', padding: '0.2rem 0.5rem' }}
                                onClick={() => toggleTestimonialVisibility(t)}
                              >
                                {t.approved ? 'Public · Hide' : 'Hidden · Approve'}
                              </button>
                            </td>
                            <td style={{ whiteSpace: 'nowrap' }}>
                              <button type="button" className="btn btn-outline btn-sm" style={{ marginRight: '0.35rem' }} onClick={() => setTestForm({ id: t._id, clientName: t.clientName, role: t.role, company: t.company, serviceUsed: t.serviceUsed || '', rating: t.rating || 5, quote: t.quote })}><Edit3 size={14} /></button>
                              <button type="button" className="btn btn-danger btn-sm" onClick={() => removeTestimonial(t._id)}><Trash2 size={14} /></button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* CAREERS & APPLICATIONS TAB */}
              {activeTab === 'careers' && (
                <div className="grid grid-3" style={{ gap: '2rem', alignItems: 'start' }}>
                  <form className="form-card" onSubmit={saveJob}>
                    <h3 style={{ marginBottom: '1rem' }}>{jobForm.id ? 'Edit Job Opening' : 'Post New Job Opening'}</h3>
                    <div className="form-group">
                      <label className="form-label">Job Title *</label>
                      <input className="form-input" value={jobForm.title} onChange={(e) => setJobForm({ ...jobForm, title: e.target.value })} required />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Department *</label>
                      <input className="form-input" value={jobForm.department} onChange={(e) => setJobForm({ ...jobForm, department: e.target.value })} required />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Location *</label>
                      <input className="form-input" value={jobForm.location} onChange={(e) => setJobForm({ ...jobForm, location: e.target.value })} required />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Summary *</label>
                      <textarea className="form-textarea" style={{ minHeight: '85px' }} value={jobForm.summary} onChange={(e) => setJobForm({ ...jobForm, summary: e.target.value })} required />
                    </div>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button type="submit" className="btn btn-primary btn-sm" style={{ flex: 1 }}>
                        <Plus size={15} /> {jobForm.id ? 'Update Job' : 'Publish Job Opening'}
                      </button>
                      {jobForm.id && (
                        <button type="button" className="btn btn-outline btn-sm" onClick={() => setJobForm({ id: null, title: '', department: 'Engineering', location: 'Remote / Hybrid', employmentType: 'Full-Time', experienceLevel: '2-5 Years', summary: '' })}>Cancel</button>
                      )}
                    </div>
                  </form>

                  <div className="span-2" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                    {jobs.map((job) => (
                      <div className="card" key={job._id}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                          <div>
                            <h4>{job.title}</h4>
                            <span style={{ fontSize: '0.82rem', color: '#64748b' }}>
                              {job.department} · {job.location} · {job.applications?.length || 0} applicant(s)
                            </span>
                          </div>
                          <div style={{ display: 'flex', gap: '0.35rem' }}>
                            <button type="button" className="btn btn-outline btn-sm" aria-label="Edit job" onClick={() => setJobForm({ id: job._id, title: job.title, department: job.department, location: job.location, employmentType: job.employmentType || 'Full-Time', experienceLevel: job.experienceLevel || '2-5 Years', summary: job.summary })}><Edit3 size={14} /></button>
                            <button type="button" className="btn btn-danger btn-sm" aria-label="Delete job" onClick={() => removeJob(job._id)}><Trash2 size={14} /></button>
                          </div>
                        </div>
                        {job.applications?.length > 0 && (
                          <div className="table-wrap">
                            <table className="data-table">
                              <thead><tr><th>Candidate</th><th>Experience</th><th>Status</th></tr></thead>
                              <tbody>
                                {job.applications.map((app) => (
                                  <tr key={app._id}>
                                    <td><strong>{app.applicantName}</strong><div style={{ fontSize: '0.78rem', color: '#64748b' }}>{app.email} · {app.phone}</div></td>
                                    <td>{app.experienceYears}</td>
                                    <td>
                                      <select
                                        className="form-select"
                                        style={{ padding: '0.35rem 0.6rem', fontSize: '0.82rem' }}
                                        value={app.status}
                                        onChange={(e) => updateAppStatus(job._id, app._id, e.target.value)}
                                      >
                                        {['Submitted', 'Shortlisted', 'Interviewing', 'Offered', 'Rejected'].map((st) => (
                                          <option key={st} value={st}>{st}</option>
                                        ))}
                                      </select>
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* USERS TAB */}
              {activeTab === 'users' && (
                <div className="table-wrap">
                  <table className="data-table">
                    <thead><tr><th>Name</th><th>Email</th><th>Company</th><th>Phone</th><th>Joined</th></tr></thead>
                    <tbody>
                      {users.map((u) => (
                        <tr key={u._id}>
                          <td><strong>{u.name}</strong></td>
                          <td>{u.email}</td>
                          <td>{u.company || '—'}</td>
                          <td>{u.phone || '—'}</td>
                          <td>{new Date(u.createdAt).toLocaleDateString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </>
  );
}
