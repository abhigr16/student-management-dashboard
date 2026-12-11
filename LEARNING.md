# Learning Notes

What I've learned while building the Student Management Dashboard.

**Levels** (each one has to be earned; using a concept once does not move it up):

- **Introduced**: explained to me and I've seen it in action
- **Practised**: I've used it myself more than once, with help
- **Confident**: I can use it and explain it without help

---

## Progress tracker

| Topic                                                      | Level      | Where it came up                    |
| ---------------------------------------------------------- | ---------- | ----------------------------------- |
| What Next.js, React, TypeScript and Tailwind each do       | Introduced | Project setup                       |
| App Router: folders become URLs                            | Introduced | Project setup                       |
| `layout.tsx` wraps `page.tsx` through `children`           | Introduced | Folder structure walkthrough        |
| `package.json` scripts, dependencies vs devDependencies    | Introduced | Folder structure walkthrough        |
| Request flow: browser → server → HTML response             | Introduced | Opening localhost:3000              |
| Server rendering and hydration                             | Introduced | Opening localhost:3000              |
| Fast Refresh (hot reload)                                  | Introduced | Edited the heading in `page.tsx`    |
| Tailwind v4 is configured in CSS (no `tailwind.config.js`) | Introduced | Folder structure walkthrough        |
| Git: `status`, `add`, `commit`                             | Practised  | First and second commits            |
| Git: `init`, `log`                                         | Introduced | First commit                        |
| `.gitignore` and `git check-ignore`                        | Introduced | Keeping `CLAUDE.md` out of the repo |
| Git identity (commit signature) vs GitHub login            | Introduced | "Which Git profile is this?"        |
| Git config levels: system, global, local                   | Introduced | "Which Git profile is this?"        |
| The `.git` folder: where history is stored                 | Introduced | "Where do the files go?"            |
| `git remote add origin`, `git push -u origin main`         | Introduced | Connecting to GitHub                |
| Reading an error message to find the root cause            | Introduced | `create-next-app` folder conflict   |

---

## Concept notes

### Next.js App Router: folders become URLs

Every `page.tsx` inside `src/app/` becomes a page. The folder path is the URL.

```
src/app/page.tsx                → /
src/app/students/page.tsx       → /students
src/app/students/[id]/page.tsx  → /students/42   ([id] is a dynamic part)
src/app/api/students/route.ts   → /api/students  (backend endpoint, not a page)
```

### Layouts and `children`

`layout.tsx` is a frame and the page is the picture inside it. Next.js passes the current page into the layout as the `children` prop.

- Anything in a layout appears on every page under it, such as a sidebar or header.
- When you move between pages, only `children` changes. The layout stays on screen and keeps its state.
- The root layout wraps _everything_, including a future login page. Nested layouts will let only the dashboard pages have a sidebar.

### What happens when you open localhost:3000

1. `npm run dev` runs the `dev` script from `package.json`, which runs `next dev`.
2. `localhost` means "this computer". `3000` is the port, like a door number.
3. The browser sends a **GET** request for `/`.
4. Next.js matches `/` to `src/app/page.tsx` and wraps it in `layout.tsx`.
5. The server renders the components to HTML and sends it back with status **200 OK**.
6. React loads in the browser and makes the page interactive. This is called **hydration**.

How to see it yourself: Ctrl+U shows the HTML that came from the server. DevTools (F12) → Network shows the request and its status code.

### Git basics

```
working folder ──git add──→ staging area ──git commit──→ history
```

| Command                       | What it does                                                                  |
| ----------------------------- | ----------------------------------------------------------------------------- |
| `git init -b main`            | Creates a new repository with its first branch named `main`                   |
| `git status`                  | Shows what has changed (red = not staged, green = staged)                     |
| `git add .`                   | Stages all changes in this folder, except ignored files                       |
| `git commit -m "..."`         | Saves a snapshot with a message                                               |
| `git log --oneline`           | Lists commits, one per line                                                   |
| `git check-ignore -v <file>`  | Shows which `.gitignore` rule ignores a file                                  |
| `git remote add origin <url>` | Saves the GitHub URL under the name `origin`                                  |
| `git push -u origin main`     | Uploads `main` to GitHub and remembers the link (after this, just `git push`) |

Good commit messages say what changed, in the imperative: "Add student list", not "added stuff".

**Identity vs login:** `user.name` and `user.email` are only a signature stamped on commits. Logging in to GitHub (to push) is separate. My identity is set in the **global** config (`~/.gitconfig`), so it applies to every repo on this laptop. A **local** setting in `.git/config` would override it for one repo.

**Where history lives:** in the hidden `.git` folder. Deleting it deletes all history. `git commit` saves on the laptop only; `git push` copies the commits to GitHub.

**The daily loop:** `git status` → `git add .` → `git commit -m "..."` → `git push`

### Debugging lesson: read the error first

`create-next-app` refused to run because the folder wasn't empty (`CLAUDE.md` was in it). The error message named the exact file. **Root cause:** the tool protects existing files. **Fix:** move the file out, run the tool, move it back.

---

## Still to practise

- Explaining server rendering vs hydration in my own words
- Server Components vs Client Components (`"use client"`), not covered yet
- The folder-to-URL rule. I haven't answered the practice question yet: what URL does `src/app/courses/page.tsx` create?
- Git commands from memory, without looking them up
- Reading the DevTools Network tab
