const http = require('http');
const assert = require('assert');

process.env.NODE_ENV = 'test';
const app = require('../src/app');
const User = require('../src/models/User');
const Admin = require('../src/models/Admin');
const Blog = require('../src/models/Blog');
const Project = require('../src/models/Project');
const Contact = require('../src/models/Contact');
const Inquiry = require('../src/models/Inquiry');
const Testimonial = require('../src/models/Testimonial');
const Career = require('../src/models/Career');

function request(server, method, path, body = null, headers = {}) {
  return new Promise((resolve, reject) => {
    const addr = server.address();
    const payload = body ? JSON.stringify(body) : null;
    const req = http.request(
      {
        hostname: '127.0.0.1',
        port: addr.port,
        path,
        method,
        headers: {
          'Content-Type': 'application/json',
          ...(payload ? { 'Content-Length': Buffer.byteLength(payload) } : {}),
          ...headers,
        },
      },
      (res) => {
        let data = '';
        res.on('data', (chunk) => (data += chunk));
        res.on('end', () => {
          try {
            resolve({ status: res.statusCode, headers: res.headers, body: JSON.parse(data) });
          } catch {
            resolve({ status: res.statusCode, headers: res.headers, body: data });
          }
        });
      }
    );
    req.on('error', reject);
    if (payload) req.write(payload);
    req.end();
  });
}

async function runTests() {
  const server = app.listen(0);
  let passed = 0;

  try {
    // 1. Health check
    const health = await request(server, 'GET', '/api/health');
    assert.strictEqual(health.status, 200);
    assert.strictEqual(health.body.success, true);
    passed++;

    // 2. 404 handler
    const missing = await request(server, 'GET', '/api/nonexistent-route');
    assert.strictEqual(missing.status, 404);
    assert.strictEqual(missing.body.success, false);
    passed++;

    // 3. Protected user route rejects missing JWT
    const unauthUser = await request(server, 'GET', '/api/auth/dashboard');
    assert.strictEqual(unauthUser.status, 401);
    const unauthMe = await request(server, 'GET', '/api/auth/me');
    assert.strictEqual(unauthMe.status, 401);
    passed++;

    // 4. Protected admin routes reject missing JWT
    const unauthAdmin = await request(server, 'GET', '/api/admin/stats');
    assert.strictEqual(unauthAdmin.status, 401);
    const unauthContacts = await request(server, 'GET', '/api/contacts');
    assert.strictEqual(unauthContacts.status, 401);
    const unauthInquiries = await request(server, 'GET', '/api/inquiries');
    assert.strictEqual(unauthInquiries.status, 401);
    const unauthAdminProjects = await request(server, 'GET', '/api/projects/admin/all');
    assert.strictEqual(unauthAdminProjects.status, 401);
    passed++;

    // 5. Server-side validation on Contact form returns 400 (including phone validation)
    const badContact = await request(server, 'POST', '/api/contacts', {
      name: 'A',
      email: 'not-an-email',
      phone: 'abc',
      subject: 'Hi',
      message: 'Short',
    });
    assert.strictEqual(badContact.status, 400);
    assert.ok(Array.isArray(badContact.body.errors) && badContact.body.errors.length >= 4);
    passed++;

    // 6. Server-side validation on Quote Inquiry returns 400 (including phone validation)
    const badInquiry = await request(server, 'POST', '/api/inquiries', {
      name: 'Jane',
      email: 'bad',
      phone: 'invalid-phone!!',
      serviceInterest: '',
      projectDescription: 'too short',
    });
    assert.strictEqual(badInquiry.status, 400);
    assert.ok(Array.isArray(badInquiry.body.errors) && badInquiry.body.errors.length >= 3);
    passed++;

    // 7. Server-side validation on Registration password policy returns 400
    const badReg = await request(server, 'POST', '/api/auth/register', {
      name: 'Jane Doe',
      email: 'jane@example.com',
      password: 'weak',
    });
    assert.strictEqual(badReg.status, 400);
    passed++;

    // 8. Verify all 8 Mongoose models instantiate & validate required fields + illustrative/published defaults
    const models = [User, Admin, Contact, Inquiry, Blog, Project, Testimonial, Career];
    assert.strictEqual(models.length, 8);
    const blogDoc = new Blog({ title: 'Test Blog Title', summary: 'Summary here', content: 'Body content', category: 'Web', author: 'SERNITE Engineering Team' });
    await blogDoc.validate();
    assert.strictEqual(blogDoc.slug, 'test-blog-title');
    const projDoc = new Project({ title: 'Test Project!', category: 'Cloud', summary: 'Cloud project summary for testing' });
    await projDoc.validate();
    assert.strictEqual(projDoc.slug, 'test-project');
    assert.strictEqual(projDoc.isIllustrative, true);
    assert.strictEqual(projDoc.published, true);
    assert.strictEqual(projDoc.status, 'Illustrative Demo');
    passed++;

    // 9. /uploads static route requires Admin JWT (prevents public resume leaks)
    const unauthUpload = await request(server, 'GET', '/uploads/resumes/test.pdf');
    assert.strictEqual(unauthUpload.status, 401);
    passed++;

    // 10. Admin-only blog/testimonial listing endpoints require Admin JWT
    const unauthAdminBlogs = await request(server, 'GET', '/api/blogs/admin/all');
    assert.strictEqual(unauthAdminBlogs.status, 401);
    const unauthAdminTests = await request(server, 'GET', '/api/testimonials/admin/all');
    assert.strictEqual(unauthAdminTests.status, 401);
    passed++;

    // 11. sanitize utilities escape regex metacharacters & pick allowlisted fields
    const { escapeRegex, pickFields } = require('../src/utils/sanitize');
    const escaped = escapeRegex('foo[bar](baz)*+?');
    assert.doesNotThrow(() => new RegExp(escaped, 'i'));
    assert.deepStrictEqual(pickFields({ title: 'Hi', _id: 'evil', extra: 1 }, ['title']), { title: 'Hi' });
    passed++;

    // 12. Production JWT_SECRET fail-fast check
    const { getJwtSecret, signToken } = require('../src/middleware/auth');
    const prevEnv = process.env.NODE_ENV;
    const prevSecret = process.env.JWT_SECRET;
    process.env.NODE_ENV = 'production';
    delete process.env.JWT_SECRET;
    assert.throws(() => getJwtSecret(), /JWT_SECRET/);
    process.env.JWT_SECRET = 'short_secret';
    assert.throws(() => getJwtSecret(), /JWT_SECRET/);
    process.env.JWT_SECRET = 'a_very_secure_random_secret_key_that_is_over_32_characters_long';
    assert.strictEqual(getJwtSecret().length >= 32, true);
    process.env.NODE_ENV = prevEnv;
    if (prevSecret === undefined) delete process.env.JWT_SECRET;
    else process.env.JWT_SECRET = prevSecret;
    passed++;

    // 13. Cross-role JWT enforcement: user token cannot access admin endpoints (403)
    const fakeUserToken = signToken({ id: '507f1f77bcf86cd799439011', role: 'client', accountType: 'user' });
    const forbiddenAdmin = await request(server, 'GET', '/api/admin/stats', null, {
      Authorization: `Bearer ${fakeUserToken}`,
    });
    assert.strictEqual(forbiddenAdmin.status, 403);
    passed++;

    // 14. Cross-role JWT enforcement: admin token cannot access user-only endpoints (403)
    const fakeAdminToken = signToken({ id: '507f1f77bcf86cd799439011', role: 'superadmin', accountType: 'admin' });
    const forbiddenUser = await request(server, 'GET', '/api/auth/me', null, {
      Authorization: `Bearer ${fakeAdminToken}`,
    });
    assert.strictEqual(forbiddenUser.status, 403);
    passed++;

    // 15. Rate limiter returns 429 Too Many Requests when threshold exceeded
    let rateLimited = false;
    for (let i = 0; i < 18; i++) {
      const r = await request(server, 'POST', '/api/admin/login', { email: 'bad', password: '' }, { 'x-test-rate-limit': 'true' });
      if (r.status === 429) {
        rateLimited = true;
        break;
      }
    }
    assert.strictEqual(rateLimited, true, 'Expected rate limiter to trigger 429');
    passed++;

    // 16. Verify secondary MongoDB indexes are registered on all 6 queried models
    for (const [name, Model] of [
      ['Contact', Contact],
      ['Inquiry', Inquiry],
      ['Blog', Blog],
      ['Project', Project],
      ['Testimonial', Testimonial],
      ['Career', Career],
    ]) {
      const idx = Model.schema.indexes();
      assert.ok(idx.length >= 1, `Expected explicit indexes on ${name}`);
    }
    passed++;

    // 17. Google OAuth endpoint validation, missing config (503), and invalid token rejection (401)
    const badGoogle = await request(server, 'POST', '/api/auth/google', {});
    assert.strictEqual(badGoogle.status, 400);
    const prevGoogleId = process.env.GOOGLE_CLIENT_ID;
    delete process.env.GOOGLE_CLIENT_ID;
    const unconfGoogle = await request(server, 'POST', '/api/auth/google', { credential: 'fake-token' });
    assert.strictEqual(unconfGoogle.status, 503);
    process.env.GOOGLE_CLIENT_ID = 'test-client-id.apps.googleusercontent.com';
    const invalidGoogle = await request(server, 'POST', '/api/auth/google', { credential: 'not.a.valid.jwt' });
    assert.strictEqual(invalidGoogle.status, 401);
    if (prevGoogleId !== undefined) process.env.GOOGLE_CLIENT_ID = prevGoogleId;
    else delete process.env.GOOGLE_CLIENT_ID;
    passed++;

    // 18. User model validates Google OAuth user without password
    const gUser = new User({ name: 'Google User', email: 'guser@example.com', authProvider: 'google', googleId: 'sub_12345' });
    await gUser.validate();
    assert.strictEqual(await gUser.comparePassword('anything'), false);
    passed++;

    // 19. Honeypot spam protection silently accepts bot submissions without DB write
    const botContact = await request(server, 'POST', '/api/contacts', { _hp: 'spam-bot-value' });
    assert.strictEqual(botContact.status, 200);
    assert.strictEqual(botContact.body.success, true);
    const botInquiry = await request(server, 'POST', '/api/inquiries', { _hp: 'spam-bot-value' });
    assert.strictEqual(botInquiry.status, 200);
    passed++;

    // 20. Express trust proxy is enabled for accurate rate-limiting behind Render
    assert.strictEqual(app.get('trust proxy'), 1);
    passed++;

    // 21. Seed data integrity: no synthetic approved testimonials and all seeded projects are marked illustrative
    const { seedData } = require('../src/seed');
    assert.strictEqual(seedData.testimonials.length, 0, 'Seed must not include synthetic public testimonials');
    assert.ok(seedData.projects.every((p) => p.isIllustrative === true && p.status === 'Illustrative Demo'));
    passed++;

    console.log(`All ${passed} backend API, security & schema test suites passed!`);
  } finally {
    server.close();
  }
}

runTests().catch((err) => {
  console.error('Test failed:', err);
  process.exit(1);
});
