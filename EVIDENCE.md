# Implementation evidence

Prepared from the current private Site source export on 31 December 2026 (Pacific/Auckland). Paths below identify private implementation files; the application source is intentionally absent from this public repository.

| Claim | Implementation reference | Verification boundary |
| --- | --- | --- |
| Search, filters, sorting and detail panels | `app/page.tsx` | Source inspection; public sample is illustrative |
| 72-hour freshness and Auckland deadlines | `lib/career-model.ts` | Existing domain tests passed |
| Eligibility/status override preferred priority | `lib/career-model.ts` | Existing domain tests passed |
| HTTPS source validation and canonical URLs | `lib/career-model.ts` | Existing domain tests passed |
| NZ feed normalization and no implicit employer acceptance | `lib/career-feeds.ts` | Existing domain tests passed; live feed availability not tested here |
| Source failures preserve prior data | `lib/career-feeds.ts` | Source inspection; no failure-injection integration test |
| Zod update validation and D1 prepared statements | `lib/career-store.ts` | Source inspection; not a security audit |
| Canonical matching and completed-run retry detection | `lib/career-store.ts` | Source inspection; no concurrent-writer guarantee |
| Owner-scoped application records | `app/api/jobs/route.ts` | Source inspection; no authorization penetration test |
| Schema migrations | `db/schema.ts`, `drizzle/` | Local D1 migration and synthetic seed checked during export preparation |
| Weekly report storage and external update contract | `lib/update-guide.ts`, `app/api/updates/route.ts` | Implemented contract; not a claim of uninterrupted scheduled execution |
| Type and build compatibility | `package.json`, `vite.config.ts` | Local TypeScript check and production build passed; the private GitHub Actions workflow also completed successfully |
| Clean-install CI | `.github/workflows/ci.yml` | GitHub Actions run 1 passed after upload: locked install, six domain tests, TypeScript and production build |

## Existing automated tests

Six Node tests cover:

1. Restricted eligibility and closure override preferred priority.
2. Stale and explicitly unverified posts cannot remain preferred.
3. Junior hardware and accounting-domain titles do not inflate recommendations.
4. Date-only deadlines respect the Auckland day, including winter offset.
5. Canonicalization removes tracking parameters and unsafe URL schemes are rejected.
6. Feed normalization filters locations and preserves eligibility uncertainty.

These tests are intentionally reported as six tests, rather than an invented coverage percentage. The GitHub-hosted workflow subsequently passed its clean locked install and validation steps. Detailed workflow logs remain in the private application repository.

## Authorship and presentation

This is AI-assisted personal project work using a Sites/Vinext starter. The showcase describes implemented behavior and inspected code. No commercial work history, user numbers, hiring outcomes, recommendation accuracy or performance benchmarks are claimed.

The public sample's companies and vacancies are fictional, use `example.com` links and are not application advice. It never reads or writes the private database.
