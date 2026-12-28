# Sernite Deployment Guide, GitHub Setup & Evaluation Credentials

## 1. Seeded Evaluation Credentials
After running `npm run seed` inside `server/`, the following accounts are created in MongoDB (passwords stored as bcrypt hashes):

| Account Type | Login URL | Email | Password |
|---|---|---|---|
| **Administrator (Superadmin)** | `/admin/login` | `admin@sernite.com` | `[Set via SEED_ADMIN_PASSWORD env var — shared privately]` |
| **Standard Client User** | `/login` | `client@sernite.com` | `[Set via SEED_USER_PASSWORD env var — shared privately]` |

> **Security Note:** Change these credentials immediately via environment variables (`SEED_ADMIN_PASSWORD`, `SEED_USER_PASSWORD`) or direct database update before public production use. Never commit `.env` files to GitHub.

---

## 2. Pushing to GitHub
```bash
cd sernite-website
git init
git add .
git commit -m "feat: complete 30-page Sernite MERN full-stack website"
git branch -M main
git remote add origin https://github.com/<your-username>/sernite-technology-services.git
git push -u origin main
```

---

## 3. Cloud Deployment (Free-Tier Friendly)

### Step A: MongoDB Atlas (Database)
1. Create a free M0 cluster at [MongoDB Atlas](https://www.mongodb.com/atlas).
2. Create a database user and whitelist `0.0.0.0/0` (for Render dynamic IPs).
3. Copy your connection string (`mongodb+srv://<user>:<password>@cluster.mongodb.net/sernite_db?retryWrites=true&w=majority`).

### Step B: Render (Node.js + Express Backend)
1. Push this repository to GitHub.
2. In [Render](https://render.com), click **New → Blueprint** and select your repository (`render.yaml` is pre-configured).
3. Set environment variables:
   - `MONGODB_URI`: your Atlas connection string
   - `JWT_SECRET`: auto-generated 64-character random string
   - `CLIENT_ORIGIN`: your deployed Vercel frontend URL (e.g., `https://sernite.vercel.app`)
4. Once live, run the seed script once from Render Shell or locally pointing at Atlas:
   ```bash
   MONGODB_URI="<your-atlas-uri>" npm run seed
   ```

### Step C: Vercel (React.js Frontend)
1. In [Vercel](https://vercel.com), import your GitHub repository.
2. Set **Root Directory** to `client`.
3. Add environment variable:
   - `VITE_API_BASE_URL`: `https://<your-render-service>.onrender.com/api`
4. Deploy (`client/vercel.json` is pre-configured so all 30 React Router paths resolve cleanly on refresh).

---

## 4. Recommended 3-Minute Demo Video Walkthrough Script
1. **0:00 – 0:30 (Home & Navigation):** Walk through the Home page hero, 10 service cards, featured projects, testimonials, and responsive mobile menu.
2. **0:30 – 1:00 (Services & Industries):** Open `Our Services`, click into `Web Development Services`, `Mobile App Development` (showing links to Android & iOS), and `Industries We Serve`.
3. **1:00 – 1:40 (Dynamic Content & Forms):** Browse `Portfolio`, `Case Studies`, `Blog Listing` → `Blog Details`, submit a `Contact Us` message and a `Request a Quote` form, and apply to a role on `Careers`.
4. **1:40 – 2:15 (User Auth & Dashboard):** Register/login as `client@sernite.com`, inspect `User Dashboard` showing live quote requests, contact messages, and profile editing.
5. **2:15 – 3:00 (Admin Dashboard & Inquiries):** Sign in at `/admin/login` as `admin@sernite.com`, show live KPI stats, publish a blog/project, and open `/admin/inquiries` (Page 30) to update an inquiry's status and internal notes in MongoDB.
