// API Client for STEM ENGLISH Backend (with automatic localStorage fallback for static GitHub Pages)
const API_BASE = '/api';
const LOCAL_KEY = 'stem_english_static_db_v1';

const DEFAULT_LOCAL = {
  profile: { name: 'Học sinh STEM', grade: 'Lớp 10', placementLevel: null },
  completedLessons: [],
  lookupHistory: [],
  favorites: [],
  learnedWords: [],
  learningHistory: [],
  testResults: [],
  dungeon: { character: null },
  streak: {
    count: 0,
    lastCheckInDate: null,
    history: []
  },
  englishDungeon: {
    xp: 0,
    level: 1,
    unlockedRooms: ['room-school'],
    completedRooms: [],
    achievements: [],
    roomStars: {}
  },
  games: { highScores: {}, xp: 0, achievements: [], history: [] }
};

function readLocal() {
  try {
    const raw = localStorage.getItem(LOCAL_KEY);
    return raw ? { ...DEFAULT_LOCAL, ...JSON.parse(raw) } : { ...DEFAULT_LOCAL };
  } catch {
    return { ...DEFAULT_LOCAL };
  }
}

function writeLocal(data) {
  try {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota errors
  }
  return data;
}

function computeLocalAnalytics(db) {
  const lh = db.learningHistory || [];
  const tr = db.testResults || [];
  const cl = db.completedLessons || [];
  const byTag = {};

  for (const item of lh) {
    const tag = item.knowledgeTag || item.topic || 'general';
    if (!byTag[tag]) byTag[tag] = { tag, topic: item.topic || tag, attempts: 0, correct: 0, totalTimeSec: 0 };
    byTag[tag].attempts += 1;
    if (item.isCorrect) byTag[tag].correct += 1;
    byTag[tag].totalTimeSec += Number(item.timeSpentSec || 0);
  }

  const tags = Object.values(byTag).map((t) => {
    const ratio = t.attempts ? t.correct / t.attempts : 0;
    let status = 'insufficient_data';
    if (t.attempts >= 2) status = ratio < 0.7 ? 'weak' : ratio >= 0.85 ? 'mastered' : 'developing';
    return {
      ...t,
      accuracy: Math.round(ratio * 1000) / 10,
      avgTimeSec: t.attempts ? Math.round((t.totalTimeSec / t.attempts) * 10) / 10 : 0,
      status
    };
  });

  const correctQ = lh.filter((x) => x.isCorrect).length;
  const recent = lh.slice(-15);
  const recentAcc = recent.length ? Math.round((recent.filter((x) => x.isCorrect).length / recent.length) * 1000) / 10 : null;
  const basicDone = cl.filter((c) => c.track === 'basic').length;
  const advDone = cl.filter((c) => c.track === 'advanced').length;

  return {
    overview: {
      totalCompletedLessons: cl.length,
      totalLessons: 19,
      basicCompleted: basicDone,
      basicTotal: 13,
      basicPercent: Math.round((basicDone / 13) * 100),
      advancedCompleted: advDone,
      advancedTotal: 6,
      advancedPercent: Math.round((advDone / 6) * 100),
      totalQuestionsAnswered: lh.length,
      correctQuestions: correctQ,
      overallAccuracy: lh.length ? Math.round((correctQ / lh.length) * 1000) / 10 : null,
      totalTestsTaken: tr.length
    },
    adaptive: {
      hasEnoughData: recent.length >= 4,
      recommendedLevel: recentAcc === null ? 'beginner' : recentAcc >= 82 ? 'advanced' : recentAcc < 60 ? 'beginner' : 'intermediate',
      reason: recent.length < 4 ? 'Chưa đủ dữ liệu luyện tập gần đây.' : `Độ chính xác gần đây đạt ${recentAcc}%.`,
      recentAccuracy: recentAcc
    },
    knowledgeGaps: {
      hasEnoughData: lh.length >= 3,
      message: 'Cần hoàn thành ít nhất 3 câu hỏi để phát hiện lỗ hổng kiến thức.',
      weakTags: tags.filter((t) => t.status === 'weak'),
      developingTags: tags.filter((t) => t.status === 'developing'),
      masteredTags: tags.filter((t) => t.status === 'mastered'),
      commonErrorTypes: []
    },
    prediction: {
      canPredict: tr.length >= 3,
      message: `Cần tối thiểu 3 bài kiểm tra để dự đoán xu hướng (hiện có ${tr.length}).`,
      points: tr.map((t, i) => ({ x: i + 1, y: t.scorePercent })),
      nextSessionPredictedScore: tr.length ? tr[tr.length - 1].scorePercent : 0,
      modelName: 'Local Linear Trend',
      metrics: { maeModel: 0, maeBaseline: 0 },
      caveat: 'Dữ liệu lưu cục bộ trên trình duyệt.'
    },
    recommendedLessons: []
  };
}

async function request(path, options = {}, fallbackFn = null) {
  try {
    const res = await fetch(`${API_BASE}${path}`, {
      headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
      ...options
    });
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      throw new Error('Static mode');
    }
    const data = await res.json();
    if (!res.ok && !data.errorCode) {
      throw new Error(data.error || data.message || `HTTP ${res.status}`);
    }
    return { status: res.status, ok: res.ok, data };
  } catch (err) {
    if (fallbackFn) {
      const data = await fallbackFn();
      return { status: 200, ok: true, data };
    }
    throw err;
  }
}

export const api = {
  getState: () => request('/state', {}, () => readLocal()).then((r) => r.data),
  completeLesson: (payload) =>
    request(
      '/lessons/complete',
      { method: 'POST', body: JSON.stringify(payload) },
      () => {
        const db = readLocal();
        db.completedLessons = [
          ...db.completedLessons.filter((c) => c.lessonId !== payload.lessonId),
          { ...payload, completedAt: new Date().toISOString() }
        ];
        writeLocal(db);
        return { ok: true, completedLessons: db.completedLessons };
      }
    ).then((r) => r.data),
  recordAttempts: (attempts) =>
    request(
      '/attempts',
      { method: 'POST', body: JSON.stringify({ attempts }) },
      () => {
        const db = readLocal();
        const now = new Date().toISOString();
        db.learningHistory.push(...attempts.map((a) => ({ ...a, timestamp: a.timestamp || now })));
        writeLocal(db);
        return { ok: true, totalAttempts: db.learningHistory.length };
      }
    ).then((r) => r.data),
  submitTest: (payload) =>
    request(
      '/tests/submit',
      { method: 'POST', body: JSON.stringify(payload) },
      () => {
        const db = readLocal();
        const now = new Date().toISOString();
        const answers = payload.answers || [];
        const correctCount = answers.filter((a) => a.isCorrect).length;
        const scorePercent = answers.length ? Math.round((correctCount / answers.length) * 1000) / 10 : 0;
        const result = {
          id: `test-${Date.now()}`,
          testType: payload.testType || 'quick-test',
          title: payload.title || 'Quick Test',
          totalQuestions: answers.length,
          correctCount,
          scorePercent,
          durationSec: payload.durationSec || 0,
          breakdown: [],
          timestamp: now
        };
        db.learningHistory.push(...answers.map((a) => ({ ...a, timestamp: now })));
        db.testResults.push(result);
        writeLocal(db);
        return { ok: true, result };
      }
    ).then((r) => r.data),
  lookupWord: (word, skipRemote = false) =>
    request(
      '/vocab/lookup',
      { method: 'POST', body: JSON.stringify({ word, skipRemote }) },
      async () => {
        const clean = (word || '').trim().toLowerCase();
        const db = readLocal();
        db.lookupHistory = [{ word: clean, searchedAt: new Date().toISOString() }, ...db.lookupHistory.filter((h) => h.word !== clean)].slice(0, 30);
        writeLocal(db);
        if (skipRemote) return { ok: true, logged: true };
        try {
          const r = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(clean)}`);
          if (!r.ok) return { ok: false, message: `Không tìm thấy từ "${clean}".` };
          const entries = await r.json();
          const first = entries[0];
          const firstMeaning = (first.meanings || [])[0] || {};
          const firstDef = (firstMeaning.definitions || [])[0] || {};
          return {
            ok: true,
            source: 'Free Dictionary API',
            entry: {
              word: first.word,
              ipa: first.phonetic || '',
              pos: firstMeaning.partOfSpeech || '',
              viMeaning: 'Kết quả từ từ điển Anh-Anh xác thực',
              enDefinition: firstDef.definition || '',
              synonyms: firstMeaning.synonyms || [],
              antonyms: firstMeaning.antonyms || [],
              examples: firstDef.example ? [{ en: firstDef.example, vi: '' }] : []
            }
          };
        } catch {
          return { ok: false, message: 'Không thể kết nối từ điển trực tuyến.' };
        }
      }
    ),
  toggleFavorite: (word) =>
    request(
      '/vocab/favorite',
      { method: 'POST', body: JSON.stringify({ word }) },
      () => {
        const clean = (word || '').trim().toLowerCase();
        const db = readLocal();
        db.favorites = db.favorites.includes(clean) ? db.favorites.filter((w) => w !== clean) : [clean, ...db.favorites];
        writeLocal(db);
        return { ok: true, favorites: db.favorites };
      }
    ).then((r) => r.data),
  getLearnedWords: () => {
    const db = readLocal();
    return db.learnedWords || [];
  },
  toggleLearnedWord: (word) => {
    const clean = (word || '').trim().toLowerCase();
    const db = readLocal();
    const current = db.learnedWords || [];
    db.learnedWords = current.includes(clean)
      ? current.filter((w) => w !== clean)
      : [clean, ...current];
    writeLocal(db);
    return Promise.resolve({ ok: true, learnedWords: db.learnedWords });
  },
  getEnglishDungeonProgress: () => {
    const db = readLocal();
    return db.englishDungeon || DEFAULT_LOCAL.englishDungeon;
  },
  getStreak: () => {
    const db = readLocal();
    return db.streak || DEFAULT_LOCAL.streak;
  },
  checkInStreak: () => {
    const db = readLocal();
    const today = new Date().toISOString().slice(0, 10);
    const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    const cur = db.streak || { count: 0, lastCheckInDate: null, history: [] };
    if (cur.lastCheckInDate === today) {
      return cur;
    }
    const nextCount = cur.lastCheckInDate === yesterday ? (cur.count || 0) + 1 : 1;
    const nextHistory = cur.history.includes(today) ? cur.history : [...cur.history, today].slice(-30);
    db.streak = {
      count: nextCount,
      lastCheckInDate: today,
      history: nextHistory
    };
    writeLocal(db);
    return db.streak;
  },
  saveEnglishDungeonProgress: (progress) => {
    const db = readLocal();
    db.englishDungeon = { ...DEFAULT_LOCAL.englishDungeon, ...progress };
    writeLocal(db);
    return Promise.resolve({ ok: true, englishDungeon: db.englishDungeon });
  },
  getAnalytics: () => request('/intelligence/analytics', {}, () => computeLocalAnalytics(readLocal())).then((r) => r.data),
  getRecommendations: ({ count = 8, topic = 'all', level = '' } = {}) => {
    const params = new URLSearchParams({ count: String(count), topic });
    if (level) params.set('level', level);
    return request(`/intelligence/recommend?${params.toString()}`, {}, () => ({
      strategy: 'static_fallback',
      targetLevel: 'intermediate',
      items: []
    })).then((r) => r.data);
  },
  getAiStatus: () =>
    request('/ai/status', {}, () => ({
      connected: false,
      status: 'not_connected',
      message: 'Đang chạy ở chế độ tĩnh (GitHub Pages). Chạy local server với GEMINI_API_KEY để kích hoạt AI.'
    })).then((r) => r.data),
  askAi: (payload) =>
    request('/ai/ask', { method: 'POST', body: JSON.stringify(payload) }, () => ({
      ok: false,
      message: 'AI Assistant cần backend Node.js có cấu hình GEMINI_API_KEY.'
    })).then((r) => r.data),
  getDungeonState: () => request('/dungeon/state', {}, () => ({ ok: true, dungeon: readLocal().dungeon })).then((r) => r.data),
  saveDungeonCharacter: (character) =>
    request(
      '/dungeon/save',
      { method: 'POST', body: JSON.stringify({ character }) },
      () => {
        const db = readLocal();
        db.dungeon = { character, updatedAt: new Date().toISOString() };
        writeLocal(db);
        return { ok: true, dungeon: db.dungeon };
      }
    ).then((r) => r.data),
  getGamesState: () => request('/games/state', {}, () => ({ ok: true, games: readLocal().games })).then((r) => r.data),
  submitGameResult: (payload) =>
    request(
      '/games/submit',
      { method: 'POST', body: JSON.stringify(payload) },
      () => {
        const db = readLocal();
        const games = db.games || { highScores: {}, xp: 0, achievements: [], history: [] };
        const score = Number(payload.score || 0);
        const earnedXp = Math.max(10, Math.round(score * 0.25));
        if (score > (games.highScores[payload.gameId] || 0)) games.highScores[payload.gameId] = score;
        games.xp = (games.xp || 0) + earnedXp;
        games.history = [{ ...payload, id: `gm-${Date.now()}`, timestamp: new Date().toISOString() }, ...(games.history || [])].slice(0, 40);
        db.games = games;
        writeLocal(db);
        return { ok: true, games, earnedXp };
      }
    ).then((r) => r.data),
  resetProgress: () =>
    request('/reset', { method: 'POST' }, () => {
      const fresh = writeLocal({ ...DEFAULT_LOCAL });
      return { ok: true, state: fresh };
    }).then((r) => r.data)
};
