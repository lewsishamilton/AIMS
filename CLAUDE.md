# AIMS - Project Instructions for Claude Code (CLI)

## Overview
AIMS frontend web application built with React 19, TypeScript, Vite, and Tailwind CSS.

## Quick Commands
- **Start Dev Server**: `npm run dev` (Runs Vite on http://localhost:5173)
- **Production Build**: `npm run build` (`tsc -b && vite build && node scripts/seo/prerender.ts`)
- **Lint**: `npm run lint`
- **Preview Build**: `npm run preview`
- **Export Statistics**: `npm run stats:export`

## Tech Stack & Architecture
- **Framework**: React 19 (`react`, `react-dom`, `react-router-dom`)
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`, `tailwindcss`), Styled Components, Lucide Icons
- **Build Tool**: Vite 8
- **Language**: TypeScript (`strict: true`)
- **Maps / 3D**: MapLibre GL (`maplibre-gl`), Three.js (`three`), Turf.js (`@turf/turf`)
- **PDF & Data**: jsPDF, ExcelJS, PDF.js

## Code Conventions
- Use functional components with TypeScript interfaces.
- Prefer Tailwind CSS utility classes matching existing styling patterns.
- Ensure strict type safety; avoid `any`.
- Keep changes modular and adhere to the existing folder structure in `src/`.
