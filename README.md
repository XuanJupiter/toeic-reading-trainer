# TOEIC Reading Trainer

A small TOEIC Reading practice MVP built with Next.js, React, Tailwind CSS, and local JSON question data. It focuses on Part 5, Part 6, and Part 7 practice with timed sessions, results, review mode, and a simple mistake notebook stored in the browser.

## Features

- Home page with selectable practice modes for Part 5, Part 6, and Part 7
- Timed practice sessions with one-question navigation and a progress bar
- Part 7 passage view with linked reading questions
- Result page with score, explanations, and clear incorrect-answer highlights
- Review flow for incorrect questions from the latest session
- Mistake notebook stored in `localStorage` for quick retry sessions
- Local JSON question bank that is easy to expand later
- Responsive mobile-friendly controls, including a sticky action bar on smaller screens

## Tech Stack

- Next.js 16
- React 19
- Tailwind CSS 3
- TypeScript

## Project Structure

```text
app/
  layout.tsx                Global layout
  page.tsx                  Home page
  practice/[part]/page.tsx  Practice route for Part 5, 6, and 7
  results/page.tsx          Result and review summary page
components/
  home/                     Home page UI
  notebook/                 Mistake notebook UI
  practice/                 Practice page UI
  results/                  Result page UI
  ui/                       Shared UI pieces
data/
  toeic-reading.json        Sample TOEIC reading questions
lib/
  toeic-data.ts             Question lookup helpers
  practice-storage.ts       Browser storage for results and mistakes
  practice-utils.ts         Timer and scoring helpers
  types.ts                  Shared TypeScript types
```

## Question Bank

- Part 5: 10 questions
- Part 6: 10 questions
- Part 7: 10 questions
- All questions use the same JSON structure, with `passage` included for passage-based sets

## Data Shape

Each sample question includes:

- `id`
- `part`
- `question`
- `options`
- `correctAnswer`
- `explanation`
- `passage` for passage-based items when needed

Some questions also include `groupId` so related passage items can share the same reading text.

## Run Locally

1. Install Node.js 20.9 or newer.
2. Open this project folder in your terminal.
3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Visit [http://localhost:3000](http://localhost:3000).

6. Optional validation commands:

```bash
npm run typecheck
npm run build
```

## Deploy to Vercel

### Option 1: Vercel dashboard

1. Push this project to GitHub, GitLab, or Bitbucket.
2. Sign in to [Vercel](https://vercel.com/).
3. Click **Add New Project** and import the repository.
4. Vercel should detect it as a Next.js project automatically.
5. Keep the default commands unless you want to customize them:
   - Install command: `npm install`
   - Build command: `npm run build`
6. Deploy the project.

### Option 2: Vercel CLI

1. Install the CLI:

```bash
npm install -g vercel
```

2. From the project folder, run:

```bash
vercel
```

3. For a production deployment, run:

```bash
vercel --prod
```

## Vercel Notes

- The project includes a simple [`vercel.json`](/Users/shawnge/Documents/Codex%201/vercel.json) that declares the Next.js framework.
- [`package.json`](/Users/shawnge/Documents/Codex%201/package.json) includes a Node engine requirement compatible with Next.js 16.
- No environment variables are required for this MVP because question data is local and review state is stored in the browser.

## Notes

- The app currently uses local JSON and browser `localStorage`, so there is no backend setup.
- Mistake notebook data is saved per browser on the current device.
- To add more questions, extend [`data/toeic-reading.json`](/Users/shawnge/Documents/Codex%201/data/toeic-reading.json) using the existing shape.

## Extend Later

- Add more TOEIC parts or larger question sets
- Persist user history in a database
- Add answer review by passage group
- Add difficulty levels, tags, and shuffled sessions
