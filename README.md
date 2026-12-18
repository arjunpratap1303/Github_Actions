# 📚 Daily Learning Tracker

A basic React app for logging what you learn each day: the topic, the minutes you spent, and optional notes.

The project is kept small on purpose. It is a practice playground for **GitHub Actions** (CI/CD), so the app code stays easy to read and the focus stays on the pipeline.

---

## 📑 Table of Contents

1. [Features](#-features)
2. [Tech Stack](#-tech-stack)
3. [Folder Structure](#-folder-structure)
4. [Getting Started](#-getting-started)
5. [Available Scripts](#-available-scripts)
6. [How the App Works](#-how-the-app-works)
7. [Testing](#-testing)
8. [GitHub Actions (CI)](#-github-actions-ci)
9. [Pushing to GitHub for the First Time](#-pushing-to-github-for-the-first-time)
10. [Practice Ideas for GitHub Actions](#-practice-ideas-for-github-actions)
11. [Troubleshooting](#-troubleshooting)

---

## ✨ Features

- **Sidebar navigation** (collapses to a hamburger menu on mobile) with 4 pages
- **Dashboard**: minutes learned today, last 7 days, current streak, and 5 recent entries
- **Add Entry**: topic, minutes, and optional notes
- **History**: full table with a topic search box and delete buttons
- **About**: short description of the project
- Data is saved in the browser's **localStorage**, so it survives page reloads (no backend needed)

---

## 🛠 Tech Stack

| Tool | Purpose |
|------|---------|
| [React](https://react.dev/) | UI library |
| [Vite](https://vite.dev/) | Dev server and build tool |
| [React Router](https://reactrouter.com/) | Page navigation (`HashRouter`) |
| [Bootstrap 5](https://getbootstrap.com/) + [Bootstrap Icons](https://icons.getbootstrap.com/) | Styling and icons |
| [Vitest](https://vitest.dev/) + [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/) | Unit tests |
| [ESLint](https://eslint.org/) | Code linting |
| [GitHub Actions](https://docs.github.com/en/actions) | CI pipeline (lint → test → build) |

---

## 📁 Folder Structure

```
GithubActions/
├── .github/
│   └── workflows/
│       └── ci.yml              # GitHub Actions pipeline
├── src/
│   ├── components/
│   │   ├── Sidebar.jsx         # Dark sidebar / mobile hamburger menu
│   │   ├── StatCard.jsx        # Number card used on the dashboard
│   │   ├── EntryForm.jsx       # Form to add a new entry
│   │   └── EntryList.jsx       # Table of entries (optional delete button)
│   ├── pages/
│   │   ├── Dashboard.jsx       # Stats + recent entries
│   │   ├── AddEntry.jsx        # Page wrapping the form
│   │   ├── History.jsx         # Search + full entry table
│   │   └── About.jsx           # Project description
│   ├── utils/
│   │   └── storage.js          # localStorage, date, week total, streak helpers
│   ├── App.jsx                 # Layout, routes, and the app state
│   ├── App.css                 # Custom styles (sidebar, layout)
│   ├── App.test.jsx            # Tests for the app and helpers
│   ├── main.jsx                # Entry point, mounts <App /> into the page
│   └── setupTests.js           # Test setup (jest-dom matchers)
├── index.html                  # HTML shell loaded by Vite
├── vite.config.js              # Vite + Vitest config
├── eslint.config.js            # ESLint rules
├── package.json                # Scripts and dependencies
├── .gitignore                  # Files Git should ignore
└── README.md                   # This file
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) **22.12 or newer** (24 recommended)
- npm (comes with Node.js)
- [Git](https://git-scm.com/)

Check your versions:

```bash
node -v
npm -v
```

### Install and run

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev
```

Open the URL printed in the terminal (usually http://localhost:5173).

---

## 📜 Available Scripts

| Command | What it does |
|---------|--------------|
| `npm run dev` | Starts the dev server with hot reload |
| `npm run build` | Builds the production version into `dist/` |
| `npm run preview` | Serves the `dist/` build locally to check it |
| `npm run lint` | Checks the code with ESLint |
| `npm test` | Runs all tests once (this is what CI uses) |
| `npm run test:watch` | Runs tests in watch mode while you code |

---

## ⚙ How the App Works

```
main.jsx             (wraps the app in <HashRouter>)
  └── App.jsx        (state: entries[], routes, layout)
        ├── Sidebar                      always visible
        └── Routes
              ├── /         Dashboard   → StatCard ×3 + EntryList (5 latest)
              ├── /add      AddEntry    → EntryForm
              ├── /history  History     → search + EntryList (with delete)
              └── /about    About
                      │
              utils/storage.js (localStorage + stats helpers)
```

1. **`main.jsx`** wraps the app in `HashRouter`, so URLs look like `/#/history`. This works on GitHub Pages without extra setup.
2. **`App.jsx`** keeps the list of entries in React state and passes it to the pages as props. On first load it reads saved entries from localStorage.
3. Every time the entries change, a `useEffect` saves them back to localStorage.
4. **`Sidebar`** uses `NavLink`, which highlights the current page.
5. **`EntryForm`** validates the input (topic not empty, minutes greater than 0), then calls `onAdd`.
6. **`EntryList`** renders a table. The delete button only shows when `onDelete` is passed (History page).
7. **`storage.js`** has small helper functions:
   - `loadEntries()` / `saveEntries()` read and write localStorage
   - `todayString()` returns a date as `YYYY-MM-DD`
   - `totalMinutesForDate()` adds up the minutes for one date
   - `totalMinutesLastWeek()` adds up the last 7 days
   - `currentStreak()` counts consecutive days with an entry (still alive if today is empty but yesterday is logged)
   - `formatMinutes()` turns `90` into `1h 30m`

An entry looks like this:

```json
{
  "id": 1765890000000,
  "topic": "GitHub Actions",
  "minutes": 30,
  "notes": "Learned about jobs and steps",
  "date": "2026-12-16"
}
```

---

## 🧪 Testing

Tests live in [src/App.test.jsx](src/App.test.jsx). They check that:

- The dashboard and all sidebar links render
- Navigation to the About page works
- Adding an entry shows it in History
- History search filters entries, and delete removes one
- The helpers `todayString`, `totalMinutesForDate`, `totalMinutesLastWeek`, `currentStreak` and `formatMinutes` return correct values

Run them:

```bash
npm test
```

---

## 🤖 GitHub Actions (CI)

The workflow file is [.github/workflows/ci.yml](.github/workflows/ci.yml).

### When does it run?

| Trigger | Meaning |
|---------|---------|
| `push` to `main` | Every time you push commits to `main` |
| `pull_request` to `main` | Every time a PR targeting `main` is opened or updated |
| `workflow_dispatch` | Manual run with the **Run workflow** button in the **Actions** tab |

### What does it do?

One job, `build-and-test`, runs on an Ubuntu machine hosted by GitHub:

| Step | Command | Purpose |
|------|---------|---------|
| Checkout code | `actions/checkout@v4` | Downloads your repo into the runner |
| Set up Node.js | `actions/setup-node@v4` | Installs Node 24 and caches npm packages |
| Install dependencies | `npm ci` | Clean install using the exact versions in `package-lock.json` |
| Lint | `npm run lint` | Fails if ESLint finds problems |
| Test | `npm test` | Fails if any test fails |
| Build | `npm run build` | Fails if the app does not compile |
| Upload build artifact | `actions/upload-artifact@v4` | Saves `dist/` so you can download it from the run page |

If any step fails, the next steps do not run and the run is marked with a red ❌.

### Key GitHub Actions terms

- **Workflow**: a YAML file in `.github/workflows/`. It describes an automated process.
- **Event (trigger)**: what starts the workflow (`push`, `pull_request`, and so on).
- **Job**: a group of steps that runs on one machine (runner).
- **Step**: a single command (`run:`) or a reusable action (`uses:`).
- **Runner**: the virtual machine that executes the job (here: `ubuntu-latest`).
- **Action**: a reusable building block, for example `actions/checkout`.
- **Artifact**: a file or folder saved from a run so you can download it later.

### See it in action

1. Push the code to GitHub (see the next section).
2. Open your repo on GitHub and click the **Actions** tab.
3. Click the latest run to see each step and its logs.

---

## 📤 Pushing to GitHub for the First Time

1. Create a new **empty** repository on GitHub (do not add a README there).
2. In this folder, run:

```bash
git init
git add .
git commit -m "Initial commit: daily learning tracker"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

3. Open the **Actions** tab. The CI workflow starts on its own.

---

## 🎯 Practice Ideas for GitHub Actions

Try these in order, from easy to harder:

1. **Break the build on purpose.** Make a test fail, push it, and watch CI turn red. Then fix it.
2. **Use a pull request.** Create a branch, push it, open a PR, and see the checks on the PR page.
3. **Branch protection.** In repo **Settings → Branches**, require the CI check to pass before merging.
4. **Matrix build.** Run the job on several Node versions:
   ```yaml
   strategy:
     matrix:
       node-version: [22, 24]
   ```
5. **Status badge.** Add this to the top of the README:
   ```markdown
   ![CI](https://github.com/<your-username>/<your-repo>/actions/workflows/ci.yml/badge.svg)
   ```
6. **Deploy to GitHub Pages.** Add a second workflow that builds and deploys `dist/` (set `base: '/<your-repo>/'` in `vite.config.js`).
7. **Scheduled run.** Add `schedule: - cron: '0 6 * * *'` to run the pipeline every day.
8. **Secrets.** Add a secret in **Settings → Secrets and variables → Actions** and read it in a step with `${{ secrets.MY_SECRET }}`.
9. **Separate jobs.** Split lint, test, and build into separate jobs and connect them with `needs:`.

---

## 🩺 Troubleshooting

| Problem | Fix |
|---------|-----|
| `npm ci` fails in CI | Make sure `package-lock.json` is committed and matches `package.json`. Run `npm install` locally and commit the lock file. |
| CI does not start | Check that the file is at exactly `.github/workflows/ci.yml` and that you pushed to the `main` branch. |
| Node version error | Use Node 22.12 or newer locally. CI uses Node 24. |
| Port 5173 is busy | Vite picks the next free port. Use the URL printed in the terminal. |
| Old data in the app | Open browser DevTools → Application → Local Storage and delete the `daily-learning-entries` key. |
