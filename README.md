# Kartik Ghuge — Personal Portfolio

Personal portfolio website for **Kartik Ghuge** (Full-Stack Developer | Web Developer | Product Builder), built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, and Lucide React.

## Tech Stack

- **Frontend:** React 18, TypeScript, Vite 6
- **Styling:** Tailwind CSS v3
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Routing:** React Router v6 (with custom 404 page)
- **CI/CD:** GitHub Actions + Vercel

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## CI/CD Pipelines

- **CI** (`.github/workflows/ci.yml`): Runs on every push and pull request to `main` — installs dependencies via `npm ci`, runs `tsc --noEmit`, builds `dist/`, verifies required assets (including the downloadable resume PDF and project preview images), and uploads the build artifact.
- **Deploy to Vercel** (`.github/workflows/deploy-vercel.yml`): Runs on push to `main` (and manually via `workflow_dispatch`). Uses `VERCEL_TOKEN`, `VERCEL_ORG_ID`, and `VERCEL_PROJECT_ID` repository secrets to build and deploy prebuilt production artifacts to Vercel.

## Contact

- **Email:** kartikghuge24@gmail.com
- **GitHub:** https://github.com/kartik9170
- **Phone / WhatsApp:** +91-8975208988

