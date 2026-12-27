import React, { useState, useEffect, useRef } from 'react';
import {
  Swords,
  Mic,
  Volume2,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Zap,
  Lock,
  Map,
  Clock,
  RotateCcw
} from 'lucide-react';
import { api } from '../services/api';
import { PDF_500_WORDS } from '../data/pdf500Vocabulary';

const TURN_SECONDS = 15;

const USED_PUDDING_WORDS = new Set();

function makeWordHint(word) {
  const letters = (word || '').toUpperCase().split('');
  return letters.map((ch, i) => (i === 0 || i === letters.length - 1 || i % 3 === 0 ? ch : '_')).join(' ');
}

function pickStageChallenges(level, count = 4) {
  const allPool = PDF_500_WORDS.filter((w) => w.level === level && w.word.length >= 4 && w.word.length <= 12);
  let available = allPool.filter((w) => !USED_PUDDING_WORDS.has(w.word));
  if (available.length < count) {
    allPool.forEach((w) => USED_PUDDING_WORDS.delete(w.word));
    available = allPool;
  }
  const shuffled = [...available].sort(() => Math.random() - 0.5).slice(0, count);
  shuffled.forEach((w) => USED_PUDDING_WORDS.add(w.word));
  return shuffled.map((item) => ({
    promptVi: `${item.viMeaning} (${item.pos})`,
    hint: makeWordHint(item.word),
    targetWord: item.word,
    ipa: item.ipa
  }));
}

function pickRewardWord(level) {
  const allPool = PDF_500_WORDS.filter((w) => w.level === level);
  const available = allPool.filter((w) => !USED_PUDDING_WORDS.has(w.word));
  const pool = available.length > 0 ? available : allPool;
  const item = pool[Math.floor(Math.random() * pool.length)] || PDF_500_WORDS[0];
  USED_PUDDING_WORDS.add(item.word);
  return {
    word: item.word,
    ipa: item.ipa,
    pos: item.pos,
    vi: item.viMeaning,
    example: item.synonyms.length
      ? `Đồng nghĩa: ${item.synonyms.join(', ')}${item.antonyms.length ? ` • Trái nghĩa: ${item.antonyms.join(', ')}` : ''}`
      : 'Từ vựng lấy từ kho từ điển STEM ENGLISH.'
  };
}

function PuddingMonsterSvg({ type }) {
  if (type === 'strawberry') {
    return (
      <svg viewBox="0 0 140 125" width="118" height="106">
        <defs>
          <radialGradient id="pudRed" cx="35%" cy="28%" r="70%">
            <stop offset="0%" stopColor="#ff8fa3" />
            <stop offset="55%" stopColor="#ef4444" />
            <stop offset="100%" stopColor="#b91c1c" />
          </radialGradient>
        </defs>
        <ellipse cx="70" cy="112" rx="44" ry="7" fill="rgba(120, 53, 15, 0.18)" />
        <path d="M26 106 C24 52, 40 24, 70 24 C100 24, 116 52, 114 106 Q70 114 26 106 Z" fill="url(#pudRed)" stroke="#7f1d1d" strokeWidth="2.5" />
        <ellipse cx="48" cy="46" rx="10" ry="5" transform="rotate(-24 48 46)" fill="rgba(255,255,255,0.65)" />
        <ellipse cx="70" cy="24" rx="22" ry="5" fill="#78350f" stroke="#451a03" strokeWidth="2" />
        <path d="M56 23 C56 10, 84 10, 84 23 Z" fill="#92400e" stroke="#451a03" strokeWidth="2" />
        <circle cx="70" cy="64" r="17" fill="#ffffff" stroke="#7f1d1d" strokeWidth="2" />
        <circle cx="72" cy="64" r="9" fill="#3f2e26" />
        <circle cx="69" cy="60" r="3.5" fill="#ffffff" />
        <path d="M58 88 Q70 96 82 88" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
        <polygon points="56,99 70,104 56,109" fill="#4ade80" stroke="#166534" strokeWidth="1.8" />
        <polygon points="84,99 70,104 84,109" fill="#4ade80" stroke="#166534" strokeWidth="1.8" />
        <circle cx="70" cy="104" r="4" fill="#22c55e" stroke="#166534" strokeWidth="1.8" />
      </svg>
    );
  }

  if (type === 'blueberry') {
    return (
      <svg viewBox="0 0 140 125" width="118" height="106">
        <defs>
          <radialGradient id="pudBlue" cx="35%" cy="28%" r="70%">
            <stop offset="0%" stopColor="#93c5fd" />
            <stop offset="55%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#1d4ed8" />
          </radialGradient>
        </defs>
        <ellipse cx="70" cy="112" rx="44" ry="7" fill="rgba(30, 58, 138, 0.16)" />
        <path d="M26 106 C24 52, 40 26, 70 26 C100 26, 116 52, 114 106 Q70 114 26 106 Z" fill="url(#pudBlue)" stroke="#1e3a8a" strokeWidth="2.5" />
        <ellipse cx="47" cy="48" rx="9" ry="4.5" transform="rotate(-24 47 48)" fill="rgba(255,255,255,0.65)" />
        <path d="M44 34 C54 12, 92 10, 108 32 C94 36, 62 38, 44 34 Z" fill="#bae6fd" stroke="#0369a1" strokeWidth="2" />
        <circle cx="110" cy="33" r="5" fill="#ffffff" stroke="#0369a1" strokeWidth="1.8" />
        <circle cx="55" cy="66" r="12" fill="#ffffff" stroke="#1e3a8a" strokeWidth="2" />
        <circle cx="57" cy="66" r="6" fill="#1e293b" />
        <circle cx="55" cy="63" r="2.2" fill="#ffffff" />
        <circle cx="85" cy="66" r="12" fill="#ffffff" stroke="#1e3a8a" strokeWidth="2" />
        <circle cx="83" cy="66" r="6" fill="#1e293b" />
        <circle cx="81" cy="63" r="2.2" fill="#ffffff" />
        <ellipse cx="70" cy="88" rx="7" ry="5" fill="#1e3a8a" />
      </svg>
    );
  }

  if (type === 'caramel') {
    return (
      <svg viewBox="0 0 140 125" width="118" height="106">
        <defs>
          <radialGradient id="pudGold" cx="35%" cy="28%" r="70%">
            <stop offset="0%" stopColor="#fde68a" />
            <stop offset="60%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#d97706" />
          </radialGradient>
        </defs>
        <ellipse cx="70" cy="112" rx="44" ry="7" fill="rgba(120, 53, 15, 0.18)" />
        <path d="M26 106 C24 52, 40 28, 70 28 C100 28, 116 52, 114 106 Q70 114 26 106 Z" fill="url(#pudGold)" stroke="#92400e" strokeWidth="2.5" />
        <path d="M36 44 Q50 56 64 44 Q78 58 92 44 Q102 52 106 42 C100 30, 86 28, 70 28 C54 28, 42 32, 36 44 Z" fill="#92400e" />
        <circle cx="70" cy="20" r="8" fill="#ef4444" stroke="#7f1d1d" strokeWidth="2" />
        <path d="M70 12 Q74 4 82 5" fill="none" stroke="#15803d" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="70" cy="68" r="16" fill="#ffffff" stroke="#92400e" strokeWidth="2" />
        <circle cx="70" cy="68" r="8.5" fill="#3f2e26" />
        <circle cx="67" cy="65" r="3" fill="#ffffff" />
        <path d="M58 92 Q70 98 82 92" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 140 125" width="122" height="110">
      <defs>
        <radialGradient id="pudGrape" cx="35%" cy="28%" r="70%">
          <stop offset="0%" stopColor="#d8b4fe" />
          <stop offset="55%" stopColor="#8b5cf6" />
          <stop offset="100%" stopColor="#5b21b6" />
        </radialGradient>
      </defs>
      <ellipse cx="70" cy="112" rx="46" ry="7" fill="rgba(91, 33, 182, 0.2)" />
      <path d="M24 106 C22 50, 38 26, 70 26 C102 26, 118 50, 116 106 Q70 114 24 106 Z" fill="url(#pudGrape)" stroke="#4c1d95" strokeWidth="2.5" />
      <ellipse cx="46" cy="48" rx="9" ry="4.5" transform="rotate(-24 46 48)" fill="rgba(255,255,255,0.6)" />
      <polygon points="48,27 54,10 64,20 70,7 76,20 86,10 92,27" fill="#fbbf24" stroke="#92400e" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="54" cy="64" r="12" fill="#ffffff" stroke="#4c1d95" strokeWidth="2" />
      <circle cx="56" cy="64" r="6" fill="#1e1b4b" />
      <circle cx="54" cy="61" r="2.2" fill="#ffffff" />
      <circle cx="86" cy="64" r="12" fill="#ffffff" stroke="#4c1d95" strokeWidth="2" />
      <circle cx="84" cy="64" r="6" fill="#1e1b4b" />
      <circle cx="82" cy="61" r="2.2" fill="#ffffff" />
      <path d="M58 88 Q70 96 82 88" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

function HeroCatSvg() {
  return (
    <svg viewBox="0 0 110 105" width="96" height="92">
      <polygon points="20,44 26,15 45,31" fill="#fbbf24" stroke="#785a46" strokeWidth="2.4" strokeLinejoin="round" />
      <polygon points="90,44 84,15 65,31" fill="#fbbf24" stroke="#785a46" strokeWidth="2.4" strokeLinejoin="round" />
      <polygon points="26,38 30,22 40,31" fill="#fecdd3" />
      <polygon points="84,38 80,22 70,31" fill="#fecdd3" />
      <ellipse cx="55" cy="58" rx="35" ry="30" fill="#fffbeb" stroke="#785a46" strokeWidth="2.4" />
      <path d="M55 28 L55 36 M48 30 L50 36 M62 30 L60 36" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="32" cy="61" rx="6" ry="3.5" fill="#fda4af" opacity="0.6" />
      <ellipse cx="78" cy="61" rx="6" ry="3.5" fill="#fda4af" opacity="0.6" />
      <circle cx="40" cy="52" r="4.2" fill="#4a3b32" />
      <circle cx="38.5" cy="50.5" r="1.4" fill="#ffffff" />
      <circle cx="70" cy="52" r="4.2" fill="#4a3b32" />
      <circle cx="68.5" cy="50.5" r="1.4" fill="#ffffff" />
      <polygon points="52,58 58,58 55,61.5" fill="#fb7185" />
      <path d="M49 65 Q52 68.5 55 64 Q58 68.5 61 65" fill="none" stroke="#785a46" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

const MONSTERS = [
  {
    id: 'm-strawberry',
    stage: 'Chặng 1: Đồng Cỏ Dâu Tây (A1–A2)',
    name: 'Pudding Dâu Tây',
    type: 'strawberry',
    badge: '🍓',
    maxHp: 100,
    xpReward: 50,
    challenges: pickStageChallenges('A1-A2', 4),
    rewardWord: pickRewardWord('A1-A2')
  },
  {
    id: 'm-blueberry',
    stage: 'Chặng 2: Rừng Việt Quất (B1–B2)',
    name: 'Pudding Việt Quất',
    type: 'blueberry',
    badge: '🫐',
    maxHp: 120,
    xpReward: 65,
    challenges: pickStageChallenges('B1-B2', 4),
    rewardWord: pickRewardWord('B1-B2')
  },
  {
    id: 'm-caramel',
    stage: 'Chặng 3: Bếp Bánh Caramel (C1–C2)',
    name: 'Pudding Caramel',
    type: 'caramel',
    badge: '🍮',
    maxHp: 140,
    xpReward: 80,
    challenges: pickStageChallenges('C1-C2', 4),
    rewardWord: pickRewardWord('C1-C2')
  },
  {
    id: 'm-boss',
    stage: 'Chặng 4: Lâu Đài Vua Nho (C1–C2 Boss)',
    name: 'Vua Pudding Nho',
    type: 'grape',
    badge: '👑',
    maxHp: 160,
    xpReward: 100,
    challenges: pickStageChallenges('C1-C2', 4),
    rewardWord: pickRewardWord('C1-C2')
  }
];

const HERO_SKILLS = [
  '🌟 Móng Vuốt Ánh Sáng!',
  '⚡ Tia Chớp Từ Vựng!',
  '🔥 Quả Cầu Phát Âm!',
  '✨ Bão Sao Băng!'
];

function computePronunciationScore(spoken, target) {
  const a = (spoken || '').toLowerCase().replace(/[^a-z\s]/g, '').trim();
  const b = (target || '').toLowerCase().replace(/[^a-z\s]/g, '').trim();
  if (!a || !b) return 0;
  if (a === b || a.includes(b)) return 100;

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

function playSfx(type) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    if (type === 'hit') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(560, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(240, ctx.currentTime + 0.14);
      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.16);
      osc.start();
      osc.stop(ctx.currentTime + 0.16);
    } else if (type === 'tick') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, ctx.currentTime);
      gain.gain.setValueAtTime(0.04, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.06);
      osc.start();
      osc.stop(ctx.currentTime + 0.06);
    } else if (type === 'win') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523, ctx.currentTime);
      osc.frequency.setValueAtTime(659, ctx.currentTime + 0.1);
      osc.frequency.setValueAtTime(784, ctx.currentTime + 0.2);
      gain.gain.setValueAtTime(0.14, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
      osc.start();
      osc.stop(ctx.currentTime + 0.35);
    } else {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(175, ctx.currentTime);
      gain.gain.setValueAtTime(0.09, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.18);
      osc.start();
      osc.stop(ctx.currentTime + 0.18);
    }
  } catch {
    // Ignore audio errors
  }
}

export default function MonsterBattleArena({ onGainXp }) {
  const [inBattle, setInBattle] = useState(false);
  const [unlockedCount, setUnlockedCount] = useState(1);
  const [defeatedIds, setDefeatedIds] = useState([]);
  const [monsterIdx, setMonsterIdx] = useState(0);
  const [challengeIdx, setChallengeIdx] = useState(0);

  const [monsterHp, setMonsterHp] = useState(MONSTERS[0].maxHp);
  const [playerHp, setPlayerHp] = useState(100);
  const [timeLeft, setTimeLeft] = useState(TURN_SECONDS);
  const [combo, setCombo] = useState(0);
  const [ultCharge, setUltCharge] = useState(0); // 0 to 100
  const [typedWord, setTypedWord] = useState('');
  const [battleLog, setBattleLog] = useState('Trả lời trong 15 giây để tung chiêu phát sáng!');
  const [speechResult, setSpeechResult] = useState(null);
  const [listening, setListening] = useState(false);

  // Visual Skill & Hit FX
  const [heroSkillFx, setHeroSkillFx] = useState(null); // { name }
  const [monsterAttackFx, setMonsterAttackFx] = useState(false);
  const [shakeMonster, setShakeMonster] = useState(false);
  const [shakePlayer, setShakePlayer] = useState(false);
  const [damagePopup, setDamagePopup] = useState(null);
  const [defeatedReward, setDefeatedReward] = useState(null);
  const [savedReward, setSavedReward] = useState(false);
  const recognitionRef = useRef(null);

  const [stageChallenges, setStageChallenges] = useState(() => MONSTERS[0].challenges);
  const [stageReward, setStageReward] = useState(() => MONSTERS[0].rewardWord);

  const monster = MONSTERS[monsterIdx];
  const challenge = stageChallenges[challengeIdx % stageChallenges.length];
  const gameOver = playerHp <= 0;
  const isEnraged = monsterHp > 0 && monsterHp <= monster.maxHp * 0.4;

  // 15-Second Turn Countdown Timer (pauses cleanly while recording voice)
  useEffect(() => {
    if (!inBattle || defeatedReward || gameOver || listening) return undefined;
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          const penalty = isEnraged ? 30 : 20;
          triggerMonsterAttack(
            isEnraged
              ? `🔥 Pudding CUỒNG NỘ phản công (-${penalty} HP)!`
              : `⏰ Hết 15 giây! Pudding tung đòn phản công (-${penalty} HP)!`,
            penalty
          );
          return TURN_SECONDS;
        }
        if (prev <= 5) playSfx('tick');
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inBattle, defeatedReward, gameOver, listening, monsterIdx, challengeIdx, isEnraged]);

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try { recognitionRef.current.abort(); } catch { /* ignore */ }
      }
    };
  }, []);

  const speakWord = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'en-US';
      u.rate = 0.9;
      window.speechSynthesis.speak(u);
    }
  };

  const triggerMonsterAttack = (msg, dmg = 20) => {
    playSfx('miss');
    setCombo(0);
    setMonsterAttackFx(true);
    setShakePlayer(true);
    setPlayerHp((hp) => Math.max(0, hp - dmg));
    setBattleLog(msg);
    setTimeout(() => {
      setMonsterAttackFx(false);
      setShakePlayer(false);
    }, 550);
  };

  const triggerHeroSkill = (baseDmg, reasonText, useUltimate = false) => {
    playSfx('hit');
    const isSpeedCrit = timeLeft >= 10;
    const totalDmg = useUltimate ? baseDmg * 2 : isSpeedCrit ? baseDmg + 25 : baseDmg;
    const skillName = useUltimate
      ? '🌟 TUYỆT CHIÊU TỐI THƯỢNG!'
      : isSpeedCrit
      ? '⚡ CHÍ MẠNG TỐC ĐỘ!'
      : HERO_SKILLS[(combo + challengeIdx) % HERO_SKILLS.length];

    setHeroSkillFx({ name: skillName });
    setShakeMonster(true);
    setDamagePopup({
      id: Date.now(),
      text: useUltimate ? `🌟 ULT -${totalDmg} HP!` : isSpeedCrit ? `⚡ CRIT -${totalDmg} HP!` : `-${totalDmg} HP!`
    });

    setTimeout(() => {
      setHeroSkillFx(null);
      setShakeMonster(false);
      setDamagePopup(null);
    }, 750);

    const nextHp = Math.max(0, monsterHp - totalDmg);
    setMonsterHp(nextHp);
    setCombo((c) => c + 1);
    setUltCharge((u) => (useUltimate ? 0 : Math.min(100, u + 35)));
    setBattleLog(`${skillName} ${reasonText} (-${totalDmg} HP)`);

    if (nextHp === 0) {
      playSfx('win');
      setDefeatedReward(stageReward);
      setSavedReward(false);
      setDefeatedIds((prev) => (prev.includes(monster.id) ? prev : [...prev, monster.id]));
      setUnlockedCount((u) => Math.max(u, Math.min(MONSTERS.length, monsterIdx + 2)));
      if (onGainXp) onGainXp(monster.xpReward);
    } else {
      setChallengeIdx((i) => (i + 1) % stageChallenges.length);
      setTimeLeft(TURN_SECONDS);
    }
  };

  const handleTypeAttack = (e) => {
    e.preventDefault();
    if (defeatedReward || gameOver) return;
    const clean = typedWord.trim().toLowerCase();
    if (!clean) return;

    if (clean === challenge.targetWord.toLowerCase()) {
      const dmg = 45 + combo * 10;
      setTypedWord('');
      triggerHeroSkill(dmg, `Đúng "${challenge.targetWord}"!`, ultCharge >= 100);
    } else {
      setTypedWord('');
      setTimeLeft(TURN_SECONDS);
      triggerMonsterAttack(`Sai từ "${clean}"! Quái vật phản công (-20 HP). Gợi ý: ${challenge.hint}`);
    }
  };

  const handleVoiceAttack = async () => {
    if (defeatedReward || gameOver) return;
    if (listening && recognitionRef.current) {
      recognitionRef.current.stop();
      setListening(false);
      return;
    }

    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        stream.getTracks().forEach((t) => t.stop());
      } catch {
        setBattleLog('Trình duyệt chưa cấp quyền Micro. Hãy cho phép Micro hoặc điền từ để đánh!');
        return;
      }
    }

    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      setBattleLog('Trình duyệt chưa hỗ trợ Micro (hãy mở bằng Chrome/Safari). Bạn có thể điền từ để tấn công!');
      return;
    }

    const rec = new SpeechRec();
    rec.lang = 'en-US';
    rec.interimResults = true;
    rec.maxAlternatives = 3;
    recognitionRef.current = rec;
    let latestTranscript = '';

    rec.onstart = () => {
      setListening(true);
      setSpeechResult(null);
      setBattleLog(`🎤 Đang nghe... Đọc to từ "${challenge.targetWord}"!`);
    };

    rec.onresult = (event) => {
      const res0 = event.results?.[0];
      if (!res0) return;
      const altList = Array.from(res0);
      let bestTranscript = altList[0]?.transcript || '';
      let bestScore = computePronunciationScore(bestTranscript, challenge.targetWord);

      for (const alt of altList) {
        const sc = computePronunciationScore(alt.transcript, challenge.targetWord);
        if (sc > bestScore) {
          bestScore = sc;
          bestTranscript = alt.transcript;
        }
      }

      latestTranscript = bestTranscript;
      if (!res0.isFinal) {
        setBattleLog(`🎤 Đang nghe: "${bestTranscript}"...`);
        return;
      }

      setSpeechResult({ transcript: bestTranscript, score: bestScore });

      if (bestScore >= 60) {
        const dmg = Math.round(45 + bestScore * 0.45);
        triggerHeroSkill(dmg, `Phát âm "${bestTranscript}" (${bestScore}%)!`, ultCharge >= 100);
      } else {
        setTimeLeft(TURN_SECONDS);
        triggerMonsterAttack(`🎤 "${bestTranscript || '...'}" (${bestScore}%). Cần ≥ 60% để tung chiêu!`);
      }
    };

    rec.onerror = (err) => {
      setListening(false);
      const code = err?.error || 'unknown';
      if (code === 'not-allowed' || code === 'service-not-allowed') {
        setBattleLog('Micro bị chặn quyền — hãy cho phép Micro trong trình duyệt hoặc điền từ!');
      } else if (code === 'no-speech') {
        setBattleLog('Không nghe thấy tiếng — hãy nói to hơn hoặc điền từ để tấn công!');
      } else {
        setBattleLog(`Lỗi thu giọng nói (${code}) — nếu mở trong Zalo/FB hãy dùng Chrome/Safari!`);
      }
    };

    rec.onend = () => {
      setListening(false);
      if (latestTranscript && !speechResult) {
        const sc = computePronunciationScore(latestTranscript, challenge.targetWord);
        setSpeechResult({ transcript: latestTranscript, score: sc });
      }
    };
    try {
      rec.start();
    } catch {
      setListening(false);
      setBattleLog('Micro đang bận, vui lòng thử lại sau 1 giây.');
    }
  };

  const startStage = (idx) => {
    if (idx >= unlockedCount) return;
    const lvl = idx === 0 ? 'A1-A2' : idx === 1 ? 'B1-B2' : 'C1-C2';
    setStageChallenges(pickStageChallenges(lvl, 4));
    setStageReward(pickRewardWord(lvl));
    setMonsterIdx(idx);
    setChallengeIdx(0);
    setMonsterHp(MONSTERS[idx].maxHp);
    setPlayerHp(100);
    setTimeLeft(TURN_SECONDS);
    setCombo(0);
    setUltCharge(0);
    setDefeatedReward(null);
    setSavedReward(false);
    setSpeechResult(null);
    setTypedWord('');
    setBattleLog(`Chiến đấu tại ${MONSTERS[idx].stage}! Trả lời trong 15s!`);
    setInBattle(true);
  };

  const handleSaveRewardWord = async () => {
    if (!defeatedReward) return;
    await api.toggleLearnedWord(defeatedReward.word);
    setSavedReward(true);
  };

  const handleNextMonster = () => {
    const nextIdx = (monsterIdx + 1) % MONSTERS.length;
    startStage(nextIdx);
  };

  const monsterHpPct = Math.round((monsterHp / monster.maxHp) * 100);
  const playerHpPct = Math.round(playerHp);
  const timerPct = Math.round((timeLeft / TURN_SECONDS) * 100);

  if (!inBattle) {
    const mapPositions = [
      { left: '10%', top: '62%' },
      { left: '35%', top: '28%' },
      { left: '62%', top: '62%' },
      { left: '84%', top: '26%' }
    ];

    return (
      <div
        className="card"
        style={{
          background: 'linear-gradient(180deg, #bae6fd 0%, #e0f2fe 36%, #bbf7d0 36%, #dcfce7 100%)',
          border: '1.5px solid #93c5fd',
          borderRadius: 28,
          padding: '1.6rem',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1rem', position: 'relative', zIndex: 2 }}>
          <div>
            <h3 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#0c4a6e' }}>
              <Map size={20} /> Bản Đồ Vương Quốc Bánh Ngọt (Pudding Map)
            </h3>
            <p style={{ margin: '0.2rem 0 0', fontSize: '0.88rem', color: '#475569' }}>
              Chọn chặng trên bản đồ để chiến đấu (15s/lượt) và mở khóa từ mới!
            </p>
          </div>
          <span className="badge badge-purple" style={{ background: '#ffffff', border: '1.5px solid #ddd6fe' }}>
            Đã hạ: {defeatedIds.length}/{MONSTERS.length} Pudding
          </span>
        </div>

        {/* ILLUSTRATED GAME MAP WITH TREES, PATH & SWEETS */}
        <div
          style={{
            position: 'relative',
            minHeight: 360,
            borderRadius: 24,
            border: '2px solid rgba(255,255,255,0.85)',
            background: 'linear-gradient(180deg, #e0f2fe 0%, #e0f2fe 26%, #bbf7d0 26%, #86efac 100%)',
            overflow: 'hidden',
            boxShadow: 'inset 0 4px 18px rgba(15, 23, 42, 0.06)'
          }}
        >
          {/* Decorative Clouds, Trees & Sweets SVG Layer */}
          <svg
            viewBox="0 0 900 360"
            preserveAspectRatio="none"
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
          >
            {/* Fluffy Clouds */}
            <ellipse cx="140" cy="44" rx="46" ry="18" fill="#ffffff" opacity="0.85" />
            <ellipse cx="450" cy="36" rx="58" ry="20" fill="#ffffff" opacity="0.85" />
            <ellipse cx="760" cy="48" rx="44" ry="16" fill="#ffffff" opacity="0.85" />

            {/* Winding Caramel Road connecting 4 stages */}
            <path
              d="M 95 245 Q 210 120 330 135 T 575 245 T 775 130"
              fill="none"
              stroke="#fde68a"
              strokeWidth="34"
              strokeLinecap="round"
            />
            <path
              d="M 95 245 Q 210 120 330 135 T 575 245 T 775 130"
              fill="none"
              stroke="#f59e0b"
              strokeWidth="4"
              strokeDasharray="10 10"
              strokeLinecap="round"
              opacity="0.65"
            />

            {/* Trees around the map */}
            {[
              { x: 55, y: 120, c: '#22c55e' },
              { x: 185, y: 295, c: '#16a34a' },
              { x: 440, y: 285, c: '#22c55e' },
              { x: 675, y: 118, c: '#16a34a' },
              { x: 845, y: 270, c: '#22c55e' }
            ].map((t, i) => (
              <g key={i}>
                <rect x={t.x - 5} y={t.y} width="10" height="22" rx="3" fill="#92400e" />
                <circle cx={t.x} cy={t.y - 8} r="22" fill={t.c} />
                <circle cx={t.x - 10} cy={t.y - 2} r="14" fill="#4ade80" />
                <circle cx={t.x + 10} cy={t.y - 2} r="14" fill="#4ade80" />
              </g>
            ))}
          </svg>

          {/* Cute Food & Sweets Props scattered on Map */}
          <div style={{ position: 'absolute', left: '6%', top: '34%', fontSize: '1.7rem', pointerEvents: 'none' }}>🍭</div>
          <div style={{ position: 'absolute', left: '24%', top: '76%', fontSize: '1.7rem', pointerEvents: 'none' }}>🍩</div>
          <div style={{ position: 'absolute', left: '47%', top: '18%', fontSize: '1.7rem', pointerEvents: 'none' }}>🧁</div>
          <div style={{ position: 'absolute', left: '51%', top: '78%', fontSize: '1.7rem', pointerEvents: 'none' }}>🍪</div>
          <div style={{ position: 'absolute', left: '72%', top: '74%', fontSize: '1.7rem', pointerEvents: 'none' }}>🍦</div>
          <div style={{ position: 'absolute', left: '91%', top: '56%', fontSize: '1.7rem', pointerEvents: 'none' }}>🍓</div>

          {/* 4 Interactive Stage Nodes along the Path */}
          {MONSTERS.map((m, idx) => {
            const isUnlocked = idx < unlockedCount;
            const isDefeated = defeatedIds.includes(m.id);
            const pos = mapPositions[idx];
            return (
              <div
                key={m.id}
                onClick={() => startStage(idx)}
                className={isUnlocked ? 'card-interactive' : ''}
                style={{
                  position: 'absolute',
                  left: pos.left,
                  top: pos.top,
                  transform: 'translate(-50%, -50%)',
                  width: 175,
                  padding: '0.75rem 0.85rem',
                  borderRadius: 20,
                  cursor: isUnlocked ? 'pointer' : 'not-allowed',
                  opacity: isUnlocked ? 1 : 0.72,
                  background: isDefeated ? '#ecfdf5' : isUnlocked ? '#ffffff' : '#f1f5f9',
                  border: isDefeated ? '2px solid #10b981' : isUnlocked ? '2px solid #38bdf8' : '2px solid #cbd5e1',
                  boxShadow: '0 8px 20px rgba(15, 23, 42, 0.14)',
                  textAlign: 'center',
                  zIndex: 3
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                  <span style={{ fontSize: '1.35rem' }}>{m.badge}</span>
                  {isDefeated ? (
                    <span className="badge badge-green">Xong ✓</span>
                  ) : isUnlocked ? (
                    <span className="badge badge-blue">+{m.xpReward} XP</span>
                  ) : (
                    <span className="badge" style={{ background: '#e2e8f0', color: '#64748b' }}>
                      <Lock size={10} style={{ marginRight: 2 }} /> Khóa
                    </span>
                  )}
                </div>
                <div style={{ fontWeight: 800, fontSize: '0.88rem', color: '#0f172a', marginBottom: 4 }}>{m.name}</div>
                <button
                  type="button"
                  disabled={!isUnlocked}
                  className={`btn btn-sm ${isUnlocked ? 'btn-primary' : 'btn-outline'}`}
                  style={{ width: '100%', padding: '0.32rem 0.5rem', fontSize: '0.76rem' }}
                >
                  {isDefeated ? 'Đấu lại' : isUnlocked ? 'Chiến đấu ⚔️' : 'Chưa mở'}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
        <button type="button" className="btn btn-outline btn-sm" onClick={() => setInBattle(false)}>
          ← Quay lại Map chiến đấu
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          {combo > 0 && (
            <span className="badge badge-green" style={{ background: '#fef3c7', border: '1.5px solid #fcd34d', color: '#b45309' }}>
              <Zap size={12} style={{ marginRight: 3 }} /> Combo x{combo}
            </span>
          )}
          <span style={{ fontSize: '0.86rem', fontWeight: 800, color: '#0369a1' }}>{monster.stage}</span>
        </div>
      </div>

      {/* REAL-TIME RPG BATTLE MAP ARENA */}
      <div
        className={`card ${shakePlayer ? 'battle-shake' : ''} ${timeLeft <= 5 && !defeatedReward && !gameOver ? 'danger-pulse' : ''}`}
        style={{
          background: isEnraged
            ? 'linear-gradient(180deg, #fecdd3 0%, #fee2e2 54%, #fef3c7 54%, #fde68a 100%)'
            : 'linear-gradient(180deg, #bae6fd 0%, #e0f2fe 54%, #d9f99d 54%, #fef3c7 100%)',
          border: timeLeft <= 5 ? '2px solid #ef4444' : '1.5px solid #93c5fd',
          borderRadius: 28,
          padding: '1.5rem',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        {/* 15s Turn Timer + Ultimate Gauge */}
        {!defeatedReward && !gameOver && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.65rem', marginBottom: '1rem' }}>
            <div style={{ background: 'rgba(255,255,255,0.92)', padding: '0.5rem 0.85rem', borderRadius: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: 800, color: timeLeft <= 5 ? '#e11d48' : '#0369a1', marginBottom: 4 }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <Clock size={14} /> {timeLeft <= 5 ? '⚠️ NGUY HIỂM!' : 'Thời gian ra chiêu'}
                </span>
                <span>{timeLeft}s</span>
              </div>
              <div className="progress-bar" style={{ height: 8, background: '#e2e8f0' }}>
                <div
                  className="progress-fill"
                  style={{
                    width: `${timerPct}%`,
                    background: timeLeft <= 5 ? '#ef4444' : 'linear-gradient(90deg, #38bdf8, #8b5cf6)',
                    transition: 'width 0.9s linear'
                  }}
                />
              </div>
            </div>

            <div className={ultCharge >= 100 ? 'ult-glow' : ''} style={{ background: 'rgba(255,255,255,0.92)', padding: '0.5rem 0.85rem', borderRadius: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: 800, color: ultCharge >= 100 ? '#b45309' : '#6d28d9', marginBottom: 4 }}>
                <span>{ultCharge >= 100 ? '🌟 NỘ ĐẦY (x2 SÁT THƯƠNG!)' : '⚡ Thanh Nộ Tuyệt Chiêu'}</span>
                <span>{ultCharge}%</span>
              </div>
              <div className="progress-bar" style={{ height: 8, background: '#e2e8f0' }}>
                <div
                  className="progress-fill"
                  style={{
                    width: `${ultCharge}%`,
                    background: 'linear-gradient(90deg, #fbbf24, #f59e0b)'
                  }}
                />
              </div>
            </div>
          </div>
        )}

        {/* 2D BATTLE MAP FIELD: HERO CAT (LEFT) vs PUDDING MONSTER (RIGHT) WITH TREES & SWEETS */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr auto 1fr',
            alignItems: 'center',
            gap: '0.75rem',
            padding: '1.25rem 0.75rem',
            minHeight: 175,
            position: 'relative'
          }}
        >
          {/* Scenery Trees & Sweets around Battle */}
          <span style={{ position: 'absolute', left: 10, bottom: 8, fontSize: '1.45rem', pointerEvents: 'none', opacity: 0.85 }}>🌳 🧁</span>
          <span style={{ position: 'absolute', right: 12, bottom: 8, fontSize: '1.45rem', pointerEvents: 'none', opacity: 0.85 }}>🍭 🌲</span>
          {/* Left: Hero Cat */}
          <div style={{ textAlign: 'center' }}>
            <div style={{ maxWidth: 150, margin: '0 auto 0.4rem', background: 'rgba(255,255,255,0.9)', padding: '0.35rem 0.6rem', borderRadius: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.74rem', fontWeight: 800, color: '#0369a1' }}>
                <span>Mèo Chiến Binh</span>
                <span>{playerHp}/100</span>
              </div>
              <div className="progress-bar" style={{ height: 7, marginTop: 3 }}>
                <div className="progress-fill" style={{ width: `${playerHpPct}%`, background: '#10b981' }} />
              </div>
            </div>
            <div className={shakePlayer ? 'battle-shake' : 'mascot-float'} style={{ display: 'inline-block' }}>
              <HeroCatSvg />
            </div>
          </div>

          {/* Center: Glowing Skill Beams */}
          <div style={{ minWidth: 90, textAlign: 'center', position: 'relative' }}>
            {heroSkillFx && (
              <div className="skill-beam-right" style={{ fontSize: '2.4rem', filter: 'drop-shadow(0 0 12px #fbbf24)' }}>
                🌟⚡✨
              </div>
            )}
            {monsterAttackFx && (
              <div className="skill-beam-left" style={{ fontSize: '2.4rem', filter: 'drop-shadow(0 0 12px #ef4444)' }}>
                💥🔥
              </div>
            )}
            {!heroSkillFx && !monsterAttackFx && (
              <span style={{ fontSize: '1.5rem', opacity: 0.65 }}>⚔️</span>
            )}
          </div>

          {/* Right: Pudding Monster */}
          <div style={{ textAlign: 'center', position: 'relative' }}>
            {damagePopup && (
              <div
                key={damagePopup.id}
                className="damage-float"
                style={{
                  position: 'absolute',
                  top: -12,
                  left: '50%',
                  transform: 'translateX(-50%)',
                  fontSize: '1.35rem',
                  fontWeight: 900,
                  color: '#e11d48',
                  textShadow: '0 2px 6px #ffffff',
                  zIndex: 6
                }}
              >
                {damagePopup.text}
              </div>
            )}

            <div style={{ maxWidth: 165, margin: '0 auto 0.4rem', background: 'rgba(255,255,255,0.9)', padding: '0.35rem 0.6rem', borderRadius: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.74rem', fontWeight: 800, color: '#991b1b' }}>
                <span>{isEnraged ? '🔥 ' : ''}{monster.name}</span>
                <span>{monsterHp}/{monster.maxHp}</span>
              </div>
              <div className="progress-bar" style={{ height: 7, marginTop: 3 }}>
                <div className="progress-fill" style={{ width: `${monsterHpPct}%`, background: '#ef4444' }} />
              </div>
            </div>

            <div className={shakeMonster ? 'battle-shake' : 'jelly-squish'} style={{ display: 'inline-block' }}>
              {monsterHp === 0 ? (
                <div style={{ fontSize: '3.6rem', lineHeight: 1.2 }}>✨🍮✨</div>
              ) : (
                <PuddingMonsterSvg type={monster.type} />
              )}
            </div>
          </div>
        </div>

        {/* Question / Victory / Game Over Panel */}
        <div
          style={{
            background: 'rgba(255,255,255,0.94)',
            borderRadius: 22,
            padding: '1.25rem',
            textAlign: 'center',
            border: '1.5px solid #ffffff',
            marginBottom: '0.95rem'
          }}
        >
          {gameOver ? (
            <div>
              <h3 style={{ color: '#e11d48', marginBottom: '0.4rem' }}>😿 Mèo Chiến Binh đã hết HP!</h3>
              <p style={{ color: '#475569', fontSize: '0.9rem', marginBottom: '0.9rem' }}>
                Đừng lo, hãy thử lại chặng này để đánh bại {monster.name} nhé!
              </p>
              <button type="button" className="btn btn-primary" onClick={() => startStage(monsterIdx)}>
                <RotateCcw size={15} /> Chơi lại chặng này
              </button>
            </div>
          ) : defeatedReward ? (
            <div className="victory-pop">
              <div style={{ fontSize: '0.88rem', fontWeight: 800, color: '#059669', marginBottom: '0.4rem' }}>
                🎉 ĐÁNH GỤC {monster.name.toUpperCase()}! (+{monster.xpReward} XP) • MỞ KHÓA TỪ MỚI ✨
              </div>
              <div style={{ maxWidth: 500, margin: '0.4rem auto 0', background: '#f5f3ff', border: '1.5px solid #c4b5fd', borderRadius: 16, padding: '0.95rem 1.15rem', textAlign: 'left' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <div>
                    <strong style={{ fontSize: '1.3rem', color: '#4c1d95' }}>{defeatedReward.word}</strong>{' '}
                    <span style={{ fontFamily: 'monospace', color: '#64748b' }}>{defeatedReward.ipa}</span>{' '}
                    <span className="badge badge-purple">{defeatedReward.pos}</span>
                  </div>
                  <button type="button" className="btn btn-outline btn-sm" onClick={() => speakWord(defeatedReward.word)}>
                    <Volume2 size={14} /> Nghe
                  </button>
                </div>
                <div style={{ fontWeight: 700, margin: '0.35rem 0' }}>Nghĩa: {defeatedReward.vi}</div>
                <div style={{ fontSize: '0.85rem', color: '#475569', marginBottom: '0.75rem' }}>Ví dụ: {defeatedReward.example}</div>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <button type="button" className={`btn btn-sm ${savedReward ? 'btn-accent' : 'btn-outline'}`} onClick={handleSaveRewardWord}>
                    <CheckCircle2 size={14} /> {savedReward ? 'Đã lưu từ mới ✓' : 'Lưu vào Từ đã học'}
                  </button>
                  <button type="button" className="btn btn-primary btn-sm" onClick={handleNextMonster}>
                    Chặng tiếp theo <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <>
              <div style={{ fontSize: '1.2rem', fontWeight: 800, color: '#0f172a', marginBottom: 4 }}>
                Từ cần trả lời: &ldquo;{challenge.promptVi}&rdquo;
              </div>
              <div style={{ fontSize: '0.92rem', color: '#64748b', fontFamily: 'monospace', letterSpacing: '0.12em', marginBottom: '0.9rem' }}>
                Gợi ý: {challenge.hint}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.75rem' }}>
                <form onSubmit={handleTypeAttack} style={{ display: 'flex', gap: '0.45rem' }}>
                  <input
                    className="input"
                    placeholder="Điền từ tiếng Anh..."
                    value={typedWord}
                    onChange={(e) => setTypedWord(e.target.value)}
                  />
                  <button type="submit" className="btn btn-primary btn-sm" style={{ whiteSpace: 'nowrap' }}>
                    <Swords size={15} /> Ra chiêu!
                  </button>
                </form>

                <div style={{ display: 'flex', gap: '0.45rem', justifyContent: 'center' }}>
                  <button type="button" className={`btn btn-sm ${listening ? 'btn-accent' : 'btn-primary'}`} onClick={handleVoiceAttack}>
                    <Mic size={15} /> {listening ? 'Đang nghe...' : 'Nói chấm điểm'}
                  </button>
                  <button type="button" className="btn btn-outline btn-sm" onClick={() => speakWord(challenge.targetWord)}>
                    <Volume2 size={14} /> Nghe mẫu
                  </button>
                </div>
              </div>
            </>
          )}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
          <div style={{ fontSize: '0.86rem', fontWeight: 700, color: '#4a3b32' }}>
            <Sparkles size={14} style={{ verticalAlign: 'middle', marginRight: 5, color: '#d97706' }} />
            {battleLog}
          </div>
          {speechResult && (
            <span className={`badge ${speechResult.score >= 60 ? 'badge-green' : 'badge-red'}`}>
              Phát âm: {speechResult.score}% (&ldquo;{speechResult.transcript}&rdquo;)
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
