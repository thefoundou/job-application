# Hex — interview intel

**Researched:** 2026-11-28 · **Refresh after:** 2027-01-27 (60 days), or as soon as a Hex recruiter writes
**Applies to:** Backend (Product), Developer Velocity, Staff Infrastructure (all applied 2026-11-28)
**Sources read:** Glassdoor (10 reports, 4 of them SWE; read without signing in), PracHub (1 first-hand report + 1 guide), 1point3acres (summary only, details need a login), techinterview.org, InterviewChamp. Dataford refused automated access. Blind and Reddit had nothing about Hex.

All reports below are paraphrased. Confidence: **high** = first-hand and backed by a second source · **medium** = one first-hand report · **low** = an aggregator with no named source.

---

## Bottom line

1. **The coding isn't LeetCode.** Two first-hand reports say so: one calls the online coding round "non-LeetCode", the other describes building a small working app against an API Hex provides. Expect practical, build-a-thing rounds with real APIs, not puzzles.
2. **AI tools are allowed in coding rounds, but the amount is judged.** One candidate was marked down for leaning too heavily on AI and then spent the round debugging generated code they didn't understand. Use AI for boilerplate, write and explain the core logic yourself.
3. **The loop includes a product round and leadership chats.** The reported rounds are product taste (led by a designer), a manager round and a CEO or CTO conversation. Hex hires for product sense even for backend roles.
4. **Some screens filter on stack.** One recruiter screen reportedly went cold when the candidate said they didn't use React at work. Expect "do you use TypeScript / React / Postgres day to day?" and have an honest, confident answer ready.
5. **The process is short:** about 2–4 weeks for SWE (Glassdoor average 21 days). Prep has to be ready before the first call, not after it.

---

## Reported loop

| Stage | What's reported | Source | Confidence |
|---|---|---|---|
| Recruiter screen (~30 min) | Background, why Hex, stack questions (React) | Glassdoor Aug 2026 (SF) | medium |
| First call with a cofounder or engineering leader (30 min) | Resume, background, interests | Glassdoor Apr 2026; Glassdoor Nov 2026 (NYC) | **high** |
| Online coding round | Practical, not LeetCode | Glassdoor Apr 2026 | medium |
| Backend coding (1 hr) | Backend problem, not described further | Glassdoor Nov 2026 (NYC, recruiter-sourced) | medium |
| System design / architecture (1 hr) | Candidate found it reasonable; prompt not recalled | Glassdoor Nov 2026; PracHub Jul 2026 | **high** |
| Web dev round | Build a notes/notebook app that auto-syncs through a Hex-provided API, AI tools allowed | PracHub Jul 2026; 1point3acres | **high** |
| Product taste (designer-led) | Open-ended product design: e.g. a seatback entertainment system for a budget airline, with constraints (small touchscreen, buttons discouraged, flight info + music) | PracHub Jul 2026 | medium |
| Behavioral + manager | Standard | PracHub; 1point3acres | medium |
| CEO / CTO chat | Values, why Hex | Glassdoor Apr 2026; PracHub | **high** |
| Take-home (senior/staff, 4–6 h) | Small notebook component or data-processing extension | techinterview.org | low |

**Note for Nov 2026 NYC:** the candidate passed both technical rounds with positive feedback, then got a vague rejection after an "internal change". The role was dropped or its requirements changed. Not a reason to worry, but don't assume a positive debrief means an offer.

---

## Coding and practical themes

| Theme | Source | Confidence |
|---|---|---|
| Build a small app that syncs state with a remote API (debounce, save status, conflicts, retries) | PracHub, first-hand | **high** |
| Order notebook cells by variable dependencies; detect cycles (topological sort) | InterviewChamp, techinterview.org | low, but plausible: it's Hex's core product |
| Extract table names from a SQL string (comments, strings, aliases) | InterviewChamp, techinterview.org | low |
| Whether two SQL queries can share a CTE | InterviewChamp | low |
| LRU cache with O(1) get/put | InterviewChamp (new grad) | low |
| Longest weighted path in a DAG | InterviewChamp (new grad) | low |
| Streaming SQL results with pagination and back-pressure | techinterview.org | low |
| A Blind post (Feb 2026), cited second-hand, mentions a SQL query question at an onsite | InterviewChamp | low |

## System design themes

| Prompt | Source | Confidence | Most relevant to |
|---|---|---|---|
| Isolated execution of customer Python/SQL (multi-tenant kernels, sandboxing) | techinterview.org | low | Infra, Backend |
| Real-time collaborative notebook editing (many editors, conflict resolution) | techinterview.org, InterviewChamp, PracHub guide | low | Backend |
| LLM-generated SQL grounded in warehouse metadata | techinterview.org | low | Backend, Dev Velocity |
| Publish notebooks as apps | techinterview.org | low | Backend |
| Add a column to a 100M-row table: backfill, move reads, drop the old shape | PracHub guide | low | Infra (Postgres at scale) |

## What Hex runs (for depth questions)

- TypeScript backend: Express + Apollo GraphQL, Postgres, Redis, and Kubernetes managing Python kernels (from Hex job postings).
- AWS, multi-tenant Hex Cloud on RDS Postgres, plus single-tenant stacks; Terraform and Helm.
- Hex's own postmortem *We took down production* (Nov 2022): an ETL misconfiguration filled the production Postgres disk, causing an outage of about 2 h 40 min. Worth reading before an infra or Postgres conversation.

## Sources

- [Glassdoor — Hex interviews](https://www.glassdoor.com/Interview/Hex-Interview-Questions-E8099329.htm) (pages 1–2)
- [PracHub — five onsite rounds, AI feedback (Jul 2026)](https://prachub.com/interview-experiences/hex-software-engineer-interview-experience-five-onsite-rounds-and-feedback-for-leaning-too-much-on-ai)
- [PracHub — Hex SWE guide 2026](https://prachub.com/interview-guide/hex-software-engineer-interview-guide-2026)
- [1point3acres — Hex onsite 2026](https://www.1point3acres.com/interview/thread/1183098) (summary only)
- [techinterview.org — Hex guide](https://www.techinterview.org/companies/hex/)
- [InterviewChamp — Hex new-grad questions](https://interviewchamp.ai/interview-questions/hex/swe-new-grad)
- [Hex blog — We took down production](https://hex.tech/blog/we-took-down-production/)
