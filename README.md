# Daily Learning Tracker

A basic React app for logging what you learn each day: the topic, the minutes spent, and optional notes.

The project is small on purpose. It is a practice project for GitHub Actions (CI), so the app code is kept simple.

## Features

- Sidebar navigation with 4 pages
- Dashboard: minutes learned today, last 7 days, current streak, and 5 recent entries
- Add Entry: topic, minutes, and optional notes
- History: table of all entries with a search box and delete buttons
- About: short description of the project
- Data is saved in the browser (localStorage), so it stays after a page reload. There is no backend.

## Tech Stack

- React: UI library
- Vite: dev server and build tool
- React Router: page navigation
- Bootstrap 5: styling
- Vitest and React Testing Library: tests
- ESLint: code linting
- GitHub Actions: CI pipeline

## Folder Structure

- `.github/workflows/ci.yml`: CI pipeline (lint, test, build)
- `.github/workflows/first_action.yml`: simple manual workflow for practice
- `src/components/`: Sidebar, StatCard, EntryForm, EntryList
- `src/pages/`: Dashboard, AddEntry, History, About
- `src/utils/storage.js`: helper functions for localStorage, dates, weekly total, and streak
- `src/App.jsx`: layout, routes, and app state
- `src/App.test.jsx`: tests
- `src/main.jsx`: entry point
- `index.html`: HTML page loaded by Vite
- `vite.config.js`: Vite and Vitest settings
- `eslint.config.js`: ESLint rules
- `package.json`: scripts and dependencies

## Getting Started

You need Node.js 22.12 or newer, npm, and Git.

Install and run:

```bash
npm install
npm run dev
```

Open the URL printed in the terminal (usually http://localhost:5173).

## Available Scripts

- `npm run dev`: start the dev server
- `npm run build`: build the app into the `dist/` folder
- `npm run preview`: serve the `dist/` build locally
- `npm run lint`: check the code with ESLint
- `npm test`: run all tests once (CI uses this)
- `npm run test:watch`: run tests in watch mode

## How the App Works

1. `main.jsx` starts the app and wraps it in a router.
2. `App.jsx` keeps the list of entries in state and passes it to the pages. On first load it reads saved entries from localStorage.
3. Each time the entries change, they are saved to localStorage again.
4. `EntryForm` checks the input (topic not empty, minutes greater than 0) and then adds the entry.
5. `EntryList` shows entries in a table. The delete button only appears on the History page.
6. `storage.js` has the helper functions: load and save entries, today's date, minutes for a date, minutes for the last week, current streak, and minutes formatting (90 becomes 1h 30m).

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

## Testing

Tests are in `src/App.test.jsx`. They check that:

- The dashboard and sidebar links show up
- Navigation to the About page works
- An added entry appears in History
- History search and delete work
- The helper functions return correct values

Run them with:

```bash
npm test
```

## GitHub Actions (CI)

The main workflow is `.github/workflows/ci.yml`.

It runs when:

- you push to `main`
- a pull request targets `main`
- you start it by hand with the Run workflow button in the Actions tab

It has one job, `build-and-test`, which runs on an Ubuntu machine hosted by GitHub. The steps are:

1. Checkout the code
2. Set up Node.js 24
3. Install dependencies with `npm ci`
4. Lint with `npm run lint`
5. Test with `npm test`
6. Build with `npm run build`
7. Upload the `dist/` folder as a build artifact

If a step fails, the later steps do not run and the run is marked as failed.

The second workflow, `.github/workflows/first_action.yml`, only runs by hand. It prints two lines of text and is used to learn the basics of workflow files.

### Key terms

- Workflow: a YAML file in `.github/workflows/` that describes an automated process
- Event: what starts a workflow, such as `push` or `pull_request`
- Job: a group of steps that runs on one machine
- Step: one command or one reusable action
- Runner: the machine that runs the job
- Artifact: a file saved from a run that you can download later

### See a run

1. Push the code to GitHub.
2. Open the repository on GitHub and click the Actions tab.
3. Click the latest run to see each step and its logs.

## Troubleshooting

- `npm ci` fails in CI: make sure `package-lock.json` is committed. Run `npm install` locally and commit the lock file.
- CI does not start: check that the file is at `.github/workflows/ci.yml` and that you pushed to the `main` branch.
- Node version error: use Node 22.12 or newer locally. CI uses Node 24.
- Port 5173 is busy: Vite uses the next free port. Use the URL printed in the terminal.
- Old data in the app: open browser DevTools, go to Application, then Local Storage, and delete the `daily-learning-entries` key.
