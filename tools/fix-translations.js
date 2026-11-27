/* Re-translate English glosses that fell back to the German source during rate limiting. */
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const file = path.join(root, 'js', 'data-en.js');
const sandbox = { window: {} };
require('vm').createContext(sandbox);
require('vm').runInContext(fs.readFileSync(file, 'utf8'), sandbox, { filename: 'data-en.js' });
const GF = sandbox.window.GF;
const enMap = GF.enMap;
const keys = Object.keys(enMap).filter(k => enMap[k] === k);
console.log('Retrying', keys.length, 'unchanged strings …');
const URL = 'https://translate.google.com/translate_a/single?client=at&dt=t&sl=de&tl=en&q=';
async function translate(text) {
  let last;
  for (let i = 0; i < 6; i++) {
    try {
      const res = await fetch(URL + encodeURIComponent(text), { headers: { 'User-Agent': 'Mozilla/5.0' } });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const parsed = JSON.parse(await res.text());
      const value = (parsed[0] || []).map(x => x[0]).join('').trim();
      if (value) return value;
      throw new Error('empty');
    } catch (e) { last = e; await new Promise(r => setTimeout(r, 600 * (i + 1))); }
  }
  return null;
}
(async function () {
  let index = 0, done = 0, failed = 0, changed = 0;
  async function worker() {
    while (index < keys.length) {
      const k = keys[index++];
      const v = await translate(k);
      if (v === null) failed++;
      else if (v !== k) { enMap[k] = v; changed++; }
      done++;
      if (done % 100 === 0) console.log(' ', done, '/', keys.length, 'changed:', changed, 'failed:', failed);
    }
  }
  await Promise.all(Array.from({ length: 3 }, worker));
  const js = fs.readFileSync(file, 'utf8');
  const start = js.indexOf('GF.enMap = ');
  const end = js.indexOf(';\n', start);
  const out = js.slice(0, start) + 'GF.enMap = ' + JSON.stringify(enMap) + js.slice(end);
  fs.writeFileSync(file, out, 'utf8');
  console.log('Done. Changed:', changed, 'still unchanged:', Object.keys(enMap).filter(k => enMap[k] === k).length, 'failed:', failed);
})();
