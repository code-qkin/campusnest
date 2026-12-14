# CampusNest

Verified student housing and escrow-protected accommodation marketplace built with Next.js, TypeScript, Tailwind CSS, Framer Motion, and Firebase.

## Features

- **Student ID & Selfie Verification** — Verification workflow for hosts and student tenants.
- **Escrow-Protected Bookings** — Payment release workflow tied to physical inspection.
- **Curated Listings Explorer** — Searchable off-campus housing catalog with detail pages (`/listings`, `/listings/[id]`).
- **User & Host Dashboard** — Account management and listing tracking backed by Firebase Auth and Firestore (`/dashboard`).

## Tech Stack

- **Framework:** Next.js 16 (App Router), React 19, TypeScript
- **Styling & Motion:** Tailwind CSS v4, Framer Motion, Lucide Icons
- **Backend & Auth:** Firebase (Auth & Firestore)

## Local Setup

1. Clone the repository and install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env.local` and fill in your Firebase project credentials:
   ```bash
   cp .env.example .env.local
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000).

## Branching & Deployment Workflow

This repository follows a three-environment release flow:

- **`dev`** — Active development and feature integration (preview deployments, dev Firebase project).
- **`staging`** — Pre-production QA environment mirroring production settings with staging credentials.
- **`main`** — Protected production branch; updated via pull requests from `staging` after CI passes.
