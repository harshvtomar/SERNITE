/**
 * Phase 6 — Automated Live Functional & Persistence Verification Script
 * Usage:
 *   node scripts/verify_live_deployment.mjs --backend=https://your-api.onrender.com --admin-email=admin@sernite.com --admin-pass=...
 */
const args = Object.fromEntries(
  process.argv.slice(2).map((a) => {
    const [k, ...v] = a.replace(/^--/, '').split('=');
    return [k, v.join('=')];
  })
);

const BACKEND = (args.backend || process.env.BACKEND_URL || '').replace(/\/$/, '');
const ADMIN_EMAIL = args['admin-email'] || process.env.SEED_ADMIN_EMAIL || 'admin@sernite.com';
const ADMIN_PASS = args['admin-pass'] || process.env.SEED_ADMIN_PASSWORD;

if (!BACKEND || !ADMIN_PASS) {
  console.error('Usage: node scripts/verify_live_deployment.mjs --backend=https://<api-host> --admin-email=admin@sernite.com --admin-pass=<password>');
  process.exit(1);
}

const ts = Date.now();
const syntheticEmail = `eval.${ts}@sernite-test.example`;
const syntheticPass = `EvalPass!${String(ts).slice(-4)}`;
const results = [];

async function step(name, fn) {
  try {
    const detail = await fn();
    results.push({ name, status: 'PASS', detail });
    console.log(`[PASS] ${name}: ${detail}`);
  } catch (err) {
    results.push({ name, status: 'FAIL', detail: err.message });
    console.error(`[FAIL] ${name}: ${err.message}`);
  }
}

async function api(path, { method = 'GET', body, token } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;
  const res = await fetch(`${BACKEND}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`HTTP ${res.status}: ${data.message || 'Request failed'}`);
  return data;
}

let userToken = '';
let adminToken = '';
let createdContactId = '';
let createdInquiryId = '';
let createdBlogId = '';
let createdProjectId = '';
let createdTestId = '';

await step('1. Health Check', async () => {
  const d = await api('/api/health');
  return d.status;
});

await step('2. User Registration', async () => {
  const d = await api('/api/auth/register', {
    method: 'POST',
    body: { name: 'Eval User', email: syntheticEmail, password: syntheticPass, company: 'Eval Corp' },
  });
  userToken = d.token;
  return `User ID ${d.user.id}`;
});

await step('3. User Login', async () => {
  const d = await api('/api/auth/login', {
    method: 'POST',
    body: { email: syntheticEmail, password: syntheticPass },
  });
  userToken = d.token;
  return 'JWT issued';
});

await step('4. Contact Form Submission', async () => {
  const d = await api('/api/contacts', {
    method: 'POST',
    token: userToken,
    body: {
      name: 'Eval User',
      email: syntheticEmail,
      subject: `Live Verification ${ts}`,
      message: 'Synthetic end-to-end verification message for production database persistence check.',
    },
  });
  createdContactId = d.contact._id;
  return `Contact ID ${createdContactId}`;
});

await step('5. Quote Request Submission', async () => {
  const d = await api('/api/inquiries', {
    method: 'POST',
    token: userToken,
    body: {
      name: 'Eval User',
      email: syntheticEmail,
      serviceInterest: 'Web Development Services',
      projectDescription: 'Synthetic end-to-end quote request verifying MongoDB Atlas persistence.',
    },
  });
  createdInquiryId = d.inquiry._id;
  return `Inquiry ID ${createdInquiryId}`;
});

await step('6. User Dashboard Access & Persistence', async () => {
  const d = await api('/api/auth/dashboard', { token: userToken });
  if (!d.data.inquiries.some((i) => i._id === createdInquiryId)) throw new Error('Inquiry not found in dashboard');
  if (!d.data.contacts.some((c) => c._id === createdContactId)) throw new Error('Contact not found in dashboard');
  return `Verified ${d.data.inquiries.length} inquiry & ${d.data.contacts.length} contact in Atlas`;
});

await step('7. Admin Login', async () => {
  const d = await api('/api/admin/login', {
    method: 'POST',
    body: { email: ADMIN_EMAIL, password: ADMIN_PASS },
  });
  adminToken = d.token;
  return `Role: ${d.admin.role}`;
});

await step('8. Admin Stats Overview', async () => {
  const d = await api('/api/admin/stats', { token: adminToken });
  return `Users=${d.stats.totalUsers}, Inquiries=${d.stats.totalAllInquiries}, Blogs=${d.stats.totalBlogs}, Projects=${d.stats.totalProjects}`;
});

await step('9. Admin Inquiry Status Update & Cleanup', async () => {
  await api(`/api/inquiries/${createdInquiryId}`, {
    method: 'PATCH',
    token: adminToken,
    body: { status: 'In Review', adminNotes: 'Verified live via automated test' },
  });
  await api(`/api/inquiries/${createdInquiryId}`, { method: 'DELETE', token: adminToken });
  await api(`/api/contacts/${createdContactId}`, { method: 'DELETE', token: adminToken });
  return 'Status updated & synthetic inquiry/contact cleaned up';
});

await step('10. Admin Blog Create & Delete', async () => {
  const d = await api('/api/blogs', {
    method: 'POST',
    token: adminToken,
    body: {
      title: `Live Verification Blog ${ts}`,
      summary: 'Synthetic verification blog post confirming Atlas persistence.',
      content: 'This is a synthetic verification article created during production testing and immediately cleaned up.',
      category: 'Web Engineering',
      author: 'QA Bot',
    },
  });
  createdBlogId = d.blog._id;
  await api(`/api/blogs/${createdBlogId}`, { method: 'DELETE', token: adminToken });
  return `Created & deleted ${createdBlogId}`;
});

await step('11. Admin Project Create & Delete', async () => {
  const d = await api('/api/projects', {
    method: 'POST',
    token: adminToken,
    body: {
      title: `Live Verification Project ${ts}`,
      category: 'Cloud Computing',
      summary: 'Synthetic verification project confirming Atlas persistence.',
    },
  });
  createdProjectId = d.project._id;
  await api(`/api/projects/${createdProjectId}`, { method: 'DELETE', token: adminToken });
  return `Created & deleted ${createdProjectId}`;
});

await step('12. Admin Testimonial Create & Delete', async () => {
  const d = await api('/api/testimonials', {
    method: 'POST',
    token: adminToken,
    body: {
      clientName: 'Eval Client',
      role: 'CTO',
      company: 'Eval Corp',
      quote: 'Synthetic testimonial verifying live MongoDB Atlas CRUD operations.',
    },
  });
  createdTestId = d.testimonial._id;
  await api(`/api/testimonials/${createdTestId}`, { method: 'DELETE', token: adminToken });
  return `Created & deleted ${createdTestId}`;
});

const passed = results.filter((r) => r.status === 'PASS').length;
const failed = results.filter((r) => r.status === 'FAIL').length;
console.log(`\nSummary: ${passed} passed, ${failed} failed.`);
if (failed > 0) process.exit(1);
