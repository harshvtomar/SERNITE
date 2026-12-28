import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Search, Mail, FileText, Trash2, CheckCircle2, AlertCircle, Save, Download } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { api } from '../services/api';

const CONTACT_STATUSES = ['New', 'In Review', 'Responded', 'Resolved', 'Archived'];
const INQUIRY_STATUSES = ['New', 'In Review', 'Proposal Sent', 'Responded', 'Resolved', 'Archived'];

export default function ManageInquiriesPage() {
  const [viewType, setViewType] = useState('inquiries'); // 'inquiries' | 'contacts'
  const [statusFilter, setStatusFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [inquiries, setInquiries] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [selected, setSelected] = useState(null);
  const [editStatus, setEditStatus] = useState('New');
  const [editNotes, setEditNotes] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState({ type: '', text: '' });

  const loadRecords = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (statusFilter !== 'All') params.set('status', statusFilter);
      if (search.trim()) params.set('search', search.trim());
      const qs = params.toString() ? `?${params.toString()}` : '';

      const [inqRes, contRes] = await Promise.all([api.getInquiries(qs), api.getContacts(qs)]);
      setInquiries(inqRes.inquiries || []);
      setContacts(contRes.contacts || []);
    } catch (err) {
      setFeedback({ type: 'error', text: err.message || 'Failed to retrieve inquiries.' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRecords();
  }, [statusFilter]);

  const selectItem = (item, type) => {
    setSelected({ ...item, _recordType: type });
    setEditStatus(item.status || 'New');
    setEditNotes(item.adminNotes || '');
    setFeedback({ type: '', text: '' });
  };

  const handleSaveUpdate = async (e) => {
    e.preventDefault();
    if (!selected) return;
    setSaving(true);
    try {
      if (selected._recordType === 'inquiries') {
        const res = await api.updateInquiry(selected._id, { status: editStatus, adminNotes: editNotes });
        setSelected({ ...res.inquiry, _recordType: 'inquiries' });
      } else {
        const res = await api.updateContact(selected._id, { status: editStatus, adminNotes: editNotes });
        setSelected({ ...res.contact, _recordType: 'contacts' });
      }
      setFeedback({ type: 'success', text: 'Inquiry status and notes updated in MongoDB.' });
      loadRecords();
    } catch (err) {
      setFeedback({ type: 'error', text: err.message || 'Failed to update inquiry.' });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id, type) => {
    if (!window.confirm('Are you sure you want to permanently delete this inquiry record?')) return;
    try {
      if (type === 'inquiries') await api.deleteInquiry(id);
      else await api.deleteContact(id);
      if (selected?._id === id) setSelected(null);
      setFeedback({ type: 'success', text: 'Record deleted successfully.' });
      loadRecords();
    } catch (err) {
      setFeedback({ type: 'error', text: err.message || 'Delete failed.' });
    }
  };


  const exportCsv = () => {
    const rows = viewType === 'inquiries' ? inquiries : contacts;
    if (!rows.length) return;
    const headers =
      viewType === 'inquiries'
        ? ['Name', 'Email', 'Phone', 'Company', 'Service', 'Industry', 'Budget', 'Timeline', 'Status', 'CreatedAt']
        : ['Name', 'Email', 'Phone', 'Company', 'Subject', 'Status', 'CreatedAt'];
    const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const lines = [
      headers.join(','),
      ...rows.map((r) =>
        (viewType === 'inquiries'
          ? [r.name, r.email, r.phone, r.company, r.serviceInterest, r.industry, r.budgetRange, r.timeline, r.status, r.createdAt]
          : [r.name, r.email, r.phone, r.company, r.subject, r.status, r.createdAt]
        )
          .map(esc)
          .join(',')
      ),
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sernite-${viewType}-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const activeList = viewType === 'inquiries' ? inquiries : contacts;
  const availableStatuses = viewType === 'inquiries' ? INQUIRY_STATUSES : CONTACT_STATUSES;

  return (
    <>
      <PageHeader
        eyebrow="Admin Inquiry Workflow"
        title="Manage Contact & Quote Inquiries"
        description="Review submitted contact messages and project quote requests, inspect full client details, record internal handling notes, and update workflow status."
        breadcrumbs={[
          { label: 'Admin Dashboard', to: '/admin' },
          { label: 'Manage Contact Inquiries' },
        ]}
        actions={
          <>
            <button type="button" className="btn btn-primary btn-sm" onClick={exportCsv} disabled={activeList.length === 0}>
              <Download size={15} /> Export CSV
            </button>
            <Link to="/admin" className="btn btn-outline-light btn-sm">
              <ArrowLeft size={15} /> Back to Admin Dashboard
            </Link>
          </>
        }
      />

      <section className="section">
        <div className="container">
          {feedback.text && (
            <div className={`alert ${feedback.type === 'error' ? 'alert-error' : 'alert-success'}`}>
              {feedback.type === 'error' ? <AlertCircle size={18} /> : <CheckCircle2 size={18} />}
              <span>{feedback.text}</span>
            </div>
          )}

          {/* Filter Bar */}
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', marginBottom: '1.75rem' }}>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              <button
                type="button"
                className={`tab-btn ${viewType === 'inquiries' ? 'active' : ''}`}
                onClick={() => {
                  setViewType('inquiries');
                  setSelected(null);
                }}
              >
                <FileText size={15} /> Quote Inquiries ({inquiries.length})
              </button>
              <button
                type="button"
                className={`tab-btn ${viewType === 'contacts' ? 'active' : ''}`}
                onClick={() => {
                  setViewType('contacts');
                  setSelected(null);
                }}
              >
                <Mail size={15} /> Contact Messages ({contacts.length})
              </button>
            </div>

            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              <select
                className="form-select"
                style={{ width: 'auto' }}
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                aria-label="Filter by status"
              >
                <option value="All">All Statuses</option>
                {availableStatuses.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  loadRecords();
                }}
                style={{ display: 'flex', gap: '0.4rem' }}
              >
                <div style={{ position: 'relative' }}>
                  <Search size={15} color="#64748b" style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)' }} />
                  <input
                    className="form-input"
                    style={{ paddingLeft: '2rem', width: '220px' }}
                    placeholder="Search client or message..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>
                <button type="submit" className="btn btn-navy btn-sm">Search</button>
              </form>
            </div>
          </div>

          {loading ? (
            <div className="spinner-wrap"><div className="spinner" /><span>Loading inquiries...</span></div>
          ) : (
            <div className="grid grid-3" style={{ gap: '1.75rem', alignItems: 'start' }}>
              {/* List Table */}
              <div className="table-wrap span-2">
                {activeList.length === 0 ? (
                  <div style={{ padding: '2rem', textAlign: 'center', color: '#64748b' }}>
                    No records match your current filter.
                  </div>
                ) : (
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Contact</th>
                        <th>{viewType === 'inquiries' ? 'Service & Budget' : 'Subject'}</th>
                        <th>Date</th>
                        <th>Status</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {activeList.map((item) => (
                        <tr
                          key={item._id}
                          style={{
                            cursor: 'pointer',
                            background: selected?._id === item._id ? '#f0fafa' : undefined,
                          }}
                          onClick={() => selectItem(item, viewType)}
                        >
                          <td>
                            <strong>{item.name}</strong>
                            <div style={{ fontSize: '0.78rem', color: '#64748b' }}>{item.email}</div>
                          </td>
                          <td>
                            {viewType === 'inquiries' ? (
                              <>
                                <strong>{item.serviceInterest}</strong>
                                <div style={{ fontSize: '0.78rem', color: '#64748b' }}>{item.budgetRange} · {item.timeline}</div>
                              </>
                            ) : (
                              <strong>{item.subject}</strong>
                            )}
                          </td>
                          <td style={{ whiteSpace: 'nowrap', fontSize: '0.84rem' }}>
                            {new Date(item.createdAt).toLocaleDateString()}
                          </td>
                          <td>
                            <span className={`badge ${item.status === 'New' ? 'badge-warning' : item.status === 'Resolved' ? 'badge-success' : ''}`}>
                              {item.status}
                            </span>
                          </td>
                          <td onClick={(e) => e.stopPropagation()}>
                            <button
                              type="button"
                              className="btn btn-danger btn-sm"
                              onClick={() => handleDelete(item._id, viewType)}
                              aria-label="Delete inquiry"
                            >
                              <Trash2 size={14} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>

              {/* Detailed Inspection & Status Update Panel */}
              <div className="form-card">
                {!selected ? (
                  <div style={{ textAlign: 'center', padding: '2rem 0.5rem', color: '#64748b' }}>
                    <Mail size={32} color="#94a3b8" style={{ margin: '0 auto 0.75rem' }} />
                    <h4 style={{ marginBottom: '0.35rem' }}>Select an Inquiry</h4>
                    <p style={{ fontSize: '0.88rem' }}>Click any row in the table to view full contact details, message content, and update its workflow status.</p>
                  </div>
                ) : (
                  <div>
                    <span className="badge" style={{ marginBottom: '0.5rem' }}>
                      {selected._recordType === 'inquiries' ? 'Quote Request' : 'Contact Message'}
                    </span>
                    <h3 style={{ marginBottom: '0.25rem' }}>{selected.name}</h3>
                    <p style={{ fontSize: '0.85rem', color: '#64748b', marginBottom: '1rem' }}>
                      {selected.email} {selected.phone ? `· ${selected.phone}` : ''}
                      {selected.company ? ` · ${selected.company}` : ''}
                    </p>

                    <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '8px', border: '1px solid #e2e8f0', marginBottom: '1.25rem', fontSize: '0.9rem' }}>
                      {selected._recordType === 'inquiries' ? (
                        <>
                          <div style={{ marginBottom: '0.4rem' }}><strong>Service:</strong> {selected.serviceInterest}</div>
                          <div style={{ marginBottom: '0.4rem' }}><strong>Industry:</strong> {selected.industry}</div>
                          <div style={{ marginBottom: '0.4rem' }}><strong>Budget / Timeline:</strong> {selected.budgetRange} · {selected.timeline}</div>
                          <div style={{ marginTop: '0.65rem' }}><strong>Project Description:</strong><p style={{ marginTop: '0.25rem', color: '#334155' }}>{selected.projectDescription}</p></div>
                          {selected.requirements && (
                            <div style={{ marginTop: '0.65rem' }}><strong>Requirements:</strong><p style={{ marginTop: '0.25rem', color: '#334155' }}>{selected.requirements}</p></div>
                          )}
                        </>
                      ) : (
                        <>
                          <div style={{ marginBottom: '0.5rem' }}><strong>Subject:</strong> {selected.subject}</div>
                          <div><strong>Message:</strong><p style={{ marginTop: '0.25rem', color: '#334155' }}>{selected.message}</p></div>
                        </>
                      )}
                      <div style={{ marginTop: '0.75rem', fontSize: '0.78rem', color: '#64748b' }}>
                        Submitted: {new Date(selected.createdAt).toLocaleString()}
                      </div>
                    </div>

                    <form onSubmit={handleSaveUpdate}>
                      <div className="form-group">
                        <label className="form-label" htmlFor="inq-status">Workflow Status</label>
                        <select id="inq-status" className="form-select" value={editStatus} onChange={(e) => setEditStatus(e.target.value)}>
                          {availableStatuses.map((s) => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>
                      </div>
                      <div className="form-group">
                        <label className="form-label" htmlFor="inq-notes">Internal Admin Notes</label>
                        <textarea
                          id="inq-notes"
                          className="form-textarea"
                          style={{ minHeight: '90px' }}
                          value={editNotes}
                          onChange={(e) => setEditNotes(e.target.value)}
                          placeholder="Record follow-up notes, assigned architect, or proposal details..."
                        />
                      </div>
                      <button type="submit" className="btn btn-primary btn-sm" style={{ width: '100%' }} disabled={saving}>
                        <Save size={15} /> {saving ? 'Saving Update...' : 'Save Status & Notes'}
                      </button>
                    </form>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
