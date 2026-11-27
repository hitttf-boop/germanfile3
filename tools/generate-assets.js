/* Generate embedded English translations + German pronunciation audio.
   Usage: node tools/generate-assets.js [--dry]
   Requires internet access (Google Translate endpoints). Re-run anytime to refresh. */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const crypto = require('crypto');

const root = path.join(__dirname, '..');
const DRY = process.argv.includes('--dry');
const audioDir = path.join(root, 'assets', 'audio');
const outFile = path.join(root, 'js', 'data-en.js');

/* deterministic 32-bit FNV-1a — must match the implementation in js/app.js */
function hash(str) {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h.toString(16).padStart(8, '0');
}

(async function () {
const sandbox = { window: {}, console: console };
vm.createContext(sandbox);
for (const f of ['data-vol-0.js', 'data-vol-1.js', 'data-vol-2.js', 'data-vol-3.js', 'data-builder.js']) {
  const p = path.join(root, 'js', f);
  if (!fs.existsSync(p)) { console.error('Missing', f); process.exit(1); }
  vm.runInContext(fs.readFileSync(p, 'utf8'), sandbox, { filename: f });
}
const GF = sandbox.window.GF;

const enTargets = new Set();
const audioTargets = new Set();
function en(s) { if (typeof s === 'string' && s.trim()) enTargets.add(s.trim()); }
function both(s) { en(s); if (typeof s === 'string' && s.trim()) audioTargets.add(s.trim()); }

GF.units.forEach(u => {
  both(u.title);
  const s = u.sections;
  en(s.A.name);
  s.A.examples.forEach(x => both(x.de));
  en(s.B.setName);
  s.B.words.forEach(w => { both(w.de); both(w.example); });
  s.C.dialogue.forEach(r => both(r.de));
  s.C.expressions.forEach(x => both(x.de));
  s.D.sounds.forEach(x => both(x.example));
  s.D.listen.forEach(x => both(x));
  both(s.D.model);
  s.E.dialogue.forEach(r => both(r.de));
  both(s.F.model);
  en(s.G.title);
  s.G.paragraphs.forEach(p => both(p));
  s.G.keywords.forEach(k => en(k.de));
  both(s.H.build.answer);
  both(s.H.message.model);
  s.H.corrections.forEach(c => both(c.right));
});

const enList = Array.from(enTargets);
const audioList = Array.from(audioTargets);
console.log('English strings:', enList.length, '| Audio strings:', audioList.length);
if (DRY) process.exit(0);

/* ---------- network helpers ---------- */
const TRANSLATE = 'https://translate.google.com/translate_a/single?client=at&dt=t&sl=de&tl=en&q=';
const TTS = 'https://translate.google.com/translate_tts?ie=UTF-8&tl=de&client=tw-ob&q=';
async function getText(url, tries) {
  let last;
  for (let i = 0; i < (tries || 3); i++) {
    try {
      const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return await res.text();
    } catch (e) { last = e; await new Promise(r => setTimeout(r, 350 * (i + 1))); }
  }
  throw last;
}
async function getBuffer(url, tries) {
  let last;
  for (let i = 0; i < (tries || 4); i++) {
    try {
      const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return Buffer.from(await res.arrayBuffer());
    } catch (e) { last = e; await new Promise(r => setTimeout(r, 400 * (i + 1))); }
  }
  throw last;
}
async function pool(items, limit, worker) {
  let index = 0, done = 0;
  const results = new Array(items.length);
  async function next() {
    while (index < items.length) {
      const i = index++;
      try { results[i] = await worker(items[i], i); }
      catch (e) { results[i] = { error: String(e && e.message || e), item: items[i] }; }
      done++;
      if (done % 200 === 0) console.log('  progress', done, '/', items.length);
    }
  }
  await Promise.all(Array.from({ length: limit }, next));
  return results;
}

/* ---------- translations ---------- */
console.log('Translating to English …');
const translations = await pool(enList, 10, async text => {
  const body = await getText(TRANSLATE + encodeURIComponent(text));
  const parsed = JSON.parse(body);
  return (parsed[0] || []).map(x => x[0]).join('').trim() || text;
});
const enMap = {};
enList.forEach((k, i) => { enMap[k] = typeof translations[i] === 'string' ? translations[i] : k; });

/* ---------- audio ---------- */
function chunks(text) {
  if (text.length <= 170) return [text];
  const sentences = text.replace(/\s+/g, ' ').split(/(?<=[.!?])\s+/).filter(Boolean);
  const out = [];
  let cur = '';
  sentences.forEach(s => {
    if (s.length > 170) {
      if (cur) { out.push(cur); cur = ''; }
      const words = s.split(' ');
      let part = '';
      words.forEach(w => {
        if ((part + ' ' + w).trim().length > 170) { if (part) out.push(part); part = w; }
        else part = (part + ' ' + w).trim();
      });
      if (part) out.push(part);
    } else if ((cur + ' ' + s).trim().length > 170) { out.push(cur); cur = s; }
    else cur = (cur + ' ' + s).trim();
  });
  if (cur) out.push(cur);
  return out;
}

if (!fs.existsSync(audioDir)) fs.mkdirSync(audioDir, { recursive: true });
console.log('Downloading German pronunciation audio …');
const audioSeq = {};
const jobs = [];
audioList.forEach(text => {
  const parts = chunks(text);
  const hashes = parts.map(hash);
  if (hashes.length > 1) audioSeq[hash(text)] = hashes.map(function (h) { return h + '.mp3'; });
  parts.forEach((part, i) => {
    const file = path.join(audioDir, hashes[i] + '.mp3');
    if (fs.existsSync(file) && fs.statSync(file).size > 500) return;
    jobs.push({ file: file, part: part });
  });
});
console.log('Audio files to fetch:', jobs.length, '(cached:', audioList.length - jobs.length + ')');
const fetched = await pool(jobs, 8, async job => {
  const buf = await getBuffer(TTS + encodeURIComponent(job.part));
  if (buf.length < 500) throw new Error('empty audio');
  fs.writeFileSync(job.file, buf);
  return buf.length;
});
const errors = fetched.filter(x => x && x.error);
if (errors.length) console.warn('Audio failures:', errors.length, errors.slice(0, 5));

/* ---------- output ---------- */
const payload = {
  enMap: enMap,
  audioSeq: audioSeq,
  generatedAt: new Date().toISOString(),
  audioCount: fs.readdirSync(audioDir).filter(f => f.endsWith('.mp3')).length
};
const js = '/* AUTO-GENERATED by tools/generate-assets.js — English glosses + embedded German audio. */\n' +
  '(function () {\n  const GF = (window.GF = window.GF || {});\n  GF.enMap = ' + JSON.stringify(payload.enMap) + ';\n' +
  '  GF.audioSeq = ' + JSON.stringify(payload.audioSeq) + ';\n' +
  '  GF.audioBase = "assets/audio/";\n' +
  '  GF.audioGeneratedAt = ' + JSON.stringify(payload.generatedAt) + ';\n' +
  '})();\n';
fs.writeFileSync(outFile, js, 'utf8');
console.log('Wrote', outFile, 'with', Object.keys(enMap).length, 'English entries and',
  payload.audioCount, 'audio files.');
})().catch(e => { console.error(e); process.exit(1); });
