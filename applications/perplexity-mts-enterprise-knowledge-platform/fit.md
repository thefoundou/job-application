# Fit — Perplexity, Member of Technical Staff (SWE, Enterprise Knowledge Platform)

**Verdict: apply** — the closest match to Ryan's actual work in the whole backlog (MCP servers + auth + search/integration platform). One blocker: a required take-home exercise URL.

- **Level:** MTS (no level label), asks for 4+ years and leading cross-team platform initiatives. Ryan: ~4.5 years, tech lead of 10 across 3 projects. Reachable.
- **Comp:** $220K – $405K + equity. Fully above the $200k target.
- **Location:** SF / Palo Alto / London / Seattle / NYC, hybrid; form asks about **4 days/week in office**. Remote before March 2027 is not stated — ask the recruiter.
- **Company type:** high-growth AI startup (fits the startup preference).

## Must-haves
| Requirement | Match | Evidence |
|---|---|---|
| 4+ yrs, owning complex backend systems design → production | strong | search platform built from scratch; credentialing service taken to production |
| Platforms that integrate heterogeneous APIs/services with security/isolation boundaries | strong | search platform combining 4 source systems; MCP server with downstream credential forwarding |
| Python / Go / Rust | partial | Python used at Apple and ASML; main backend language is Java |
| AWS + Kubernetes | partial | Kubernetes (manifests, CI/CD); **AWS is a gap** (no cloud platform listed in profile) |
| Deep expertise: connector runtimes / API platforms / **MCP servers incl. authn/authz** | strong | org-wide MCP server, onboarding, user-level tool permissions, OIDC token exchange |
| Deep expertise: search, ranking, tool discovery | strong | GraphQL/OpenSearch search service, cross-source matching |
| Leading ambiguous cross-team initiatives, mentorship | strong | tech lead 10-person team; three-phase index migration with plan/runbook |

## Nice-to-haves / gaps
- Marketplace / activation UX — gap (no evidence).
- Rate limiting, retries, idempotency — not explicitly in profile; don't claim.
- AWS — gap; say Kubernetes yes, cloud provider TBD.

## Lead with
1. Org-wide MCP server: simple app onboarding, user-level permissions, OIDC token exchange + credential forwarding.
2. Search platform from 4 source systems served to GraphQL and AI agent tooling.
3. Tech lead across 3 projects; event-driven index refresh (outbox → Kafka, about 2.5M-row backfill).

## Interview loop (expect)
Startup-style: coding, system design (likely "design a connector runtime / tool registry with per-user auth"), and the take-home exercise.
