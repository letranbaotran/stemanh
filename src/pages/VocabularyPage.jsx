import React, { useState, useEffect } from 'react';
import {
  Search, Volume2, Heart, Grid, AlertCircle, CheckCircle2, BookmarkCheck, ArrowLeft, Layers, Shuffle
} from 'lucide-react';
import { CURATED_DICTIONARY, VOCABULARY_TOPICS } from '../data/vocabularyData';
import { COMMON_500_DICTIONARY_MAP } from '../data/common500Vocabulary';
import { PDF_500_WORDS, PDF_500_DICTIONARY_MAP } from '../data/pdf500Vocabulary';
import CatBuddy from '../components/CatBuddy';
import { api } from '../services/api';

const QUICK_SUGGESTIONS = ['success', 'environment', 'technology', 'confident', 'knowledge', 'achieve'];

export default function VocabularyPage({
  initialWord = '',
  appState,
  onRefreshState
}) {
  const [activeTab, setActiveTab] = useState('lookup'); // 'lookup' | 'topics' | 'flashcard' | 'saved'
  const [query, setQuery] = useState(initialWord || 'success');
  const [result, setResult] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const [selectedTopicId, setSelectedTopicId] = useState(null);
  const [learnedWords, setLearnedWords] = useState(() => api.getLearnedWords());

  // Flashcard state
  const [fcSource, setFcSource] = useState('all'); // 'all' | 'pdf500' | topicId
  const [fcIndex, setFcIndex] = useState(0);
  const [fcFlipped, setFcFlipped] = useState(false);
  const [fcShuffled, setFcShuffled] = useState(false);
  const [levelFilter, setLevelFilter] = useState('all'); // 'all' | 'A1-A2' | 'B1-B2' | 'C1-C2'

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

    if (CURATED_DICTIONARY[word]) {
      setResult(CURATED_DICTIONARY[word]);
      if (!silentLog) {
        api.lookupWord(word, true).then(() => onRefreshState()).catch(() => {});
      }
      return;
    }

    if (PDF_500_DICTIONARY_MAP[word]) {
      setResult(PDF_500_DICTIONARY_MAP[word]);
      if (!silentLog) {
        api.lookupWord(word, true).then(() => onRefreshState()).catch(() => {});
      }
      return;
    }

    if (COMMON_500_DICTIONARY_MAP[word]) {
      setResult(COMMON_500_DICTIONARY_MAP[word]);
      if (!silentLog) {
        api.lookupWord(word, true).then(() => onRefreshState()).catch(() => {});
      }
      return;
    }

    setLoading(true);
    try {
      const res = await api.lookupWord(word, false);
      onRefreshState();
      if (res.ok && res.data?.entry) {
        setResult(res.data.entry);
      } else {
        setErrorMsg(res.data?.message || `Không tìm thấy từ "${word}".`);
      }
    } catch {
      setErrorMsg('Không thể tra cứu lúc này. Vui lòng thử lại.');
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

  const handleToggleLearned = async (word) => {
    const res = await api.toggleLearnedWord(word);
    setLearnedWords(res.learnedWords || []);
    if (onRefreshState) onRefreshState();
  };

  const favorites = appState?.favorites || [];
  const selectedTopic = VOCABULARY_TOPICS.find((t) => t.id === selectedTopicId) || null;

  // Build Flashcard Deck from Curated Dictionary or Selected Topic
  const baseCards = fcSource === 'all'
    ? Object.values(CURATED_DICTIONARY).map((entry) => ({
        word: entry.word,
        ipa: entry.ipa || '',
        pos: entry.pos || '',
        vi: entry.viMeaning || '',
        exampleEn: entry.examples?.[0]?.en || '',
        exampleVi: entry.examples?.[0]?.vi || ''
      }))
    : fcSource === 'pdf500'
    ? PDF_500_WORDS.map((w) => ({
        word: w.word,
        ipa: w.ipa,
        pos: w.pos,
        vi: w.viMeaning,
        exampleEn: w.synonyms.length ? `Đồng nghĩa: ${w.synonyms.join(', ')}` : '',
        exampleVi: w.antonyms.length ? `Trái nghĩa: ${w.antonyms.join(', ')}` : ''
      }))
    : (VOCABULARY_TOPICS.find((t) => t.id === fcSource)?.words || []).map((w) => ({
        word: w.word,
        ipa: w.ipa || '',
        pos: w.pos || '',
        vi: w.vi || '',
        exampleEn: w.example || '',
        exampleVi: ''
      }));

  const flashcards = fcShuffled
    ? [...baseCards].sort((a, b) => a.word.localeCompare(b.word))
    : baseCards;
  const safeFcIndex = flashcards.length ? fcIndex % flashcards.length : 0;
  const currentCard = flashcards[safeFcIndex] || null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: 960, margin: '0 auto' }}>
      <CatBuddy
        size={54}
        mood="study"
        message="Meow~ Gõ từ cần tra, bấm loa 🔊 để nghe và lưu vào ❤️ Yêu thích hoặc ✅ Đã học nhé!"
      />

      {/* Clean Search + Mode Switcher */}
      <div className="card" style={{ padding: '1rem 1.25rem', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        <form onSubmit={handleFormSubmit} style={{ display: 'flex', gap: '0.5rem' }}>
          <input
            className="input"
            placeholder="Nhập từ tiếng Anh để tra IPA, nghĩa, ví dụ..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="submit" className="btn btn-primary" disabled={loading}>
            <Search size={16} /> {loading ? 'Đang tra...' : 'Tra từ'}
          </button>
        </form>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.6rem' }}>
          <div className="tabs" style={{ margin: 0 }}>
            <button className={`tab-btn ${activeTab === 'lookup' ? 'active' : ''}`} onClick={() => setActiveTab('lookup')}>
              <Search size={14} style={{ verticalAlign: 'middle', marginRight: 4 }} /> Kết quả tra cứu
            </button>
            <button
              className={`tab-btn ${activeTab === 'topics' ? 'active' : ''}`}
              onClick={() => { setActiveTab('topics'); setSelectedTopicId(null); }}
            >
              <Grid size={14} style={{ verticalAlign: 'middle', marginRight: 4 }} /> Chủ đề ({VOCABULARY_TOPICS.length})
            </button>
            <button
              className={`tab-btn ${activeTab === 'flashcard' ? 'active' : ''}`}
              onClick={() => { setActiveTab('flashcard'); setFcFlipped(false); }}
            >
              <Layers size={14} style={{ verticalAlign: 'middle', marginRight: 4 }} /> Flashcard
            </button>
            <button
              className={`tab-btn ${activeTab === 'pdf500' ? 'active' : ''}`}
              onClick={() => setActiveTab('pdf500')}
            >
              📚 Dễ → Khó ({PDF_500_WORDS.length})
            </button>
            <button className={`tab-btn ${activeTab === 'saved' ? 'active' : ''}`} onClick={() => setActiveTab('saved')}>
              <BookmarkCheck size={14} style={{ verticalAlign: 'middle', marginRight: 4 }} /> Đã lưu ({favorites.length + learnedWords.length})
            </button>
          </div>

          {activeTab === 'lookup' && (
            <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap', alignItems: 'center' }}>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Gợi ý:</span>
              {QUICK_SUGGESTIONS.map((w) => (
                <span key={w} className="clickable-chip" onClick={() => { setQuery(w); performLookup(w); }}>
                  {w}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* TAB 1: RESULT */}
      {activeTab === 'lookup' && (
        <>
          {errorMsg && (
            <div className="alert alert-warning" style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
              <AlertCircle size={18} />
              <span>{errorMsg}</span>
            </div>
          )}

          {result && (
            <div className="card" style={{ padding: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
                  <h2 style={{ margin: 0, fontSize: '1.9rem', color: '#1e3a8a' }}>{result.word}</h2>
                  {result.ipa && <span style={{ fontFamily: 'monospace', fontSize: '1.05rem', color: 'var(--text-muted)' }}>{result.ipa}</span>}
                  {result.pos && <span className="badge badge-blue">{result.pos}</span>}
                </div>

                <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
                  <button type="button" className="btn btn-outline btn-sm" onClick={() => speakWord(result.word, result.audioUrl)}>
                    <Volume2 size={15} /> Phát âm
                  </button>
                  <button
                    type="button"
                    className={`btn btn-sm ${favorites.includes(result.word.toLowerCase()) ? 'btn-accent' : 'btn-outline'}`}
                    onClick={() => handleToggleFavorite(result.word)}
                  >
                    <Heart size={15} /> {favorites.includes(result.word.toLowerCase()) ? 'Đã thích' : 'Yêu thích'}
                  </button>
                  <button
                    type="button"
                    className={`btn btn-sm ${learnedWords.includes(result.word.toLowerCase()) ? 'btn-primary' : 'btn-outline'}`}
                    onClick={() => handleToggleLearned(result.word)}
                  >
                    <CheckCircle2 size={15} /> {learnedWords.includes(result.word.toLowerCase()) ? 'Đã học' : 'Lưu đã học'}
                  </button>
                </div>
              </div>

              <div style={{ fontSize: '1.12rem', fontWeight: 700, color: '#0f172a', marginBottom: '0.65rem' }}>
                {result.viMeaning}
              </div>

              {result.usage && (
                <p style={{ margin: '0 0 0.85rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                  <strong>Cách dùng:</strong> {result.usage}
                </p>
              )}

              {result.examples && result.examples.length > 0 && (
                <div style={{ padding: '0.85rem 1rem', borderRadius: 12, background: '#f8fbff', border: '1px solid #dbeafe', marginBottom: '0.9rem' }}>
                  <strong style={{ fontSize: '0.88rem', color: '#1e3a8a' }}>Ví dụ:</strong>
                  <ul style={{ margin: '0.35rem 0 0', paddingLeft: '1.2rem' }}>
                    {result.examples.slice(0, 2).map((ex, i) => (
                      <li key={i} style={{ marginBottom: '0.3rem' }}>
                        <div>{ex.en}</div>
                        {ex.vi && <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>→ {ex.vi}</div>}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {(result.synonyms?.length > 0 || result.antonyms?.length > 0) && (
                <div className="grid-2" style={{ gap: '0.85rem' }}>
                  <div style={{ padding: '0.75rem 0.95rem', borderRadius: 12, background: '#ecfdf5', border: '1px solid #a7f3d0' }}>
                    <strong style={{ fontSize: '0.85rem', color: '#065f46' }}>Từ đồng nghĩa (Synonyms):</strong>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginTop: 6 }}>
                      {result.synonyms?.length > 0 ? (
                        result.synonyms.map((s) => (
                          <span key={s} className="clickable-chip" onClick={() => { setQuery(s); performLookup(s); }}>
                            {s}
                          </span>
                        ))
                      ) : (
                        <span style={{ fontSize: '0.82rem', color: '#64748b' }}>Chưa có dữ liệu</span>
                      )}
                    </div>
                  </div>

                  <div style={{ padding: '0.75rem 0.95rem', borderRadius: 12, background: '#fff1f2', border: '1px solid #fecdd3' }}>
                    <strong style={{ fontSize: '0.85rem', color: '#be123c' }}>Từ trái nghĩa (Antonyms):</strong>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginTop: 6 }}>
                      {result.antonyms?.length > 0 ? (
                        result.antonyms.map((a) => (
                          <span key={a} className="clickable-chip" onClick={() => { setQuery(a); performLookup(a); }}>
                            {a}
                          </span>
                        ))
                      ) : (
                        <span style={{ fontSize: '0.82rem', color: '#64748b' }}>Chưa có dữ liệu</span>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </>
      )}

      {/* TAB 2: TOPICS */}
      {activeTab === 'topics' && (
        selectedTopic ? (
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h3 style={{ margin: 0 }}>{selectedTopic.name} ({selectedTopic.viName})</h3>
              <button type="button" className="btn btn-outline btn-sm" onClick={() => setSelectedTopicId(null)}>
                <ArrowLeft size={14} /> Quay lại
              </button>
            </div>
            <div className="grid-2">
              {(selectedTopic.words || []).map((w) => {
                const isLearned = learnedWords.includes(w.word.toLowerCase());
                return (
                  <div key={w.word} style={{ padding: '0.85rem 1rem', borderRadius: 12, border: '1px solid #dbeafe', background: '#f8fbff' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                      <div>
                        <strong style={{ color: '#1e3a8a' }}>{w.word}</strong>{' '}
                        <span style={{ fontFamily: 'monospace', fontSize: '0.82rem', color: 'var(--text-muted)' }}>{w.ipa}</span>
                      </div>
                      <div style={{ display: 'flex', gap: '0.35rem' }}>
                        <button type="button" className="btn btn-outline btn-sm" onClick={() => speakWord(w.word)}>
                          <Volume2 size={14} />
                        </button>
                        <button
                          type="button"
                          className={`btn btn-sm ${isLearned ? 'btn-primary' : 'btn-outline'}`}
                          onClick={() => handleToggleLearned(w.word)}
                        >
                          {isLearned ? 'Đã học ✓' : 'Lưu'}
                        </button>
                      </div>
                    </div>
                    <div style={{ fontWeight: 600, fontSize: '0.92rem', marginTop: 4 }}>{w.vi}</div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="grid-3">
            {VOCABULARY_TOPICS.map((topic) => {
              const totalW = (topic.words || []).length;
              const learnedInTopic = (topic.words || []).filter((w) => learnedWords.includes(w.word.toLowerCase())).length;
              const pct = totalW ? Math.round((learnedInTopic / totalW) * 100) : 0;
              return (
                <div
                  key={topic.id}
                  className="card card-interactive"
                  style={{ cursor: 'pointer', padding: '1.15rem', borderRadius: 18 }}
                  onClick={() => setSelectedTopicId(topic.id)}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', fontWeight: 700, color: '#7c3aed', marginBottom: 6 }}>
                    <span>{totalW} từ vựng</span>
                    <span>{learnedInTopic}/{totalW} đã học</span>
                  </div>
                  <h4 style={{ margin: '0 0 0.25rem', color: '#0f172a' }}>{topic.name} ({topic.viName})</h4>
                  <p style={{ margin: '0 0 0.7rem', fontSize: '0.84rem', color: 'var(--text-muted)' }}>{topic.description}</p>
                  <div className="progress-bar" style={{ height: 6 }}>
                    <div className="progress-fill" style={{ width: `${pct}%`, background: 'linear-gradient(90deg, #38bdf8, #7c3aed)' }} />
                  </div>
                </div>
              );
            })}
          </div>
        )
      )}

      {/* TAB 3: INTERACTIVE FLASHCARDS */}
      {activeTab === 'flashcard' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="card" style={{ padding: '1rem 1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.6rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
              <strong style={{ fontSize: '0.9rem' }}>Bộ thẻ:</strong>
              <select
                className="input"
                style={{ maxWidth: 260 }}
                value={fcSource}
                onChange={(e) => {
                  setFcSource(e.target.value);
                  setFcIndex(0);
                  setFcFlipped(false);
                }}
              >
                <option value="all">Tất cả Từ điển ({Object.keys(CURATED_DICTIONARY).length} từ)</option>
                <option value="pdf500">Từ vựng Dễ → Khó A1–C2 ({PDF_500_WORDS.length} từ)</option>
                {VOCABULARY_TOPICS.map((t) => (
                  <option key={t.id} value={t.id}>
                    Chủ đề: {t.name} ({t.viName}) ({(t.words || []).length} từ)
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              className={`btn btn-sm ${fcShuffled ? 'btn-accent' : 'btn-outline'}`}
              onClick={() => {
                setFcShuffled((v) => !v);
                setFcIndex(0);
                setFcFlipped(false);
              }}
            >
              <Shuffle size={14} /> {fcShuffled ? 'Đang sắp xếp A-Z' : 'Đảo thứ tự'}
            </button>
          </div>

          {currentCard ? (
            <div
              className="card"
              onClick={() => setFcFlipped((f) => !f)}
              style={{
                minHeight: 280,
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                alignItems: 'center',
                textAlign: 'center',
                padding: '2rem 1.5rem',
                background: fcFlipped
                  ? 'linear-gradient(135deg, #f5f3ff 0%, #ffffff 100%)'
                  : 'linear-gradient(135deg, #e0f2fe 0%, #fffbeb 100%)',
                border: fcFlipped ? '1.5px solid #c4b5fd' : '1.5px solid #bae6fd'
              }}
            >
              <div style={{ fontSize: '0.8rem', fontWeight: 800, color: '#64748b' }}>
                Thẻ {safeFcIndex + 1} / {flashcards.length} • {fcFlipped ? 'Mặt sau (Nghĩa & Ví dụ)' : 'Mặt trước (Nhấn vào thẻ để lật)'}
              </div>

              {!fcFlipped ? (
                <div style={{ margin: '1.25rem 0' }}>
                  <div style={{ fontSize: '2.2rem', fontWeight: 900, color: '#0c4a6e', marginBottom: 6 }}>
                    {currentCard.word}
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', alignItems: 'center', marginBottom: '0.9rem' }}>
                    {currentCard.ipa && <span style={{ fontFamily: 'monospace', fontSize: '1.05rem', color: '#475569' }}>{currentCard.ipa}</span>}
                    {currentCard.pos && <span className="badge badge-blue">{currentCard.pos}</span>}
                  </div>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      speakWord(currentCard.word);
                    }}
                  >
                    <Volume2 size={15} /> Nghe phát âm
                  </button>
                </div>
              ) : (
                <div style={{ margin: '1rem 0', maxWidth: 560 }}>
                  <div style={{ fontSize: '1.55rem', fontWeight: 800, color: '#5b21b6', marginBottom: '0.65rem' }}>
                    {currentCard.vi}
                  </div>
                  {currentCard.exampleEn && (
                    <div style={{ padding: '0.75rem 1rem', borderRadius: 14, background: '#ffffff', border: '1px solid #ddd6fe', fontSize: '0.94rem' }}>
                      <div style={{ fontWeight: 700 }}>{currentCard.exampleEn}</div>
                      {currentCard.exampleVi && (
                        <div style={{ fontSize: '0.84rem', color: '#64748b', marginTop: 3 }}>→ {currentCard.exampleVi}</div>
                      )}
                    </div>
                  )}
                </div>
              )}

              <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', justifyContent: 'center' }} onClick={(e) => e.stopPropagation()}>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => {
                    setFcIndex((i) => (i - 1 + flashcards.length) % flashcards.length);
                    setFcFlipped(false);
                  }}
                >
                  ← Thẻ trước
                </button>
                <button
                  type="button"
                  className={`btn btn-sm ${learnedWords.includes(currentCard.word.toLowerCase()) ? 'btn-accent' : 'btn-outline'}`}
                  onClick={() => handleToggleLearned(currentCard.word)}
                >
                  <CheckCircle2 size={14} /> {learnedWords.includes(currentCard.word.toLowerCase()) ? 'Đã thuộc ✓' : 'Đánh dấu đã thuộc'}
                </button>
                <button
                  type="button"
                  className={`btn btn-sm ${favorites.includes(currentCard.word.toLowerCase()) ? 'btn-accent' : 'btn-outline'}`}
                  onClick={() => handleToggleFavorite(currentCard.word)}
                >
                  <Heart size={14} /> {favorites.includes(currentCard.word.toLowerCase()) ? 'Đã thích' : 'Yêu thích'}
                </button>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => {
                    setFcIndex((i) => (i + 1) % flashcards.length);
                    setFcFlipped(false);
                  }}
                >
                  Thẻ tiếp →
                </button>
              </div>
            </div>
          ) : (
            <div className="card">Không có từ vựng nào trong bộ thẻ này.</div>
          )}
        </div>
      )}

      {/* TAB: PDF 500 LEVEL BROWSER */}
      {activeTab === 'pdf500' && (
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '1rem' }}>
            <h3 style={{ margin: 0 }}>Từ vựng phân cấp A1–A2, B1–B2, C1–C2</h3>
            <div className="tabs" style={{ margin: 0 }}>
              {['all', 'A1-A2', 'B1-B2', 'C1-C2'].map((lv) => (
                <button key={lv} type="button" className={`tab-btn ${levelFilter === lv ? 'active' : ''}`} onClick={() => setLevelFilter(lv)}>
                  {lv === 'all' ? 'Tất cả' : lv}
                </button>
              ))}
            </div>
          </div>
          <div className="grid-2" style={{ gap: '0.75rem' }}>
            {PDF_500_WORDS.filter((w) => levelFilter === 'all' || w.level === levelFilter).map((item) => (
              <div
                key={item.id}
                onClick={() => { setQuery(item.word); setActiveTab('lookup'); performLookup(item.word); }}
                style={{ padding: '0.8rem 1rem', borderRadius: 14, border: '1px solid #dbeafe', background: '#f8fbff', cursor: 'pointer' }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <strong style={{ color: '#1e3a8a', fontSize: '1.02rem' }}>{item.displayWord}</strong>{' '}
                    <span style={{ fontFamily: 'monospace', fontSize: '0.8rem', color: '#64748b' }}>{item.ipa}</span>{' '}
                    <span className="badge badge-blue">{item.pos}</span>
                  </div>
                  <span className="badge badge-purple">{item.level}</span>
                </div>
                <div style={{ fontWeight: 700, marginTop: 4, color: '#0f172a' }}>{item.viMeaning}</div>
                <div style={{ fontSize: '0.78rem', color: '#64748b', marginTop: 3 }}>
                  ĐN: {item.synonyms.join(', ') || '—'} • TN: {item.antonyms.join(', ') || '—'}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: SAVED */}
      {activeTab === 'saved' && (
        <div className="grid-2" style={{ alignItems: 'start' }}>
          <div className="card">
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.6rem' }}>
              <Heart size={17} color="var(--danger)" /> Yêu thích ({favorites.length})
            </h3>
            {favorites.length === 0 ? (
              <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', margin: 0 }}>Chưa có từ yêu thích nào.</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                {favorites.map((w) => (
                  <div key={w} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.5rem 0.75rem', borderRadius: 10, background: '#f8fbff', border: '1px solid #dbeafe' }}>
                    <button type="button" style={{ border: 'none', background: 'none', fontWeight: 800, color: '#1e3a8a', cursor: 'pointer' }} onClick={() => { setQuery(w); setActiveTab('lookup'); performLookup(w); }}>
                      {w}
                    </button>
                    <div style={{ display: 'flex', gap: '0.35rem' }}>
                      <button type="button" className="btn btn-outline btn-sm" onClick={() => speakWord(w)}><Volume2 size={14} /></button>
                      <button type="button" className="btn btn-outline btn-sm" onClick={() => handleToggleFavorite(w)}>Xóa</button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="card">
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.6rem' }}>
              <CheckCircle2 size={17} color="#059669" /> Đã học ({learnedWords.length})
            </h3>
            {learnedWords.length === 0 ? (
              <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', margin: 0 }}>Chưa lưu từ đã học nào.</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                {learnedWords.map((w) => (
                  <div key={w} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.5rem 0.75rem', borderRadius: 10, background: '#f5f3ff', border: '1px solid #c4b5fd' }}>
                    <button type="button" style={{ border: 'none', background: 'none', fontWeight: 800, color: '#5b21b6', cursor: 'pointer' }} onClick={() => { setQuery(w); setActiveTab('lookup'); performLookup(w); }}>
                      {w}
                    </button>
                    <div style={{ display: 'flex', gap: '0.35rem' }}>
                      <button type="button" className="btn btn-outline btn-sm" onClick={() => speakWord(w)}><Volume2 size={14} /></button>
                      <button type="button" className="btn btn-outline btn-sm" onClick={() => handleToggleLearned(w)}>Gỡ</button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
