// Builds a one-page cover letter in the same header style as the resume.
//   node build-cover-letter.js <letter.json> <out-path-without-extension> [docx|pdf|both]
// letter.json: { "date": "November 28, 2026", "company": "Acme", "role": "Senior Software Engineer",
//                "greeting": "Dear Acme hiring team,", "paragraphs": ["...", "..."], "closing": "Best regards," }
// Contact details come from resume-data.json next to this script.
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const { Document, Packer, Paragraph, TextRun, AlignmentType } = require('docx');

const [letterPath, outBase, fmt = 'pdf'] = process.argv.slice(2);
if (!letterPath || !outBase) {
  console.error('usage: node build-cover-letter.js <letter.json> <out-base> [docx|pdf|both]');
  process.exit(1);
}
const L = JSON.parse(fs.readFileSync(letterPath, 'utf8'));
const R = JSON.parse(fs.readFileSync(path.join(__dirname, 'resume-data.json'), 'utf8'));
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
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const contactText = R.contact.map((c) => c.text);

async function docx(file) {
  const run = (t, o = {}) => new TextRun({ text: t, font: 'Calibri', size: 22, ...o });
  const p = (t, o = {}, after = 200) => new Paragraph({ spacing: { after }, children: [run(t, o)] });
  const kids = [
    new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 40 }, children: [run(R.name, { bold: true, size: 36 })] }),
    new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 360 }, children: [run(contactText.join('  |  '), { size: 20 })] }),
    p(L.date),
    p(`Re: ${L.role}, ${L.company}`, { bold: true }),
    p(L.greeting || `Dear ${L.company} hiring team,`),
    ...L.paragraphs.map((t) => p(t)),
    p(L.closing || 'Best regards,', {}, 60),
    p(R.name, {}, 0),
  ];
  const doc = new Document({ creator: R.name, title: `${R.name} – Cover Letter – ${L.company}`,
    sections: [{ properties: { page: { size: { width: 12240, height: 15840 },
      margin: { top: 1152, bottom: 1152, left: 1296, right: 1296 } } }, children: kids }] });
  fs.writeFileSync(file, await Packer.toBuffer(doc));
}

function pdf(file) {
  const html = `<!doctype html><html><head><meta charset="utf-8"><title>${esc(R.name)} – Cover Letter</title>
  <link href="https://fonts.googleapis.com/css2?family=Carlito:ital,wght@0,400;0,700;1,400&display=block" rel="stylesheet">
  <style>@page{size:Letter;margin:0.8in 0.9in}body{font-family:Carlito,Calibri,"Helvetica Neue",Arial,sans-serif;font-size:11pt;line-height:1.35;color:#111;margin:0}
  h1{text-align:center;font-size:18pt;margin:0 0 2pt}.contact{text-align:center;font-size:10pt;margin-bottom:22pt;color:#333}
  p{margin:0 0 10pt}</style></head><body>
  <h1>${esc(R.name)}</h1><div class="contact">${contactText.map(esc).join(' &nbsp;|&nbsp; ')}</div>
  <p>${esc(L.date)}</p><p><b>Re: ${esc(L.role)}, ${esc(L.company)}</b></p>
  <p>${esc(L.greeting || `Dear ${L.company} hiring team,`)}</p>
  ${L.paragraphs.map((t) => `<p>${esc(t)}</p>`).join('')}
  <p style="margin-bottom:2pt">${esc(L.closing || 'Best regards,')}</p><p>${esc(R.name)}</p></body></html>`;
  const tmp = path.join(path.dirname(path.resolve(file)), `.${path.basename(file)}.tmp.html`);
  fs.writeFileSync(tmp, html);
  try {
    execFileSync(CHROME, ['--headless=new', '--disable-gpu', ...(process.getuid && process.getuid() === 0 ? ['--no-sandbox'] : []), '--no-pdf-header-footer',
      '--virtual-time-budget=10000', `--print-to-pdf=${path.resolve(file)}`, 'file://' + tmp], { stdio: 'ignore' });
  } finally { fs.unlinkSync(tmp); }
  const pages = (fs.readFileSync(file).toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;
  console.log(`${file}: ${pages} page(s)`);
}

(async () => {
  if (fmt === 'docx' || fmt === 'both') { await docx(outBase + '.docx'); console.log(outBase + '.docx'); }
  if (fmt === 'pdf' || fmt === 'both') pdf(outBase + '.pdf');
})();
