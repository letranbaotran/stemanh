import React, { useState, useEffect } from 'react';
import { Trophy, Gamepad2, ArrowLeft, Play, Sparkles } from 'lucide-react';
import EnglishGamesPage from './EnglishGamesPage';
import CuteDungeonPage from './CuteDungeonPage';

export default function GamesHubPage({ analytics, onRefreshState, onNavigate, onAskAi, initialMode = null }) {
  const [selectedMode, setSelectedMode] = useState(initialMode); // null | 'english-games' | 'dungeon'

  useEffect(() => {
    if (initialMode) setSelectedMode(initialMode);
  }, [initialMode]);

  if (selectedMode === 'english-games') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        <div>
          <button type="button" className="btn btn-outline btn-sm" onClick={() => setSelectedMode(null)}>
            <ArrowLeft size={14} /> Quay lại màn hình chọn 2 Game
          </button>
        </div>
        <EnglishGamesPage
          analytics={analytics}
          onRefreshState={onRefreshState}
          onNavigate={onNavigate}
        />
      </div>
    );
  }

  if (selectedMode === 'dungeon') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        <div>
          <button type="button" className="btn btn-outline btn-sm" onClick={() => setSelectedMode(null)}>
            <ArrowLeft size={14} /> Quay lại màn hình chọn 2 Game
          </button>
        </div>
        <CuteDungeonPage
          onRefreshState={onRefreshState}
          onAskAi={onAskAi}
        />
      </div>
    );
  }

  // Split 2-Game Selection Screen
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {onNavigate && (
        <div>
          <button type="button" className="btn btn-outline btn-sm" onClick={() => onNavigate('home')}>
            <ArrowLeft size={14} /> Quay lại màn hình chính
          </button>
        </div>
      )}
      <div className="card" style={{ textAlign: 'center', background: 'linear-gradient(135deg, #eff6ff 0%, #fdf2f8 100%)', borderColor: '#bfdbfe' }}>
        <span className="badge badge-blue" style={{ marginBottom: '0.4rem' }}>🎮 GAME-BASED LEARNING</span>
        <h2 style={{ margin: '0.2rem 0 0.35rem', color: '#1e293b' }}>Chọn chế độ Trò chơi Tiếng Anh</h2>
        <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.92rem' }}>
          Chọn 1 trong 2 hệ thống trò chơi bên dưới để vừa giải trí vừa rèn luyện từ vựng, ngữ pháp và phản xạ!
        </p>
      </div>

      <div className="grid-2" style={{ gap: '1.35rem', alignItems: 'stretch' }}>
        {/* GAME OPTION 1: ENGLISH GAMES (8 MINI-GAMES) */}
        <div
          className="card card-interactive"
          onClick={() => setSelectedMode('english-games')}
          style={{
            cursor: 'pointer',
            padding: 0,
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            borderColor: '#93c5fd'
          }}
        >
          <div style={{ background: 'linear-gradient(135deg, #3b82f6 0%, #10b981 100%)', color: '#fff', padding: '2rem 1.5rem', textAlign: 'center' }}>
            <div style={{ fontSize: '3.2rem', lineHeight: 1.1, marginBottom: '0.5rem' }}>🏆</div>
            <h2 style={{ color: '#fff', margin: '0 0 0.25rem' }}>ENGLISH GAMES</h2>
            <div style={{ fontSize: '0.92rem', opacity: 0.94 }}>Game Center • 8 Trò chơi Tương tác</div>
          </div>

          <div style={{ padding: '1.35rem', display: 'flex', flexDirection: 'column', gap: '0.85rem', flex: 1, justifyContent: 'space-between' }}>
            <div>
              <p style={{ margin: '0 0 0.75rem', color: 'var(--text-muted)', fontSize: '0.92rem' }}>
                Hệ thống 8 trò chơi rèn phản xạ nhanh: <strong>Guess the Word, Word Match, Word Scramble, Grammar Challenge, Word Detective, Sentence Builder, Speed Quiz, Listen &amp; Guess</strong>.
              </p>
              <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                <span className="badge badge-blue">Smart Recommendation</span>
                <span className="badge badge-green">High Score &amp; Streak</span>
                <span className="badge badge-amber">5 Huy hiệu</span>
              </div>
            </div>

            <button type="button" className="btn btn-primary" style={{ width: '100%', padding: '0.78rem' }}>
              <Trophy size={17} /> Chọn ENGLISH GAMES <Play size={15} />
            </button>
          </div>
        </div>

        {/* GAME OPTION 2: CUTE ENGLISH DUNGEON 3D RPG */}
        <div
          className="card card-interactive"
          onClick={() => setSelectedMode('dungeon')}
          style={{
            cursor: 'pointer',
            padding: 0,
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            borderColor: '#f9a8d4'
          }}
        >
          <div style={{ background: 'linear-gradient(135deg, #7c3aed 0%, #ec4899 100%)', color: '#fff', padding: '2rem 1.5rem', textAlign: 'center' }}>
            <div style={{ fontSize: '3.2rem', lineHeight: 1.1, marginBottom: '0.5rem' }}>🏰</div>
            <h2 style={{ color: '#fff', margin: '0 0 0.25rem' }}>ENGLISH DUNGEON 3D</h2>
            <div style={{ fontSize: '0.92rem', opacity: 0.94 }}>Cute Fantasy 3D RPG • Khám phá Hầm ngục</div>
          </div>

          <div style={{ padding: '1.35rem', display: 'flex', flexDirection: 'column', gap: '0.85rem', flex: 1, justifyContent: 'space-between' }}>
            <div>
              <p style={{ margin: '0 0 0.75rem', color: 'var(--text-muted)', fontSize: '0.92rem' }}>
                Phiêu lưu hầm ngục 3D với nhân vật Chibi &amp; <strong>Pet Companion</strong>: mở rương kho báu, đấu quái <strong>5 câu</strong> &amp; Boss <strong>10 câu</strong> (đếm ngược hồi hộp, chiêu thức phát sáng, qua màn tự động).
              </p>
              <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                <span className="badge badge-blue">Thế giới 3D</span>
                <span className="badge badge-green">4 Tầng A1–B2</span>
                <span className="badge badge-amber">Pet &amp; Daily Quests</span>
              </div>
            </div>

            <button type="button" className="btn" style={{ width: '100%', padding: '0.78rem', background: 'linear-gradient(135deg, #8b5cf6, #ec4899)', color: '#fff' }}>
              <Gamepad2 size={17} /> Chọn DUNGEON 3D <Sparkles size={15} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

