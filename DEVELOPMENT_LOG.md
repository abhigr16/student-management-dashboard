# Development Log

Newest entries go at the top.

---

## Current status

- **Phase:** Build step 2 (Student list) in progress on branch `feature/student-list`. 2a (the table with sample data) is done; 2b (search) is next.
- **Working style (from 2026-12-24):** Claude builds one sub-feature at a time, explains it, records it in `LEARNING.md` → Code walkthroughs, and checks understanding before moving on. I run the Git commands.

### Build order (agreed)

1. **App shell:** layout, sidebar, header, mobile menu ✅ (PR #1, merged 2026-12-14)
2. Student list with sample data: table ✅, search, filter
3. Database and the first API: PostgreSQL and `/api/students`
4. Add, edit and delete students
5. Courses and enrollments
6. Login and roles
7. Assignments and progress
8. Dashboard stats
9. Deploy to Vercel
10. A standout feature (see below)

### Standout feature ideas (to choose after step 9)

Build the basics first: each of these needs real data (step 3) and logins (step 6).

| Idea                                     | What it does                                                                                                                              | Why it stands out                                                  |
| ---------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| **At-risk student alerts** (recommended) | Flags students whose attendance, marks or missed assignments suggest they're falling behind, with a plain-English summary for the teacher | Uses a data science background; solves a real problem schools have |
| Natural-language search                  | Type "2nd-year BCA students who missed 2+ assignments" instead of using filters                                                           | A modern AI-style feature people try straight away                 |
| AI feedback drafts                       | Suggests feedback on a submitted assignment, which the teacher edits before sending                                                       | Shows careful AI use: a human stays in control                     |
| Command palette (Ctrl+K)                 | Jump to any student, course or page from the keyboard                                                                                     | A polished touch seen in modern SaaS tools                         |

---

## 2026-12-08 to 2026-12-14: App shell (`feature/app-shell`)

### Completed

- `(dashboard)` route group with its own layout: sidebar on the left; header and page content on the right
- Placeholder pages: Dashboard (`/`), Students, Courses, Assignments, Progress
- `PageTitle`: a reusable heading and description component used by every page
- `Sidebar`, plus `NavLinks`, a small Client Component that builds the links from a list and highlights the current page (`usePathname`), with `aria-current` for screen readers
- `Header` with a user placeholder ("Admin")
- `MobileNav`: on phones the sidebar is hidden, and a ☰ button opens a slide-over menu that reuses `NavLinks` (`useState`). It closes on ✕, on the overlay, or when a link is tapped
- Page titles with a template (`Students | EduDash`) and a site description
- Prettier for automatic formatting, `.gitattributes` for consistent line endings, editor format on save
- Removed the unused starter images from `public/`

### Files created or modified

| File                                                                        | Type   | Purpose                                                      |
| --------------------------------------------------------------------------- | ------ | ------------------------------------------------------------ |
| `src/app/(dashboard)/layout.tsx`                                            | Server | Arranges Sidebar, Header and the page                        |
| `src/app/(dashboard)/page.tsx` and 4 section pages                          | Server | Placeholder pages with `metadata` titles                     |
| `src/app/layout.tsx`                                                        | Server | Title template and description                               |
| `src/components/PageTitle.tsx`                                              | Server | Heading and description                                      |
| `src/components/layout/Sidebar.tsx`                                         | Server | Desktop sidebar frame (hidden below 768px)                   |
| `src/components/layout/NavLinks.tsx`                                        | Client | Nav links, active highlight, `aria-current`                  |
| `src/components/layout/Header.tsx`                                          | Server | Top bar with the user placeholder                            |
| `src/components/layout/MobileNav.tsx`                                       | Client | ☰ button and slide-over menu                                |
| `.prettierrc`, `.prettierignore`, `.gitattributes`, `.vscode/settings.json` | Config | Formatting and line endings                                  |
| `package.json`                                                              | Config | Prettier dev dependency; `format` and `format:check` scripts |

### Decisions

| Decision                                                                  | Why                                                                                                |
| ------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| Route group `(dashboard)` with its own layout                             | Dashboard pages share the sidebar; future pages like `/login` can sit outside the group without it |
| Work on a feature branch, merge with a pull request                       | `main` stays stable; the feature is reviewed as one unit                                           |
| `PageTitle` component                                                     | Removes repeated heading code from every page                                                      |
| Nav links as data (`navItems`) plus `.map()`                              | One place to add a page; no copy-paste mistakes                                                    |
| Only `NavLinks` and `MobileNav` are Client Components                     | Keeps browser JavaScript small; everything else stays Server                                       |
| The mobile menu reuses `NavLinks`                                         | The same links and highlight logic, no duplication                                                 |
| Close the mobile menu via event bubbling (a wrapper `div` with `onClick`) | No change needed in `NavLinks`. Alternative: an `onLinkClick` prop                                 |
| Header uses `ml-auto` on the user group                                   | Keeps the user on the right whether or not ☰ is visible                                           |
| Named exports for components, default exports for pages and layouts       | Next.js requires defaults for pages; named exports keep component names consistent                 |
| Prettier with defaults, pinned exact version                              | Formatting is automatic and identical for everyone; reviews focus on logic                         |
| `.gitattributes` with `eol=lf`                                            | Stops Windows line-ending conversion from making every file look unformatted                       |
| App name "EduDash"                                                        | A placeholder brand for the title and sidebar                                                      |

### Problems and solutions

| Problem                                                              | Cause                                                    | Solution                                                     |
| -------------------------------------------------------------------- | -------------------------------------------------------- | ------------------------------------------------------------ |
| "The default export is not a React Component"                        | A new file was empty at the moment Next.js compiled it   | Saved the code and refreshed                                 |
| "Module not found: Can't resolve '@/components/layout/Sidebar'"      | The file was named `sidebar.tsx`                         | Renamed it to `Sidebar.tsx`                                  |
| `/students` returned 500                                             | Example code (`<Greeting />`) was pasted into the page   | Removed it and passed real props to `PageTitle`              |
| `/courses` showed "Progress", `/progress` crashed                    | Content was in the wrong file; one file was empty        | Fixed the content (commit `280ea3f`)                         |
| Type error `Cannot find name 'NavItems'` while the page still worked | A typo; the dev server doesn't check types               | Fixed the name; added `npx tsc --noEmit` to the checklist    |
| The mobile menu stayed open after navigating                         | The layout keeps `MobileNav`'s state                     | A wrapper `div` closes the menu when a link click bubbles up |
| `aria-current` was missing from the HTML                             | It was written inside the `className` string             | Made it a separate attribute                                 |
| "LF will be replaced by CRLF" warnings                               | Git on Windows converts line endings; Prettier writes LF | Added `.gitattributes`                                       |
| Three files were committed unformatted                               | Format on save wasn't running                            | `npm run format`, then a new commit                          |
| Title changes went into the "Remove unused starter images" commit    | `git add .` before the first of two planned commits      | Left as is (already pushed); a squash merge will tidy `main` |

### Known issues and later improvements

- **Next.js 16 Suspense rule:** once a dynamic route like `/students/[id]` exists, `<NavLinks />` must be wrapped in `<Suspense>` (it uses `usePathname` and `cacheComponents` is on), or `next build` fails
- **Exact-match highlight:** `/students/42` won't highlight "Students". Switch to a "starts with" match (with a special case for `/`) when we add detail pages
- **Mobile menu polish:** close on the Escape key, stop the page scrolling behind the menu, keep keyboard focus inside the menu, and add a slide-in animation
- **Dark mode:** the system dark theme from the starter CSS isn't designed for yet (for example, the ☰ button's hover colour)
- The favicon is still the Next.js default
- Confirm that format on save works in the editor; until then, run `npm run format` before each commit

---

## 2026-12-06 to 2026-12-07: Project setup and GitHub

### Completed

- Checked the environment: Node.js 22.16.0, npm 11.4.1, Git 2.49.0
- Created the Next.js project with `create-next-app`
- Ran the dev server and confirmed the starter page loads at `localhost:3000`
- Created the Git repository and made the first commit (`b1c40b0`)
- Rewrote `README.md` for this project and added `LEARNING.md` and this log (`2de0ed6`)
- Created a public GitHub repo and pushed `main`: https://github.com/abhigr16/student-management-dashboard

### Installed versions

| Package           | Version                   |
| ----------------- | ------------------------- |
| next              | 16.5.0                    |
| react / react-dom | 19.3.1                    |
| tailwindcss       | 4.3.3                     |
| typescript        | 5.x                       |
| eslint            | 10.x                      |
| prettier          | 3.10.2 (added 2026-12-14) |

### Files created or modified

- Generated by `create-next-app`: `src/app/` (`layout.tsx`, `page.tsx`, `globals.css`, `favicon.ico`), `public/`, `package.json`, `tsconfig.json`, `next.config.ts`, `eslint.config.mjs`, `.gitignore`, `AGENTS.md`
- `src/app/page.tsx`: changed the heading text (practising Fast Refresh)
- `.gitignore`: added `CLAUDE.md`
- `README.md`: replaced the default starter text with a project description
- `LEARNING.md`, `DEVELOPMENT_LOG.md`: new

### Decisions

| Decision                                          | Why                                                                                 |
| ------------------------------------------------- | ----------------------------------------------------------------------------------- |
| Next.js App Router                                | Folder-based routing, and frontend and backend (Route Handlers) live in one project |
| TypeScript                                        | Catches type mistakes before the code runs; expected in most React and Next.js jobs |
| Tailwind CSS v4                                   | Fast styling with utility classes; configured in `globals.css`, with no config file |
| `src/` directory                                  | Keeps app code separate from config files in the root                               |
| `@/*` import alias                                | `@/components/X` instead of long `../../` paths                                     |
| npm                                               | Comes with Node.js, so there's nothing extra to install                             |
| React Compiler not enabled                        | Learn manual optimisation first, before automating it                               |
| `--disable-git`, then a manual `git init -b main` | To practise Git setup by hand; `main` matches GitHub's default                      |
| `CLAUDE.md` is git-ignored                        | It holds personal information and the repo will be public                           |
| Public GitHub repo, remote named `origin`         | Portfolio visibility and an off-laptop backup; `origin` is the usual name           |
| Kept the existing personal commit email           | It's linked to the GitHub account, so commits show on the profile                   |

### Problems and solutions

| Problem                                     | Cause                                                                       | Solution                                                      |
| ------------------------------------------- | --------------------------------------------------------------------------- | ------------------------------------------------------------- |
| `create-next-app` didn't create the project | The folder contained `CLAUDE.md`, and the tool only runs in an empty folder | Moved `CLAUDE.md` to the Desktop, ran the tool, moved it back |

### Pending (resolved 2026-12-14 in the app shell)

- ~~The starter page still has template content and a typo in the heading~~ (replaced by the Dashboard page)
- ~~The default `metadata` in `layout.tsx` still says "Create Next App"~~ (now `EduDash`)
