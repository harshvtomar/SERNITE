# Sernite Technology Services — 30-Page Full-Stack MERN Website

A production-style, responsive **30-page technology services website** built for **Sernite** using the **MERN stack** (MongoDB, Express.js, React.js, Node.js), featuring genuine JWT authentication, bcrypt password hashing, role-based access control (RBAC), full CRUD admin management, and MongoDB persistence across all 8 required collections.

---

## Technology Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React.js 18, Vite 5, React Router v6, Lucide Icons, Custom Responsive CSS3 Design System |
| **Backend** | Node.js, Express.js 4, Helmet, CORS, Morgan, Multer (resume uploads), express-validator |
| **Database** | MongoDB + Mongoose ODM (8 structured collections) |
| **Security** | bcryptjs (12-round password hashing), JSON Web Tokens (JWT), User & Admin RBAC guards |
| **DevOps / Cloud** | Docker Compose, Render (`render.yaml`), Vercel (`client/vercel.json`) |

---

## Complete 30-Page Route Map

| # | Page | Route | Access | Backend Integration |
|---|---|---|---|---|
| 1 | Home Page | `/` | Public | Live featured projects, testimonials & latest blogs |
| 2 | About Us | `/about` | Public | Company overview, mission, vision, values |
| 3 | Our Services | `/services` | Public | Directory linking all 10 service pages |
| 4 | Industries We Serve | `/industries` | Public | 6 industry sectors + quote prefill links |
| 5 | Contact Us | `/contact` | Public | `POST /api/contacts` → `contacts` collection |
| 6 | Web Development Services | `/services/web-development` | Public | Live related projects + Quote CTA |
| 7 | Software Development Services | `/services/software-development` | Public | Live related projects + Quote CTA |
| 8 | Mobile App Development | `/services/mobile-app-development` | Public | Links to Android/iOS + live related projects |
| 9 | Android App Development | `/services/android-app-development` | Public | Live related projects + Quote CTA |
| 10 | iOS App Development | `/services/ios-app-development` | Public | Live related projects + Quote CTA |
| 11 | Cloud Computing Services | `/services/cloud-computing` | Public | Live related projects + Quote CTA |
| 12 | Artificial Intelligence & ML | `/services/ai-ml` | Public | Live related projects + Quote CTA |
| 13 | UI/UX Design Services | `/services/ui-ux-design` | Public | Live related projects + Quote CTA |
| 14 | E-commerce Development | `/services/ecommerce-development` | Public | Live related projects + Quote CTA |
| 15 | Custom CRM & ERP Development | `/services/crm-erp-development` | Public | Live related projects + Quote CTA |
| 16 | Our Portfolio | `/portfolio` | Public | `GET /api/projects` with category filter |
| 17 | Case Studies | `/case-studies` | Public | `GET /api/projects?isCaseStudy=true` |
| 18 | Our Projects | `/projects` | Public | `GET /api/projects` + search & detail modal |
| 19 | Our Team | `/team` | Public | Leadership profiles & engineering culture |
| 20 | Careers / Job Opportunities | `/careers` | Public | `GET /api/careers` + `POST /api/careers/:id/apply` |
| 21 | Blog Listing | `/blog` | Public | `GET /api/blogs` (search, category, pagination) |
| 22 | Blog Details | `/blog/:slug` | Public | `GET /api/blogs/:slug` + related articles |
| 23 | Testimonials | `/testimonials` | Public | `GET /api/testimonials` (carousel + grid) |
| 24 | Frequently Asked Questions | `/faq` | Public | Accessible expand/collapse accordions |
| 25 | Request a Quote | `/request-quote` | Public | `POST /api/inquiries` → `inquiries` collection |
| 26 | User Registration | `/register` | Public | `POST /api/auth/register` (bcrypt + JWT) |
| 27 | User Login | `/login` | Public | `POST /api/auth/login` (JWT session) |
| 28 | User Dashboard | `/dashboard` | User JWT | `GET /api/auth/dashboard`, `PUT /api/auth/profile` |
| 29 | Admin Dashboard | `/admin` (`/admin/login`) | Admin RBAC | Stats + full CRUD for Blogs, Projects, Testimonials, Careers, Users |
| 30 | Manage Contact Inquiries | `/admin/inquiries` | Admin RBAC | Review, filter, annotate & update Contact + Quote inquiries |

---

## MongoDB Collections (8 Required)

1. `users` — Registered user profiles & hashed passwords
2. `admins` — Administrator accounts, roles (`superadmin`, `admin`, `editor`) & permissions
3. `contacts` — Contact form submissions with workflow status & admin notes
4. `inquiries` — Structured Request-a-Quote submissions with budget, timeline & status
5. `blogs` — Published engineering articles, slugs, categories, tags & metadata
6. `projects` — Portfolio projects & detailed client case studies
7. `testimonials` — Approved client feedback & ratings
8. `careers` — Open job listings with embedded candidate applications & resume references

---

## Local Setup Instructions

### Prerequisites
- Node.js v20.19+ (v22 LTS recommended) and npm v10+
- MongoDB (local Community Server, Docker `mongo:7`, or MongoDB Atlas URI)

### 1. Configure & Start Backend
```bash
cd server
cp .env.example .env
# Edit .env with your MONGODB_URI and a strong JWT_SECRET
npm install
npm run seed      # Seeds all 8 collections with realistic Sernite data + test/admin accounts
npm run dev       # Starts Express API on http://localhost:5000
```

### 2. Configure & Start Frontend
```bash
cd client
cp .env.example .env
npm install
npm run dev       # Starts Vite React app on http://localhost:5173
```

### Optional: Docker Compose (MongoDB + API)
```bash
docker compose up -d
```

---

## Documentation
- **REST API Reference:** `docs/API_DOCUMENTATION.md`
- **Deployment Guide & Evaluation Credentials:** `docs/DEPLOYMENT_AND_CREDENTIALS.md`
