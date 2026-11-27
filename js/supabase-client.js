/* GERMAN FILE — Supabase authentication, per-student cloud storage, offline queue.
 * No service-role key is ever used here: only the public anon key + RLS. */
(function () {
  'use strict';
  const GF = (window.GF = window.GF || {});
  const cfg = (GF.config && GF.config.supabase) || {};
  const hasClient = !!(window.supabase && cfg.url && cfg.anonKey);
  let client = null, user = null, listener = null, saveTimer = null, flushing = false;
  const QUEUE_KEY = 'gfSupabaseQueue';

  if (hasClient) {
    try {
      client = window.supabase.createClient(cfg.url, cfg.anonKey, {
        auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
      });
      client.auth.getSession().then(function (res) {
        applySession(res && res.data && res.data.session);
      });
      client.auth.onAuthStateChange(function (_event, session) {
        applySession(session);
      });
    } catch (e) {
      console.warn('GERMAN FILE: Supabase client could not be created — local mode.', e);
      client = null;
    }
  }

  function applySession(session) {
    const authUser = session && session.user;
    if (!authUser) {
      user = null;
      if (listener) listener(null);
      return;
    }
    const base = {
      uid: authUser.id,
      id: authUser.id,
      name: (authUser.user_metadata && (authUser.user_metadata.full_name || authUser.user_metadata.name)) ||
        (authUser.email ? authUser.email.split('@')[0] : 'Student'),
      email: authUser.email,
      photo: (authUser.user_metadata && (authUser.user_metadata.avatar_url || authUser.user_metadata.picture)) || '',
      role: 'student'
    };
    user = base;
    if (listener) listener(base);
    if (client) {
      client.from('profiles').select('role,last_active_at').eq('id', base.id).maybeSingle()
        .then(function (res) {
          if (res && res.data) {
            user = Object.assign({}, base, res.data);
            if (listener) listener(user);
          }
        });
    }
  }

  /* ---------------- offline operation queue ---------------- */
  function getQueue() {
    try { return JSON.parse(localStorage.getItem(QUEUE_KEY) || '[]'); } catch (e) { return []; }
  }
  function setQueue(q) {
    try { localStorage.setItem(QUEUE_KEY, JSON.stringify(q.slice(-800))); } catch (e) { /* ignore */ }
  }
  function queue(table, row, upsert) {
    const q = getQueue();
    q.push({ table: table, row: row, at: Date.now(), upsert: !!upsert });
    setQueue(q);
  }
  async function flushQueue() {
    if (!client || !user || !navigator.onLine || flushing) return 0;
    flushing = true;
    let sent = 0;
    try {
      const q = getQueue();
      const remaining = [];
      for (const op of q) {
        const query = client.from(op.table);
        const res = op.upsert
          ? await query.upsert(op.row, { onConflict: 'user_id,bank,item_key' }).select('user_id').single()
          : await query.insert(op.row).select('id').single();
        if (res.error) remaining.push(op); else sent++;
      }
      setQueue(remaining);
    } catch (e) { /* keep queue for the next connection */ }
    flushing = false;
    return sent;
  }
  if (typeof window.addEventListener === 'function') {
    window.addEventListener('online', function () {
      flushQueue().then(function () { if (GF.auth.currentData) GF.auth.save(GF.auth.currentData, true); });
    });
  }

  /* ---------------- public API ---------------- */
  function signIn() {
    if (!client) {
      window.location.hash = '#/profile';
      return Promise.reject(new Error('Supabase is not configured'));
    }
    const redirect = cfg.redirectTo || (window.location.origin + window.location.pathname);
    return client.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: redirect, queryParams: { prompt: 'select_account' } }
    });
  }
  function signOut() {
    GF.auth.currentData = null;
    return client ? client.auth.signOut() : Promise.resolve();
  }
  function load() {
    if (!client || !user) return Promise.resolve(null);
    return client.from('student_progress').select('data').eq('user_id', user.id).maybeSingle()
      .then(function (res) { return res && res.data ? res.data.data : null; })
      .catch(function () { return null; });
  }
  function save(data, immediate) {
    GF.auth.currentData = data;
    clearTimeout(saveTimer);
    const run = function () {
      if (!client || !user || !navigator.onLine) return;
      client.from('student_progress').upsert({
        user_id: user.id, data: data, updated_at: new Date().toISOString()
      }, { onConflict: 'user_id' }).then(function () { /* silent */ });
      client.from('profiles').update({ last_active_at: new Date().toISOString() }).eq('id', user.id)
        .then(function () { /* silent */ });
      flushQueue();
    };
    if (immediate) run(); else saveTimer = setTimeout(run, 800);
  }

  function logActivity(type, payload) {
    if (!user) return;
    queue('activity_log', { user_id: user.id, type: type, payload: payload || {}, created_at: new Date().toISOString() });
    if (client && navigator.onLine) flushQueue();
  }
  function logAnswer(row) {
    if (!user) return;
    queue('exercise_answers', Object.assign({ user_id: user.id, created_at: new Date().toISOString() }, row));
    if (client && navigator.onLine) flushQueue();
  }
  function logTest(row) {
    if (!user) return;
    queue('test_scores', Object.assign({ user_id: user.id, created_at: new Date().toISOString() }, row));
    if (client && navigator.onLine) flushQueue();
  }
  function logBank(bank, itemKey, seenCount) {
    if (!user) return;
    queue('bank_progress', {
      user_id: user.id, bank: bank, item_key: itemKey,
      seen_count: seenCount || 1, last_seen_at: new Date().toISOString()
    }, true);
    if (client && navigator.onLine) flushQueue();
  }
  function teacherData() {
    if (!client || !user) return Promise.resolve({ error: 'Not signed in' });
    return Promise.all([
      client.from('profiles').select('*').order('last_active_at', { ascending: false }),
      client.from('student_progress').select('user_id,data,updated_at'),
      client.from('test_scores').select('user_id,volume_id,score,total,created_at').order('created_at', { ascending: false }),
      client.from('activity_log').select('user_id,type,payload,created_at').order('created_at', { ascending: false }).limit(400)
    ]).then(function (r) {
      if (r.some(function (x) { return x && x.error; })) return { error: 'Teacher access denied' };
      return {
        profiles: (r[0].data || []),
        progress: (r[1].data || []),
        tests: (r[2].data || []),
        activity: (r[3].data || [])
      };
    }).catch(function () { return { error: 'Teacher access denied' }; });
  }

  GF.auth = {
    configured: !!client,
    isTeacher: function () { return !!(user && user.role === 'teacher'); },
    user: function () { return user; },
    onChange: function (fn) { listener = fn; if (fn) fn(user); },
    signIn: signIn,
    signOut: signOut,
    load: load,
    save: save,
    logActivity: logActivity,
    logAnswer: logAnswer,
    logTest: logTest,
    logBank: logBank,
    teacherData: teacherData,
    flushQueue: flushQueue,
    currentData: null
  };
  Object.defineProperty(GF.auth, 'enabled', {
    get: function () { return !!(client && user); }
  });
})();
