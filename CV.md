# CV and interview wording

## Compact project entry

**[Next Chapter — NZ IT Career Research Dashboard](https://github.com/YMKT-95/next-chapter-showcase)**
React, TypeScript, Vinext/Vite, Cloudflare Workers, D1, Drizzle, Zod

- Developed an AI-assisted personal career dashboard combining source-linked job research, explainable fit/gap notes, market reports and application tracking.
- Implemented freshness and Auckland-date deadline rules, eligibility uncertainty handling, canonical URL deduplication and validated market updates.
- Separated market-data ingestion from owner-scoped application records; verified core rules with six automated tests, TypeScript checking and a production build.

The project title links to the public showcase. Keep only two bullets if space is limited. Do not describe this as a commercial product, an autonomous AI agent platform or evidence of production operations experience.

## Short application form answer

Next Chapter is my AI-assisted personal project for researching early-career IT opportunities in New Zealand. I focused on evidence and uncertainty: retaining source links, showing when a role needs rechecking, and keeping employer eligibility conditions explicit. The React/TypeScript dashboard uses a Cloudflare Worker and D1, with validated update payloads and separate application records. I can explain the implemented data flow, tests and current private-hosting constraints.

## Interview prompts to prepare

| Prompt | Evidence to walk through |
| --- | --- |
| What problem were you solving? | Scattered listings, stale information and unresolved eligibility; explain the broader early-career role scope |
| Why separate market data and applications? | Refreshing a vacancy must not reset personal application progress |
| What happens when a source fails? | Preserve old records and verification timestamps; display the failure |
| Where is idempotency limited? | Completed run IDs detect normal retries; concurrent first writes still need stronger coordination |
| Why store JSON payloads? | Faster MVP evolution; trade-offs in validation, SQL querying and schema constraints |
| What did AI do? | Explain the use of AI assistance and starter code; demonstrate understanding through specific files, behavior and tests |
| What changes for public hosting? | Replace the private gateway assumption with explicit server-side authentication and authorization |

Only make a claim you can demonstrate and explain. The project is strongest as evidence of requirements thinking, domain logic and a complete vertical slice.
