# Backend Requirements

## Existing Database

Supabase tables already created:

- `profiles`
- `scenarios`
- `simulations`
- `simulation_days`
- `decisions`
- `round_results`
- `mentor_messages`
- `achievements`
- `user_achievements`
- `leaderboard_entries`

## API Strategy

Use Next.js Route Handlers as the only backend layer for MVP. Frontend calls `/api/*`; route handlers validate with Zod, call Supabase, run deterministic simulation logic, and call Gemini only for mentor narrative when available.

## Auth Strategy

Frontend obtains Supabase session token and sends it as `Authorization: Bearer <access_token>` to protected API routes. Route handlers create a Supabase client with the same bearer token so RLS policies apply per user.

## Gemini Strategy

If `GEMINI_API_KEY` is missing or AI request fails, mentor APIs return a deterministic fallback explanation based on simulation result data.

## AI Feedback Persistence

Daily feedback is cached in `mentor_messages` using `metadata.context_hash`. The hash is derived from the run-day context: decision inputs, result numbers, event/mood, scenario, and hidden effects. If the same context exists, the app reuses the saved feedback instead of asking Gemini again.

## Learning And Hidden Effects

The simulation engine remains the source of truth for revenue, cost, profit, demand, stock, and rating. System logic creates deterministic explanations and hidden/butterfly effects after each run day. Hidden effects are saved in `simulations.summary.hiddenEffects` and can slightly modify the next day through event impact multipliers.

## Open Backend Needs

- Add optional Supabase Storage only when avatar/logo upload becomes part of MVP.
- Gemini integration is implemented server-side through the centralized `src/server/gemini.ts` helper. Set `GEMINI_API_KEY` and `GEMINI_MODEL=gemini-2.5-flash` in `.env.local`; all current AI features (`mentor` and `run-day` feedback) use this helper.
- MVP stores simple user settings in `profiles.settings` JSONB. A dedicated settings table can be added later if preferences become more complex.
- Manual browser test should verify Supabase email confirmation behavior, because project-level Auth settings can require email verification before login succeeds.
- Rotate the Gemini API key and any shared Supabase secrets before production deploy.
- AI is narrative and educational; it does not calculate core simulation numbers.

## Current Data Sources

- Landing page still uses static preview numbers because it is a public marketing/demo surface.
- Scenario list/detail/setup use `/api/scenarios` and `/api/scenarios/[slug]`.
- Analytics uses `/api/analytics`, backed by `simulations` and `simulation_days`.
- Leaderboard uses `/api/leaderboard`, backed by `leaderboard_entries` plus profile/scenario display data.
- Achievements uses `/api/achievements`, backed by `achievements` plus `user_achievements`.
- Profile/settings use `GET/PATCH /api/profile` and `GET/PATCH /api/settings`.
