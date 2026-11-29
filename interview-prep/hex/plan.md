# Hex — tailored study plan

**Built:** 2026-11-28 from [intel.md](intel.md) · **Roles:** Backend (Product), Developer Velocity, Staff Infrastructure
**Status:** applied 2026-11-28, no screen scheduled yet. Hex's SWE process takes about 2–4 weeks once it starts, so most of this has to be done **before** the first call.

The general plan ([study-plan.md](../../study-plan.md)) builds LeetCode-style skill. Hex's reported loop barely uses that: its rounds are practical builds, system design, product taste and conversations with leaders. So this plan **swaps time within** the 9 hrs/week. It doesn't add hours.

---

## Decision to make first: language for Hex coding rounds

The general plan uses Java. Hex is a TypeScript shop, and the reported practical round is building a small web app against an API. **Recommendation: use TypeScript for Hex's practical and web rounds**, and stay with Java for any pure-algorithm round. Two hours of TS warm-up (below) covers the gap.

---

## Layer 1 — now, while waiting (about 3 h/week taken from the general plan, weeks 1–3)

Take this from the general plan's coding hours. The roadmap topics still get about 2 h/week.

| # | Task | Time | Why (from the intel) | Done |
|---|---|---|---|---|
| 1 | **Use Hex for real:** free account, build one notebook with SQL + Python cells, a chart, Magic AI, and publish it as an app | 1.5 h | Every guide says to use the product; the product round and CEO chat assume you have | [ ] |
| 2 | **TypeScript warm-up:** fetch, async/await, error handling, a tiny Express server, types for API payloads | 2 h | The practical round is a web build; Hex runs TS/Express | [ ] |
| 3 | **Practical build #1 (90 min, timed):** a notes app that autosaves to a REST API — debounce, a "saving / saved / failed" state, retry with backoff, last-write-wins conflict on reload | 1.5 h | Closest match to the reported web dev round (**high** confidence) | [ ] |
| 4 | **Practical build #2 (60 min):** given cells and the variables each defines and reads, return a run order; detect and report cycles; re-run only what's downstream of an edited cell | 1 h | Cell dependency graph is Hex's core product logic | [ ] |
| 5 | **Practical build #3 (60 min):** extract table names from SQL — handle comments, string literals, aliases, CTE names (which aren't tables) | 1 h | Reported in two guides | [ ] |
| 6 | **AI-in-interview drill:** redo build #1 with an AI assistant. Rules: write the sync/state logic yourself, let AI do boilerplate only, explain every generated line out loud | 1 h | A candidate was marked down for leaning on AI and debugging code they didn't write | [ ] |
| 7 | **"Why Hex" + stack answers** (5 min spoken): why Hex, why this role, and honest answers to "TS / React / Postgres day to day?" | 0.5 h | A recruiter screen reportedly went cold on a React question | [ ] |

**Stack answers to rehearse:**
- *TypeScript:* "I use TypeScript at Apple alongside Java, and I built Horse Race full-stack in it." Don't overclaim React.
- *Postgres:* five years, full DB management, Flyway migrations.
- *For Dev Velocity:* lead with AI coding agents, skills and the MCP server.

---

## Layer 2 — when Hex schedules a screen (2-week sprint, about 9 h/week)

Pause the general plan's coding topics for these two weeks and keep only spaced re-solves (about 1 h/week).

### Week A — before the first technical round

| Task | Time | Done |
|---|---|---|
| Ask the recruiter: which rounds, how long, language choice, AI-tool policy, take-home or not, which team | 10 min | [ ] |
| Practical build #4 (90 min): a small API + client — paginated list endpoint, a create endpoint with validation, client that loads more on scroll | 1.5 h | [ ] |
| Redo build #1 from memory in 60 min | 1 h | [ ] |
| System design #1 for your role (table below), on paper, 45 min, then compare with a reference | 1.5 h | [ ] |
| Read Hex's *We took down production* postmortem; write 3 lines on what you'd have alerted on | 0.5 h | [ ] |
| Product-taste drill #1 (below) | 1 h | [ ] |
| LRU cache + longest path in a DAG, Java, 25 min each (reported for new grads; cheap insurance) | 1 h | [ ] |
| Stories 1, 3 and 5 out loud, recorded | 1 h | [ ] |

### Week B — before the onsite

| Task | Time | Done |
|---|---|---|
| System design #2 for your role | 1.5 h | [ ] |
| Product-taste drill #2 | 1 h | [ ] |
| One full timed mock of the practical round (a friend or interviewing.io) | 1.5 h | [ ] |
| Questions for the CEO/CTO and manager: 3 each, specific to Hex's agent strategy and the team's roadmap | 0.5 h | [ ] |
| Stories 2, 4, 6, 7 and 8 out loud; one story about disagreeing with a design decision | 1.5 h | [ ] |
| Re-solve anything from Week A you got stuck on | 1 h | [ ] |

---

## System design by role

| Role | #1 | #2 | Depth to have ready |
|---|---|---|---|
| **Backend (Product)** | Real-time collaborative notebook editing (OT vs CRDT, presence, saving, offline) | RBAC with admin approval flows for large orgs (posting's own example) | MCP server and client design; GraphQL federation; auth with OIDC token exchange |
| **Developer Velocity** | A CI system for a TS monorepo: remote caching, test selection, merge queue, flaky-test quarantine | An agent context layer: repo guidance, skills/hooks, sandboxed environments for coding agents, validation before merge | Build metrics (cycle time, review latency, change failure rate); your AI-agent workflow at Apple |
| **Staff Infrastructure** | Isolated multi-tenant execution of customer Python/SQL kernels on Kubernetes | Postgres at scale: a 100M-row column change with backfill and zero downtime; capacity and disk alerts | Single-tenant stack lifecycle with Terraform/Helm; CI/CD speed and cost; your three-phase migration |

---

## Product-taste drills (30 min each, talk out loud, sketch on paper)

Use this frame: who's the user → what they're trying to do → constraints → 2–3 options → pick one and say why → what you'd measure.

1. A budget airline's seatback screen: tiny color touchscreen, buttons discouraged, must show flight info and music. (Reported prompt; do it once anyway — they may reuse it.)
2. How should a Hex user find out their scheduled notebook failed, and fix it?
3. Design Hex's CLI: what are the first five commands, and what does the output look like?
4. A data analyst asks Hex's agent a question that their warehouse can't answer. What should happen?

---

## Map to the general plan

| Hex plan item | Replaces / reuses in study-plan.md |
|---|---|
| Practical builds 1–4 | "Practical / startup-style coding", moved from week 5 to weeks 1–3 |
| System design #1/#2 | Week 5–10 practice problems: do these two first |
| Stories | Behavioral stories 1–8 (same list) |
| LRU / DAG | Already in the roadmap (linked list + hash, graphs) |
