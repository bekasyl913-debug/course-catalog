# Course Catalog frontend — Lab 8

Next.js server components render one study plan through two API styles.

```powershell
npm ci
Copy-Item .env.example .env.local
npm run dev
```

Start the backend on port 8000 first. Open http://localhost:3000/my-courses
and http://localhost:3000/my-courses-rest. Both show Daniyar Bekov's three courses.
The student ID 2 follows the lab fixture; authentication is outside Lab 8.
`/courses` displays all six courses.

`lib/api.ts` checks HTTP errors. `lib/graphql.ts` additionally checks GraphQL
errors on HTTP 200 and rejects missing data. Both use `cache: "no-store"`.
REST performs two parallel fetch rounds; GraphQL performs one nested POST.

```powershell
npm run typecheck
npm run test:client
npm run build
```

All checks passed locally. Production build marks `/courses`, `/my-courses`
and `/my-courses-rest` as dynamic. Four client tests include the lab's experiment 8:
query error on HTTP 200, missing error check, unavailable network, and HTTP 503.
These are deterministic tests of the real helper with mocked fetch, not claims
of manually observed browser crashes. See the backend README for measurements.

No GitHub publication was performed. Configure your remote before pushing.
