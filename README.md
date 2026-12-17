# HomeHunting — New-Launch Residential Projects in Pune

**HomeHunting** is a production-ready, SEO & GEO-optimized Next.js (App Router) web application showcasing new-launch, under-construction, and ready-to-move residential projects across Pune, Maharashtra, India. It is configured for Static Site Generation (SSG) and seamless deployment on **Netlify** via `@netlify/plugin-nextjs`.

> **Sample Data Notice:** The 8 initial projects under `/data/projects` are clearly flagged (`"isDummySample": true`) placeholder examples with sample MahaRERA IDs (`P521000XXXXX`). Replace them with real, verified project records before public launch.

---

## Tech Stack
- **Framework:** Next.js 15 (App Router, TypeScript, SSG via `generateStaticParams`)
- **Styling & Animation:** Tailwind CSS v4 + Framer Motion (reduced-motion aware) + Lucide Icons
- **Data Layer:** Local JSON files under `/data/projects` & `/data/localities` behind a `ProjectRepository` interface (`src/lib/cms/types.ts`) so a headless CMS (Sanity, Contentful, Strapi) can be plugged in later
- **Serverless Backend:** Next.js Route Handlers (`src/app/api/enquiry`, `src/app/api/google-reviews`) running as Netlify Functions + Netlify Forms (`public/__forms.html`)
- **No Login / No Signup:** Frictionless buyer browsing and lead submission

---

## Local Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env.local` and fill in your values:
   ```bash
   cp .env.example .env.local
   ```

3. **Generate placeholder project images (already included in `public/images/`, re-run anytime):**
   ```bash
   node scripts/generate-placeholders.mjs
   ```

4. **Run development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

5. **Run production build & server locally:**
   ```bash
   npm run build
   npm run start
   ```

---

## How to Add a New Project

Adding a project requires **one file** and zero code changes:

1. Copy `data/projects/_TEMPLATE.json` to `data/projects/<your-project-slug>.json` (files starting with `_` are ignored).
2. Add your project images into `public/images/projects/` (recommended `1200x800` `.webp` or `.jpg`/`.png`).
3. Fill in:
   - `slug`, `name`, `builder`, `locality`, `localitySlug` (matching a slug in `data/localities/localities.json`)
   - `rera.number` (`P52100XXXXX`), `rera.portalUrl`, `rera.validTill`
   - `configurations`, `amenities` (6 groups), `location.nearbyLandmarks`, `faqs`, and `geoSummary`
   - Set `"isDummySample": false`
4. Rebuild (`npm run build`). Next.js automatically generates the new `/projects/<slug>` static page, updates `/sitemap.xml`, `/llms.txt`, locality pages, and the `/new-projects-in-pune` explorer.

### Plugging in a Headless CMS Later
Implement the `ProjectRepository` interface in `src/lib/cms/types.ts` (for example `SanityProjectRepository`) and swap the exported `cmsClient` in `src/lib/cms/index.ts`.

---

## How to Get a Google Places API Key (for Live Google Reviews)

1. Go to [Google Cloud Console](https://console.cloud.google.com/) and create/select a project.
2. Enable **Places API (New)**.
3. Create an API key under **APIs & Services > Credentials** and restrict it by IP/HTTP or keep it server-side only.
4. Set `GOOGLE_PLACES_API_KEY` in Netlify environment variables (never prefix with `NEXT_PUBLIC_`).
5. Find each project's Google Place ID using the [Google Place ID Finder](https://developers.google.com/maps/documentation/javascript/examples/places-placeid-finder) and set `"googlePlaceId"` in the project's JSON file.
   - Note: `AggregateRating` JSON-LD schema is emitted **only** when live Google Places review data is returned. If the key or Place ID is absent, the UI gracefully falls back to a **"View reviews on Google"** link.

---

## Step-by-Step Netlify Deployment

1. **Push to GitHub:**
   Commit your repository and push to a GitHub repo.

2. **Connect to Netlify:**
   - Log in to [app.netlify.com](https://app.netlify.com) and click **Add new site > Import an existing project**.
   - Select your GitHub repository.
   - Netlify automatically reads `netlify.toml` (`command = "npm run build"`, `publish = ".next"`, plugin `@netlify/plugin-nextjs`).

3. **Set Environment Variables** (**Site configuration > Environment variables**):
   - `SITE_URL` & `NEXT_PUBLIC_SITE_URL`: e.g. `https://homehunting.in`
   - `GOOGLE_PLACES_API_KEY`: Your Places API (New) key
   - `NOTIFY_EMAIL`: Email address for lead alerts
   - `RESEND_API_KEY` *(optional)*: Resend API key to send real notification emails from `/api/enquiry`
   - `SHEETS_WEBHOOK_URL` *(optional)*: Google Apps Script / Zapier / Make webhook URL
   - `WHATSAPP_NUMBER` & `NEXT_PUBLIC_WHATSAPP_NUMBER`: e.g. `919820000000`
   - `GA4_ID` & `NEXT_PUBLIC_GA4_ID`: e.g. `G-XXXXXXXXXX`
   - `GOOGLE_SITE_VERIFICATION`: Google Search Console verification token

4. **Enable Netlify Forms:**
   Netlify detects `public/__forms.html` (`name="project-enquiry"`) during deploy and captures leads submitted via `/api/enquiry`.

5. **Configure Custom Domain & HTTPS:**
   - Go to **Domain management > Add a domain** and point DNS (`A` / `CNAME`) to Netlify.
   - Provision Let's Encrypt SSL. `netlify.toml` automatically 301-redirects `www` to apex (`non-www`).

6. **Submit Sitemap to Google Search Console:**
   - Verify your domain using `GOOGLE_SITE_VERIFICATION` in [Google Search Console](https://search.google.com/search-console).
   - Submit `https://yourdomain.com/sitemap.xml`.
   - Verify `https://yourdomain.com/robots.txt` and `https://yourdomain.com/llms.txt` are publicly accessible.
