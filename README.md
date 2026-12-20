# KEDONIX Website - Demo

A demonstration copy of the KEDONIX tile and sanitaryware export website (Next.js 16, React 19, Tailwind 4, TypeScript).
It contains the application source only: **no production credentials, databases, customer data or git history**.

> This is a demo / development reference. Do not deploy it under the production domain or connect it to production services.

## Requirements

- **Node.js 24 or newer** (the admin panel uses the built-in `node:sqlite` module, which older versions lack)
- npm 10+ (ships with Node 24)

## Install

```bash
git clone https://github.com/<your-account>/kedonix-website-demo.git
cd kedonix-website-demo
npm install
```

## Configure your environment

```bash
cp .env.example .env.local        # Windows PowerShell: Copy-Item .env.example .env.local
```

Edit `.env.local` and supply **your own** values. The site browses fine with no configuration; each group below enables a feature.

| Variable | Needed for | Notes |
| --- | --- | --- |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS` | Enquiry form emails | Your own SMTP account, or a local sink such as Mailpit (`localhost`, port `1025`). Without these the form reports that email is not configured. |
| `ENQUIRY_TO` | Enquiry form emails | **Set this to your own address.** If unset, the code falls back to the production inbox. |
| `ENQUIRY_FROM`, `ENQUIRY_SEND_ACK`, `EMAIL_ASSET_URL` | Email appearance | Optional. |
| `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET` | `/admin` panel | Choose a demo password and a long random string. Admin is disabled if `ADMIN_PASSWORD` is empty. |
| `KEDONIX_DB_PATH` | Admin database location | Optional; defaults to `./data/kedonix.db`, created on first use. |
| `KEDONIX_CURATION_SOURCE` | Featured products | Set to `file` for read-only mode using `src/data/featured-published.json`. |
| `GOOGLE_SITE_VERIFICATION` | SEO | Leave empty for the demo. |

`.env.local` and `data/` are git-ignored. Never commit them.

## Run locally

```bash
npm run dev      # development server at http://localhost:3000
```

Production-style run:

```bash
npm run build
npm run start
```

Lint: `npm run lint`

## Project layout

- `src/app/` - pages and routes (`/products`, `/tiles`, `/sanitaryware`, `/export`, `/contact`, `/admin`, `/api/enquiry`, ...)
- `src/components/` - UI components (including the room visualizer)
- `src/data/` - catalogue, series and site content
- `src/lib/` - database, admin auth, mail, SEO helpers
- `public/` - product and brand images
- `scripts/` - utility scripts (icon generation, enquiry API test using a local SMTP sink)

## Notes for developers

- The site's SEO URLs (`src/lib/seo.ts`) still reference the production domain, as in the original. That is public content, not a credential; change it if you host the demo publicly.
- Sample product data and images are included so the UI works out of the box.
- Never reuse production API keys, SMTP accounts or databases in this demo.
