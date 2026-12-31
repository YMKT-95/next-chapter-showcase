# Next Chapter

### A career dashboard that makes uncertainty visible

**Personal project · React / TypeScript · Cloudflare Workers / D1 · AI-assisted development**

Next Chapter is a private dashboard for navigating New Zealand entry-level IT opportunities. It combines source-linked job research, explainable fit/gap notes, market reports and application follow-up. The full application source and personal records remain private. This repository is its public case study.

**[Open the interactive case study](docs/index.html)** · [Architecture](ARCHITECTURE.md) · [Implementation evidence](EVIDENCE.md) · [CV wording](CV.md)

For a browser preview, download this repository and open `docs/index.html`, or enable GitHub Pages from `main` → `/docs`. The relative HTML link above opens the source file on GitHub until Pages is enabled.

![English case-study page with an interactive fictional product sample](docs/assets/case-study.jpg)

## The problem

An early-career applicant needs more than a list of links. Listings age, graduate criteria vary, and generic working-rights wording can leave eligibility unresolved. A useful tool should retain the evidence, explain the uncertainty and connect an opportunity to a concrete next action.

## The experience

| View | What it helps the user do |
| --- | --- |
| Opportunities | Filter roles across development, support, QA, implementation and operations; inspect evidence, gaps and next steps |
| Market reports | Read sourced observations and their implications alongside the relevant opportunities |
| Applications | Save opportunities and maintain status and notes without market updates overwriting progress |
| Profile | Inspect the confirmed background snapshot used for fit analysis |
| Sources and updates | See coverage, completed runs, source failures and the difference between a schedule and a successful update |

The application UI is Chinese-first. The public case-study page is English-first and uses **fictional employers and vacancies**. It illustrates the product behavior without connecting to the private application or its database.

## Engineering decisions

**Keep uncertainty explicit.** Opportunities retain source URLs, eligibility evidence and verification timestamps. The rules do not turn missing restrictions into confirmed employer acceptance.

**Treat freshness as domain behavior.** An open role becomes unverified after 72 hours without a source check. Date-only deadlines follow the Auckland calendar day. A failed feed request preserves prior records rather than closing them.

**Separate research from applicant progress.** Market tables and application records have different write paths. Applications are scoped to the authenticated visitor. Routine market updates do not write application statuses or notes.

**Make updates inspectable.** Zod validates market payloads; canonical URLs help deduplicate roles; completed run IDs protect ordinary sequential retries; source-level results show what actually succeeded.

## Architecture

```mermaid
flowchart TD
    UI["React dashboard"] --> API["Worker route handlers"]
    API --> DOMAIN["Validation and domain rules"]
    DOMAIN --> MARKET[("Market data in D1")]
    API --> PERSONAL[("Owner-scoped applications")]
    ATS["Official Lever / Ashby feeds"] --> DOMAIN
    RESEARCH["External research task"] --> DOMAIN
```

The runtime is Vinext/Vite on a Cloudflare Worker through ChatGPT Sites, using Next.js-compatible App Router APIs. Drizzle defines the D1 schema. Scheduled broader research runs outside the web application; the app does not contain a general-purpose crawler or embedded LLM service.

## Validation and honest limits

The prepared source export passed its six existing domain tests, TypeScript checking and a production build. See [the evidence matrix](EVIDENCE.md) for the scope and source references. The private project's GitHub Actions workflow also completed successfully after upload, covering a clean locked dependency install, the domain tests, TypeScript checking and the production build.

This is a personal MVP with five configured official feeds, deterministic assessment rules and curated research. It does not cover the whole job market or predict hiring probability. Its production market APIs depend on a private hosting gateway. A standalone public deployment requires additional authentication. Run-ID retry protection has a concurrent-writer race; feed updates are bounded at 100 records.

## My contribution and workflow

The project reflects my career-change context and requirements: widening the search beyond developer titles, retaining source evidence and handling unknown conditions honestly. It was developed with AI assistance using a Sites/Vinext starter. I use the code and its observable behavior as the basis for discussing design decisions; I do not present generated code as a wholly manual implementation or starter infrastructure as original framework work.

## Repository contents

- An English case study, architecture notes and implementation evidence.
- A static, responsive case-study page with an interactive synthetic sample.
- CV-ready wording and interview discussion prompts.
- No private application source, runtime credentials, database exports or real application history.

This repository is a portfolio showcase, not an open-source release of the private application. Third-party names identify technologies used; no affiliation or endorsement is implied.
