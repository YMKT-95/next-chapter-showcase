# Architecture and trade-offs

## Implemented application

| Concern | Choice | Why it matters |
| --- | --- | --- |
| UI | React and TypeScript | Typed opportunity data, filters, detail views and application editing |
| Server | Vinext/Vite, Next.js-compatible route handlers, Cloudflare Worker | Preserves the Sites starter's full-stack deployment workflow |
| Persistence | D1 with Drizzle declarations and SQL migrations | Durable market and application records without database contents in Git |
| Domain validation | Zod plus explicit assessment rules | Preserves uncertainty and limits update payloads |
| Source ingestion | Five configured official Lever/Ashby feeds | Structured, source-linked records with best-effort network access |
| Broader research | An external scheduled research task writing validated payloads | Separates research work from website request handling |
| Access | Owner-private hosting gateway, plus visitor-scoped application records | Fits a personal tool; needs replacement for independent public hosting |

## Data model

```mermaid
erDiagram
    CAREER_OPPORTUNITIES {
        text id PK
        text canonical_url UK
        text payload
    }
    CAREER_REPORTS {
        text id PK
        text published_at
        text payload
    }
    CAREER_RUNS {
        text id PK
        text completed_at
        text payload
    }
    JOB_RECORDS {
        text id PK
        text owner
        text payload
    }
    CAREER_SETTINGS {
        text id PK
        text payload
    }
```

There are no declared foreign keys between these tables. Application records save a snapshot of an opportunity, rather than depending on a market row that may later change. JSON payloads made iteration straightforward, while indexed IDs and canonical URLs support the current lookup paths. The trade-off is weaker SQL-level validation of nested fields and less convenient reporting than a more normalized schema.

## Behaviors worth discussing

- A successful source check updates freshness; a failed request leaves the previous timestamp intact.
- A date-only deadline expires after the corresponding Pacific/Auckland day, rather than at a browser-dependent UTC boundary.
- Generic working-rights wording does not establish that an employer accepts a particular visa.
- An update can enrich market evidence while leaving the user's application status untouched.
- The UI shows completed data runs separately from the saved automation configuration.

## Constraints

The assessment is deterministic and conservative, rather than a model-based probability. Five configured feeds are only partial coverage. Canonicalization drops query strings and can conflate query-identified listings. Application-level run-ID deduplication protects sequential retries but can race under concurrent writers. Feed writes are bounded at 100 items and large syncs can truncate later records. These are current MVP limits, not resolved scale claims.

The production Site relies on its private gateway for market API authorization. Making the raw Worker public would require server-side authorization, not just hiding controls in the UI. A GitHub backup does not transfer the hosted database, access settings or external schedule.

## Public sample

The static page in `docs/` is a presentation artifact. Its synthetic filters and saved shortlist run in browser memory and reset on reload. It has no backend, external feed calls, login, report generation or persistence. That boundary is stated in the page so a reviewer can distinguish the sample from the private application.
