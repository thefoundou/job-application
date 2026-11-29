---
name: nyc-job-search
description: Job-search workflow for software engineering roles in New York City, run from this Job Application folder. Use whenever the user shares a job posting or link, asks to tailor the resume, write a cover letter or outreach note, prep for an interview, log or review applications, or asks about targeting NYC companies. Triggers on "apply", "job posting", "tailor", "cover letter", "recruiter", "interview", "tracker", "NYC", or a company name in a hiring context.
---

# NYC Software Engineering Job Search

Ryan Foundoulis is a Lead Software Engineer on Apple's Media & Entertainment Services
Engineering team since Dec 2023 (contract via Fincons Group). He's applying for senior and
lead software engineering roles in New York City. Facts come only from `profile.md` and
`tools/resume-data.json`.

The **Job Radar app** (https://job-radar.ryanfoundoulis.workers.dev, repo `../job-radar`)
finds jobs, checks application forms and tracks status. Claude prepares and submits only
what Ryan flags there. **Read only the reference file the task needs:**

| Task | Read |
|---|---|
| Preparing flagged jobs, submitting, recording news, the tracker | [references/daily-pipeline.md](references/daily-pipeline.md) |
| Tailoring a resume | [references/resume-checklist.md](references/resume-checklist.md) |
| A pasted posting, cover letters, outreach, interview stories, NYC market notes, folder layout | [references/workflows.md](references/workflows.md) |
| Interview research and study plans (Study tab) | [references/interview-research.md](references/interview-research.md) |
| Application email the rules left pending | [references/mail-review.md](references/mail-review.md) |

## Search criteria

- **Relocation:** moving to NYC in March 2027. Can start right away if remote work is
  allowed until then. Flag whether a posting allows that.
- **Work authorization:** fully authorized, no sponsorship. Answer "no" to sponsorship
  questions.
- **Comp:** the target is over $200k. For startups a lower base is fine when equity makes
  up for it, so note the equity question rather than skipping.
- **Office:** up to 5 days a week in the office is fine. It's never a reason to skip.
- **Company type:** open to most, leans toward startups and small teams.

## Ground rules

- **Apple framing:** "Apple (contract via Fincons Group)". "Lead Software Engineer" and
  "Software Engineer" go on separate dated lines under it (`positions` in
  resume-data.json). Never present Ryan as a direct Apple employee, because background
  checks verify the employer of record. In interviews and outreach: "I've spent the last
  three years on Apple's Media & Entertainment Services engineering team, working through
  Fincons."
- **Leadership:** since Jan 2025 he's been **tech lead** (not a people manager) of a
  10-person team across 3 projects. He owns architecture and execution, and he still codes.
  Target senior, lead and staff IC roles, not EM roles. Senior, lead or staff postings are
  reachable. Mid-level roles may come in under $200k.
- **Never invent experience.** Every claim must trace back to `profile.md`,
  `Resume.docx` or something Ryan said in chat. Call out a gap rather than covering it.
  Keep metrics exact.
- **Confidentiality:** never use Apple internal system names (Circa, IdMS, A3, Aluminum
  or others). Describe systems by what they do.
- **Submitting needs Ryan's yes, every time**, for each application, in a live session.
  Never submit from a scheduled run. Never create job-site accounts. Never answer EEO or
  demographic questions. Draft messages and emails, and Ryan sends them.
- **"Your own words" applications (Ryan's rule).** Claude doesn't draft answers for these,
  answer them, or submit them, and the job goes to `needs_input`. That applies when there
  is any of:
  1. a **writing prompt**: any free-text question asking for motivation, opinions,
     experience or reasoning, at any length. Short factual fields are fine.
  2. **no-AI language** anywhere ("own words", "unassisted", "AI-generated responses will
     be disqualified" and similar). Then also don't attach a Claude-written cover letter.
  3. a required **exercise or assessment**.

  The tailored resume is still fine. When unsure, treat a field as a writing prompt. The
  app's form check (`form` on each job) flags these, but recheck the live form before any
  submit.
- **Tailoring is truthful keyword alignment.** Mirror the posting's wording for things
  Ryan has done. Never add tools he hasn't used, and never add hidden text or keyword
  blocks.

## Budget habits

- Use the app's data and the scripts (`tools/scaffold-job.js`, `tools/export-tracker.js`,
  the builders) instead of fetching pages or editing files by hand.
- Don't re-read files you've already read in this session. Read reference files only when
  the task needs them.
- In a browser, read the page as text and fill forms by reference. Take screenshots only
  to check an upload or the final form.

## Style

Be direct about fit: "skip, it's a staff role wanting 8+ years" beats a hedge. Keep chat
replies short; put the work in files and link them.
