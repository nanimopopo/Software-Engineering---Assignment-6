# Smart Campus Room Availability — Assignment #06

## Contents
- `src/`: supplied React + TypeScript application. `src/App.tsx` includes two reviewed fixes: a refreshed current-time snapshot and disabling the check button when the selected start time is not in the future.
- `demo.html`: dependency-free local demonstration of the same fictional room availability feature.
- `tests/availability.test.mjs`: eight deterministic Node.js feature-rule tests.
- `../Smart_Campus_Low_Code.xlsx`: spreadsheet low-code implementation (provided separately).

## Run the React project
1. Install Node.js 20 or later.
2. In this directory, run `npm ci`.
3. Run `npm run dev` and open the local Vite URL printed in the terminal.
4. Run `npm run build` and `npm run typecheck` before distribution.

## Run the standalone demo
Open `demo.html` directly in a modern browser. It uses only fictional data and does not save bookings.

## Run the tests
Run `node --test tests/availability.test.mjs` from this directory. The test suite covers availability, booking overlap, blocked slots, touching endpoints, invalid intervals, maximum duration, past starts and repeated checks.

## Scope and limitations
This is a classroom prototype. It has no backend, authentication, database, booking persistence, concurrency protection or live campus schedule. The standalone test suite verifies the feature rules; it is not a substitute for a React production build or browser integration test. Before production, complete dependency scanning, build/typecheck, authorized DAST, and server-side booking validation.
