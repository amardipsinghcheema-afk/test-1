# Ranja Dairy Farmer — Enterprise Web Platform

> **Rooted in Tradition. Rich in Freshness.**  
> Established: **2017** • Address: **Ranjeetpur** • Mobile: **2366328231**

## Current Progress
- **Phase 1:** Project Blueprint, Brand Identity & UI/UX Design — **Approved**
- **Phase 2:** Technical Architecture & Design System — **Implemented**

## Key Phase 2 Architecture
- **Stack:** Next.js 15 (App Router), React 19, TypeScript (strict), Tailwind CSS v4, Framer Motion, Prisma ORM, PostgreSQL, Zod, Jose JWT.
- **Bilingual Ready:** Native **English (`en`)** and **Punjabi (`pa`)** columns baked into every domain entity (`prisma/schema.prisma`).
- **WhatsApp + Web Enquiry:** Built-in one-tap WhatsApp Business helper (`src/config/brand.ts`) on `2366328231`.
- **Editable Master Logo Slot:** Replace `public/brand/logo-placeholder.svg` with your approved cow-and-buffalo milk-droplet vector SVG to update the entire site globally.

## Local Setup
```bash
cp .env.example .env
pnpm install
pnpm db:generate
pnpm db:push
pnpm db:seed
pnpm dev
```
Visit `http://localhost:3000/design-system` to inspect the interactive luxury component library.
