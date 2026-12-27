import React, { useState, useRef } from 'react';
import {
  Volume2,
  Mic,
  CheckCircle2,
  Target,
  BookOpen,
  Sparkles
} from 'lucide-react';
import QuizRunner from './QuizRunner';
import { api } from '../services/api';

const SPECIALIZED_UNIT = {
  title: 'Climate Engineering & Ethical Dilemmas',
  level: 'Nâng cao (B2–C1)',
  passage: [
    'As global temperatures continue to climb, some researchers are investigating geoengineering—deliberate, large-scale interventions in Earth’s climate system. One controversial proposal involves injecting reflective particles into the stratosphere to deflect a small fraction of sunlight back into space.',
    'While proponents argue this could temporarily curb extreme heatwaves, critics warn of unintended consequences, such as disrupted monsoon patterns and moral hazard. Consequently, international consensus emphasizes that technological fixes must never substitute for rapid reductions in greenhouse gas emissions.'
  ],
  readingQuestions: [
    {
      id: 'spec-r1',
      prompt: 'What is the primary concern raised by critics regarding stratospheric particle injection?',
      options: [
        'It will permanently eliminate all greenhouse gases.',
        'It may trigger unintended side effects like disrupted monsoon patterns.',
        'It is completely impossible to study in laboratories.',
        'It makes solar panels stop working.'
      ],
      correctIndex: 1,
      answer: 'It may trigger unintended side effects like disrupted monsoon patterns.',
      explanation: 'Đoạn 2 nêu rõ: "critics warn of unintended consequences, such as disrupted monsoon patterns and moral hazard."'
    },
    {
      id: 'spec-r2',
      prompt: 'In paragraph 2, the word "curb" is closest in meaning to:',
      options: ['accelerate', 'restrain', 'ignore', 'double'],
      correctIndex: 1,
      answer: 'restrain',
      explanation: '"Curb extreme heatwaves" nghĩa là kiềm chế, hạn chế các đợt nắng nóng cực đoan (= restrain).'
    },
    {
      id: 'spec-r3',
      prompt: 'What does international consensus emphasize according to the final sentence?',
      options: [
        'Geoengineering should replace emission cuts.',
        'Emission reductions remain irreplaceable despite technological proposals.',
        'Countries should stop monitoring temperatures.',
        'Moral hazard is no longer a risk.'
      ],
      correctIndex: 1,
      answer: 'Emission reductions remain irreplaceable despite technological proposals.',
      explanation: '"technological fixes must never substitute for rapid reductions in greenhouse gas emissions."'
    }
  ],
  vocabTasks: [
    {
      id: 'sv-1',
      clue: 'Gây tranh cãi (tính từ, có trong đoạn 1): c _ _ t _ o v _ r _ i _ l',
      answer: 'controversial',
      ipa: '/ˌkɒn.trəˈvɜː.ʃəl/',
      meaning: 'gây tranh cãi'
    },
    {
      id: 'sv-2',
      clue: 'Sự can thiệp (danh từ số nhiều, đoạn 1): i n t e r _ _ _ t i o n s',
      answer: 'interventions',
      ipa: '/ˌɪn.təˈven.ʃənz/',
      meaning: 'sự can thiệp'
    },
    {
      id: 'sv-3',
      clue: 'Sự đồng thuận (danh từ, đoạn 2): c _ n _ e n _ u s',
      answer: 'consensus',
      ipa: '/kənˈsen.səs/',
      meaning: 'sự đồng thuận'
    }
  ],
  pronunciationItems: [
    {
      id: 'sp-1',
      text: 'controversial',
      ipa: '/ˌkɒn.trəˈvɜː.ʃəl/',
      vi: 'gây tranh cãi'
    },
    {
      id: 'sp-2',
      text: 'unintended consequences',
      ipa: '/ˌʌn.ɪnˈten.dɪd ˈkɒn.sɪ.kwən.sɪz/',
      vi: 'những hậu quả ngoài ý muốn'
    },
    {
      id: 'sp-3',
      text: 'technological fixes must never substitute for emission reductions',
      ipa: 'Câu học thuật hoàn chỉnh',
      vi: 'Các giải pháp công nghệ không bao giờ thay thế việc giảm khí thải'
    }
  ]
};

function scorePronunciation(spoken, target) {
  const a = (spoken || '').toLowerCase().replace(/[^a-z\s]/g, '').trim();
  const b = (target || '').toLowerCase().replace(/[^a-z\s]/g, '').trim();
  if (!a || !b) return 0;
  if (a === b) return 100;
  const m = a.length;
  const n = b.length;
  const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return Math.max(0, Math.round((1 - dp[m][n] / Math.max(m, n)) * 100));
}

export default function SpecializedPracticeBox({ onRefreshState, onAskAi }) {
  const [step, setStep] = useState('reading'); // 'reading' | 'vocab' | 'pronounce'
  const [vocabInputs, setVocabInputs] = useState({});
  const [vocabChecked, setVocabChecked] = useState({});
  const [activeSpeechId, setActiveSpeechId] = useState(null);
  const [speechScores, setSpeechScores] = useState({});
  const [speechStatus, setSpeechStatus] = useState('');
  const [isSpeakingPassage, setIsSpeakingPassage] = useState(false);
  const recRef = useRef(null);

  const stopSpeaking = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeakingPassage(false);
  };

  const speak = (text, trackPassage = false) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'en-US';
      u.rate = 0.88;
      if (trackPassage) {
        setIsSpeakingPassage(true);
        u.onend = () => setIsSpeakingPassage(false);
        u.onerror = () => setIsSpeakingPassage(false);
      }
      window.speechSynthesis.speak(u);
    }
  };

  const handleRecord = (item) => {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      setSpeechStatus('Trình duyệt chưa hỗ trợ nhận diện giọng nói.');
      return;
    }
    if (activeSpeechId === item.id && recRef.current) {
      recRef.current.stop();
      setActiveSpeechId(null);
      return;
    }
    const rec = new SpeechRec();
    rec.lang = 'en-US';
    rec.interimResults = false;
    recRef.current = rec;
    rec.onstart = () => {
      setActiveSpeechId(item.id);
      setSpeechStatus(`🎤 Đang nghe "${item.text}"...`);
    };
    rec.onresult = (ev) => {
      const transcript = ev.results?.[0]?.[0]?.transcript || '';
      const score = scorePronunciation(transcript, item.text);
      setSpeechScores((prev) => ({ ...prev, [item.id]: { score, transcript } }));
      setSpeechStatus(`Kết quả: "${transcript}" — đạt ${score}%`);
    };
    rec.onerror = () => {
      setActiveSpeechId(null);
      setSpeechStatus('Không thu được giọng nói. Vui lòng kiểm tra quyền Micro.');
    };
    rec.onend = () => setActiveSpeechId(null);
    rec.start();
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div
        className="card"
        style={{
          background: 'linear-gradient(135deg, #f5f3ff 0%, #e0f2fe 100%)',
          border: '1.5px solid #c4b5fd',
          borderRadius: 24,
          padding: '1.35rem'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '0.85rem' }}>
          <div>
            <span className="badge badge-purple">{SPECIALIZED_UNIT.level}</span>
            <h3 style={{ margin: '0.3rem 0 0', display: 'flex', alignItems: 'center', gap: '0.45rem', color: '#312e81' }}>
              <Target size={20} /> Bài Tập Chuyên Dụng (Đọc hiểu • Luyện từ • Phát âm)
            </h3>
          </div>
          <button
            type="button"
            className={`btn btn-sm ${isSpeakingPassage ? 'btn-accent' : 'btn-outline'}`}
            onClick={() => {
              if (isSpeakingPassage) {
                stopSpeaking();
              } else {
                speak(SPECIALIZED_UNIT.passage.join(' '), true);
              }
            }}
          >
            <Volume2 size={14} /> {isSpeakingPassage ? 'Dừng đọc' : 'Nghe toàn bài'}
          </button>
        </div>

        <div className="tabs" style={{ marginBottom: 0 }}>
          <button type="button" className={`tab-btn ${step === 'reading' ? 'active' : ''}`} onClick={() => setStep('reading')}>
            1. Đọc hiểu B2–C1
          </button>
          <button type="button" className={`tab-btn ${step === 'vocab' ? 'active' : ''}`} onClick={() => setStep('vocab')}>
            2. Điền từ học thuật
          </button>
          <button type="button" className={`tab-btn ${step === 'pronounce' ? 'active' : ''}`} onClick={() => setStep('pronounce')}>
            3. Luyện phát âm (Chấm điểm)
          </button>
        </div>
      </div>

      {/* PART 1: READING COMPREHENSION */}
      {step === 'reading' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="card">
            <h4 style={{ margin: '0 0 0.6rem', display: 'flex', alignItems: 'center', gap: '0.45rem', color: '#1e3a8a' }}>
              <BookOpen size={17} /> {SPECIALIZED_UNIT.title}
            </h4>
            {SPECIALIZED_UNIT.passage.map((p, idx) => (
              <p key={idx} style={{ lineHeight: 1.75, fontSize: '0.96rem', color: '#1e293b' }}>{p}</p>
            ))}
          </div>

          <QuizRunner
            key="spec-reading"
            title="Câu hỏi Đọc hiểu Chuyên sâu"
            questions={SPECIALIZED_UNIT.readingQuestions}
            mode="practice"
            onRecordAttempt={async (attempts) => {
              await api.recordAttempts(attempts);
              if (onRefreshState) onRefreshState();
            }}
            onAskAi={onAskAi}
          />
        </div>
      )}

      {/* PART 2: CONTEXTUAL VOCABULARY */}
      {step === 'vocab' && (
        <div className="card">
          <h3 style={{ marginBottom: '0.35rem' }}>Luyện từ vựng học thuật từ bài đọc</h3>
          <p style={{ marginTop: 0, fontSize: '0.88rem', color: 'var(--text-muted)' }}>
            Điền chính xác từ vựng học thuật tương ứng với gợi ý (mức độ khó B2–C1).
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {SPECIALIZED_UNIT.vocabTasks.map((item, idx) => {
              const val = vocabInputs[item.id] || '';
              const checked = vocabChecked[item.id];
              const isOk = checked && val.trim().toLowerCase() === item.answer.toLowerCase();
              return (
                <div key={item.id} style={{ padding: '0.95rem', borderRadius: 14, background: '#f8fbff', border: '1.5px solid #dbeafe' }}>
                  <div style={{ fontWeight: 700, marginBottom: '0.45rem' }}>
                    Từ {idx + 1}: {item.clue}
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    <input
                      className="input"
                      style={{ maxWidth: 250 }}
                      placeholder="Nhập từ tiếng Anh..."
                      value={val}
                      onChange={(e) => {
                        setVocabInputs((p) => ({ ...p, [item.id]: e.target.value }));
                        setVocabChecked((p) => ({ ...p, [item.id]: false }));
                      }}
                    />
                    <button type="button" className="btn btn-primary btn-sm" onClick={() => setVocabChecked((p) => ({ ...p, [item.id]: true }))}>
                      Kiểm tra
                    </button>
                    <button type="button" className="btn btn-outline btn-sm" onClick={() => speak(item.answer)}>
                      <Volume2 size={14} /> Nghe
                    </button>
                  </div>
                  {checked && (
                    <div className={`alert ${isOk ? 'alert-success' : 'alert-warning'}`} style={{ marginTop: '0.55rem', padding: '0.5rem 0.75rem' }}>
                      {isOk ? 'Chính xác!' : `Đáp án: "${item.answer}"`} ({item.ipa}) — {item.meaning}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* PART 3: PRONUNCIATION SCORING */}
      {step === 'pronounce' && (
        <div className="card">
          <h3 style={{ marginBottom: '0.35rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            <Sparkles size={18} color="#7c3aed" /> Luyện phát âm từ &amp; câu học thuật
          </h3>
          <p style={{ marginTop: 0, fontSize: '0.88rem', color: 'var(--text-muted)' }}>
            Nghe mẫu rồi bấm Micro đọc lại để hệ thống chấm điểm phát âm (mục tiêu ≥ 75%).
          </p>

          {speechStatus && (
            <div className="alert alert-info" style={{ marginBottom: '0.85rem' }}>{speechStatus}</div>
          )}

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            {SPECIALIZED_UNIT.pronunciationItems.map((item) => {
              const res = speechScores[item.id];
              const isRecording = activeSpeechId === item.id;
              return (
                <div key={item.id} style={{ padding: '1rem', borderRadius: 14, background: '#f5f3ff', border: '1.5px solid #ddd6fe' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.6rem' }}>
                    <div>
                      <div style={{ fontWeight: 800, fontSize: '1.05rem', color: '#312e81' }}>{item.text}</div>
                      <div style={{ fontSize: '0.82rem', color: '#64748b' }}>{item.ipa} • {item.vi}</div>
                    </div>
                    <div style={{ display: 'flex', gap: '0.45rem', alignItems: 'center' }}>
                      <button type="button" className="btn btn-outline btn-sm" onClick={() => speak(item.text)}>
                        <Volume2 size={14} /> Nghe mẫu
                      </button>
                      <button
                        type="button"
                        className={`btn btn-sm ${isRecording ? 'btn-accent' : 'btn-primary'}`}
                        onClick={() => handleRecord(item)}
                      >
                        <Mic size={14} /> {isRecording ? 'Đang nghe...' : 'Đọc & Chấm'}
                      </button>
                    </div>
                  </div>
                  {res && (
                    <div style={{ marginTop: '0.55rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span className={`badge ${res.score >= 75 ? 'badge-green' : 'badge-red'}`}>
                        {res.score >= 75 && <CheckCircle2 size={12} style={{ marginRight: 3 }} />}
                        Điểm: {res.score}%
                      </span>
                      <span style={{ fontSize: '0.82rem', color: '#475569' }}>Nghe được: &ldquo;{res.transcript}&rdquo;</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

