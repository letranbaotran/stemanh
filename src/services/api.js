// API Client for STEM ENGLISH Backend
const API_BASE = '/api';

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok && !data.errorCode) {
    throw new Error(data.error || data.message || `HTTP ${res.status}`);
  }
  return { status: res.status, ok: res.ok, data };
}

export const api = {
  getState: () => request('/state').then((r) => r.data),
  completeLesson: (payload) => request('/lessons/complete', { method: 'POST', body: JSON.stringify(payload) }).then((r) => r.data),
  recordAttempts: (attempts) => request('/attempts', { method: 'POST', body: JSON.stringify({ attempts }) }).then((r) => r.data),
  submitTest: (payload) => request('/tests/submit', { method: 'POST', body: JSON.stringify(payload) }).then((r) => r.data),
  lookupWord: (word, skipRemote = false) =>
    request('/vocab/lookup', { method: 'POST', body: JSON.stringify({ word, skipRemote }) }),
  toggleFavorite: (word) => request('/vocab/favorite', { method: 'POST', body: JSON.stringify({ word }) }).then((r) => r.data),
  getAnalytics: () => request('/intelligence/analytics').then((r) => r.data),
  getRecommendations: ({ count = 8, topic = 'all', level = '' } = {}) => {
    const params = new URLSearchParams({ count: String(count), topic });
    if (level) params.set('level', level);
    return request(`/intelligence/recommend?${params.toString()}`).then((r) => r.data);
  },
  getAiStatus: () => request('/ai/status').then((r) => r.data),
  askAi: (payload) => request('/ai/ask', { method: 'POST', body: JSON.stringify(payload) }).then((r) => r.data),
  getDungeonState: () => request('/dungeon/state').then((r) => r.data),
  saveDungeonCharacter: (character) =>
    request('/dungeon/save', { method: 'POST', body: JSON.stringify({ character }) }).then((r) => r.data),
  getGamesState: () => request('/games/state').then((r) => r.data),
  submitGameResult: (payload) =>
    request('/games/submit', { method: 'POST', body: JSON.stringify(payload) }).then((r) => r.data),
  resetProgress: () => request('/reset', { method: 'POST' }).then((r) => r.data)
};

