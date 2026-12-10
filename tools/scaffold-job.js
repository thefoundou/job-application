#!/usr/bin/env node
// Turns Job Radar jobs into application folders, so Claude only tailors and fills the gaps.
//   node tools/scaffold-job.js --queue [N]     top N flagged jobs (default 5) from /api/prep/queue
//   node tools/scaffold-job.js <job-id> ...    specific jobs
// For each job it writes (never overwrites) applications/<company>-<role-slug>/:
//   posting.md        URL, ids, pay, location, full description
//   fit.md            auto facts (pay vs $200K, remote, app score) + headings for Claude to fill
//   resume-data.json  copy of tools/resume-data.json to tailor
//   application.md    every form field, standard answers filled in, TODO where Claude/Ryan must answer,
//                     and "For Ryan to answer himself" when the app's form check found prompts
// and prints one JSON summary per job (dir, planned file names, verdict, TODO fields).
// Run from the repo root. Uses tools/radar-api.sh for the API.
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const ROOT = path.join(__dirname, '..');
const api = (method, p) => JSON.parse(execFileSync('bash', [path.join(__dirname, 'radar-api.sh'), method, p], { encoding: 'utf8', maxBuffer: 20 << 20 }));
const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Los_Angeles', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
const slug = (s) => s.toLowerCase().replace(/\(.*?\)/g, ' ').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const fileCo = (s) => s.replace(/[^A-Za-z0-9]+/g, '_').replace(/^_|_$/g, '');
const STOP = new Set(['senior', 'sr', 'staff', 'principal', 'lead', 'software', 'engineer', 'engineering', 'member', 'of', 'technical', 'mts',
  'swe', 'the', 'and', 'ii', 'iii', 'iv', 'i', 'developer', 'backend', 'back', 'end']);

const GENERIC = new Set(['member', 'of', 'technical', 'the', 'and', 'a', 'm', 'f', 'd']);
function roleSlug(title) {
  const words = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').split('-').filter((w) => w && !GENERIC.has(w));
  return words.slice(0, 6).join('-');
}
function roleWord(title) {
  const w = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').split('-').filter((x) => x && !STOP.has(x));
  return (w.slice(0, 2).map((x) => x[0].toUpperCase() + x.slice(1)).join('_')) || 'Role';
}

function findExistingDir(job) {
  const appDir = path.join(ROOT, 'applications');
  for (const d of fs.readdirSync(appDir)) {
    const p = path.join(appDir, d, 'posting.md');
    if (fs.existsSync(p)) {
      const t = fs.readFileSync(p, 'utf8');
      if (t.includes(job.id) || (job.url && t.includes(job.url))) return d;
    }
  }
  return null;
}

// Names handed out in this run, so two jobs at one company don't get the same file name.
const reserved = new Set();
function outBase(folder, prefix, company, title) {
  const dir = path.join(ROOT, folder);
  const taken = (b) => reserved.has(`${folder}/${b}`) || fs.existsSync(path.join(dir, `${b}.pdf`)) || fs.existsSync(path.join(dir, `${b}.docx`));
  let b = `Ryan_Foundoulis_${prefix}_${fileCo(company)}_${today}`;
  if (taken(b)) b = `Ryan_Foundoulis_${prefix}_${fileCo(company)}_${roleWord(title)}_${today}`;
  for (let n = 2; taken(b); n++) b = `Ryan_Foundoulis_${prefix}_${fileCo(company)}_${roleWord(title)}_${n}_${today}`;
  reserved.add(`${folder}/${b}`);
  return b;
}

// Standard answers. Order matters: first match wins.
const resume = JSON.parse(fs.readFileSync(path.join(__dirname, 'resume-data.json'), 'utf8'));
const contact = (re) => (resume.contact.find((c) => re.test(c.url || c.text)) || {});
const PHONE = (contact(/^\(?\d/).text) || '';
const EMAIL = (contact(/@/).text) || '';
const LINKEDIN = contact(/linkedin/).url || '';
const GITHUB = contact(/github/).url || '';
const STANDARD = [
  [/^(first name|legal first name)/i, 'Ryan'],
  [/^(last name|legal last name|surname)/i, 'Foundoulis'],
  [/^preferred (first )?name/i, 'Ryan'],
  [/^(full |legal )?name$/i, 'Ryan Foundoulis'],
  [/e-?mail/i, EMAIL],
  [/phone/i, PHONE],
  [/linkedin/i, LINKEDIN],
  [/github|website|portfolio|personal (site|link)/i, GITHUB],
  [/^resume|^cv\b/i, '(tailored resume PDF)'],
  [/(require|need).*sponsor|sponsor.*(require|need)/i, 'No'],
  [/authori[sz]ed|legally (able|eligible)|right to work/i, 'Yes'],
  [/relocat/i, 'Yes. Relocating to New York City in March 2027; can start remotely before then'],
  [/based in the (u\.?s|united states)|reside in the (u\.?s|united states)|located in the (u\.?s|united states)/i, 'Yes'],
  [/(office|on-?site|in[- ]person|hybrid).*(days|week)|(days|week).*(office|on-?site)/i, 'Yes'],
  [/(current |your )?location|city|where .*(based|live|reside)|reside/i, 'Los Angeles, CA (relocating to New York City March 2027, can start remotely earlier)'],
  [/state or (canadian )?province/i, 'California'],
  [/current (company|employer)/i, 'Apple (contract via Fincons Group)'],
  [/current (title|role)/i, 'Lead Software Engineer'],
  [/pronoun/i, 'he/him (only if required)'],
  [/salary|compensation|pay expectation/i, 'Open / per posted range'],
  [/previously (been )?employed|worked (at|for) .* before|ever been employed/i, 'No'],
  [/sms|whatsapp|text message/i, 'No'],
  [/hear about|learn about|how did you find/i, 'Company careers page / job board (Ryan: change if different)'],
  [/18 years|at least 18/i, 'Yes'],
];
const answerFor = (label) => { for (const [re, a] of STANDARD) if (re.test(label)) return a; return null; };

function payNote(j) {
  if (!j.comp_max && !j.comp_min) return `No range posted${j.comp_text ? ` (${j.comp_text})` : ''}; NYC law expects one. Check the posting.`;
  const max = j.comp_max || j.comp_min; const min = j.comp_min || max;
  const k = (n) => `$${Math.round(n / 1000)}K`;
  const v = min >= 200000 ? 'fully above the $200K target' : max >= 200000 ? 'reaches the $200K target' : 'below the $200K target (check equity)';
  return `${j.comp_text || `${k(min)} – ${k(max)}`}: ${v}.`;
}

function scaffold(job) {
  job = { ...job, title: String(job.title).trim(), company: String(job.company).trim() };
  const existing = findExistingDir(job);
  let dirName = existing;
  if (!dirName) {
    // A folder with this name may belong to another posting with the same title: never reuse it.
    const base = `${slug(job.company)}-${roleSlug(job.title)}`;
    dirName = base;
    for (let n = 2; fs.existsSync(path.join(ROOT, 'applications', dirName, 'posting.md')); n++) dirName = `${base}-${n}`;
  }
  const dir = path.join(ROOT, 'applications', dirName);
  fs.mkdirSync(dir, { recursive: true });
  const write = (name, text) => { const p = path.join(dir, name); if (!fs.existsSync(p)) fs.writeFileSync(p, text); };
  const form = job.form && !job.form.error ? job.form : null;
  const remote = /remote/i.test(`${job.location} ${job.description}`);

  write('posting.md', `# ${job.company} — ${job.title}\n\nURL: ${job.url}\nJob Radar id: ${job.id}\nSaved: ${today}\n` +
    `Location: ${job.location || '(not listed)'}\nPay: ${job.comp_text || '(not listed)'}\n\n## Description\n\n${job.description || '(description unavailable: read the posting at the URL)'}\n`);

  write('fit.md', `# Fit — ${job.company}, ${job.title}\n\n` +
    `- **Pay:** ${payNote(job)}\n` +
    `- **Location:** ${job.location || '(not listed)'}; remote mentioned: ${remote ? 'yes (check it covers before March 2027)' : 'no'}.\n` +
    `- **App score:** ${job.score} (${(job.score_reasons || []).join('; ')})\n` +
    `- **Form:** ${form ? `${form.verdict}; cover letter ${form.cover_letter}` : `not checked${job.form?.error ? ` (${job.form.error})` : ''}`}\n\n` +
    `## Must-haves (strong / partial / gap, with evidence)\n\n- TODO\n\n## Lead with\n\n- TODO\n\n## Verdict\n\nTODO (one line)\n`);

  const rd = path.join(dir, 'resume-data.json');
  if (!fs.existsSync(rd)) fs.copyFileSync(path.join(__dirname, 'resume-data.json'), rd);

  const resumeBase = outBase('Tailored Resumes', 'Resume', job.company, job.title);
  const ownWords = form && (form.no_ai.length > 0);
  const wantLetter = form && form.cover_letter !== 'none' && !ownWords;  // the form accepts one and has no no-AI language
  const letterBase = wantLetter ? outBase('Tailored CVs', 'CV', job.company, job.title) : null;
  const todo = [];
  let rows = '';
  if (form) {
    const prompts = new Set([...form.prompts, ...form.exercise]);
    for (const f of form.fields) {
      if (!f.label || /^(latitude|longitude)$/i.test(f.label)) continue;
      let a;
      if (prompts.has(f.label)) a = '**Ryan answers himself** (writing prompt / exercise)';
      else if (/cover letter/i.test(f.label)) a = wantLetter ? `${letterBase}.pdf` : 'skip (no-AI language)';
      else if (form.catchall.includes(f.label)) a = 'leave blank, or the factual line "Relocating to New York City in March 2027; can start remotely before then."';
      else a = answerFor(f.label);
      if (!a && f.kind === 'file' && !f.required) a = 'skip (optional)';
      if (!a) { a = f.kind === 'file' ? 'TODO (file)' : 'TODO'; todo.push(f.label); }
      rows += `| ${f.label.replace(/\|/g, '/').replace(/\s+/g, ' ')}${f.required ? '' : ' (optional)'} | ${a} |\n`;
    }
  }
  const ryan = form && form.verdict === 'needs_input'
    ? `\n## For Ryan to answer himself\n\n${[...form.prompts.map((p) => `- Prompt: ${p}`), ...form.exercise.map((e) => `- Exercise: ${e}`),
      ...form.no_ai.map((s) => `- No-AI language: "…${s}…"`)].join('\n')}\n\nThen submit it yourself.\n` : '';
  write('application.md', `# Application — ${job.company}, ${job.title}\n\nURL: ${job.url}\nResume: \`Tailored Resumes/${resumeBase}.pdf\`\n` +
    `Cover letter: ${letterBase ? `\`Tailored CVs/${letterBase}.pdf\`` : 'none'}\n` +
    `Form checked by Job Radar: ${form ? `${form.checked_at.slice(0, 10)} (${form.source}), verdict ${form.verdict}` : 'no; read the form'}\n\n` +
    (rows ? `| Field | Answer |\n|---|---|\n${rows}| EEO / demographic | leave for Ryan |\n` : 'Form fields: TODO (read the application page)\n') + ryan);

  return { id: job.id, company: job.company, title: job.title, dir: `applications/${dirName}`, existed: !!existing,
    resume_out: `Tailored Resumes/${resumeBase}`, letter_out: letterBase ? `Tailored CVs/${letterBase}` : null,
    verdict: form ? form.verdict : 'unchecked', prompts: form ? form.prompts : [], exercise: form ? form.exercise : [],
    no_ai: form ? form.no_ai.length > 0 : false, todo_fields: todo, company_info_missing: missingProfile(job.company_info) };
}

function missingProfile(ci) {
  if (!ci) return [];
  const m = [];
  if (!ci.linkedin_url) m.push('linkedin_url');
  if (ci.pin && ci.pin.precise === false) m.push('office_address');
  const stale = !ci.contacts_updated_at || Date.now() - new Date(ci.contacts_updated_at).getTime() > 60 * 86400_000;
  if (!(ci.contacts || []).length || stale) m.push('contacts');
  return m;
}

const args = process.argv.slice(2);
if (!args.length) { console.error('usage: node tools/scaffold-job.js --queue [N] | <job-id> ...'); process.exit(1); }
let jobs;
if (args[0] === '--queue') {
  const q = api('GET', `/api/prep/queue?limit=${parseInt(args[1] || '5', 10)}`);
  console.log(JSON.stringify({ flagged_total: q.flagged_total, study_due: q.study_due, study_companies: q.study_companies }));
  jobs = q.jobs;
} else {
  jobs = [];
  for (const id of args) {
    try { jobs.push(api('GET', `/api/jobs/${id}`)); } catch (e) { console.log(JSON.stringify({ id, error: String(e.stdout || e.message).trim().slice(0, 200) })); }
  }
}
for (const j of jobs) {
  try { console.log(JSON.stringify(scaffold(j))); } catch (e) { console.log(JSON.stringify({ id: j.id, error: e.message })); }
}
