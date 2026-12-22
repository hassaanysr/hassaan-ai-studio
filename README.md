# Hassaan Yasir — Corporate Portfolio Website

Personal corporate portfolio and consulting showcase for **Hassaan Yasir**, Industrial Marketing Consultant and CEO & Founder of **QS Minds**.

Built as a lightweight, static-first React, TypeScript, and Tailwind CSS application with all website copy, projects, credentials, and contact channels stored in clean JSON files so you can update content without modifying layout code.

---

## Content Management Guide (No Coding Required)

All editable website content lives inside `src/data/`:

| File | Purpose |
| --- | --- |
| `src/data/siteConfig.json` | Site name, navigation links, email address, LinkedIn URL, WhatsApp number, and availability text |
| `src/data/profile.json` | Hero headline, bio summary, portrait image path, CV PDF path, achievement metrics, and career timeline |
| `src/data/services.json` | All six service categories, descriptions, and capability bullet points |
| `src/data/projects.json` | Project portfolio entries and full case study pages |
| `src/data/credentials.json` | Education, Google/Meta/Microsoft certifications, exhibitions, academic awards, and leadership |
| `src/data/partners.json` | QS Minds vision, areas of expertise, execution model, and business partner network |

---

## Organised Public Asset Folders

Place your real media files inside `public/assets/`:

- `public/assets/images/profile/` — Your executive portrait photograph (e.g. `hassaan-yasir.jpg`)
- `public/assets/images/projects/` — Project thumbnails and case study gallery photos
- `public/assets/images/certificates/` — Certificate images (`.jpg` / `.png`)
- `public/assets/images/logos/` — Partner or venture logos
- `public/assets/documents/` — Your CV PDF and downloadable industrial product catalogues (`.pdf`)

Files inside `public/` are served directly from `/assets/...`.

### 1. Replacing Your Portrait Photograph
1. Place your photo at `public/assets/images/profile/hassaan-yasir.jpg`.
2. Open `src/data/profile.json` and update:
   ```json
   "portraitImage": "/assets/images/profile/hassaan-yasir.jpg"
   ```

### 2. Activating the "Download CV" Button
The **Download CV** button on the homepage stays disabled until a real PDF path is provided:
1. Place your CV PDF at `public/assets/documents/Hassaan-Yasir-CV.pdf`.
2. Open `src/data/profile.json` and update:
   ```json
   "cvUrl": "/assets/documents/Hassaan-Yasir-CV.pdf"
   ```

### 3. Updating Contact Details
Open `src/data/siteConfig.json` and replace the placeholder values inside `"contact"`:
- `"email"` — Your verified corporate email address
- `"linkedinUrl"` & `"linkedinLabel"` — Your LinkedIn profile URL
- `"whatsappNumber"` & `"whatsappDisplay"` — Your WhatsApp number in international format

### 4. Adding a New Project (Without Touching Layout Code)
1. Upload any project images to `public/assets/images/projects/` and optional PDF catalogue to `public/assets/documents/`.
2. Open `src/data/projects.json` and copy an existing project object inside the array `[ ... ]`.
3. Give it a unique `"slug"` (used in the URL `/projects/your-slug`), update the title, client, `"category"` (must match one of the filter categories), `"year"`, `"thumbnail"`, `"overview"`, `"objectives"`, `"responsibilities"`, `"approach"`, `"deliverables"`, `"verifiedResults"`, and `"gallery"`.
4. Optionally add `"pdfCatalogueUrl"` or `"videoUrl"`.
5. Save the file—the portfolio grid, search, category filter, and dedicated case study page update automatically.

### 5. Adding Real Certificates
1. Upload certificate images to `public/assets/images/certificates/` or PDFs to `public/assets/documents/`.
2. Update `"certificateImage"` and/or `"certificatePdf"` in `src/data/credentials.json`.

---

## Local Development & Build

```bash
# Install dependencies
npm install

# Run local development server
npm run dev

# Build production static bundle (outputs to dist/)
npm run build
```

---

## GitHub-Based Deployment

This website produces a static production bundle in `dist/` when you run `npm run build`, making it ready for GitHub-connected static hosting:

### Option A: Vercel or Netlify (Recommended for Direct Project URLs)
1. Push this repository to GitHub.
2. Connect the repository to **Vercel** or **Netlify**.
3. Set Build Command to `npm run build` and Output Directory to `dist`.
4. Ensure SPA fallback routing rewrites unknown paths to `/index.html` so direct links like `/projects/dg-tech-machinery-portfolio` load cleanly.

### Option B: GitHub Pages
1. Push the repository to GitHub.
2. Add a GitHub Actions workflow that runs `npm ci && npm run build` and deploys `dist/` to `gh-pages`.
3. Copy `dist/index.html` to `dist/404.html` in the workflow if hosting on a custom domain so direct case-study routes resolve properly.

---

## SEO & Indexing

- Update canonical domain URLs inside `public/sitemap.xml` and `public/robots.txt` once your custom domain is connected.
- Each page and project case study dynamically updates its `<title>` and `<meta name="description">`.
