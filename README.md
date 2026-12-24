# Student Management Dashboard

A full-stack web application for managing students, courses, assignments and academic progress, built with Next.js, TypeScript, Tailwind CSS and PostgreSQL.

> **Status:** Early development. The project has been set up and features are being built one at a time. See [DEVELOPMENT_LOG.md](DEVELOPMENT_LOG.md) for progress.

## Features

| Feature               | Description                                                                            | Status  |
| --------------------- | -------------------------------------------------------------------------------------- | ------- |
| Dashboard             | Totals for students and courses, active students, recent activity, academic statistics | Planned |
| Student management    | Add, view, edit and delete students; search, filter and paginate                       | Planned |
| Course management     | Create and edit courses, view enrolled students                                        | Planned |
| Assignment management | Create assignments for courses, track submissions and completion                       | Planned |
| Student progress      | Track performance and show progress statistics per student                             | Planned |
| Authentication        | Login and registration, admin and student roles, protected pages                       | Planned |

## Tech stack

- **Frontend:** [Next.js](https://nextjs.org) (App Router), [React](https://react.dev), [TypeScript](https://www.typescriptlang.org), [Tailwind CSS](https://tailwindcss.com)
- **Backend:** Next.js Route Handlers (REST API)
- **Database:** PostgreSQL
- **Deployment:** Vercel

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org) 20.9 or newer
- npm (installed with Node.js)

### Installation

```bash
git clone <repository-url>
cd <project-folder>
npm install
```

### Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. The page updates automatically when you save a file.

## Available scripts

| Command                | What it does                                  |
| ---------------------- | --------------------------------------------- |
| `npm run dev`          | Starts the development server with hot reload |
| `npm run build`        | Creates an optimised production build         |
| `npm run start`        | Runs the production build                     |
| `npm run lint`         | Checks the code with ESLint                   |
| `npm run format`       | Formats all files with Prettier               |
| `npm run format:check` | Checks formatting without changing files      |

## Project structure

```
src/app/                  Pages, layouts and (later) API routes, using the App Router
src/app/(dashboard)/      Dashboard pages that share the sidebar and header layout
src/components/           Reusable components (PageTitle)
src/components/layout/    Sidebar, NavLinks, Header, MobileNav
src/components/students/  Student list components (StudentsTable)
src/types/                Shared TypeScript types (Student)
src/data/                 Sample data used until the database is added
```

## Documentation

- [DEVELOPMENT_LOG.md](DEVELOPMENT_LOG.md): completed work, decisions, problems and next tasks
- [LEARNING.md](LEARNING.md): concepts covered while building this project
