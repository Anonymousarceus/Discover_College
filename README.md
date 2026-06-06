# Bloom AI — College Discovery & Comparison Platform

> A Next.js web app for Indian students to discover, explore, and compare universities side-by-side.

---

## Project Structure

```
aiproj/
├── public/                     # Static assets (SVG icons from Next.js boilerplate)
│
├── src/
│   ├── app/                    # All pages (Next.js App Router)
│   │   ├── layout.tsx          # Root layout — fonts, navbar, global theme
│   │   ├── page.tsx            # Homepage — hero, stats, featured colleges, compare preview
│   │   ├── globals.css         # Tailwind CSS directives + custom styles
│   │   │
│   │   ├── (auth)/
│   │   │   ├── sign-in/page.tsx    # Sign In page — email/password form
│   │   │   └── sign-up/page.tsx    # Sign Up page — name/email/password form
│   │   │
│   │   ├── compare/page.tsx        # Compare page — side-by-side college comparison table
│   │   │
│   │   └── discover/
│   │       ├── page.tsx            # Discover page — search & filter colleges
│   │       └── [id]/page.tsx       # College Detail page — full profile of a college
│   │
│   ├── components/
│   │   ├── home/                   # Homepage section components
│   │   │   ├── HeroSection.tsx         # Full-screen hero with video background & CTAs
│   │   │   ├── StatsSection.tsx        # Stats cards (2500+ colleges, 98% accuracy, etc.)
│   │   │   ├── FeaturedUniversities.tsx  # Featured college cards (IIT Bombay, DU, BITS)
│   │   │   └── ComparePreview.tsx       # Preview of comparison table with CTA
│   │   │
│   │   ├── compare/                # Compare page components
│   │   │   ├── CompareHeader.tsx       # Sticky header with selection counter & buttons
│   │   │   └── CompareTable.tsx        # Side-by-side table comparing up to 3 colleges
│   │   │
│   │   ├── discover/               # Discover page components
│   │   │   ├── SearchFilters.tsx       # Search bar, location & ranking dropdowns
│   │   │   └── CollegeGrid.tsx         # Filtered grid of college cards
│   │   │
│   │   ├── shared/                 # Reusable components across the app
│   │   │   ├── Navbar.tsx              # Top navigation bar with links
│   │   │   ├── CollegeCard.tsx         # College card with name, rank, fees, CTA buttons
│   │   │   ├── EmptyState.tsx          # Animated empty state placeholder
│   │   │   └── LoadingState.tsx        # Loading spinner component
│   │   │
│   │   ├── layout/                 # Layout utility components
│   │   │   ├── Container.tsx           # Max-width centered wrapper
│   │   │   ├── Footer.tsx              # Site footer with links & branding
│   │   │   └── SectionHeader.tsx       # Reusable section heading (badge + title + subtitle)
│   │   │
│   │   └── ui/                     # Reserved for future UI primitive components (empty)
│   │
│   ├── data/                      # Static JSON-like data files
│   │   ├── colleges.ts                # 9 Indian colleges with full details (fees, placements, courses)
│   │   ├── featured.ts                # Featured/trending data (partially outdated)
│   │   └── rankings.ts                # Global university rankings data
│   │
│   ├── lib/                       # Utility functions & state management
│   │   ├── utils.ts                   # cn() — Tailwind class merging helper
│   │   └── store.ts                   # Zustand store — manages compare list (add/remove/clear)
│   │
│   └── types/                     # TypeScript type definitions
│       ├── index.ts                   # SearchFilters interface (query, location, rating)
│       ├── college.ts                 # College, Course, PlacementData interfaces
│       ├── compare.ts                 # CompareState, ComparisonField interfaces
│       └── filters.ts                 # SortOption, FilterState, FilterOption types
│
├── package.json                 # Dependencies: Next.js 16, React 19, Framer Motion, Zustand, Tailwind
├── next.config.ts               # Next.js config — React Compiler enabled
├── tailwind.config.ts           # Tailwind — scans src/app, src/components, src/lib
├── tsconfig.json                # TypeScript config — paths, module resolution
├── eslint.config.mjs            # ESLint flat config — Next.js core-web-vitals + TypeScript
├── postcss.config.js            # PostCSS — Tailwind + Autoprefixer
├── next-env.d.ts                # Next.js TypeScript references
├── AGENTS.md                    # Instructions for AI coding assistants
├── CLAUDE.md                    # Claude-specific instructions (points to AGENTS.md)
└── .gitignore                   # Ignores node_modules, .next, .env
```

---

## Tech Stack

| Technology | Purpose |
|---|---|
| **Next.js 16** (App Router) | Framework — pages, routing, SSR/SSG |
| **React 19** | UI library |
| **TypeScript** | Type safety |
| **Tailwind CSS** | Styling & responsive design |
| **Framer Motion** | Animations |
| **Zustand** | State management (compare list) |
| **Lucide React** | Icons |
| **clsx + tailwind-merge** | Conditional CSS class merging |

---

## How to Run

```bash
npm install        # Install dependencies
npm run dev        # Start dev server at http://localhost:3000
npm run build      # Build for production
npm run start      # Start production server
npm run lint       # Run ESLint
```

---

## Pages Overview

| Page | Route | What it does |
|---|---|---|
| Home | `/` | Hero video, stats, featured colleges, compare preview |
| Discover | `/discover` | Search & filter through all colleges |
| College Detail | `/discover/[id]` | Full profile of a specific college |
| Compare | `/compare` | Side-by-side comparison of up to 3 colleges |
| Sign In | `/sign-in` | Login form |
| Sign Up | `/sign-up` | Registration form |

---

## Notes

- All college data is **static/hardcoded** (no backend or database)
- Compare list is stored in **Zustand** (in-memory, resets on page refresh)
- The `featured.ts` file has some outdated imports — needs cleanup
- `src/components/ui/` is empty — reserved for future component library
