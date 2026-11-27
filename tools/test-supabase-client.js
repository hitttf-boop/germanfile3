/* Offline unit test for the Supabase client layer (no network / no credentials).
   Run: node tools/test-supabase-client.js */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const root = path.join(__dirname, '..');

const store = {};
const listeners = {};
let session = null, authCallback = null, inserted = [], upserts = [];
function chain(table) {
  const c = {
    _method: '', _filters: {},
    select() { return c; },
    eq(k, v) { c._filters[k] = v; return c; },
    maybeSingle() { c._method = 'single'; return c; },
    single() { c._method = 'single'; return c; },
    insert(row) { c._method = 'insert'; c._inserted = true; c.row = row; return c; },
    upsert(row) { c._method = 'upsert'; c._upserted = true; c.row = row; return c; },
    update(row) { c._method = 'update'; c.row = row; return c; },
    order() { return c; },
    limit() { return c; },
    then(resolve) {
      let data = null;
      if (c._inserted) { inserted.push({ table, row: c.row }); data = { id: 'r1' }; }
      else if (c._upserted) { upserts.push({ table, row: c.row }); data = { id: 'r1' }; }
      else if (c._method === 'single') {
        if (table === 'profiles') data = { role: 'teacher', last_active_at: '2026-01-01' };
        if (table === 'student_progress') data = { data: { units: { 'starter-u1': { sections: { A: true } } } } };
      } else if (table === 'profiles') data = [{ id: 'u1', role: 'teacher', email: 't@x.com', last_active_at: '2026-01-01' }];
      else if (table === 'student_progress') data = [{ user_id: 'u1', data: {}, updated_at: '2026-01-01' }];
      else if (table === 'test_scores') data = [{ user_id: 'u1', volume_id: 'starter', score: 80, total: 100, created_at: '2026-01-01' }];
      else if (table === 'activity_log') data = [{ user_id: 'u1', type: 'study', created_at: '2026-01-01' }];
      return Promise.resolve({ data, error: null }).then(resolve);
    }
  };
  return c;
}
const supabaseMock = {
  createClient: function () {
    return {
      auth: {
        getSession: function () { return Promise.resolve({ data: { session: session } }); },
        onAuthStateChange: function (cb) { authCallback = cb; return { data: { subscription: {} } }; },
        signInWithOAuth: function () {
          session = { user: { id: 'u1', email: 't@x.com', user_metadata: { full_name: 'Teacher' } } };
          if (authCallback) authCallback('SIGNED_IN', session);
          return Promise.resolve({ data: {}, error: null });
        },
        signOut: function () {
          session = null; if (authCallback) authCallback('SIGNED_OUT', null);
          return Promise.resolve({ error: null });
        }
      },
      from: chain
    };
  }
};
const sandbox = {
  console: console,
  setTimeout: setTimeout, clearTimeout: clearTimeout,
  navigator: { onLine: false },
  localStorage: {
    getItem: function (k) { return store[k] === undefined ? null : store[k]; },
    setItem: function (k, v) { store[k] = String(v); }
  },
  location: { origin: 'https://example.github.io', pathname: '/repo/' },
  Date: Date, Promise: Promise, JSON: JSON,
  window: null
};
sandbox.window = sandbox;
sandbox.window.supabase = supabaseMock;
sandbox.window.addEventListener = function () {};
vm.createContext(sandbox);
vm.runInContext(`
  window.GF = { config: { supabase: { url: 'https://example.supabase.co', anonKey: 'anon', redirectTo: '' } } };
`, sandbox);
vm.runInContext(fs.readFileSync(path.join(root, 'js', 'supabase-client.js'), 'utf8'), sandbox);
const GF = sandbox.window.GF;

(async function () {
  const checks = [];
  function ok(name, cond) { checks.push([name, !!cond]); }
  ok('configured', GF.auth.configured === true);
  let userSeen = null;
  GF.auth.onChange(function (u) { userSeen = u; });
  await GF.auth.signIn();
  ok('sign-in callback', userSeen && userSeen.uid === 'u1');
  ok('enabled after sign-in', GF.auth.enabled === true);

  GF.auth.logAnswer({ unit_id: 'starter-u1', section: 'A', exercise_id: 'x1', category: 'Grammar', correct: true });
  GF.auth.logTest({ volume_id: 'starter', score: 7, total: 10 });
  GF.auth.logActivity('study', { hash: '#/unit/starter-u1/A' });
  GF.auth.logBank('vocab', 'Hallo', 1);
  const queued = JSON.parse(store['gfSupabaseQueue'] || '[]');
  ok('offline queue has 4 rows', queued.length === 4);

  sandbox.navigator.onLine = true;
  const sent = await GF.auth.flushQueue();
  ok('flushed 4 rows', sent === 4);
  ok('queue emptied', JSON.parse(store['gfSupabaseQueue']).length === 0);
  ok('rows inserted into right tables', inserted.map(x => x.table).join(',') === 'exercise_answers,test_scores,activity_log');
  ok('bank progress upserted', upserts.some(x => x.table === 'bank_progress'));

  const cloud = await GF.auth.load();
  ok('cloud progress loaded', cloud && cloud.units['starter-u1'].sections.A === true);
  GF.auth.save({ units: {} }, true);
  await new Promise(r => setTimeout(r, 30));
  ok('progress upserted', upserts.some(x => x.table === 'student_progress'));

  const data = await GF.auth.teacherData();
  ok('teacher data', data.profiles.length === 1 && data.tests.length === 1);

  await GF.auth.signOut();
  ok('sign-out clears user', GF.auth.user() === null && GF.auth.enabled === false);

  let failed = 0;
  checks.forEach(([name, pass]) => { console.log((pass ? 'PASS  ' : 'FAIL  ') + name); if (!pass) failed++; });
  console.log(failed ? '\nFAILED: ' + failed : '\nAll ' + checks.length + ' Supabase client checks passed.');
  process.exit(failed ? 1 : 0);
})();
