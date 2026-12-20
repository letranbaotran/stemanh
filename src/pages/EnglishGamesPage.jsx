import React, { useState, useEffect, useMemo } from 'react';
import { Gamepad2, Trophy, History, Sparkles, Play, Brain } from 'lucide-react';
import { GAMES_CATALOG, GAME_ACHIEVEMENTS } from '../data/englishGamesData';
import EnglishGameRunner from '../components/EnglishGameRunner';
import { api } from '../services/api';

export default function EnglishGamesPage({ analytics, onRefreshState, onNavigate }) {
  const [gamesState, setGamesState] = useState({ highScores: {}, xp: 0, achievements: [], history: [] });
  const [categoryFilter, setCategoryFilter] = useState('all'); // 'all' | 'vocabulary' | 'grammar'
  const [activeGame, setActiveGame] = useState(null);
  const [lastXpToast, setLastXpToast] = useState('');

  const loadGamesState = async () => {
    try {
      const res = await api.getGamesState();
      if (res?.games) setGamesState(res.games);
    } catch (e) {
      console.error('Failed to load games state:', e);
    }
  };

  useEffect(() => {
    loadGamesState();
  }, []);

  // Smart Game Recommendation connected to real Learning Analytics
  const smartRecommendations = useMemo(() => {
    const gaps = analytics?.knowledgeGaps;
    if (!gaps?.hasEnoughData || !gaps.weakTags?.length) {
      return {
        hasData: false,
        reason: 'Chưa có đủ dữ liệu lỗ hổng kiến thức. Hãy thử Guess the Word hoặc Grammar Challenge để hệ thống thu thập dữ liệu và đề xuất trò chơi phù hợp!',
        games: [GAMES_CATALOG[0], GAMES_CATALOG[3]]
      };
    }

    const weakNames = gaps.weakTags.map((t) => t.tag.toLowerCase());
    const recIds = new Set();
    const reasons = [];

    if (weakNames.some((t) => t.includes('vocab') || t.includes('word'))) {
      recIds.add('word-match');
      recIds.add('guess-the-word');
      reasons.push('từ vựng');
    }
    if (weakNames.some((t) => t.includes('tense') || t.includes('prep') || t.includes('passive') || t.includes('cond') || t.includes('relative') || t.includes('grammar'))) {
      recIds.add('grammar-challenge');
      recIds.add('sentence-builder');
      reasons.push('ngữ pháp');
    }
    if (weakNames.some((t) => t.includes('spell') || t.includes('form'))) {
      recIds.add('word-scramble');
      reasons.push('chính tả / từ loại');
    }
    if (weakNames.some((t) => t.includes('listen'))) {
      recIds.add('listen-guess');
      reasons.push('kỹ năng nghe');
    }

    if (recIds.size === 0) {
      recIds.add('speed-quiz');
      recIds.add('word-detective');
    }

    return {
      hasData: true,
      reason: reasons.length
        ? `Dựa trên Learning Analytics, bạn cần củng cố: ${reasons.join(', ')}. Đề xuất các trò chơi sau:`
        : 'Đề xuất các trò chơi rèn phản xạ tổng hợp dựa trên tiến độ hiện tại:',
      games: GAMES_CATALOG.filter((g) => recIds.has(g.id))
    };
  }, [analytics]);

  const filteredGames = GAMES_CATALOG.filter((g) => categoryFilter === 'all' || g.category === categoryFilter);

  if (activeGame) {
    return (
      <EnglishGameRunner
        game={activeGame}
        onExit={() => {
          setActiveGame(null);
          loadGamesState();
        }}
        onRecordAttempt={async (attempts) => {
          await api.recordAttempts(attempts);
          onRefreshState?.();
        }}
        onCompleteGame={async (payload) => {
          const res = await api.submitGameResult(payload);
          if (res?.games) setGamesState(res.games);
          if (res?.earnedXp) {
            setLastXpToast(`🎉 +${res.earnedXp} Game XP đã được lưu!`);
            setTimeout(() => setLastXpToast(''), 4000);
          }
          onRefreshState?.();
        }}
      />
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {/* Header */}
      <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', background: 'linear-gradient(135deg, #eff6ff 0%, #f0fdf4 100%)' }}>
        <div>
          <h2 style={{ marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#1d4ed8' }}>
            <Gamepad2 size={24} /> ENGLISH GAMES – GAME CENTER
          </h2>
          <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)' }}>
            8 trò chơi tương tác học Từ vựng, Ngữ pháp &amp; Nghe hiểu — kết nối trực tiếp với Learning Analytics &amp; Smart Review.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <span className="badge badge-amber">⭐ Game XP: {gamesState.xp || 0}</span>
          <span className="badge badge-green">🏅 Huy hiệu: {(gamesState.achievements || []).length}/{GAME_ACHIEVEMENTS.length}</span>
        </div>
      </div>

      {lastXpToast && <div className="alert alert-success" style={{ fontWeight: 700 }}>{lastXpToast}</div>}

      {/* Smart Game Recommendation */}
      <div className="card" style={{ borderLeft: '5px solid #3b82f6' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.6rem' }}>
          <h3 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '0.45rem', color: 'var(--primary)' }}>
            <Brain size={19} /> Smart Game Recommendation
          </h3>
          <div style={{ display: 'flex', gap: '0.4rem' }}>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => onNavigate('analytics')}>Learning Analytics</button>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => onNavigate('smart-review')}>Smart Review</button>
          </div>
        </div>
        <p style={{ margin: '0 0 0.75rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>{smartRecommendations.reason}</p>
        <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
          {smartRecommendations.games.map((g) => (
            <button key={g.id} type="button" className="btn btn-primary btn-sm" onClick={() => setActiveGame(g)}>
              <Play size={14} /> Chơi ngay: {g.emoji} {g.title}
            </button>
          ))}
        </div>
      </div>

      {/* Category Filter */}
      <div className="tabs" style={{ marginBottom: 0 }}>
        <button className={`tab-btn ${categoryFilter === 'all' ? 'active' : ''}`} onClick={() => setCategoryFilter('all')}>
          Tất cả trò chơi ({GAMES_CATALOG.length})
        </button>
        <button className={`tab-btn ${categoryFilter === 'vocabulary' ? 'active' : ''}`} onClick={() => setCategoryFilter('vocabulary')}>
          Vocabulary Games
        </button>
        <button className={`tab-btn ${categoryFilter === 'grammar' ? 'active' : ''}`} onClick={() => setCategoryFilter('grammar')}>
          Grammar Games
        </button>
      </div>

      {/* 8 Game Cards */}
      <div className="grid-4">
        {filteredGames.map((g) => {
          const best = gamesState.highScores?.[g.id] || 0;
          const diffBadge = g.difficulty === 'Easy' ? 'badge-green' : g.difficulty === 'Medium' ? 'badge-amber' : 'badge-red';
          return (
            <div key={g.id} className="card card-interactive" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 0, overflow: 'hidden' }}>
              <div style={{ background: g.color, color: '#fff', padding: '1.1rem', textAlign: 'center' }}>
                <div style={{ fontSize: '2.5rem', lineHeight: 1.1 }}>{g.emoji}</div>
                <h3 style={{ color: '#fff', margin: '0.4rem 0 0.1rem', fontSize: '1.08rem' }}>{g.title}</h3>
                <div style={{ fontSize: '0.78rem', opacity: 0.92 }}>{g.viTitle}</div>
              </div>

              <div style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.65rem', flex: 1, justifyContent: 'space-between' }}>
                <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-muted)' }}>{g.description}</p>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.6rem' }}>
                    <span className={`badge ${diffBadge}`}>{g.difficulty}</span>
                    <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--primary)' }}>🏆 Best: {best}</span>
                  </div>
                  <button type="button" className="btn btn-primary btn-sm" style={{ width: '100%' }} onClick={() => setActiveGame(g)}>
                    <Play size={14} /> PLAY NOW
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Achievements & History */}
      <div className="grid-2">
        <div className="card">
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            <Trophy size={19} color="#f59e0b" /> Huy hiệu thành tích (Achievements)
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {GAME_ACHIEVEMENTS.map((a) => {
              const unlocked = (gamesState.achievements || []).includes(a.id);
              return (
                <div key={a.id} className={`alert ${unlocked ? 'alert-success' : 'alert-info'}`} style={{ opacity: unlocked ? 1 : 0.65 }}>
                  <strong>{unlocked ? '✅ ' : '🔒 '}{a.emoji} {a.title}</strong> — {a.desc}
                </div>
              );
            })}
          </div>
        </div>

        <div className="card">
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            <History size={19} color="var(--primary)" /> Lịch sử chơi gần đây
          </h3>
          {(gamesState.history || []).length === 0 ? (
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Chưa có lượt chơi nào. Chọn một trò chơi ở trên và bấm PLAY NOW!</p>
          ) : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Trò chơi</th>
                    <th>Điểm</th>
                    <th>Đúng</th>
                    <th>Streak</th>
                  </tr>
                </thead>
                <tbody>
                  {gamesState.history.slice(0, 8).map((h) => (
                    <tr key={h.id}>
                      <td><strong>{h.gameTitle}</strong></td>
                      <td><strong style={{ color: 'var(--primary)' }}>{h.score}</strong></td>
                      <td>{h.correctCount}/{h.totalCount}</td>
                      <td>🔥 {h.maxStreak}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Cross-links to Ecosystem */}
      <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
        <span style={{ fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
          <Sparkles size={16} color="var(--primary)" /> Ôn tập kiến thức nền tảng:
        </span>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <button type="button" className="btn btn-outline btn-sm" onClick={() => onNavigate('vocabulary')}>Vocabulary</button>
          <button type="button" className="btn btn-outline btn-sm" onClick={() => onNavigate('grammar')}>Grammar</button>
          <button type="button" className="btn btn-outline btn-sm" onClick={() => onNavigate('study')}>Study Basic/Adv</button>
        </div>
      </div>
    </div>
  );
}

