# Fit — Betterment, Sr. Software Engineer – API & Auth Platform

**Verdict: apply with caveats** — near-perfect technical match (shared GraphQL platform, OIDC auth, first-party MCP access to APIs), but the **base range is below the $200k target** and the form asks about relocating within 90 days.

- **Level:** Senior IC on a team of senior/staff engineers. Reachable.
- **Comp:** NYC base **$170,000 – $195,000** + company bonus + equity for all employees. Below target on base; ask about bonus and equity size before investing heavily.
- **Location:** NYC HQ (in-office policy not stated in posting). Remote before March 2027 not offered in posting — ask.
- **Company type:** established fintech (~mid-size), not a startup.

## Must-haves
| Requirement | Match | Evidence |
|---|---|---|
| Shared API platform, ideally GraphQL | strong | GraphQL services served through Apple's federated GraphQL supergraph |
| Modern authn/authz (OAuth 2.0, OIDC, passkeys) | strong (OIDC) / gap (passkeys) | MCP server secured with OIDC token exchange + downstream credential forwarding |
| Operating systems other teams depend on; observability, testing, safe rollout | strong | org-wide MCP server; coverage gates; three-phase migration with runbook and parity checks |
| AI agents accessing APIs safely | strong | MCP server with user-level tool permission control |
| Full-stack incl. GraphQL + server-side language | partial | Java/Spring Boot + GraphQL; TypeScript; limited frontend evidence |
| Mentor junior engineers | strong | tech lead for 10-person team |

## Gaps
- Ruby (their likely main language) — not claimed; Java/TypeScript/Python are listed as acceptable.
- Passkeys — not in profile.

## Lead with
1. Org-wide MCP server secured with OIDC token exchange (their "secure, first-party MCP access to Betterment APIs").
2. GraphQL in a federated supergraph.
3. Raising standards: test suites/coverage gates, Spring Boot 4 upgrade across 3 services, CVE remediation.
