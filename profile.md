# Profile — source of truth for applications

Target: Software engineer roles in New York City.
Fill in the TODOs; Claude will only use what's written here or in Resume.docx.

## Contact
LinkedIn: https://www.linkedin.com/in/ryan-foundoulis/
GitHub: https://github.com/thefoundou/
Name: Ryan Foundoulis
Email: rfoundoulis@gmail.com
Phone: (949) 939-0855
Current location: Los Angeles, CA (use on application forms). Pronouns: he/him (only where a form requires it).
Location: relocating to New York City, planned March 2027 (resume line: "New York, NY (relocating March 2027)")

## Work authorization / logistics
- U.S. citizen; fully authorized to work in the US; no sponsorship needed. (Confirmed by Ryan 2026-11-30.)
- Can start any time if the company allows remote work until the March 2027 move; otherwise start on arrival in NYC.
- Open to up to 5 days a week in office if the job requires it.

## Experience

> Apple internal system names (Circa, IdMS, A3, Aluminum, the internal supergraph name) must not appear in anything external — describe them in general terms, as below.

### Lead Software Engineer — Apple (via Fincons Group), Media & Entertainment Services Engineering — Dec 2023 – Present, Culver City, CA
Full-time, dedicated to Apple for ~3 years as a contracted engineer. Employer of record: PDG Consulting, which Fincons Group acquired. Before Apple, PDG contracted the user to DIRECTV (Jun 2022 – Dec 2023).
Titles at Apple: Software Engineer (Dec 2023 – Jan 2025) → Lead Software Engineer (Jan 2025 – present).
Resume header to use (ATS-friendly, Nov 2026): company line "Apple (contract via Fincons Group), Culver City, CA | Dec 2023 – Present", then separate dated title lines "Lead Software Engineer | Jan 2025 – Present" and "Software Engineer | Dec 2023 – Jan 2025" (builder `positions` field).
TODO: LinkedIn shows Fincons ending Jul 2025 and the headline still says Fincons; align LinkedIn with the above.

- Tech lead for a 10-person engineering team across 3 projects: own the architecture, code and execution plans for all three, and write production code alongside the team.
  (Tech lead, not people manager. TODO, optional: which 3 projects in general terms — is the search platform one?)
- Architected and stood up a flexible, org-wide MCP server with simple application onboarding and user-level tool permission control, secured with OIDC token exchange and downstream credential forwarding. (Uses OIDC token exchange against the company identity provider; permissions are user-level and group-based.)
- Built MCP integrations for production incident response: automatic OIDC personal token minting, read-only production API collections (GraphQL reads go over POST), read-only database access with enough schema context for ad hoc SQL, and on-demand log ingestion. Large-release incidents that took 2–4 hours to triage and hot-fix are now solved within an hour. (Ryan, 2026-11-29)
- Multi-agent development workflow: architecture, developer and review agents; project-specific skill packages (app use cases, framework standards for Java, JS, React, GraphQL and federation); PR security-review agents that block merges until insecure code, packages or exposed secrets are fixed. (Ryan, 2026-11-29)
- Built and lead an inventory search platform from scratch combining media-asset data from 4 source systems, served through GraphQL, Apple's federated supergraph and AI agent tooling.
- Designed a GraphQL/OpenSearch service (Spring Boot) with nested deliverable search, cross-source matching and title/episode grouping.
- Built an ETL pipeline and event-driven index refresh (transactional outbox → Kafka). Completed a backfill of about 2.5M rows and replaced full reindexing with per-asset updates.
- Led a three-phase migration of the search index to a split/join layout without disrupting search, with a written plan, runbook and parity checks.
- Works AI-native day to day: has built a complex ecosystem of AI coding agents, skills and workflows integrated into each step of software development and CI/CD (Ryan, Nov 2026).
- Started a personnel-credentialing service and took it to production: monorepo integration, Kubernetes manifests and CI/CD.
- Raised engineering standards: integration test suites and coverage gates, a Spring Boot 4 and internal-platform upgrade across 3 services, and CVE fixes.

### Associate Software Engineer — DIRECTV (contract via PDG Consulting, now Fincons Group) (Jun 2022 – Dec 2023), Los Angeles
Contracted full-time to DIRECTV, then moved to the Apple placement in Dec 2023. (LinkedIn skills tagged: Jenkins, Linux.)
- Worked on Apache Spark (Scala) applications that ran daily to generate predicted TV ad engagement and viewership numbers for upcoming ad campaigns, and in turn revenue projections (Ryan, Nov 2026).
- Wrote Go at DIRECTV (Ryan, 2026-11-30).
- Worked to integrate Dynamic Ad Insertion (DAI) technology into DIRECTV streaming channels (Ryan, Nov 2026).

### Software Integration Engineer (Intern) — ASML (May 2021 – Sep 2021), San Diego County, CA
- Backend development and software integration on the team delivering software packages to customer machines.
- Python automation using internal and external libraries; APIs for data retrieval and updates; unit testing; VDIs and virtual machines; Git; Agile.
- TODO: one concrete thing you built, with a number if possible

### Bioinformatics Analyst — UCLA (Nov 2020 – May 2021), Los Angeles
- Machine learning research: built NLP language models to predict psychiatric diagnoses and cross-compared their predictions with patients’ genetic sequence data.
- TODO (optional): which models/tools, and any accuracy result

### Data Analyst — USAC Representative Cabinet, UCLA (Jan 2020 – Nov 2020)
- TODO: what you did (probably drop from resume unless it adds something)

## Education
University of California, Los Angeles (UCLA) — B.S. Physics, minor in Bioinformatics, class of 2022
Graduated June 2022, GPA 3.77
Graduate of the Honors Collegium Interdisciplinary Program (Pilot Class)
TODO: relevant coursework (CS32 — OOP / data structures in C++)

## Skills
Languages: Java, TypeScript, JavaScript, SQL, Python (all used at Apple); Go (used at DIRECTV; Ryan, 2026-11-30); C++ (coursework/projects)
Backend / data: Spring Boot, GraphQL (federation), OpenSearch, Kafka, ETL, transactional outbox
Infra: Kubernetes, CI/CD, AWS, Terraform
Databases: PostgreSQL, Flyway
Auth / AI: OIDC token exchange, MCP servers, AI agent tooling
Frontend / edge: TypeScript, Vite, Cloudflare Workers + Durable Objects, WebSockets
Other: Mathematica, Jupyter

### Depth (Ryan, Nov 29 2026)
- **Kubernetes:** extremely proficient; 3–4 years of full application ownership, including the entire CI/CD process and pod and context management.
- **PostgreSQL:** extremely proficient; 5 years: SQL, full database management, schema migrations (Flyway) and maintenance.
- **AWS:** comfortable; 5 years total, 2–3 of them dedicated and the rest more ancillary.
- **Terraform:** some experience, used for deployments / CI/CD on some projects at Apple.
- Where: Kubernetes at Apple for all three years, plus some at DIRECTV. AWS at both DIRECTV and Apple.
- PostgreSQL where: at DIRECTV for portions of the ad campaign prediction project; at Apple in pretty much every project Ryan has been heavily involved in (10–12 over the 3 years).

## Projects / open source

### Horse Race — real-time multiplayer party game (2026) — github.com/thefoundou/horse_racing
TypeScript, Vite, Cloudflare Workers, Durable Objects, WebSockets, Web Audio API, Vitest
- Phone-and-big-screen betting game: host screen shows a QR/room code, players join from phones and bet live.
- Backend on Cloudflare Workers with one Durable Object per room that holds game state, enforces all rules server-side and broadcasts over hibernatable WebSockets; rooms expire after 24h idle.
- Shared rules module used by client and worker; parimutuel payout maths unit-tested against a transcription of the original spreadsheet's formulas.
- Hidden-information design: odds and pool totals aren't sent to clients until all bets lock in.
- No-framework SPA with SVG/CSS race animation, synthesized sound effects, image upload with client-side crop/compress and server-side validation.

### Sound Creator — procedural audio synthesizer (2026) — github.com/thefoundou/sound_creator
Python, Tkinter
- GUI + CLI tool that generates and exports WAV audio (e.g. Karplus-Strong plucked strings, ADSR envelopes), with effects and a scale-aware melody generator with chord harmonization; seeded for reproducibility.

### Earlier
- UCLA CS32 assignments (C++, OOP), Battle Snakes (C++), board game (C++)
- TouchDesigner audio-visual art projects (2023)

TODO: anything else (hackathons, open source contributions, awards)

## Preferences
- Open to most companies; leans toward smaller, startup-style teams.
- Comp target: over $200k. For startups, a lower base is fine if equity or other compensation makes up for it.
- TODO: deal-breakers, if any.
