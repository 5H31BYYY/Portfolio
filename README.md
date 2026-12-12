# PHAUT Sovannvatanak — Portfolio

Personal portfolio for **PHAUT Sovannvatanak**, an Artificial Intelligence (AUPP) and English Literature (IFL, RUPP) student based in Phnom Penh, Cambodia.

## Highlights

- **01 / About Me & Tech Stack:** Background, portrait, and grouped technology stack (**Languages**, **Libraries**, **Platforms**, **Tools & Deploy**) with local SVG icons.
- **02A / Personal Projects:** Filterable showcase (**All**, **Analytics**, **Machine Learning**) with real screenshots, interactive walkthrough/case-study modals, and live links:
  - Power BI Dashboard
  - Excel Dashboard
  - Diabetes Risk Predictor (R Shiny)
  - Zomato Delivery Time Predictor (Python, Scikit-learn, Streamlit)
- **02B / Collaboration Projects:** Filterable university team projects with contributor credits:
  - What Drives Life Expectancy? (WHO regression analysis & case study)
  - AUPP Academic Connect (Python, Tkinter, SQLite)
  - CineBot (Java CLI booking assistant)
  - Inventory Management System (Python CLI stock tracker & case study)
- **03 / Learning Journey & Certifications:** Academic timeline with university logos (AUPP & IFL, RUPP) plus **03B / Certifications** showcasing verified Coursera credentials (**Google AI Professional Certificate**, **IBM Databases and SQL for Data Science with Python**, and **Google Crash Course on Python**) with clickable full-size certificate previews and direct verification links.
- **04 / Get in Touch:** Internship availability, one-click email copy, Telegram, WhatsApp, GitHub, LinkedIn, and direct CV download.
- **UI & Performance:** Light/dark theme toggle, active navigation tracking, keyboard-accessible modals, responsive mobile layout, and optimized WebP media assets.

## Tech Stack

- **React 19** + **TypeScript**
- **Vite 8**
- **Tailwind CSS 4** (`@tailwindcss/vite`)
- **Optimized WebP images** & local **SVG** tech icons

## Project Structure

```text
src/
  App.tsx                        Main page layout, navigation, and section wiring
  main.tsx                       React entry point
  index.css                      Global styles, light/dark themes, animations, and responsive rules
  data/
    portfolio.tsx                Projects, collaborations, certifications, experience, tech stack, and links
  components/
    Icons.tsx                    Inline SVG icons
    ProjectCard.tsx              Reusable card for personal and collaboration projects
    ProjectModal.tsx             Accessible walkthrough / case-study preview modal
    CertificateModal.tsx         Accessible full-size certificate preview modal
public/
  hero-photo.webp                Personal portrait (About Me section)
  og-image.png                   Social sharing preview image
  favicon.png                    Browser icon
  projects/                      Optimized WebP project screenshots
  certificates/                  Optimized WebP Coursera certificate thumbnails
  universities/                  University logos for Learning Journey (AUPP, IFL)
  tech-icons/                    Local SVG technology icons
index.html                       Document shell, SEO, Open Graph, and Google verification metadata
vite.config.ts                   Vite configuration
vercel.json                      Vercel deployment configuration
```

## Run Locally

Requirements: Node.js 22+ and pnpm 10+ (or npm).

```bash
pnpm install
pnpm dev
```

Open the local URL shown in the terminal (default `http://localhost:8443/`).

## Production Build

```bash
pnpm build
```

The production bundle is generated in `dist/`.

## Updating Content

All portfolio data—projects, collaborations, certifications, experience, tech stack, and contact/CV links—lives in `src/data/portfolio.tsx`.

- Add project screenshots to `public/projects/` (WebP recommended).
- Add certificate thumbnails to `public/certificates/` (WebP recommended).
- Replace the portrait at `public/hero-photo.webp` (4:5 vertical portrait works best).

## Deploy to Vercel

The included `vercel.json` configures:

- **Framework:** Vite
- **Install command:** `pnpm install --frozen-lockfile`
- **Build command:** `pnpm build`
- **Output directory:** `dist`

Pushing to `main` on [github.com/5H31BYYY/Portfolio](https://github.com/5H31BYYY/Portfolio) triggers automatic redeployment on Vercel.
