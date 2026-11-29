---
name: nyc-job-search
description: Job-search workflow for software engineering roles in New York City, run from this Job Application folder. Use whenever the user shares a job posting or link, asks to tailor the resume, write a cover letter or outreach note, prep for an interview, log or review applications, or asks about targeting NYC companies. Triggers on "apply", "job posting", "tailor", "cover letter", "recruiter", "interview", "tracker", "NYC", or a company name in a hiring context.
---

# NYC Software Engineering Job Search

The user is Ryan Foundoulis, Lead Software Engineer on Apple's Media & Entertainment
Services Engineering team since Dec 2023 (contract via Fincons Group), applying for
senior / lead software engineering roles in New York City. Everything in this folder
serves that search.

Job discovery and status tracking live in the **Job Radar app**
(https://job-radar.ryanfoundoulis.workers.dev, repo `../job-radar`). Claude prepares and
submits only what Ryan flags there. Read
[references/daily-pipeline.md](references/daily-pipeline.md) whenever the task is the
morning run, preparing flagged jobs, submitting applications, recording application news,
or syncing the tracker. Application email (rfoundoulis@gmail.com) is read by the app; read
[references/mail-review.md](references/mail-review.md) when asked to review application
email or when the "mail review" routine runs. Read
[references/interview-research.md](references/interview-research.md) for interview
research and study plans (the app's Study tab), or when Ryan asks to prep for an interview.

## Search criteria (check every posting against these)

- **Relocation:** moving to NYC in March 2027. Can start right away if the company
  allows remote work until then. Flag whether a posting allows that, and mention the
  move date in applications and outreach.
- **Work authorization:** fully authorized, no sponsorship. Answer "no" to
  sponsorship questions.
- **Comp:** target is over $200k. Compare the posted range to it in every `fit.md`.
  For startups a lower base is acceptable when equity or other compensation makes up
  for it, so don't skip a startup on base alone; note the equity question instead.
- **Office:** fine with up to 5 days a week in office; never a reason to skip.
- **Company type:** open to most; leans toward smaller, startup-style teams. Rank
  startups and small teams a little higher when other things are equal.

## Ground rules

- **Apple framing:** the user has worked full-time on Apple's team since Dec 2023
  (about 3 years) as a contractor employed by Fincons Group (formerly PDG
  Consulting). Lead with Apple and the 3 years, and keep the employer of record
  visible: on the resume, the company line is "Apple (contract via Fincons Group)" with
  "Lead Software Engineer" and "Software Engineer" as separate dated lines under it
  (`positions` in resume-data.json).
  Background checks verify the employer of record, so never present the user as a
  direct Apple employee. In interviews and outreach: "I've spent the last three
  years on Apple's Media & Entertainment Services engineering team, working through
  Fincons."
- **Leadership:** since Jan 2025 the user has been Lead Software Engineer, leading a
  10-person team across 3 projects as **tech lead** (not a people manager): owns
  architecture, code and execution plans for all three and still writes code. Target
  senior / lead / staff IC roles and hands-on tech-lead roles, not engineering-manager
  roles. Put this in the first Apple bullet and the resume
  summary. When judging fit, treat the user as a senior / tech-lead candidate (lead
  title plus about 4.5 years of experience since June 2022): flag postings at
  senior, lead or staff level as reachable, not "too senior", and note that
  mid-level roles may come in under the $200k target.

- **Never invent experience.** Every resume bullet, cover-letter claim and interview
  story must trace back to `profile.md` or `Resume.docx`, or to something the user
  told you in chat. If a posting asks for something the user hasn't shown, say it is
  a gap and ask; don't paper over it.
- Keep metrics exact (e.g. "about 2.5M rows", "3 services"). Don't round up or
  inflate.
- Apple work may be confidential. Never use Apple internal system names (Circa,
  IdMS, A3, Aluminum, or others) in anything external; describe systems by what they
  do (user's decision, Nov 2026).
- **Submitting needs the user's yes, every time.** Prepare everything, fill the form
  in Chrome, then stop before the final Submit/Apply click and ask the user in chat
  for that specific application. Never submit from an unattended (scheduled) run,
  never create accounts on job sites, and never answer voluntary demographic (EEO)
  questions — leave those for the user or choose "decline to answer" only if they say
  so. Messages and emails: draft them; the user sends.
- **Never write or submit for "your own words" applications (Ryan's rule, Nov 2026).**
  If a posting or its application form has either of these, Claude does not draft,
  answer, or submit it. The job goes to status `needs_input`, and Ryan answers and
  submits it himself:
  1. A **writing prompt**: any free-text question asking for motivation, opinions,
     experience or reasoning ("Why <company>?", "Tell us about…", "How do you use AI…",
     "Describe a project…"), at any length. Short factual fields are fine: name,
     contact, links, location, dates, yes/no, dropdowns, "How did you hear about us?".
  2. **No-AI language** anywhere in the posting or the form: "own words", "original",
     "unassisted", "AI-generated responses will be disqualified", "do not use ChatGPT or
     AI tools", and similar. With no-AI language, also don't attach a Claude-written
     cover letter. The tailored resume is still fine, since it holds only Ryan's own facts.

  Required exercises or assessments (e.g. Perplexity's) also mean `needs_input`.
  When unsure whether a field is a writing prompt, treat it as one.
- **Tailoring is truthful keyword alignment, not stuffing.** Mirror the posting's
  wording for things the user has actually done; never add skills or tools they
  haven't used, and never use hidden/white text or keyword blocks.

## Folder layout

```
Job Application/
├── Resume.docx / Resume.pdf     # master resume, generated from tools/resume-data.json
├── profile.md                   # source of truth for facts
├── tracker.csv                  # local mirror of the Google Sheet tracker
├── Tailored Resumes/            # Ryan_Foundoulis_Resume_{Company}_{YYYY-MM-DD}.pdf|docx
├── Tailored CVs/                # Ryan_Foundoulis_CV_{Company}_{YYYY-MM-DD}.pdf|docx (cover letters)
├── tools/
│   ├── resume-data.json         # master resume content (edit this, then rebuild)
│   ├── build-resume.js          # node build-resume.js <data.json> <out-base> [docx|pdf|both]
│   ├── build-cover-letter.js    # node build-cover-letter.js <letter.json> <out-base> [docx|pdf|both]
│   ├── radar-api.sh             # calls the Job Radar app API (service token in ~/.config/job-radar)
│   ├── fetch-jobs.js, watchlist.json, export-radar.js  # retired (the app scans now)
│   └── config.json              # Google Sheet id etc.
└── applications/
    ├── _inbox/                  # new-jobs-<date>.json from each scan + daily digest
    └── <company>-<role-slug>/   # e.g. stripe-backend-engineer
        ├── posting.md           # full job description + URL + date saved
        ├── fit.md               # match analysis
        ├── resume-data.json     # tailored resume content
        ├── letter.json          # cover letter content (if needed)
        ├── application.md       # form answers prepared for submission
        └── interview-prep.md    # once an interview is scheduled
```

Create missing pieces as needed. If `profile.md` doesn't exist yet, build it from
`Resume.docx` (extract with `textutil -convert txt -stdout Resume.docx`) and ask the
user to fill in what's missing (education, earlier roles, skills, side projects).

## Workflows

### 1. New posting → "should I apply?"

When the user pastes a posting or link:
1. Save it to `applications/<company>-<role-slug>/posting.md` with URL, date and the
   full text (postings get taken down).
2. Write `fit.md`:
   - Level/title and whether it matches the user's experience (~3 years at Apple as
     Software Engineer, then Lead leading a 10-person team; ~4.5 years total).
   - Must-haves vs. nice-to-haves, each marked **strong / partial / gap** with the
     specific profile evidence.
   - Posted salary range (NYC law requires one; see below) and location policy
     (on-site / hybrid days / remote).
   - Top 3 points to lead with, and any gap to address.
   - Verdict: apply / apply with caveats / skip, in one line.
3. Add a row to `tracker.csv` with status `considering`.

### 2. Tailor the resume

Read [references/ai-screener-best-practices.md](references/ai-screener-best-practices.md)
first and run its pre-submit checklist on every tailored resume.

- The master resume is generated from `tools/resume-data.json`
  (`cd tools && node build-resume.js resume-data.json ../Resume both`). To tailor,
  copy it to `applications/<dir>/resume-data.json`, edit the copy, and build into
  `Tailored Resumes/Ryan_Foundoulis_Resume_{Company}_{YYYY-MM-DD}` in the format the
  posting prefers (PDF if it doesn't say). The builder reports the page count: it
  must be **one page**; cut words if it isn't. When the user changes the master,
  edit `tools/resume-data.json` and `profile.md` together and rebuild.
- Reorder and reword bullets toward the posting's language (if they say "distributed
  systems", "event-driven", "search", "APIs", use those words where truthful). Don't
  add claims.
- Lead bullets with impact and scale, then the how. Put the posting's key
  technologies in the Skills line first.
- Keep the master resume untouched unless the user asks to update it.

### 3. Cover letter / outreach

- Cover letters: under 250 words, three short paragraphs — why this company
  specifically (one concrete detail from the posting or their product), the 2–3 most
  relevant things the user has built, a plain close. No "I am writing to express my
  interest". Only write one if the application asks for it or the user wants one.
- Recruiter or engineer LinkedIn notes: under 300 characters for connection requests;
  under 120 words for messages. Name the role, one relevant credential, one ask.
- Referral asks: make it easy — include the role link and a 2-line blurb the referrer
  can paste.

### 4. Interview prep

Write `interview-prep.md` with:
- Company and team summary, what the product does, recent news if the user asks you
  to research it.
- Likely loop for that company type (see below).
- 5–6 behavioral stories in STAR form built from `profile.md` — good candidates from
  the Apple work: leading the 10-person team across 3 projects (leadership,
  prioritization, conflict), the zero-downtime three-phase index migration (planning, risk),
  building the search platform from scratch (ownership), outbox → Kafka incremental
  indexing (technical depth, trade-offs), taking the credentialing service to production (shipping
  end-to-end), standing up the org-wide MCP server (platform thinking, security), the Spring Boot upgrade and test gates (raising the bar).
- System-design topics that map to the user's real work: search/indexing, event-driven
  pipelines, GraphQL federation, auth/token exchange.
- Questions the user should ask them.

### 5. Tracker

The tracker is a Google Sheet (id in `tools/config.json`) mirrored to `tracker.csv`.
Columns and statuses are defined in
[references/daily-pipeline.md](references/daily-pipeline.md#tracker). Update both
whenever an application changes state (applied, interview scheduled, rejection, ...).

When asked "where am I" or for a review: summarize by status, list anything with no
activity for 14+ days as a follow-up candidate, and note the pipeline mix by company
type.

## NYC market notes

- **Pay transparency:** NYC law requires a good-faith salary range on postings for
  NYC-based roles (including remote roles that report to an NYC office). If a posting
  is missing one, note it. Use the range in `fit.md` and when the user discusses
  comp; remind them base ranges often exclude bonus and equity, which matter a lot at
  big tech and finance firms.
- **Company types and how they usually interview** — use as a starting point and
  check the specific company:
  - *Big tech NYC offices* (Google, Meta, Amazon, Microsoft, Apple, etc.): DS&A coding
    rounds, system design for mid-level and up, behavioral. Standardized leveling.
  - *Finance / trading / fintech* (banks, hedge funds, prop trading, payments): often
    heavier on CS fundamentals, Java/C++/Python depth, concurrency, sometimes
    probability or puzzles at trading firms. Comp skews to bonus.
  - *Media, adtech, e-commerce* (strong NYC presence): practical coding, API and data
    pipeline design. The user's media-asset search and Kafka/OpenSearch work is a
    direct fit here — lead with it.
  - *Startups* (Series A–C): take-homes or pair-programming, product sense, breadth.
    Equity terms vary a lot; ask about them.
- **Hybrid is the norm** in NYC; record the in-office days per role.
- Useful sources to suggest: company career pages, LinkedIn, Built In NYC,
  Wellfound (startups), Hacker News "Who's Hiring" (filter for NYC), eFinancialCareers
  (finance), and referrals — referrals outperform cold applies, so always ask whether
  the user knows someone there.

## Style

- Be direct about fit. A clear "skip, it's a staff role wanting 8+ years" beats a
  hedge.
- Keep chat replies short; put the work in the application folder files and link
  them.
