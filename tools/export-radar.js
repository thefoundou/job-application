// Writes the two CSV files the "NYC Job Radar" phone dashboard reads:
//   tools/radar/postings.csv  — one row per tracked posting (from tracker.csv)
//   tools/radar/scans.csv     — one row per daily scan (from applications/_inbox/new-jobs-*.json)
// Usage: node export-radar.js
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(__dirname, 'radar');
fs.mkdirSync(OUT, { recursive: true });

function parseCSV(text) {
  const rows = []; let row = []; let cell = ''; let q = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (q) {
      if (ch === '"' && text[i + 1] === '"') { cell += '"'; i++; }
      else if (ch === '"') q = false;
      else cell += ch;
    } else if (ch === '"') q = true;
    else if (ch === ',') { row.push(cell); cell = ''; }
    else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && text[i + 1] === '\n') i++;
      row.push(cell); cell = '';
      if (row.some((c) => c !== '')) rows.push(row);
      row = [];
    } else cell += ch;
  }
  row.push(cell);
  if (row.some((c) => c !== '')) rows.push(row);
  const [head = [], ...body] = rows;
  return body.map((r) => Object.fromEntries(head.map((h, i) => [h.trim(), (r[i] ?? '').trim()])));
}
const csvCell = (v) => { const s = String(v ?? ''); return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
const writeCSV = (file, cols, rows) => fs.writeFileSync(file,
  [cols.join(','), ...rows.map((r) => cols.map((c) => csvCell(r[c])).join(','))].join('\n') + '\n');

// postings
const tracker = parseCSV(fs.readFileSync(path.join(ROOT, 'tracker.csv'), 'utf8'));
const cols = ['date_found', 'company', 'role', 'location', 'salary_range', 'fit_verdict', 'status',
  'date_applied', 'interview_stage', 'interview_datetime', 'next_step', 'link'];
writeCSV(path.join(OUT, 'postings.csv'), cols, tracker);

// scans
const inbox = path.join(ROOT, 'applications', '_inbox');
const scans = fs.existsSync(inbox) ? fs.readdirSync(inbox)
  .filter((f) => /^new-jobs-\d{4}-\d{2}-\d{2}\.json$/.test(f)).sort()
  .map((f) => {
    const d = JSON.parse(fs.readFileSync(path.join(inbox, f), 'utf8'));
    const date = f.slice(9, 19);
    return { date, new_found: d.count ?? (d.jobs || []).length, first_run: d.firstRun ? 'yes' : 'no',
      prepared: tracker.filter((t) => t.date_found === date && t.status !== 'skipped').length };
  }) : [];
writeCSV(path.join(OUT, 'scans.csv'), ['date', 'new_found', 'prepared', 'first_run'], scans);
console.log(`postings: ${tracker.length} rows, scans: ${scans.length} rows -> ${OUT}`);
