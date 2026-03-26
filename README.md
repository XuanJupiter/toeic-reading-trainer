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

## Tech Stack

- Next.js 14
- React 18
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

1. Install Node.js 18.17 or newer.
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

## Notes

- The app currently uses local JSON and browser `localStorage`, so there is no backend setup.
- Mistake notebook data is saved per browser on the current device.
- To add more questions, extend [`data/toeic-reading.json`](/Users/shawnge/Documents/Codex%201/data/toeic-reading.json) using the existing shape.

## Extend Later

- Add more TOEIC parts or larger question sets
- Persist user history in a database
- Add answer review by passage group
- Add difficulty levels, tags, and shuffled sessions
