const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '..', 'data');
const DB_PATH = path.join(DATA_DIR, 'db.json');

const DEFAULT_DB = {
  profile: {
    name: 'Học sinh STEM',
    grade: 'Lớp 10',
    placementLevel: null,
    createdAt: new Date().toISOString()
  },
  completedLessons: [], // [{ lessonId, level, moduleId, completedAt, miniTestScore }]
  lookupHistory: [],    // [{ word, searchedAt }]
  favorites: [],        // [word]
  learningHistory: [],  // [{ id, questionId, source, topic, knowledgeTag, level, exerciseType, isCorrect, userAnswer, correctAnswer, timeSpentSec, timestamp }]
  testResults: [],      // [{ id, testType, title, topic, level, totalQuestions, correctCount, scorePercent, durationSec, breakdown, timestamp }]
  aiHistory: [],        // [{ id, role, prompt, response, mode, timestamp }]
  dungeon: {
    character: null,
    updatedAt: null
  },
  games: {
    highScores: {},
    xp: 0,
    achievements: [],
    history: []
  }
};

function ensureDb() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DB_PATH)) {
    fs.writeFileSync(DB_PATH, JSON.stringify(DEFAULT_DB, null, 2), 'utf8');
  }
}

function readDb() {
  ensureDb();
  try {
    const raw = fs.readFileSync(DB_PATH, 'utf8');
    const parsed = JSON.parse(raw);
    return { ...DEFAULT_DB, ...parsed };
  } catch (err) {
    console.error('Error reading db.json, resetting to default:', err);
    return { ...DEFAULT_DB };
  }
}

function writeDb(data) {
  ensureDb();
  const tmpPath = `${DB_PATH}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(data, null, 2), 'utf8');
  fs.renameSync(tmpPath, DB_PATH);
  return data;
}

function updateDb(updater) {
  const current = readDb();
  const next = updater(current);
  return writeDb(next);
}

module.exports = {
  readDb,
  writeDb,
  updateDb,
  DEFAULT_DB
};

