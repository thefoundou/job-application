// Builds a resume from a JSON data file into .docx and/or .pdf.
//   node build-resume.js <data.json> <out-path-without-extension> [docx|pdf|both]
// PDF is rendered from HTML with headless Google Chrome.
// An entry may list `positions: [{title, dates}]` (e.g. a promotion at one company):
// the entry's own title/detail/dates then form the company line, and each position
// gets its own dated line so ATS parsers record separate titles.
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const {
  Document, Packer, Paragraph, TextRun, ExternalHyperlink, AlignmentType,
  LevelFormat, TabStopType, BorderStyle,
} = require('docx');

const [dataPath, outBase, fmt = 'both'] = process.argv.slice(2);
if (!dataPath || !outBase) {
  console.error('usage: node build-resume.js <data.json> <out-base> [docx|pdf|both]');
  process.exit(1);
}
const R = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
// Finds a Chrome/Chromium binary: $CHROME, macOS Google Chrome, or chromium/google-chrome on PATH.
function findChrome() {
  const { execSync } = require('child_process');
  const fsx = require('fs');
  // tools/cloud-setup.sh records the headless Chrome it installs in /tmp/chrome/ and ~/.cache/job-radar-chrome/.
  const recorded = ['/tmp/chrome/.chrome-path', require('path').join(require('os').homedir(), '.cache/job-radar-chrome/.chrome-path')]
    .filter((f) => fsx.existsSync(f)).map((f) => fsx.readFileSync(f, 'utf8').trim());
  const candidates = [process.env.CHROME, ...recorded, '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'];
  for (const c of candidates) if (c && fsx.existsSync(c)) return c;
  for (const name of ['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser']) {
    try { return execSync(`command -v ${name}`, { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim(); } catch {}
  }
  throw new Error('No Chrome/Chromium found. Set CHROME, or install one (e.g. `npx -y @puppeteer/browsers install chrome-headless-shell@stable`), or run `bash tools/cloud-setup.sh`.');
}
const CHROME = findChrome();

// ---------- DOCX ----------
async function buildDocx(file) {
  const FONT = 'Calibri';
  const BODY = 21;
  const RIGHT = 12240 - 2 * 1008;
  const run = (text, o = {}) => new TextRun({ text, font: FONT, size: BODY, ...o });
  const sep = () => run('  |  ', { color: '888888' });
  const kids = [];

  kids.push(new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 20 },
    children: [run(R.name, { bold: true, size: 36 })] }));
  const contact = [];
  R.contact.forEach((c, i) => {
    if (i) contact.push(sep());
    contact.push(c.url
      ? new ExternalHyperlink({ link: c.url, children: [run(c.text, { color: '1F4E79' })] })
      : run(c.text));
  });
  kids.push(new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 60 }, children: contact }));
  if (R.summary) kids.push(new Paragraph({ spacing: { after: 40 }, children: [run(R.summary)] }));

  const heading = (t) => new Paragraph({
    spacing: { before: 140, after: 50 }, keepNext: true,
    border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: '444444', space: 1 } },
    children: [run(t.toUpperCase(), { bold: true, size: 22, characterSpacing: 20 })],
  });

  for (const s of R.sections) {
    kids.push(heading(s.title));
    for (const e of s.entries) {
      kids.push(new Paragraph({
        spacing: { before: 80, after: 0 }, keepNext: true,
        tabStops: [{ type: TabStopType.RIGHT, position: RIGHT }],
        children: [run(e.title, { bold: true }), ...(e.detail ? [run('  ' + e.detail)] : []),
          run('\t' + (e.dates || ''))],
      }));
      if (e.subline) kids.push(new Paragraph({ spacing: { after: 20 }, keepNext: true,
        children: [run(e.subline, { italics: true, color: '444444' })] }));
      for (const p of e.positions || []) kids.push(new Paragraph({
        spacing: { after: 0 }, keepNext: true,
        tabStops: [{ type: TabStopType.RIGHT, position: RIGHT }],
        children: [run(p.title, { bold: true }), run('\t' + (p.dates || ''))],
      }));
      for (const b of e.bullets || []) kids.push(new Paragraph({
        numbering: { reference: 'bullets', level: 0 }, spacing: { after: 20 }, children: [run(b)] }));
    }
  }
  kids.push(heading('Skills'));
  R.skills.forEach((k) => kids.push(new Paragraph({ spacing: { after: 20 },
    children: [run(k.label + ': ', { bold: true }), run(k.value)] })));

  const doc = new Document({
    creator: R.name, title: `${R.name} – Resume`,
    styles: { default: { document: { run: { font: FONT, size: BODY } } } },
    numbering: { config: [{ reference: 'bullets', levels: [{ level: 0, format: LevelFormat.BULLET,
      text: '•', alignment: AlignmentType.LEFT,
      style: { paragraph: { indent: { left: 300, hanging: 220 } } } }] }] },
    sections: [{ properties: { page: { size: { width: 12240, height: 15840 },
      margin: { top: 864, bottom: 864, left: 1008, right: 1008 } } }, children: kids }],
  });
  const buf = await Packer.toBuffer(doc);
  // Rewrite the zip without directory entries (Word can reject them via cloud services).
  fs.writeFileSync(file, buf);
}

// ---------- HTML / PDF ----------
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
function html() {
  const contact = R.contact.map((c, i) => `<span class="c">${i ? '<span class="sep">|</span>' : ''}${c.url ? `<a href="${esc(c.url)}">${esc(c.text)}</a>` : esc(c.text)}</span>`)
    .join(' ');
  const sections = R.sections.map((s) => `
    <h2>${esc(s.title)}</h2>
    ${s.entries.map((e) => `
      <div class="entry">
        <div class="row"><span><b>${esc(e.title)}</b>${e.detail ? ' ' + esc(e.detail) : ''}</span><span>${esc(e.dates || '')}</span></div>
        ${e.subline ? `<div class="sub">${esc(e.subline)}</div>` : ''}
        ${(e.positions || []).map((p) => `<div class="row"><span><b>${esc(p.title)}</b></span><span>${esc(p.dates || '')}</span></div>`).join('')}
        ${(e.bullets || []).length ? `<ul>${e.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>` : ''}
      </div>`).join('')}`).join('');
  const skills = R.skills.map((k) => `<div class="skill"><b>${esc(k.label)}:</b> ${esc(k.value)}</div>`).join('');
  return `<!doctype html><html><head><meta charset="utf-8"><title>${esc(R.name)} – Resume</title><link href="https://fonts.googleapis.com/css2?family=Carlito:ital,wght@0,400;0,700;1,400&display=block" rel="stylesheet"><style>
  @page { size: Letter; margin: 0.55in 0.7in; }
  body { font-family: Carlito, Calibri, "Helvetica Neue", Helvetica, Arial, sans-serif; font-size: 10.5pt; line-height: 1.17; color: #111; margin: 0; }
  h1 { text-align: center; font-size: 18pt; margin: 0 0 2pt; }
  .contact { text-align: center; margin-bottom: 5pt; }
  .contact span.c { white-space: nowrap; }
  .contact a { color: #1F4E79; text-decoration: none; }
  .sep { color: #888; margin: 0 4pt; }
  h2 { font-size: 11pt; letter-spacing: 1px; text-transform: uppercase; border-bottom: 0.75pt solid #444; margin: 8pt 0 2pt; padding-bottom: 1pt; }
  .entry { margin-top: 4pt; break-inside: avoid; }
  .row { display: flex; justify-content: space-between; gap: 12pt; }
  .row span:last-child { white-space: nowrap; }
  .sub { font-style: italic; color: #444; }
  ul { margin: 1pt 0 0; padding-left: 15pt; }
  li { margin-bottom: 0.5pt; }
  .skill { margin-bottom: 1pt; }
  p { margin: 0 0 3pt; }
  </style></head><body>
  <h1>${esc(R.name)}</h1><div class="contact">${contact}</div>
  ${R.summary ? `<p>${esc(R.summary)}</p>` : ''}
  ${sections}
  <h2>Skills</h2>${skills}
  </body></html>`;
}

function buildPdf(file) {
  const tmp = path.join(path.dirname(path.resolve(file)), `.${path.basename(file)}.tmp.html`);
  fs.writeFileSync(tmp, html());
  try {
    execFileSync(CHROME, ['--headless=new', '--disable-gpu', ...(process.getuid && process.getuid() === 0 ? ['--no-sandbox'] : []), '--no-pdf-header-footer',
      `--print-to-pdf=${path.resolve(file)}`, 'file://' + tmp], { stdio: 'ignore' });
  } finally { fs.unlinkSync(tmp); }
  const pages = (fs.readFileSync(file).toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;
  console.log(`${file}: ${pages} page(s)`);
  if (pages > 1) console.log('WARNING: resume is longer than one page');
}

(async () => {
  if (fmt === 'docx' || fmt === 'both') { await buildDocx(outBase + '.docx'); console.log(outBase + '.docx'); }
  if (fmt === 'pdf' || fmt === 'both') buildPdf(outBase + '.pdf');
})();
