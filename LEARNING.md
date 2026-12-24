# Learning Notes

What I've learned while building the Student Management Dashboard.

**Levels** (each one has to be earned; using a concept once does not move it up):

- **Introduced**: explained to me and I've seen it in action
- **Practised**: I've used it myself more than once, with help
- **Confident**: I can use it and explain it without help

---

## Progress tracker

### Next.js and React

| Topic                                                          | Level      | Where it came up                                           |
| -------------------------------------------------------------- | ---------- | ---------------------------------------------------------- |
| What Next.js, React, TypeScript and Tailwind each do           | Introduced | Project setup                                              |
| App Router: folders become URLs                                | Practised  | Placeholder pages; working out the dashboard link's `href` |
| Route groups: `(folder)` is left out of the URL                | Introduced | The `(dashboard)` group                                    |
| Layouts and `children` (nested layouts)                        | Practised  | Dashboard layout; adding the Header column                 |
| Components and JSX: a component returns one outer element      | Practised  | Pages, `PageTitle`, `Sidebar`, `Header`                    |
| Props, typed with a TypeScript `interface`                     | Practised  | `PageTitle`, `NavItem`                                     |
| Named vs default exports                                       | Introduced | `PageTitle` (named) vs pages (default)                     |
| Arrays of objects, `.map()` and `key`                          | Practised  | Sidebar links, then `NavLinks`                             |
| `<Link>` vs `<a>` (client-side navigation)                     | Introduced | Network tab experiment                                     |
| Server vs Client Components, `"use client"`                    | Introduced | `NavLinks`, `MobileNav`                                    |
| Hooks: `usePathname`                                           | Introduced | Active link highlight                                      |
| Hooks: `useState` (event → setter → re-run → new screen)       | Introduced | Mobile menu                                                |
| Event handlers: `onClick={() => ...}`                          | Introduced | Mobile menu buttons                                        |
| Ternary `? :`                                                  | Practised  | `className` and `aria-current` in `NavLinks`               |
| Conditional rendering with `&&`                                | Introduced | Showing the mobile menu                                    |
| Template strings: `` `text ${value}` ``                        | Introduced | `NavLinks` `className`                                     |
| Arrow functions: short form vs long form with `return`         | Introduced | `NavLinks` practice exercise                               |
| Event bubbling                                                 | Introduced | Closing the menu when a link is tapped                     |
| Metadata and title templates                                   | Introduced | Page titles                                                |
| `package.json` scripts, dependencies vs devDependencies        | Introduced | Setup, adding Prettier                                     |
| Request flow, server rendering and hydration                   | Introduced | Opening localhost:3000                                     |
| Union types (`"active" \| "inactive" \| "graduated"`)          | Introduced | `StudentStatus`                                            |
| `Record<Key, Value>` and object lookup (`obj[key]`)            | Introduced | `statusStyles` in `StudentsTable`                          |
| Shared types and data in their own folders (`types/`, `data/`) | Introduced | Student list                                               |
| Passing data from a Server page to a component as a prop       | Introduced | `StudentsPage` → `StudentsTable`                           |
| Fragments `<> </>`                                             | Introduced | `StudentsPage`                                             |
| HTML tables (`thead`, `tbody`, `tr`, `th`, `td`, `scope`)      | Introduced | `StudentsTable`                                            |

### Styling and accessibility

| Topic                                                                                | Level      | Where it came up                  |
| ------------------------------------------------------------------------------------ | ---------- | --------------------------------- |
| Tailwind flexbox: `flex`, `flex-col`, `flex-1`, `items-center`, `justify-*`, `gap-*` | Practised  | Layout, Sidebar, Header           |
| Responsive design: mobile-first, `md:` means "768px and up"                          | Introduced | Hiding the sidebar on phones      |
| Tailwind v4 is configured in CSS (no `tailwind.config.js`)                           | Introduced | Folder structure walkthrough      |
| Accessibility: `aria-current`, `aria-label`, `<nav>` / `<header>` / `<aside>`        | Introduced | `NavLinks`, `MobileNav`, `Header` |

### Tools and workflow

| Topic                                                              | Level      | Where it came up                              |
| ------------------------------------------------------------------ | ---------- | --------------------------------------------- |
| ESLint vs TypeScript vs Prettier: what each one checks             | Practised  | Pre-commit checks                             |
| Pre-commit checklist: test → lint → tsc → format → status → commit | Practised  | Every task in the app shell                   |
| Git: `status`, `add`, `commit`, `push`                             | Practised  | Every task                                    |
| Git: committing only what's staged                                 | Introduced | Two commits accidentally became one           |
| Git branches: `git switch -c`, pushing a branch                    | Introduced | `feature/app-shell`                           |
| Git: `git mv`, `git rm`                                            | Introduced | Moving the home page, removing starter images |
| Git: `init`, `log`, `.gitignore`, `remote`, identity vs login      | Introduced | Setup and GitHub                              |
| Line endings (LF vs CRLF) and `.gitattributes`                     | Introduced | Setting up Prettier on Windows                |
| Reading an error message to find the root cause                    | Practised  | Several bugs (see below)                      |

---

## Concept notes

### Next.js App Router: folders become URLs

Every `page.tsx` inside `src/app/` becomes a page. To find the URL, take the path and remove `src/app`, any `(group)` folder and `page.tsx`:

```
src/app/(dashboard)/page.tsx           → /            (nothing left = home page)
src/app/(dashboard)/students/page.tsx  → /students
src/app/students/[id]/page.tsx         → /students/42 ([id] is a dynamic part)
src/app/api/students/route.ts          → /api/students (backend endpoint, not a page)
```

### Layouts and `children`

`layout.tsx` is a frame, and the page is the picture inside it. Next.js passes the current page in as the `children` prop.

- Anything in a layout appears on every page under it.
- When you navigate, only `children` changes. **The layout stays on screen and keeps its state.** This explains two things: why the active-link highlight needs a Client Component, and why the mobile menu stayed open after a link was tapped.
- The `(dashboard)` group has its own layout, so a future `/login` page outside the group won't get the sidebar.

### Components and props

A component is a function that returns JSX. Props are its parameters.

```tsx
interface PageTitleProps {
  title: string;
  description: string;
}

export function PageTitle({ title, description }: PageTitleProps) { ... }

<PageTitle title="Students" description="Manage student records" />
```

- The **function name** is for developers (`StudentsPage`). **Prop values and JSX text** are what users see (`"Students"`).
- Quotes are for fixed text. Curly braces `{ }` are for JavaScript values: `href={item.href}`, not `href="item.href"`.
- An attribute (`href`, `aria-current`, `className`) is its own `name={value}`. A class name is a word **inside** the `className` string.

### Lists: data + `.map()` + `key`

Keep what's **different** in an array, and write what's **the same** once. Copy-pasted code copies its mistakes too (`roounded` × 3).

```tsx
{
  navItems.map((item) => (
    <Link key={item.href} href={item.href}>
      {item.label}
    </Link>
  ));
}
```

`key` must be unique for each item (here the `href`). Don't use the array index.

### Server vs Client Components

|                                          | Server Component (default) | Client Component (`"use client"`)                 |
| ---------------------------------------- | -------------------------- | ------------------------------------------------- |
| Runs                                     | On the server only         | On the server first, then **also in the browser** |
| JavaScript sent to the browser           | None                       | Yes                                               |
| Can react to clicks, typing, URL changes | No                         | Yes                                               |

**Rule:** does this part need to change on screen **after** the page has loaded, because of something the user does? Yes → Client. No → Server.
Keep Client Components **small** (`NavLinks` and `MobileNav`, not the whole `Sidebar` or `Header`), because every Client Component adds JavaScript the browser has to download and run.

"Different for each user" (like the logged-in name) is still Server. Only "changes after loading" needs Client.

### `useState`

```tsx
const [isOpen, setIsOpen] = useState(false);
<button onClick={() => setIsOpen(true)}>☰</button>;
{
  isOpen && <div>menu</div>;
}
```

Tap → `onClick` runs → `setIsOpen(true)` stores the new value → React **re-runs** the component → `isOpen && ...` is now true → the menu shows.

- Never change state directly. Always use the setter.
- `onClick={() => setIsOpen(true)}` ✅ vs `onClick={setIsOpen(true)}` ❌ (runs while drawing and causes "Too many re-renders").

### Arrow functions: two forms

```js
(n) => n * 2; // short form: returns automatically
(n) => {
  return n * 2;
}; // long form: you MUST write return
```

With the long form, forgetting `return` makes the JSX disappear, **without any error message**.

### Responsive design

Tailwind is mobile-first. Classes without a prefix apply to all screens. `md:` applies from 768px **and up**.
`hidden md:block` means hidden on phones and shown on tablets and laptops. `md:hidden` is the opposite.

### Accessibility

- `aria-current="page"` tells screen readers which link is the current page. It's the screen-reader version of the grey highlight.
- `aria-label="Open menu"` gives an icon-only button (☰) a name that can be read aloud.
- `<nav>`, `<header>` and `<aside>` describe what each part of the page is.

None of these change what sighted users see. Check them in DevTools → Elements, or with Windows Narrator (Ctrl+Win+Enter).

### The three code-checking tools

| Tool       | Question it answers                                                          | Command                                   |
| ---------- | ---------------------------------------------------------------------------- | ----------------------------------------- |
| TypeScript | Are the types right? (`NavItems` doesn't exist)                              | `npx tsc --noEmit`                        |
| ESLint     | Is this likely a bug or a bad practice? (`'Link' is defined but never used`) | `npm run lint`                            |
| Prettier   | Is the formatting consistent?                                                | `npm run format` / `npm run format:check` |

`npm run dev` does **not** stop for type errors, so a page that works in the browser can still fail `npm run build`. And none of the tools can tell whether the code does what you **meant**. Only testing in the browser shows that.

### Git basics

```
working folder ──git add──→ staging area ──git commit──→ history (laptop) ──git push──→ GitHub
```

| Command                        | What it does                                                                     |
| ------------------------------ | -------------------------------------------------------------------------------- |
| `git status`                   | What changed. Green = staged (goes into the next commit), red = not staged       |
| `git add .`                    | Stages everything except ignored files                                           |
| `git commit -m "..."`          | Saves **only what's staged**                                                     |
| `git push`                     | Uploads commits. `[ahead 1]` in `git status -sb` means 1 commit isn't pushed yet |
| `git switch -c feature/x`      | Creates a branch and moves to it                                                 |
| `git push -u origin feature/x` | Pushes a new branch for the first time                                           |
| `git mv` / `git rm`            | Moves or deletes a file and stages the change                                    |

- Each commit should be one logical change, with a message in the imperative: "Add Sidebar", not "added stuff".
- Before committing, read the green list in `git status`. That's exactly what goes in.
- Never rewrite commits that have already been pushed. Fix with a new commit instead.
- Identity (`user.name` and `user.email`) is a signature on commits. Logging in to GitHub is separate.
- History lives in the hidden `.git` folder.

### Debugging lessons

| Error or symptom                                                                | Root cause                                             | Lesson                                                                                             |
| ------------------------------------------------------------------------------- | ------------------------------------------------------ | -------------------------------------------------------------------------------------------------- |
| "The default export is not a React Component"                                   | The file was empty or unsaved when Next.js compiled it | Save and refresh before investigating. Ask "what did I change last?"                               |
| "Module not found: Can't resolve '@/components/layout/Sidebar'"                 | The file was named `sidebar.tsx`                       | File names are case-sensitive (and Vercel runs on Linux). Name the file exactly like the component |
| `/students` crashed with a 500 error, and lint said "'Greeting' is not defined" | Example code was pasted into the project               | Examples show a pattern. Don't paste them in                                                       |
| `/courses` showed "Progress"                                                    | Content went into the wrong file                       | Test every page, and look at it, before committing                                                 |
| The page worked but `tsc` said "Cannot find name 'NavItems'"                    | A typo in a type name                                  | The dev server ignores type errors. Run `npx tsc --noEmit`                                         |
| `aria-current` was missing from the HTML                                        | It was written inside the `className` string           | An attribute is its own `name={value}`. Check in DevTools → Elements                               |
| The sidebar disappeared after editing `.map()`                                  | A missing `);` and `}`                                 | Match every bracket. Click a bracket to see its partner                                            |
| The mobile menu stayed open after navigating                                    | The layout keeps state, so `isOpen` stayed true        | Close it explicitly (event bubbling)                                                               |

---

## Code walkthroughs

What each file does, how they connect, and why it's built that way. Claude writes the code for a feature; I read it, answer the understanding questions, and record it here.

### Build step 2a: Students table (2026-12-24)

**How the files connect:**

```
src/types/student.ts            WHAT a student looks like (the shape, no data)
        │  imported by
        ▼
src/data/students.ts            THE sample students (12 objects of type Student[])
        │  imported by
        ▼
src/app/(dashboard)/students/page.tsx    Server page: gets the data…
        │  passes it as the "students" prop
        ▼
src/components/students/StudentsTable.tsx   …and the table only DISPLAYS what it's given
```

**Why it's split this way:**

- **The type is separate** because the data, the table and (in step 3) the database code all need it. One shared definition means one place to change.
- **The data is separate** so it can be replaced. In step 3, only the page changes: it will fetch from the database instead of importing `@/data/students`. `StudentsTable` won't change at all, because it doesn't know or care where the data came from.
- **The page fetches, the component displays.** This "container and presentational" split is a very common React pattern.
- **Component folders by feature:** `components/layout/` holds the app frame; `components/students/` holds everything for students. Later: `components/courses/` and so on.

**`src/types/student.ts`**

- `type StudentStatus = "active" | "inactive" | "graduated"`: a union type. `status` can only be one of these three exact strings.
- `interface Student`: the shape of one student. `year: number` means a text value like `"second"` is a type error.

**`src/data/students.ts`**

- `students: Student[]`: TypeScript checks every object against the `Student` shape. A missing field or a typo like `status: "actve"` is underlined in red.
- Fictional names and `example.com` emails. Never put real people's data in sample files in a public repo.

**`src/components/students/StudentsTable.tsx`**

| Code                                                      | Why                                                                                                                                      |
| --------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `interface StudentsTableProps { students: Student[] }`    | The component receives the list as a prop                                                                                                |
| `Record<StudentStatus, string>`                           | An object with **exactly** one entry per status. If a fourth status is added to the union, TypeScript errors here until it gets a colour |
| `statusStyles[student.status]`                            | Object lookup: for `"active"` it gives `"bg-green-100 text-green-800"`. Cleaner than a chain of `? :`                                    |
| `overflow-x-auto` (wrapper) + `whitespace-nowrap` (table) | On phones the text doesn't wrap; the table scrolls sideways instead                                                                      |
| `scope="col"` on `<th>`                                   | Tells screen readers that this header cell labels a column                                                                               |
| `key={student.id}`                                        | The id is unique and never changes, so it's the right key                                                                                |
| `capitalize`                                              | Shows `active` as "Active" without changing the data                                                                                     |

**`src/app/(dashboard)/students/page.tsx`**

- `<> … </>` is a Fragment: it satisfies "return one outer element" without adding a `<div>` to the HTML.
- It's still a Server Component, so the 12 students are rendered to HTML on the server and no data-handling JavaScript is sent to the browser.

---

## Still to practise

- Keeping the component name and the visible text apart (`AssignmentsPage` vs `"Assignments"`)
- Testing **every** page, and actually looking at it, before committing
- Brackets in nested JSX (`.map()` with the long arrow form)
- Explaining Server vs Client Components and `useState` in my own words, without notes
- Staging only what belongs in a commit
- Typing new code myself instead of pasting it
