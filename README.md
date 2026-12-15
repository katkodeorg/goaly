# Goaly

A minimal goal tracker that lives in your browser. Set daily, weekly or monthly goals, tick them off or rate your effort from 1 to 10, and see what you did when on a calendar.

Live: https://katkodeorg.github.io/goaly/

## Features

- **Daily, weekly and monthly goals.** Each section resets with its period: a weekly goal marked on Tuesday stays done until the week ends, then clears.
- **Goal lists.** Group goals into named lists like Health, Work or Study. Each list is a tab on the home screen, and the app remembers the one you were on. Deleting a list keeps its goals.
- **Tick or effort.** Log a goal as done/not done, or as an effort level from 1 to 10.
- **Calendar.** Coloured dots per goal on every day, or filter to one goal for a heatmap. Click any past day to log something you forgot.
- **Workouts.** Log exercises per day. Weights get a lb slider, prefilled from last time, and each set is a row of rep numbers: tap 10, 8, 8 and three sets are logged. For drop sets, switch on "Change weight per set" to give each set its own weight; lowering one set lowers the sets after it. Bodyweight exercises use reps only, cardio uses minutes and miles sliders. Shows last session, flags new weight PRs, and repeats a past workout in one tap.
- **Exercise library and plans.** About 250 exercises grouped by muscle (barbell, dumbbell, cable, machine, kettlebell, bodyweight and cardio). Make plans like Chest day or Leg day from a preset, by tapping the muscles you're hitting, or by picking exercises. Pick the plan(s) for each day, or set a plan to repeat on weekdays. Changes on a day (skip, add) only affect that day.
- **Search and ordering.** Search goals by name (press `/`), and sort by recently used, A to Z, or newest.
- **Streaks** for consecutive periods, and progress per section.
- **Works on phones.** Responsive layout with touch-sized controls.
- **Backup and restore.** Export everything as JSON and restore it later (merge or replace).
- **Local only.** All data is stored in `localStorage`. Nothing leaves your browser.
- Light and dark mode.

## Development

```sh
npm install
npm run dev      # http://localhost:5173/goaly/
npm run build    # builds into docs/ for GitHub Pages
npm test         # backup format tests
```

Built with Vite, React, TypeScript, Tailwind CSS v4 and [shadcn/ui](https://ui.shadcn.com).

## Deploying

GitHub Pages serves the `docs/` folder on `main`. Run `npm run build`, commit the `docs/` output and push.

## Backup format

```json
{
  "version": 2,
  "lists": [{ "id": "…", "name": "Health" }],
  "goals": [{ "id": "…", "title": "Go to the gym", "cadence": "daily", "kind": "check", "color": "teal", "createdAt": "…" }],
  "entries": [{ "goalId": "…", "date": "2026-10-19", "value": 1 }],
  "exercises": [{ "id": "…", "name": "Bench press", "type": "weight", "createdAt": "…" }],
  "workouts": [{ "id": "…", "date": "2026-11-06", "exerciseId": "…", "createdAt": "…", "weight": 135, "reps": [10, 8, 8] }],
  "plans": [{ "id": "…", "name": "Chest day", "days": [1, 4], "exerciseIds": ["…"] }],
  "dayPlans": { "2026-11-06": ["…"] }
}
```

Exercise `type` is `weight`, `bodyweight` or `cardio`. Workout `weight` is in lb; optional `setWeights` gives one weight per set (then `weight` is the heaviest). Cardio logs use `minutes` and `miles`. `plans` are ordered; `days` are weekdays the plan repeats on (0 = Sunday). `dayPlans` holds the plans picked for a date and overrides the repeat for that date. A log with `"skipped": true` hides a plan exercise for that day. Version 1 backups, and backups with the older flat `routine`, still restore.

`cadence` is `daily`, `weekly` or `monthly`. `kind` is `check` (value is always 1) or `effort` (value 1–10).
