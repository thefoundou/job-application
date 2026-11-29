# Daily pipeline: the Job Radar app finds and checks, Claude tailors

Paths are relative to the root of the private repo **thefoundou/job-application** (locally
`/Users/ryanfoundoulis/Documents/Documents/Job Application`). Dates are local `YYYY-MM-DD`.

## Who does what

- **Job Radar app** (`../job-radar`, Cloudflare Workers) is the **source of truth for job
  status**. It:
  - scans the boards hourly and scores postings
  - checks each flagged job's **application form** (Greenhouse, Ashby and Lever APIs) for
    writing prompts, no-AI language, exercises and a cover-letter field
  - reads application email
  - calls the prep routine at 6 AM, **only when a job is flagged or research is due**, and
    when Ryan taps **Prepare now** or **Research now**
- **Scripts** do the mechanical work: `tools/scaffold-job.js` writes the job folder and the
  form answers, the builders make the PDFs, and `tools/export-tracker.js` rebuilds
  `tracker.csv`.
- **Claude, in the cloud routine "Job Radar prep"**: tailors resumes, writes `fit.md`,
  fills the answers the script left as TODO, and sets the status.
- **Claude, in a live session**: submits, with Ryan's yes for each application.

## Sync

Start with `git pull --rebase`. End with `git add -A && git commit -m "<what>" && git push`.
Locally, pull before submitting.

## Talking to the app

Use `bash tools/radar-api.sh METHOD PATH [JSON]`. Credentials come from env vars in the
cloud, or `~/.config/job-radar/credentials` on the Mac. Never print them. If it exits 2
or returns 401 or 403, stop and report "Job Radar API unreachable: <reason>".

| Call | Returns / accepts |
|---|---|
| `GET '/api/prep/queue?limit=5'` | `{flagged_total, jobs:[{id, company, title, location, url, comp_*, score, score_reasons, notes, description, form, company_info}], study_due, study_companies}` |
| `GET '/api/jobs/<id>'` | one job, including `description`, `form` and `company_info` |
| `POST '/api/jobs/<id>/form'` | rechecks the application form and returns it |
| `PATCH '/api/jobs/<id>' '<json>'` | fields: `status`, `notes`, `next_step`, `resume_file`, `cover_letter_file`, `applied_on`, `interview_at` |
| `GET '/api/jobs?status=a,b&open=all&q=<text>'` | list (no description) |
| `PATCH '/api/companies/<Company>' '<json>'` | `linkedin_url`, `website`, `office_address`, `office_note` (≤300 chars), `contacts` |
| `GET '/api/study/due?limit=2'`, `PUT '/api/study/<Company>'` | see [interview-research.md](interview-research.md) |

Statuses: `new flagged skipped needs_input ready_to_submit applied recruiter_screen
technical onsite offer rejected withdrawn ghosted`.

`form` is `{verdict: ok|needs_input, prompts[], catchall[], no_ai[], exercise[],
cover_letter: required|optional|none, fields[{label, kind, required}]}`, or
`{error}` if the board couldn't be read.

## Stage 1: Get the work (one call)

Run `node tools/scaffold-job.js --queue 5`. The first line it prints is
`{flagged_total, study_due, study_companies}`.
- Both are 0: finish with "Nothing flagged and no interview research due." Read nothing
  else.
- Only research is due: go to Stage 4.

After that line, the script prints one line per job (top 5 by score) and has already
written:
- `applications/<dir>/posting.md`
- `fit.md` with the pay, location, score and form facts filled in
- a `resume-data.json` copy
- `application.md` with every form field, standard answers filled in, `TODO` for the rest,
  and a "For Ryan to answer himself" section when the form needs one

Each job's line gives `dir`, `resume_out`, `letter_out`, `verdict`, `prompts`,
`todo_fields` and `company_info_missing`. Existing files are never overwritten. Don't read
`posting.md` back unless you need the description to tailor.

## Stage 2: Per job

Skip on a hard blocker only: the posting is closed, it's a people-manager role, or it
needs a clearance he can't get. Ryan chose these jobs, so don't second-guess fit. To skip,
`PATCH {"status":"skipped","notes":"Skipped by Claude: <reason>"}`.

1. **Form verdict.** If `verdict` is `unchecked`, or the form says `error`, run `POST
   /api/jobs/<id>/form` once. If it still fails, read the application page and apply the
   SKILL.md rule yourself.
2. **`fit.md`:** fill the TODO headings in a few lines: must-haves marked strong / partial
   / gap with evidence, what to lead with, and a one-line verdict.
3. **Tailored resume:** follow [resume-checklist.md](resume-checklist.md). Edit
   `<dir>/resume-data.json`, then build:
   `node tools/build-resume.js <dir>/resume-data.json "<resume_out>" pdf`. It must print
   1 page. Use `docx` if the form asks for Word.
4. **Cover letter:** only when `letter_out` isn't null (the form accepts one and has no
   no-AI language). See
   [workflows.md](workflows.md#3-cover-letter-and-outreach). Build:
   `node tools/build-cover-letter.js <dir>/letter.json "<letter_out>" pdf`.
5. **`application.md`:** replace each `TODO` with an answer from `profile.md`. Use "Ryan
   to choose" for selects you can't answer truthfully. Never answer a prompt that's
   listed under "For Ryan to answer himself".
6. **Update the app:**
   - `verdict` is `ok`:
     `PATCH {"status":"ready_to_submit","resume_file":"<file>","cover_letter_file":"<file or empty>","next_step":"Submit in a live session","notes":"<verdict + anything Ryan must answer>"}`
   - `verdict` is `needs_input`:
     `PATCH {"status":"needs_input","resume_file":"<file>","next_step":"Write: <prompts> — then submit yourself"}`
7. **Company profile:** once per company, using `company_info` from the queue.
   - If `linkedin_url` is null: one web search, `site:linkedin.com/company <Company>`.
   - If `pin.precise` is false: find the NYC street address from the company site, and
     put the source in `office_note`.
   - If `contacts` is empty or `contacts_updated_at` is over 60 days old: find 3–5 current
     Senior, Staff, Principal or Lead engineers, or engineering managers, by web search
     (e.g. `site:linkedin.com/in "<Company>" "staff engineer" New York`). Only include
     people whose public snippet says they currently work there. Prefer NYC and the
     posting's team, and use `note` for why each is relevant. Don't open or scrape
     LinkedIn pages.
   - PATCH what you found. Never invent a URL, and never message anyone.

## Stage 3: Tracker

Run `node tools/export-tracker.js` once at the end. It rebuilds `tracker.csv` from the
app. Don't edit the CSV by hand. If a Google Sheets connector is available, mirror the
same rows to the Sheet (id in `tools/config.json`).

## Stage 4: Interview research

Follow [interview-research.md](interview-research.md) for up to **2** companies from
`study_companies`.

## Stage 5: Summary

Finish in 2–4 lines:
- which jobs were prepared (company — role — files — status)
- what Ryan must answer
- what was skipped and why
- which companies got study plans, and whether Glassdoor was readable

## Submitting (live session only, never unattended)

1. `GET '/api/jobs?status=ready_to_submit&open=all'`, and confirm with Ryan which ones.
2. For each, open the form in Claude in Chrome.
3. **Recheck the live form** for writing prompts or no-AI language. If you find either,
   stop, set `needs_input` and tell Ryan.
4. Fill the form from `application.md`. Read it with `get_page_text`/`find`, fill with
   `form_input` by ref, and batch the steps. Screenshot only to check the uploaded file
   and the final form before Submit.
5. Upload the files.
6. Click Submit only after Ryan's yes for **that** application.
7. Stop for accounts, logins, CAPTCHAs and assessments. Never submit a `needs_input` job.
8. Afterwards:
   - `PATCH {"status":"applied","applied_on":"<date>","next_step":"Follow up <date+14> if no reply"}`
   - write `confirmation.md` in the folder
   - run `node tools/export-tracker.js`

## Recording news

When Ryan reports news, PATCH the job (`status`, `interview_at`, `next_step`, and append
to `notes`), then run `node tools/export-tracker.js`.
