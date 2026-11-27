/* GERMAN FILE — expands compact volume data into units, sections, workbook and banks. */
(function () {
  const GF = (window.GF = window.GF || {});

  GF.sectionMeta = {
    A: { letter: 'A', label: 'Grammar', short: 'Grammar', color: '#2f6fb5' },
    B: { letter: 'B', label: 'Vocabulary', short: 'Vocabulary', color: '#2f9e6e' },
    C: { letter: 'C', label: 'Practical German', short: 'Practical', color: '#d97a26' },
    D: { letter: 'D', label: 'Pronunciation', short: 'Pronunciation', color: '#8b5bb5' },
    E: { letter: 'E', label: 'Listening', short: 'Listening', color: '#1a9aa8' },
    F: { letter: 'F', label: 'Speaking', short: 'Speaking', color: '#d4506a' },
    G: { letter: 'G', label: 'Reading', short: 'Reading', color: '#5267b8' },
    H: { letter: 'H', label: 'Writing', short: 'Writing', color: '#a9790d' },
    I: { letter: 'I', label: 'Review', short: 'Review', color: '#64748b' }
  };
  GF.sectionOrder = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'];

  /* Normalise answers so that punctuation / case / extra spaces do not cause false errors. */
  GF.norm = function (value) {
    return String(value == null ? '' : value)
      .toLowerCase()
      .replace(/[.,!?;:«»“”"'`´]/g, '')
      .replace(/[\u200b-\u200f\u202a-\u202e]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  };
  GF.esc = function (value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  };

  /* Auto-generated English layer (German → English), see tools/generate-assets.js */
  const enMap = GF.enMap || {};
  function en(text) { return enMap[String(text || '').trim()] || ''; }

  const order = ['starter', 'gf1', 'gf2', 'gf3', 'gf4', 'gf5', 'gf6', 'gf7', 'gf8', 'gf9'];
  const raw = (GF.rawVolumes || []).slice().sort(function (a, b) {
    const ia = order.indexOf(a.id), ib = order.indexOf(b.id);
    return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
  });

  function mcqFromWords(words, index, count) {
    const target = words[index % words.length];
    const options = [target[3]];
    let step = 1;
    while (options.length < Math.min(count, words.length)) {
      const candidate = words[(index + step) % words.length];
      if (options.indexOf(candidate[3]) < 0) options.push(candidate[3]);
      step++;
      if (step > words.length) break;
    }
    return { q: '«' + target[0] + '» به فارسی چیست؟', options: options, answer: 0,
      why: '«' + target[0] + '» = ' + target[3] };
  }

  function shuffled(tokens) {
    const out = tokens.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = (i * 7 + 3) % (i + 1);
      const tmp = out[i]; out[i] = out[j]; out[j] = tmp;
    }
    return out;
  }

  GF.units = [];
  GF.volumes = raw.map(function (volume, volumeIndex) {
    const units = (volume.topics || []).map(function (topic, index) {
      const no = index + 1;
      const id = volume.id + '-u' + no;
      const g = topic.g || {}, v = topic.v || {}, p = topic.p || {};
      const c = topic.c || {}, l = topic.l || {}, sp = topic.sp || {};
      const r = topic.r || {}, w = topic.w || {};
      const words = (v.w || []).map(function (x) {
        return { de: x[0], artikel: x[1], plural: x[2], fa: x[3], ipa: x[4],
          example: x[5], exampleFa: x[6], en: en(x[0]), exampleEn: en(x[5]) };
      });
      const examples = (g.e || []).map(function (x) { return { de: x[0], fa: x[1], en: en(x[0]) }; });
      const quiz = { q: (g.q || ['', [''], 0])[0], options: (g.q || ['', [''], 0])[1],
        answer: (g.q || ['', [''], 0])[2], why: (g.q || [])[3] || '' };
      const listeningQuestions = (l.q || []).map(function (x) {
        return { q: x[0], options: x[1], answer: x[2] };
      });
      const readingQuestions = (r.q || []).map(function (x) {
        return { q: x[0], options: x[1], answer: x[2] };
      });
      const sections = {
        A: { kind: 'grammar', letter: 'A', label: 'Grammar',
          name: g.n || '', nameEn: en(g.n), fa: g.fa || '', formula: g.f || '', examples: examples,
          steps: (g.s || []).map(function (x) { return { prompt: x[0], answer: x[1] }; }),
          quiz: quiz },
        B: { kind: 'vocabulary', letter: 'B', label: 'Vocabulary',
          setName: v.s || '', setNameEn: en(v.s), words: words,
          exercise: mcqFromWords(v.w || [], 2, 4) },
        C: { kind: 'practical', letter: 'C', label: 'Practical German',
          situation: c.s || '',
          dialogue: (c.d || []).map(function (x) { return { speaker: x[0], de: x[1], fa: x[2], en: en(x[1]) }; }),
          roleplay: c.r || '',
          expressions: (c.x || []).map(function (x) { return { de: x[0], fa: x[1], en: en(x[0]) }; }) },
        D: { kind: 'pronunciation', letter: 'D', label: 'Pronunciation',
          focus: p.f || '',
          sounds: (p.s || []).map(function (x) { return { sound: x[0], example: x[1], ipa: x[2] }; }),
          stress: p.st || '', intonation: p.it || '', listen: p.l || [],
          listenEn: (p.l || []).map(en), model: p.m || '', modelEn: en(p.m) },
        E: { kind: 'listening', letter: 'E', label: 'Listening',
          title: l.t || '', titleEn: en(l.t),
          dialogue: (l.d || []).map(function (x) { return { speaker: x[0], de: x[1], fa: x[2], en: en(x[1]) }; }),
          questions: listeningQuestions },
        F: { kind: 'speaking', letter: 'F', label: 'Speaking',
          prompt: sp.p || '', model: sp.m || '', modelEn: en(sp.m), targets: sp.t || [] },
        G: { kind: 'reading', letter: 'G', label: 'Reading',
          title: r.t || '', titleEn: en(r.t), paragraphs: r.x || [],
          paragraphsEn: (r.x || []).map(en),
          keywords: (r.k || []).map(function (x) { return { de: x[0], fa: x[1], en: en(x[0]) }; }),
          questions: readingQuestions,
          analytical: { q: (r.a || ['', ''])[0], guide: (r.a || ['', ''])[1] } },
        H: { kind: 'writing', letter: 'H', label: 'Writing',
          task: w.t || '',
          build: { answer: (w.b || ['', []])[0], answerEn: en((w.b || ['', []])[0]),
            tokens: shuffled((w.b || ['', []])[1] || []) },
          gaps: (w.g || []).map(function (x) { return { text: x[0], answer: x[1], hint: x[2], en: en(x[1]) }; }),
          message: { prompt: (w.m || ['', ''])[0], model: (w.m || ['', ''])[1],
            modelEn: en((w.m || ['', ''])[1]) },
          corrections: (w.c || []).map(function (x) { return { wrong: x[0], right: x[1], why: x[2] }; }) },
        I: { kind: 'review', letter: 'I', label: 'Review' }
      };
      const vocabExercise = mcqFromWords(v.w || [], 1, 4);
      sections.I = {
        kind: 'review', letter: 'I', label: 'Review',
        summary: {
          grammar: (g.n || '') + ' · ' + (g.f || ''),
          vocab: (v.s || '') + ' · ' + words.slice(0, 6).map(function (x) { return x.de; }).join(', '),
          pronunciation: (p.s || []).map(function (x) { return x.sound; }).join(' · ')
        },
        quiz: [quiz, vocabExercise, listeningQuestions[0] || vocabExercise,
          readingQuestions[0] || quiz].filter(Boolean)
      };

      const workbook = {
        unitId: id, unitNo: no, title: topic.t,
        gaps: (g.s || []).map(function (x) { return { text: x[0], answer: x[1], hint: 'Grammar · ' + (g.n || '') }; }),
        translations: examples.slice(0, 3).map(function (x) { return { promptFa: x.fa, answer: x.de }; }),
        build: sections.H.build,
        vocabQuiz: [mcqFromWords(v.w || [], 0, 4), mcqFromWords(v.w || [], 3, 4),
          mcqFromWords(v.w || [], 5, 4)].filter(function (q) { return q.q.indexOf('undefined') < 0; }),
        grammarQuiz: quiz,
        consolidation: [quiz, mcqFromWords(v.w || [], 4, 4),
          listeningQuestions[0] || quiz, readingQuestions[0] || quiz].filter(Boolean)
      };

      const unit = { id: id, volumeId: volume.id, volumeName: volume.name,
        volumeColor: volume.color, volumeNum: volume.num, cefr: volume.cefr,
        number: no, title: topic.t, titleEn: en(topic.t), titleFa: topic.tf, theme: topic.th,
        sections: sections, workbook: workbook };
      GF.units.push(unit);
      return unit;
    });
    return {
      id: volume.id, num: volume.num, name: volume.name, cefr: volume.cefr,
      cefrLabel: volume.cefrLabel, color: volume.color, meta: volume.meta,
      rationale: volume.rationale || '', canDo: volume.canDo || [], units: units,
      index: volumeIndex + 1
    };
  });

  GF.unitById = {};
  GF.units.forEach(function (u) { GF.unitById[u.id] = u; });
  GF.volumeById = {};
  GF.volumes.forEach(function (v) { GF.volumeById[v.id] = v; });

  /* Cross-book banks */
  GF.banks = { grammar: [], vocab: [], pron: [] };
  GF.units.forEach(function (u) {
    const ref = { volumeId: u.volumeId, volumeName: u.volumeName, unitId: u.id,
      unitNo: u.number, cefr: u.cefr, unitTitle: u.title, color: u.volumeColor };
    const a = u.sections.A, b = u.sections.B, d = u.sections.D;
    GF.banks.grammar.push(Object.assign({ name: a.name, nameEn: a.nameEn, fa: a.fa, formula: a.formula,
      examples: a.examples }, ref));
    b.words.forEach(function (word) {
      GF.banks.vocab.push(Object.assign({}, word, { theme: b.setName, themeEn: b.setNameEn }, ref));
    });
    d.sounds.forEach(function (sound) {
      GF.banks.pron.push(Object.assign({}, sound, { focus: d.focus, stress: d.stress,
        en: en(sound.example), model: d.model, modelEn: d.modelEn }, ref));
    });
  });

  /* Fixed deterministic level tests built from each volume's own content. */
  GF.tests = GF.volumes.map(function (v) {
    const questions = [];
    v.units.forEach(function (u, i) {
      const a = u.sections.A, b = u.sections.B, e = u.sections.E, g = u.sections.G;
      if (i % 3 === 0) questions.push(Object.assign({ type: 'Grammar', unitId: u.id }, a.quiz));
      if (i % 3 === 1 && b.words.length) {
        const w = b.words[Math.min(2, b.words.length - 1)];
        const others = b.words.filter(function (x) { return x.fa !== w.fa; }).slice(0, 3);
        const opts = [w.fa].concat(others.map(function (x) { return x.fa; })).slice(0, 4);
        questions.push({ type: 'Vocabulary', unitId: u.id, q: '«' + w.de + '» به فارسی چیست؟',
          options: opts, answer: 0, why: w.de + ' = ' + w.fa });
      }
      if (i % 3 === 2 && e.questions.length) {
        questions.push(Object.assign({ type: 'Listening', unitId: u.id }, e.questions[0]));
      }
      if (i % 3 === 2 && g.questions.length) {
        questions.push(Object.assign({ type: 'Reading', unitId: u.id }, g.questions[0]));
      }
    });
    return { volumeId: v.id, volumeName: v.name, cefr: v.cefr, questions: questions.slice(0, 8) };
  });

  GF.stats = {
    volumes: GF.volumes.length,
    units: GF.units.length,
    sections: GF.units.length * GF.sectionOrder.length,
    words: GF.banks.vocab.length,
    grammar: GF.banks.grammar.length,
    sounds: GF.banks.pron.length
  };
})();
