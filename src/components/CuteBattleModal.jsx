import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Swords, Sparkles, Heart, Volume2, Clock, Flame } from 'lucide-react';
import { PET_COMPANIONS, VOCAB_CARDS_A1_B2 } from '../data/cuteDungeonData';
import { PDF_500_WORDS } from '../data/pdf500Vocabulary';
import { CURATED_DICTIONARY } from '../data/vocabularyData';

const USED_MOCHI_WORDS = new Set();

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getCombinedDictionaryPool() {
  const map = new Map();
  for (const v of VOCAB_CARDS_A1_B2) {
    map.set(v.word.toLowerCase(), {
      word: v.word,
      ipa: v.ipa,
      cefr: v.cefr || 'A2',
      vi: v.vi,
      emoji: v.emoji || '📘',
      example: v.example || ''
    });
  }
  for (const p of PDF_500_WORDS) {
    if (!map.has(p.word)) {
      map.set(p.word, {
        word: p.displayWord || p.word,
        ipa: p.ipa,
        cefr: p.level || 'B1',
        vi: p.viMeaning,
        emoji: '📖',
        example: p.synonyms.length ? `Đồng nghĩa: ${p.synonyms.join(', ')}` : 'Từ vựng trong kho từ điển.'
      });
    }
  }
  for (const c of Object.values(CURATED_DICTIONARY)) {
    if (!map.has(c.word.toLowerCase())) {
      map.set(c.word.toLowerCase(), {
        word: c.word,
        ipa: c.ipa || '',
        cefr: 'B1',
        vi: c.viMeaning || '',
        emoji: '✨',
        example: c.examples?.[0]?.en || ''
      });
    }
  }
  return Array.from(map.values());
}

function playBattleSfx(type) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    if (type === 'crit') {
      osc.frequency.setValueAtTime(660, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1180, ctx.currentTime + 0.16);
    } else if (type === 'hit') {
      osc.frequency.setValueAtTime(480, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(720, ctx.currentTime + 0.12);
    } else if (type === 'hurt') {
      osc.frequency.setValueAtTime(200, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(95, ctx.currentTime + 0.22);
    } else if (type === 'tick') {
      osc.frequency.setValueAtTime(880, ctx.currentTime);
      gain.gain.setValueAtTime(0.03, ctx.currentTime);
      osc.start();
      osc.stop(ctx.currentTime + 0.05);
      return;
    } else if (type === 'victory') {
      osc.frequency.setValueAtTime(523, ctx.currentTime);
      osc.frequency.setValueAtTime(659, ctx.currentTime + 0.1);
      osc.frequency.setValueAtTime(784, ctx.currentTime + 0.2);
    }
    gain.gain.setValueAtTime(0.07, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.24);
    osc.start();
    osc.stop(ctx.currentTime + 0.25);
  } catch {
    // Ignore audio context restriction
  }
}

function buildBattleQuestions(totalNeeded, worldCefr) {
  const fullPool = getCombinedDictionaryPool();
  // Prefer words not yet used in this session; reset if pool exhausted
  let available = fullPool.filter((v) => !USED_MOCHI_WORDS.has(v.word.toLowerCase()));
  if (available.length < totalNeeded) {
    USED_MOCHI_WORDS.clear();
    available = fullPool;
  }

  const matching = shuffleArray(available.filter((v) => v.cefr === worldCefr));
  const others = shuffleArray(available.filter((v) => v.cefr !== worldCefr));
  const ordered = [...matching, ...others];

  const questions = [];
  for (let i = 0; i < totalNeeded && i < ordered.length; i++) {
    const card = ordered[i];
    USED_MOCHI_WORDS.add(card.word.toLowerCase());

    const distractors = shuffleArray(fullPool.filter((x) => x.word !== card.word && x.vi !== card.vi))
      .slice(0, 3)
      .map((x) => x.vi);

    const options = shuffleArray([card.vi, ...distractors]);

    questions.push({
      id: `vq-${card.word}-${Date.now()}-${i}`,
      card,
      prompt: `${card.emoji} Từ "${card.word}" (${card.ipa} • ${card.cefr}) có nghĩa là gì?`,
      options,
      answer: card.vi,
      explanation: `"${card.word}" = ${card.vi}. ${card.example ? `(${card.example})` : ''}`,
      speak: card.word
    });
  }
  return questions;
}

export default function CuteBattleModal({ world, monster, character, onBattleEnd, onRecordAttempt, onRecordWrong }) {
  const petInfo = PET_COMPANIONS.find((p) => p.id === character.petId) || PET_COMPANIONS[0];

  const requiredCorrect = monster.isBoss ? 10 : 5;
  const stepDmg = Math.ceil(monster.hp / requiredCorrect);

  const questions = useMemo(
    () => buildBattleQuestions(requiredCorrect + 6, world.cefr),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [monster.id, requiredCorrect, world.cefr]
  );

  const droppedWord = useMemo(() => {
    const fullPool = getCombinedDictionaryPool();
    const fresh = shuffleArray(fullPool.filter((v) => !USED_MOCHI_WORDS.has(v.word.toLowerCase())));
    const picked = fresh[0] || fullPool[Math.floor(Math.random() * fullPool.length)];
    USED_MOCHI_WORDS.add(picked.word.toLowerCase());
    return picked;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [monster.id, world.cefr]);

  const [qIdx, setQIdx] = useState(0);
  const [correctHits, setCorrectHits] = useState(0);
  const [heroHp, setHeroHp] = useState(character.hp);
  const [monsterHp, setMonsterHp] = useState(monster.hp);
  const [actionMode, setActionMode] = useState('attack');
  const [combo, setCombo] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [spellFlash, setSpellFlash] = useState('');
  const [shake, setShake] = useState(false);
  const [victoryWordCard, setVictoryWordCard] = useState(null);

  const isBossEnraged = monster.isBoss && correctHits >= Math.floor(requiredCorrect / 2);
  const turnLimit = isBossEnraged ? 9 : monster.isBoss ? 11 : 12;
  const [timeLeft, setTimeLeft] = useState(turnLimit);
  const timerRef = useRef(null);

  const q = questions[qIdx % questions.length];

  const speak = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'en-US';
      u.rate = 0.92;
      window.speechSynthesis.speak(u);
    }
  };

  // Suspenseful Countdown Timer per turn
  useEffect(() => {
    if (feedback || victoryWordCard) return;
    setTimeLeft(turnLimit);

    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 4 && prev > 1) playBattleSfx('tick');
        if (prev <= 1) {
          clearInterval(timerRef.current);
          handleTimeout();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timerRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [qIdx, feedback, victoryWordCard, turnLimit]);

  const triggerShake = () => {
    setShake(true);
    setTimeout(() => setShake(false), 380);
  };

  const handleTimeout = () => {
    setCombo(0);
    playBattleSfx('hurt');
    triggerShake();
    const dmgTaken = Math.max(5, Math.floor(monster.atk * 0.7));
    setHeroHp((h) => Math.max(10, h - dmgTaken));
    onRecordWrong?.({ word: q.card.word, vi: q.card.vi });
    setFeedback({
      isCorrect: false,
      text: `⏰ Hết giờ! ${monster.name} tung đòn bất ngờ (-${dmgTaken} HP)! "${q.card.word}" = "${q.card.vi}".`
    });
  };

  const handleAnswer = (chosen) => {
    if (feedback || victoryWordCard) return;
    clearInterval(timerRef.current);

    const isCorrect = chosen === q.answer;
    const isFastCrit = isCorrect && timeLeft >= turnLimit - 4;

    onRecordAttempt?.([
      {
        questionId: q.id,
        source: 'cute-dungeon-battle',
        topic: world.id,
        knowledgeTag: `vocab-${q.card.cefr.toLowerCase()}`,
        level: q.card.cefr,
        exerciseType: actionMode,
        isCorrect,
        userAnswer: chosen,
        correctAnswer: q.answer,
        timeSpentSec: Math.max(1, turnLimit - timeLeft)
      }
    ]);

    if (isCorrect) {
      const nextCombo = combo + 1;
      setCombo(nextCombo);

      if (actionMode === 'heal') {
        const healed = Math.min(character.maxHp, heroHp + 35);
        setHeroHp(healed);
        playBattleSfx('hit');
        setSpellFlash('💖 FAIRY HEAL +35 HP!');
        setTimeout(() => setSpellFlash(''), 950);
        setFeedback({ isCorrect: true, text: `💖 Hồi phục +35 HP! (${q.explanation})` });
      } else {
        const nextHits = correctHits + 1;
        const remainingHp = nextHits >= requiredCorrect ? 0 : Math.max(1, monster.hp - nextHits * stepDmg);
        setCorrectHits(nextHits);
        setMonsterHp(remainingHp);

        if (isFastCrit || nextCombo >= 3) {
          playBattleSfx('crit');
          triggerShake();
          setSpellFlash(`⚡ CRITICAL! ${actionMode === 'magic' ? 'ARCANE NOVA' : 'STAR SLASH'} (${nextHits}/${requiredCorrect})!`);
        } else {
          playBattleSfx('hit');
          setSpellFlash(actionMode === 'magic' ? `✨ ARCANE NOVA (${nextHits}/${requiredCorrect})!` : `⚔️ STAR SLASH (${nextHits}/${requiredCorrect})!`);
        }
        setTimeout(() => setSpellFlash(''), 950);

        setFeedback({
          isCorrect: true,
          text: `${isFastCrit ? '⚡ CHÍ MẠNG SIÊU TỐC! ' : '✨ Chính xác '} (${nextHits}/${requiredCorrect} đòn)! ${q.explanation}`
        });

        if (nextHits >= requiredCorrect) {
          setTimeout(() => {
            playBattleSfx('victory');
            setVictoryWordCard(droppedWord);
            speak(droppedWord.word);
          }, 600);
        }
      }
    } else {
      setCombo(0);
      playBattleSfx('hurt');
      triggerShake();
      const gentleDmg = Math.max(4, Math.floor(monster.atk * 0.6));
      setHeroHp((h) => Math.max(10, h - gentleDmg));
      onRecordWrong?.({ word: q.card.word, vi: q.card.vi });
      setFeedback({
        isCorrect: false,
        text: `💥 Chưa đúng (-${gentleDmg} HP)! "${q.card.word}" nghĩa là "${q.card.vi}". ${q.explanation}`
      });
    }
  };

  if (victoryWordCard) {
    return (
      <div
        className="card"
        style={{
          background: 'linear-gradient(160deg, #1e1b4b 0%, #312e81 55%, #4c1d95 100%)',
          color: '#fff',
          border: '3px solid #fde047',
          boxShadow: '0 0 36px rgba(251, 191, 36, 0.5)',
          textAlign: 'center',
          padding: '1.75rem'
        }}
      >
        <div style={{ fontSize: '2.5rem', transform: 'rotate(90deg)', display: 'inline-block', opacity: 0.7, marginBottom: '0.25rem' }}>
          👾
        </div>
        <h3 style={{ color: '#fde047', margin: '0.25rem 0' }}>
          💥 {monster.name} đã ngã xuống sau {requiredCorrect} đòn tiếng Anh!
        </h3>
        <p style={{ color: '#e0f2fe', marginBottom: '1rem' }}>
          Quái vật rơi ra 1 thẻ từ vựng phát sáng — hãy thu thập ngay:
        </p>

        <div
          style={{
            maxWidth: 420,
            margin: '0 auto 1.25rem',
            background: 'linear-gradient(145deg, #ffffff, #fefce8)',
            color: '#0f172a',
            borderRadius: 22,
            padding: '1.25rem',
            border: '3px solid #fbbf24',
            boxShadow: '0 0 30px rgba(253, 224, 71, 0.65)'
          }}
        >
          <div style={{ fontSize: '2.6rem', lineHeight: 1.1 }}>{victoryWordCard.emoji}</div>
          <h2 style={{ margin: '0.35rem 0 0.1rem', color: '#1d4ed8', fontSize: '1.75rem' }}>
            {victoryWordCard.word}
          </h2>
          <div style={{ fontFamily: 'monospace', color: '#64748b', fontSize: '0.92rem' }}>
            {victoryWordCard.ipa} • <span className="badge badge-blue">{victoryWordCard.cefr}</span>
          </div>
          <div style={{ fontWeight: 800, color: '#047857', fontSize: '1.15rem', margin: '0.45rem 0' }}>
            {victoryWordCard.vi}
          </div>
          <div style={{ fontSize: '0.86rem', color: '#475569', marginBottom: '0.75rem' }}>
            <em>“{victoryWordCard.example}”</em>
          </div>
          <button type="button" className="btn btn-outline btn-sm" onClick={() => speak(victoryWordCard.word)}>
            <Volume2 size={14} /> Nghe phát âm
          </button>
        </div>

        <button
          type="button"
          className="btn"
          style={{ background: 'linear-gradient(135deg, #fbbf24, #f59e0b)', color: '#0f172a', fontSize: '1rem', padding: '0.75rem 1.75rem', boxShadow: '0 0 20px rgba(251,191,36,0.5)' }}
          onClick={() => onBattleEnd({ victory: true, heroHp, maxCombo: combo, droppedWord: victoryWordCard })}
        >
          {monster.isBoss ? '🚀 Thu thập từ & Sang màn tiếp theo →' : '✨ Thu thập từ & Quay lại Hầm Ngục'}
        </button>
      </div>
    );
  }

  const timerPercent = (timeLeft / turnLimit) * 100;
  const urgent = timeLeft <= 4;

  return (
    <div
      className={`card ${shake ? 'battle-shake' : ''}`}
      style={{
        background: isBossEnraged
          ? 'linear-gradient(160deg, #3b0764 0%, #701a75 100%)'
          : 'linear-gradient(160deg, #1e1b4b 0%, #312e81 100%)',
        color: '#f8fafc',
        border: `2px solid ${isBossEnraged ? '#fb7185' : '#a78bfa'}`,
        boxShadow: isBossEnraged ? '0 0 32px rgba(251, 113, 133, 0.5)' : '0 0 28px rgba(167, 139, 250, 0.35)'
      }}
    >
      {isBossEnraged && (
        <div style={{ background: 'rgba(239, 68, 68, 0.25)', border: '1px solid #fb7185', borderRadius: 12, padding: '0.45rem 0.85rem', marginBottom: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.86rem', fontWeight: 800, color: '#fecdd3' }}>
          <Flame size={16} /> BOSS CUỒNG NỘ! Thời gian suy nghĩ giảm còn {turnLimit} giây!
        </div>
      )}

      <div className="grid-2" style={{ marginBottom: '0.85rem' }}>
        <div style={{ background: 'rgba(15, 23, 42, 0.72)', padding: '0.85rem', borderRadius: 16, border: '1.5px solid #38bdf8' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
            <strong>{character.name} &amp; {petInfo.emoji} {petInfo.name}</strong>
            {combo >= 2 && <span className="badge badge-amber">🔥 Combo x{combo}</span>}
          </div>
          <div style={{ fontSize: '0.82rem', marginBottom: 4 }}>HP: {heroHp}/{character.maxHp}</div>
          <div className="progress-track" style={{ background: '#334155', border: 'none' }}>
            <div className="progress-fill" style={{ width: `${(heroHp / character.maxHp) * 100}%` }} />
          </div>
        </div>

        <div style={{ background: 'rgba(15, 23, 42, 0.72)', padding: '0.85rem', borderRadius: 16, border: '1.5px solid #f472b6' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
            <strong style={{ color: '#f9a8d4' }}>👾 {monster.name}</strong>
            <span className="badge badge-amber">Đòn: {correctHits}/{requiredCorrect} câu</span>
          </div>
          <div style={{ fontSize: '0.82rem', marginBottom: 4 }}>Monster HP: {monsterHp}/{monster.hp}</div>
          <div className="progress-track" style={{ background: '#334155', border: 'none' }}>
            <div style={{ width: `${(monsterHp / monster.hp) * 100}%`, height: '100%', background: 'linear-gradient(90deg, #fb7185, #f472b6)', borderRadius: 999 }} />
          </div>
        </div>
      </div>

      {/* Suspenseful Countdown Timer */}
      <div style={{ marginBottom: '0.85rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', fontWeight: 800, marginBottom: 4, color: urgent ? '#fda4af' : '#7dd3fc' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            <Clock size={14} /> Thời gian ra đòn (Trả lời nhanh ≤ 4s = Chí mạng!)
          </span>
          <span>{timeLeft}s</span>
        </div>
        <div className="progress-track" style={{ height: 8, background: '#1e293b', border: 'none' }}>
          <div
            style={{
              width: `${timerPercent}%`,
              height: '100%',
              background: urgent ? '#ef4444' : 'linear-gradient(90deg, #38bdf8, #34d399)',
              borderRadius: 999,
              transition: 'width 0.35s linear'
            }}
          />
        </div>
      </div>

      {/* Glowing Skill Selector */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.6rem', marginBottom: '0.85rem' }}>
        <button
          type="button"
          className="btn btn-sm"
          style={{
            background: actionMode === 'attack' ? 'linear-gradient(135deg, #38bdf8, #2563eb)' : 'rgba(15,23,42,0.7)',
            color: '#fff',
            border: '2px solid #38bdf8',
            boxShadow: actionMode === 'attack' ? '0 0 18px rgba(56,189,248,0.7)' : 'none',
            padding: '0.6rem'
          }}
          onClick={() => setActionMode('attack')}
        >
          <Swords size={15} /> Star Slash
        </button>
        <button
          type="button"
          className="btn btn-sm"
          style={{
            background: actionMode === 'magic' ? 'linear-gradient(135deg, #c084fc, #7c3aed)' : 'rgba(15,23,42,0.7)',
            color: '#fff',
            border: '2px solid #c084fc',
            boxShadow: actionMode === 'magic' ? '0 0 18px rgba(192,132,252,0.75)' : 'none',
            padding: '0.6rem'
          }}
          onClick={() => setActionMode('magic')}
        >
          <Sparkles size={15} /> Arcane Nova
        </button>
        <button
          type="button"
          className="btn btn-sm"
          style={{
            background: actionMode === 'heal' ? 'linear-gradient(135deg, #34d399, #059669)' : 'rgba(15,23,42,0.7)',
            color: '#fff',
            border: '2px solid #34d399',
            boxShadow: actionMode === 'heal' ? '0 0 18px rgba(52,211,153,0.75)' : 'none',
            padding: '0.6rem'
          }}
          onClick={() => setActionMode('heal')}
        >
          <Heart size={15} /> Fairy Heal (+35)
        </button>
      </div>

      {spellFlash && (
        <div style={{ textAlign: 'center', fontWeight: 800, fontSize: '1.15rem', color: '#fde047', textShadow: '0 0 16px rgba(253,224,71,0.95)', marginBottom: '0.6rem' }}>
          {spellFlash}
        </div>
      )}

      {/* Question Box */}
      <div style={{ background: 'rgba(255,255,255,0.97)', color: '#0f172a', padding: '1rem', borderRadius: 18 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.65rem', gap: '0.5rem' }}>
          <strong>{q.prompt}</strong>
          {q.speak && (
            <button type="button" className="btn btn-outline btn-sm" onClick={() => speak(q.speak)}>
              <Volume2 size={14} /> Nghe
            </button>
          )}
        </div>

        <div className="grid-2" style={{ gap: '0.55rem' }}>
          {q.options.map((opt) => (
            <button key={opt} type="button" className="option-btn" disabled={Boolean(feedback)} onClick={() => handleAnswer(opt)}>
              {opt}
            </button>
          ))}
        </div>

        {feedback && (
          <div className={`alert ${feedback.isCorrect ? 'alert-success' : 'alert-warning'}`} style={{ marginTop: '0.85rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
            <div>{feedback.text}</div>
            {correctHits < requiredCorrect && (
              <button type="button" className="btn btn-primary btn-sm" onClick={() => { setFeedback(null); setQIdx((i) => i + 1); }}>
                Câu tiếp theo →
              </button>
            )}
          </div>
        )}
      </div>

      <div style={{ marginTop: '0.75rem', display: 'flex', justifyContent: 'flex-end' }}>
        <button type="button" className="btn btn-sm" style={{ background: 'rgba(255,255,255,0.12)', color: '#e2e8f0' }} onClick={() => onBattleEnd({ fled: true, heroHp })}>
          Quay lại Hầm Ngục 3D
        </button>
      </div>
    </div>
  );
}
