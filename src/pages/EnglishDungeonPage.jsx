import React, { useState } from 'react';
import {
  Shield,
  Lock,
  CheckCircle2,
  Award,
  Sparkles,
  ArrowRight,
  RotateCcw,
  Trophy,
  Compass
} from 'lucide-react';
import { DUNGEON_ROOMS, DUNGEON_ACHIEVEMENTS } from '../data/englishDungeonData';
import CatBuddy from '../components/CatBuddy';
import GameMusicPlayer from '../components/GameMusicPlayer';
import MonsterBattleArena from '../components/MonsterBattleArena';
import CuteDungeonPage from './CuteDungeonPage';
import EnglishGamesPage from './EnglishGamesPage';
import { api } from '../services/api';

const MISSION_TYPE_BADGES = {
  guess: 'Đoán từ',
  match: 'Ghép từ',
  complete: 'Hoàn thành câu',
  choice: 'Chọn đáp án',
  grammar: 'Thử thách ngữ pháp'
};

export default function EnglishDungeonPage({ onRefreshState }) {
  const [progress, setProgress] = useState(() => api.getEnglishDungeonProgress());
  const [gameMode, setGameMode] = useState('battle'); // 'battle' | 'rooms'
  const [activeRoomId, setActiveRoomId] = useState(null);
  const [missionIdx, setMissionIdx] = useState(0);

  // Mission interaction states
  const [textInput, setTextInput] = useState('');
  const [selectedOption, setSelectedOption] = useState(null);
  const [selectedEn, setSelectedEn] = useState(null);
  const [matchedPairs, setMatchedPairs] = useState([]); // array of en words matched
  const [feedback, setFeedback] = useState(null); // { ok: boolean, msg: string }
  const [missionCleared, setMissionCleared] = useState(false);
  const [victoryInfo, setVictoryInfo] = useState(null); // { roomTitle, earnedXp, nextRoom }

  const activeRoom = DUNGEON_ROOMS.find((r) => r.id === activeRoomId) || null;
  const activeMission = activeRoom ? activeRoom.missions[missionIdx] : null;

  const xp = progress.xp || 0;
  const level = Math.max(1, Math.floor(xp / 100) + 1);
  const xpInLevel = xp % 100;
  const unlockedSet = new Set(progress.unlockedRooms || ['room-school']);
  const completedSet = new Set(progress.completedRooms || []);
  const achievementsSet = new Set(progress.achievements || []);

  const resetMissionUI = () => {
    setTextInput('');
    setSelectedOption(null);
    setSelectedEn(null);
    setMatchedPairs([]);
    setFeedback(null);
    setMissionCleared(false);
  };

  const enterRoom = (room) => {
    if (!unlockedSet.has(room.id)) return;
    setActiveRoomId(room.id);
    setMissionIdx(0);
    resetMissionUI();
  };

  const handleCheckTextMission = (e) => {
    e.preventDefault();
    if (!activeMission || missionCleared) return;
    const ok = textInput.trim().toLowerCase() === activeMission.answer.toLowerCase();
    if (ok) {
      setFeedback({ ok: true, msg: `Chính xác! ${activeMission.explanation}` });
      setMissionCleared(true);
    } else {
      setFeedback({ ok: false, msg: `Chưa đúng rồi, hãy thử lại nhé! Gợi ý: ${activeMission.hint}` });
    }
  };

  const handleChooseOption = (idx) => {
    if (!activeMission || missionCleared) return;
    setSelectedOption(idx);
    const ok = idx === activeMission.correctIndex;
    if (ok) {
      setFeedback({ ok: true, msg: `Tuyệt vời! ${activeMission.explanation}` });
      setMissionCleared(true);
    } else {
      setFeedback({ ok: false, msg: 'Chưa chính xác, hãy chọn lại đáp án khác!' });
    }
  };

  const handleMatchClick = (side, value) => {
    if (!activeMission || missionCleared) return;
    if (side === 'en') {
      if (matchedPairs.includes(value)) return;
      setSelectedEn(value);
      setFeedback(null);
      return;
    }
    // side === 'vi'
    if (!selectedEn) {
      setFeedback({ ok: false, msg: 'Hãy chọn một từ tiếng Anh bên trái trước.' });
      return;
    }
    const pair = activeMission.pairs.find((p) => p.en === selectedEn);
    if (pair && pair.vi === value) {
      const nextMatched = [...matchedPairs, selectedEn];
      setMatchedPairs(nextMatched);
      setSelectedEn(null);
      setFeedback({ ok: true, msg: `Khớp chính xác: ${pair.en} = ${pair.vi}` });
      if (nextMatched.length === activeMission.pairs.length) {
        setMissionCleared(true);
      }
    } else {
      setFeedback({ ok: false, msg: 'Cặp này chưa khớp, hãy thử lại!' });
      setSelectedEn(null);
    }
  };

  const handleNextMissionOrCompleteRoom = async () => {
    if (!activeRoom) return;
    if (missionIdx < activeRoom.missions.length - 1) {
      setMissionIdx((i) => i + 1);
      resetMissionUI();
      return;
    }

    // Complete the room!
    const alreadyDone = completedSet.has(activeRoom.id);
    const nextCompleted = alreadyDone
      ? [...completedSet]
      : [...completedSet, activeRoom.id];

    const nextRoom = DUNGEON_ROOMS.find((r) => r.order === activeRoom.order + 1);
    const nextUnlocked = nextRoom && !unlockedSet.has(nextRoom.id)
      ? [...unlockedSet, nextRoom.id]
      : [...unlockedSet];

    const earnedXp = alreadyDone ? 20 : activeRoom.xpReward;
    const nextXp = xp + earnedXp;
    const nextLevel = Math.max(1, Math.floor(nextXp / 100) + 1);

    const nextAchievements = new Set(achievementsSet);
    if (nextCompleted.length >= 1) nextAchievements.add('ach-first-room');
    if (nextXp >= 200) nextAchievements.add('ach-scholar');
    if (nextCompleted.length >= 3) nextAchievements.add('ach-explorer');
    if (nextCompleted.length >= DUNGEON_ROOMS.length) nextAchievements.add('ach-master');

    const updated = {
      ...progress,
      xp: nextXp,
      level: nextLevel,
      unlockedRooms: nextUnlocked,
      completedRooms: nextCompleted,
      achievements: [...nextAchievements]
    };

    setProgress(updated);
    await api.saveEnglishDungeonProgress(updated);
    if (onRefreshState) onRefreshState();

    setVictoryInfo({
      roomTitle: activeRoom.title,
      earnedXp,
      nextRoom: nextRoom || null
    });
    setActiveRoomId(null);
    resetMissionUI();
  };

  const handleResetDungeon = async () => {
    const fresh = {
      xp: 0,
      level: 1,
      unlockedRooms: ['room-school'],
      completedRooms: [],
      achievements: [],
      roomStars: {}
    };
    setProgress(fresh);
    await api.saveEnglishDungeonProgress(fresh);
    setActiveRoomId(null);
    resetMissionUI();
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {/* TOP DUNGEON HUD */}
      <div
        className="card"
        style={{
          background: 'linear-gradient(135deg, #e0f2fe 0%, #ede9fe 60%, #f5f3ff 100%)',
          border: '1.5px solid #c4b5fd',
          borderRadius: 22
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <CatBuddy
            size={56}
            mood={victoryInfo ? 'celebrate' : 'happy'}
            message="Meow! Bấm vào phòng đang mở → Trả lời 5 câu ngắn → Mở khóa phòng mới nhé! 🐾"
          />

          <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <div style={{ background: '#ffffff', padding: '0.6rem 0.95rem', borderRadius: 14, minWidth: 165, border: '1px solid #dbeafe' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', fontWeight: 800, color: '#1e3a8a' }}>
                <span>Mèo Level {level}</span>
                <span>{xp} XP</span>
              </div>
              <div className="progress-bar" style={{ marginTop: 6, background: '#e2e8f0' }}>
                <div className="progress-fill" style={{ width: `${xpInLevel}%`, background: 'linear-gradient(90deg, #38bdf8, #7c3aed)' }} />
              </div>
            </div>

            <div style={{ background: '#ffffff', padding: '0.6rem 0.95rem', borderRadius: 14, textAlign: 'center', border: '1px solid #ddd6fe' }}>
              <div style={{ fontSize: '0.74rem', color: '#64748b', fontWeight: 700 }}>Đã vượt ải</div>
              <div style={{ fontSize: '1.15rem', fontWeight: 800, color: '#6d28d9' }}>
                {completedSet.size}/{DUNGEON_ROOMS.length}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* GAME BACKGROUND MUSIC PLAYER */}
      <GameMusicPlayer />

      {/* MODE SWITCHER: MONSTER BATTLE vs 3D MOCHI DUNGEON vs DUNGEON ROOMS */}
      <div className="tabs" style={{ marginBottom: 0 }}>
        <button
          type="button"
          className={`tab-btn ${gameMode === 'battle' ? 'active' : ''}`}
          onClick={() => setGameMode('battle')}
        >
          ⚔️ Chiến Đấu Pudding Monsters
        </button>
        <button
          type="button"
          className={`tab-btn ${gameMode === 'dungeon3d' ? 'active' : ''}`}
          onClick={() => setGameMode('dungeon3d')}
        >
          ✨ Hầm Ngục 3D (Mochi)
        </button>
        <button
          type="button"
          className={`tab-btn ${gameMode === 'rooms' ? 'active' : ''}`}
          onClick={() => setGameMode('rooms')}
        >
          🏰 Bản Đồ 6 Phòng Hầm Ngục
        </button>
        <button
          type="button"
          className={`tab-btn ${gameMode === 'minigames' ? 'active' : ''}`}
          onClick={() => setGameMode('minigames')}
        >
          🎮 8 Trò Chơi Tiếng Anh
        </button>
      </div>

      {gameMode === 'dungeon3d' ? (
        <CuteDungeonPage onRefreshState={onRefreshState} />
      ) : gameMode === 'minigames' ? (
        <EnglishGamesPage onRefreshState={onRefreshState} />
      ) : gameMode === 'battle' ? (
        <MonsterBattleArena
          onGainXp={async (earned) => {
            const nextXp = (progress.xp || 0) + earned;
            const updated = {
              ...progress,
              xp: nextXp,
              level: Math.max(1, Math.floor(nextXp / 100) + 1)
            };
            setProgress(updated);
            await api.saveEnglishDungeonProgress(updated);
            if (onRefreshState) onRefreshState();
          }}
        />
      ) : (
        <>
      {/* VICTORY CELEBRATION BANNER */}
      {victoryInfo && !activeRoom && (
        <div
          className="card"
          style={{
            background: 'linear-gradient(135deg, #ecfdf5 0%, #e0f2fe 100%)',
            border: '1.5px solid #6ee7b7',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '0.85rem'
          }}
        >
          <div>
            <div style={{ fontWeight: 800, color: '#065f46', fontSize: '1.05rem' }}>
              🎉 Chúc mừng! Bạn đã vượt qua {victoryInfo.roomTitle} (+{victoryInfo.earnedXp} XP)
            </div>
            <div style={{ fontSize: '0.86rem', color: '#047857' }}>
              {victoryInfo.nextRoom
                ? `Đã mở khóa ${victoryInfo.nextRoom.title}!`
                : 'Bạn đã chinh phục toàn bộ 6 căn phòng English Dungeon! 👑'}
            </div>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            {victoryInfo.nextRoom && (
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => {
                  const target = victoryInfo.nextRoom;
                  setVictoryInfo(null);
                  enterRoom(target);
                }}
              >
                Vào {victoryInfo.nextRoom.title} →
              </button>
            )}
            <button type="button" className="btn btn-outline btn-sm" onClick={() => setVictoryInfo(null)}>
              Đóng
            </button>
          </div>
        </div>
      )}

      {/* ACTIVE ROOM ARENA */}
      {activeRoom && activeMission ? (
        <div className="card" style={{ border: '2px solid #c4b5fd' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1rem' }}>
            <div>
              <span className="badge badge-purple">{activeRoom.topic}</span>
              <h3 style={{ margin: '0.35rem 0 0' }}>
                {activeRoom.badge} {activeRoom.title}
              </h3>
            </div>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => setActiveRoomId(null)}>
              Quay lại bản đồ phòng
            </button>
          </div>

          {/* 5-step mission progress */}
          <div style={{ display: 'flex', gap: '0.45rem', marginBottom: '1.1rem', flexWrap: 'wrap' }}>
            {activeRoom.missions.map((m, idx) => (
              <div
                key={m.id}
                style={{
                  flex: 1,
                  minWidth: 110,
                  padding: '0.45rem 0.6rem',
                  borderRadius: 10,
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  textAlign: 'center',
                  background:
                    idx < missionIdx
                      ? '#d1fae5'
                      : idx === missionIdx
                      ? 'linear-gradient(135deg, #1e3a8a, #7c3aed)'
                      : '#f1f5f9',
                  color: idx < missionIdx ? '#065f46' : idx === missionIdx ? '#ffffff' : '#64748b'
                }}
              >
                {idx + 1}. {MISSION_TYPE_BADGES[m.type]}
              </div>
            ))}
          </div>

          {/* Mission Content */}
          <div style={{ padding: '1.25rem', borderRadius: 16, background: '#f8fbff', border: '1.5px solid #dbeafe' }}>
            <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#6d28d9', marginBottom: '0.35rem' }}>
              {activeMission.label}
            </div>
            <h4 style={{ fontSize: '1.12rem', marginBottom: '1rem', color: '#0f172a' }}>
              {activeMission.prompt}
            </h4>

            {/* Type 1 & 3: Guess / Complete */}
            {(activeMission.type === 'guess' || activeMission.type === 'complete') && (
              <form onSubmit={handleCheckTextMission} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', maxWidth: 460 }}>
                <div style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                  Gợi ý: <strong>{activeMission.hint}</strong>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <input
                    className="input"
                    placeholder="Nhập đáp án tiếng Anh..."
                    value={textInput}
                    disabled={missionCleared}
                    onChange={(e) => setTextInput(e.target.value)}
                  />
                  <button type="submit" className="btn btn-primary" disabled={missionCleared}>
                    Kiểm tra
                  </button>
                </div>
              </form>
            )}

            {/* Type 2: Match */}
            {activeMission.type === 'match' && (
              <div className="grid-2" style={{ maxWidth: 680 }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>Tiếng Anh</div>
                  {activeMission.pairs.map((p) => {
                    const matched = matchedPairs.includes(p.en);
                    const selected = selectedEn === p.en;
                    return (
                      <button
                        key={p.en}
                        type="button"
                        disabled={matched}
                        onClick={() => handleMatchClick('en', p.en)}
                        className="option-btn"
                        style={{
                          background: matched ? '#d1fae5' : selected ? '#ede9fe' : '#ffffff',
                          borderColor: matched ? '#10b981' : selected ? '#7c3aed' : '#dbeafe',
                          fontWeight: 700
                        }}
                      >
                        {p.en} {matched ? '✓' : ''}
                      </button>
                    );
                  })}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>Nghĩa tiếng Việt</div>
                  {[...activeMission.pairs].reverse().map((p) => {
                    const matched = matchedPairs.includes(p.en);
                    return (
                      <button
                        key={p.vi}
                        type="button"
                        disabled={matched}
                        onClick={() => handleMatchClick('vi', p.vi)}
                        className="option-btn"
                        style={{
                          background: matched ? '#d1fae5' : '#ffffff',
                          borderColor: matched ? '#10b981' : '#dbeafe'
                        }}
                      >
                        {p.vi}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Type 4 & 5: Choice / Grammar */}
            {(activeMission.type === 'choice' || activeMission.type === 'grammar') && (
              <div style={{ display: 'grid', gap: '0.55rem', maxWidth: 600 }}>
                {activeMission.options.map((opt, idx) => {
                  const isPicked = selectedOption === idx;
                  const isCorrect = idx === activeMission.correctIndex;
                  let cls = 'option-btn';
                  if (missionCleared && isCorrect) cls += ' correct';
                  else if (isPicked && !isCorrect) cls += ' incorrect';
                  return (
                    <button
                      key={idx}
                      type="button"
                      className={cls}
                      disabled={missionCleared}
                      onClick={() => handleChooseOption(idx)}
                    >
                      <strong>{String.fromCharCode(65 + idx)}.</strong> {opt}
                    </button>
                  );
                })}
              </div>
            )}

            {feedback && (
              <div className={`alert ${feedback.ok ? 'alert-success' : 'alert-warning'}`} style={{ marginTop: '1rem' }}>
                {feedback.msg}
              </div>
            )}

            {missionCleared && (
              <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'flex-end' }}>
                <button type="button" className="btn btn-primary" onClick={handleNextMissionOrCompleteRoom}>
                  {missionIdx < activeRoom.missions.length - 1 ? (
                    <>Nhiệm vụ tiếp theo <ArrowRight size={16} /></>
                  ) : (
                    <>Hoàn thành phòng (+{completedSet.has(activeRoom.id) ? 20 : activeRoom.xpReward} XP) <Trophy size={16} /></>
                  )}
                </button>
              </div>
            )}
          </div>
        </div>
      ) : (
        <>
          {/* DUNGEON ROOM MAP */}
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '1rem' }}>
              <div>
                <h3 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                  <Compass size={19} color="#1e3a8a" /> Bản đồ Hầm ngục (6 Căn phòng chủ đề)
                </h3>
                <p style={{ margin: '0.2rem 0 0', fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                  Hoàn thành 5 nhiệm vụ trong mỗi phòng để nhận XP và tự động mở khóa phòng kế tiếp.
                </p>
              </div>
              <button type="button" className="btn btn-outline btn-sm" onClick={handleResetDungeon}>
                <RotateCcw size={14} /> Chơi lại từ đầu
              </button>
            </div>

            <div className="grid-3">
              {DUNGEON_ROOMS.map((room) => {
                const isUnlocked = unlockedSet.has(room.id);
                const isDone = completedSet.has(room.id);
                return (
                  <div
                    key={room.id}
                    className="card"
                    style={{
                      padding: '1.15rem',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      gap: '0.85rem',
                      opacity: isUnlocked ? 1 : 0.72,
                      borderColor: isDone ? '#10b981' : isUnlocked ? '#93c5fd' : '#e2e8f0',
                      background: isDone
                        ? 'linear-gradient(180deg, #ffffff 0%, #ecfdf5 100%)'
                        : isUnlocked
                        ? 'linear-gradient(180deg, #ffffff 0%, #eff6ff 100%)'
                        : '#f8fafc'
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                        <span style={{ fontSize: '1.6rem' }}>{room.badge}</span>
                        {isDone ? (
                          <span className="badge badge-green">
                            <CheckCircle2 size={12} style={{ marginRight: 3 }} /> Đã vượt ải
                          </span>
                        ) : isUnlocked ? (
                          <span className="badge badge-purple">+{room.xpReward} XP</span>
                        ) : (
                          <span className="badge badge-blue">
                            <Lock size={12} style={{ marginRight: 3 }} /> Chưa mở khóa
                          </span>
                        )}
                      </div>
                      <h4 style={{ margin: '0 0 0.25rem', color: '#0f172a' }}>{room.title}</h4>
                      <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#6d28d9', marginBottom: '0.4rem' }}>
                        {room.topic} • {room.difficulty}
                      </div>
                      <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                        {room.description}
                      </p>
                    </div>

                    <button
                      type="button"
                      className={`btn btn-sm ${isUnlocked ? 'btn-primary' : 'btn-outline'}`}
                      disabled={!isUnlocked}
                      onClick={() => enterRoom(room)}
                    >
                      {isDone ? 'Chơi lại phòng này' : isUnlocked ? 'Vào phòng thử thách' : 'Hoàn thành phòng trước để mở'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* ACHIEVEMENTS */}
          <div className="card">
            <h3 style={{ marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
              <Award size={19} color="#7c3aed" /> Thành tích Hầm ngục ({achievementsSet.size}/{DUNGEON_ACHIEVEMENTS.length})
            </h3>
            <div className="grid-2">
              {DUNGEON_ACHIEVEMENTS.map((ach) => {
                const earned = achievementsSet.has(ach.id);
                return (
                  <div
                    key={ach.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.85rem',
                      padding: '0.85rem 1rem',
                      borderRadius: 14,
                      border: earned ? '1.5px solid #c4b5fd' : '1.5px solid #e2e8f0',
                      background: earned ? '#f5f3ff' : '#f8fafc',
                      opacity: earned ? 1 : 0.65
                    }}
                  >
                    <div style={{ fontSize: '1.8rem' }}>{ach.icon}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 800, color: '#0f172a' }}>{ach.title}</div>
                      <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{ach.desc}</div>
                    </div>
                    {earned && <Sparkles size={18} color="#7c3aed" />}
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}
        </>
      )}
    </div>
  );
}

