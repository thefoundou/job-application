# Fit — Hex, Software Engineer, Backend (Product)

**Verdict: apply** — MCP server/client work, access control, APIs and GraphQL are all in Ryan's recent work, and the role is **Remote (US)**, so he can start before the March 2027 move.

- **Level:** senior/staff-leaning product engineer; asks 5+ years backend/full-stack. Ryan ~4.5 years plus lead title — slightly under on years, reachable.
- **Comp:** $198,750 – $295,000 + equity. Bottom of range is just under $200k; most of the range is above target. Ask about equity terms (startup, $100M+ raised).
- **Location:** Remote – US, or SF / NYC offices. Remote-first team.
- **Company type:** startup (Series-stage data/AI company). Preferred.
- **Stack:** TypeScript (Express/Apollo GraphQL), Postgres, Redis, Kubernetes, Python kernels.

## Must-haves
| Requirement | Match | Evidence |
|---|---|---|
| 5+ yrs backend/full-stack | partial | ~4.5 years since June 2022 |
| Systems with complex business logic | strong | nested deliverable search, cross-source matching, title/episode grouping |
| Agentic workflows across disparate systems/tools | strong | MCP server; search platform served to AI agent tooling |
| Remote-team communication, RFCs, code reviews, architecture | strong | tech lead owning architecture and execution plans; written migration plan and runbook |
| Enterprise integrations: SSO, SCIM, audit logs, MFA, delegated access | partial | OIDC token exchange + downstream credential forwarding (delegated access); **SCIM, audit logs, MFA are gaps** |
| Change anything in the stack | partial | TypeScript used at Apple; Horse Race full-stack TS project; no React shown |

## Gaps
- TypeScript backend (Express/Apollo) — Ryan's main backend is Java/Spring Boot; TS is used but secondary.
- Postgres/Redis — not in profile.
- RBAC: group-based tool permissions in MCP server is the closest evidence; don't overclaim.

## Lead with
1. MCP server with user- and group-level tool access control and OIDC token exchange (maps to "Design MCP server and client implementations" and access control).
2. GraphQL services in a federated supergraph (Hex runs Apollo GraphQL).
3. Tech lead of 10 across 3 projects, still shipping code.
