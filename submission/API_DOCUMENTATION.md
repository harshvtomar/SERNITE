# Sernite REST API Documentation

Base URL (local): `http://localhost:5000/api`  
Content-Type: `application/json` (except `POST /api/careers/:id/apply` which supports `multipart/form-data` for resume uploads).

Protected endpoints expect the header:
```http
Authorization: Bearer <jwt_token>
```

---

## 1. Health Check
- **`GET /api/health`** — Returns API service status and timestamp (`200 OK`).

---

## 2. User Authentication & Dashboard (`/api/auth`)
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `POST` | `/api/auth/register` | Public | Register a new user (`name`, `email`, `password`, optional `phone`, `company`). Hashes password with bcryptjs (12 rounds) and returns JWT (`201 Created`). |
| `POST` | `/api/auth/login` | Public | Authenticate user with `email` and `password`. Returns signed JWT (`200 OK` or `401 Unauthorized`). |
| `POST` | `/api/auth/google` | Public | Verify Google Identity Services ID token (`credential`), find or create User, and return signed Sernite JWT (`200 OK`). |
| `GET` | `/api/auth/me` | User JWT | Returns authenticated user profile (`200 OK`). |
| `PUT` | `/api/auth/profile` | User JWT | Updates `name`, `phone`, and `company` for the logged-in user (`200 OK`). |
| `GET` | `/api/auth/dashboard` | User JWT | Returns user profile plus their submitted quote inquiries, contact messages, and career applications (`200 OK`). |

---

## 3. Admin Authentication & Metrics (`/api/admin`)
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `POST` | `/api/admin/login` | Public | Authenticate administrator (`email`, `password`). Returns Admin-scoped JWT (`200 OK`). |
| `GET` | `/api/admin/me` | Admin JWT | Returns authenticated administrator profile and role (`200 OK`). |
| `GET` | `/api/admin/stats` | Admin JWT | Returns aggregate counts (users, contacts, quote inquiries, blogs, projects, testimonials, jobs, applications) + recent submissions (`200 OK`). |
| `GET` | `/api/admin/users` | Admin JWT | Lists all registered users without password hashes (`200 OK`). |

---

## 4. Contact Messages (`/api/contacts`)
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `POST` | `/api/contacts` | Public (optional User JWT) | Submit contact inquiry (`name`, `email`, `subject`, `message`, optional `phone`, `company`). Persists to `contacts` (`201 Created`). |
| `GET` | `/api/contacts` | Admin JWT | List contact messages. Supports `?status=` and `?search=`. |
| `GET` | `/api/contacts/:id` | Admin JWT | Fetch a single contact message by ID. |
| `PATCH` | `/api/contacts/:id` | Admin JWT | Update `status` (`New`, `In Review`, `Responded`, `Resolved`, `Archived`) and `adminNotes`. |
| `DELETE` | `/api/contacts/:id` | Admin JWT | Delete a contact record. |

---

## 5. Quote Inquiries (`/api/inquiries`)
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `POST` | `/api/inquiries` | Public (optional User JWT) | Submit structured quote request (`name`, `email`, `serviceInterest`, `projectDescription`, optional `phone`, `company`, `industry`, `budgetRange`, `timeline`, `requirements`). Persists to `inquiries` (`201 Created`). |
| `GET` | `/api/inquiries` | Admin JWT | List quote inquiries. Supports `?status=` and `?search=`. |
| `GET` | `/api/inquiries/:id` | Admin JWT | Fetch a single quote inquiry by ID. |
| `PATCH` | `/api/inquiries/:id` | Admin JWT | Update `status` (`New`, `In Review`, `Proposal Sent`, `Responded`, `Resolved`, `Archived`) and `adminNotes`. |
| `DELETE` | `/api/inquiries/:id` | Admin JWT | Delete a quote inquiry record. |

---

## 6. Blogs (`/api/blogs`)
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `GET` | `/api/blogs` | Public | Paginated blog list. Supports `?page=1&limit=6&category=&search=`. |
| `GET` | `/api/blogs/:slug` | Public | Fetch full blog article by URL slug (or ObjectId) along with up to 3 related articles. |
| `POST` | `/api/blogs` | Admin JWT | Publish a new blog article (`title`, `summary`, `content`, `category`, `author`). |
| `PUT` | `/api/blogs/:id` | Admin JWT | Update an existing blog article. |
| `DELETE` | `/api/blogs/:id` | Admin JWT | Delete a blog article. |

---

## 7. Projects, Portfolio & Case Studies (`/api/projects`)
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `GET` | `/api/projects` | Public | List projects. Supports `?category=`, `?featured=true`, `?isCaseStudy=true`, `?service=`, `?search=`. |
| `GET` | `/api/projects/:slug` | Public | Fetch single project/case study by slug or ObjectId. |
| `POST` | `/api/projects` | Admin JWT | Create a new portfolio project or case study. |
| `PUT` | `/api/projects/:id` | Admin JWT | Update an existing project. |
| `DELETE` | `/api/projects/:id` | Admin JWT | Delete a project. |

---

## 8. Testimonials (`/api/testimonials`)
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `GET` | `/api/testimonials` | Public | List approved testimonials (`?featured=true` or `?all=true`). |
| `POST` | `/api/testimonials` | Admin JWT | Create a new client testimonial. |
| `PUT` | `/api/testimonials/:id` | Admin JWT | Update a testimonial. |
| `DELETE` | `/api/testimonials/:id` | Admin JWT | Delete a testimonial. |

---

## 9. Careers & Job Applications (`/api/careers`)
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `GET` | `/api/careers` | Public | List open job positions (candidate PII excluded). |
| `POST` | `/api/careers/:id/apply` | Public (optional User JWT) | Submit candidate application (`applicantName`, `email`, `phone`, optional `resume` file upload up to 5MB, `resumeUrl`, `portfolioUrl`, `coverLetter`). |
| `GET` | `/api/careers/admin/all` | Admin JWT | List all job openings with nested candidate applications. |
| `POST` | `/api/careers` | Admin JWT | Create a new job opening. |
| `PUT` | `/api/careers/:id` | Admin JWT | Update job listing details. |
| `PATCH` | `/api/careers/:jobId/applications/:appId` | Admin JWT | Update applicant status (`Submitted`, `Shortlisted`, `Interviewing`, `Offered`, `Rejected`). |
| `DELETE` | `/api/careers/:id` | Admin JWT | Delete a job opening. |

---

## Standard HTTP Status Codes
- `200 OK` — Successful read/update/delete
- `201 Created` — Resource created in MongoDB
- `400 Bad Request` — Validation error (returns field-level `errors` array)
- `401 Unauthorized` — Missing, invalid, or expired JWT token
- `403 Forbidden` — Role mismatch (e.g., standard user attempting admin route)
- `404 Not Found` — Route or document ID/slug does not exist
- `409 Conflict` — Duplicate unique field (e.g., email or slug already exists)
- `500 Internal Server Error` — Unhandled server exception
