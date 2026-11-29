# Daily pipeline (Phase 2: the Job Radar app finds, Claude prepares)

All paths are relative to the root of the private repo **thefoundou/job-application**
(locally `/Users/ryanfoundoulis/Documents/Documents/Job Application`; in a cloud routine,
the checkout). Dates in file names are `YYYY-MM-DD` (local). `{Company}` in file names is the company
name with spaces and punctuation replaced by `_` (e.g. `Cockroach_Labs`).

## Who does what

- **Job Radar app** (https://job-radar.ryanfoundoulis.workers.dev, code in
  `../job-radar`, Cloudflare Workers): scans the 43 job boards every morning, scores
  postings with rules, sends Ryan's phone notification, and is the **source of truth for
  job status**. Ryan reviews matches there and taps **Prepare** (status `flagged`) or
  **Skip**. Claude never scans boards or refreshes dashboards anymore.
- **Claude (cloud routine "Job Radar prep"):** runs when Ryan taps **Prepare now** in the
  app and every day at 6 AM; prepares packages only for `flagged` jobs, marks them
  `ready_to_submit` in the app, and pushes the files to the repo.
- **Claude (live session):** submits, with Ryan's yes for each application, and marks
  them `applied` in the app.

The old `tools/fetch-jobs.js` scan and the "NYC Job Radar" artifact dashboard are retired;
don't run or refresh them.

## Keeping the repo in sync

Prep runs in a Claude cloud routine ("Job Radar prep"), started by the app's **Prepare
now** button or its daily 6 AM schedule; it commits and pushes everything it makes.
- Any session, local or cloud, starts with `git pull --rebase` and ends by committing
  and pushing its changes (`git add -A && git commit -m "<what>" && git push`).
- Locally, pull before submitting so the tailored files are on the Mac.

## Talking to the app

`tools/radar-api.sh METHOD PATH [JSON]` (Cloudflare Access service token from the
`CF_ACCESS_CLIENT_ID` / `CF_ACCESS_CLIENT_SECRET` environment variables in the cloud, or
`~/.config/job-radar/credentials` on the Mac; never print or copy the credentials):
- `GET '/api/jobs?status=flagged&open=all&limit=50'` → `{total, jobs:[...]}` sorted by score
- `GET '/api/jobs/<id>'` → one job including `description` (plain text), `url`, `comp_text`,
  `score`, `score_reasons`, `notes`
- `PATCH '/api/jobs/<id>' '<json>'` → fields: `status` (`new flagged skipped needs_input ready_to_submit
  applied recruiter_screen technical onsite offer rejected withdrawn ghosted`), `notes`,
  `next_step`, `resume_file`, `cover_letter_file`, `applied_on` (YYYY-MM-DD),
  `interview_at` (ISO date-time)
- `GET /api/summary` → counts
- `GET '/api/companies/<Company>'` → `linkedin_url`, `office_address`, `office_note`, `contacts`,
  `contacts_updated_at`, `pin` (`precise: false` means no office address on file)
- `PATCH '/api/companies/<Company>' '<json>'` → fields: `linkedin_url`
  (`https://www.linkedin.com/company/<slug>/`), `website`, `office_address` (the NYC office,
  geocoded by the app), `office_note` (source / caveats, ≤300 chars), `contacts` (replaces
  the list; up to 10 of `{name, title, url, location?, note?}`, `url` must be a
  `https://www.linkedin.com/in/...` profile). `<Company>` is the job's `company` exactly.

- `GET /api/study/due?limit=2` → companies whose interview research is due;
  `PUT '/api/study/<Company>' '<json>'` saves research + study plan. See
  [interview-research.md](interview-research.md).

If the helper exits with code 2 (no credentials) or the app returns 401/403, stop and
report "Job Radar API unreachable: <reason>" — don't fall back to scanning.

## Stage 1 — Get the work

`tools/radar-api.sh GET '/api/jobs?status=flagged&open=all&limit=50'` and
`tools/radar-api.sh GET '/api/study/due?limit=2'`. If both totals are 0, write nothing and
finish with one line: "Nothing flagged and no interview research due." (This is the
common case and should cost almost nothing.) If only research is due, skip to Stage 6.

**Cap: prepare at most 5 per run**, highest score first. Leave the rest flagged; they
are picked up next run.

## Stage 2 — Check each flagged job

`GET /api/jobs/<id>`. Use its `description`; if it's empty or "(description
unavailable)", read the posting at `url` (WebFetch / web-fetch agent; for Greenhouse also
`https://boards-api.greenhouse.io/v1/boards/<slug>/jobs/<id>?questions=true`, which shows
the form questions and whether a cover letter is accepted).

Ryan already chose these jobs, so don't second-guess fit. Only skip on a hard blocker
(posting closed, people-manager role, requires sponsorship-incompatible clearance): then
`PATCH {"status":"skipped","notes":"Skipped by Claude: <reason>"}` and mention it in the summary.

**Writing-prompt / no-AI check (SKILL.md rule):** read the full posting and the form's
questions (Greenhouse: `?questions=true`; Ashby/Lever: the application page). If any
question is a writing prompt, if the posting or form has no-AI language, or if an
exercise or assessment is required, the job is **`needs_input`**. Prepare the tailored
resume only. Don't draft any answers, and don't write a cover letter if there is no-AI
language. List the exact prompts in `application.md` under "For Ryan to answer himself",
then `PATCH {"status":"needs_input","resume_file":"...","next_step":"Write: <prompts> —
then submit yourself"}`.

## Stage 3 — Prepare the package (per job)

1. Folder `applications/<company>-<role-slug>/` with `posting.md` (URL, date, full
   description) and a short `fit.md` (must-haves strong/partial/gap, pay vs. $200K,
   remote-before-March, things to flag).
2. **Tailored resume:** copy `tools/resume-data.json` into the folder and edit the copy:
   summary echoing the posting's title and top 2–3 needs; reorder and reword Apple
   bullets in the posting's own terms where true; Skills lines with the posting's named
   technologies first; never add a technology Ryan hasn't used (check `profile.md`); keep
   every number exact and "Apple (contract via Fincons Group)". Build:
   `node tools/build-resume.js applications/<dir>/resume-data.json "Tailored Resumes/Ryan_Foundoulis_Resume_{Company}_{date}" pdf`
   (`docx` if the form asks for Word). Must print 1 page; cut words if not. The builders
   need Chrome/Chromium: in the cloud, if none is installed, run
   `npx -y @puppeteer/browsers install chrome-headless-shell@stable --path /tmp/chrome`
   and set `CHROME` to the `chrome-headless-shell` binary it prints. Run `npm ci` in
   `tools/` first if `tools/node_modules` is missing.
3. **Cover letter ("CV")** only if the form accepts one: `letter.json` (fields at the top
   of `tools/build-cover-letter.js`; under 250 words, 3 short paragraphs, mention the March
   2027 NYC move and remote-until-then where relevant) built to
   `Tailored CVs/Ryan_Foundoulis_CV_{Company}_{date}`.
4. **application.md:** every form question with the prepared answer. Standard answers:
   name Ryan Foundoulis; location Los Angeles, CA (relocating to New York City March 2027,
   can start remotely earlier); authorized to work in the US — yes; sponsorship — no;
   pronouns he/him only where required; LinkedIn/GitHub from `tools/resume-data.json`;
   SMS/WhatsApp consent — no. Salary expectation: "open / per posted range" unless Ryan
   gave a number. EEO/demographic: leave blank. Flag anything you can't answer.
5. **Update the app:** `PATCH {"status":"ready_to_submit","resume_file":"<file name>",
   "cover_letter_file":"<file name or empty>","next_step":"Submit in a live session",
   "notes":"<verdict + anything Ryan must answer before submitting>"}`.
6. **Company profile** (once per company, skip if already filled): `GET
   '/api/companies/<Company>'`. If `linkedin_url` is null, find the company's LinkedIn page
   (web search `site:linkedin.com/company <Company>`) and confirm it's the right company.
   If `pin.precise` is false, find the **NYC** office street address (company site,
   careers/contact page, or recent commercial lease reports; prefer the newest) and put
   the source in `office_note`. If `contacts` is empty or `contacts_updated_at` is over 60
   days old, find **3–5 people** via web search (e.g. `site:linkedin.com/in "<Company>"
   "staff engineer" New York`): only people whose public headline or snippet says they
   **currently** work at the company as a Senior, Staff, Principal or Lead engineer, or an
   engineering manager — prefer NYC and the posting's team or stack. Skip anyone whose
   snippet shows a different current employer, and don't open or scrape LinkedIn pages
   themselves. Use `note` for why they're relevant (e.g. "Payments team, NYC"). PATCH what
   you found; never invent a URL. Don't message anyone — Ryan reaches out himself.
7. **Tracker:** add/update the row in `tracker.csv` and, if the Google Sheets connector
   is available, the Google Sheet (id in `tools/config.json`), status `ready_to_submit`.

## Stage 4 — Submit (only in a live session, never unattended)

Never submit a `needs_input` job. Before clicking Submit on any form, recheck it live
for writing prompts or no-AI language that prep missed. If you find either, stop,
leave that field blank, set the job to `needs_input`, and tell Ryan.

When Ryan asks to submit: list `ready_to_submit` jobs from the app, confirm which ones,
then for each: open the form in Chrome (Claude in Chrome), fill it from `application.md`,
upload the files, and click Submit only after Ryan's yes for **that** application (his
message naming it counts). Stop for accounts, logins, CAPTCHAs and assessments. Afterwards:
`PATCH {"status":"applied","applied_on":"<date>","next_step":"Follow up <date+14> if no reply"}`,
save `confirmation.md` in the folder, and update `tracker.csv` and the Google Sheet.

## Stage 6 — Interview research (after preparing, every run)

Follow [interview-research.md](interview-research.md) for up to **2** companies from
`/api/study/due`: research reported interview questions, build the study plan, save
`interview-prep/<slug>/study.json`, and PUT it to the app.

## Stage 5 — Summary

Finish the run with 2–4 lines: how many flagged, which were prepared (company — role —
files), anything Ryan must answer before submitting, anything skipped and why, and which
companies got study plans (and whether Glassdoor was readable).

## Recording news

When Ryan reports news ("recruiter call with Ramp Tuesday 2pm", "Affirm rejected"),
PATCH the job in the app (`status`, `interview_at`, `next_step`, `notes`) and mirror it in
`tracker.csv` and the Google Sheet.

## Tracker columns (tracker.csv and the Google Sheet)

`date_found, company, role, link, location, salary_range, fit_verdict, status,
date_applied, resume_file, cover_letter_file, other_submitted, referral,
interview_stage, interview_datetime, interviewer, next_step, last_update, notes`
