// Scans the job boards in watchlist.json and prints NEW postings that look like
// NYC (or US-remote) senior/lead software engineering roles.
//   node fetch-jobs.js            -> prints new matches as JSON, records them as seen
//   node fetch-jobs.js --dry-run  -> prints new matches without recording them
// State: seen-jobs.json (job ids already reported). Output also written to
// new-jobs-<YYYY-MM-DD>.json in ../applications/_inbox/.
const fs = require('fs');
const path = require('path');

const DIR = __dirname;
const SEEN = path.join(DIR, 'seen-jobs.json');
const INBOX = path.join(DIR, '..', 'applications', '_inbox');
const dry = process.argv.includes('--dry-run');

const TITLE_YES = /\b(software|backend|back-end|back end|platform|full[- ]?stack|infrastructure|distributed systems|search|data|ai|ml|product) (engineer|developer)|\bengineer(ing)? (ii|iii|iv)\b|\bsoftware engineer|\bmember of technical staff\b|\btech(nical)? lead\b|\bswe\b/i;
const TITLE_NO = /\b(manager|director|head of|vp|intern|internship|new grad|university|apprentice|sales|solutions|support|recruit|designer|analyst|scientist|counsel|account|marketing|security engineer|ios|android|mobile|embedded|hardware|firmware|qa|test engineer|sdet|principal)\b/i;
const LOC_YES = /new york|\bnyc\b|brooklyn|manhattan|remote.*(us|united states|north america|americas)|^remote$|united states.*remote|us[- ]remote|anywhere in the us/i;

const today = new Date().toISOString().slice(0, 10);

async function getJSON(url) {
  const r = await fetch(url, { headers: { 'User-Agent': 'job-search-script' } });
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  return r.json();
}

async function scan(c) {
  if (c.ats === 'greenhouse') {
    const d = await getJSON(`https://boards-api.greenhouse.io/v1/boards/${c.slug}/jobs`);
    return d.jobs.map((j) => ({ id: `gh:${c.slug}:${j.id}`, title: j.title,
      location: j.location?.name || '', url: j.absolute_url, updated: j.updated_at,
      api: `https://boards-api.greenhouse.io/v1/boards/${c.slug}/jobs/${j.id}` }));
  }
  if (c.ats === 'ashby') {
    const d = await getJSON(`https://api.ashbyhq.com/posting-api/job-board/${c.slug}?includeCompensation=true`);
    return d.jobs.filter((j) => j.isListed !== false).map((j) => ({ id: `ashby:${c.slug}:${j.id}`, title: j.title,
      location: [j.location, ...(j.secondaryLocations || []).map((s) => s.location), j.isRemote ? 'Remote' : '']
        .filter(Boolean).join(' / '),
      url: j.jobUrl, updated: j.publishedAt, compensation: j.compensation?.compensationTierSummary || '' }));
  }
  if (c.ats === 'lever') {
    const d = await getJSON(`https://api.lever.co/v0/postings/${c.slug}?mode=json`);
    return d.map((j) => ({ id: `lever:${c.slug}:${j.id}`, title: j.text,
      location: [j.categories?.location, ...(j.categories?.allLocations || []), j.workplaceType]
        .filter(Boolean).join(' / '),
      url: j.hostedUrl, updated: new Date(j.createdAt).toISOString(),
      compensation: j.salaryRange ? `${j.salaryRange.min}-${j.salaryRange.max} ${j.salaryRange.currency}` : '' }));
  }
  throw new Error(`unknown ats ${c.ats}`);
}

(async () => {
  const { companies } = JSON.parse(fs.readFileSync(path.join(DIR, 'watchlist.json'), 'utf8'));
  const seen = new Set(fs.existsSync(SEEN) ? JSON.parse(fs.readFileSync(SEEN, 'utf8')) : []);
  const firstRun = seen.size === 0;
  const matches = [];
  const errors = [];
  const results = await Promise.allSettled(companies.map(async (c) => ({ c, jobs: await scan(c) })));
  for (const r of results) {
    if (r.status === 'rejected') { errors.push(String(r.reason.message || r.reason)); continue; }
    const { c, jobs } = r.value;
    for (const j of jobs) {
      const relevant = TITLE_YES.test(j.title) && !TITLE_NO.test(j.title) && LOC_YES.test(j.location);
      if (relevant && !seen.has(j.id)) matches.push({ company: c.name, ...j });
      seen.add(j.id); // record every job (relevant or not) so we only ever see new ones
    }
  }
  const out = { date: today, firstRun, count: matches.length, errors, jobs: matches };
  if (!dry) {
    fs.writeFileSync(SEEN, JSON.stringify([...seen]));
    fs.mkdirSync(INBOX, { recursive: true });
    fs.writeFileSync(path.join(INBOX, `new-jobs-${today}.json`), JSON.stringify(out, null, 2));
  }
  console.log(JSON.stringify(out, null, 2));
})();
