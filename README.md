# WedAura – AI Wedding Invitation Studio & Wedding Website

## Run locally (zero npm install needed)
1. Install Node 18+.
2. Optional: copy `.env.example` to `.env` and add `OPENAI_API_KEY` and/or `GOOGLE_CLIENT_ID`.
3. Run `npm start` (or `node server.js`) → open http://localhost:3000.

## Deploy to Vercel (Step-by-Step)
1. Upload / push the `wedaura` folder to GitHub (or import the repository).
2. In **Vercel Dashboard** → **Add New Project** → import your repository:
   - **Root Directory**: set to `wedaura` (if `wedaura` is inside a parent folder).
   - **Framework Preset**: select **Other** (matches `"framework": null` in `vercel.json`).
   - **Build Command**: leave empty.
   - **Output Directory**: leave default / `public` (matches `"outputDirectory": "public"`).
3. Under **Environment Variables** (optional):
   - `OPENAI_API_KEY`: enables AI background generation (`/api/generate`).
   - `GOOGLE_CLIENT_ID`: enables live Google Identity Services Sign-In (`/api/config`).
4. Click **Deploy**. Vercel serves `public/` statically from CDN and runs `api/generate.js` and `api/config.js` as serverless functions.

## Structure
`public/` (`index.html`, `style.css`, `app.js`) · `api/` (`generate.js`, `config.js`) · `server.js` · `vercel.json`
