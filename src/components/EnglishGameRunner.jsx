import React, { useState, useEffect, useMemo, useRef } from 'react';
import { ArrowLeft, RotateCcw, Volume2, Lightbulb, Clock, Trophy, CheckCircle2 } from 'lucide-react';
import {
  GUESS_WORD_DATA,
  WORD_MATCH_PAIRS,
  WORD_SCRAMBLE_DATA,
  GRAMMAR_CHALLENGE_DATA,
  WORD_DETECTIVE_DATA,
  SENTENCE_BUILDER_DATA,
  SPEED_QUIZ_DATA,
  LISTEN_GUESS_DATA
} from '../data/englishGamesData';

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

export default function EnglishGameRunner({ game, onExit, onCompleteGame, onRecordAttempt }) {
  const [roundSeed, setRoundSeed] = useState(1);
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [finished, setFinished] = useState(false);

  // Per-game interactive states
  const [typedAnswer, setTypedAnswer] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [clueLevel, setClueLevel] = useState(1);
  const [pickedTiles, setPickedTiles] = useState([]);

  // Word Match states
  const [selectedEn, setSelectedEn] = useState(null);
  const [matchedIds, setMatchedIds] = useState([]);
  const [matchSeconds, setMatchSeconds] = useState(0);

  // Speed Quiz timer
  const [speedTime, setSpeedTime] = useState(45);

  const startTimeRef = useRef(Date.now());

  const speak = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'en-US';
      u.rate = 0.92;
      window.speechSynthesis.speak(u);
    }
  };

  // Build non-repeating deck per round
  const deck = useMemo(() => {
    switch (game.id) {
      case 'guess-the-word': return shuffle(GUESS_WORD_DATA);
      case 'word-scramble': return WORD_SCRAMBLE_DATA; // preserves Easy -> Medium -> Hard
      case 'grammar-challenge': return GRAMMAR_CHALLENGE_DATA; // preserves Easy -> Medium -> Hard
      case 'word-detective': return shuffle(WORD_DETECTIVE_DATA);
      case 'sentence-builder': return shuffle(SENTENCE_BUILDER_DATA);
      case 'speed-quiz': return shuffle(SPEED_QUIZ_DATA);
      case 'listen-guess': return shuffle(LISTEN_GUESS_DATA);
      default: return [];
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [game.id, roundSeed]);

  const matchRightList = useMemo(() => shuffle(WORD_MATCH_PAIRS), [roundSeed]);

  // Word Match elapsed timer
  useEffect(() => {
    if (game.id !== 'word-match' || finished) return;
    const id = setInterval(() => setMatchSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [game.id, finished, roundSeed]);

  // Speed Quiz 45s countdown
  useEffect(() => {
    if (game.id !== 'speed-quiz' || finished) return;
    const id = setInterval(() => {
      setSpeedTime((t) => {
        if (t <= 1) {
          clearInterval(id);
          finishGame(score, maxStreak, correctCount, deck.length);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [game.id, finished, roundSeed, score, maxStreak, correctCount]);

  const currentItem = deck[step];

  const scrambledLetters = useMemo(() => {
    if (game.id !== 'word-scramble' || !currentItem) return [];
    return shuffle(currentItem.word.toUpperCase().split(''));
  }, [game.id, currentItem, step, roundSeed]);

  const scrambledSentenceWords = useMemo(() => {
    if (game.id !== 'sentence-builder' || !currentItem) return [];
    return shuffle(currentItem.words);
  }, [game.id, currentItem, step, roundSeed]);

  const finishGame = (finalScore, finalMaxStreak, finalCorrect, totalCount) => {
    if (finished) return;
    setFinished(true);
    const durationSec = Math.max(1, Math.round((Date.now() - startTimeRef.current) / 1000));
    onCompleteGame?.({
      gameId: game.id,
      gameTitle: game.title,
      category: game.category,
      score: finalScore,
      maxStreak: finalMaxStreak,
      correctCount: finalCorrect,
      totalCount,
      durationSec
    });
  };

  const resetRound = () => {
    setRoundSeed((r) => r + 1);
    setStep(0);
    setScore(0);
    setStreak(0);
    setMaxStreak(0);
    setCorrectCount(0);
    setFeedback(null);
    setFinished(false);
    setTypedAnswer('');
    setShowHint(false);
    setClueLevel(1);
    setPickedTiles([]);
    setSelectedEn(null);
    setMatchedIds([]);
    setMatchSeconds(0);
    setSpeedTime(45);
    startTimeRef.current = Date.now();
  };

  const recordAttempt = (isCorrect, tag, userAns, correctAns) => {
    onRecordAttempt?.([
      {
        questionId: currentItem?.id || `${game.id}-${step}`,
        source: `game-${game.id}`,
        topic: tag || game.category,
        knowledgeTag: tag || game.category,
        level: 'intermediate',
        exerciseType: game.id,
        isCorrect,
        userAnswer: userAns,
        correctAnswer: correctAns,
        timeSpentSec: 5
      }
    ]);
  };

  const handleStandardAnswer = (chosen, correctAns, pointsBase, explanation, tag) => {
    if (feedback) return;
    const isCorrect = chosen.trim().toLowerCase() === correctAns.trim().toLowerCase();
    recordAttempt(isCorrect, tag, chosen, correctAns);

    if (isCorrect) {
      const nextStreak = streak + 1;
      const nextMax = Math.max(maxStreak, nextStreak);
      const earned = pointsBase + (nextStreak >= 2 ? nextStreak * 5 : 0);
      setStreak(nextStreak);
      setMaxStreak(nextMax);
      setCorrectCount((c) => c + 1);
      setScore((s) => s + earned);
      setFeedback({ isCorrect: true, text: `Chính xác! +${earned} điểm (Streak: ${nextStreak}). ${explanation || ''}` });
    } else {
      setStreak(0);
      setFeedback({ isCorrect: false, text: `Chưa đúng! Đáp án chuẩn: "${correctAns}". ${explanation || ''}` });
    }
  };

  const handleNextStep = () => {
    setFeedback(null);
    setTypedAnswer('');
    setShowHint(false);
    setClueLevel(1);
    setPickedTiles([]);

    if (step + 1 < deck.length) {
      setStep((s) => s + 1);
    } else {
      finishGame(score, maxStreak, correctCount, deck.length);
    }
  };

  // Word Match handler
  const handleMatchRight = (pair) => {
    if (!selectedEn || matchedIds.includes(pair.id)) return;
    const isCorrect = selectedEn.id === pair.id;
    onRecordAttempt?.([
      {
        questionId: pair.id,
        source: 'game-word-match',
        topic: 'vocabulary',
        knowledgeTag: 'vocab-matching',
        level: 'beginner',
        exerciseType: 'word-match',
        isCorrect,
        userAnswer: `${selectedEn.en} -> ${pair.vi}`,
        correctAnswer: `${pair.en} -> ${pair.vi}`,
        timeSpentSec: 3
      }
    ]);

    if (isCorrect) {
      const nextMatched = [...matchedIds, pair.id];
      const nextStreak = streak + 1;
      const nextMax = Math.max(maxStreak, nextStreak);
      const nextScore = score + 30;
      const nextCorrect = correctCount + 1;
      setMatchedIds(nextMatched);
      setSelectedEn(null);
      setStreak(nextStreak);
      setMaxStreak(nextMax);
      setScore(nextScore);
      setCorrectCount(nextCorrect);
      setFeedback({ isCorrect: true, text: `Ghép đúng cặp "${pair.en}" = "${pair.vi}" (+30đ)!` });

      if (nextMatched.length === WORD_MATCH_PAIRS.length) {
        const timeBonus = Math.max(0, 60 - matchSeconds);
        finishGame(nextScore + timeBonus, nextMax, nextCorrect, WORD_MATCH_PAIRS.length);
      }
    } else {
      setStreak(0);
      setSelectedEn(null);
      setFeedback({ isCorrect: false, text: `Chưa khớp rồi! Hãy thử lại cặp khác.` });
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {/* Top Bar */}
      <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <button type="button" className="btn btn-outline btn-sm" onClick={onExit}>
            <ArrowLeft size={15} /> Game Center
          </button>
          <div>
            <strong style={{ fontSize: '1.1rem' }}>{game.emoji} {game.title}</strong>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{game.instructions}</div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <span className="badge badge-blue">Điểm: {score}</span>
          <span className="badge badge-amber">🔥 Streak: {streak}</span>
          {game.id === 'speed-quiz' && (
            <span className={`badge ${speedTime <= 10 ? 'badge-red' : 'badge-green'}`}>
              <Clock size={13} /> {speedTime}s
            </span>
          )}
          {game.id === 'word-match' && (
            <span className="badge badge-slate"><Clock size={13} /> {matchSeconds}s</span>
          )}
        </div>
      </div>

      {finished ? (
        <div className="card" style={{ textAlign: 'center', padding: '2rem', background: 'linear-gradient(160deg, #eff6ff, #ecfdf5)' }}>
          <Trophy size={48} color="#f59e0b" style={{ marginBottom: '0.5rem' }} />
          <h2>Hoàn thành {game.title}!</h2>
          <p style={{ fontSize: '1.05rem', marginBottom: '1.25rem' }}>
            Tổng điểm: <strong style={{ color: 'var(--primary)' }}>{score}</strong> •
            Số câu đúng: <strong>{correctCount}/{game.id === 'word-match' ? WORD_MATCH_PAIRS.length : deck.length}</strong> •
            Max Streak: <strong>{maxStreak}</strong>
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-primary" onClick={resetRound}>
              <RotateCcw size={16} /> Chơi lại
            </button>
            <button type="button" className="btn btn-outline" onClick={onExit}>
              Quay về Game Center
            </button>
          </div>
        </div>
      ) : (
        <div className="card">
          {/* GAME 1: GUESS THE WORD */}
          {game.id === 'guess-the-word' && currentItem && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span className="badge badge-slate">Câu {step + 1}/{deck.length}</span>
                <button type="button" className="btn btn-outline btn-sm" onClick={() => setShowHint(true)}>
                  <Lightbulb size={14} /> Gợi ý
                </button>
              </div>
              <div style={{ fontSize: '3.5rem', textAlign: 'center' }}>{currentItem.emoji}</div>
              {showHint && <div className="alert alert-info">Gợi ý: {currentItem.hint}</div>}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!typedAnswer.trim()) return;
                  handleStandardAnswer(typedAnswer, currentItem.word, 35, `"${currentItem.word}" = ${currentItem.vi}.`, 'vocab-guess');
                }}
                style={{ display: 'flex', gap: '0.5rem' }}
              >
                <input
                  className="input"
                  placeholder="Nhập từ tiếng Anh tương ứng..."
                  value={typedAnswer}
                  disabled={Boolean(feedback)}
                  onChange={(e) => setTypedAnswer(e.target.value)}
                />
                <button type="submit" className="btn btn-primary" disabled={Boolean(feedback)}>Kiểm tra</button>
              </form>
              <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>Hoặc chọn nhanh đáp án:</div>
              <div className="grid-2" style={{ gap: '0.5rem' }}>
                {currentItem.options.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    className="option-btn"
                    disabled={Boolean(feedback)}
                    onClick={() => handleStandardAnswer(opt, currentItem.word, 25, `"${currentItem.word}" = ${currentItem.vi}.`, 'vocab-guess')}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* GAME 2: WORD MATCH */}
          {game.id === 'word-match' && (
            <div>
              <p style={{ marginTop: 0, fontWeight: 700 }}>
                Đã ghép: {matchedIds.length}/{WORD_MATCH_PAIRS.length} cặp
              </p>
              <div className="grid-2">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                  {WORD_MATCH_PAIRS.map((p) => {
                    const done = matchedIds.includes(p.id);
                    const sel = selectedEn?.id === p.id;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        disabled={done}
                        className={`option-btn ${done ? 'correct' : sel ? 'selected' : ''}`}
                        onClick={() => setSelectedEn(p)}
                      >
                        {p.en}
                      </button>
                    );
                  })}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                  {matchRightList.map((p) => {
                    const done = matchedIds.includes(p.id);
                    return (
                      <button
                        key={p.id}
                        type="button"
                        disabled={done || !selectedEn}
                        className={`option-btn ${done ? 'correct' : ''}`}
                        onClick={() => handleMatchRight(p)}
                      >
                        {p.vi}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* GAME 3: WORD SCRAMBLE */}
          {game.id === 'word-scramble' && currentItem && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span className="badge badge-blue">Câu {step + 1}/{deck.length} • {currentItem.level}</span>
                <button type="button" className="btn btn-outline btn-sm" onClick={() => setShowHint(true)}>
                  <Lightbulb size={14} /> Gợi ý
                </button>
              </div>
              {showHint && <div className="alert alert-info">{currentItem.hint}</div>}
              <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', flexWrap: 'wrap', padding: '0.75rem', background: 'var(--surface-soft)', borderRadius: 16 }}>
                {scrambledLetters.map((ch, i) => (
                  <button
                    key={`${ch}-${i}`}
                    type="button"
                    className="btn btn-outline btn-sm"
                    style={{ minWidth: 42, fontSize: '1.1rem', fontWeight: 800 }}
                    disabled={Boolean(feedback)}
                    onClick={() => setTypedAnswer((t) => t + ch.toLowerCase())}
                  >
                    {ch}
                  </button>
                ))}
              </div>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!typedAnswer.trim()) return;
                  handleStandardAnswer(typedAnswer, currentItem.word, 35, `"${currentItem.word}" = ${currentItem.vi}.`, 'vocab-spelling');
                }}
                style={{ display: 'flex', gap: '0.5rem' }}
              >
                <input
                  className="input"
                  placeholder="Gõ hoặc bấm các chữ cái ở trên..."
                  value={typedAnswer}
                  disabled={Boolean(feedback)}
                  onChange={(e) => setTypedAnswer(e.target.value)}
                />
                <button type="button" className="btn btn-outline" disabled={Boolean(feedback)} onClick={() => setTypedAnswer('')}>Xóa</button>
                <button type="submit" className="btn btn-primary" disabled={Boolean(feedback)}>Kiểm tra</button>
              </form>
            </div>
          )}

          {/* GAME 4: GRAMMAR CHALLENGE */}
          {game.id === 'grammar-challenge' && currentItem && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <span className="badge badge-blue" style={{ alignSelf: 'flex-start' }}>
                Câu {step + 1}/{deck.length} • {currentItem.level}
              </span>
              <p style={{ fontSize: '1.08rem', fontWeight: 700, margin: 0 }}>{currentItem.prompt}</p>
              <div className="grid-2" style={{ gap: '0.55rem' }}>
                {currentItem.options.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    className="option-btn"
                    disabled={Boolean(feedback)}
                    onClick={() => handleStandardAnswer(opt, currentItem.answer, 30, currentItem.explanation, currentItem.tag)}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* GAME 5: WORD DETECTIVE */}
          {game.id === 'word-detective' && currentItem && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                <span className="badge badge-blue">Hồ sơ {step + 1}/{deck.length}</span>
                <span className="badge badge-amber">
                  Điểm tối đa lượt này: {clueLevel === 1 ? 100 : clueLevel === 2 ? 75 : 50}đ
                </span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {currentItem.clues.slice(0, clueLevel).map((c, idx) => (
                  <div key={idx} className="alert alert-info">
                    <strong>Manh mối {idx + 1}:</strong> {c}
                  </div>
                ))}
              </div>
              {clueLevel < 3 && !feedback && (
                <button type="button" className="btn btn-outline btn-sm" style={{ alignSelf: 'flex-start' }} onClick={() => setClueLevel((l) => l + 1)}>
                  <Lightbulb size={14} /> Mở thêm gợi ý (giảm điểm thưởng)
                </button>
              )}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!typedAnswer.trim()) return;
                  const pts = clueLevel === 1 ? 100 : clueLevel === 2 ? 75 : 50;
                  handleStandardAnswer(typedAnswer, currentItem.word, pts, `"${currentItem.word}" = ${currentItem.vi}.`, 'vocab-detective');
                }}
                style={{ display: 'flex', gap: '0.5rem' }}
              >
                <input
                  className="input"
                  placeholder="Nhập từ tiếng Anh bí ẩn..."
                  value={typedAnswer}
                  disabled={Boolean(feedback)}
                  onChange={(e) => setTypedAnswer(e.target.value)}
                />
                <button type="submit" className="btn btn-primary" disabled={Boolean(feedback)}>Phá án</button>
              </form>
            </div>
          )}

          {/* GAME 6: SENTENCE BUILDER */}
          {game.id === 'sentence-builder' && currentItem && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <span className="badge badge-blue" style={{ alignSelf: 'flex-start' }}>Câu {step + 1}/{deck.length}</span>
              <div style={{ minHeight: 50, padding: '0.65rem', borderRadius: 14, background: '#f0f9ff', border: '2px dashed #93c5fd', display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                {pickedTiles.length === 0 ? (
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>Nhấn các từ bên dưới để ghép câu...</span>
                ) : (
                  pickedTiles.map((w, i) => (
                    <span key={`${w}-${i}`} className="clickable-chip" onClick={() => !feedback && setPickedTiles((p) => p.filter((_, idx) => idx !== i))}>
                      {w}
                    </span>
                  ))
                )}
              </div>
              <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
                {scrambledSentenceWords.map((w, i) => (
                  <button
                    key={`${w}-${i}`}
                    type="button"
                    className="btn btn-outline btn-sm"
                    disabled={Boolean(feedback)}
                    onClick={() => setPickedTiles((p) => [...p, w])}
                  >
                    {w}
                  </button>
                ))}
              </div>
              {!feedback && (
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  style={{ alignSelf: 'flex-start' }}
                  disabled={pickedTiles.length === 0}
                  onClick={() => handleStandardAnswer(pickedTiles.join(' '), currentItem.answer, 40, `${currentItem.vi} — ${currentItem.explanation}`, 'sentence-structure')}
                >
                  Kiểm tra câu
                </button>
              )}
            </div>
          )}

          {/* GAME 7: SPEED QUIZ */}
          {game.id === 'speed-quiz' && currentItem && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <span className="badge badge-slate" style={{ alignSelf: 'flex-start' }}>Câu {step + 1}/{deck.length}</span>
              <p style={{ fontSize: '1.08rem', fontWeight: 700, margin: 0 }}>{currentItem.prompt}</p>
              <div className="grid-2" style={{ gap: '0.55rem' }}>
                {currentItem.options.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    className="option-btn"
                    disabled={Boolean(feedback)}
                    onClick={() => handleStandardAnswer(opt, currentItem.answer, 35, '', currentItem.tag)}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* GAME 8: LISTEN & GUESS */}
          {game.id === 'listen-guess' && currentItem && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <span className="badge badge-blue" style={{ alignSelf: 'flex-start' }}>Câu {step + 1}/{deck.length}</span>
              <div>
                <button type="button" className="btn btn-primary" onClick={() => speak(currentItem.word)}>
                  <Volume2 size={17} /> Nghe phát âm (có thể nghe lại)
                </button>
              </div>
              <div className="grid-2" style={{ gap: '0.55rem' }}>
                {currentItem.options.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    className="option-btn"
                    disabled={Boolean(feedback)}
                    onClick={() => handleStandardAnswer(opt, currentItem.word, 35, `"${currentItem.word}" = ${currentItem.vi}.`, 'listening')}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Feedback & Next */}
          {feedback && game.id !== 'word-match' && (
            <div className={`alert ${feedback.isCorrect ? 'alert-success' : 'alert-warning'}`} style={{ marginTop: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
              <div>
                <CheckCircle2 size={16} style={{ verticalAlign: 'middle', marginRight: 5 }} />
                {feedback.text}
              </div>
              <button type="button" className="btn btn-primary btn-sm" onClick={handleNextStep}>
                {step + 1 < deck.length ? 'Câu tiếp theo →' : 'Xem kết quả'}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

