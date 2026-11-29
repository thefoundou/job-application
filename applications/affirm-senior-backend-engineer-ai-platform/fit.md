# Fit — Affirm, Senior Software Engineer, Backend (AI Platform)

**Verdict: apply** — the team owns MCP, tool access and an on-behalf-of identity model for agents, which is what Ryan built with OIDC token exchange. **Remote US**, so he can start now.

- **Level:** Senior, 4+ years. Ryan ~4.5 years + lead title: good match.
- **Comp:** NY/CA/WA/NJ/CT base **$195,000 – $255,000**; other states $173,000 – $233,000 (Ryan in CA → higher band). Plus RSUs (Equity Grade 9) and ESPP. New hires usually start at the bottom of the range, so expect around $195k base plus equity — about at target.
- **Location:** Remote US (remote-first company; in-person onboarding).
- **Company type:** public fintech, mid/large. Not a startup.

## Must-haves
| Requirement | Match | Evidence |
|---|---|---|
| 4+ yrs backend at scale in Python or Kotlin | partial | 4.5 years backend; mainly Java (Kotlin-adjacent JVM); Python used |
| Highly available distributed systems (AWS, MySQL, Kubernetes) | partial | Kafka/OpenSearch event-driven system, Kubernetes; **AWS and MySQL are gaps** |
| Practical LLM/agent work in production: MCP, tool calling, gateways, evals | strong (MCP) / gap (gateways, evals) | org-wide MCP server; AI agent tooling on the search platform |
| Technical plan for a significant system | strong | three-phase index migration with written plan, runbook, parity checks |
| Safe changes in a large codebase | strong | Spring Boot 4 upgrade across 3 services; coverage gates; monorepo integration |
| Mentoring / standards | strong | tech lead 10-person team; raised test standards |

## Gaps
- LLM gateways (LiteLLM), model routing, cost attribution, evals — not in profile.
- AWS, MySQL.

## Lead with
1. MCP server with OIDC token exchange + downstream credential forwarding (on-behalf-of identity for tool access).
2. Event-driven distributed backend: outbox → Kafka, about 2.5M-row backfill, per-asset updates.
3. Kubernetes production launch with CI/CD; test gates.
