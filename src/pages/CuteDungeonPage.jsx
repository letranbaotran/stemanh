import React, { useState, useEffect, useCallback } from 'react';
import {
  Sparkles, Map, Gamepad2, Heart, ShoppingBag, Award, Gift,
  Cpu, Volume2, RotateCcw, BookOpen
} from 'lucide-react';
import {
  CUTE_CLASSES,
  PET_COMPANIONS,
  CUTE_WORLDS,
  VOCAB_CARDS_A1_B2,
  CUTE_SHOP_ITEMS,
  DAILY_QUESTS,
  CUTE_BADGES
} from '../data/cuteDungeonData';
import CuteDungeon3D from '../components/CuteDungeon3D';
import CuteMiniGames from '../components/CuteMiniGames';
import CuteBattleModal from '../components/CuteBattleModal';
import { api } from '../services/api';

export default function CuteDungeonPage({ onRefreshState, onAskAi }) {
  const [character, setCharacter] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showGuide, setShowGuide] = useState(true);
  const [tab, setTab] = useState('explore'); // 'explore' | 'minigames' | 'worlds' | 'pets' | 'cards' | 'quests'
  const [activeMonster, setActiveMonster] = useState(null);
  const [npcDialog, setNpcDialog] = useState(null);
  const [toast, setToast] = useState('');
  const [lowGraphics, setLowGraphics] = useState(false);

  // Character Creation State
  const [newName, setNewName] = useState('Mochi');
  const [newClassId, setNewClassId] = useState('mage');
  const [newSkin, setNewSkin] = useState('#f9a8d4');
  const [newPetId, setNewPetId] = useState('mochi-bunny');

  useEffect(() => {
    api.getDungeonState()
      .then((res) => {
        if (res?.dungeon?.character) {
          setCharacter(res.dungeon.character);
          setShowGuide(false);
        }
      })
      .finally(() => setLoading(false));
  }, []);

  const persist = useCallback(async (updated) => {
    setCharacter(updated);
    try {
      await api.saveDungeonCharacter(updated);
    } catch (e) {
      console.error('Save error:', e);
    }
  }, []);

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3600);
  };

  const speakWord = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'en-US';
      u.rate = 0.92;
      window.speechSynthesis.speak(u);
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    const cls = CUTE_CLASSES.find((c) => c.id === newClassId) || CUTE_CLASSES[0];
    const fresh = {
      name: newName.trim() || 'Mochi',
      classId: cls.id,
      skinColor: newSkin,
      petId: newPetId,
      ownedPets: ['mochi-bunny'],
      level: 1,
      exp: 0,
      hp: cls.baseHp,
      maxHp: cls.baseHp,
      atk: cls.atk,
      gold: 80,
      gems: 10,
      worldId: CUTE_WORLDS[0].id,
      defeatedMonsters: [],
      openedChests: [],
      wrongReview: [],
      quests: { 'dq-mini-2': 0, 'dq-battle-2': 0, 'dq-chest-1': 0 },
      claimedQuests: [],
      badges: ['badge-pet-friend'],
      lastDailyReward: null
    };
    await persist(fresh);
    notify(`🌸 Chào mừng ${fresh.name} bước vào Cute Fantasy English Dungeon!`);
  };

  const currentWorld = CUTE_WORLDS.find((w) => w.id === character?.worldId) || CUTE_WORLDS[0];
  const currentPet = PET_COMPANIONS.find((p) => p.id === character?.petId) || PET_COMPANIONS[0];

  const handleClaimDaily = async () => {
    if (!character) return;
    const today = new Date().toISOString().slice(0, 10);
    if (character.lastDailyReward === today) {
      notify('🎁 Bạn đã nhận quà hôm nay rồi, quay lại vào ngày mai nhé!');
      return;
    }
    await persist({
      ...character,
      gold: character.gold + 50,
      gems: character.gems + 5,
      lastDailyReward: today
    });
    notify('🎉 Nhận Daily Reward: +50 Gold & +5 Gems!');
  };

  const handleInteractEntity = useCallback((entity) => {
    if (!character) return;
    if (entity.type === 'npc') {
      setNpcDialog(entity.data);
    } else if (entity.type === 'chest') {
      const c = entity.data;
      if ((character.openedChests || []).includes(c.id)) return;
      const nextQuests = { ...(character.quests || {}) };
      nextQuests['dq-chest-1'] = (nextQuests['dq-chest-1'] || 0) + 1;
      persist({
        ...character,
        gold: character.gold + c.gold,
        gems: character.gems + c.gems,
        openedChests: [...(character.openedChests || []), c.id],
        quests: nextQuests
      });
      notify(`🎁 Mở rương kho báu nhận +${c.gold} Gold & +${c.gems} Gems!`);
    } else if (entity.type === 'monster') {
      setNpcDialog(null);
      setActiveMonster(entity.data);
    }
  }, [character, persist]);

  const handleBattleEnd = async (outcome) => {
    const monster = activeMonster;
    setActiveMonster(null);
    if (!character || !monster) return;

    if (outcome.fled) {
      await persist({ ...character, hp: outcome.heroHp });
      return;
    }

    if (outcome.victory) {
      let nextExp = character.exp + monster.exp;
      let nextLevel = character.level;
      let nextMaxHp = character.maxHp;
      let nextAtk = character.atk;
      while (nextExp >= nextLevel * 100) {
        nextExp -= nextLevel * 100;
        nextLevel += 1;
        nextMaxHp += 12;
        nextAtk += 3;
      }

      const nextQuests = { ...(character.quests || {}) };
      nextQuests['dq-battle-2'] = (nextQuests['dq-battle-2'] || 0) + 1;
      const nextBadges = [...(character.badges || [])];
      if ((outcome.maxCombo || 0) >= 3 && !nextBadges.includes('badge-combo-3')) nextBadges.push('badge-combo-3');
      if (monster.isBoss && !nextBadges.includes('badge-boss-clear')) nextBadges.push('badge-boss-clear');

      const curWorldIdx = CUTE_WORLDS.findIndex((w) => w.id === currentWorld.id);
      const nextWorld = monster.isBoss && curWorldIdx >= 0 && curWorldIdx + 1 < CUTE_WORLDS.length
        ? CUTE_WORLDS[curWorldIdx + 1]
        : null;

      await persist({
        ...character,
        level: nextLevel,
        exp: nextExp,
        maxHp: nextMaxHp,
        hp: Math.min(nextMaxHp, outcome.heroHp + 20),
        atk: nextAtk,
        gold: character.gold + monster.gold,
        gems: character.gems + monster.gems,
        worldId: nextWorld ? nextWorld.id : character.worldId,
        defeatedMonsters: Array.from(new Set([...(character.defeatedMonsters || []), monster.id])),
        quests: nextQuests,
        badges: nextBadges
      });

      const wordNote = outcome.droppedWord ? ` • Thu thập từ: "${outcome.droppedWord.word}"` : '';
      if (nextWorld) {
        notify(`🎉 Hạ gục Boss ${monster.name}! Chuyển sang màn tiếp theo: ${nextWorld.name} (${nextWorld.cefr})${wordNote}`);
      } else if (monster.isBoss) {
        notify(`👑 CHÚC MỪNG! Bạn đã phá đảo toàn bộ 4 tầng Hầm Ngục A1–B2!${wordNote}`);
      } else {
        notify(`🏆 Thắng ${monster.name}! +${monster.exp} EXP, +${monster.gold} Gold${wordNote}`);
      }
    }
  };

  const handleFinishMiniGame = async ({ score, total }) => {
    if (!character) return;
    const rewardGold = score * 12 + 10;
    const rewardExp = score * 15 + 15;
    const nextQuests = { ...(character.quests || {}) };
    nextQuests['dq-mini-2'] = (nextQuests['dq-mini-2'] || 0) + 1;
    const nextBadges = [...(character.badges || [])];
    if (!nextBadges.includes('badge-first-mini')) nextBadges.push('badge-first-mini');

    await persist({
      ...character,
      gold: character.gold + rewardGold,
      exp: character.exp + rewardExp,
      quests: nextQuests,
      badges: nextBadges
    });
    notify(`🌟 Hoàn thành Mini-Game (${score}/${total})! +${rewardGold} Gold & +${rewardExp} EXP`);
  };

  const handleRecordWrong = async (item) => {
    if (!character) return;
    const existing = character.wrongReview || [];
    if (existing.some((x) => x.word === item.word)) return;
    await persist({
      ...character,
      wrongReview: [{ ...item, savedAt: new Date().toISOString() }, ...existing].slice(0, 20)
    });
  };

  if (loading) return <div className="card">Đang tải Cute Fantasy English Dungeon...</div>;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
      {/* 60-Second Onboarding Guide with Skip */}
      {showGuide && (
        <div className="card" style={{ background: 'linear-gradient(135deg, #fdf2f8 0%, #eff6ff 100%)', borderColor: '#f9a8d4' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.6rem' }}>
            <h3 style={{ margin: 0, color: '#be185d' }}>✨ Hướng dẫn nhanh trong 60 giây</h3>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => setShowGuide(false)}>
              Bỏ qua hướng dẫn →
            </button>
          </div>
          <div className="grid-4" style={{ gap: '0.75rem', fontSize: '0.86rem' }}>
            <div style={{ background: '#fff', padding: '0.75rem', borderRadius: 14 }}><strong>1. Tạo nhân vật &amp; Pet</strong><br />Chọn lớp nhân vật &amp; thú cưng đồng hành đáng yêu.</div>
            <div style={{ background: '#fff', padding: '0.75rem', borderRadius: 14 }}><strong>2. Khám phá 3D</strong><br />Dùng WASD / Mũi tên (hoặc nút trên màn hình) để di chuyển, bấm E để tương tác.</div>
            <div style={{ background: '#fff', padding: '0.75rem', borderRadius: 14 }}><strong>3. Chơi 6 Mini-Game</strong><br />Word Hunt, Word Match, Listen &amp; Find, Magic Sentence, NPC &amp; Boss Quiz.</div>
            <div style={{ background: '#fff', padding: '0.75rem', borderRadius: 14 }}><strong>4. Nhận Quà &amp; Mở khóa</strong><br />Tích Gold, Gems để sưu tầm Pet, Skin và mở khóa 4 thế giới A1–B2!</div>
          </div>
        </div>
      )}

      {/* CHARACTER CREATION */}
      {!character ? (
        <div className="card" style={{ background: 'linear-gradient(160deg, #fdf2f8 0%, #f5f3ff 50%, #eff6ff 100%)', borderColor: '#c4b5fd' }}>
          <div style={{ textAlign: 'center', marginBottom: '1.25rem' }}>
            <span className="badge badge-blue">🌸 CUTE FANTASY 3D ENGLISH RPG</span>
            <h2 style={{ margin: '0.4rem 0 0.2rem', color: '#6d28d9' }}>ENGLISH DUNGEON</h2>
            <p style={{ margin: 0, color: 'var(--text-muted)' }}>Chọn nhân vật Chibi &amp; người bạn Pet đồng hành của bạn!</p>
          </div>

          <form onSubmit={handleCreate} style={{ maxWidth: 860, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
            <div className="grid-2">
              <div>
                <label style={{ fontWeight: 700, fontSize: '0.88rem' }}>Tên nhân vật</label>
                <input className="input" value={newName} onChange={(e) => setNewName(e.target.value)} required style={{ marginTop: 4 }} />
              </div>
              <div>
                <label style={{ fontWeight: 700, fontSize: '0.88rem' }}>Màu trang phục Pastel</label>
                <div style={{ display: 'flex', gap: '0.6rem', marginTop: 8 }}>
                  {['#f9a8d4', '#c4b5fd', '#7dd3fc', '#6ee7b7', '#fde047'].map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setNewSkin(c)}
                      style={{ width: 34, height: 34, borderRadius: '50%', background: c, border: newSkin === c ? '3px solid #1e293b' : '2px solid #fff', cursor: 'pointer' }}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="grid-4">
              {CUTE_CLASSES.map((cls) => (
                <div
                  key={cls.id}
                  onClick={() => setNewClassId(cls.id)}
                  className="card card-interactive"
                  style={{
                    cursor: 'pointer',
                    background: newClassId === cls.id ? '#fdf2f8' : '#fff',
                    borderColor: newClassId === cls.id ? '#f472b6' : 'var(--border)'
                  }}
                >
                  <div style={{ fontSize: '1.8rem' }}>{cls.emoji}</div>
                  <strong>{cls.name}</strong>
                  <div style={{ fontSize: '0.78rem', color: '#be185d', fontWeight: 700 }}>{cls.viName}</div>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: '0.35rem 0' }}>{cls.desc}</p>
                  <div style={{ fontSize: '0.76rem', fontWeight: 700 }}>HP {cls.baseHp} • ATK {cls.atk}</div>
                </div>
              ))}
            </div>

            <div>
              <label style={{ fontWeight: 700, fontSize: '0.88rem' }}>Chọn Pet đồng hành khởi đầu:</label>
              <div className="grid-2" style={{ marginTop: 6 }}>
                {PET_COMPANIONS.slice(0, 2).map((p) => (
                  <div
                    key={p.id}
                    onClick={() => setNewPetId(p.id)}
                    className="card"
                    style={{
                      cursor: 'pointer',
                      padding: '0.8rem',
                      background: newPetId === p.id ? '#eff6ff' : '#fff',
                      borderColor: newPetId === p.id ? '#60a5fa' : 'var(--border)'
                    }}
                  >
                    <strong>{p.emoji} {p.name}</strong> — <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{p.perk}</span>
                  </div>
                ))}
              </div>
            </div>

            <button type="submit" className="btn btn-primary" style={{ padding: '0.85rem', fontSize: '1rem' }}>
              ✨ Bắt đầu phiêu lưu trong English Dungeon!
            </button>
          </form>
        </div>
      ) : (
        <>
          {/* CUTE HUD */}
          <div className="card" style={{ background: 'linear-gradient(135deg, #fdf2f8 0%, #f5f3ff 50%, #e0f2fe 100%)', borderColor: '#fbcfe8', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
              <strong style={{ fontSize: '1.08rem', color: '#6d28d9' }}>{character.name}</strong>
              <span className="badge badge-blue">Lv.{character.level} ({character.exp}/{character.level * 100} EXP)</span>
              <span className="badge badge-green">❤️ {character.hp}/{character.maxHp}</span>
              <span className="badge badge-amber">🪙 {character.gold} Gold</span>
              <span className="badge badge-blue">💎 {character.gems} Gems</span>
              <span className="badge badge-slate">{currentPet.emoji} {currentPet.name}</span>
            </div>

            <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
              <button type="button" className="btn btn-accent btn-sm" onClick={handleClaimDaily}>
                <Gift size={14} /> Daily Reward
              </button>
              <button type="button" className="btn btn-outline btn-sm" onClick={() => setLowGraphics((v) => !v)}>
                <Cpu size={14} /> {lowGraphics ? 'Low-GFX' : 'High-GFX'}
              </button>
              <button type="button" className="btn btn-outline btn-sm" onClick={() => setShowGuide(true)}>
                Hướng dẫn
              </button>
              <button type="button" className="btn btn-outline btn-sm" onClick={() => window.confirm('Tạo nhân vật mới?') && setCharacter(null)}>
                <RotateCcw size={14} /> Tạo lại
              </button>
            </div>
          </div>

          {toast && <div className="alert alert-success" style={{ fontWeight: 700 }}>{toast}</div>}

          {/* COMPACT 3-TAB NAVIGATION */}
          {!activeMonster && (
            <div className="tabs" style={{ marginBottom: 0 }}>
              <button className={`tab-btn ${tab === 'explore' ? 'active' : ''}`} onClick={() => setTab('explore')}>
                <Sparkles size={14} style={{ verticalAlign: 'middle', marginRight: 4 }} /> Hầm Ngục 3D
              </button>
              <button className={`tab-btn ${tab === 'minigames' ? 'active' : ''}`} onClick={() => setTab('minigames')}>
                <Gamepad2 size={14} style={{ verticalAlign: 'middle', marginRight: 4 }} /> 6 Mini-Games
              </button>
              <button className={`tab-btn ${tab === 'pets' ? 'active' : ''}`} onClick={() => setTab('pets')}>
                <ShoppingBag size={14} style={{ verticalAlign: 'middle', marginRight: 4 }} /> Pet, Shop &amp; Thẻ từ
              </button>
              {onAskAi && (
                <button
                  className="tab-btn"
                  style={{ background: '#fce7f3', color: '#be185d', borderColor: '#f9a8d4' }}
                  onClick={() =>
                    onAskAi({
                      mode: 'practice',
                      level: `${currentWorld.cefr} (${currentWorld.name})`,
                      prompt: `Tôi đang khám phá ${currentWorld.name} (${currentWorld.cefr} - ${currentWorld.focus}). Hãy giúp tôi ôn 3 điểm trọng tâm và 2 câu ví dụ dễ nhớ!`
                    })
                  }
                >
                  ✨ AI Mentor
                </button>
              )}
            </div>
          )}

          {activeMonster ? (
            <CuteBattleModal
              world={currentWorld}
              monster={activeMonster}
              character={character}
              onBattleEnd={handleBattleEnd}
              onRecordWrong={handleRecordWrong}
              onRecordAttempt={async (attempts) => {
                await api.recordAttempts(attempts);
                onRefreshState?.();
              }}
            />
          ) : (
            <>
              {tab === 'explore' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                    <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                      {CUTE_WORLDS.map((w) => (
                        <button
                          key={w.id}
                          type="button"
                          className={`btn btn-sm ${w.id === currentWorld.id ? 'btn-primary' : 'btn-outline'}`}
                          onClick={() => persist({ ...character, worldId: w.id })}
                        >
                          {w.name} ({w.cefr})
                        </button>
                      ))}
                    </div>
                    <span className="badge badge-amber">{currentPet.emoji} {currentPet.name}</span>
                  </div>

                  <CuteDungeon3D
                    world={currentWorld}
                    character={character}
                    defeatedIds={character.defeatedMonsters || []}
                    openedChestIds={character.openedChests || []}
                    lowGraphics={lowGraphics}
                    onInteractEntity={handleInteractEntity}
                  />

                  {/* Convenient 1-Click Quick Actions inside Dungeon */}
                  <div className="card" style={{ padding: '0.85rem 1rem', background: '#f8fafc', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.6rem' }}>
                    <span style={{ fontSize: '0.86rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                      ⚡ Tương tác nhanh (tiện lợi):
                    </span>
                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        onClick={() => handleInteractEntity({ type: 'npc', data: currentWorld.npc })}
                      >
                        🧚 Hỏi NPC {currentWorld.npc.name}
                      </button>
                      {(() => {
                        const nextChest = currentWorld.chests.find((c) => !(character.openedChests || []).includes(c.id));
                        return nextChest ? (
                          <button
                            type="button"
                            className="btn btn-outline btn-sm"
                            onClick={() => handleInteractEntity({ type: 'chest', data: nextChest })}
                          >
                            🎁 Mở rương kho báu
                          </button>
                        ) : null;
                      })()}
                      {(() => {
                        const nextMonster = currentWorld.monsters.find((m) => !(character.defeatedMonsters || []).includes(m.id));
                        return nextMonster ? (
                          <button
                            type="button"
                            className="btn btn-primary btn-sm"
                            onClick={() => handleInteractEntity({ type: 'monster', data: nextMonster })}
                          >
                            ⚔️ Đấu {nextMonster.name}
                          </button>
                        ) : (
                          <span className="badge badge-green">🏆 Đã dọn sạch hầm ngục này!</span>
                        );
                      })()}
                      <button
                        type="button"
                        className="btn btn-accent btn-sm"
                        onClick={() => setTab('cards')}
                      >
                        📖 Học nhanh từ vựng
                      </button>
                    </div>
                  </div>

                  {npcDialog && (
                    <div className="alert alert-info" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                      <div><strong>🧚 {npcDialog.name}:</strong> {npcDialog.dialogue}</div>
                      <div style={{ display: 'flex', gap: '0.4rem' }}>
                        <button type="button" className="btn btn-primary btn-sm" onClick={() => { setNpcDialog(null); setTab('minigames'); }}>
                          Chơi Mini-Game ngay
                        </button>
                        <button type="button" className="btn btn-outline btn-sm" onClick={() => setNpcDialog(null)}>Đóng</button>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {tab === 'minigames' && (
                <CuteMiniGames
                  onFinishMiniGame={handleFinishMiniGame}
                  onRecordWrong={handleRecordWrong}
                  onRecordAttempt={async (attempts) => {
                    await api.recordAttempts(attempts);
                    onRefreshState?.();
                  }}
                />
              )}

              {tab === 'worlds' && (
                <div className="grid-2">
                  {CUTE_WORLDS.map((w) => {
                    const isCur = w.id === currentWorld.id;
                    return (
                      <div key={w.id} className="card" style={{ borderColor: isCur ? w.accentHex : 'var(--border)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <h3 style={{ margin: 0 }}>{w.name}</h3>
                          <span className="badge badge-blue">{w.cefr} • {w.focus}</span>
                        </div>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>{w.subtitle}</p>
                        <button
                          type="button"
                          className={`btn btn-sm ${isCur ? 'btn-accent' : 'btn-primary'}`}
                          onClick={() => { persist({ ...character, worldId: w.id }); setTab('explore'); }}
                        >
                          {isCur ? 'Đang khám phá' : 'Di chuyển tới thế giới này →'}
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}

              {tab === 'pets' && (
                <div className="grid-2">
                  <div className="card">
                    <h3>🐾 Bộ sưu tập Pet Companion</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                      {PET_COMPANIONS.map((p) => {
                        const owned = (character.ownedPets || []).includes(p.id);
                        const equipped = character.petId === p.id;
                        return (
                          <div key={p.id} style={{ padding: '0.75rem', borderRadius: 14, background: '#f8fafc', border: '1.5px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                            <div>
                              <strong>{p.emoji} {p.name}</strong>
                              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{p.perk}</div>
                            </div>
                            {owned ? (
                              <button type="button" className={`btn btn-sm ${equipped ? 'btn-accent' : 'btn-outline'}`} onClick={() => persist({ ...character, petId: p.id })}>
                                {equipped ? 'Đang đồng hành' : 'Chọn Pet'}
                              </button>
                            ) : (
                              <button
                                type="button"
                                className="btn btn-primary btn-sm"
                                disabled={character.gems < p.priceGems}
                                onClick={() => {
                                  persist({
                                    ...character,
                                    gems: character.gems - p.priceGems,
                                    ownedPets: [...(character.ownedPets || []), p.id],
                                    petId: p.id
                                  });
                                  notify(`🐾 Đã nhận nuôi ${p.name}!`);
                                }}
                              >
                                Mở khóa ({p.priceGems} 💎)
                              </button>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="card">
                    <h3>🛍️ Cửa hàng Trang phục &amp; Bình HP</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                      {CUTE_SHOP_ITEMS.map((item) => (
                        <div key={item.id} style={{ padding: '0.75rem', borderRadius: 14, background: '#fdf2f8', border: '1.5px solid #fbcfe8', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                          <div>
                            <strong>{item.name}</strong>
                            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{item.desc}</div>
                          </div>
                          <button
                            type="button"
                            className="btn btn-primary btn-sm"
                            disabled={character.gold < item.priceGold}
                            onClick={() => {
                              if (item.type === 'skin') {
                                persist({ ...character, gold: character.gold - item.priceGold, skinColor: item.color });
                                notify(`👗 Đã đổi trang phục ${item.name}!`);
                              } else {
                                persist({ ...character, gold: character.gold - item.priceGold, hp: Math.min(character.maxHp, character.hp + 50) });
                                notify('🍓 Đã uống Strawberry HP Potion (+50 HP)!');
                              }
                            }}
                          >
                            {item.priceGold} 🪙
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {tab === 'cards' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div className="card">
                    <h3>📖 Thẻ Từ vựng A1 – B2</h3>
                    <div className="grid-4">
                      {VOCAB_CARDS_A1_B2.map((c) => (
                        <div key={c.word} className="card" style={{ padding: '0.85rem', background: '#f8fafc' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span style={{ fontSize: '1.8rem' }}>{c.emoji}</span>
                            <span className="badge badge-blue">{c.cefr}</span>
                          </div>
                          <strong style={{ fontSize: '1.05rem', color: '#1d4ed8' }}>{c.word}</strong>
                          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{c.ipa}</div>
                          <div style={{ fontWeight: 700, color: '#047857', margin: '4px 0' }}>{c.vi}</div>
                          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: 6 }}><em>{c.example}</em></div>
                          <button type="button" className="btn btn-outline btn-sm" onClick={() => speakWord(c.word)}>
                            <Volume2 size={13} /> Phát âm
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="card">
                    <h3>📝 Từ / Câu đã làm sai (Ôn tập theo chu kỳ)</h3>
                    {(character.wrongReview || []).length === 0 ? (
                      <p style={{ color: 'var(--text-muted)', margin: 0 }}>Chưa có từ sai nào được ghi nhận.</p>
                    ) : (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                        {character.wrongReview.map((w, i) => (
                          <div key={i} className="alert alert-warning" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                            <div><strong>{w.word}</strong> → {w.vi}</div>
                            <button
                              type="button"
                              className="btn btn-outline btn-sm"
                              onClick={() => persist({ ...character, wrongReview: character.wrongReview.filter((_, idx) => idx !== i) })}
                            >
                              Đã nhớ ✓
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {tab === 'quests' && (
                <div className="grid-2">
                  <div className="card">
                    <h3>📜 Daily Quests</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                      {DAILY_QUESTS.map((q) => {
                        const prog = Math.min(q.target, character.quests?.[q.id] || 0);
                        const claimed = (character.claimedQuests || []).includes(q.id);
                        const ready = prog >= q.target && !claimed;
                        return (
                          <div key={q.id} style={{ padding: '0.8rem', borderRadius: 14, background: '#f8fafc', border: '1.5px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                            <div>
                              <strong>{q.title}</strong> ({prog}/{q.target})
                              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{q.desc} • +{q.rewardGold}🪙 +{q.rewardGems}💎</div>
                            </div>
                            <button
                              type="button"
                              className="btn btn-primary btn-sm"
                              disabled={!ready}
                              onClick={() => {
                                persist({
                                  ...character,
                                  gold: character.gold + q.rewardGold,
                                  gems: character.gems + q.rewardGems,
                                  claimedQuests: [...(character.claimedQuests || []), q.id]
                                });
                                notify(`🎉 Nhận thưởng Quest ${q.title}!`);
                              }}
                            >
                              {claimed ? 'Đã nhận' : ready ? 'Nhận thưởng' : 'Đang làm'}
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="card">
                    <h3>🏅 Badges (Huy hiệu)</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      {CUTE_BADGES.map((b) => {
                        const has = (character.badges || []).includes(b.id);
                        return (
                          <div key={b.id} className={`alert ${has ? 'alert-success' : 'alert-info'}`} style={{ opacity: has ? 1 : 0.6 }}>
                            <strong>{has ? '✅ ' : '🔒 '}{b.title}</strong> — {b.desc}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
        </>
      )}
    </div>
  );
}

