import React, { useState, useEffect } from 'react';
import {
  Search, Volume2, Heart, History, BookOpen, Layers, Grid, Dumbbell, AlertCircle
} from 'lucide-react';
import {
  CURATED_DICTIONARY,
  WORD_FAMILIES,
  VOCABULARY_TOPICS,
  VOCABULARY_EXERCISES
} from '../data/vocabularyData';
import { api } from '../services/api';
import QuizRunner from '../components/QuizRunner';

export default function VocabularyPage({
  initialWord = '',
  appState,
  onRefreshState,
  onAskAi
}) {
  const [activeTab, setActiveTab] = useState('lookup');
  const [query, setQuery] = useState(initialWord || 'success');
  const [result, setResult] = useState(null);
  const [sourceLabel, setSourceLabel] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const [selectedTopicId, setSelectedTopicId] = useState(VOCABULARY_TOPICS[0].id);
  const [exerciseLevel, setExerciseLevel] = useState('beginner');

  useEffect(() => {
    if (initialWord) {
      setQuery(initialWord);
      setActiveTab('lookup');
      performLookup(initialWord);
    } else if (!result) {
      performLookup('success', true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialWord]);

  const speakWord = (word, audioUrl) => {
    if (audioUrl) {
      const audio = new Audio(audioUrl);
      audio.play().catch(() => {});
      return;
    }
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(word);
      utter.lang = 'en-US';
      utter.rate = 0.92;
      window.speechSynthesis.speak(utter);
    }
  };

  const performLookup = async (raw, silentLog = false) => {
    const word = (raw || '').trim().toLowerCase();
    if (!word) return;
    setErrorMsg('');
    setResult(null);

    // 1. Check verified curated dictionary first
    if (CURATED_DICTIONARY[word]) {
      setResult(CURATED_DICTIONARY[word]);
      setSourceLabel('Từ điển học thuật STEM ENGLISH (Đã xác thực)');
      if (!silentLog) {
        api.lookupWord(word, true).then(() => onRefreshState()).catch(() => {});
      }
      return;
    }

    // 2. Otherwise query Free Dictionary API via backend
    setLoading(true);
    try {
      const res = await api.lookupWord(word, false);
      onRefreshState();
      if (res.ok && res.data?.entry) {
        setResult(res.data.entry);
        setSourceLabel(res.data.source || 'Free Dictionary API');
      } else {
        setErrorMsg(res.data?.message || `Không tìm thấy từ "${word}".`);
      }
    } catch (err) {
      setErrorMsg('Không thể kết nối máy chủ tra cứu từ điển. Vui lòng kiểm tra backend.');
    } finally {
      setLoading(false);
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    performLookup(query);
  };

  const handleToggleFavorite = async (word) => {
    await api.toggleFavorite(word);
    onRefreshState();
  };

  const favorites = appState?.favorites || [];
  const lookupHistory = appState?.lookupHistory || [];
  const selectedTopic = VOCABULARY_TOPICS.find((t) => t.id === selectedTopicId) || VOCABULARY_TOPICS[0];
  const filteredExercises = VOCABULARY_EXERCISES.filter((ex) => ex.level === exerciseLevel);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <div className="card" style={{ padding: '1.15rem 1.35rem' }}>
        <h2 style={{ marginBottom: '0.35rem' }}>Hệ thống Từ vựng (Vocabulary)</h2>
        <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          Tra cứu từ điển chuẩn IPA, bảng Word Family xác thực, 9 chủ đề THPT và bài tập 3 cấp độ.
        </p>
      </div>

      <div className="tabs">
        <button className={`tab-btn ${activeTab === 'lookup' ? 'active' : ''}`} onClick={() => setActiveTab('lookup')}>
          <Search size={15} style={{ verticalAlign: 'middle', marginRight: 5 }} /> Tra cứu từ vựng
        </button>
        <button className={`tab-btn ${activeTab === 'family' ? 'active' : ''}`} onClick={() => setActiveTab('family')}>
          <Layers size={15} style={{ verticalAlign: 'middle', marginRight: 5 }} /> Word Family (Họ từ)
        </button>
        <button className={`tab-btn ${activeTab === 'topics' ? 'active' : ''}`} onClick={() => setActiveTab('topics')}>
          <Grid size={15} style={{ verticalAlign: 'middle', marginRight: 5 }} /> Từ vựng theo chủ đề (9)
        </button>
        <button className={`tab-btn ${activeTab === 'exercises' ? 'active' : ''}`} onClick={() => setActiveTab('exercises')}>
          <Dumbbell size={15} style={{ verticalAlign: 'middle', marginRight: 5 }} /> Bài tập Từ vựng
        </button>
      </div>

      {/* TAB 1: VOCABULARY LOOKUP */}
      {activeTab === 'lookup' && (
        <div className="grid-2" style={{ gridTemplateColumns: '2fr 1fr', alignItems: 'start' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <form onSubmit={handleFormSubmit} className="card" style={{ display: 'flex', gap: '0.6rem' }}>
              <input
                className="input"
                placeholder="Nhập từ tiếng Anh (nhấn Enter hoặc Search)..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <button type="submit" className="btn btn-primary" disabled={loading}>
                <Search size={16} /> {loading ? 'Đang tra...' : 'Search'}
              </button>
            </form>

            {errorMsg && (
              <div className="alert alert-warning" style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
                <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
                <div>
                  <strong>Thông báo tra cứu:</strong> {errorMsg}
                </div>
              </div>
            )}

            {result && (
              <div className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.75rem' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
                      <h2 style={{ margin: 0, fontSize: '1.75rem', color: 'var(--primary)' }}>{result.word}</h2>
                      {result.ipa && <span style={{ fontFamily: 'monospace', fontSize: '1rem', color: 'var(--text-muted)' }}>{result.ipa}</span>}
                      {result.pos && <span className="badge badge-blue">{result.pos}</span>}
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: 4 }}>
                      Nguồn: {sourceLabel}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      onClick={() => speakWord(result.word, result.audioUrl)}
                    >
                      <Volume2 size={15} /> Phát âm
                    </button>
                    <button
                      type="button"
                      className={`btn btn-sm ${favorites.includes(result.word.toLowerCase()) ? 'btn-accent' : 'btn-outline'}`}
                      onClick={() => handleToggleFavorite(result.word)}
                    >
                      <Heart size={15} /> {favorites.includes(result.word.toLowerCase()) ? 'Đã lưu' : 'Yêu thích'}
                    </button>
                  </div>
                </div>

                <hr style={{ border: 'none', borderTop: '1px solid var(--border)', margin: '1rem 0' }} />

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                  <div>
                    <strong>Nghĩa tiếng Việt:</strong>{' '}
                    <span style={{ fontSize: '1.05rem', color: 'var(--accent-dark)', fontWeight: 600 }}>{result.viMeaning}</span>
                    {result.enDefinition && (
                      <div style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginTop: 3 }}>
                        Định nghĩa (EN): {result.enDefinition}
                      </div>
                    )}
                  </div>

                  {result.usage && (
                    <div className="alert alert-info">
                      <strong>Cách sử dụng trong ngữ cảnh:</strong> {result.usage}
                    </div>
                  )}

                  {result.examples && result.examples.length > 0 && (
                    <div>
                      <strong>Ví dụ &amp; Bản dịch:</strong>
                      <ul style={{ margin: '0.4rem 0 0', paddingLeft: '1.2rem' }}>
                        {result.examples.map((ex, i) => (
                          <li key={i} style={{ marginBottom: '0.4rem' }}>
                            <div>{ex.en}</div>
                            <div style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>→ {ex.vi}</div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="grid-2">
                    <div>
                      <strong>Synonyms (Đồng nghĩa):</strong>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: 6 }}>
                        {result.synonyms && result.synonyms.length > 0 ? (
                          result.synonyms.map((s) => (
                            <span key={s} className="clickable-chip" onClick={() => { setQuery(s); performLookup(s); }}>
                              {s}
                            </span>
                          ))
                        ) : (
                          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Không có dữ liệu</span>
                        )}
                      </div>
                    </div>
                    <div>
                      <strong>Antonyms (Trái nghĩa):</strong>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: 6 }}>
                        {result.antonyms && result.antonyms.length > 0 ? (
                          result.antonyms.map((a) => (
                            <span key={a} className="clickable-chip" onClick={() => { setQuery(a); performLookup(a); }}>
                              {a}
                            </span>
                          ))
                        ) : (
                          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Không có dữ liệu</span>
                        )}
                      </div>
                    </div>
                  </div>

                  {result.wordFamily && (
                    <div>
                      <strong>Word Family (Nhấn để tra cứu):</strong>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginTop: 6 }}>
                        {Object.entries(result.wordFamily).flatMap(([pos, list]) =>
                          list.map((w) => (
                            <span key={`${pos}-${w}`} className="clickable-chip" onClick={() => { setQuery(w); performLookup(w); }}>
                              {w} <small style={{ opacity: 0.75 }}>({pos})</small>
                            </span>
                          ))
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar: History & Favorites */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="card">
              <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.65rem' }}>
                <Heart size={16} color="var(--danger)" /> Từ yêu thích ({favorites.length})
              </h4>
              {favorites.length === 0 ? (
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: 0 }}>Chưa lưu từ yêu thích nào.</p>
              ) : (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                  {favorites.map((w) => (
                    <span key={w} className="clickable-chip" onClick={() => { setQuery(w); performLookup(w); }}>
                      {w}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="card">
              <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.65rem' }}>
                <History size={16} color="var(--primary)" /> Lịch sử tra cứu
              </h4>
              {lookupHistory.length === 0 ? (
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: 0 }}>Chưa có lịch sử tra cứu.</p>
              ) : (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                  {lookupHistory.slice(0, 15).map((h) => (
                    <span key={h.word} className="clickable-chip" onClick={() => { setQuery(h.word); performLookup(h.word); }}>
                      {h.word}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: WORD FAMILY */}
      {activeTab === 'family' && (
        <div className="card">
          <h3>Bảng Word Family (Họ từ xác thực)</h3>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
            Nhấn trực tiếp vào bất kỳ từ nào trong bảng để xem phiên âm IPA, nghĩa tiếng Việt và ví dụ chi tiết.
          </p>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Gốc từ / Nghĩa</th>
                  <th>Noun (Danh từ)</th>
                  <th>Verb (Động từ)</th>
                  <th>Adjective (Tính từ)</th>
                  <th>Adverb (Trạng từ)</th>
                </tr>
              </thead>
              <tbody>
                {WORD_FAMILIES.map((row) => (
                  <tr key={row.root}>
                    <td>
                      <strong>{row.root}</strong>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{row.meaning}</div>
                    </td>
                    {[row.noun, row.verb, row.adjective, row.adverb].map((cell, idx) => (
                      <td key={idx}>
                        {cell === '—' ? (
                          <span style={{ color: 'var(--text-muted)' }}>—</span>
                        ) : (
                          cell.split(' / ').map((w) => (
                            <span
                              key={w}
                              className="clickable-chip"
                              style={{ marginRight: 4, marginBottom: 4 }}
                              onClick={() => {
                                setQuery(w.trim());
                                setActiveTab('lookup');
                                performLookup(w.trim());
                              }}
                            >
                              {w.trim()}
                            </span>
                          ))
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: VOCABULARY BY TOPIC */}
      {activeTab === 'topics' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
          {/* Gamified Colorful Topic Cards */}
          <div className="grid-3" style={{ gap: '0.85rem' }}>
            {VOCABULARY_TOPICS.map((t, idx) => {
              const gradients = [
                'linear-gradient(145deg, #84cc16, #65a30d)',
                'linear-gradient(145deg, #2dd4bf, #0d9488)',
                'linear-gradient(145deg, #fb923c, #ea580c)',
                'linear-gradient(145deg, #facc15, #eab308)',
                'linear-gradient(145deg, #38bdf8, #0284c7)',
                'linear-gradient(145deg, #c084fc, #9333ea)',
                'linear-gradient(145deg, #f472b6, #db2777)',
                'linear-gradient(145deg, #34d399, #059669)',
                'linear-gradient(145deg, #818cf8, #4f46e5)'
              ];
              const emojis = ['🎓', '🌿', '🤖', '🥗', '🏡', '🏮', '🤝', '🦋', '✈️'];
              const isSelected = selectedTopicId === t.id;
              return (
                <div
                  key={t.id}
                  onClick={() => setSelectedTopicId(t.id)}
                  style={{
                    background: gradients[idx % gradients.length],
                    borderRadius: '20px',
                    padding: '1rem',
                    color: '#fff',
                    cursor: 'pointer',
                    textAlign: 'center',
                    border: isSelected ? '3px solid #1e293b' : '3px solid rgba(255,255,255,0.45)',
                    boxShadow: isSelected ? '0 12px 24px rgba(15,23,42,0.2)' : '0 6px 14px rgba(15,23,42,0.1)',
                    transform: isSelected ? 'translateY(-3px)' : 'none',
                    transition: 'all 0.18s ease'
                  }}
                >
                  <div style={{ fontSize: '2.2rem', lineHeight: 1.1 }}>{emojis[idx % emojis.length]}</div>
                  <div style={{ fontWeight: 800, fontSize: '1.02rem', marginTop: 4 }}>{t.name}</div>
                  <div style={{ fontSize: '0.78rem', opacity: 0.94 }}>{t.viName}</div>
                </div>
              );
            })}
          </div>

          <div className="card" style={{ borderTop: `4px solid ${selectedTopic.color}` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1rem' }}>
              <div>
                <h3 style={{ margin: 0 }}>{selectedTopic.name} — {selectedTopic.viName}</h3>
                <p style={{ margin: '0.25rem 0 0', fontSize: '0.9rem', color: 'var(--text-muted)' }}>{selectedTopic.description}</p>
              </div>
              <button className="btn btn-primary btn-sm" onClick={() => setActiveTab('exercises')}>
                <BookOpen size={14} /> Làm bài tập Từ vựng
              </button>
            </div>

            <div className="grid-2">
              {selectedTopic.words.map((w) => (
                <div key={w.word} className="card" style={{ padding: '1rem', background: 'var(--surface-soft)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <strong style={{ fontSize: '1.1rem', color: 'var(--primary)' }}>{w.word}</strong>{' '}
                      <span style={{ fontFamily: 'monospace', fontSize: '0.88rem', color: 'var(--text-muted)' }}>{w.ipa}</span>
                    </div>
                    <div style={{ display: 'flex', gap: '0.35rem', alignItems: 'center' }}>
                      <span className="badge badge-blue">{w.pos}</span>
                      <button className="btn btn-outline btn-sm" onClick={() => speakWord(w.word)} title="Nghe phát âm">
                        <Volume2 size={14} />
                      </button>
                    </div>
                  </div>
                  <div style={{ fontWeight: 600, color: 'var(--accent-dark)', marginTop: 4 }}>{w.vi}</div>
                  <div style={{ fontSize: '0.86rem', color: 'var(--text-muted)', marginTop: 4 }}>
                    <em>{w.example}</em>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: VOCABULARY EXERCISES */}
      {activeTab === 'exercises' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="card" style={{ display: 'flex', gap: '0.6rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <strong>Chọn cấp độ:</strong>
            {['beginner', 'intermediate', 'advanced'].map((lvl) => (
              <button
                key={lvl}
                className={`tab-btn ${exerciseLevel === lvl ? 'active' : ''}`}
                onClick={() => setExerciseLevel(lvl)}
              >
                {lvl.toUpperCase()}
              </button>
            ))}
          </div>

          <QuizRunner
            key={`vocab-${exerciseLevel}`}
            title={`Bài tập Từ vựng – Cấp độ ${exerciseLevel.toUpperCase()}`}
            questions={filteredExercises}
            mode="practice"
            onRecordAttempt={async (attempts) => {
              await api.recordAttempts(attempts);
              onRefreshState();
            }}
            onAskAi={onAskAi}
          />
        </div>
      )}
    </div>
  );
}

