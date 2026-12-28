import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Calendar, Clock, ArrowRight } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { api } from '../services/api';

export default function BlogListPage() {
  const [blogs, setBlogs] = useState([]);
  const [categories, setCategories] = useState([]);
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({ totalPages: 1, total: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchBlogs = (p = page, cat = category, q = search) => {
    setLoading(true);
    setError('');
    const params = new URLSearchParams({ page: String(p), limit: '6' });
    if (cat !== 'All') params.set('category', cat);
    if (q.trim()) params.set('search', q.trim());

    api
      .getBlogs(`?${params.toString()}`)
      .then((res) => {
        setBlogs(res.blogs || []);
        if (res.categories?.length) setCategories(res.categories);
        setPagination(res.pagination || { totalPages: 1, total: 0 });
      })
      .catch((err) => setError(err.message || 'Unable to load blog articles.'))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchBlogs(page, category, search);
  }, [page, category]);

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(1);
    fetchBlogs(1, category, search);
  };

  return (
    <>
      <PageHeader
        eyebrow="Engineering Blog & Insights"
        title="Technical Articles, Playbooks & Industry Perspectives"
        description="Practical insights from Sernite’s architects, designers, and engineers on MERN architecture, cloud modernization, mobile engineering, and enterprise AI."
        breadcrumbs={[{ label: 'Blog' }]}
      />

      <section className="section">
        <div className="container">
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
            <div className="tab-bar" style={{ marginBottom: 0, borderBottom: 'none', paddingBottom: 0 }}>
              {['All', ...categories].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`tab-btn ${category === cat ? 'active' : ''}`}
                  onClick={() => {
                    setCategory(cat);
                    setPage(1);
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>

            <form onSubmit={handleSearch} style={{ display: 'flex', gap: '0.5rem', minWidth: '280px' }}>
              <div style={{ position: 'relative', flex: 1 }}>
                <Search size={16} color="#64748b" style={{ position: 'absolute', left: '11px', top: '50%', transform: 'translateY(-50%)' }} />
                <input
                  type="text"
                  className="form-input"
                  style={{ paddingLeft: '2.2rem' }}
                  placeholder="Search articles..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <button type="submit" className="btn btn-navy btn-sm">Filter</button>
            </form>
          </div>

          {error && <div className="alert alert-error" role="alert">{error}</div>}
          {loading ? (
            <div className="spinner-wrap"><div className="spinner" /><span>Loading articles...</span></div>
          ) : blogs.length === 0 ? (
            <div className="alert alert-info">No blog articles found matching your criteria.</div>
          ) : (
            <>
              <div className="grid grid-3">
                {blogs.map((post) => (
                  <Link to={`/blog/${post.slug}`} key={post._id} className="card card-hover">
                    <div className="visual-banner" style={{ height: '145px' }}>
                      <span className="badge" style={{ background: 'rgba(255,255,255,0.2)', color: '#fff', alignSelf: 'flex-start' }}>
                        {post.category}
                      </span>
                      <span style={{ fontSize: '0.8rem', color: '#e2e8f0', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                        <Clock size={13} /> {post.readTime || '5 min read'}
                      </span>
                    </div>
                    <h2 className="card-title">{post.title}</h2>
                    <p className="card-text">{post.summary}</p>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.82rem', color: '#64748b', marginTop: 'auto', paddingTop: '0.85rem', borderTop: '1px solid #f1f5f9' }}>
                      <span>{post.author}</span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                        <Calendar size={13} /> {new Date(post.publishedAt).toLocaleDateString()}
                      </span>
                    </div>
                    <span className="card-link" style={{ marginTop: '0.75rem' }}>
                      Read Article <ArrowRight size={14} />
                    </span>
                  </Link>
                ))}
              </div>

              {pagination.totalPages > 1 && (
                <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginTop: '2.5rem' }}>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    disabled={page <= 1}
                    onClick={() => setPage((p) => p - 1)}
                  >
                    Previous
                  </button>
                  <span style={{ display: 'inline-flex', alignItems: 'center', padding: '0 0.85rem', fontSize: '0.9rem', fontWeight: 600 }}>
                    Page {page} of {pagination.totalPages}
                  </span>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    disabled={page >= pagination.totalPages}
                    onClick={() => setPage((p) => p + 1)}
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </>
  );
}
