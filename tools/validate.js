/* Content integrity check: node tools/validate.js */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.join(__dirname, '..');
const sandbox = { window: {}, console: console };
vm.createContext(sandbox);

const files = [
  'js/data-vol-0.js', 'js/data-vol-1.js', 'js/data-vol-2.js', 'js/data-vol-3.js',
  'js/data-en.js', 'js/data-builder.js'
];
for (const f of files) {
  const p = path.join(root, f);
  if (!fs.existsSync(p)) { console.error('MISSING FILE:', f); process.exit(1); }
  try {
    vm.runInContext(fs.readFileSync(p, 'utf8'), sandbox, { filename: f });
  } catch (e) {
    console.error('SYNTAX ERROR in', f, ':', e.message);
    process.exit(1);
  }
}

const GF = sandbox.window.GF;
const problems = [];
function check(cond, msg) { if (!cond) problems.push(msg); }

check(GF.volumes.length === 10, 'Expected 10 volumes, found ' + GF.volumes.length);
const expected = ['A1.1', 'A1.2', 'A2.1', 'A2.2', 'B1.1', 'B1.2', 'B2.1', 'B2.2', 'C1.1', 'C1.2'];
GF.volumes.forEach(v => {
  check(v.cefr === expected[GF.volumes.indexOf(v)], v.id + ': expected CEFR ' + expected[GF.volumes.indexOf(v)] + ', found ' + v.cefr);
  check(v.units.length === 6, v.id + ': expected 6 units, found ' + v.units.length);
  check(!!v.rationale && v.rationale.length > 60, v.id + ': rationale is too short');
  check((v.canDo || []).length >= 3, v.id + ': need at least 3 can-do statements');
  v.units.forEach(u => {
    GF.sectionOrder.forEach(l => check(!!u.sections[l], u.id + ': missing section ' + l));
    const q = u.sections.A.quiz;
    check(!!q && Array.isArray(q.options) && q.answer < q.options.length, u.id + ': grammar quiz malformed');
    check(u.sections.B.words.length >= 6, u.id + ': vocabulary set too small');
    u.sections.B.words.forEach((w, i) => check(!!w.de && !!w.fa && !!w.ipa,
      u.id + ': word #' + (i + 1) + ' missing fields'));
    u.sections.E.questions.forEach((x, i) => check(x.answer < x.options.length, u.id + ': listening Q' + i + ' bad index'));
    u.sections.G.questions.forEach((x, i) => check(x.answer < x.options.length, u.id + ': reading Q' + i + ' bad index'));
    check(u.sections.H.gaps.length >= 2 && u.sections.I.quiz.length >= 3, u.id + ': writing/review incomplete');
  });
});

check(GF.stats.units === 60, 'Expected 60 units, found ' + GF.stats.units);
check(GF.stats.sections === 540, 'Expected 540 sections, found ' + GF.stats.sections);
check(GF.banks.vocab.length >= 360, 'Vocabulary bank too small: ' + GF.banks.vocab.length);
check(GF.tests.length === 10, 'Expected 10 level tests');
GF.tests.forEach(t => check(t.questions.length > 0, t.volumeId + ': empty test'));

if (problems.length) {
  console.error('FAILED (' + problems.length + ' problems):');
  problems.forEach(p => console.error('  - ' + p));
  process.exit(1);
}
console.log('OK · ' + GF.stats.volumes + ' volumes · ' + GF.stats.units + ' units · ' +
  GF.stats.sections + ' sections · ' + GF.stats.words + ' words · ' + GF.stats.grammar +
  ' grammar entries · ' + GF.stats.sounds + ' sounds · ' + GF.tests.length + ' tests');
