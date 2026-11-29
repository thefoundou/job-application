# Writing resumes for AI screeners: research notes and best practices

Researched 2026-11-28. Read this before tailoring a resume (workflow 2 in SKILL.md).
Everything here sits under the existing ground rules: never invent experience, keep
metrics exact, and no hidden text or keyword blocks.

## What actually screens a resume in 2026

A resume now passes through three readers, usually in this order:

1. **A parser** (every ATS). It turns the file into fields: name, contact, job titles,
   companies, start/end dates, skills, education. If it misreads the file, everything
   after it works from bad data.
2. **An AI matcher or LLM reviewer** (more and more employers). It scores the parsed
   resume against criteria the recruiter picks. This is a ranking aid; a human still
   decides. Examples:
   - **Greenhouse Talent Matching** (launched Feb 2026, used by many NYC startups). It
     pulls skills, job titles, years of experience, employment dates and company names,
     then compares them to recruiter-calibrated criteria at the occupation level.
     Skills match by term, and several terms can map to one skill, so repeating a
     keyword adds nothing. Recruiters see which skills and experience matched.
     Candidates who opt out get "Needs manual review".
   - **Workday + HiredScore**: grades candidates with a fit/gap analysis. Third-party
     testing reports that it weights *job title match* heavily, and that Workday's
     parser is the weakest at multi-column layouts.
   - **Ashby**: AI-assisted review checks each resume against recruiter-written
     criteria ("meets / does not meet") instead of ranking.
   - **Lever**: per-role scorecards that mix resume keywords and screening answers.
   - **Eightfold**: infers skills a candidate is "likely" to have from titles and
     employers, beyond the ones listed.
3. **A recruiter**, who skims the top of the page and the matched-skills highlights
   the tool shows them.

The practical takeaway: the matcher sees **structured fields plus plain-language
evidence**. It does not see layout, and it does not reward repetition.

## What the research says

| Finding | Source | What it means for us |
|---|---|---|
| LLM screeners change their decision when the *same* evidence is presented differently: 30–41% of pairwise decisions flipped across formats, even for the most accurate model tested. | Chen & Xiao 2026, *Competence-Preserving Resume Perturbations* (arXiv 2609.16517, under review) | Presentation matters even for an LLM. State each key fact plainly and in the posting's words; don't leave it for the reader to infer. |
| LLMs prefer resumes written by an LLM over equivalent human-written ones (67–82% of the time); candidates who used the evaluator's own model were 23–60% more likely to be shortlisted in simulation. | Xu, Li & Jiang 2025, *AI Self-preferencing in Algorithmic Hiring* (arXiv 2509.00462, preprint; figures change between versions) | Our Claude-assisted resumes are likely not hurt by AI screeners. The human reader is the risk, so keep the concrete, specific detail that generic AI prose lacks. |
| Tests of 12 LLMs on job–resume matching found gender and race bias had mostly faded in recent models, but a preference for particular schools and education levels remained. | Megagon Labs, NAACL 2025 Industry (arXiv 2503.19182) | Education gets weighed. Keep the UCLA degree and GPA visible; don't bury them. |
| About 1% of real resumes contain hidden prompt injections (white text, tiny fonts, text off the page), and the share is rising. Detectors now flag these with high precision. Duke's coverage notes some applicants inherited them from templates. | Zhang et al., USENIX Security 2026 (arXiv 2605.28999); ResumeShield (arXiv 2609.20188) | Hidden text is now an active fraud signal. Our builder makes clean files; never paste in text or templates from elsewhere without checking them. |
| Keyword-only ATS matching misses synonyms; newer systems match by meaning, but recruiter criteria are still written as terms. | Several 2025 papers; Greenhouse docs | Use the posting's exact term once, alongside our own wording ("event-driven (Kafka)"). Write out an acronym in full once. |
| Under NYC Local Law 144, employers using an automated decision tool on NYC candidates must give 10 business days' notice, say what it assesses, publish a bias audit and explain how to request an alternative process (though they don't have to provide one). | NYC DCWP rules and FAQ | Once the address is NYC, the notice on an application tells you what the tool scores. Read it and tailor to it. Opting out sends the resume to a human. |

Caveats: most "how ATS X parses" detail comes from vendors selling resume tools, so
treat it as directional. Vendors don't publish their scoring models. The two arXiv
results are preprints.

## Best practices (apply when tailoring)

### Structure: help the parser get the fields right
1. **One column, standard section headings** (Experience, Projects, Education,
   Skills). The builder already does this. Keep it that way: no tables, text boxes,
   icons or sidebars.
2. **Title and company where a parser expects them.** Matchers weight title match,
   so a title line should read exactly "Lead Software Engineer". Keep "(contract via
   Fincons Group)" with the company, never inside the title.
3. **Show each title change as its own dated line.** Years of experience and title
   progression are computed from dates. The Apple entry uses the builder's
   `positions` field: company line, then "Lead Software Engineer" and "Software
   Engineer" each with their own dates. Keep this in tailored copies.
4. **Consistent date format**: "Mon YYYY – Mon YYYY" or "Present" everywhere,
   including education ("Jun 2022").
5. **Plain characters in content.** Avoid "→" and other symbols in bullets; write
   "transactional outbox to Kafka". En dashes in dates and "·" separators are fine.
6. **Contact details in the body text**, not in a page header or footer (the builder
   does this already). Keep the location as "New York, NY". Location filters are
   common, and the relocation note is accurate and stops a "not local" rejection.
7. **PDF unless the posting says otherwise.** Greenhouse, Lever and Ashby handle PDF
   and DOCX equally well. For Workday, upload the DOCX if it's offered alongside PDF,
   and check the auto-filled fields after upload: if the parser got the work history
   wrong, fix those fields by hand before submitting.

### Content: write for a criteria checker
8. **Cover every must-have from the posting with a bullet in plain words**, once,
   using the posting's term. LLM reviewers check criteria such as "has built
   event-driven systems". A bullet that says so directly beats one the reader has to
   interpret. The Chen & Xiao flip rates are the reason.
9. **Use each skill once in context, plus once in Skills.** Repeating a term doesn't
   raise a Greenhouse score, but a skill that appears only in the Skills list is weak
   evidence for an LLM reviewer. The strongest signal is the skill used in a bullet.
10. **Use both the acronym and the full name once**: "Model Context Protocol (MCP)",
    "OpenID Connect (OIDC)", "Apache Kafka", "Amazon OpenSearch" *(only if it really is
    the AWS service; otherwise just "OpenSearch")*.
11. **Match the posting's seniority language** where it's true: "tech lead",
    "technical leadership", "owned architecture", "mentored". Title match carries a
    lot of weight, and the matcher maps titles to seniority.
12. **Quantify with real numbers only.** Scale words matched to the posting (rows,
    services, team size, systems unified) get credit as evidence. Ask Ryan for real
    figures (latency, QPS, users, incidents avoided) rather than estimating.
13. **Don't leave a role empty.** A role with no bullets adds years of experience but
    no skill evidence (DIRECTV, 18 months, currently has none).
14. **Summary = the posting's core match in 2 lines**: title, years, the 3–4
    technologies the posting stresses most, and work authorization. Many LLM reviewers
    give the top of the page the most weight.

### Integrity: things that now backfire
15. **No hidden text, white keywords, tiny fonts or "instructions to the AI".**
    Detectors flag these, and getting flagged gets an application rejected and can
    get a candidate blacklisted. (Already a ground rule; now there's evidence for it.)
16. **Don't over-polish into generic AI prose.** AI screeners won't penalize it, but
    the human who reads it next will. Keep the specific nouns: nested deliverable
    search, split/join index layout, per-asset updates.
17. **The application form gets scored too.** Screening answers feed the Lever/Ashby
    criteria. Answer knock-out questions (authorization, location, start date)
    consistently with the resume.

## Pre-submit checklist (tailored resume)

- [ ] Every must-have in `fit.md` marked strong/partial has a bullet that names it in
      the posting's words.
- [ ] Top 5 posting technologies appear in Skills first and in at least one bullet.
- [ ] Title field reads exactly as the role's real title; company and contract note
      sit next to the company.
- [ ] Dates are consistent; each title change has its own line.
- [ ] No symbols like "→" in bullets; nothing invisible; one page.
- [ ] Workday application: auto-filled fields checked after upload.
- [ ] NYC AEDT notice on the application (if any) read, and what it assesses noted in
      `fit.md`.

## Sources

- Chen & Xiao, *Competence-Preserving Resume Perturbations Expose Presentation Sensitivity in LLM Screening*, arXiv 2609.16517 — https://arxiv.org/abs/2609.16517
- Xu, Li & Jiang, *AI Self-preferencing in Algorithmic Hiring*, arXiv 2509.00462 — https://arxiv.org/abs/2509.00462 (UMD Smith coverage: https://www.rhsmith.umd.edu/news/ai-hiring-tools-may-favor-their-own-work-smith-study-finds)
- *Evaluating Bias in LLMs for Job-Resume Matching*, NAACL 2025 Industry — https://aclanthology.org/2025.naacl-industry.55.pdf
- *Measuring Validity in LLM-based Resume Screening*, arXiv 2602.18550 — https://arxiv.org/pdf/2602.18550
- Zhang et al., *Measuring Real-World Prompt Injection Attacks in LLM-based Resume Screening*, USENIX Security 2026 — https://www.usenix.org/conference/usenixsecurity26/presentation/zhang-mohan ; Duke summary: https://pratt.duke.edu/news/thwarting-prompt-injection/
- ResumeShield, arXiv 2609.20188 — https://arxiv.org/pdf/2609.20188
- *Resume Screening as a Case Study of Adversarial Vulnerabilities*, arXiv 2512.20164 — https://arxiv.org/pdf/2512.20164
- Greenhouse Talent Matching docs — https://support.greenhouse.io/hc/en-us/articles/41396009937307-Talent-Matching ; data processing FAQ: https://support.greenhouse.io/hc/en-us/articles/41131616864283-Talent-Matching-Data-Processing-FAQ
- Workday HiredScore grading — https://blog.workday.com/en-us/screen-candidates-50-faster-workday-recruiting.html
- Eightfold skills inference — https://eightfold.ai/blog/5-ways-eightfold-turbo-charges-sourcing-and-screening-with-workday-part-1-of-4/
- ATS parsing comparisons (vendor blogs, directional only): https://www.jobscan.co/blog/can-ats-detect-ai-resume/ , https://www.usefursa.com/blog/greenhouse-vs-lever-vs-ashby-ats-guide , https://resuai.co/blog/how-modern-ats-parsers-actually-work
- NYC Local Law 144 / DCWP AEDT FAQ — https://www.nyc.gov/assets/dca/downloads/pdf/about/DCWP-AEDT-FAQ.pdf ; rule: https://rules.cityofnewyork.us/rule/automated-employment-decision-tools/
