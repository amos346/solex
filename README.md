# Solex Global — Architectural Chandeliers & Electrical Engineering

Production-ready React, Vite, TypeScript, and Tailwind CSS web application for **Solex Global**, showcasing bespoke chandeliers, architectural lighting commissions, certified three-phase electrical engineering, hybrid solar integration, and direct WhatsApp consultation (`0806 966 0889`).

## Technology Stack

- **Framework**: React 19 + TypeScript
- **Build Tool**: Vite 8 (`@vitejs/plugin-react`)
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`)
- **Animations**: Motion (`motion/react`)
- **Icons**: Lucide React (`lucide-react`)

## Project Structure

```text
.
├── index.html                  # HTML entry point & Google Fonts
├── package.json                # Dependencies & build scripts
├── package-lock.json           # Locked npm dependency graph
├── tsconfig.json               # TypeScript configuration
├── vite.config.ts              # Vite + React + Tailwind configuration
├── vercel.json                 # Vercel Vite build & SPA routing configuration
├── .env.example                # Safe environment variable template
├── .gitignore                  # Git exclusion rules
├── public/
│   └── favicon.svg             # Root-served static favicon
└── src/
    ├── main.tsx                # React mount entry point
    ├── App.tsx                 # Main 7-section landing page
    ├── index.css               # Tailwind CSS v4 theme tokens
    ├── data/
    │   └── solexData.ts        # Collections, engineering specs, craft & case studies
    ├── components/
    │   ├── LuminaireVisual.tsx # Resilient photography & architectural SVG schematics
    │   ├── SpecificationDrawer.tsx
    │   └── WhatsAppWidget.tsx  # Direct WhatsApp concierge (0806 966 0889)
    └── assets/
        └── images/             # Bundled JPG photography imported via Vite ES modules
```

## Local Installation & Development

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Run TypeScript checks:
   ```bash
   npm run lint
   ```
4. Build for production:
   ```bash
   npm run build
   ```
5. Preview the production bundle locally:
   ```bash
   npm run preview
   ```

## Uploading to GitHub

Upload the **entire root project** (including `package.json`, `package-lock.json`, `index.html`, `vercel.json`, `tsconfig.json`, `vite.config.ts`, `public/`, and `src/`) to your GitHub repository — **do not upload only the `src/` folder**.

## Deploying to Vercel

1. Push the full project repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Verify the project settings match `vercel.json`:
   - **Framework Preset**: `Vite`
   - **Root Directory**: `./`
   - **Install Command**: `npm install`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Click **Deploy**.

## Environment Variables

This frontend landing page runs without requiring private API keys or backend secrets. If you later integrate external services, copy `.env.example` to `.env.local` for local development and configure public `VITE_*` variables in your Vercel Project Settings. Never commit `.env` or `.env.local` files to GitHub.
