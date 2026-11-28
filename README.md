# Garment Order Booking Dashboard

A static React + TypeScript dashboard built with Vite. Dashboard data is bundled with the frontend; no environment variables or server-side API are currently required.

## Local development

```powershell
npm ci
npm run dev
```

## Verify a production build

```powershell
npm run typecheck
npm run lint
npm run build
npm run preview
```

## Vercel deployment

Import this project into Vercel from its Git repository. The Vercel configuration uses `npm ci`, `npm run build`, and `dist`, and rewrites requests to the app entry point for SPA routing. No Vercel environment variables are currently needed.

Before making the site public, review `src/data/dashboardData.ts`: its dashboard figures and buyer labels are included in the public browser bundle. Deploy only data you are authorized to publish. Never put private credentials in frontend code or in variables with the `VITE_` prefix.
