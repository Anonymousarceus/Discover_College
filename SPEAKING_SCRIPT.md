# Speaking Script — Bloom AI Project

---

**"So this is Bloom AI — a college discovery and comparison platform built with Next.js. Let me walk you through the full structure."**

---

**"At the root level, we have standard config files — `package.json` for dependencies like Next.js 16, React 19, Framer Motion for animations, Zustand for state management, and Tailwind for styling. Then we have `tsconfig.json` for TypeScript settings, `next.config.ts` for Next.js configuration, and `tailwind.config.ts` for the Tailwind setup."**

---

**"The entire source code lives inside the `src` folder. It's split into five main directories: `app`, `components`, `data`, `lib`, and `types`."**

---

**"Inside `src/app`, we have all the pages using Next.js App Router. The `layout.tsx` is the root layout — it sets up fonts, the navbar, and the black theme. `page.tsx` is the homepage which combines hero section, stats, featured universities, and a compare preview. `globals.css` has all the Tailwind directives and custom styles."**

---

**"We have route groups — `(auth)` contains sign-in and sign-up pages with form-based authentication UI. The `compare` directory has the comparison page where students can compare up to 3 colleges side-by-side. And the `discover` folder has the main search page plus a dynamic route `[id]` for individual college detail pages."**

---

**"Moving to `src/components`, this is organized by feature. The `home` folder has four components — HeroSection with the video background, StatsSection with the metrics cards, FeaturedUniversities showing three top colleges, and ComparePreview which gives a sneak peek of the comparison tool."**

---

**"The `compare` folder has the CompareHeader which shows the selection status, and CompareTable which renders the actual comparison grid. The `discover` folder has SearchFilters with the search bar and dropdowns, and CollegeGrid which displays the filtered results."**

---

**"The `shared` folder contains reusable pieces — the Navbar, CollegeCard which shows each college's details, EmptyState for when no results are found, and LoadingState with a spinner. The `layout` folder has utility components — Container for page width, Footer for the site footer, and SectionHeader for consistent section titles."**

---

**"There's also an empty `ui` folder which is reserved for future component library components."**

---

**"The `src/data` folder has all our static data. `colleges.ts` contains 9 Indian colleges with complete details — rankings, fees, placement stats, courses, and recruiters. `rankings.ts` has global university ranking data. And `featured.ts` has featured college information, though it needs a bit of cleanup since it has some outdated imports."**

---

**"In `src/lib`, we have `utils.ts` which has a utility function for merging Tailwind classes, and `store.ts` which is the Zustand store that manages the compare list — you can add, remove, or clear colleges from comparison."**

---

**"Finally, `src/types` has all the TypeScript interfaces — the College type, comparison types, filter types, and search filter types. This keeps our data models consistent across the entire app."**

---

**"And that's the full project — a clean, well-structured Next.js application for helping Indian students discover and compare their best college options."**
