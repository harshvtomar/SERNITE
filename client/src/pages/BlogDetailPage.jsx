import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, User, ArrowRight } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { api } from '../services/api';

export default function BlogDetailPage() {
  const { slug } = useParams();
  const [blog, setBlog] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');
    api
      .getBlogBySlug(slug)
      .then((res) => {
        setBlog(res.blog);
        setRelated(res.related || []);
      })
      .catch((err) => setError(err.message || 'Article not found.'))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <div className="spinner-wrap" style={{ minHeight: '50vh' }}>
        <div className="spinner" />
        <span>Loading article...</span>
      </div>
    );
  }

  if (error || !blog) {
    return (
      <section className="section">
        <div className="container" style={{ maxWidth: '720px' }}>
          <div className="alert alert-error">{error || 'Blog post not found.'}</div>
          <Link to="/blog" className="btn btn-navy">
            <ArrowLeft size={16} /> Back to Blog Listing
          </Link>
        </div>
      </section>
    );
  }


  const renderInline = (text) =>
    text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={i}>{part.slice(2, -2)}</strong>;
      }
      if (part.startsWith('`') && part.endsWith('`')) {
        return (
          <code key={i} style={{ background: 'var(--slate-100)', padding: '0.1rem 0.35rem', borderRadius: '4px', fontSize: '0.9em' }}>
            {part.slice(1, -1)}
          </code>
        );
      }
      return part;
    });

  const blocks = (blog.content || '').split('\n\n');

  return (
    <>
      <PageHeader
        eyebrow={blog.category}
        title={blog.title}
        description={blog.summary}
        breadcrumbs={[
          { label: 'Blog', to: '/blog' },
          { label: blog.title },
        ]}
      />

      <section className="section">
        <div className="container" style={{ maxWidth: '860px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem', alignItems: 'center', paddingBottom: '1.25rem', marginBottom: '2rem', borderBottom: '1px solid #e2e8f0', fontSize: '0.9rem', color: '#475569' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontWeight: 600, color: '#0f243e' }}>
              <User size={16} color="#0d9488" /> {blog.author} {blog.authorRole ? `(${blog.authorRole})` : ''}
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
              <Calendar size={16} color="#0d9488" /> {new Date(blog.publishedAt).toLocaleDateString()}
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
              <Clock size={16} color="#0d9488" /> {blog.readTime || '5 min read'}
            </span>
          </div>

          <article style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem', fontSize: '1.05rem', color: '#334155' }}>
            {blocks.map((block, idx) => {
              if (block.startsWith('### ')) {
                return <h3 key={idx} style={{ fontSize: '1.35rem', marginTop: '0.85rem' }}>{block.replace('### ', '')}</h3>;
              }
              const lines = block.split('\n');
              if (lines.every((l) => l.trim().startsWith('- '))) {
                return (
                  <ul key={idx} style={{ paddingLeft: '1.4rem', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                    {lines.map((l, li) => (
                      <li key={li}>{renderInline(l.trim().slice(2))}</li>
                    ))}
                  </ul>
                );
              }
              return <p key={idx} style={{ whiteSpace: 'pre-line' }}>{renderInline(block)}</p>;
            })}
          </article>

          {blog.tags?.length > 0 && (
            <div style={{ marginTop: '2.25rem', paddingTop: '1.25rem', borderTop: '1px solid #e2e8f0' }}>
              <div className="pill-list">
                {blog.tags.map((tag) => (
                  <span className="tech-pill" key={tag}>#{tag}</span>
                ))}
              </div>
            </div>
          )}

          <div style={{ marginTop: '2.25rem' }}>
            <Link to="/blog" className="btn btn-outline">
              <ArrowLeft size={16} /> Back to All Articles
            </Link>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section section-alt">
          <div className="container">
            <h3 style={{ marginBottom: '1.5rem' }}>Related Articles in {blog.category}</h3>
            <div className="grid grid-3">
              {related.map((post) => (
                <Link to={`/blog/${post.slug}`} key={post._id} className="card card-hover">
                  <span className="badge" style={{ alignSelf: 'flex-start', marginBottom: '0.65rem' }}>{post.category}</span>
                  <h4 className="card-title">{post.title}</h4>
                  <p className="card-text">{post.summary}</p>
                  <span className="card-link">Read Article <ArrowRight size={14} /></span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
