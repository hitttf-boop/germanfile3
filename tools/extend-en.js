/* Add English glosses for exercise questions and options (second-language layer).
   Run after generate-assets.js / fix-translations.js. */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const root = path.join(__dirname, '..');
const sandbox = { window: {} };
vm.createContext(sandbox);
for (const f of ['data-vol-0.js', 'data-vol-1.js', 'data-vol-2.js', 'data-vol-3.js', 'data-en.js', 'data-builder.js']) {
  vm.runInContext(fs.readFileSync(path.join(root, 'js', f), 'utf8'), sandbox, { filename: f });
}
const GF = sandbox.window.GF;
const enMap = GF.enMap;
const missing = new Set();
function add(s) {
  if (typeof s === 'string' && s.trim() && !enMap[s.trim()] && !/\p{Arabic}/u.test(s)) missing.add(s.trim());
}
GF.units.forEach(u => {
  [u.sections.A.quiz, u.sections.B.exercise, u.sections.I.quiz[0], u.workbook.grammarQuiz].forEach(q => {
    if (q) { add(q.q); (q.options || []).forEach(add); }
  });
  u.sections.E.questions.forEach(q => { add(q.q); q.options.forEach(add); });
  u.sections.G.questions.forEach(q => { add(q.q); q.options.forEach(add); });
});
const keys = Array.from(missing);
console.log('New English strings to translate:', keys.length);
if (!keys.length) process.exit(0);
const URL = 'https://translate.google.com/translate_a/single?client=at&dt=t&sl=de&tl=en&q=';
async function translate(text) {
  let last;
  for (let i = 0; i < 5; i++) {
    try {
      const res = await fetch(URL + encodeURIComponent(text), { headers: { 'User-Agent': 'Mozilla/5.0' } });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const parsed = JSON.parse(await res.text());
      const value = (parsed[0] || []).map(x => x[0]).join('').trim();
      if (value) return value;
      throw new Error('empty');
    } catch (e) { last = e; await new Promise(r => setTimeout(r, 500 * (i + 1))); }
  }
  return null;
}
(async function () {
  let index = 0, done = 0, failed = 0;
  async function worker() {
    while (index < keys.length) {
      const k = keys[index++];
      const v = await translate(k);
      if (v === null) failed++; else enMap[k] = v;
      done++;
      if (done % 200 === 0) console.log(' ', done, '/', keys.length);
    }
  }
  await Promise.all(Array.from({ length: 6 }, worker));
  const file = path.join(root, 'js', 'data-en.js');
  const js = fs.readFileSync(file, 'utf8');
  const start = js.indexOf('GF.enMap = ');
  const end = js.indexOf(';\n', start);
  fs.writeFileSync(file, js.slice(0, start) + 'GF.enMap = ' + JSON.stringify(enMap) + js.slice(end), 'utf8');
  console.log('Done. Failed:', failed, 'Total entries:', Object.keys(enMap).length);
})().catch(e => { console.error(e); process.exit(1); });
