import React, { useState, useEffect } from 'react';
import {
  CheckCircle2,
  Volume2,
  ArrowRight
} from 'lucide-react';
import { STUDY_MODULES, ALL_STUDY_LESSONS } from '../data/studyData';
import { VOCABULARY_TOPICS } from '../data/vocabularyData';
import { LISTENING_TRACKS } from '../data/listeningData';
import {
  BASIC_SENTENCE_STRUCTURES,
  BASIC_FILL_BLANKS,
  BASIC_LEVEL_PRACTICE,
  ACADEMIC_VOCABULARY,
  PHRASAL_VERBS_LIST,
  IDIOMS_LIST,
  ADVANCED_READING_PASSAGE,
  ADVANCED_CHALLENGE_QUIZ
} from '../data/studyExtensionsData';
import QuizRunner from '../components/QuizRunner';
import CatBuddy from '../components/CatBuddy';
import { api } from '../services/api';

export default function StudyPage({
  appState,
  onRefreshState,
  onAskAi,
  onNavigate,
  onLookupWord,
  initialLessonId = '',
  initialTrack = 'basic'
}) {
  const [track, setTrack] = useState(initialTrack === 'advanced' ? 'advanced' : 'basic');
  const [basicView, setBasicView] = useState('grammar'); // 'grammar' | 'structures' | 'vocab' | 'listening' | 'practice'
  const [advView, setAdvView] = useState('grammar'); // 'grammar' | 'academic' | 'phrasal-idioms' | 'listening' | 'reading'
  const [selectedTrackId, setSelectedTrackId] = useState(LISTENING_TRACKS[0].id);
  const [listenRate, setListenRate] = useState(0.92);
  const [isListeningPlaying, setIsListeningPlaying] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);
  const [basicLevel, setBasicLevel] = useState('level1');
  const [fillAnswers, setFillAnswers] = useState({});
  const [fillChecked, setFillChecked] = useState({});
  const [showLessonQuiz, setShowLessonQuiz] = useState(false);
  const [lessonStep, setLessonStep] = useState('theory'); // 'theory' | 'mistakes' | 'quiz'

  const [selectedLessonId, setSelectedLessonId] = useState(() => {
    if (initialLessonId) return initialLessonId;
    const targetTrack = initialTrack === 'advanced' ? 'advanced' : 'basic';
    return STUDY_MODULES.find((m) => m.track === targetTrack)?.lessons[0]?.id || STUDY_MODULES[0].lessons[0].id;
  });
  const [savingDone, setSavingDone] = useState(false);

  useEffect(() => {
    if (initialTrack === 'basic' || initialTrack === 'advanced') {
      setTrack(initialTrack);
      const firstOfTrack = STUDY_MODULES.find((m) => m.track === initialTrack)?.lessons[0];
      if (firstOfTrack && !initialLessonId) {
        setSelectedLessonId(firstOfTrack.id);
        setShowLessonQuiz(false);
      }
    }
  }, [initialTrack, initialLessonId]);

  const speakWord = (text, rate = 0.92) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'en-US';
      u.rate = rate;
      u.onend = () => setIsListeningPlaying(false);
      u.onerror = () => setIsListeningPlaying(false);
      window.speechSynthesis.speak(u);
    }
  };

  const stopListeningAudio = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsListeningPlaying(false);
  };

  const activeTrack = LISTENING_TRACKS.find((t) => t.id === selectedTrackId) || LISTENING_TRACKS[0];

  const renderListeningSection = () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div className="card" style={{ padding: '1.35rem', borderRadius: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '0.9rem' }}>
          <div>
            <span className="badge badge-blue">{activeTrack.level} • {activeTrack.topic}</span>
            <h3 style={{ margin: '0.35rem 0 0', color: '#0f172a' }}>{activeTrack.title}</h3>
          </div>
          <span style={{ fontSize: '0.84rem', fontWeight: 700, color: '#64748b' }}>⏱ {activeTrack.duration}</span>
        </div>

        {/* Track Selector */}
        <div className="tabs" style={{ marginBottom: '1rem' }}>
          {LISTENING_TRACKS.map((t, idx) => (
            <button
              key={t.id}
              type="button"
              className={`tab-btn ${t.id === activeTrack.id ? 'active' : ''}`}
              onClick={() => {
                stopListeningAudio();
                setSelectedTrackId(t.id);
                setShowTranscript(false);
              }}
            >
              Bài nghe {idx + 1}
            </button>
          ))}
        </div>

        {/* Audio Controls */}
        <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', alignItems: 'center', padding: '0.9rem 1rem', borderRadius: 16, background: '#f0f9ff', border: '1.5px solid #bae6fd' }}>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => {
              setIsListeningPlaying(true);
              speakWord(activeTrack.audioText, listenRate);
            }}
          >
            <Volume2 size={15} /> {isListeningPlaying ? 'Đang phát...' : 'Nghe bài đọc'}
          </button>
          {isListeningPlaying && (
            <button type="button" className="btn btn-outline btn-sm" onClick={stopListeningAudio}>
              Dừng lại
            </button>
          )}

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', marginLeft: 'auto', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#0369a1' }}>Tốc độ:</span>
            {[
              { r: 0.5, label: '0.5x' },
              { r: 0.75, label: '0.75x' },
              { r: 0.92, label: 'Chuẩn' },
              { r: 1.15, label: '1.15x' }
            ].map((sp) => (
              <button
                key={sp.label}
                type="button"
                className={`tab-btn ${listenRate === sp.r ? 'active' : ''}`}
                style={{ padding: '0.25rem 0.6rem', fontSize: '0.76rem' }}
                onClick={() => setListenRate(sp.r)}
              >
                {sp.label}
              </button>
            ))}
          </div>
        </div>

        <div style={{ marginTop: '0.85rem' }}>
          <button type="button" className="btn btn-outline btn-sm" onClick={() => setShowTranscript((v) => !v)}>
            {showTranscript ? 'Ẩn lời thoại (Transcript)' : 'Xem lời thoại & tóm tắt tiếng Việt'}
          </button>
          {showTranscript && (
            <div style={{ marginTop: '0.7rem', padding: '0.9rem 1rem', borderRadius: 14, background: '#fffbeb', border: '1.5px solid #fde68a' }}>
              <p style={{ margin: '0 0 0.45rem', lineHeight: 1.65 }}><strong>Transcript:</strong> {activeTrack.audioText}</p>
              <p style={{ margin: 0, fontSize: '0.88rem', color: '#5c4b41' }}><strong>Tóm tắt:</strong> {activeTrack.viSummary}</p>
            </div>
          )}
        </div>
      </div>

      <QuizRunner
        key={`listen-${activeTrack.id}`}
        title={`Bài tập Nghe hiểu: ${activeTrack.title}`}
        questions={activeTrack.questions.map((q) => ({
          ...q,
          prompt: q.question,
          correctIndex: q.options.indexOf(q.answer)
        }))}
        mode="practice"
        onRecordAttempt={async (attempts) => {
          await api.recordAttempts(attempts);
          onRefreshState();
        }}
        onAskAi={onAskAi}
      />
    </div>
  );

  const trackLessons = ALL_STUDY_LESSONS.filter((l) => l.track === track);
  const currentLesson = trackLessons.find((l) => l.id === selectedLessonId) || trackLessons[0];
  const completedSet = new Set((appState?.completedLessons || []).map((c) => c.lessonId));
  const isCompleted = completedSet.has(currentLesson.id);

  const handleTrackSwitch = (newTrack) => {
    setTrack(newTrack);
    setShowLessonQuiz(false);
    const first = ALL_STUDY_LESSONS.find((l) => l.track === newTrack);
    if (first) setSelectedLessonId(first.id);
  };

  const handleMarkCompleted = async () => {
    setSavingDone(true);
    try {
      await api.completeLesson({
        lessonId: currentLesson.id,
        track: currentLesson.track,
        moduleId: currentLesson.moduleId,
        miniTestScore: null
      });
      await onRefreshState();
    } finally {
      setSavingDone(false);
    }
  };

  const currentLessonIdx = trackLessons.findIndex((l) => l.id === currentLesson.id);
  const prevLesson = currentLessonIdx > 0 ? trackLessons[currentLessonIdx - 1] : null;
  const nextLesson = currentLessonIdx < trackLessons.length - 1 ? trackLessons[currentLessonIdx + 1] : null;

  const renderLessonBlock = () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div className="card" style={{ padding: '1.35rem', display: 'flex', flexDirection: 'column', gap: '1rem', borderRadius: 22 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.6rem' }}>
          <select
            className="input"
            style={{ maxWidth: 420 }}
            value={currentLesson.id}
            onChange={(e) => {
              setSelectedLessonId(e.target.value);
              setLessonStep('theory');
              setShowLessonQuiz(false);
            }}
          >
            {trackLessons.map((l, idx) => (
              <option key={l.id} value={l.id}>
                Bài {idx + 1}: {l.title} {completedSet.has(l.id) ? '✓' : ''}
              </option>
            ))}
          </select>

          <button
            type="button"
            className={`btn btn-sm ${isCompleted ? 'btn-accent' : 'btn-primary'}`}
            disabled={savingDone}
            onClick={handleMarkCompleted}
          >
            <CheckCircle2 size={15} /> {isCompleted ? 'Đã hoàn thành ✓' : 'Đánh dấu xong'}
          </button>
        </div>

        <div>
          <h3 style={{ margin: '0 0 0.2rem', color: '#1e3a8a' }}>{currentLesson.title}</h3>
          <div style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>{currentLesson.viTitle}</div>
        </div>

        {/* 3-Step Logical Flow inside Lesson */}
        <div className="tabs" style={{ margin: 0 }}>
          <button type="button" className={`tab-btn ${lessonStep === 'theory' ? 'active' : ''}`} onClick={() => setLessonStep('theory')}>
            1. Lý thuyết &amp; Ví dụ
          </button>
          <button type="button" className={`tab-btn ${lessonStep === 'mistakes' ? 'active' : ''}`} onClick={() => setLessonStep('mistakes')}>
            2. Lỗi thường gặp
          </button>
          <button type="button" className={`tab-btn ${lessonStep === 'quiz' ? 'active' : ''}`} onClick={() => setLessonStep('quiz')}>
            3. Luyện tập nhanh
          </button>
        </div>

        {lessonStep === 'theory' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            <p style={{ margin: 0, lineHeight: 1.65 }}>{currentLesson.theory}</p>
            <div style={{ display: 'grid', gap: '0.45rem' }}>
              {currentLesson.examples.slice(0, 3).map((ex, i) => (
                <div key={i} style={{ padding: '0.65rem 0.9rem', background: '#f8fbff', borderRadius: 12, border: '1px solid #dbeafe', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                  <div>
                    <div style={{ fontWeight: 600 }}>{ex.en}</div>
                    <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>→ {ex.vi}</div>
                  </div>
                  <button type="button" className="btn btn-outline btn-sm" onClick={() => speakWord(ex.en)}>
                    <Volume2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {lessonStep === 'mistakes' && (
          <div className="alert alert-warning" style={{ margin: 0 }}>
            <ul style={{ margin: 0, paddingLeft: '1.2rem' }}>
              {(currentLesson.commonMistakes || []).map((m, i) => <li key={i}>{m}</li>)}
            </ul>
          </div>
        )}

        {lessonStep === 'quiz' && (
          <QuizRunner
            key={`study-q-${currentLesson.id}`}
            title={`Luyện tập: ${currentLesson.title}`}
            questions={currentLesson.practice.map((q) => ({
              ...q,
              topic: currentLesson.topic,
              knowledgeTag: currentLesson.tags[0] || currentLesson.topic,
              level: track === 'advanced' ? 'advanced' : 'beginner'
            }))}
            mode="practice"
            onRecordAttempt={async (attempts) => {
              await api.recordAttempts(attempts);
              onRefreshState();
            }}
            onAskAi={onAskAi}
          />
        )}

        {/* Convenient Prev / Next Footer */}
        <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '0.75rem', borderTop: '1px solid #e2e8f0' }}>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            disabled={!prevLesson}
            onClick={() => {
              if (prevLesson) {
                setSelectedLessonId(prevLesson.id);
                setLessonStep('theory');
              }
            }}
          >
            ← Bài trước
          </button>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            disabled={!nextLesson}
            onClick={() => {
              if (nextLesson) {
                setSelectedLessonId(nextLesson.id);
                setLessonStep('theory');
              }
            }}
          >
            Bài tiếp theo →
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: 960, margin: '0 auto' }}>
      <CatBuddy
        size={54}
        mood="study"
        message="Meow~ Chọn Cơ bản hoặc Nâng cao, học theo 3 bước 1 → 2 → 3 siêu dễ nhớ! 🐾"
      />

      {/* Unified Compact Control Bar */}
      <div className="card" style={{ padding: '1rem 1.25rem', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.65rem' }}>
          <h2 style={{ margin: 0, fontSize: '1.25rem' }}>STUDY – Học tập</h2>
          <div className="tabs" style={{ margin: 0 }}>
            <button type="button" className={`tab-btn ${track === 'basic' ? 'active' : ''}`} onClick={() => handleTrackSwitch('basic')}>
              A. BASIC (Cơ bản)
            </button>
            <button type="button" className={`tab-btn ${track === 'advanced' ? 'active' : ''}`} onClick={() => handleTrackSwitch('advanced')}>
              B. ADVANCED (Nâng cao)
            </button>
          </div>
        </div>

        {/* Clean single-row topic selector */}
        {track === 'basic' ? (
          <div className="tabs" style={{ margin: 0 }}>
            {[
              { id: 'grammar', label: 'Ngữ pháp nền tảng' },
              { id: 'structures', label: 'Cấu trúc câu' },
              { id: 'vocab', label: 'Từ vựng chủ đề' },
              { id: 'listening', label: '🎧 Luyện nghe' },
              { id: 'practice', label: 'Trắc nghiệm & Điền từ' }
            ].map((item) => (
              <button key={item.id} type="button" className={`tab-btn ${basicView === item.id ? 'active' : ''}`} onClick={() => setBasicView(item.id)}>
                {item.label}
              </button>
            ))}
          </div>
        ) : (
          <div className="tabs" style={{ margin: 0 }}>
            {[
              { id: 'grammar', label: 'Ngữ pháp nâng cao' },
              { id: 'academic', label: 'Từ vựng học thuật' },
              { id: 'phrasal-idioms', label: 'Phrasal Verbs & Idioms' },
              { id: 'listening', label: '🎧 Luyện nghe' },
              { id: 'reading', label: 'Đọc hiểu & Thử thách' }
            ].map((item) => (
              <button key={item.id} type="button" className={`tab-btn ${advView === item.id ? 'active' : ''}`} onClick={() => setAdvView(item.id)}>
                {item.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* BASIC VIEWS */}
      {track === 'basic' && basicView === 'grammar' && renderLessonBlock()}
      {track === 'basic' && basicView === 'listening' && renderListeningSection()}

      {track === 'basic' && basicView === 'structures' && (
        <div className="card">
          <h3 style={{ marginBottom: '0.75rem' }}>Cấu trúc câu thông dụng</h3>
          <div className="grid-2">
            {BASIC_SENTENCE_STRUCTURES.map((st) => (
              <div key={st.id} style={{ padding: '0.9rem', borderRadius: 12, border: '1px solid #dbeafe', background: '#f8fbff' }}>
                <div style={{ fontWeight: 800, color: '#1e3a8a', marginBottom: 3 }}>{st.pattern}</div>
                <div style={{ fontSize: '0.85rem', color: '#6d28d9', fontWeight: 700, marginBottom: 6 }}>{st.meaning}</div>
                <div style={{ fontSize: '0.88rem' }}>{st.example}</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>→ {st.vi}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {track === 'basic' && basicView === 'vocab' && (
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
            <div>
              <h3 style={{ margin: 0 }}>Từ vựng cơ bản theo chủ đề ({VOCABULARY_TOPICS.length} chủ đề)</h3>
              <p style={{ margin: '0.2rem 0 0', fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                Hiển thị đầy đủ từ tiếng Anh, phiên âm IPA và nghĩa tiếng Việt. Bấm vào từ để nghe phát âm!
              </p>
            </div>
            {onNavigate && (
              <button type="button" className="btn btn-outline btn-sm" onClick={() => onNavigate('dictionary')}>
                Mở Dictionary <ArrowRight size={14} />
              </button>
            )}
          </div>
          <div className="grid-2" style={{ gap: '1rem' }}>
            {VOCABULARY_TOPICS.map((topic) => (
              <div key={topic.id} style={{ padding: '1rem', borderRadius: 16, border: '1.5px solid #dbeafe', background: '#f8fbff' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.55rem' }}>
                  <h4 style={{ margin: 0, color: '#1e3a8a', fontSize: '1.02rem' }}>
                    {topic.name} ({topic.viName})
                  </h4>
                  <span className="badge badge-blue">{(topic.words || []).length} từ</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  {(topic.words || []).map((w) => (
                    <div
                      key={w.word}
                      onClick={() => speakWord(w.word)}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '0.5rem',
                        padding: '0.45rem 0.7rem',
                        borderRadius: 10,
                        background: '#ffffff',
                        border: '1px solid #e2e8f0',
                        cursor: 'pointer'
                      }}
                    >
                      <div>
                        <strong style={{ color: '#0f172a' }}>{w.word}</strong>{' '}
                        <span style={{ fontFamily: 'monospace', fontSize: '0.78rem', color: '#64748b' }}>{w.ipa}</span>
                        <div style={{ fontSize: '0.84rem', color: '#6d28d9', fontWeight: 700 }}>{w.vi}</div>
                      </div>
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        style={{ padding: '0.28rem 0.5rem' }}
                        onClick={(e) => {
                          e.stopPropagation();
                          speakWord(w.word);
                        }}
                      >
                        <Volume2 size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {track === 'basic' && basicView === 'practice' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="card" style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap', padding: '0.9rem 1.2rem' }}>
            <strong>Cấp độ:</strong>
            {[
              { id: 'level1', label: 'Level 1' },
              { id: 'level2', label: 'Level 2' },
              { id: 'level3', label: 'Level 3' }
            ].map((lv) => (
              <button key={lv.id} type="button" className={`tab-btn ${basicLevel === lv.id ? 'active' : ''}`} onClick={() => setBasicLevel(lv.id)}>
                {lv.label}
              </button>
            ))}
          </div>

          <QuizRunner
            key={`basic-lv-${basicLevel}`}
            title={`Trắc nghiệm Basic – ${basicLevel.toUpperCase()}`}
            questions={BASIC_LEVEL_PRACTICE[basicLevel]}
            mode="practice"
            onRecordAttempt={async (attempts) => {
              await api.recordAttempts(attempts);
              onRefreshState();
            }}
            onAskAi={onAskAi}
          />

          <div className="card">
            <h3 style={{ marginBottom: '0.75rem' }}>Bài tập điền từ</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {BASIC_FILL_BLANKS.map((item, idx) => {
                const val = fillAnswers[item.id] || '';
                const checked = fillChecked[item.id];
                const isOk = checked && val.trim().toLowerCase() === item.answer.toLowerCase();
                return (
                  <div key={item.id} style={{ padding: '0.85rem', borderRadius: 12, border: '1px solid #dbeafe', background: '#f8fbff' }}>
                    <div style={{ fontWeight: 700, marginBottom: '0.35rem' }}>Câu {idx + 1}: {item.prompt}</div>
                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                      <input
                        className="input"
                        style={{ maxWidth: 220 }}
                        placeholder="Nhập đáp án..."
                        value={val}
                        onChange={(e) => {
                          setFillAnswers((p) => ({ ...p, [item.id]: e.target.value }));
                          setFillChecked((p) => ({ ...p, [item.id]: false }));
                        }}
                      />
                      <button type="button" className="btn btn-primary btn-sm" onClick={() => setFillChecked((p) => ({ ...p, [item.id]: true }))}>
                        Kiểm tra
                      </button>
                    </div>
                    {checked && (
                      <div className={`alert ${isOk ? 'alert-success' : 'alert-warning'}`} style={{ marginTop: '0.5rem', padding: '0.45rem 0.75rem' }}>
                        {isOk ? 'Chính xác!' : `Đáp án đúng: "${item.answer}".`} {item.explanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ADVANCED VIEWS */}
      {track === 'advanced' && advView === 'grammar' && renderLessonBlock()}
      {track === 'advanced' && advView === 'listening' && renderListeningSection()}

      {track === 'advanced' && advView === 'academic' && (
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.85rem' }}>
            <h3 style={{ margin: 0 }}>Từ vựng học thuật ({ACADEMIC_VOCABULARY.length} từ)</h3>
            <span className="badge badge-purple">Đầy đủ loại từ • IPA • Nghĩa tiếng Việt</span>
          </div>
          <div className="grid-2">
            {ACADEMIC_VOCABULARY.map((item) => (
              <div key={item.word} style={{ padding: '0.95rem', borderRadius: 14, background: '#f5f3ff', border: '1px solid #c4b5fd' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
                    <strong style={{ color: '#4c1d95', fontSize: '1.05rem' }}>{item.word}</strong>
                    <span style={{ fontFamily: 'monospace', fontSize: '0.82rem', color: 'var(--text-muted)' }}>{item.ipa}</span>
                    <span className="badge badge-purple">{item.pos}</span>
                  </div>
                  <button type="button" className="btn btn-outline btn-sm" onClick={() => speakWord(item.word)}>
                    <Volume2 size={14} />
                  </button>
                </div>
                <div style={{ fontWeight: 700, margin: '0.4rem 0', color: '#0f172a' }}>Nghĩa: {item.vi}</div>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>Ví dụ: {item.example}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {track === 'advanced' && advView === 'phrasal-idioms' && (
        <div className="grid-2" style={{ alignItems: 'start' }}>
          <div className="card">
            <h3 style={{ marginBottom: '0.65rem' }}>Phrasal Verbs</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {PHRASAL_VERBS_LIST.map((item) => (
                <div key={item.pv} style={{ padding: '0.75rem', borderRadius: 10, background: '#f8fbff', border: '1px solid #dbeafe' }}>
                  <div style={{ fontWeight: 800, color: '#1e3a8a' }}>{item.pv} — <span style={{ color: '#6d28d9' }}>{item.meaning}</span></div>
                  <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)', marginTop: 2 }}>{item.example}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <h3 style={{ marginBottom: '0.65rem' }}>Thành ngữ (Idioms)</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {IDIOMS_LIST.map((item) => (
                <div key={item.idiom} style={{ padding: '0.75rem', borderRadius: 10, background: '#f5f3ff', border: '1px solid #c4b5fd' }}>
                  <div style={{ fontWeight: 800, color: '#5b21b6' }}>{item.idiom} — <span style={{ color: '#0f172a' }}>{item.meaning}</span></div>
                  <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)', marginTop: 2 }}>{item.example}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {track === 'advanced' && advView === 'reading' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.6rem' }}>
              <h3 style={{ margin: 0 }}>{ADVANCED_READING_PASSAGE.title}</h3>
              <button type="button" className="btn btn-outline btn-sm" onClick={() => speakWord(ADVANCED_READING_PASSAGE.paragraphs.join(' '))}>
                <Volume2 size={14} /> Nghe
              </button>
            </div>
            {ADVANCED_READING_PASSAGE.paragraphs.map((p, idx) => (
              <p key={idx} style={{ lineHeight: 1.7, fontSize: '0.94rem' }}>{p}</p>
            ))}
          </div>

          <QuizRunner
            key="adv-reading-quiz"
            title="Câu hỏi Đọc hiểu"
            questions={ADVANCED_READING_PASSAGE.questions}
            mode="practice"
            onRecordAttempt={async (attempts) => {
              await api.recordAttempts(attempts);
              onRefreshState();
            }}
            onAskAi={onAskAi}
          />

          <QuizRunner
            key="adv-challenge-quiz"
            title="Thử thách nâng cao"
            questions={ADVANCED_CHALLENGE_QUIZ}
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
