# Fit — Decagon, Senior Software Engineer, Platform Security

**Verdict: apply with caveats** — founding platform-security engineer; Ryan's OIDC token exchange / per-user permission MCP server, Kubernetes + CI/CD and AI-native tooling map well, and Ryan has AWS (5 yrs, 2–3 dedicated), Kubernetes (3–4 yrs full ownership) and some Terraform; GCP, policy-as-code and SOC 2 remain gaps.

- **Level:** senior IC, "founding" engineer at the security/infra intersection; asks 5+ years production infrastructure. Ryan ~4.5 years plus lead title — reachable, slightly under on years.
- **Comp:** $200K – $400K + equity. Whole range at or above the $200K target.
- **Location:** SF / New York City, **in-office company (form asks about 5 days a week in office)**. No remote option stated. Ryan: answer Yes, starting with the March 2027 NYC move.
- **Company type:** well-funded AI startup (a16z, Accel, Coatue, Index). Preferred.
- **Also flagged:** Decagon — Senior SWE, Data Infrastructure (prepared same run). Two applications to one company is fine at a startup but expect one recruiter conversation.

## Must-haves
| Requirement | Match | Evidence |
|---|---|---|
| 5+ yrs production infra, security exposure | partial | ~4.5 yrs; MCP server secured with OIDC token exchange + downstream credential forwarding; CVE remediation |
| Deep GCP and/or AWS (compute, networking, IAM) | partial | AWS 5 yrs total, 2–3 dedicated; GCP not shown; IAM depth to confirm |
| Infrastructure-as-code (Terraform/Ansible) + developer tooling | partial | developer tooling yes (AI agents/skills/workflows, MCP onboarding); some Terraform for deployments at Apple |
| Strong coding (Python, Go, TypeScript) | strong | Python, TypeScript used at Apple; Java primary |
| AI-assisted tooling (Claude Code, Cursor) | strong | built ecosystem of AI coding agents, skills and workflows across dev + CI/CD |
| Secure container deployment, service mesh, Kubernetes security | partial | Kubernetes 3–4 yrs full app ownership (CI/CD, pods, contexts); service mesh / k8s hardening not shown |
| Observability / incident-response tooling | partial | runbooks + parity checks for migration; no named observability stack |
| Clear written communication | strong | written migration plan, runbook; tech lead owning execution plans |

Nice-to-haves: internal platforms / paved paths (partial — org-wide MCP server with simple app onboarding); detection pipelines with Kafka (partial — Kafka in production, not for detection); SOC 2/ISO/GDPR (gap); Semgrep/CodeQL (gap).

## Lead with
1. Org-wide MCP server: user-level tool permissions, OIDC token exchange, downstream credential forwarding (identity / least-privilege for AI agents).
2. Took a credentialing service to production with Kubernetes manifests and CI/CD; coverage gates and CVE fixes.
3. AI-native developer tooling — matches their "AI-assisted tooling" ask.

## Gaps to be ready for
GCP, Terraform depth beyond deployments, policy-as-code, SOC 2 controls, security on-call.

## Update 2026-11-29 (from Ryan)
Ryan confirmed: Kubernetes 3–4 years with full app ownership (entire CI/CD, pod and context management); PostgreSQL 5 years (SQL, full DB management, Flyway schema migrations and maintenance); AWS 5 years total (2–3 dedicated); some Terraform for deployments / CI/CD on Apple projects. Resume and gap rows updated to match.
