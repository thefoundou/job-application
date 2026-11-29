# Mail review (application inbox)

Applications go to a dedicated Gmail inbox (rfoundoulis@gmail.com). The Job Radar Worker reads it
every 5 minutes with plain rules and already handles the clear cases on its own: rejections close the
job, confirmations mark it applied, interview / assessment / offer emails move the status forward,
set the next step, and push a notification to Ryan's phone; obvious junk is archived.

Claude only reads what the rules left **pending**. Don't re-read or second-guess handled emails.

## When this runs

- The "Job Radar mail review" cloud routine, started by the Worker's webhook when pending emails
  exist (at most every 2 hours, not in quiet hours) or by the **Ask Claude to read these** button.
- Or when Ryan asks in a session ("check my application email", "what came in?").

## Steps

1. Get the queue (bodies included):
   `tools/radar-api.sh GET '/api/emails?review=pending&body=1&limit=20'`
   Each row has `kind` (the rules' guess), `confidence`, `company`, `job_id` (null if unsure),
   `links`, `action` (what the Worker already did) and `review_reason` (why it needs a look).
2. For each email, decide what it is and which application it belongs to. If `job_id` is null, find
   the job: `tools/radar-api.sh GET '/api/jobs?status=active&open=all&q=<company>'` (also try
   `status=ready_to_submit,needs_input,rejected,ghosted`). Match on the role title in the email.
3. Update the job with `PATCH /api/jobs/<id>` — only what the email supports:
   - Rejection → `{"status":"rejected","next_step":""}`.
   - Interview scheduling → `status` forward only (`recruiter_screen` → `technical` → `onsite`),
     `next_step` saying exactly what Ryan must do and by when (e.g. "Pick a slot by Dec 3: <link>"),
     `interview_at` (ISO with the time zone the email gives) once a time is confirmed,
     and append to `notes`: interviewer names/titles, format, length, platform, what to prepare.
   - Assessment → `status: technical`, `next_step` with the link and deadline.
   - Offer → `status: offer`, notes with the numbers and deadline.
   Never move a status backwards and never overwrite `notes`; read the job first and append.
4. Close the email: `PATCH /api/emails/<id>` with
   `{"review":"done","review_note":"<one line: what it was and what you changed>"}`; add
   `"job_id":"<id>"` if you matched it, and `"kind":"<kind>"` if the rules guessed wrong
   (`rejection | received | interview | assessment | offer | next_steps | verification | junk | other`).
   An email that isn't about an application: `{"review":"done","kind":"other","review_note":"not job-related"}`.
5. Update `tracker.csv` (and the Google Sheet) per [daily-pipeline.md](daily-pipeline.md#tracker)
   for any status change, then commit and push.

## Limits (for now)

- **Don't reply, schedule, accept or decline anything.** No sending mail, no booking slots, no
  calendar invites. Put the action in `next_step` for Ryan. (Managing mail and scheduling is a
  planned later phase; Ryan will say when.)
- Don't touch the Gmail inbox directly; the Worker owns labels and junk.
- Verification codes are never forwarded or written anywhere.
- Unsure? Leave the job as is, close the email with a `review_note` that says what's unclear, and
  mention it in the run summary so Ryan sees it.

## Summary

End with a short list: one line per email (company — what it was — what changed), plus anything
Ryan needs to do, soonest deadline first.
