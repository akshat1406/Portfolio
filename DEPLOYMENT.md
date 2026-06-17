# Deployment Guide — Akshat Ojas Shah Portfolio

This project uses a **monorepo** structure with a React frontend (Vite) and a Node.js/Express backend.

---

## Local Development

```bash
# From the root directory, just run:
START.bat
```

This will install dependencies, start the backend on port 5000, and the frontend on port 5173, then open the browser automatically.

---

## Production Deployment (Render.com)

### Step 1 — Backend

1. Push this repository to GitHub.
2. On [Render.com](https://render.com), click **New → Web Service**.
3. Connect your GitHub repository.
4. Set **Root Directory** to `backend`.
5. Set **Build Command** to `npm install`.
6. Set **Start Command** to `node server.js`.

**Environment Variables to set on Render:**

| Key | Value | Notes |
|-----|-------|-------|
| `NODE_ENV` | `production` | Required |
| `PORT` | `5000` | Optional (Render sets this) |
| `FRONTEND_URL` | `https://your-frontend-url.com` | For CORS |
| `CONTACT_EMAIL` | `akshatshah504@gmail.com` | Optional |
| `CONTACT_PHONE` | `+91 9804223560` | Optional |
| `LINKEDIN_URL` | `https://www.linkedin.com/in/akshat-ojas-shah/` | Optional |

### Step 2 — Frontend

1. On Render, click **New → Static Site**.
2. Connect the same repository.
3. Set **Root Directory** to `frontend`.
4. Set **Build Command** to `npm install && npm run build`.
5. Set **Publish Directory** to `dist`.
6. Set environment variable: `VITE_BACKEND_URL` = your backend Render URL.

---

## CV File

Place `UPDATED CV_2026.pdf` in the `backend/` folder. The CV download endpoint will serve it at `/api/cv/download`.
