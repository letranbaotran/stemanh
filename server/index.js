require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const { readDb, updateDb, writeDb, DEFAULT_DB } = require('./storage/db');
const { getAiStatus, askAiAssistant } = require('./services/aiService');
const {
  detectKnowledgeGaps,
  computeAdaptiveState,
  recommendQuestions,
  predictLearningProgress,
  buildPersonalizedReport
} = require('./services/intelligenceService');
const { QUESTION_BANK } = require('./services/questionBank');

const app = express();
const PORT = Number(process.env.PORT) || 3001;

app.use(cors());
app.use(express.json({ limit: '1mb' }));

// Minimal lesson catalog metadata for backend analytics mapping
const LESSON_CATALOG = [
  { id: 'b-present-simple', title: 'Present Simple', track: 'basic', topic: 'english-tenses', tags: ['tenses', 'present-simple'] },
  { id: 'b-present-continuous', title: 'Present Continuous', track: 'basic', topic: 'english-tenses', tags: ['tenses', 'present-continuous'] },
  { id: 'b-past-simple', title: 'Past Simple', track: 'basic', topic: 'english-tenses', tags: ['tenses', 'past-simple'] },
  { id: 'b-past-continuous', title: 'Past Continuous', track: 'basic', topic: 'english-tenses', tags: ['tenses', 'past-continuous'] },
  { id: 'b-future-simple', title: 'Future Simple', track: 'basic', topic: 'english-tenses', tags: ['tenses', 'future-simple'] },
  { id: 'b-present-perfect', title: 'Present Perfect', track: 'basic', topic: 'english-tenses', tags: ['tenses', 'present-perfect'] },
  { id: 'b-sentence-structure', title: 'Basic Sentence Structure', track: 'basic', topic: 'there-is-there-are', tags: ['sentence-structure'] },
  { id: 'b-nouns-verbs-adj-adv', title: 'Nouns, Verbs, Adjectives & Adverbs', track: 'basic', topic: 'nouns-adj-adv', tags: ['word-forms'] },
  { id: 'b-prepositions-there-questions', title: 'Prepositions, There is/are & Questions', track: 'basic', topic: 'prepositions-in-on-at', tags: ['prepositions', 'questions', 'sentence-structure'] },
  { id: 'b-modals-conjunctions-patterns', title: 'Modal Verbs, Conjunctions & Verb Patterns', track: 'basic', topic: 'modal-verbs', tags: ['modals', 'conjunctions', 'verb-patterns'] },
  { id: 'b-passive-relative-reported', title: 'Passive Voice, Relative Clauses & Reported Speech', track: 'basic', topic: 'passive-voice', tags: ['passive-voice', 'relative-clauses', 'reported-speech'] },
  { id: 'b-comparisons-first-cond', title: 'Comparisons & First Conditional', track: 'basic', topic: 'comparisons', tags: ['comparisons', 'conditionals'] },
  { id: 'b-practice-review', title: 'Basic Mixed Practice & Final Review', track: 'basic', topic: 'english-tenses', tags: ['tenses', 'passive-voice', 'prepositions', 'modals'] },
  { id: 'a-perfect-continuous', title: 'Present & Past Perfect Continuous', track: 'advanced', topic: 'english-tenses', tags: ['tenses', 'advanced-tenses'] },
  { id: 'a-past-future-perfect', title: 'Past Perfect & Future Perfect/Continuous', track: 'advanced', topic: 'english-tenses', tags: ['tenses', 'advanced-tenses'] },
  { id: 'a-adv-passive-conditionals', title: 'Advanced Passive, Conditionals & Modal Perfect', track: 'advanced', topic: 'conditional-sentences', tags: ['conditionals', 'passive-voice', 'modals'] },
  { id: 'a-adv-relative-reported-complex', title: 'Reduced Relative Clauses & Reporting Verbs', track: 'advanced', topic: 'relative-clauses', tags: ['relative-clauses', 'reported-speech', 'conjunctions'] },
  { id: 'a-sentence-transformation', title: 'Advanced Sentence Transformation', track: 'advanced', topic: 'comparisons', tags: ['comparisons', 'conditionals', 'passive-voice', 'reported-speech'] },
  { id: 'a-advanced-practice', title: 'Advanced Practice & Final Test', track: 'advanced', topic: 'conditional-sentences', tags: ['advanced-tenses', 'conditionals', 'relative-clauses', 'word-forms'] }
];

app.get('/api/health', (req, res) => {
  res.json({
    ok: true,
    service: 'STEM ENGLISH API',
    timestamp: new Date().toISOString(),
    ai: getAiStatus()
  });
});

app.get('/api/state', (req, res) => {
  const db = readDb();
  res.json(db);
});

app.post('/api/lessons/complete', (req, res) => {
  const { lessonId, track, moduleId, miniTestScore } = req.body || {};
  if (!lessonId) {
    return res.status(400).json({ error: 'lessonId is required' });
  }
  const next = updateDb((db) => {
    const existingIdx = db.completedLessons.findIndex((c) => c.lessonId === lessonId);
    const record = {
      lessonId,
      track: track || 'basic',
      moduleId: moduleId || '',
      miniTestScore: typeof miniTestScore === 'number' ? miniTestScore : null,
      completedAt: new Date().toISOString()
    };
    if (existingIdx >= 0) db.completedLessons[existingIdx] = record;
    else db.completedLessons.push(record);
    return db;
  });
  res.json({ ok: true, completedLessons: next.completedLessons });
});

app.post('/api/attempts', (req, res) => {
  const { attempts } = req.body || {};
  if (!Array.isArray(attempts) || attempts.length === 0) {
    return res.status(400).json({ error: 'attempts array is required' });
  }
  const now = new Date().toISOString();
  const next = updateDb((db) => {
    for (const a of attempts) {
      db.learningHistory.push({
        id: `att-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        questionId: a.questionId || 'custom',
        source: a.source || 'practice',
        topic: a.topic || 'general',
        knowledgeTag: a.knowledgeTag || a.topic || 'general',
        level: a.level || 'intermediate',
        exerciseType: a.exerciseType || 'multiple-choice',
        isCorrect: Boolean(a.isCorrect),
        userAnswer: a.userAnswer ?? null,
        correctAnswer: a.correctAnswer ?? null,
        timeSpentSec: Number(a.timeSpentSec || 0),
        timestamp: a.timestamp || now
      });
    }
    return db;
  });
  res.json({ ok: true, totalAttempts: next.learningHistory.length });
});

app.post('/api/tests/submit', (req, res) => {
  const { testType, title, topic, level, durationSec, answers } = req.body || {};
  if (!Array.isArray(answers) || answers.length === 0) {
    return res.status(400).json({ error: 'answers array is required' });
  }
  const now = new Date().toISOString();
  let correctCount = 0;
  const breakdownMap = {};

  const enrichedAttempts = answers.map((item) => {
    const isCorrect = Boolean(item.isCorrect);
    if (isCorrect) correctCount += 1;
    const tag = item.knowledgeTag || item.topic || 'general';
    if (!breakdownMap[tag]) breakdownMap[tag] = { tag, total: 0, correct: 0 };
    breakdownMap[tag].total += 1;
    if (isCorrect) breakdownMap[tag].correct += 1;

    return {
      id: `att-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      questionId: item.questionId || 'test-q',
      source: testType || 'quick-test',
      topic: item.topic || topic || 'general',
      knowledgeTag: tag,
      level: item.level || level || 'mixed',
      exerciseType: item.exerciseType || 'multiple-choice',
      isCorrect,
      userAnswer: item.userAnswer ?? null,
      correctAnswer: item.correctAnswer ?? null,
      timeSpentSec: Number(item.timeSpentSec || 0),
      timestamp: now
    };
  });

  const totalQuestions = answers.length;
  const scorePercent = Math.round((correctCount / totalQuestions) * 1000) / 10;
  const breakdown = Object.values(breakdownMap).map((b) => ({
    ...b,
    accuracy: Math.round((b.correct / b.total) * 1000) / 10
  }));

  const testRecord = {
    id: `test-${Date.now()}`,
    testType: testType || 'quick-test',
    title: title || 'Quick Test',
    topic: topic || 'all',
    level: level || 'mixed',
    totalQuestions,
    correctCount,
    scorePercent,
    durationSec: Number(durationSec || 0),
    breakdown,
    timestamp: now
  };

  updateDb((db) => {
    db.learningHistory.push(...enrichedAttempts);
    db.testResults.push(testRecord);
    if (testType === 'placement') {
      if (scorePercent >= 80) db.profile.placementLevel = 'advanced';
      else if (scorePercent >= 50) db.profile.placementLevel = 'intermediate';
      else db.profile.placementLevel = 'beginner';
    }
    return db;
  });

  res.json({ ok: true, result: testRecord });
});

// External dictionary API proxy (Free Dictionary API) + lookup history logging
app.post('/api/vocab/lookup', async (req, res) => {
  const rawWord = (req.body?.word || '').trim().toLowerCase();
  const skipRemote = Boolean(req.body?.skipRemote);
  if (!rawWord) {
    return res.status(400).json({ error: 'Vui lòng nhập từ tiếng Anh cần tra cứu.' });
  }

  updateDb((db) => {
    db.lookupHistory = [
      { word: rawWord, searchedAt: new Date().toISOString() },
      ...db.lookupHistory.filter((h) => h.word !== rawWord)
    ].slice(0, 30);
    return db;
  });

  if (skipRemote) {
    return res.json({ ok: true, logged: true });
  }

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 7000);
    const resp = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(rawWord)}`, {
      signal: controller.signal
    });
    clearTimeout(timeoutId);

    if (resp.status === 404) {
      return res.status(404).json({
        ok: false,
        errorCode: 'NOT_FOUND',
        message: `Không tìm thấy từ "${rawWord}" trong từ điển trực tuyến.`
      });
    }
    if (!resp.ok) {
      return res.status(502).json({
        ok: false,
        errorCode: 'API_ERROR',
        message: `Dictionary API trả về mã lỗi HTTP ${resp.status}.`
      });
    }

    const entries = await resp.json();
    const first = entries[0];
    const allMeanings = entries.flatMap((e) => e.meanings || []);
    const phoneticObj = entries.flatMap((e) => e.phonetics || []).find((p) => p.text) || {};
    const audioObj = entries.flatMap((e) => e.phonetics || []).find((p) => p.audio) || {};

    // Prefer adjective/verb/noun/adverb over obscure meanings if multiple exist
    const posOrder = ['adjective', 'verb', 'noun', 'adverb'];
    const sortedMeanings = [...allMeanings].sort((a, b) => {
      const ia = posOrder.indexOf(a.partOfSpeech);
      const ib = posOrder.indexOf(b.partOfSpeech);
      return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
    });
    const meanings = sortedMeanings.slice(0, 4);
    const firstMeaning = meanings[0] || {};
    const firstDef = (firstMeaning.definitions || []).find((d) => d.example) || (firstMeaning.definitions || [])[0] || {};

    const uniqueList = (arr) => [...new Set(arr.filter(Boolean))];
    const synonyms = uniqueList(
      allMeanings.flatMap((m) => [
        ...(m.synonyms || []),
        ...(m.definitions || []).flatMap((d) => d.synonyms || [])
      ])
    ).slice(0, 8);
    const antonyms = uniqueList(
      allMeanings.flatMap((m) => [
        ...(m.antonyms || []),
        ...(m.definitions || []).flatMap((d) => d.antonyms || [])
      ])
    ).slice(0, 8);

    return res.json({
      ok: true,
      source: 'Free Dictionary API (api.dictionaryapi.dev)',
      entry: {
        word: first.word,
        ipa: first.phonetic || phoneticObj.text || '',
        audioUrl: audioObj.audio || '',
        pos: firstMeaning.partOfSpeech || '',
        viMeaning: 'Kết quả từ từ điển Anh-Anh (bấm AI Chat để dịch/giải thích tiếng Việt nhanh)',
        enDefinition: firstDef.definition || '',
        synonyms,
        antonyms,
        wordFamily: null,
        examples: firstDef.example
          ? [{ en: firstDef.example, vi: '(Ví dụ nguyên bản từ từ điển Anh-Anh)' }]
          : [],
        usage: meanings
          .map((m) => `${m.partOfSpeech}: ${(m.definitions?.[0]?.definition || '').slice(0, 140)}`)
          .join(' | ')
      }
    });
  } catch (err) {
    return res.status(503).json({
      ok: false,
      errorCode: 'API_UNAVAILABLE',
      message: 'Không thể kết nối Dictionary API trực tuyến (ngoại tuyến hoặc timeout). Hệ thống chỉ hiển thị dữ liệu từ điển đã xác thực.'
    });
  }
});

app.post('/api/vocab/favorite', (req, res) => {
  const word = (req.body?.word || '').trim().toLowerCase();
  if (!word) return res.status(400).json({ error: 'word is required' });
  const next = updateDb((db) => {
    const exists = db.favorites.includes(word);
    db.favorites = exists ? db.favorites.filter((w) => w !== word) : [word, ...db.favorites];
    return db;
  });
  res.json({ ok: true, favorites: next.favorites });
});

app.get('/api/intelligence/analytics', (req, res) => {
  const db = readDb();
  const report = buildPersonalizedReport(db, LESSON_CATALOG);
  res.json(report);
});

app.get('/api/intelligence/recommend', (req, res) => {
  const db = readDb();
  const count = Math.min(20, Math.max(1, Number(req.query.count) || 8));
  const focusTopic = req.query.topic || 'all';
  const levelOverride = req.query.level || null;
  const rec = recommendQuestions(QUESTION_BANK, db.learningHistory, {
    count,
    focusTopic,
    levelOverride
  });
  res.json(rec);
});

app.get('/api/intelligence/gaps', (req, res) => {
  const db = readDb();
  res.json(detectKnowledgeGaps(db.learningHistory));
});

app.get('/api/intelligence/prediction', (req, res) => {
  const db = readDb();
  res.json(predictLearningProgress(db.testResults));
});

app.get('/api/ai/status', (req, res) => {
  res.json(getAiStatus());
});

app.get('/api/dungeon/state', (req, res) => {
  const db = readDb();
  res.json({ ok: true, dungeon: db.dungeon || { character: null } });
});

app.post('/api/dungeon/save', (req, res) => {
  const { character } = req.body || {};
  if (!character || typeof character !== 'object') {
    return res.status(400).json({ ok: false, error: 'character object is required' });
  }
  const next = updateDb((db) => {
    db.dungeon = {
      character,
      updatedAt: new Date().toISOString()
    };
    return db;
  });
  res.json({ ok: true, dungeon: next.dungeon });
});

app.get('/api/games/state', (req, res) => {
  const db = readDb();
  res.json({ ok: true, games: db.games || { highScores: {}, xp: 0, achievements: [], history: [] } });
});

app.post('/api/games/submit', (req, res) => {
  const { gameId, gameTitle, category, score, maxStreak, correctCount, totalCount, durationSec } = req.body || {};
  if (!gameId) {
    return res.status(400).json({ ok: false, error: 'gameId is required' });
  }
  const numericScore = Number(score || 0);
  const earnedXp = Math.max(10, Math.round(numericScore * 0.25));

  const next = updateDb((db) => {
    const games = db.games || { highScores: {}, xp: 0, achievements: [], history: [] };
    const prevBest = games.highScores[gameId] || 0;
    if (numericScore > prevBest) games.highScores[gameId] = numericScore;
    games.xp = (games.xp || 0) + earnedXp;

    const record = {
      id: `gm-${Date.now()}`,
      gameId,
      gameTitle: gameTitle || gameId,
      category: category || 'vocabulary',
      score: numericScore,
      maxStreak: Number(maxStreak || 0),
      correctCount: Number(correctCount || 0),
      totalCount: Number(totalCount || 0),
      durationSec: Number(durationSec || 0),
      timestamp: new Date().toISOString()
    };
    games.history = [record, ...(games.history || [])].slice(0, 40);

    // Check Achievements
    const ach = new Set(games.achievements || []);
    if (category === 'vocabulary' && Number(correctCount || 0) >= 3) ach.add('vocab-master');
    if (category === 'grammar' && Number(correctCount || 0) >= 3) ach.add('grammar-explorer');
    if (gameId === 'speed-quiz' && numericScore >= 120) ach.add('speed-champion');
    if (gameId === 'word-detective' && numericScore >= 100) ach.add('word-detective');
    if (gameId === 'listen-guess' && Number(correctCount || 0) >= 3) ach.add('listening-star');

    games.achievements = Array.from(ach);
    db.games = games;
    return db;
  });

  res.json({ ok: true, games: next.games, earnedXp });
});

app.post('/api/ai/ask', async (req, res) => {
  const { mode, prompt, level, context } = req.body || {};
  if (!prompt || !prompt.trim()) {
    return res.status(400).json({ ok: false, message: 'Vui lòng nhập câu hỏi hoặc nội dung cần giải thích.' });
  }
  const result = await askAiAssistant({ mode, prompt: prompt.trim(), level, context });
  if (result.ok) {
    updateDb((db) => {
      db.aiHistory.push({
        id: `ai-${Date.now()}`,
        mode: mode || 'general',
        prompt: prompt.trim(),
        response: result.reply,
        timestamp: new Date().toISOString()
      });
      if (db.aiHistory.length > 50) db.aiHistory = db.aiHistory.slice(-50);
      return db;
    });
  }
  res.status(result.ok ? 200 : 200).json(result);
});

app.post('/api/reset', (req, res) => {
  const fresh = writeDb({
    ...DEFAULT_DB,
    profile: { ...DEFAULT_DB.profile, createdAt: new Date().toISOString() }
  });
  res.json({ ok: true, state: fresh });
});

// Serve built frontend in production
const distDir = path.join(__dirname, '..', 'dist');
app.use(express.static(distDir));
app.get(/^(?!\/api).*/, (req, res, next) => {
  const indexFile = path.join(distDir, 'index.html');
  if (require('fs').existsSync(indexFile)) {
    return res.sendFile(indexFile);
  }
  next();
});

app.listen(PORT, () => {
  console.log(`STEM ENGLISH server running on http://localhost:${PORT}`);
});

