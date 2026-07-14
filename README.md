<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Nilima Aktar Mukta - Portfolio Website

This contains everything you need to run your app locally, including the Admin Panel built with Vercel Serverless Functions.

## Local Development Instructions

**⚠️ CRITICAL WARNING: You MUST run `vercel dev` (not `npm run dev` or `vite dev`) for the admin panel and API routes to work locally, because this project uses Vercel Serverless Functions. Running with plain vite will cause a "Network error or server unavailable" on the admin login.**

1. `npm install -g vercel` (if not already installed)
2. `vercel login`
3. `vercel link` (link this folder to a Vercel project)
4. In Vercel dashboard → Storage tab → create a Postgres database → Connect to this project
5. In Vercel dashboard → Storage tab → create a Blob store → Connect to this project
6. In Vercel dashboard → Project Settings → Environment Variables → add `ADMIN_PASSWORD=your_secure_password` and `JWT_SECRET=(generate a long random string)` for Production, Preview, AND Development environments
7. Run: `vercel env pull .env.local` (pulls all connected env vars locally)
8. Run the `schema.sql` contents once against the Postgres database via Vercel dashboard's Query/SQL editor tab (creates the projects and messages tables)
9. From now on, always run: `vercel dev` (NOT npm run dev) for local testing — this correctly emulates serverless functions, Postgres, and Blob storage on your machine
10. Visit http://localhost:3000/admin and log in with the ADMIN_PASSWORD value

