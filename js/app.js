/* GERMAN FILE — SPA router, book-like rendering, exercises, audio and progress. */
(function () {
  'use strict';
  const GF = window.GF;
  const app = document.getElementById('app');
  const nav = document.getElementById('mainNav');
  const navToggle = document.getElementById('navToggle');
  const toastEl = document.getElementById('toast');
  const SECTIONS = GF.sectionOrder;
  const META = GF.sectionMeta;

  /* ---------------- persistence (per-user, with Supabase sync) ---------------- */
  function storageKey() {
    const u = GF.auth && GF.auth.user();
    return u ? 'gfProgress:user:' + u.uid : 'gfProgress:guest';
  }
  function loadProgress() {
    try {
      let raw = localStorage.getItem(storageKey());
      if (!raw) raw = localStorage.getItem('gfProgress'); /* migrate early local data */
      const p = raw ? JSON.parse(raw) : null;
      return p && typeof p === 'object' ? p : {};
    } catch (e) { return {}; }
  }
  let progress = loadProgress();
  function computeProgressSummary() {
    const volumes = {}, units = {};
    GF.volumes.forEach(function (v) {
      volumes[v.id] = {
        name: v.name, cefr: v.cefr, percent: volumePercent(v),
        completedSections: v.units.reduce(function (n, u) { return n + doneCount(u); }, 0),
        workbookDone: v.units.filter(function (u) { return unitProgress(u.id).wb; }).length
      };
    });
    GF.units.forEach(function (u) {
      units[u.id] = { percent: unitPercent(u), completed: doneCount(u),
        workbook: !!unitProgress(u.id).wb, title: u.title };
    });
    return { volumes: volumes, units: units, overall: overallPercent(), at: Date.now() };
  }
  function saveProgress() {
    progress.summary = computeProgressSummary();
    try { localStorage.setItem(storageKey(), JSON.stringify(progress)); } catch (e) { /* storage may be blocked */ }
    if (GF.auth && GF.auth.user()) GF.auth.save(progress);
  }
  function unitProgress(id) {
    if (!progress.units) progress.units = {};
    if (!progress.units[id]) progress.units[id] = { sections: {}, wb: false };
    if (!progress.units[id].sections) progress.units[id].sections = {};
    return progress.units[id];
  }
  function isDone(unitId, letter) { return !!(progress.units && progress.units[unitId] && progress.units[unitId].sections && progress.units[unitId].sections[letter]); }
  function doneCount(unit) { return SECTIONS.filter(function (l) { return isDone(unit.id, l); }).length; }
  function unitPercent(unit) { return Math.round(doneCount(unit) / SECTIONS.length * 100); }
  function volumePercent(volume) {
    const total = volume.units.length * SECTIONS.length;
    const done = volume.units.reduce(function (sum, u) { return sum + doneCount(u); }, 0);
    return Math.round(done / total * 100);
  }
  function overallPercent() {
    const total = GF.units.length * SECTIONS.length;
    const done = GF.units.reduce(function (sum, u) { return sum + doneCount(u); }, 0);
    return Math.round(done / total * 100);
  }
  function firstTodo(unit) {
    for (let i = 0; i < SECTIONS.length; i++) if (!isDone(unit.id, SECTIONS[i])) return SECTIONS[i];
    return 'A';
  }
  let lastStudyHash = '';
  function currentContext() {
    const parts = currentRoute();
    return {
      unitId: parts[0] === 'unit' ? parts[1] : '',
      section: parts[0] === 'unit' ? (parts[2] || 'A') : '',
      volumeId: parts[0] === 'volume' ? parts[1] : '',
      hash: location.hash || '#/home'
    };
  }
  function logActivity(type, payload) {
    progress.activity = (progress.activity || []).concat([{
      type: type, payload: payload || {}, at: Date.now()
    }]).slice(-150);
    if (GF.auth && GF.auth.logActivity) GF.auth.logActivity(type, payload || {});
  }
  function markStudyLocation(parts) {
    const studyPages = ['unit', 'volume', 'workbook', 'bank', 'skill', 'test', 'review', 'video', 'books'];
    if (studyPages.indexOf(parts[0]) < 0) return;
    const hash = location.hash || '#/home';
    if (hash === lastStudyHash) return;
    lastStudyHash = hash;
    const ctx = currentContext();
    progress.lastLocation = {
      hash: hash,
      unitId: ctx.unitId || null,
      section: ctx.section || null,
      volumeId: ctx.volumeId || null,
      title: ctx.unitId && GF.unitById[ctx.unitId] ? GF.unitById[ctx.unitId].title : '',
      at: Date.now()
    };
    if (ctx.unitId || ctx.volumeId) logActivity('study', { hash: hash, unitId: ctx.unitId });
    saveProgress();
  }
  function recordBankProgress(bank, key, label) {
    progress.banks = progress.banks || {};
    progress.banks[bank] = progress.banks[bank] || {};
    const old = progress.banks[bank][key] || { seen: 0 };
    progress.banks[bank][key] = { seen: (old.seen || 0) + 1, at: Date.now(), label: label || '' };
    if (GF.auth && GF.auth.logBank) GF.auth.logBank(bank, key, progress.banks[bank][key].seen);
    if (GF.auth && GF.auth.logActivity) GF.auth.logActivity('bank_review', { bank: bank, key: key });
    saveProgress();
  }
  function recordResult(cat, correct, key) {
    if (!cat) cat = 'Review';
    progress.weak = progress.weak || {};
    progress.strong = progress.strong || {};
    if (correct) progress.strong[cat] = (progress.strong[cat] || 0) + 1;
    else progress.weak[cat] = (progress.weak[cat] || 0) + 1;
    if (key) {
      progress.results = progress.results || {};
      progress.results[key] = { correct: !!correct, at: Date.now() };
    }
    const ctx = currentContext();
    if (GF.auth && GF.auth.logAnswer) {
      GF.auth.logAnswer({
        unit_id: ctx.unitId || null,
        section: ctx.section || null,
        exercise_id: key || null,
        category: cat,
        correct: !!correct,
        payload: {}
      });
    }
    logActivity('answer', { category: cat, correct: !!correct, unitId: ctx.unitId });
    saveProgress();
  }

  let toastTimer;
  function toast(message) {
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 2600);
  }
  const esc = GF.esc;

  function updateAuthUI() {
    const box = document.getElementById('authBox');
    if (!box) return;
    const user = GF.auth && GF.auth.user();
    if (user) {
      box.innerHTML = '<a class="auth-pill" href="#/profile" title="' + esc(user.email) + '">' +
        (user.photo ? '<img src="' + esc(user.photo) + '" alt="">' : '<span class="auth-initial">' + esc(user.name.charAt(0).toUpperCase()) + '</span>') +
        '<span class="auth-name">' + esc(user.name) + '</span></a>';
    } else {
      box.innerHTML = '<button class="auth-signin" data-act="signin" title="' +
        (GF.auth && GF.auth.enabled ? 'Sign in with Google' : 'Configure Supabase to enable Gmail sign-in') + '">' +
        '<span>G</span> ' + (GF.auth && GF.auth.enabled ? 'Sign in' : 'Local mode') + '</button>';
    }
  }

  /* ---------------- speech ---------------- */
  function speak(text, rate) {
    if (!('speechSynthesis' in window)) { toast('مرورگر شما قابلیت صوتی را پشتیبانی نمیکند.'); return; }
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(String(text || ''));
      utter.lang = 'de-DE';
      utter.rate = rate || 1;
      const voices = window.speechSynthesis.getVoices() || [];
      const german = voices.filter(function (v) { return /de(-|_)?DE/i.test(v.lang); })[0];
      if (german) utter.voice = german;
      window.speechSynthesis.speak(utter);
    } catch (e) { toast('پخش صوت در این مرورگر در دسترس نیست.'); }
  }

  /* Embedded German audio (generated by tools/generate-assets.js). Fallback: browser TTS. */
  function gfHash(str) {
    let h = 0x811c9dc5;
    for (let i = 0; i < String(str).length; i++) {
      h ^= String(str).charCodeAt(i);
      h = Math.imul(h, 0x01000193) >>> 0;
    }
    return ('00000000' + h.toString(16)).slice(-8);
  }
  function playAudio(text, rate) {
    const base = GF.audioBase || 'assets/audio/';
    const key = gfHash(String(text || '').trim());
    const seq = ((GF.audioSeq && GF.audioSeq[key]) || [key]).map(function (f) {
      return String(f).indexOf('.mp3') >= 0 ? f : f + '.mp3';
    });
    let i = 0;
    function next() {
      if (i >= seq.length) return;
      const file = seq[i++];
      const a = new Audio(base + file);
      a.playbackRate = rate || 1;
      let used = false;
      a.onended = function () { if (!used) next(); };
      a.onerror = function () { if (!used) { used = true; speak(text, rate); } };
      const p = a.play();
      if (p && p.catch) p.catch(function () { if (!used) { used = true; speak(text, rate); } });
    }
    next();
  }

  /* ---------------- small HTML builders ---------------- */
  function audioBtn(text, label, rate) {
    return '<button class="mini-audio" data-act="audio" data-text="' + esc(text) + '" data-rate="' + (rate || 1) + '">▶ ' + (label || 'Listen') + '</button>';
  }
  function mcq(id, question, options, answer, why, cat) {
    const qEn = GF.enMap && GF.enMap[String(question).trim()];
    return '<div class="exercise" data-exid="' + esc(id) + '" data-answer="' + esc(answer) + '" data-why="' + esc(why || '') + '" data-cat="' + esc(cat || '') + '">' +
      '<div class="qtext" dir="auto">' + esc(question) + '</div>' +
      (qEn && qEn !== question ? '<span class="en-line">' + esc(qEn) + '</span>' : '') +
      '<div class="options">' + options.map(function (o, i) {
        const oEn = GF.enMap && GF.enMap[String(o).trim()];
        return '<label class="option" data-opt="' + i + '"><input type="radio" name="' + esc(id) + '" value="' + i + '">' +
          '<span dir="auto">' + esc(o) + (oEn && oEn !== o ? '<span class="en-line">' + esc(oEn) + '</span>' : '') + '</span></label>';
      }).join('') + '</div>' +
      '<div class="btn-row"><button class="btn sm" data-act="check-mcq">Check answer</button></div>' +
      '<div class="fbk"></div></div>';
  }
  function fill(id, items, cat) {
    return '<div class="exercise" data-exid="' + esc(id) + '" data-cat="' + esc(cat || '') + '">' +
      items.map(function (it, i) {
        return '<div class="fill-row"><label dir="auto">' + esc(it.prompt) + '</label>' +
          '<input data-answer="' + esc(it.answer) + '" autocomplete="off" spellcheck="false">' +
          (it.hint ? '<span class="tiny muted">' + esc(it.hint) + '</span>' : '') +
          '<span class="answer-line tiny"></span></div>';
      }).join('') +
      '<div class="btn-row"><button class="btn sm" data-act="check-fill">Check answers</button></div>' +
      '<div class="fbk"></div></div>';
  }
  function buildExercise(id, answer, tokens, cat) {
    return '<div class="exercise" data-exid="' + esc(id) + '" data-answer="' + esc(answer) + '" data-cat="' + esc(cat || '') + '">' +
      '<div class="tiny muted">کلمات را به ترتیب درست مرتب کنید / Put the words in the right order:</div>' +
      '<div class="token-bank">' + tokens.map(function (t) {
        return '<button class="token" data-act="token" data-token="' + esc(t) + '">' + esc(t) + '</button>';
      }).join('') + '</div>' +
      '<div class="answer-slot" data-slot></div>' +
      '<div class="btn-row"><button class="btn sm ghost" data-act="clear-tokens">Reset</button>' +
      '<button class="btn sm" data-act="check-build">Check sentence</button></div>' +
      '<div class="fbk"></div></div>';
  }
  function recorder(target, label) {
    return '<div class="recorder" data-target-text="' + esc(target) + '">' +
      '<div class="btn-row">' +
      '<button class="btn sm" data-act="rec" data-target="' + esc(target) + '">🎙 ' + (label || 'Record your voice') + '</button>' +
      audioBtn(target, 'Model', 1) + audioBtn(target, 'Slow model', 0.65) +
      '</div>' +
      '<div class="rec-status tiny muted">اگر میکروفون در دسترس نباشد، آنچه را شنیدید یا گفتید در کادر بنویسید و مقایسه کنید.</div>' +
      '<input class="text-input rec-input" style="min-height:44px;margin-top:8px" placeholder="your answer here (German) / پاسخ خود را بنویسید" dir="auto">' +
      '<div class="btn-row"><button class="btn sm" data-act="compare">Compare with model</button></div>' +
      '<div class="fbk"></div></div>';
  }
  function completeBar(unit, letter, label) {
    return '<div class="btn-row" style="margin-top:24px">' +
      '<button class="btn accent" data-act="complete" data-unit="' + esc(unit.id) + '" data-letter="' + letter + '">✓ ' + (label || 'Mark section complete') + '</button>' +
      '</div>';
  }
  function block(title, content, rtl) {
    return '<div class="block"><h3>' + esc(title) + '</h3><div' + (rtl ? ' class="fa" dir="rtl"' : '') + '>' + content + '</div></div>';
  }
  function dialogHtml(rows, withTranslation) {
    return '<div class="dialogue">' + rows.map(function (row, i) {
      return '<div class="bubble' + (row.speaker === 'B' || i % 2 === 1 ? ' right' : '') + '">' +
        '<span class="bubble-avatar">' + esc(String(row.speaker).charAt(0).toUpperCase()) + '</span>' +
        '<b>' + esc(row.speaker) + '</b><span class="de" dir="auto">' + esc(row.de) + '</span>' +
        (row.en ? '<span class="en-line">' + esc(row.en) + '</span>' : '') +
        (withTranslation ? '<span class="fa">' + esc(row.fa) + '</span>' : '') +
        '<span class="mini-audio">' + audioBtn(row.de, 'Listen', 1) + '</span></div>';
    }).join('') + '</div>';
  }

  /* ---------------- section renderers ---------------- */
  function renderSection(unit, letter) {
    const s = unit.sections[letter];
    if (!s) return '<div class="empty">Section not found.</div>';
    switch (s.kind) {
      case 'grammar': return renderGrammar(unit, s);
      case 'vocabulary': return renderVocab(unit, s);
      case 'practical': return renderPractical(unit, s);
      case 'pronunciation': return renderPron(unit, s);
      case 'listening': return renderListening(unit, s);
      case 'speaking': return renderSpeaking(unit, s);
      case 'reading': return renderReading(unit, s);
      case 'writing': return renderWriting(unit, s);
      case 'review': return renderReview(unit, s);
      default: return '';
    }
  }

  function renderGrammar(unit, s) {
    let h = '<div class="card">';
    h += block('توضیح گرامر / Grammar explanation', esc(s.fa), true);
    h += block('ساختار و فرمول / Structure', '<div class="formula">' + esc(s.formula) + '</div>');
    h += block('مثالهای آلمانی / Examples',
      '<div class="lang-key"><span>DE = Deutsch</span><span>EN = English</span><span>FA = فارسی</span></div>' +
      '<table class="ex-table"><thead><tr><th>Deutsch</th><th>English</th><th>فارسی</th><th></th></tr></thead><tbody>' +
      s.examples.map(function (x) {
        return '<tr><td class="de" dir="auto">' + esc(x.de) + '</td>' +
          '<td><span class="en-line">' + esc(x.en || '') + '</span></td>' +
          '<td class="fa">' + esc(x.fa) + '</td><td>' + audioBtn(x.de, '▶') + '</td></tr>';
      }).join('') + '</tbody></table>');
    h += '<h3>تمرین مرحلهای / Step-by-step practice</h3>';
    h += fill('g-steps-' + unit.id, s.steps.map(function (x) { return { prompt: x.prompt, hint: '' }; }), 'Grammar');
    h += '<h3>آزمون کوتاه / Quick test</h3>';
    h += mcq('g-quiz-' + unit.id, s.quiz.q, s.quiz.options, s.quiz.answer, s.quiz.why, 'Grammar');
    h += completeBar(unit, 'A');
    return h + '</div>';
  }

  function renderVocab(unit, s) {
    let h = '<div class="card">';
    h += block('مجموعه واژگان / Lexical set: ' + s.setName + (s.setNameEn ? ' — ' + esc(s.setNameEn) : ''),
      '<div class="lang-key"><span>DE = Deutsch</span><span>EN = English</span><span>FA = فارسی</span></div>' +
      '<p class="fa">واژگان این واحد را همراه با حرف تعریف (Artikel)، شکل جمع (Plural) و تلفظ آنها یاد بگیرید. هر کارت شامل معنای انگلیسی و فارسی است.</p>', true);
    h += '<div class="word-grid">' + s.words.map(function (w) {
      return '<div class="word-card">' +
        '<div class="w-head"><span class="w-word" dir="auto">' + esc(w.de) + '</span>' +
        '<span class="w-art">' + esc(w.artikel === '—' ? '' : w.artikel) + '</span></div>' +
        '<span class="w-ipa">' + esc(w.ipa) + '</span>' +
        '<span class="en-line">' + esc(w.en || '') + '</span>' +
        '<div class="w-fa fa">' + esc(w.fa) + (w.plural !== '—' ? ' · plural: ' + esc(w.plural) : '') + '</div>' +
        '<div class="w-ex"><span dir="auto">' + esc(w.example) + '</span>' +
        '<span class="en-line">' + esc(w.exampleEn || '') + '</span><br>' +
        '<span class="fa tiny">' + esc(w.exampleFa) + '</span></div>' +
        '<div style="margin-top:8px">' + audioBtn(w.de, 'Listen', 1) + audioBtn(w.example, 'Example', 0.9) + '</div></div>';
    }).join('') + '</div>';
    h += '<h3 style="margin-top:20px">تثبیت واژگان / Consolidation</h3>';
    h += mcq('v-quiz-' + unit.id, s.exercise.q, s.exercise.options, s.exercise.answer, s.exercise.why, 'Vocabulary');
    if (s.words.length) {
      const w = s.words[0];
      h += fill('v-fill-' + unit.id, [{ prompt: w.fa + ' → auf Deutsch', answer: w.de, hint: 'Artikel: ' + w.artikel }], 'Vocabulary');
    }
    h += completeBar(unit, 'B');
    return h + '</div>';
  }

  function renderPractical(unit, s) {
    let h = '<div class="card">';
    h += block('موقعیت / Situation', esc(s.situation), true);
    h += '<h3>دیالوگ دوطرفه / Two-way conversation</h3>' + dialogHtml(s.dialogue, true);
    h += block('اصطلاحات طبیعی / Natural expressions',
      '<div class="keywords">' + s.expressions.map(function (x) {
        return '<span class="keyword"><b dir="auto">' + esc(x.de) + '</b>' +
          (x.en ? '<span class="en-line">' + esc(x.en) + '</span>' : '') +
          ' — <span class="fa">' + esc(x.fa) + '</span></span>';
      }).join('') + '</div>');
    h += block('نقشآفرینی / Role-play', esc(s.roleplay), true);
    h += recorder(s.dialogue.length ? s.dialogue[0].de : s.expressions[0].de, 'Record your role-play');
    h += completeBar(unit, 'C');
    return h + '</div>';
  }

  function renderPron(unit, s) {
    let h = '<div class="card">';
    h += block('تمرکز تلفظ / Pronunciation focus', esc(s.focus), true);
    h += '<h3>حروف و ترکیبها / Letters & combinations</h3><div class="sound-grid">' +
      s.sounds.map(function (x) {
        return '<div class="sound-card"><b>' + esc(x.sound) + '</b><span dir="auto">' + esc(x.example) + '</span>' +
          '<i>' + esc(x.ipa) + '</i>' + audioBtn(x.example, '▶', 0.8) + '</div>';
      }).join('') + '</div>';
    h += block('تکیه کلمات / Word stress', esc(s.stress), true);
    h += block('آهنگ جمله / Sentence intonation', esc(s.intonation), true);
    h += '<h3>شنیدن و تکرار / Listen & repeat</h3><div class="lang-key"><span>DE = Deutsch</span><span>EN = English</span></div>' +
      '<div class="keywords">' + s.listen.map(function (item, i) {
        return '<span class="keyword"><span dir="auto">' + esc(item) + '</span>' +
          (s.listenEn && s.listenEn[i] ? '<span class="en-line">' + esc(s.listenEn[i]) + '</span>' : '') +
          '</span>';
      }).join('') + '</div>' +
      '<div class="audio-bar">' + s.listen.map(function (item) { return audioBtn(item, esc(item), 1); }).join('') + '</div>' +
      '<div class="audio-bar">' + s.listen.map(function (item) { return audioBtn(item, esc(item) + ' (slow)', 0.65); }).join('') + '</div>';
    h += '<h3 style="margin-top:18px">مقایسه تلفظ با الگو / Compare your pronunciation</h3>' +
      (s.modelEn ? '<p class="en-line">' + esc(s.modelEn) + '</p>' : '') +
      recorder(s.model, 'Record this phrase');
    h += completeBar(unit, 'D');
    return h + '</div>';
  }

  function renderListening(unit, s) {
    let h = '<div class="card">';
    h += '<div class="spread"><div><h3>' + esc(s.title) + '</h3><p class="small muted">گویندگان مختلف · سرعت معمولی و آهسته</p></div>' +
      '<div class="audio-bar">' + audioBtn(s.dialogue.map(function (r) { return r.de; }).join(' '), '▶ Normal speed', 1) +
      audioBtn(s.dialogue.map(function (r) { return r.de; }).join(' '), '▶ Slow speed', 0.65) + '</div></div>';
    h += '<p class="fa tiny">ابتدا بدون متن گوش دهید، سپس به پرسشها پاسخ دهید و در پایان متن پیادهشده را ببینید.</p>';
    h += '<h3>درک مطلب / Comprehension</h3>';
    s.questions.forEach(function (q, i) {
      h += mcq('l-q-' + unit.id + '-' + i, q.q, q.options, q.answer, '', 'Listening');
    });
    h += '<div class="btn-row"><button class="btn ghost sm" data-act="transcript">Show transcript / نمایش متن</button></div>';
    h += '<div id="transcript" hidden style="margin-top:12px">' + dialogHtml(s.dialogue, true) + '</div>';
    h += completeBar(unit, 'E');
    return h + '</div>';
  }

  function renderSpeaking(unit, s) {
    let h = '<div class="card">';
    h += block('خواسته تمرین / Speaking task', esc(s.prompt), true);
    h += '<h3>پاسخ الگو / Model answer</h3><div class="formula" style="font-family:inherit" dir="auto">' + esc(s.model) + '</div>' +
      (s.modelEn ? '<p class="en-line">' + esc(s.modelEn) + '</p>' : '') +
      '<div class="audio-bar">' + audioBtn(s.model, '▶ Model', 1) + audioBtn(s.model, '▶ Slow', 0.65) + '</div>';
    h += block('عبارات هدف / Target phrases',
      '<div class="keywords">' + s.targets.map(function (t) { return '<span class="keyword" dir="auto">' + esc(t) + '</span>'; }).join('') + '</div>');
    h += '<h3>پاسخ شفاهی و بازخورد / Record & get feedback</h3>' + recorder(s.model, 'Record your answer');
    h += completeBar(unit, 'F');
    return h + '</div>';
  }

  function renderReading(unit, s) {
    let h = '<div class="card">';
    h += '<div class="spread"><h3>' + esc(s.title) + '</h3>' +
      audioBtn(s.paragraphs.join(' '), '▶ Listen to the text', 0.9) + '</div>';
    h += '<div class="reading-text" style="margin-top:10px">' + s.paragraphs.map(function (p, i) {
      return '<p dir="auto">' + esc(p) + '</p>' +
        (s.paragraphsEn && s.paragraphsEn[i] ? '<p class="en-line">' + esc(s.paragraphsEn[i]) + '</p>' : '');
    }).join('') + '</div>';
    h += block('واژگان کلیدی / Key vocabulary',
      '<div class="keywords">' + s.keywords.map(function (k) {
        return '<span class="keyword"><b dir="auto">' + esc(k.de) + '</b>' +
          (k.en ? '<span class="en-line">' + esc(k.en) + '</span>' : '') +
          ' — <span class="fa">' + esc(k.fa) + '</span></span>';
      }).join('') + '</div>');
    h += '<h3 style="margin-top:18px">درک مطلب / Comprehension</h3>';
    s.questions.forEach(function (q, i) {
      h += mcq('r-q-' + unit.id + '-' + i, q.q, q.options, q.answer, '', 'Reading');
    });
    h += '<h3>پرسش تحلیلی / Analytical question</h3><div class="fa" style="margin-bottom:8px">' + esc(s.analytical.q) + '</div>';
    h += '<div class="exercise"><textarea class="text-input" data-analytical placeholder="پاسخ خود را بنویسید …"></textarea>' +
      '<div class="btn-row"><button class="btn sm ghost" data-act="guide">Show guide / راهنما</button></div>' +
      '<div class="result-box" hidden><span class="fa">' + esc(s.analytical.guide) + '</span></div></div>';
    h += completeBar(unit, 'G');
    return h + '</div>';
  }

  function renderWriting(unit, s) {
    let h = '<div class="card">';
    h += block('شرح تمرین / Writing task', esc(s.task), true);
    h += '<h3>جملهسازی / Sentence building</h3>' + buildExercise('w-build-' + unit.id, s.build.answer, s.build.tokens, 'Writing');
    h += '<h3>تکمیل متن / Gap fill</h3>' + fill('w-gaps-' + unit.id, s.gaps, 'Writing');
    h += '<h3>نوشتن پیام / Message & email</h3><div class="fa" style="margin-bottom:8px">' + esc(s.message.prompt) + '</div>' +
      (s.message.modelEn ? '<p class="en-line">' + esc(s.message.modelEn) + '</p>' : '');
    h += '<div class="exercise writing-box" data-model="' + esc(s.message.model) + '" data-corrections="' +
      esc(JSON.stringify(s.corrections)) + '" data-cat="Writing">' +
      '<textarea class="text-input" data-writing placeholder="Schreiben Sie hier auf Deutsch …" dir="auto"></textarea>' +
      '<div class="btn-row"><button class="btn sm" data-act="check-writing">تصحیح خودکار / Auto-correct</button>' +
      audioBtn(s.message.model, '▶ Model text', 0.9) + '</div><div class="fbk"></div></div>';
    h += block('خطاهای رایج / Common mistakes to avoid',
      '<table class="ex-table"><thead><tr><th>✗</th><th>✓</th><th>دلیل</th></tr></thead><tbody>' +
      s.corrections.map(function (c) {
        return '<tr><td dir="auto">' + esc(c.wrong) + '</td><td class="de" dir="auto">' + esc(c.right) + '</td><td class="fa">' + esc(c.why) + '</td></tr>';
      }).join('') + '</tbody></table>');
    h += completeBar(unit, 'H');
    return h + '</div>';
  }

  function renderReview(unit, s) {
    const up = unitProgress(unit.id);
    let h = '<div class="card">';
    h += '<div class="stat-grid">' +
      '<div class="stat"><b>' + doneCount(unit) + '/9</b><span>sections complete</span></div>' +
      '<div class="stat"><b>' + unit.sections.B.words.length + '</b><span>new words</span></div>' +
      '<div class="stat"><b>' + unit.sections.D.sounds.length + '</b><span>sounds</span></div>' +
      '<div class="stat"><b>' + (up.wb ? '✓' : '—') + '</b><span>workbook</span></div></div>';
    h += block('مرور گرامر / Grammar review', '<p class="fa">' + esc(s.summary.grammar) + '</p>', true);
    h += block('مرور واژگان / Vocabulary review', '<p dir="auto">' + esc(s.summary.vocab) + '</p>');
    h += block('مرور تلفظ / Pronunciation review', '<p dir="auto">' + esc(s.summary.pronunciation) + '</p>');
    h += '<h3>آزمون ترکیبی / Mixed test</h3>';
    s.quiz.forEach(function (q, i) {
      h += mcq('rev-' + unit.id + '-' + i, q.q, q.options, q.answer, q.why || '', 'Review');
    });
    const weak = progress.weak || {};
    const cats = ['Grammar', 'Vocabulary', 'Pronunciation', 'Listening', 'Speaking', 'Reading', 'Writing', 'Review'];
    h += block('تحلیل نقاط ضعف / Weakness analysis',
      '<div class="keywords">' + cats.map(function (c) {
        return '<span class="keyword">' + c + ': <b>' + (weak[c] || 0) + '</b></span>';
      }).join('') + '</div>');
    h += '<div class="btn-row"><a class="btn ghost sm" href="#/workbook/' + esc(unit.id) + '">Go to Workbook →</a></div>';
    h += completeBar(unit, 'I');
    return h + '</div>';
  }

  /* ---------------- page renderers ---------------- */
  function bookCard(v) {
    const pct = volumePercent(v);
    return '<a class="book" href="#/volume/' + esc(v.id) + '">' +
      '<div class="book-cover" style="background:linear-gradient(140deg,' + esc(v.color) + ',' + shade(v.color, -26) + ')">' +
      '<div class="bk-top"><span class="bk-no">' + esc(v.num) + '</span><span class="bk-cefr">' + esc(v.cefr) + '</span></div>' +
      '<div class="bk-title">' + esc(v.name) + '</div></div>' +
      '<div class="book-body"><div class="bk-meta">' + esc(v.cefrLabel) + ' · ' + esc(v.units.length) + ' Units</div>' +
      '<div class="progress thin"><span style="width:' + pct + '%"></span></div>' +
      '<div class="bk-foot"><span>' + pct + '% complete</span><span>Open book →</span></div></div></a>';
  }
  function shade(hex, amount) {
    const n = parseInt(hex.replace('#', ''), 16);
    const r = Math.max(0, Math.min(255, (n >> 16) + amount));
    const g = Math.max(0, Math.min(255, ((n >> 8) & 255) + amount));
    const b = Math.max(0, Math.min(255, (n & 255) + amount));
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }

  function homePage() {
    const pct = overallPercent();
    let doneUnits = GF.units.filter(function (u) { return doneCount(u) === SECTIONS.length; }).length;
    let h = '<section class="hero">' +
      '<p class="eyebrow">Nine volumes · one continuous journey</p>' +
      '<h1>GERMAN FILE</h1>' +
      '<p>Learn German. Speak with Confidence. A complete German course for Persian-speaking learners — from the first word to confident, independent German.</p>' +
      '<div class="btn-row"><a class="btn" href="#/volume/starter">Start with Starter →</a>' +
      '<a class="btn ghost" href="#/progress" style="color:#fff;border-color:rgba(255,255,255,.5)">My progress</a></div>' +
      '<div class="hero-art" aria-hidden="true"><span></span><span></span><span></span></div>' +
      '<div class="hero-stats"><div><b>' + GF.stats.volumes + '</b><span>Volumes</span></div>' +
      '<div><b>' + GF.stats.units + '</b><span>Units</span></div>' +
      '<div><b>' + GF.stats.words + '</b><span>Words</span></div>' +
      '<div><b>' + pct + '%</b><span>Your progress</span></div></div></section>';

    h += '<div class="section-head"><div><h2>The nine volumes</h2><p>Each book is independent — and connected to the one before it.</p></div>' +
      '<span class="chip level">A1.1 → C1.2</span></div>';
    h += '<div class="book-grid">' + GF.volumes.map(bookCard).join('') + '</div>';

    h += '<div class="section-head"><h2>How a German File unit works</h2></div>' +
      '<div class="card"><div class="lang-key"><span>DE · Deutsch — main language</span><span>EN · English — second language</span><span>FA · فارسی — explanations</span></div>' +
      '<p class="small muted">هر Unit دقیقاً از نه بخش پیوسته تشکیل شده است. ترتیب بخشها مسیر یادگیری را حفظ میکند و پیشرفت هر بخش ذخیره میشود. تمام متنها و واژگان آلمانی با ترجمه انگلیسی و فارسی و صوت کامل همراهاند.</p>' +
      '<div class="sec-chips" style="margin-top:12px">' + SECTIONS.map(function (l) {
        return '<span class="sec-chip done" style="background:' + META[l].color + '" title="' + esc(META[l].label) + '">' + l + '</span>';
      }).join('') + '</div>' +
      '<div class="row" style="margin-top:16px">' +
      '<a class="btn sm ghost" href="#/bank/grammar">Grammar Bank</a>' +
      '<a class="btn sm ghost" href="#/bank/vocab">Vocabulary Bank + Flashcards</a>' +
      '<a class="btn sm ghost" href="#/bank/pron">Pronunciation Bank</a>' +
      '<a class="btn sm ghost" href="#/workbook">Workbook</a></div></div>';
    h += '<p class="small muted center">Completed units: <b>' + doneUnits + '</b> / ' + GF.stats.units + '</p>';
    return h;
  }

  function booksPage() {
    let h = '<div class="section-head"><div><p class="eyebrow">The complete course</p><h1>STUDENT BOOK</h1>' +
      '<p class="small muted">ده جلد پیوسته، از ابتدای A1.1 تا مرحله تکمیلی C1.2. هر جلد یک کتاب مستقل و در عین حال به جلد قبل متصل است.</p></div></div>';
    h += '<div class="book-grid">' + GF.volumes.map(bookCard).join('') + '</div>';
    return h;
  }

  function volumePage(volume) {
    let h = '<div class="breadcrumb"><a href="#/home">HOME</a><span class="sep">/</span>' +
      '<a href="#/books">STUDENT BOOK</a><span class="sep">/</span><span>' + esc(volume.name) + '</span></div>';
    h += '<div class="card"><div class="spread"><div>' +
      '<p class="eyebrow">Volume ' + esc(volume.num) + ' · ' + esc(volume.meta) + '</p>' +
      '<h1>' + esc(volume.name) + '</h1>' +
      '<span class="chip level">CEFR ' + esc(volume.cefr) + ' · ' + esc(volume.cefrLabel) + '</span></div>' +
      '<div style="min-width:190px;max-width:320px;flex:1"><div class="spread small"><span>Volume progress</span><b>' + volumePercent(volume) + '%</b></div>' +
      '<div class="progress"><span style="width:' + volumePercent(volume) + '%"></span></div></div></div>' +
      '<div class="fa small" style="margin-top:16px">' + esc(volume.rationale) + '</div>' +
      '<h3 style="margin-top:16px">Can do</h3><ul class="fa small">' + volume.canDo.map(function (c) {
        return '<li>' + esc(c) + '</li>';
      }).join('') + '</ul></div>';

    h += '<div class="section-head"><div><h2>Units</h2><p>' + volume.units.length + ' units · each with sections A–I</p></div>' +
      '<a class="btn sm ghost" href="#/workbook">Go to Workbook →</a></div>';
    h += '<div class="unit-grid">' + volume.units.map(function (u) {
      const pct = unitPercent(u);
      return '<div class="unit-card"><div class="u-top"><div class="unit-no">' + u.number + '</div>' +
        '<div><h3>' + esc(u.title) + '</h3>' +
        (u.titleEn ? '<div class="en-line">' + esc(u.titleEn) + '</div>' : '') +
        '<div class="u-theme">' + esc(u.theme) + '</div>' +
        '<div class="fa tiny">' + esc(u.titleFa) + '</div></div></div>' +
        '<div class="sec-chips">' + SECTIONS.map(function (l) {
          const done = isDone(u.id, l);
          return '<a class="sec-chip' + (done ? ' done' : '') + '" style="background:' + META[l].color + '" ' +
            'href="#/unit/' + esc(u.id) + '/' + l + '" title="' + esc(META[l].label) + '">' + l + '</a>';
        }).join('') + '</div>' +
        '<div class="progress thin"><span style="width:' + pct + '%"></span></div>' +
        '<div class="u-foot"><span>' + doneCount(u) + '/9 sections</span>' +
        '<a href="#/unit/' + esc(u.id) + '/' + firstTodo(u) + '">Continue →</a></div></div>';
    }).join('') + '</div>';
    return h;
  }

  function unitPage(unit, letter) {
    if (!letter || !unit.sections[letter]) letter = firstTodo(unit);
    const meta = META[letter];
    let h = '<div class="breadcrumb"><a href="#/home">HOME</a><span class="sep">/</span>' +
      '<a href="#/volume/' + esc(unit.volumeId) + '">' + esc(unit.volumeName) + '</a><span class="sep">/</span>' +
      '<span>Unit ' + unit.number + ' · ' + esc(unit.title) + '</span></div>';
    h += '<div class="section-heading"><div class="section-letter" style="background:' + meta.color + '">' + letter + '</div>' +
      '<div><p class="eyebrow">Unit ' + unit.number + ' · ' + esc(unit.cefr) + '</p>' +
      '<h1>' + esc(meta.label) + '</h1><p><span dir="auto">' + esc(unit.title) + '</span>' +
      (unit.titleEn ? ' · <span class="en-line" style="display:inline">' + esc(unit.titleEn) + '</span>' : '') +
      ' — ' + esc(unit.theme) + '</p></div></div>';
    h += '<div class="spread small"><div class="progress" id="unitProgressBar" style="flex:1;max-width:520px">' +
      '<span style="width:' + unitPercent(unit) + '%"></span></div><b>' + doneCount(unit) + '/9 sections complete</b></div>';
    h += '<div class="tabs">' + SECTIONS.map(function (l) {
      return '<a class="tab' + (l === letter ? ' active' : '') + '" data-letter="' + l + '" ' +
        'style="' + (l === letter ? 'background:' + META[l].color : '') + '" ' +
        'href="#/unit/' + esc(unit.id) + '/' + l + '">' + l + '<small>' + esc(META[l].short) + '</small>' +
        (isDone(unit.id, l) ? '<span class="tick">✓</span>' : '') + '</a>';
    }).join('') + '</div>';
    h += renderSection(unit, letter);

    const idx = SECTIONS.indexOf(letter);
    h += '<div class="section-nav">';
    if (idx > 0) h += '<a class="btn ghost sm" href="#/unit/' + esc(unit.id) + '/' + SECTIONS[idx - 1] + '">← Previous section</a>';
    else h += '<span></span>';
    if (idx < SECTIONS.length - 1) h += '<a class="btn sm" href="#/unit/' + esc(unit.id) + '/' + SECTIONS[idx + 1] + '">Next section →</a>';
    else h += '<a class="btn sm" href="#/workbook/' + esc(unit.id) + '">Go to Workbook →</a>';
    h += '</div>';
    return h;
  }

  /* ---------------- workbook ---------------- */
  function workbookIndex() {
    let h = '<div class="section-head"><div><p class="eyebrow">Practice & consolidation</p><h1>WORKBOOK</h1>' +
      '<p class="small muted">تمرینهای تکمیلی هر Unit، بلافاصله پس از اتمام بخش مربوط در Student Book پیشنهاد میشوند.</p></div></div>';
    GF.volumes.forEach(function (v) {
      h += '<div class="card tight"><h3>' + esc(v.name) + ' <span class="chip">' + esc(v.cefr) + '</span></h3>' +
        '<div class="unit-grid" style="grid-template-columns:repeat(auto-fill,minmax(210px,1fr))">' +
        v.units.map(function (u) {
          const up = unitProgress(u.id);
          return '<a class="unit-card" href="#/workbook/' + esc(u.id) + '" style="gap:5px">' +
            '<div class="spread"><b>Unit ' + u.number + '</b><span class="chip">' + (up.wb ? 'done ✓' : 'to do') + '</span></div>' +
            '<div class="small" dir="auto">' + esc(u.title) + '</div></a>';
        }).join('') + '</div></div>';
    });
    return h;
  }

  function workbookPage(unit) {
    const wb = unit.workbook;
    let h = '<div class="breadcrumb"><a href="#/workbook">WORKBOOK</a><span class="sep">/</span>' +
      '<a href="#/volume/' + esc(unit.volumeId) + '">' + esc(unit.volumeName) + '</a><span class="sep">/</span><span>Unit ' + unit.number + '</span></div>';
    h += '<div class="card"><p class="eyebrow">' + esc(unit.volumeName) + ' · Unit ' + unit.number + '</p>' +
      '<h1>Workbook practice</h1><p class="small muted">' + esc(unit.title) + ' — ' + esc(unit.theme) + '</p></div>';
    h += '<div class="card"><h3>1. Grammar gaps</h3>' + fill('wb-gaps-' + unit.id, wb.gaps, 'Grammar') + '</div>';
    h += '<div class="card"><h3>2. Translation — فارسی به آلمانی</h3>' +
      fill('wb-tr-' + unit.id, wb.translations.map(function (t) {
        return { prompt: t.promptFa + ' →', answer: t.answer };
      }), 'Vocabulary') + '</div>';
    h += '<div class="card"><h3>3. Sentence building</h3>' +
      buildExercise('wb-build-' + unit.id, wb.build.answer, wb.build.tokens, 'Writing') + '</div>';
    h += '<div class="card"><h3>4. Vocabulary check</h3>' +
      wb.vocabQuiz.map(function (q, i) {
        return mcq('wb-v-' + unit.id + '-' + i, q.q, q.options, q.answer, q.why, 'Vocabulary');
      }).join('') + '</div>';
    h += '<div class="card"><h3>5. Grammar check</h3>' +
      mcq('wb-g-' + unit.id, wb.grammarQuiz.q, wb.grammarQuiz.options, wb.grammarQuiz.answer, wb.grammarQuiz.why, 'Grammar') + '</div>';
    h += '<div class="card"><h3>6. Consolidation test</h3>' +
      wb.consolidation.map(function (q, i) {
        return mcq('wb-c-' + unit.id + '-' + i, q.q, q.options, q.answer, q.why || '', 'Review');
      }).join('') + '</div>';
    h += '<div class="btn-row"><button class="btn accent" data-act="wb-done" data-unit="' + esc(unit.id) + '">✓ Complete workbook practice</button>' +
      '<a class="btn ghost" href="#/unit/' + esc(unit.id) + '/' + firstTodo(unit) + '">Continue in Student Book →</a></div>';
    return h;
  }

  /* ---------------- banks ---------------- */
  function bankPage(type) {
    const items = GF.banks[type] || [];
    let volumes = [''].concat(GF.volumes.map(function (v) { return v.id; }));
    let h = '<div class="section-head"><div><p class="eyebrow">Reference library</p><h1>' +
      (type === 'grammar' ? 'GRAMMAR BANK' : type === 'vocab' ? 'VOCABULARY BANK' : 'PRONUNCIATION BANK') + '</h1>' +
      '<p class="small muted">تمام مطالب تمام جلدها، همراه با ارجاع دقیق به Unit مربوطه.</p></div>' +
      '<span class="chip">' + items.length + ' entries</span></div>';
    h += '<div class="bank-tabs">' +
      '<a href="#/bank/grammar" class="' + (type === 'grammar' ? 'active' : '') + '">Grammar Bank</a>' +
      '<a href="#/bank/vocab" class="' + (type === 'vocab' ? 'active' : '') + '">Vocabulary Bank</a>' +
      '<a href="#/bank/pron" class="' + (type === 'pron' ? 'active' : '') + '">Pronunciation Bank</a></div>';
    h += '<div class="toolbar"><input type="search" id="bankSearch" placeholder="Search … جستوجو">' +
      '<select id="bankVolume"><option value="">All volumes</option>' +
      GF.volumes.map(function (v) { return '<option value="' + esc(v.id) + '">' + esc(v.name) + '</option>'; }).join('') +
      '</select></div>';
    h += '<div id="bankResults"></div>';
    return h;
  }

  function bankResults(type, query, volumeId) {
    const q = (query || '').toLowerCase().trim();
    let items = (GF.banks[type] || []).filter(function (x) {
      if (volumeId && x.volumeId !== volumeId) return false;
      if (!q) return true;
      const hay = JSON.stringify(x).toLowerCase();
      return hay.indexOf(q) >= 0;
    });
    if (!items.length) return '<div class="empty">هیچ موردی یافت نشد.</div>';
    if (type === 'vocab') {
      return '<div class="flash-grid">' + items.map(function (w) {
        return '<div class="flashcard" data-act="flip" data-bank="vocab" data-key="' + esc(w.de) + '" data-label="' + esc(w.de) + '"><div class="flashcard-inner">' +
          '<div class="flash-face flash-front"><b dir="auto">' + esc(w.de) + '</b>' +
          '<span>' + esc(w.artikel === '—' ? '' : w.artikel + ' · ') + esc(w.plural === '—' ? '' : w.plural) + '</span>' +
          '<span class="tiny">click to flip</span></div>' +
          '<div class="flash-face flash-back"><b class="fa">' + esc(w.fa) + '</b>' +
          (w.en ? '<span class="en-line">' + esc(w.en) + '</span>' : '') +
          '<span dir="auto">' + esc(w.example) + '</span>' +
          (w.exampleEn ? '<span class="en-line">' + esc(w.exampleEn) + '</span>' : '') +
          '<span class="tiny">' + esc(w.cefr) + ' · U' + w.unitNo + '</span></div></div></div>';
      }).join('') + '</div>';
    }
    if (type === 'grammar') {
      return '<div class="bank-list">' + items.map(function (g) {
        return '<div class="bank-item"><div class="spread"><h3 dir="auto">' + esc(g.name) + '</h3>' +
          '<a class="ref" href="#/unit/' + esc(g.unitId) + '/A">' + esc(g.volumeName) + ' · U' + g.unitNo + ' →</a></div>' +
          (g.nameEn ? '<p class="en-line">' + esc(g.nameEn) + '</p>' : '') +
          '<div class="btn-row"><button class="btn sm ghost" data-act="bank-review" data-bank="grammar" data-key="' +
          esc(g.unitId + ':' + g.name) + '" data-label="' + esc(g.name) + '">✓ Mark reviewed</button></div>' +
          '<div class="fa small">' + esc(g.fa) + '</div><div class="formula">' + esc(g.formula) + '</div>' +
          '<div class="small" style="margin-top:8px">' + g.examples.map(function (e) {
            return '<span dir="auto">' + esc(e.de) + '</span> <span class="en-line">' + esc(e.en || '') + '</span> ' +
              '<span class="fa muted">(' + esc(e.fa) + ')</span><br>';
          }).join('') + '</div></div>';
      }).join('') + '</div>';
    }
    return '<div class="bank-list">' + items.map(function (p) {
      return '<div class="bank-item"><div class="spread"><h3>' + esc(p.sound) + ' <span dir="auto">' + esc(p.example) + '</span></h3>' +
        '<a class="ref" href="#/unit/' + esc(p.unitId) + '/D">' + esc(p.volumeName) + ' · U' + p.unitNo + ' →</a></div>' +
        '<div class="formula">' + esc(p.ipa) + '</div>' +
        (p.en ? '<p class="en-line">' + esc(p.en) + '</p>' : '') +
        '<div class="btn-row"><button class="btn sm ghost" data-act="bank-review" data-bank="pron" data-key="' +
        esc(p.unitId + ':' + p.sound) + '" data-label="' + esc(p.sound + ' · ' + p.example) + '">✓ Mark reviewed</button></div>' +
        '<div class="fa small">' + esc(p.focus || '') + '</div>' +
        '<div class="audio-bar">' + audioBtn(p.example, '▶ Normal', 1) + audioBtn(p.example, '▶ Slow', 0.65) + '</div></div>';
    }).join('') + '</div>';
  }

  /* ---------------- skill hubs ---------------- */
  function skillPage(type) {
    const titles = { listening: 'LISTENING', speaking: 'SPEAKING', reading: 'READING', writing: 'WRITING' };
    const letters = { listening: 'E', speaking: 'F', reading: 'G', writing: 'H' };
    const notes = {
      listening: 'گوش دادن به مکالمات با گویندگان مختلف، سرعت معمولی و آهسته، پرسشهای درک مطلب و متن پیادهشده.',
      speaking: 'مکالمه تعاملی، ضبط صدا، بازخورد تلفظ و اصلاح اشتباهات با الگوی صوتی.',
      reading: 'متن متناسب با سطح، واژگان کلیدی، درک مطلب و پرسش تحلیلی.',
      writing: 'جملهسازی، تکمیل متن، نوشتن پیام و ایمیل و تصحیح خودکار با توضیح خطا.'
    };
    const letter = letters[type];
    let todo = GF.units.filter(function (u) { return !isDone(u.id, letter); }).slice(0, 6);
    let h = '<div class="section-head"><div><p class="eyebrow">Skill practice across all nine volumes</p><h1>' + titles[type] + '</h1>' +
      '<p class="small muted">' + notes[type] + '</p></div><span class="chip">' +
      GF.units.filter(function (u) { return isDone(u.id, letter); }).length + '/' + GF.units.length + ' done</span></div>';
    h += '<div class="card"><h3>Continuing practice — next units</h3><div class="unit-grid">' +
      (todo.length ? todo : GF.units.slice(0, 6)).map(function (u) {
        return '<a class="unit-card" href="#/unit/' + esc(u.id) + '/' + letter + '">' +
          '<div class="spread"><b>' + esc(u.volumeName) + '</b><span class="chip">' + esc(u.cefr) + '</span></div>' +
          '<div class="small">Unit ' + u.number + ' · ' + esc(u.title) + '</div>' +
          '<div class="tiny muted">' + (isDone(u.id, letter) ? 'done ✓' : 'to do') + '</div></a>';
      }).join('') + '</div></div>';
    h += '<div class="card"><h3>All units</h3>' + GF.volumes.map(function (v) {
      return '<div class="bank-item" style="margin-bottom:8px"><b>' + esc(v.name) + '</b> <span class="chip">' + esc(v.cefr) + '</span>' +
        '<div class="sec-chips" style="margin-top:8px">' + v.units.map(function (u) {
          return '<a class="sec-chip' + (isDone(u.id, letter) ? ' done' : '') + '" style="background:' +
            META[letter].color + '" href="#/unit/' + esc(u.id) + '/' + letter + '" title="' + esc(u.title) + '">' + u.number + '</a>';
        }).join('') + '</div></div>';
    }).join('') + '</div>';
    return h;
  }

  /* ---------------- video / review / progress / tests ---------------- */
  function videoPage() {
    let h = '<div class="section-head"><div><p class="eyebrow">Video script studio</p><h1>VIDEO</h1>' +
      '<p class="small muted">.Each scene is an original German script with audio narration and subtitles. No third-party copyrighted video is used.</p></div></div>';
    h += '<div class="toolbar"><select id="videoVolume">' + GF.volumes.map(function (v) {
      return '<option value="' + esc(v.id) + '">' + esc(v.name) + '</option>';
    }).join('') + '</select></div><div id="videoScenes"></div>';
    return h;
  }
  function videoScenes(volumeId) {
    const v = GF.volumeById[volumeId] || GF.volumes[0];
    return '<div class="section-head"><h2>' + esc(v.name) + ' — video scripts</h2></div>' +
      v.units.map(function (u) {
        return '<div class="card"><div class="spread"><h3>Unit ' + u.number + ' · ' + esc(u.title) + '</h3>' +
          '<a class="btn sm ghost" href="#/unit/' + esc(u.id) + '/C">Open section C →</a></div>' +
          u.sections.C.dialogue.map(function (row, i) {
            return '<div class="video-scene"><div class="scene-no">SCENE ' + (i + 1) + ' · ' + esc(row.speaker) + '</div>' +
              '<div class="de" dir="auto">' + esc(row.de) + '</div><div class="fa">' + esc(row.fa) + '</div>' +
              '<div class="audio-bar">' + audioBtn(row.de, '▶ Play line', 1) + audioBtn(row.de, '▶ Slow', 0.65) + '</div></div>';
          }).join('') + '</div>';
      }).join('');
  }

  function reviewPage() {
    const weak = progress.weak || {};
    const entries = Object.keys(weak).sort(function (a, b) { return weak[b] - weak[a]; });
    let h = '<div class="section-head"><div><p class="eyebrow">Consolidation across volumes</p><h1>REVIEW</h1>' +
      '<p class="small muted">مرور گرامر، واژگان و تلفظ همراه با آزمون ترکیبی و تحلیل نقاط ضعف.</p></div></div>';
    h += '<div class="card"><h3>Weakness analysis</h3>' + (entries.length ?
      '<ul class="weak-list">' + entries.map(function (c) {
        return '<li><b>' + esc(c) + '</b> — ' + weak[c] + ' needs review</li>';
      }).join('') + '</ul>' : '<p class="small muted">هنوز پاسخی ثبت نشده است. یک آزمون کوتاه شروع کنید.</p>') + '</div>';
    h += GF.volumes.map(function (v) {
      return '<div class="card tight"><div class="spread"><h3>' + esc(v.name) + '</h3><span class="chip">' + esc(v.cefr) + '</span></div>' +
        '<div class="sec-chips" style="margin-top:8px">' + v.units.map(function (u) {
          return '<a class="sec-chip' + (isDone(u.id, 'I') ? ' done' : '') + '" style="background:' + META.I.color +
            '" href="#/unit/' + esc(u.id) + '/I" title="Unit ' + u.number + ' review">' + u.number + '</a>';
        }).join('') + '</div></div>';
    }).join('');
    return h;
  }

  function profilePage() {
    const user = GF.auth && GF.auth.user();
    const enabled = GF.auth && GF.auth.enabled;
    let h = '<div class="section-head"><div><p class="eyebrow">Your account</p><h1>PROFILE</h1>' +
      '<p class="small muted">پیشرفت کاملاً به حساب شما متصل است؛ هر دانشجو از صفر شروع میکند و پیشرفتش در پروفایل خودش ذخیره میشود.</p></div></div>';
    if (!user) {
      h += '<div class="card profile-card"><div class="profile-avatar big">G</div><h2>ورود با Gmail</h2>' +
        '<p class="fa">برای ذخیره پیشرفت در حساب شخصی خود و دیدن آن از هر دستگاه، با Gmail وارد شوید.</p>' +
        (enabled ?
          '<div class="btn-row"><button class="btn accent" data-act="signin"><span class="gmark">G</span> Sign in with Google</button></div>' :
          '<div class="result-box bad"><b>حالت محلی (Local mode)</b><p class="small">برای فعالسازی ورود Gmail و ذخیره ابری، مراحل زیر را انجام دهید:</p>' +
          '<ol class="small fa"><li>در <a href="https://supabase.com/dashboard" target="_blank" rel="noopener">Supabase</a> یک پروژه رایگان بسازید.</li>' +
          '<li>فایل <code>supabase/schema.sql</code> را در SQL Editor اجرا کنید.</li>' +
          '<li>Authentication → Providers → Google را با client ID/Secret گوگل فعال کنید.</li>' +
          '<li><code>js/config.example.js</code> را به <code>js/config.js</code> کپی و URL و anon key را وارد کنید.</li>' +
          '<li>Site URL و Redirect URL را در Supabase تنظیم و دوباره بارگذاری کنید.</li></ol></div>') +
        '<p class="small muted" style="margin-top:14px">بدون ورود هم میتوانید درسها را بخوانید؛ پیشرفت فقط در همین مرورگر ذخیره میشود.</p></div>';
      return h;
    }
    const pct = overallPercent();
    const done = GF.units.reduce(function (n, u) { return n + doneCount(u); }, 0);
    h += '<div class="card profile-card"><div class="spread">' +
      '<div class="profile-id">' + (user.photo ? '<img class="profile-avatar" src="' + esc(user.photo) + '" alt="">' : '<div class="profile-avatar">' + esc(user.name.charAt(0).toUpperCase()) + '</div>') +
      '<div><h2 style="margin:0">' + esc(user.name) + '</h2><p class="small muted">' + esc(user.email) + '</p>' +
      '<span class="chip">' + (GF.auth.enabled ? 'Cloud sync on' : 'Local profile') + '</span> ' +
      (user.role === 'teacher' ? '<span class="chip level">Teacher</span>' : '') + '</div></div>' +
      '<div class="btn-row"><button class="btn ghost sm" data-act="signout">Sign out</button>' +
      (user.role === 'teacher' ? '<a class="btn sm" href="#/teacher">Teacher panel →</a>' : '') + '</div></div>';
    if (progress.lastLocation) {
      h += '<div class="card tight small"><b>آخرین محل مطالعه / Last studied:</b> ' +
        esc(progress.lastLocation.title || progress.lastLocation.hash) +
        ' <span class="muted">· ' + new Date(progress.lastLocation.at).toLocaleString() + '</span> ' +
        '<a href="' + esc(progress.lastLocation.hash) + '">ادامه →</a></div>';
    }
    h += '<div class="stat-grid">' +
      '<div class="stat"><b>' + pct + '%</b><span>Overall progress</span></div>' +
      '<div class="stat"><b>' + done + '</b><span>Sections done</span></div>' +
      '<div class="stat"><b>' + GF.units.filter(function (u) { return doneCount(u) === 9; }).length + '</b><span>Full units</span></div>' +
      '<div class="stat"><b>' + GF.units.filter(function (u) { return unitProgress(u.id).wb; }).length + '</b><span>Workbooks</span></div>' +
      '<div class="stat"><b>' + Object.keys(progress.results || {}).length + '</b><span>Answers logged</span></div>' +
      '<div class="stat"><b>' + (progress.activity || []).length + '</b><span>Activities</span></div></div>';
    h += '<div class="card"><div class="spread"><h2>Volume progress</h2><a class="btn sm ghost" href="#/progress">Full report →</a></div>' +
      GF.volumes.map(function (v) {
        const p = volumePercent(v);
        return '<div class="volume-row"><div class="spread"><b>' + esc(v.name) + '</b><span class="small">' + esc(v.cefr) + ' · ' + p + '%</span></div>' +
          '<div class="progress thin"><span style="width:' + p + '%"></span></div></div>';
      }).join('') + '</div>';
    h += '<div class="card"><h3>Account actions</h3><div class="btn-row">' +
      '<a class="btn ghost sm" href="#/progress">My progress</a>' +
      '<button class="btn ghost sm" data-act="reset-progress">Reset my progress (start from zero)</button></div></div>';
    return h;
  }

  function percentFromRecord(record) {
    if (!record || !record.units) return 0;
    let done = 0, total = GF.units.length * SECTIONS.length;
    GF.units.forEach(function (u) {
      const up = record.units[u.id];
      if (up && up.sections) SECTIONS.forEach(function (l) { if (up.sections[l]) done++; });
    });
    return total ? Math.round(done / total * 100) : 0;
  }
  function teacherPage() {
    let h = '<div class="section-head"><div><p class="eyebrow">Instructor dashboard</p><h1>TEACHER PANEL</h1>' +
      '<p class="small muted">مشاهده تمام دانشجویان، پیشرفت، نمرات، نقاط ضعف و آخرین زمان فعالیت. این صفحه فقط برای حساب استاد قابل دسترسی است.</p></div></div>';
    h += '<div id="teacherData"><div class="empty">در حال بارگذاری اطلاعات کلاس …</div></div>';
    return h;
  }
  function renderTeacherData() {
    const box = document.getElementById('teacherData');
    if (!box) return;
    if (!GF.auth || !GF.auth.enabled || !GF.auth.user()) {
      box.innerHTML = '<div class="empty">برای مشاهده پنل استاد با Gmail وارد شوید.</div>';
      return;
    }
    if (!GF.auth.isTeacher()) {
      box.innerHTML = '<div class="empty">دسترسی استاد لازم است. حساب خود را توسط مدیر به نقش teacher تغییر دهید.</div>';
      return;
    }
    GF.auth.teacherData().then(function (data) {
      if (!data || data.error) {
        box.innerHTML = '<div class="empty">دسترسی به اطلاعات کلاس ممکن نشد: ' + esc(data && data.error || 'error') + '</div>';
        return;
      }
      const byUser = {};
      (data.progress || []).forEach(function (p) { byUser[p.user_id] = p.data || {}; });
      const scoresByUser = {};
      (data.tests || []).forEach(function (t) { (scoresByUser[t.user_id] = scoresByUser[t.user_id] || []).push(t); });
      const profiles = data.profiles || [];
      const pcts = profiles.map(function (p) { return percentFromRecord(byUser[p.id]); });
      const avg = pcts.length ? Math.round(pcts.reduce(function (a, b) { return a + b; }, 0) / pcts.length) : 0;
      const week = Date.now() - 7 * 864e5;
      const active = profiles.filter(function (p) { return new Date(p.last_active_at).getTime() > week; }).length;
      const allTests = data.tests || [];
      const avgScore = allTests.length ? Math.round(allTests.reduce(function (a, t) { return a + (t.score || 0); }, 0) / allTests.length) : 0;
      let weak = {};
      profiles.forEach(function (p) {
        const w = (byUser[p.id] && byUser[p.id].weak) || {};
        Object.keys(w).forEach(function (k) { weak[k] = (weak[k] || 0) + w[k]; });
      });
      let h = '<div class="stat-grid">' +
        '<div class="stat"><b>' + profiles.length + '</b><span>Students</span></div>' +
        '<div class="stat"><b>' + avg + '%</b><span>Average progress</span></div>' +
        '<div class="stat"><b>' + active + '</b><span>Active this week</span></div>' +
        '<div class="stat"><b>' + avgScore + '%</b><span>Average test score</span></div>' +
        '<div class="stat"><b>' + allTests.length + '</b><span>Tests taken</span></div></div>';
      h += '<div class="card"><h2>Students</h2><div style="overflow-x:auto"><table class="ex-table"><thead><tr>' +
        '<th>Student</th><th>Email</th><th>Progress</th><th>Tests</th><th>Weak points</th><th>Last active</th></tr></thead><tbody>' +
        profiles.map(function (p) {
          const pct = percentFromRecord(byUser[p.id]);
          const w = (byUser[p.id] && byUser[p.id].weak) || {};
          const topWeak = Object.keys(w).sort(function (a, b) { return w[b] - w[a]; }).slice(0, 2);
          const tests = scoresByUser[p.id] || [];
          return '<tr><td><b>' + esc(p.full_name || p.email || p.id) + '</b>' +
            (p.role === 'teacher' ? ' <span class="chip level">Teacher</span>' : '') + '</td>' +
            '<td class="small">' + esc(p.email || '') + '</td>' +
            '<td style="min-width:130px"><div class="progress thin"><span style="width:' + pct + '%"></span></div><span class="tiny">' + pct + '%</span></td>' +
            '<td>' + tests.length + (tests.length ? ' · ' + Math.round(tests[0].score || 0) + '% last' : '') + '</td>' +
            '<td class="small">' + esc(topWeak.join(', ') || '—') + '</td>' +
            '<td class="small">' + esc(new Date(p.last_active_at).toLocaleString()) + '</td></tr>';
        }).join('') + '</tbody></table></div></div>';
      h += '<div class="row"><div class="card" style="flex:1;min-width:280px"><h3>Test results</h3>' +
        (allTests.length ? '<table class="ex-table"><thead><tr><th>Student</th><th>Volume</th><th>Score</th><th>Date</th></tr></thead><tbody>' +
          allTests.slice(0, 60).map(function (t) {
            const p = profiles.filter(function (x) { return x.id === t.user_id; })[0];
            return '<tr><td>' + esc(p ? (p.full_name || p.email) : t.user_id) + '</td><td>' + esc(t.volume_id) + '</td>' +
              '<td>' + t.score + '/' + t.total + '</td><td class="small">' + esc(new Date(t.created_at).toLocaleString()) + '</td></tr>';
          }).join('') + '</tbody></table>' : '<p class="small muted">هنوز آزمونی ثبت نشده است.</p>') + '</div>';
      h += '<div class="card" style="flex:1;min-width:280px"><h3>Class weak points</h3>' +
        (Object.keys(weak).length ? '<ul class="weak-list">' + Object.keys(weak).sort(function (a, b) { return weak[b] - weak[a]; }).map(function (k) {
          return '<li><b>' + esc(k) + '</b> — ' + weak[k] + ' mistakes</li>';
        }).join('') + '</ul>' : '<p class="small muted">دادهایی موجود نیست.</p>') + '</div></div>';
      h += '<div class="card"><h3>Recent activity</h3><p class="small muted">آخرین رویدادهای ثبتشده دانشجویان (از جدول activity_log).</p>' +
        '<ul class="weak-list">' + (data.activity || []).slice(0, 30).map(function (a) {
          const p = profiles.filter(function (x) { return x.id === a.user_id; })[0];
          return '<li><b>' + esc(p ? (p.full_name || p.email) : a.user_id) + '</b> · ' + esc(a.type) +
            ' <span class="muted">' + esc(new Date(a.created_at).toLocaleString()) + '</span></li>';
        }).join('') + '</ul></div>';
      box.innerHTML = h;
    });
  }

  function progressPage() {
    const weak = progress.weak || {};
    const cats = ['Grammar', 'Vocabulary', 'Pronunciation', 'Listening', 'Speaking', 'Reading', 'Writing', 'Review'];
    const pct = overallPercent();
    let h = '<div class="section-head"><div><p class="eyebrow">Your learning record</p><h1>PROGRESS</h1></div>' +
      '<span class="chip level">' + pct + '% overall</span></div>';
    h += '<div class="stat-grid">' +
      '<div class="stat"><b>' + pct + '%</b><span>Overall</span></div>' +
      '<div class="stat"><b>' + GF.units.filter(function (u) { return doneCount(u) === 9; }).length + '</b><span>Full units</span></div>' +
      '<div class="stat"><b>' + GF.units.reduce(function (n, u) { return n + doneCount(u); }, 0) + '</b><span>Sections</span></div>' +
      '<div class="stat"><b>' + GF.units.filter(function (u) { return unitProgress(u.id).wb; }).length + '</b><span>Workbooks</span></div></div>';
    h += '<div class="card"><h2>Volume progress</h2>' + GF.volumes.map(function (v) {
      const p = volumePercent(v);
      return '<div class="volume-row"><div class="spread"><b>' + esc(v.name) + '</b><span class="small">' +
        esc(v.cefr) + ' · ' + p + '%</span></div><div class="progress thin"><span style="width:' + p + '%"></span></div></div>';
    }).join('') + '</div>';
    h += '<div class="card"><h2>Skill balance</h2><div class="keywords">' + cats.map(function (c) {
      return '<span class="keyword">' + c + ': <b>' + (weak[c] || 0) + '</b> to review</span>';
    }).join('') + '</div></div>';
    return h;
  }

  function testsPage() {
    let h = '<div class="section-head"><div><p class="eyebrow">Check your level</p><h1>TESTS</h1>' +
      '<p class="small muted">آزمون هر جلد از محتوای همان جلد ساخته شده و نمره آن ذخیره میشود.</p></div></div>';
    h += '<div class="unit-grid">' + GF.tests.map(function (t) {
      const rec = progress.tests && progress.tests[t.volumeId];
      return '<a class="unit-card" href="#/test/' + esc(t.volumeId) + '"><div class="spread"><b>' + esc(t.volumeName) + '</b>' +
        '<span class="chip">' + esc(t.cefr) + '</span></div><div class="small">' + t.questions.length + ' questions</div>' +
        '<div class="tiny muted">' + (rec ? 'Last score: ' + rec.score + '/' + rec.total : 'Not taken yet') + '</div></a>';
    }).join('') + '</div>';
    return h;
  }

  function testPage(test) {
    let h = '<div class="breadcrumb"><a href="#/tests">TESTS</a><span class="sep">/</span><span>' + esc(test.volumeName) + '</span></div>';
    h += '<div class="test-card" data-testid="' + esc(test.volumeId) + '"><p class="eyebrow">' + esc(test.cefr) + ' level test</p>' +
      '<h1>' + esc(test.volumeName) + '</h1><p class="small muted">' + test.questions.length + ' questions from this volume.</p>' +
      test.questions.map(function (q, i) {
        return mcq('test-' + test.volumeId + '-' + i, q.q, q.options, q.answer, q.why || '', q.type || 'Review');
      }).join('') +
      '<div class="btn-row"><button class="btn accent" data-act="check-test" data-volume="' + esc(test.volumeId) + '">Submit test</button>' +
      '<a class="btn ghost" href="#/tests">Back to tests</a></div><div class="result-box" hidden></div></div>';
    return h;
  }

  /* ---------------- router ---------------- */
  function currentRoute() {
    const raw = (location.hash || '#/home').replace(/^#\/?/, '');
    return raw.split('/').filter(Boolean).map(decodeURIComponent);
  }
  function setActiveNav(parts) {
    const key = parts.length ? parts.join('/') : 'home';
    Array.prototype.forEach.call(nav.querySelectorAll('a'), function (a) {
      const n = a.dataset.nav;
      const active = n === key || (n === 'books' && parts[0] === 'volume') ||
        (n === 'workbook' && parts[0] === 'workbook') || (n === 'tests' && parts[0] === 'test') ||
        (n === 'review' && parts[0] === 'unit' && parts[2] === 'I');
      a.classList.toggle('active', !!active);
    });
    nav.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  }

  function render() {
    const parts = currentRoute();
    setActiveNav(parts);
    let html = '';
    try {
      if (!parts.length || parts[0] === 'home') html = homePage();
      else if (parts[0] === 'books') html = booksPage();
      else if (parts[0] === 'volume') html = volumePage(GF.volumeById[parts[1]] || GF.volumes[0]);
      else if (parts[0] === 'unit') {
        const u = GF.unitById[parts[1]] || GF.units[0];
        html = unitPage(u, parts[2]);
      } else if (parts[0] === 'workbook') html = parts[1] && GF.unitById[parts[1]] ? workbookPage(GF.unitById[parts[1]]) : workbookIndex();
      else if (parts[0] === 'bank' && GF.banks[parts[1]]) html = bankPage(parts[1]);
      else if (parts[0] === 'skill' && ['listening', 'speaking', 'reading', 'writing'].indexOf(parts[1]) >= 0) html = skillPage(parts[1]);
      else if (parts[0] === 'video') html = videoPage();
      else if (parts[0] === 'review') html = reviewPage();
      else if (parts[0] === 'progress') html = progressPage();
      else if (parts[0] === 'profile') html = profilePage();
      else if (parts[0] === 'teacher') html = teacherPage();
      else if (parts[0] === 'tests') html = testsPage();
      else if (parts[0] === 'test') {
        const test = GF.tests.filter(function (t) { return t.volumeId === parts[1]; })[0];
        html = test ? testPage(test) : testsPage();
      } else html = homePage();
    } catch (err) {
      html = '<div class="empty">This page could not be displayed. <a href="#/home">Go home</a></div>';
      console.error(err);
    }
    app.innerHTML = html;
    afterRender(parts);
    markStudyLocation(parts);
    window.scrollTo(0, 0);
  }

  function afterRender(parts) {
    if (parts[0] === 'teacher') { renderTeacherData(); return; }
    if (parts[0] === 'bank' && GF.banks[parts[1]]) {
      const input = document.getElementById('bankSearch');
      const select = document.getElementById('bankVolume');
      const results = document.getElementById('bankResults');
      const type = parts[1];
      function update() { results.innerHTML = bankResults(type, input.value, select.value); }
      if (input) input.addEventListener('input', update);
      if (select) select.addEventListener('change', update);
      update();
    }
    if (parts[0] === 'video') {
      const select = document.getElementById('videoVolume');
      const box = document.getElementById('videoScenes');
      function update() { box.innerHTML = videoScenes(select.value); }
      if (select) select.addEventListener('change', update);
      update();
    }
  }

  navToggle.addEventListener('click', function () {
    const open = nav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  window.addEventListener('hashchange', render);

  const toTop = document.getElementById('toTop');
  if (toTop) {
    window.addEventListener('scroll', function () {
      toTop.classList.toggle('show', window.scrollY > 420);
    }, { passive: true });
    toTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
  }

  /* ---------------- answer checking ---------------- */
  function lcsRatio(a, b) {
    const n = a.length, m = b.length;
    if (!n || !m) return 0;
    const dp = [];
    for (let i = 0; i <= n; i++) { dp[i] = new Array(m + 1).fill(0); }
    for (let i = 1; i <= n; i++) {
      for (let j = 1; j <= m; j++) {
        dp[i][j] = a[i - 1] === b[j - 1] ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);
      }
    }
    return dp[n][m] / Math.max(n, m);
  }
  function compareText(user, target) {
    const u = GF.norm(user).split(' ').filter(Boolean);
    const t = GF.norm(target).split(' ').filter(Boolean);
    const score = Math.round(lcsRatio(u, t) * 100);
    const missing = t.filter(function (x) { return u.indexOf(x) < 0; });
    const extra = u.filter(function (x) { return t.indexOf(x) < 0; });
    return { score: score, missing: missing, extra: extra };
  }
  function showFb(box, ok, html) {
    box.className = 'fbk ' + (ok ? 'ok' : 'no');
    box.innerHTML = html;
  }

  /* ---------------- interaction handlers ---------------- */
  app.addEventListener('click', function (e) {
    const el = e.target.closest('[data-act]');
    if (!el) return;
    const act = el.dataset.act;

    if (act === 'signin') {
      e.preventDefault();
      if (!GF.auth || !GF.auth.enabled) { location.hash = '#/profile'; toast('برای ورود با Gmail، ابتدا Supabase را تنظیم کنید.'); return; }
      GF.auth.signIn().catch(function () { toast('ورود با Gmail کامل نشد.'); });
      return;
    }
    if (act === 'signout') {
      e.preventDefault();
      if (!GF.auth) return;
      GF.auth.signOut().then(function () { toast('از حساب خود خارج شدید.'); });
      return;
    }
    if (act === 'reset-progress') {
      if (!window.confirm('همه پیشرفت شما پاک شود؟ از صفر شروع میکنید.')) return;
      progress = {};
      saveProgress();
      toast('پیشرفت پاک شد. از صفر شروع کنید.');
      render();
      return;
    }
    if (act === 'audio') {
      e.preventDefault();
      playAudio(el.dataset.text, parseFloat(el.dataset.rate) || 1);
      return;
    }
    if (act === 'stop') { window.speechSynthesis && window.speechSynthesis.cancel(); return; }
    if (act === 'flip') {
      el.classList.toggle('flipped');
      if (el.dataset.bank) recordBankProgress(el.dataset.bank, el.dataset.key, el.dataset.label);
      return;
    }
    if (act === 'bank-review') {
      recordBankProgress(el.dataset.bank, el.dataset.key, el.dataset.label);
      el.textContent = '✓ Reviewed'; el.disabled = true;
      toast('مرور بانک ذخیره شد.');
      return;
    }
    if (act === 'transcript') {
      const t = document.getElementById('transcript');
      if (t) { t.hidden = !t.hidden; el.textContent = t.hidden ? 'Show transcript / نمایش متن' : 'Hide transcript / پنهان کردن متن'; }
      return;
    }
    if (act === 'guide') {
      const box = el.parentElement.querySelector('.result-box');
      if (box) box.hidden = !box.hidden;
      return;
    }
    if (act === 'token') {
      const ex = el.closest('.exercise');
      const slot = ex.querySelector('[data-slot]');
      const btn = document.createElement('button');
      btn.className = 'token';
      btn.textContent = el.dataset.token;
      btn.dataset.act = 'remove-token';
      slot.appendChild(btn);
      el.classList.add('used');
      return;
    }
    if (act === 'remove-token') {
      const ex = el.closest('.exercise');
      const bank = ex.querySelector('.token-bank');
      const source = Array.prototype.find.call(bank.querySelectorAll('.token'), function (b) { return b.dataset.token === el.textContent; });
      if (source) source.classList.remove('used');
      el.remove();
      return;
    }
    if (act === 'clear-tokens') {
      const ex = el.closest('.exercise');
      ex.querySelector('[data-slot]').innerHTML = '';
      Array.prototype.forEach.call(ex.querySelectorAll('.token-bank .token'), function (b) { b.classList.remove('used'); });
      return;
    }
    if (act === 'check-mcq') {
      const ex = el.closest('.exercise');
      const sel = ex.querySelector('input[type=radio]:checked');
      if (!sel) { toast('یک گزینه را انتخاب کنید.'); return; }
      const correct = Number(sel.value) === Number(ex.dataset.answer);
      Array.prototype.forEach.call(ex.querySelectorAll('.option'), function (o) { o.classList.remove('correct', 'wrong'); });
      const chosen = ex.querySelector('.option[data-opt="' + sel.value + '"]');
      if (chosen) chosen.classList.add(correct ? 'correct' : 'wrong');
      if (!correct) {
        const right = ex.querySelector('.option[data-opt="' + ex.dataset.answer + '"]');
        if (right) right.classList.add('correct');
      }
      showFb(ex.querySelector('.fbk'), correct,
        correct ? '✓ درست است! ' + esc(ex.dataset.why || '') :
          '✗ نادرست. پاسخ درست: <b dir="auto">' + esc(ex.querySelectorAll('.option')[Number(ex.dataset.answer)] ? ex.querySelectorAll('.option')[Number(ex.dataset.answer)].innerText : '') + '</b> ' + esc(ex.dataset.why || ''));
      recordResult(ex.dataset.cat, correct, ex.dataset.exid);
      return;
    }
    if (act === 'check-fill') {
      const ex = el.closest('.exercise');
      let correct = 0, total = 0;
      Array.prototype.forEach.call(ex.querySelectorAll('input[data-answer]'), function (input) {
        total++;
        const ok = GF.norm(input.value) === GF.norm(input.dataset.answer);
        input.classList.remove('good', 'bad');
        input.classList.add(ok ? 'good' : 'bad');
        if (ok) correct++;
        else input.nextElementSibling && (input.parentElement.querySelector('.answer-line').textContent = 'پاسخ: ' + input.dataset.answer);
      });
      const pct = total ? Math.round(correct / total * 100) : 0;
      showFb(ex.querySelector('.fbk'), pct === 100,
        '<span class="score-badge">' + correct + '/' + total + ' · ' + pct + '%</span> ' +
        (pct === 100 ? 'همه پاسخها درست است.' : 'پاسخهای نادرست را با پاسخ دادهشده مقایسه کنید.'));
      recordResult(ex.dataset.cat, pct === 100, ex.dataset.exid);
      return;
    }
    if (act === 'check-build') {
      const ex = el.closest('.exercise');
      const built = Array.prototype.map.call(ex.querySelectorAll('[data-slot] .token'), function (t) { return t.textContent; }).join(' ');
      const r = compareText(built, ex.dataset.answer);
      showFb(ex.querySelector('.fbk'), r.score === 100,
        '<span class="score-badge">' + r.score + '%</span> ' +
        (r.score === 100 ? '✓ جمله کاملاً درست است.' :
          'جمله الگو: <b dir="auto">' + esc(ex.dataset.answer) + '</b>' +
          (r.missing.length ? ' · کلمات حذفشده: ' + esc(r.missing.join(', ')) : '') +
          (r.extra.length ? ' · کلمات اضافی: ' + esc(r.extra.join(', ')) : '')));
      recordResult(ex.dataset.cat, r.score === 100, ex.dataset.exid);
      return;
    }
    if (act === 'compare') {
      const rec = el.closest('.recorder');
      const input = rec.querySelector('.rec-input');
      if (!input.value.trim()) { toast('ابتدا بگویید یا بنویسید.'); return; }
      const r = compareText(input.value, rec.dataset.targetText);
      showFb(rec.querySelector('.fbk'), r.score >= 80,
        '<span class="score-badge">' + r.score + '% match</span> ' +
        (r.score >= 80 ? '✓ تلفظ و جمله شما به الگو نزدیک است.' :
          'الگو: <b dir="auto">' + esc(rec.dataset.targetText) + '</b>' +
          (r.missing.length ? ' · موارد حذفشده: ' + esc(r.missing.join(', ')) : '') +
          (r.extra.length ? ' · موارد اضافی: ' + esc(r.extra.join(', ')) : '')));
      recordResult('Pronunciation', r.score >= 80);
      return;
    }
    if (act === 'rec') {
      const rec = el.closest('.recorder');
      const input = rec.querySelector('.rec-input');
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SR) {
        toast('مرورگر از تشخیص صوت پشتیبانی نمیکند؛ از کادر نوشتاری استفاده کنید.');
        input.focus();
        return;
      }
      let recognition;
      try { recognition = new SR(); } catch (err) { toast('آغاز ضبط ممکن نشد.'); return; }
      recognition.lang = 'de-DE';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;
      const original = el.textContent;
      el.disabled = true; el.textContent = '🎙 Listening …';
      recognition.onresult = function (event) {
        input.value = event.results[0][0].transcript;
        el.disabled = false; el.textContent = original;
        rec.querySelector('[data-act="compare"]').click();
      };
      recognition.onerror = function () {
        el.disabled = false; el.textContent = original;
        toast('میکروفون در دسترس نبود؛ آنچه گفتید را بنویسید.');
        input.focus();
      };
      recognition.onend = function () { el.disabled = false; el.textContent = original; };
      try { recognition.start(); } catch (err) { el.disabled = false; el.textContent = original; }
      return;
    }
    if (act === 'check-writing') {
      const box = el.closest('.writing-box');
      const text = box.querySelector('[data-writing]').value;
      if (!text.trim()) { toast('ابتدا متنی بنویسید.'); return; }
      const model = box.dataset.model;
      const r = compareText(text, model);
      let corrections = [];
      try { corrections = JSON.parse(box.dataset.corrections || '[]'); } catch (err) { corrections = []; }
      const hits = corrections.filter(function (c) { return GF.norm(text).indexOf(GF.norm(c.wrong)) >= 0; });
      showFb(box.querySelector('.fbk'), r.score === 100,
        '<div class="result-box ' + (r.score >= 90 ? 'good' : 'bad') + '">' +
        '<span class="score-badge">' + r.score + '% match</span>' +
        '<p><b>نسخه اصلاحشده / Corrected version:</b></p><p dir="auto">' + esc(model) + '</p>' +
        (r.missing.length ? '<p>کلماتmissing: <b dir="auto">' + esc(r.missing.join(', ')) + '</b></p>' : '') +
        (r.extra.length ? '<p>کلمات اضافی/نادرست: <b dir="auto">' + esc(r.extra.join(', ')) + '</b></p>' : '') +
        (hits.length ? '<ul class="fa">' + hits.map(function (c) { return '<li>' + esc(c.why) + '</li>'; }).join('') + '</ul>' : '') +
        '</div>');
      recordResult('Writing', r.score === 100, 'writing-' + model.slice(0, 20));
      return;
    }
    if (act === 'check-test') {
      const card = el.closest('.test-card');
      let correct = 0, total = 0;
      Array.prototype.forEach.call(card.querySelectorAll('.exercise[data-answer]'), function (ex) {
        const sel = ex.querySelector('input[type=radio]:checked');
        total++;
        const ok = sel && Number(sel.value) === Number(ex.dataset.answer);
        if (ok) correct++;
        Array.prototype.forEach.call(ex.querySelectorAll('.option'), function (o) { o.classList.remove('correct', 'wrong'); });
        const chosen = sel && ex.querySelector('.option[data-opt="' + sel.value + '"]');
        if (chosen) chosen.classList.add(ok ? 'correct' : 'wrong');
        if (!ok) {
          const right = ex.querySelector('.option[data-opt="' + ex.dataset.answer + '"]');
          if (right) right.classList.add('correct');
        }
        recordResult(ex.dataset.cat, !!ok, 'test-' + ex.dataset.exid);
      });
      const score = total ? Math.round(correct / total * 100) : 0;
      const volumeId = el.dataset.volume;
      progress.tests = progress.tests || {};
      progress.tests[volumeId] = { score: score, total: total, at: Date.now() };
      if (GF.auth && GF.auth.logTest) GF.auth.logTest({ volume_id: volumeId, score: score, total: total });
      logActivity('test', { volumeId: volumeId, score: score });
      saveProgress();
      const result = card.querySelector('.result-box');
      result.hidden = false;
      result.className = 'result-box ' + (score >= 70 ? 'good' : 'bad');
      result.innerHTML = '<span class="score-badge">' + correct + '/' + total + ' · ' + score + '%</span> ' +
        (score >= 70 ? 'آفرین! سطح خود را تثبیت کردید.' : 'پیشنهاد میشود واحدهای مربوطه را دوباره مرور کنید.');
      return;
    }
    if (act === 'complete') {
      const up = unitProgress(el.dataset.unit);
      up.sections[el.dataset.letter] = true;
      logActivity('section_complete', { unitId: el.dataset.unit, section: el.dataset.letter });
      saveProgress();
      const tab = document.querySelector('.tab[data-letter="' + el.dataset.letter + '"]');
      if (tab && !tab.querySelector('.tick')) tab.insertAdjacentHTML('beforeend', '<span class="tick">✓</span>');
      const unit = GF.unitById[el.dataset.unit];
      const bar = document.getElementById('unitProgressBar');
      if (bar) { bar.firstElementChild.style.width = unitPercent(unit) + '%'; }
      const label = bar && bar.nextElementSibling;
      if (label) label.textContent = doneCount(unit) + '/9 sections complete';
      el.textContent = '✓ Completed';
      el.disabled = true;
      toast('بخش ' + el.dataset.letter + ' ذخیره شد. پیشرفت شما بهروزرسانی گردید.');
      return;
    }
    if (act === 'wb-done') {
      unitProgress(el.dataset.unit).wb = true;
      logActivity('workbook_complete', { unitId: el.dataset.unit });
      saveProgress();
      el.textContent = '✓ Saved'; el.disabled = true;
      toast('تمرینهای Workbook ذخیره شدند.');
      return;
    }
  });

  /* Keep per-student progress in sync with Supabase when configured. */
  if (GF.auth) {
    GF.auth.onChange(function (user) {
      progress = loadProgress();
      updateAuthUI();
      if (user && GF.auth.enabled) {
        logActivity('sign_in', { email: user.email, role: user.role });
        GF.auth.load().then(function (cloud) {
          if (cloud && typeof cloud === 'object') {
            progress = cloud;
            try { localStorage.setItem(storageKey(), JSON.stringify(progress)); } catch (e) { /* ignore */ }
          }
          render();
        });
      } else {
        render();
      }
    });
  } else {
    updateAuthUI();
  }

  render();
})();
