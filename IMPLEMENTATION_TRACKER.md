# DagangLab AI Implementation Tracker

## Current Milestone

Build the full UI route surface first, then wire interactions, global API routes, Supabase persistence, and Gemini fallback mentor behavior.

## Page Coverage

- [x] `/` Landing page
- [x] `/login`
- [x] `/register`
- [x] `/forgot-password`
- [x] `/onboarding`
- [x] `/dashboard`
- [x] `/scenarios`
- [x] `/scenarios/[slug]`
- [x] `/simulations/new`
- [x] `/simulations/[id]/command-center`
- [x] `/simulations/[id]/event`
- [x] `/simulations/[id]/result`
- [x] `/simulations/[id]/report`
- [x] `/mentor`
- [x] `/analytics`
- [x] `/history`
- [x] `/leaderboard`
- [x] `/achievements`
- [x] `/learning`
- [x] `/profile`
- [x] `/settings`
- [x] `/help`
- [x] `not-found.tsx`

## Interaction Coverage

- [x] Sidebar/topbar navigation routes are all valid.
- [x] Auth forms show loading, success, and error states.
- [x] Onboarding persists to API.
- [x] Scenario detail starts simulation setup.
- [x] Simulation setup validates with Zod and creates a simulation.
- [x] Command Center sliders/inputs update local state.
- [x] Market event modal opens before running a day.
- [x] Run-day action writes decision/result and navigates to result.
- [x] Result page can continue to next day or ask Mentor AI.
- [x] Mentor chat calls API and persists messages when the user is authenticated.
- [x] Profile/settings forms patch API and show toast states.
- [x] App routes are guarded by Supabase session on the client.
- [x] Dashboard, scenarios, history, achievements, and leaderboard read API data with TanStack Query.
- [x] Mentor/run-day API can call Gemini server-side when `GEMINI_API_KEY` is configured.
- [x] Result, report, and analytics pages read API/Supabase-backed data instead of fixed result numbers.
- [x] Production UI no longer renders local scenario, chart, leaderboard, or achievement dummy fallbacks.
- [x] Supabase browser client is singleton to prevent duplicate GoTrue client instances.
- [x] Profile/settings forms fetch current Supabase data before saving.
- [x] Daily AI feedback uses context hash metadata so identical run-day context can reuse cached mentor output.
- [x] Result page shows deterministic outcome explanation: why profit/loss happened, main factors, lesson, and next suggestion.
- [x] Hidden/butterfly effects are evaluated after run day and stored in `simulations.summary`.
- [x] Previous hidden effects can influence the next day through controlled event impact modifiers.

## Backend Coverage

- [x] `GET /api/scenarios`
- [x] `GET /api/scenarios/[slug]`
- [x] `GET /api/analytics`
- [x] `POST /api/onboarding`
- [x] `POST /api/simulations`
- [x] `GET /api/simulations`
- [x] `GET /api/simulations/[id]`
- [x] `POST /api/simulations/[id]/run-day`
- [x] `POST /api/simulations/[id]/mentor`
- [x] `GET /api/simulations/[id]/analytics`
- [x] `GET /api/simulations/[id]/latest-result`
- [x] `GET /api/leaderboard`
- [x] `GET /api/achievements`
- [x] `GET /api/profile`
- [x] `PATCH /api/profile`
- [x] `GET /api/settings`
- [x] `PATCH /api/settings`

## Verification

- [x] `npm run lint`
- [x] `npm run build`
- [x] Build route inventory confirms all required routes are registered.
- [x] Database migration added `profiles.settings` for real preferences.
- [ ] Manual route smoke test
- [ ] Manual auth flow test
- [ ] Manual simulation flow test
- [ ] Manual AI cache test by reopening the same result page and confirming feedback stability.
- [ ] Manual hidden-effect test across two consecutive days.
- [ ] Rotate exposed Gemini/Supabase secrets before deploy.
