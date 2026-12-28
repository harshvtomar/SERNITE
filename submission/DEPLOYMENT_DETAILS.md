# Sernite Production Deployment Architecture

## Runtime & Stack
- **Frontend:** React 18 + Vite 5 + React Router 7 (`client/`, SPA fallback via `client/vercel.json`)
- **Backend:** Node.js 22 LTS (`>=20.19.0`) + Express.js 4 + Mongoose 9.13.7 (`server/`, `render.yaml`, `server/Dockerfile`)
- **Database:** MongoDB Atlas (8 collections: `users`, `admins`, `contacts`, `inquiries`, `blogs`, `projects`, `testimonials`, `careers`)

## Required Environment Variables (Set in Cloud Dashboards Only)
### Backend (Render)
- `NODE_ENV=production`
- `NODE_VERSION=22.14.0`
- `MONGODB_URI=<MongoDB Atlas SRV connection string>`
- `JWT_SECRET=<64-char random secret; minimum 32 chars enforced in production>`
- `CLIENT_ORIGIN=https://<your-vercel-app>.vercel.app`
- `SEED_ADMIN_PASSWORD=<strong admin password for one-time npm run seed>`
- `SEED_USER_PASSWORD=<strong demo user password for one-time npm run seed>`

### Frontend (Vercel)
- `VITE_API_BASE_URL=https://<your-render-service>.onrender.com/api`

## One-Command Post-Deployment Automation
Once Render and Vercel are live, run from `sernite-website/`:
```bash
# 1. Verify all live API & MongoDB Atlas CRUD workflows
node scripts/verify_live_deployment.mjs \
  --backend=https://<your-render-service>.onrender.com \
  --admin-email=admin@sernite.com \
  --admin-pass="$SEED_ADMIN_PASSWORD"

# 2. Capture all 30 live full-page screenshots & populate SCREENSHOT_INDEX.md
npm install -D playwright && npx playwright install chromium
node scripts/capture_30_screenshots.mjs \
  --frontend=https://<your-vercel-app>.vercel.app \
  --user-email=client@sernite.com --user-pass="$SEED_USER_PASSWORD" \
  --admin-email=admin@sernite.com --admin-pass="$SEED_ADMIN_PASSWORD"
```
