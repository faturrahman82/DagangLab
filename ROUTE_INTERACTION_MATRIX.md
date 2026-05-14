# Route Interaction Matrix

| Route | Purpose | Primary Actions | UI Feedback |
| --- | --- | --- | --- |
| `/` | Public landing | Start simulation, view scenarios, login/register | Links navigate to app routes |
| `/login` | User sign in | Email/password login, Google login placeholder, forgot password | Loading, success toast, error message |
| `/register` | User sign up | Email/password register, role select | Loading, success toast, error message |
| `/forgot-password` | Password recovery | Send reset email | Success panel, error message |
| `/onboarding` | First-time setup | Save goal, role, level, business preference | Loading, toast, redirect dashboard |
| `/dashboard` | App overview | Continue simulation, create simulation, open mentor | Links and empty/data states |
| `/scenarios` | Scenario library | Filter cards, open detail, start setup | Card hover, route navigation |
| `/scenarios/[slug]` | Scenario detail | Start scenario, open setup | Loading, empty/error, route navigation |
| `/simulations/new` | New simulation setup | Create simulation | Validation, loading, redirect |
| `/simulations/[id]/command-center` | Daily decisions | Adjust controls, open event modal, run day | Modal, loading, toast |
| `/simulations/[id]/event` | Market event focus | Accept event, continue command center | Route navigation |
| `/simulations/[id]/result` | Daily result | Continue next day, ask Mentor AI | Toast, route navigation |
| `/simulations/[id]/report` | Final report | Restart, export placeholder, share placeholder | Toast |
| `/mentor` | Mentor chat | Send question, use suggestion chips | Loading assistant response |
| `/analytics` | Performance dashboard | Read Supabase performance data, ask AI recommendations | Loading, empty/error, chart/data states |
| `/history` | Simulation history | Resume, view report, duplicate placeholder | Empty/data states |
| `/leaderboard` | Rankings | View Supabase leaderboard entries | Loading, empty/error, table state |
| `/achievements` | Badges | View unlocked/locked Supabase badges | Loading, empty/error, badge state |
| `/learning` | Lessons | Open recommended lesson placeholder | Card state |
| `/profile` | User profile | Save profile | Loading, toast |
| `/settings` | Preferences | Save preferences, logout | Loading, toast |
| `/help` | FAQ/help | Search FAQ placeholder | Filtered content |
| `not-found.tsx` | Unknown routes | Back to dashboard/home | Friendly 404 |

## Manual Validation Checklist

- [ ] Login, register, logout, and refresh do not show `Multiple GoTrueClient` in the console.
- [ ] Scenario list/detail/setup load from Supabase; no local scenario fallback appears.
- [ ] Analytics chart is empty until real simulation rounds exist, then renders Supabase data.
- [ ] Leaderboard empty state appears when no `leaderboard_entries` exist.
- [ ] Achievements show locked/unlocked from `user_achievements`.
- [ ] Profile/settings fetch existing values, save changes, and persist after refresh.
- [ ] Command Center event modal, run-day toast, result navigation, and Mentor AI button all work in one full simulation flow.
