# Live-session workflows

For tasks outside the prep pipeline: a posting Ryan pastes, cover letters, outreach,
interview stories, tracker reviews. The ground rules in SKILL.md always apply.

## Folder layout

```
Job Application/
├── Resume.docx / Resume.pdf     # master resume, built from tools/resume-data.json
├── profile.md                   # source of truth for facts
├── tracker.csv                  # generated from the app by tools/export-tracker.js
├── study-plan.md                # general interview study plan (9 hrs/week)
├── Tailored Resumes/            # Ryan_Foundoulis_Resume_{Company}_{YYYY-MM-DD}.pdf|docx
├── Tailored CVs/                # Ryan_Foundoulis_CV_{Company}_{YYYY-MM-DD}.pdf|docx (cover letters)
├── interview-prep/<slug>/       # study.json per company
├── tools/
│   ├── resume-data.json         # master resume content (edit this, then rebuild)
│   ├── build-resume.js          # node build-resume.js <data.json> <out-base> [docx|pdf|both]
│   ├── build-cover-letter.js    # node build-cover-letter.js <letter.json> <out-base> [docx|pdf|both]
│   ├── scaffold-job.js          # app job → folder with posting/fit/application drafts
│   ├── export-tracker.js        # app → tracker.csv
│   ├── radar-api.sh             # Job Radar API (service token in ~/.config/job-radar)
│   └── cloud-setup.sh           # routine environment setup (npm ci + headless Chrome)
└── applications/<company>-<role-slug>/
    posting.md  fit.md  resume-data.json  letter.json  application.md  confirmation.md
```

## 1. A pasted posting: "should I apply?"

If the job is in Job Radar, use `node tools/scaffold-job.js <job-id>`. Otherwise save
`posting.md` (URL, date, full text) yourself. Then write a short `fit.md`:
- Level and whether it fits (about 4.5 years total; tech lead since Jan 2025).
- Must-haves marked **strong / partial / gap**, each with its profile evidence.
- Pay range vs. $200K (NYC law requires a range; note it if one is missing), and the
  location policy.
- The top 3 points to lead with, plus any gap.
- A one-line verdict: apply / apply with caveats / skip.

## 2. Tailoring

Follow [resume-checklist.md](resume-checklist.md). Master rebuild:
`cd tools && node build-resume.js resume-data.json ../Resume both`. When Ryan changes a
fact, edit `tools/resume-data.json` and `profile.md` together. Don't touch the master
otherwise.

## 3. Cover letter and outreach

- **Cover letter:** only when the form accepts one (and has no no-AI language) or Ryan
  asks. Under 250 words in three
  short paragraphs: why this company (one concrete detail), the 2–3 most relevant things
  he built, and a plain close. Mention the March 2027 move. Never open with "I am writing
  to express my interest". Fields are listed at the top of `tools/build-cover-letter.js`.
- **LinkedIn notes:** under 300 characters for connection requests, under 120 words for
  messages. Name the role, one credential and one ask.
- **Referral asks:** include the role link and a 2-line blurb the referrer can paste.
  Referrals beat cold applies, so ask whether Ryan knows someone there.

## 4. Interview prep

Company-specific research goes in the Study tab ([interview-research.md](interview-research.md)).
For stories, use `study-plan.md` stories 1–8. Good Apple sources:
- leading the 10-person team across 3 projects
- the zero-downtime three-phase index migration
- building the search platform from scratch
- outbox → Kafka incremental indexing
- taking the credentialing service to production
- the org-wide MCP server
- the Spring Boot upgrade and test gates

System design maps to his real work: search and indexing, event-driven pipelines, GraphQL
federation, auth and token exchange.

## 5. Tracker review ("where am I?")

Run `node tools/export-tracker.js`, then summarize by status. List anything with no
activity for 14+ days as a follow-up candidate, and note the mix of company types.

## NYC market notes

- **Pay transparency:** NYC postings must show a good-faith range. Base often excludes
  bonus and equity.
- **How they usually interview:**
  - *Big tech:* DS&A coding, system design, behavioral.
  - *Finance and fintech:* CS fundamentals, Java/C++ depth, concurrency. Comp skews to
    bonus.
  - *Media, adtech and e-commerce:* practical coding, API and pipeline design. Lead with
    the search and Kafka work.
  - *Startups (Series A–C):* take-homes or pairing, product sense. Ask about equity
    terms.
- **Hybrid is the norm:** record in-office days.
- **Sources:** career pages, LinkedIn, Built In NYC, Wellfound, HN "Who's Hiring",
  eFinancialCareers.
