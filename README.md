# #104 Health Dashboard — Intermediate

Log weight, water, sleep and steps; see BMI, goal progress, averages and a weight-trend chart — one offline HTML file.

**Honesty note:** General wellness tracking only. BMI categories and goals are rough indicators, **not medical diagnosis or advice**.

## Features
- Daily log (date, weight kg, height cm, water glasses, sleep hours, steps) with range validation; re-saving a date updates that day.
- BMI calculation with standard category ranges; height is remembered from the last entry.
- Editable daily goals (water/sleep/steps) with progress bars for the latest entry.
- Summary cards (latest weight, BMI, average sleep/steps, days logged), weight-trend canvas chart, history table with delete.
- Everything persists in localStorage; empty states; clear-data button.

## Run
Open `index.html` in any browser (works from `file://`, fully offline).

## Tech
Vanilla HTML/CSS/JavaScript, Canvas 2D, localStorage.

## Limits
- Manual entry only — no wearable/device sync.
- BMI does not account for muscle mass, age or body composition.
- Data stays in your browser; clearing browser data erases it.

Built by MITHAIGHAR TOUFIQ
