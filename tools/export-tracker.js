#!/usr/bin/env node
// Rebuilds tracker.csv from the Job Radar app (the source of truth for status), keeping the
// columns only the CSV has (fit_verdict, other_submitted, referral, interviewer, notes) from the
// existing file
// (and location / pay / date found, which were written by hand). Every job past "new" is included; skipped jobs only if they were already tracked.
//   node tools/export-tracker.js
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const FILE = path.join(__dirname, '..', 'tracker.csv');
const COLS = ['date_found', 'company', 'role', 'link', 'location', 'salary_range', 'fit_verdict', 'status', 'date_applied',
  'resume_file', 'cover_letter_file', 'other_submitted', 'referral', 'interview_stage', 'interview_datetime', 'interviewer',
  'next_step', 'last_update', 'notes'];
// Hand-written columns win over the app's raw text once a row exists.
const KEEP = ['fit_verdict', 'other_submitted', 'referral', 'interviewer', 'notes', 'location', 'salary_range', 'date_found'];
const STATUSES = 'flagged,needs_input,ready_to_submit,applied,recruiter_screen,technical,onsite,offer,rejected,withdrawn,ghosted';
const STAGES = new Set(['recruiter_screen', 'technical', 'onsite', 'offer']);

function parseCSV(text) {
  const rows = []; let row = []; let cell = ''; let q = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (q) { if (ch === '"' && text[i + 1] === '"') { cell += '"'; i++; } else if (ch === '"') q = false; else cell += ch; }
    else if (ch === '"') q = true;
    else if (ch === ',') { row.push(cell); cell = ''; }
    else if (ch === '\n' || ch === '\r') { if (ch === '\r' && text[i + 1] === '\n') i++; row.push(cell); cell = ''; if (row.some((c) => c)) rows.push(row); row = []; }
    else cell += ch;
  }
  row.push(cell); if (row.some((c) => c)) rows.push(row);
  const [head = [], ...body] = rows;
  return body.map((r) => Object.fromEntries(head.map((h, i) => [h.trim(), (r[i] ?? '').trim()])));
}
const cell = (v) => { const s = String(v ?? ''); return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
const api = (p) => JSON.parse(execFileSync('bash', [path.join(__dirname, 'radar-api.sh'), 'GET', p], { encoding: 'utf8', maxBuffer: 20 << 20 }));

const old = fs.existsSync(FILE) ? parseCSV(fs.readFileSync(FILE, 'utf8')) : [];
const keyOf = (company, role) => `${company}|${role}`.toLowerCase();
const byLink = new Map(old.filter((r) => r.link).map((r) => [r.link, r]));
const byName = new Map(old.map((r) => [keyOf(r.company, r.role), r]));

const jobs = [];
for (let offset = 0; ; offset += 200) {
  const page = api(`/api/jobs?status=${STATUSES}&open=all&limit=200&offset=${offset}&sort=recent`);
  jobs.push(...page.jobs);
  if (jobs.length >= page.total || !page.jobs.length) break;
}
const skipped = api('/api/jobs?status=skipped&open=all&limit=200').jobs
  .filter((j) => byLink.has(j.url) || byName.has(keyOf(j.company, j.title)));

const used = new Set();
const rows = [...jobs, ...skipped].map((j) => {
  const prev = byLink.get(j.url) || byName.get(keyOf(j.company, j.title)) || {};
  used.add(prev);
  const keep = Object.fromEntries(KEEP.map((k) => [k, prev[k] || '']));
  return {
    company: j.company, role: String(j.title).trim(), link: prev.link || j.url, status: j.status, date_applied: j.applied_on || '',
    resume_file: j.resume_file || prev.resume_file || '', cover_letter_file: j.cover_letter_file || prev.cover_letter_file || '',
    interview_stage: STAGES.has(j.status) ? j.status : (prev.interview_stage || ''), interview_datetime: j.interview_at || '',
    next_step: j.next_step, last_update: String(j.updated_at || '').slice(0, 10), ...keep,
    date_found: keep.date_found || j.first_seen, location: keep.location || j.location, salary_range: keep.salary_range || j.comp_text || '',
    notes: keep.notes || String(j.notes || '').split('\n')[0].slice(0, 200),
  };
});
// Rows the app doesn't know (added by hand) stay.
for (const r of old) if (!used.has(r)) rows.push(r);
rows.sort((a, b) => String(b.date_found).localeCompare(String(a.date_found)) || a.company.localeCompare(b.company));
fs.writeFileSync(FILE, [COLS.join(','), ...rows.map((r) => COLS.map((c) => cell(r[c])).join(','))].join('\n') + '\n');
const counts = rows.reduce((m, r) => ((m[r.status] = (m[r.status] || 0) + 1), m), {});
console.log(`tracker.csv: ${rows.length} rows ${JSON.stringify(counts)}`);
