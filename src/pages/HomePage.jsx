import React, { useState } from 'react';
import {
  Search, GraduationCap, Brain, Sparkles,
  Zap, Compass, CheckCircle2, Target, Check
} from 'lucide-react';
import { VOCABULARY_TOPICS } from '../data/vocabularyData';

const TOPIC_CARD_STYLES = [
  {
    bg: 'linear-gradient(145deg, #a3e635 0%, #65a30d 100%)',
    borderBottom: '#4d7c0f',
    icon: (
      <svg width="54" height="54" viewBox="0 0 64 64" fill="none">
        <circle cx="32" cy="32" r="28" fill="rgba(255,255,255,0.22)" />
        <path d="M12 26L32 16L52 26L32 36L12 26Z" fill="#ffffff" />
        <path d="M20 31V42C20 45 25 48 32 48C39 48 44 45 44 42V31" stroke="#fef08a" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="50" cy="38" r="3" fill="#fde047" />
      </svg>
    )
  },
  {
    bg: 'linear-gradient(145deg, #2dd4bf 0%, #0d9488 100%)',
    borderBottom: '#0f766e',
    icon: (
      <svg width="54" height="54" viewBox="0 0 64 64" fill="none">
        <circle cx="32" cy="32" r="28" fill="rgba(255,255,255,0.22)" />
        <circle cx="32" cy="32" r="18" fill="#bae6fd" />
        <path d="M22 24C26 22 31 25 32 30C33 34 27 38 23 36C19 34 19 26 22 24Z" fill="#4ade80" />
        <path d="M36 22C41 21 46 26 44 33C42 38 36 39 35 34C34 29 33 23 36 22Z" fill="#22c55e" />
      </svg>
    )
  },
  {
    bg: 'linear-gradient(145deg, #fb923c 0%, #ea580c 100%)',
    borderBottom: '#c2410c',
    icon: (
      <svg width="54" height="54" viewBox="0 0 64 64" fill="none">
        <circle cx="32" cy="32" r="28" fill="rgba(255,255,255,0.22)" />
        <rect x="18" y="22" width="28" height="22" rx="7" fill="#ffffff" />
        <circle cx="26" cy="32" r="3.5" fill="#0ea5e9" />
        <circle cx="38" cy="32" r="3.5" fill="#0ea5e9" />
        <path d="M27 39H37" stroke="#f97316" strokeWidth="3" strokeLinecap="round" />
        <line x1="32" y1="15" x2="32" y2="22" stroke="#fef08a" strokeWidth="3" />
        <circle cx="32" cy="14" r="3" fill="#fde047" />
      </svg>
    )
  },
  {
    bg: 'linear-gradient(145deg, #fde047 0%, #eab308 100%)',
    borderBottom: '#ca8a04',
    icon: (
      <svg width="54" height="54" viewBox="0 0 64 64" fill="none">
        <circle cx="32" cy="32" r="28" fill="rgba(255,255,255,0.28)" />
        <path d="M32 48C32 48 16 38 16 26C16 20 20 16 25 16C28 16 31 18 32 20C33 18 36 16 39 16C44 16 48 20 48 26C48 38 32 48 32 48Z" fill="#ffffff" />
        <path d="M26 30H38M32 24V36" stroke="#fb7185" strokeWidth="3.5" strokeLinecap="round" />
      </svg>
    )
  },
  {
    bg: 'linear-gradient(145deg, #38bdf8 0%, #0284c7 100%)',
    borderBottom: '#0369a1',
    icon: (
      <svg width="54" height="54" viewBox="0 0 64 64" fill="none">
        <circle cx="32" cy="32" r="28" fill="rgba(255,255,255,0.22)" />
        <path d="M16 32L32 18L48 32" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="21" y="31" width="22" height="16" rx="3" fill="#ffffff" />
        <rect x="28" y="37" width="8" height="10" rx="1.5" fill="#38bdf8" />
      </svg>
    )
  },
  {
    bg: 'linear-gradient(145deg, #f472b6 0%, #a855f7 100%)',
    borderBottom: '#7e22ce',
    icon: (
      <svg width="54" height="54" viewBox="0 0 64 64" fill="none">
        <circle cx="32" cy="32" r="28" fill="rgba(255,255,255,0.22)" />
        <ellipse cx="32" cy="33" rx="13" ry="15" fill="#fde047" />
        <rect x="26" y="15" width="12" height="4" rx="2" fill="#ffffff" />
        <rect x="26" y="47" width="12" height="4" rx="2" fill="#ffffff" />
        <path d="M24 26H40M24 40H40" stroke="#f43f5e" strokeWidth="2.5" />
      </svg>
    )
  }
];

const ECOSYSTEM_CARDS = [
  { id: 'games', title: 'Games Center (2 Chế độ)', sub: '8 English Games & Dungeon 3D', icon: Zap, bg: 'linear-gradient(135deg, #fdf2f8, #eff6ff)', border: '#f9a8d4', color: '#be185d' },
  { id: 'study', title: 'Study Basic & Adv', sub: '8 Modules chuẩn THPT', icon: GraduationCap, bg: 'linear-gradient(135deg, #ecfdf5, #d1fae5)', border: '#6ee7b7', color: '#047857' },
  { id: 'grammar', title: '14 Chuyên đề Ngữ pháp', sub: 'Lý thuyết + Mini Test', icon: CheckCircle2, bg: 'linear-gradient(135deg, #eff6ff, #dbeafe)', border: '#93c5fd', color: '#1d4ed8' },
  { id: 'ai-assistant', title: 'AI English Assistant', sub: 'Giải thích từng bước', icon: Sparkles, bg: 'linear-gradient(135deg, #fffbeb, #fef3c7)', border: '#fcd34d', color: '#b45309' }
];

export default function HomePage({ onNavigate, onLookupWord, analytics, appState }) {
  const [quickSearch, setQuickSearch] = useState('');

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!quickSearch.trim()) return;
    onLookupWord(quickSearch.trim());
  };

  const ov = analytics?.overview;
  const lessonsDone = ov?.totalCompletedLessons ?? 0;
  const questionsDone = ov?.totalQuestionsAnswered ?? 0;
  const testsDone = ov?.totalTestsTaken ?? 0;
  const wordsLooked = (appState?.lookupHistory || []).length;

  const totalXp = lessonsDone * 50 + questionsDone * 10 + testsDone * 40 + wordsLooked * 5;
  const currentLevel = Math.max(1, Math.floor(totalXp / 100) + 1);
  const xpInLevel = totalXp % 100;
  const levelTitles = ['Seedling', 'Explorer', 'Navigator', 'Scholar', 'STEM Master'];
  const levelTitle = levelTitles[Math.min(levelTitles.length - 1, currentLevel - 1)];

  const goalStudyDone = lessonsDone >= 1;
  const goalVocabDone = wordsLooked >= 3;
  const goalQuizDone = testsDone >= 1 || questionsDone >= 5;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.35rem' }}>
      {/* Hero Gamified Island Map + Cute Owl Greeting */}
      <section
        style={{
          borderRadius: '30px',
          overflow: 'hidden',
          border: '3px solid #ffffff',
          boxShadow: '0 20px 44px rgba(56, 189, 248, 0.28)',
          background: 'linear-gradient(180deg, #e0f2fe 0%, #bae6fd 32%, #7dd3fc 58%, #38bdf8 80%, #0ea5e9 100%)',
          position: 'relative',
          padding: '1.25rem 1.5rem 1.5rem'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '0.65rem' }}>
          <span className="badge" style={{ background: 'rgba(255,255,255,0.96)', color: '#0369a1', fontSize: '0.84rem', boxShadow: '0 4px 10px rgba(15,23,42,0.08)' }}>
            🐱 Mochi’s Smart Learning Island
          </span>
          <span
            className="badge"
            style={{
              background: 'linear-gradient(135deg, #ffffff, #fefce8)',
              color: '#1e293b',
              fontSize: '0.92rem',
              padding: '0.4rem 1.2rem',
              border: '2px solid #fde68a',
              boxShadow: '0 6px 14px rgba(245, 158, 11, 0.18)'
            }}
          >
            ⭐ Level {currentLevel}: {levelTitle} • {totalXp} XP
          </span>
          <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn btn-sm"
              style={{ background: 'linear-gradient(135deg, #f472b6, #a855f7)', color: '#fff', borderBottom: '3px solid #7e22ce' }}
              onClick={() => onNavigate('games')}
            >
              🎮 PLAY NOW
            </button>
            <button
              type="button"
              className="btn btn-sm"
              style={{ background: '#ffffff', color: '#0369a1', borderBottom: '3px solid #bae6fd' }}
              onClick={() => onNavigate('study')}
            >
              CONTINUE ADVENTURE →
            </button>
          </div>
        </div>

        {/* Rich Illustrated Island Path + Cute Waving Owl */}
        <div style={{ width: '100%', overflow: 'hidden', borderRadius: '22px' }}>
          <svg viewBox="0 0 900 205" style={{ width: '100%', height: 'auto', display: 'block' }} aria-label="Adventure Learning Map">
            <defs>
              <linearGradient id="oceanGrad2" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#0284c7" stopOpacity="0.78" />
              </linearGradient>
              <radialGradient id="sunGrad2" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#fef9c3" />
                <stop offset="100%" stopColor="#fbbf24" />
              </radialGradient>
            </defs>

            {/* Sun & Twinkling Stars */}
            <circle cx="835" cy="36" r="26" fill="rgba(254, 240, 138, 0.4)" />
            <circle cx="835" cy="36" r="17" fill="url(#sunGrad2)" />
            <circle className="sparkle-twinkle" cx="250" cy="24" r="3" fill="#ffffff" />
            <circle className="sparkle-twinkle" cx="555" cy="22" r="3.5" fill="#fef08a" />
            <circle className="sparkle-twinkle" cx="760" cy="28" r="2.5" fill="#ffffff" />

            {/* Fluffy Clouds */}
            <g fill="rgba(255,255,255,0.92)">
              <ellipse cx="120" cy="38" rx="44" ry="15" />
              <ellipse cx="150" cy="31" rx="28" ry="14" />
              <ellipse cx="430" cy="28" rx="38" ry="12" opacity="0.8" />
              <ellipse cx="670" cy="36" rx="48" ry="14" />
              <ellipse cx="705" cy="30" rx="28" ry="12" />
            </g>

            {/* Ocean */}
            <rect x="0" y="102" width="900" height="103" fill="url(#oceanGrad2)" rx="18" />
            <path d="M30 162 Q 100 150 170 162 T 310 162 T 450 162 T 590 162 T 730 162 T 870 162" stroke="rgba(255,255,255,0.4)" strokeWidth="3" fill="none" />
            <path d="M60 184 Q 140 174 220 184 T 380 184 T 540 184 T 700 184 T 860 184" stroke="rgba(255,255,255,0.22)" strokeWidth="2.5" fill="none" />

            {/* Cute Little Sailboat */}
            <g className="boat-bob" transform="translate(335, 82)">
              <path d="M4 22 H34 L28 30 H10 Z" fill="#fb7185" />
              <path d="M18 4 L18 21 L32 21 Z" fill="#ffffff" />
              <path d="M16 8 L16 21 L7 21 Z" fill="#fde047" />
            </g>

            {/* Dashed Adventure Path */}
            <path
              d="M 110 122 Q 200 156 290 134 T 460 116 T 625 134 T 785 114"
              stroke="#ffffff"
              strokeWidth="5"
              strokeDasharray="10 10"
              fill="none"
              strokeLinecap="round"
            />

            {/* Island 1 (Start + Medal) */}
            <ellipse cx="110" cy="134" rx="68" ry="22" fill="#fde68a" />
            <ellipse cx="110" cy="126" rx="56" ry="17" fill="#4ade80" />
            <circle cx="80" cy="126" r="3.5" fill="#f472b6" />
            <circle cx="140" cy="128" r="3.5" fill="#fef08a" />
            <circle cx="110" cy="84" r="27" fill="#fbbf24" stroke="#ffffff" strokeWidth="4" />
            <path d="M98 104 L92 122 L106 114 L110 122 L114 114 L128 122 L122 104" fill="#f97316" />
            <path d="M100 92 L110 74 L120 92 Z" fill="#b45309" />

            {/* Island 2 */}
            <ellipse cx="290" cy="144" rx="52" ry="18" fill="#fde68a" />
            <ellipse cx="290" cy="136" rx="42" ry="13" fill="#4ade80" />
            <circle cx="290" cy="134" r="7" fill="#86efac" />

            {/* Island 3 (Cute Waving Owl Mascot + Speech Bubble!) */}
            <ellipse cx="460" cy="124" rx="66" ry="22" fill="rgba(255,255,255,0.35)" />
            <ellipse cx="460" cy="124" rx="58" ry="20" fill="#fde68a" />
            <ellipse cx="460" cy="116" rx="47" ry="14" fill="#22c55e" />

            {/* Cute Kitty Cat on Island 3 */}
            <g className="mascot-float" transform="translate(428, 42)">
              {/* Speech bubble */}
              <rect x="48" y="-12" width="114" height="24" rx="12" fill="#ffffff" />
              <text x="105" y="4" textAnchor="middle" fontSize="11" fontWeight="800" fill="#db2777">Meow! Cùng học! ✨</text>
              {/* Cat Ears */}
              <path d="M13 30 L17 12 L28 24 Z" fill="#ffffff" stroke="#fbcfe8" strokeWidth="2" />
              <path d="M51 30 L47 12 L36 24 Z" fill="#ffffff" stroke="#fbcfe8" strokeWidth="2" />
              <path d="M16 27 L19 16 L25 24 Z" fill="#f9a8d4" />
              <path d="M48 27 L45 16 L39 24 Z" fill="#f9a8d4" />
              {/* Cat Body & Head */}
              <ellipse cx="32" cy="48" rx="20" ry="19" fill="#ffffff" stroke="#fbcfe8" strokeWidth="2" />
              <ellipse cx="32" cy="36" rx="21" ry="17" fill="#ffffff" stroke="#fbcfe8" strokeWidth="2" />
              {/* Rosy Cheeks */}
              <circle cx="17" cy="40" r="3.8" fill="#fbcfe8" />
              <circle cx="47" cy="40" r="3.8" fill="#fbcfe8" />
              {/* Big Cute Eyes */}
              <circle cx="24" cy="35" r="4.2" fill="#1e293b" />
              <circle cx="40" cy="35" r="4.2" fill="#1e293b" />
              <circle cx="22.5" cy="33.5" r="1.5" fill="#ffffff" />
              <circle cx="38.5" cy="33.5" r="1.5" fill="#ffffff" />
              {/* Pink Nose & Whiskers */}
              <ellipse cx="32" cy="39" rx="2.5" ry="1.8" fill="#f472b6" />
              <path d="M29 42 Q32 45 35 42" stroke="#64748b" strokeWidth="1.5" fill="none" strokeLinecap="round" />
              <line x1="10" y1="36" x2="18" y2="38" stroke="#cbd5e1" strokeWidth="1.4" />
              <line x1="10" y1="41" x2="18" y2="41" stroke="#cbd5e1" strokeWidth="1.4" />
              <line x1="54" y1="36" x2="46" y2="38" stroke="#cbd5e1" strokeWidth="1.4" />
              <line x1="54" y1="41" x2="46" y2="41" stroke="#cbd5e1" strokeWidth="1.4" />
              {/* Cute Collar & Gold Bell */}
              <path d="M20 51 Q32 55 44 51" stroke="#f472b6" strokeWidth="3.5" fill="none" strokeLinecap="round" />
              <circle cx="32" cy="55" r="3.5" fill="#fbbf24" />
            </g>

            {/* Island 4 */}
            <ellipse cx="625" cy="142" rx="52" ry="18" fill="#fde68a" />
            <ellipse cx="625" cy="134" rx="41" ry="13" fill="#4ade80" />
            <path d="M609 134 L620 118 L633 124 L641 134 Z" fill="#94a3b8" />

            {/* Island 5 (Palm Trees) */}
            <ellipse cx="785" cy="122" rx="64" ry="20" fill="#fde68a" />
            <ellipse cx="785" cy="114" rx="52" ry="14" fill="#4ade80" />
            <path d="M775 112 Q770 88 762 72" stroke="#92400e" strokeWidth="5" fill="none" />
            <path d="M762 72 Q742 66 734 78 Q750 76 762 72 Z" fill="#16a34a" />
            <path d="M762 72 Q782 62 792 74 Q776 76 762 72 Z" fill="#22c55e" />
            <path d="M798 112 Q802 92 808 80" stroke="#92400e" strokeWidth="4" fill="none" />
            <path d="M808 80 Q825 76 832 86 Q818 86 808 80 Z" fill="#16a34a" />
            <path d="M808 80 Q790 72 782 82 Q796 84 808 80 Z" fill="#22c55e" />
          </svg>
        </div>

        <form
          onSubmit={handleSearchSubmit}
          style={{
            display: 'flex',
            gap: '0.5rem',
            maxWidth: '640px',
            margin: '0.85rem auto 0',
            background: 'rgba(255,255,255,0.98)',
            padding: '0.45rem',
            borderRadius: '999px',
            boxShadow: '0 10px 26px rgba(15,23,42,0.14)',
            border: '2px solid rgba(255,255,255,0.9)'
          }}
        >
          <input
            className="input"
            style={{ border: 'none', boxShadow: 'none', background: 'transparent', borderRadius: '999px' }}
            placeholder="Tra cứu nhanh từ vựng (vd: success, sustainable, educate)..."
            value={quickSearch}
            onChange={(e) => setQuickSearch(e.target.value)}
          />
          <button type="submit" className="btn btn-primary">
            <Search size={16} /> Tra cứu
          </button>
        </form>
      </section>

      {/* Main Gamified Grid */}
      <section className="grid-2" style={{ gridTemplateColumns: '1.65fr 1fr', alignItems: 'stretch' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
          {/* Daily Goals */}
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
              <h3 style={{ margin: 0 }}>🎯 Daily Goals (Nhiệm vụ hôm nay)</h3>
              <button className="btn btn-outline btn-sm" onClick={() => onNavigate('analytics')}>
                Xem Analytics →
              </button>
            </div>

            <div className="grid-3" style={{ gap: '0.75rem' }}>
              {[
                { done: goalStudyDone, title: 'Hoàn thành 1 bài Study', xp: '+50 XP', sub: `${lessonsDone} bài`, target: 'study' },
                { done: goalVocabDone, title: 'Tra 3+ từ vựng mới', xp: '+15 XP', sub: `${wordsLooked} từ`, target: 'vocabulary' },
                { done: goalQuizDone, title: 'Làm 1 Quick Test', xp: '+40 XP', sub: `${testsDone} bài`, target: 'quick-test' }
              ].map((g) => (
                <div
                  key={g.title}
                  onClick={() => onNavigate(g.target)}
                  style={{
                    display: 'flex', flexDirection: 'column', gap: '0.4rem', padding: '0.8rem',
                    borderRadius: 18, background: g.done ? 'linear-gradient(135deg, #dcfce7, #ecfdf5)' : '#f8fafc',
                    border: `2px solid ${g.done ? '#86efac' : '#e2e8f0'}`, cursor: 'pointer',
                    transition: 'transform 0.16s ease'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{
                      width: 28, height: 28, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                      background: g.done ? '#22c55e' : '#cbd5e1', color: '#fff'
                    }}>
                      <Check size={15} />
                    </span>
                    <span className="badge badge-amber" style={{ fontSize: '0.72rem' }}>{g.xp}</span>
                  </div>
                  <div style={{ fontSize: '0.86rem', fontWeight: 800 }}>
                    {g.title}
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 700 }}>{g.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Glossy Illustrated Vocabulary Cards */}
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
              <h3 style={{ margin: 0 }}>📚 Vocabulary Cards</h3>
              <button className="btn btn-outline btn-sm" onClick={() => onNavigate('vocabulary')}>
                Xem tất cả 9 chủ đề →
              </button>
            </div>
            <div className="grid-3" style={{ gap: '0.85rem' }}>
              {VOCABULARY_TOPICS.slice(0, 6).map((topic, idx) => {
                const st = TOPIC_CARD_STYLES[idx % TOPIC_CARD_STYLES.length];
                return (
                  <div
                    key={topic.id}
                    onClick={() => onNavigate('vocabulary')}
                    style={{
                      background: st.bg,
                      borderRadius: '22px',
                      padding: '1.1rem 0.85rem',
                      color: '#fff',
                      cursor: 'pointer',
                      textAlign: 'center',
                      borderBottom: `5px solid ${st.borderBottom}`,
                      boxShadow: '0 10px 22px rgba(15,23,42,0.12)',
                      transition: 'transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1)'
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-5px) scale(1.03)'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.transform = 'none'; }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '0.45rem' }}>{st.icon}</div>
                    <div style={{ fontWeight: 800, fontSize: '1.05rem', textShadow: '0 1px 4px rgba(0,0,0,0.15)' }}>{topic.name}</div>
                    <div style={{ fontSize: '0.78rem', opacity: 0.95, fontWeight: 700 }}>{topic.viName}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: LEVEL UP / Badge Card */}
        <div
          className="card"
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            textAlign: 'center',
            background: 'linear-gradient(180deg, #ffffff 0%, #fefce8 55%, #f0f9ff 100%)',
            borderColor: '#fde68a',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          <div style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
            <span className="badge badge-amber">✨ Thành tích thật</span>
            {appState?.dungeon?.character && (
              <span className="badge badge-blue">
                🪙 {appState.dungeon.character.gold ?? 0} • 💎 {appState.dungeon.character.gems ?? 0}
              </span>
            )}
            <span className="badge badge-green">
              {ov?.overallAccuracy !== null && ov?.overallAccuracy !== undefined ? `${ov.overallAccuracy}% chính xác` : 'Sẵn sàng'}
            </span>
          </div>

          <div className="mascot-float" style={{ margin: '0.5rem 0' }}>
            <svg width="144" height="144" viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Achievement Medal">
              <circle cx="70" cy="64" r="52" fill="rgba(254, 240, 138, 0.35)" />
              <circle className="sparkle-twinkle" cx="24" cy="36" r="4" fill="#fb7185" />
              <circle className="sparkle-twinkle" cx="116" cy="30" r="4" fill="#34d399" />
              <circle className="sparkle-twinkle" cx="20" cy="88" r="3.5" fill="#38bdf8" />
              <circle className="sparkle-twinkle" cx="122" cy="84" r="4" fill="#fbbf24" />
              <rect x="34" y="18" width="7" height="7" rx="2" transform="rotate(25 34 18)" fill="#a78bfa" />
              <rect x="104" y="54" width="6" height="6" rx="2" transform="rotate(-20 104 54)" fill="#fb7185" />

              <path d="M52 84 L40 124 L58 112 L70 124 L70 84 Z" fill="#f97316" />
              <path d="M88 84 L100 124 L82 112 L70 124 L70 84 Z" fill="#ea580c" />

              <circle cx="70" cy="60" r="38" fill="#fbbf24" stroke="#ffffff" strokeWidth="5" />
              <circle cx="70" cy="60" r="28" fill="#f59e0b" />
              <path d="M55 72 L70 44 L85 72 Z" fill="#fef3c7" />
              <path d="M63 72 L74 53 L85 72 Z" fill="#fde68a" />
            </svg>
          </div>

          <div style={{ width: '100%' }}>
            <h2 style={{ margin: '0 0 0.25rem', fontSize: '1.55rem', color: '#1e293b' }}>
              LEVEL {currentLevel}: {levelTitle.toUpperCase()}!
            </h2>
            <p style={{ margin: '0 0 0.7rem', fontSize: '0.88rem', color: 'var(--text-muted)' }}>
              <strong>{totalXp} XP</strong> • {lessonsDone} bài học • {questionsDone} câu • {testsDone} bài test
            </p>
            <div style={{ marginBottom: '0.9rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.76rem', color: 'var(--text-muted)', marginBottom: 4 }}>
                <span>Lên Level {currentLevel + 1}</span>
                <strong>{xpInLevel}/100 XP</strong>
              </div>
              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${xpInLevel}%` }} />
              </div>
            </div>
          </div>

          <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
            <button type="button" className="btn btn-primary" style={{ width: '100%' }} onClick={() => onNavigate('quick-test')}>
              <Zap size={16} /> Làm Quick Test nhận XP
            </button>
            <button type="button" className="btn btn-accent btn-sm" style={{ width: '100%' }} onClick={() => onNavigate('smart-review')}>
              <Target size={15} /> Smart Review lỗ hổng kiến thức
            </button>
          </div>
        </div>
      </section>

      {/* Colorful Ecosystem Quick Cards */}
      <section className="card">
        <h3 style={{ marginBottom: '0.95rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Compass size={19} color="var(--primary)" /> Khám phá hệ sinh thái STEM ENGLISH
        </h3>

        <div className="grid-4" style={{ gap: '0.85rem' }}>
          {ECOSYSTEM_CARDS.map((c) => {
            const Icon = c.icon;
            return (
              <div
                key={c.id}
                onClick={() => onNavigate(c.id)}
                style={{
                  background: c.bg,
                  border: `2px solid ${c.border}`,
                  borderRadius: '18px',
                  padding: '1rem',
                  cursor: 'pointer',
                  transition: 'transform 0.18s cubic-bezier(0.34, 1.56, 0.64, 1)'
                }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-3px)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = 'none'; }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', color: c.color, fontWeight: 800, marginBottom: '0.25rem' }}>
                  <Icon size={19} />
                  <span>{c.title}</span>
                </div>
                <div style={{ fontSize: '0.82rem', color: c.dark ? '#cbd5e1' : 'var(--text-muted)', fontWeight: 600 }}>{c.sub} →</div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
