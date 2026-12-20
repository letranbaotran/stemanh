import React, { useState, useMemo } from 'react';
import { Volume2, RotateCcw, Sparkles, CheckCircle2 } from 'lucide-react';
import { MINI_GAMES } from '../data/cuteDungeonData';

const GAME_KEYS = [
  { id: 'word-hunt', label: '1. Word Hunt', emoji: '🔍' },
  { id: 'word-match', label: '2. Word Match', emoji: '🧩' },
  { id: 'listen-find', label: '3. Listen & Find', emoji: '🎧' },
  { id: 'magic-sentence', label: '4. Magic Sentence', emoji: '🪄' },
  { id: 'talk-npc', label: '5. Talk to NPC', emoji: '💬' },
  { id: 'boss-quiz', label: '6. Boss Quiz', emoji: '👑' }
];

export default function CuteMiniGames({ onFinishMiniGame, onRecordWrong, onRecordAttempt }) {
  const [activeKey, setActiveKey] = useState('word-hunt');
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [finished, setFinished] = useState(false);

  // Magic Sentence builder state
  const [pickedWords, setPickedWords] = useState([]);

  const game = MINI_GAMES[activeKey];
  const items = game.items;
  const current = items[step];

  const scrambledWords = useMemo(() => {
    if (activeKey !== 'magic-sentence' || !current?.words) return [];
    return [...current.words].sort(() => Math.random() - 0.5);
  }, [activeKey, step, current]);

  const speak = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'en-US';
      u.rate = 0.92;
      window.speechSynthesis.speak(u);
    }
  };

  const resetGame = (newKey = activeKey) => {
    setActiveKey(newKey);
    setStep(0);
    setScore(0);
    setFeedback(null);
    setFinished(false);
    setPickedWords([]);
  };

  const submitAnswer = (chosen, correctAnswer, explanation, wordToSave = null) => {
    if (feedback) return;
    const isCorrect = chosen === correctAnswer;
    if (isCorrect) setScore((s) => s + 1);
    else if (wordToSave && onRecordWrong) {
      onRecordWrong(wordToSave);
    }

    onRecordAttempt?.([
      {
        questionId: current.id,
        source: `mini-game-${activeKey}`,
        topic: activeKey,
        knowledgeTag: activeKey,
        level: current.cefr || 'A1',
        exerciseType: activeKey,
        isCorrect,
        userAnswer: chosen,
        correctAnswer,
        timeSpentSec: 6
      }
    ]);

    setFeedback({
      isCorrect,
      text: isCorrect ? `Chính xác! ${explanation}` : `Chưa đúng rồi (Đáp án: "${correctAnswer}"). ${explanation}`
    });
  };

  const handleNext = () => {
    setFeedback(null);
    setPickedWords([]);
    if (step + 1 < items.length) {
      setStep((s) => s + 1);
    } else {
      setFinished(true);
      onFinishMiniGame?.({ gameId: activeKey, score, total: items.length });
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
        {GAME_KEYS.map((g) => (
          <button
            key={g.id}
            type="button"
            className={`tab-btn ${activeKey === g.id ? 'active' : ''}`}
            onClick={() => resetGame(g.id)}
          >
            {g.emoji} {g.label}
          </button>
        ))}
      </div>

      <div className="card" style={{ background: 'linear-gradient(180deg, #ffffff 0%, #fdf2f8 100%)', borderColor: '#fbcfe8' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.75rem' }}>
          <div>
            <h3 style={{ margin: 0, color: '#be185d' }}>{game.title}</h3>
            <div style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>{game.desc}</div>
          </div>
          <span className="badge badge-blue">Câu {Math.min(step + 1, items.length)}/{items.length} • Điểm: {score}</span>
        </div>

        {finished ? (
          <div className="alert alert-success" style={{ textAlign: 'center', padding: '1.5rem' }}>
            <h3 style={{ margin: '0 0 0.4rem' }}>🎉 Hoàn thành Mini-Game!</h3>
            <p style={{ margin: '0 0 1rem' }}>Bạn đạt <strong>{score}/{items.length}</strong> câu đúng và nhận thưởng Gold &amp; EXP!</p>
            <button type="button" className="btn btn-primary" onClick={() => resetGame(activeKey)}>
              <RotateCcw size={15} /> Chơi lại
            </button>
          </div>
        ) : (
          <div>
            {activeKey === 'word-hunt' && (
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.85rem', flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '1.25rem', fontWeight: 800, color: '#1d4ed8' }}>Tìm đồ vật: “{current.word}”</span>
                  <button type="button" className="btn btn-outline btn-sm" onClick={() => speak(current.word)}>
                    <Volume2 size={14} /> Nghe phát âm
                  </button>
                </div>
                <div className="grid-4">
                  {current.options.map((emo) => (
                    <button
                      key={emo}
                      type="button"
                      className="card card-interactive"
                      style={{ fontSize: '2.5rem', textAlign: 'center', cursor: 'pointer', padding: '1.2rem' }}
                      onClick={() => submitAnswer(emo, current.target, current.explanation, { word: current.word, vi: current.vi })}
                    >
                      {emo}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {activeKey === 'word-match' && (
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.85rem' }}>
                  <span style={{ fontSize: '1.25rem', fontWeight: 800, color: '#1d4ed8' }}>Từ: “{current.word}”</span>
                  <button type="button" className="btn btn-outline btn-sm" onClick={() => speak(current.word)}>
                    <Volume2 size={14} /> Nghe
                  </button>
                </div>
                <div className="grid-2">
                  {current.options.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      className="option-btn"
                      onClick={() => submitAnswer(opt, current.vi, current.explanation, { word: current.word, vi: current.vi })}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {activeKey === 'listen-find' && (
              <div>
                <button type="button" className="btn btn-primary btn-sm" style={{ marginBottom: '0.75rem' }} onClick={() => speak(current.audio)}>
                  <Volume2 size={15} /> Nghe câu tiếng Anh
                </button>
                <p style={{ fontWeight: 700 }}>{current.prompt}</p>
                <div className="grid-2">
                  {current.options.map((opt) => (
                    <button key={opt} type="button" className="option-btn" onClick={() => submitAnswer(opt, current.answer, current.explanation)}>
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {activeKey === 'magic-sentence' && (
              <div>
                <div style={{ minHeight: 48, padding: '0.65rem', borderRadius: 14, background: '#f0f9ff', border: '2px dashed #93c5fd', marginBottom: '0.75rem', display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                  {pickedWords.length === 0 ? (
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>Nhấn vào các từ bên dưới để ghép thành câu...</span>
                  ) : (
                    pickedWords.map((w, idx) => (
                      <span key={`${w}-${idx}`} className="clickable-chip" onClick={() => !feedback && setPickedWords((p) => p.filter((_, i) => i !== idx))}>
                        {w}
                      </span>
                    ))
                  )}
                </div>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.85rem' }}>
                  {scrambledWords.map((w, idx) => (
                    <button
                      key={`${w}-${idx}`}
                      type="button"
                      className="btn btn-outline btn-sm"
                      disabled={Boolean(feedback)}
                      onClick={() => setPickedWords((p) => [...p, w])}
                    >
                      {w}
                    </button>
                  ))}
                </div>
                {!feedback && (
                  <button
                    type="button"
                    className="btn btn-accent btn-sm"
                    disabled={pickedWords.length === 0}
                    onClick={() => submitAnswer(pickedWords.join(' '), current.answer, `${current.vi} — ${current.explanation}`)}
                  >
                    <Sparkles size={14} /> Niệm phép kiểm tra câu!
                  </button>
                )}
              </div>
            )}

            {activeKey === 'talk-npc' && (
              <div>
                <div className="alert alert-info" style={{ marginBottom: '0.85rem' }}>
                  <strong>🧚 {current.npc}:</strong> “{current.npcLine}”
                  <button type="button" className="btn btn-outline btn-sm" style={{ marginLeft: 8 }} onClick={() => speak(current.npcLine)}>
                    <Volume2 size={13} />
                  </button>
                </div>
                <div className="grid-1" style={{ display: 'grid', gap: '0.5rem' }}>
                  {current.options.map((opt) => (
                    <button key={opt} type="button" className="option-btn" onClick={() => submitAnswer(opt, current.answer, current.explanation)}>
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {activeKey === 'boss-quiz' && (
              <div>
                {current.passage && (
                  <div className="alert alert-warning" style={{ marginBottom: '0.75rem' }}>{current.passage}</div>
                )}
                <p style={{ fontWeight: 700 }}>{current.prompt}</p>
                <div className="grid-2">
                  {current.options.map((opt) => (
                    <button key={opt} type="button" className="option-btn" onClick={() => submitAnswer(opt, current.answer, current.explanation)}>
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {feedback && (
              <div className={`alert ${feedback.isCorrect ? 'alert-success' : 'alert-warning'}`} style={{ marginTop: '0.9rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                <div>
                  <CheckCircle2 size={16} style={{ verticalAlign: 'middle', marginRight: 5 }} />
                  {feedback.text}
                </div>
                <button type="button" className="btn btn-primary btn-sm" onClick={handleNext}>
                  Tiếp tục →
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

