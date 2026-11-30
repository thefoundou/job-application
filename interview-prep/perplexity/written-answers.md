# Perplexity: Ryan's own written answers

Written by Ryan himself (Perplexity bans AI-written answers). Saved 2026-11-29, verbatim (final revised versions of both).
These are the answers to the two free-text questions on the Perplexity application forms
(all 12 Perplexity roles ask the same two).

**Never edit, rewrite or reuse this text in an application.** It is here only so the
interview study plan can prepare Ryan to talk about, and be probed on, what he claimed.

## 1. What are the most interesting aspects of Perplexity that you are excited to work on?

When I was a student at UCLA, I had the opportunity to work as a part of a Bioinformatics research team that utilized some of the earliest LLM frameworks (Google's "Attention Is All You Need" paper from 2017 was our gold standard for building out Transformer architecture) to find connections between psychiatric disorder diagnoses and patients' genetic profiles. It was one of the most intriguing and eye-opening moments to experience a cutting edge tool capable of finding connections between something as esoteric as our human conscious experiences and the fundamental building blocks that act as our biological blueprints.

I have been fascinated with how those LLMs (and later generalized AI) opened entirely new avenues of computational analysis and discovery. This is especially true when I consider how it put that power into my hands. With Perplexity, I am excited to work towards delivering the same curiosity-facilitating experience to others that I am grateful to have had years ago.

I have been following Perplexity's recent release of Advanced Deep Research and efforts to develop tools that promote well-resourced, grounded curiosity and exploration. While my previous experiences afforded me the opportunity to explore the user-facing side of these tools and initial model tuning, working at Perplexity would allow me to use my years of expertise with cloud-based infrastructure to drive the state of AI tooling forward. To contribute to the advancement of AI tools that may help someone in a similar position to the one I was in years ago is an aspect I am very excited for.

## 2. How do you use AI in your day-to-day work? What are some of the underappreciated benefits and/or pain points of your favorite AI tools?

Under-appreciated benefits: The versatility of MCP integrations that can be tailored to as niche a use case as necessary. The best case of this is the Production Incident Readiness MCP mentioned below. Having driven incident scenarios to resolution both before and after this integration, I have noticed a large change in responsiveness and preparedness with which situations can be diagnosed and corrected, leading to significantly smaller impacts and shorter outages. Prior to this integration, incidents that occurred during large releases would have a triage and hot-fix response that often took around 2-4 hours (depending on complexity of issue). With the integration of the Production Incident Readiness MCP we have had similar scale production incidents that are solved within an hour.  

Biggest Pain Point: The biggest pain point I have experienced thus far is keeping my team aligned with best AI development related practices. I find there is the need to promote continued close engagement with the code / codebase devs are working on. I have dealt with scenarios where developers revert to rubber-stamping work from AI agents and lose ownership over code bases, which can lead to poor readiness in scenarios like production incidents if not addressed. 


AI usage in day-to-day work (Apple):
- I have created project specific skill packages for developers' agents to use with the following skills:
   - Understanding of application use cases, goals, and user expectations
   - Development standards and practices for given frameworks (Java, js, react, Graphql endpoint construction, Graphql Federation integration)

- Multi-Agent Development Orchestration:
    - Agent Team "Roles" involved in feature development process:
       - Architecture Agent: Responsible for working with Developers on translating feature requirement docs / JIRA tickets and epics into actionable code plans. Works through Infrastructure requirements, pitfalls, standard practice and integrating newest framework features and capabilities.
       - Developer Agent: Responsible for translating code plans into feature changes.
       - Review Agent: Responsible for reviewing work done by the developer agent compared against the expectations set by Architecture agent. Will often communicate between Architecture and Developer agent if implementation is seemingly misaligned 

- Personally stood up organization wide flexible MCP:
   - Created open framework MCP within which any Apple internal projects could be easily onboarded. 
   - By onboarding, any application becomes an accessible MCP server for agents to work with
   - Operated within Apple's OIDC personal token security and App-to-App protocols: 
      - Automatically integrates with existing user/application permissions to grant granular tool level access or impose data restrictions

- I have created MCP integrations that have full end-to-end flow of the following to expedite Production incident diagnoses and responses:
   - Automatic OIDC personal access token minting
   - Production application API (GET, POST, etc) collections (Read-only)
   - Production Database Access (Read-only): tables, views, functions understanding. As well as enough context to craft ad hoc SQL queries
   - Production Log ingestion at will

- Integrated GitHub Devx-ai / security protocol agents to review every PR opened for any and all known security risks, disallowing merges until all risks (insecure code, packages, secret / ids / tokens) are taken care of 

- Apple Internal Engineering skill package integration
   - Apple Internal Development Security protocols: 
      - User OIDC token minting, reception, management
      - App-to-App secure communication standards

## 3. Perplexity Exercise (shared thread)

Ryan's own thread, submitted with the SRE application on 2026-11-29:
https://www.perplexity.ai/session/b96ec850-681b-44e3-b124-121973115987

## For the study plan: claims an interviewer is likely to probe

- UCLA research: transformer-based models linking psychiatric diagnoses to genetic data;
  be ready on the model, data and what you personally built.
- Perplexity product named: Advanced Deep Research (Feb 2026, DRACO benchmark); use it
  hands-on. Also know Computer, SPACE sandbox, CobbleDB and Frontier Research.
- "Years of expertise with cloud-based infrastructure": tie to Kubernetes, the index
  migration and incident response with concrete examples.
- Multi-agent workflow (architecture / developer / review agents): how handoffs, context
  and misalignment are handled; one concrete example.
- Org-wide MCP framework with OIDC and app-to-app permissions: onboarding model,
  tool-level authorization, failure modes.
- Production incident MCP (read-only APIs, DB, logs): guardrails, blast radius,
  auditing, and the claimed 2–4 h → under 1 h triage/hot-fix drop: have one specific
  incident ready to walk through.
- "Read-only" POST calls: GraphQL sends queries (reads) as POST, so the tool allows
  query operations only, no mutations. Say it in one line if asked.
- PR security-review agents that block merges: false positives, how overrides work.
- Team pain point: how you keep engineers owning AI-written code (reviews, practices).
- The Perplexity Exercise thread (section 3): be ready to walk through what you asked
  and why, and what you would change.
