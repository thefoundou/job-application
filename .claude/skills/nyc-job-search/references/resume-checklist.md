# Tailoring checklist (AI screeners + humans)

Distilled from the 2026-11-28 research (full notes, findings and sources:
`archive/research/ai-screener-best-practices.md`; you don't need to read them to tailor).

## How to tailor

1. `node tools/scaffold-job.js <job-id>` already copied `tools/resume-data.json` into the
   job folder. Edit that copy only.
2. **Summary (2 lines):** the posting's title and level, years, the 3–4 technologies it
   stresses most, work authorization, and the NYC move. The top of the page carries the
   most weight.
3. **Bullets:** reorder and reword the Apple bullets in the posting's own terms where
   they're true. Lead with impact and scale, then the how. Cover every must-have that
   `fit.md` marks strong or partial with one bullet that names it plainly, once.
4. **Skills:** the posting's named technologies go first, and only ones Ryan has used
   (check `profile.md`). Each key skill should appear in a bullet too. A skill listed only
   under Skills is weak evidence.
5. Use the acronym and the full name once, e.g. "Model Context Protocol (MCP)" or
   "Apache Kafka". Write "OpenSearch", not "Amazon OpenSearch", unless it really is the
   AWS service.
6. Match seniority language where it's true: "tech lead", "owned architecture",
   "mentored".
7. Build: `node tools/build-resume.js applications/<dir>/resume-data.json
   "Tailored Resumes/Ryan_Foundoulis_Resume_{Company}_{date}" pdf`. Use `docx` if the form
   asks for Word, or for Workday when it's offered. It must print **1 page**; cut words if
   it doesn't.

## Never

- Hidden or white text, tiny fonts, keyword blocks, or "instructions to the AI". These
  get flagged as fraud.
- Inflated or rounded-up numbers. Use only real figures, and ask Ryan for missing ones.
- Symbols like "→" in bullets. Write "transactional outbox to Kafka".
- Generic AI prose. Keep the specific nouns (nested deliverable search, split/join index
  layout, per-asset updates).
- Changing the layout. The builder's one column, standard headings, dated title lines and
  contact details in the body are deliberate.

## Before you mark it ready

- [ ] Every strong or partial must-have has a bullet in the posting's words.
- [ ] The top 5 posting technologies are first in Skills and appear in at least one
      bullet.
- [ ] The title lines read exactly "Lead Software Engineer" / "Software Engineer", and the
      contract note sits with the company.
- [ ] One page, consistent "Mon YYYY" dates, and the UCLA degree visible.
- [ ] Form answers (authorization, location, start date) agree with the resume.
- [ ] A Workday form gets its auto-filled fields checked after upload. If there's an NYC
      AEDT notice, note what it assesses in `fit.md`.
