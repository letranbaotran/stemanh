import React, { useState } from 'react';
import {
  GraduationCap,
  Gamepad2,
  Layers,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckSquare,
  Dumbbell,
  Zap,
  PenTool,
  Headphones,
  BookMarked,
  Sparkles,
  Volume2,
  Square,
  ChevronRight,
  Search
} from 'lucide-react';
import { LISTENING_TRACKS } from '../data/listeningData';
import QuizRunner from '../components/QuizRunner';
import { api } from '../services/api';

export default function HomePage({ view = 'root', onChangeView, onNavigate, onLookupWord, onAskAi, onRefreshState, analytics, appState }) {
  const [localView, setLocalView] = useState('root');
  const currentView = onChangeView ? view : localView;
  const setView = onChangeView || setLocalView;

  const [activeSkill, setActiveSkill] = useState(null);
  const [writingDraft, setWritingDraft] = useState('');
  const [selectedTrackId, setSelectedTrackId] = useState(LISTENING_TRACKS[0].id);
  const [listeningRate, setListeningRate] = useState(0.92);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [showListeningTranscript, setShowListeningTranscript] = useState(false);
  const [quickSearch, setQuickSearch] = useState('');

  const ov = analytics?.overview;
  const lessonsDone = ov?.totalCompletedLessons ?? 0;
  const questionsDone = ov?.totalQuestionsAnswered ?? 0;
  const testsDone = ov?.totalTestsTaken ?? 0;
  const wordsLooked = (appState?.lookupHistory || []).length;

  const totalXp = lessonsDone * 50 + questionsDone * 10 + testsDone * 40 + wordsLooked * 5;
  const currentLevel = Math.max(1, Math.floor(totalXp / 100) + 1);
  const levelTitles = ['Seedling', 'Explorer', 'Navigator', 'Scholar', 'STEM Master'];
  const levelTitle = levelTitles[Math.min(levelTitles.length - 1, currentLevel - 1)];

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!quickSearch.trim()) return;
    if (onLookupWord) onLookupWord(quickSearch.trim());
  };

  const currentTrack = LISTENING_TRACKS.find((t) => t.id === selectedTrackId) || LISTENING_TRACKS[0];

  const stopAudio = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlayingAudio(false);
  };

  const speakSample = (text, rate = listeningRate) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'en-US';
      utter.rate = rate;
      utter.onend = () => setIsPlayingAudio(false);
      utter.onerror = () => setIsPlayingAudio(false);
      setIsPlayingAudio(true);
      window.speechSynthesis.speak(utter);
    }
  };

  const handleRecordListeningAttempt = async (attempts) => {
    try {
      await api.recordPractice(attempts);
      if (onRefreshState) await onRefreshState();
    } catch (err) {
      console.error('Failed to record listening practice:', err);
    }
  };

  // =========================================================================
  // VIEW 2: KHI NHẤN VÀO "HỌC TẬP" -> HIỂN THỊ ĐÚNG 5 MỤC CON
  // =========================================================================
  if (currentView === 'study-menu') {
    const studyItems = [
      {
        id: 'study',
        title: '1. Study',
        sub: 'Chương trình học chính (Basic & Advanced)',
        icon: GraduationCap,
        badge: `${ov?.totalCompletedLessons ?? 0}/${ov?.totalLessons ?? 19} bài`,
        iconBg: 'linear-gradient(135deg, #dbeafe, #bfdbfe)',
        iconColor: '#1d4ed8',
        border: '#93c5fd'
      },
      {
        id: 'vocabulary',
        title: '2. Vocabulary (Từ vựng)',
        sub: 'Tra cứu IPA, Word Family & 9 chủ đề từ vựng',
        icon: BookOpen,
        badge: `${wordsLooked} từ đã tra`,
        iconBg: 'linear-gradient(135deg, #d1fae5, #a7f3d0)',
        iconColor: '#047857',
        border: '#6ee7b7'
      },
      {
        id: 'grammar',
        title: '3. Grammar (Ngữ pháp)',
        sub: '14 chuyên đề ngữ pháp chuẩn THPT & Mini Test',
        icon: CheckSquare,
        badge: '14 chuyên đề',
        iconBg: 'linear-gradient(135deg, #f3e8ff, #e9d5ff)',
        iconColor: '#7e22ce',
        border: '#c4b5fd'
      },
      {
        id: 'exercises',
        title: '4. Bài tập bổ sung',
        sub: 'Thực hành 7 dạng bài tập trắc nghiệm & tự luận',
        icon: Dumbbell,
        badge: 'Luyện tập',
        iconBg: 'linear-gradient(135deg, #ffedd5, #fed7aa)',
        iconColor: '#c2410c',
        border: '#fdba74'
      },
      {
        id: 'quick-test',
        title: '5. Quiz ngắn',
        sub: 'Quick Test & Placement Test tự động chấm điểm',
        icon: Zap,
        badge: `${testsDone} bài test`,
        iconBg: 'linear-gradient(135deg, #fce7f3, #fbcfe8)',
        iconColor: '#be185d',
        border: '#f9a8d4'
      }
    ];

    return (
      <div className="pd-subview">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem' }}>
          <button type="button" className="btn btn-outline btn-sm" onClick={() => setView('root')}>
            <ArrowLeft size={15} /> Quay lại màn hình chính
          </button>

          <nav aria-label="Breadcrumb" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.84rem', fontWeight: 700, color: 'var(--text-muted)' }}>
            <button
              type="button"
              onClick={() => setView('root')}
              style={{ background: 'none', border: 'none', color: '#2563eb', fontWeight: 800, cursor: 'pointer', padding: 0 }}
            >
              Trang chủ
            </button>
            <ChevronRight size={14} />
            <span style={{ color: 'var(--text)' }}>Học tập</span>
          </nav>
        </div>

        <div className="card" style={{ padding: '1.25rem 1.4rem' }}>
          <span className="badge badge-blue" style={{ marginBottom: '0.35rem' }}>📚 Khu vực Học tập</span>
          <h2 style={{ margin: '0.15rem 0 0.25rem' }}>Chọn nội dung học tập</h2>
          <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)' }}>
            5 chuyên mục học tập cốt lõi giúp bạn nắm vững kiến thức từ nền tảng đến nâng cao.
          </p>
        </div>

        <div className="pd-study-grid">
          {studyItems.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                role="button"
                tabIndex={0}
                className="pd-sub-card"
                style={{ borderColor: item.border }}
                onClick={() => onNavigate(item.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onNavigate(item.id);
                  }
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.5rem' }}>
                  <div
                    style={{
                      width: 46,
                      height: 46,
                      borderRadius: 15,
                      background: item.iconBg,
                      color: item.iconColor,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    <Icon size={23} />
                  </div>
                  <span className="badge badge-blue" style={{ fontSize: '0.74rem' }}>{item.badge}</span>
                </div>

                <div>
                  <h3 style={{ margin: '0 0 0.25rem', fontSize: '1.08rem' }}>{item.title}</h3>
                  <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-muted)' }}>{item.sub}</p>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.82rem', fontWeight: 800, color: item.iconColor }}>
                  <span>Mở mục này</span>
                  <ArrowRight size={14} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // =========================================================================
  // VIEW 3: KHI NHẤN VÀO "3 KỸ NĂNG" -> HIỂN THỊ ĐÚNG 3 MỤC CON
  // =========================================================================
  if (currentView === 'skills-menu') {
    return (
      <div className="pd-subview">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem' }}>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={() => {
              setActiveSkill(null);
              setView('root');
            }}
          >
            <ArrowLeft size={15} /> Quay lại màn hình chính
          </button>

          <nav aria-label="Breadcrumb" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.84rem', fontWeight: 700, color: 'var(--text-muted)' }}>
            <button
              type="button"
              onClick={() => {
                setActiveSkill(null);
                setView('root');
              }}
              style={{ background: 'none', border: 'none', color: '#2563eb', fontWeight: 800, cursor: 'pointer', padding: 0 }}
            >
              Trang chủ
            </button>
            <ChevronRight size={14} />
            <span style={{ color: 'var(--text)' }}>Luyện 3 kỹ năng</span>
          </nav>
        </div>

        <div className="card" style={{ padding: '1.25rem 1.4rem' }}>
          <span className="badge badge-green" style={{ marginBottom: '0.35rem' }}>🎯 Luyện 3 kỹ năng</span>
          <h2 style={{ margin: '0.15rem 0 0.25rem' }}>Chọn kỹ năng muốn rèn luyện</h2>
          <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)' }}>
            Thực hành chuyên sâu từng kỹ năng: Viết, Nghe và Đọc / Ngữ pháp ứng dụng.
          </p>
        </div>

        <div className="pd-skills-grid">
          <div
            role="button"
            tabIndex={0}
            className={`pd-sub-card ${activeSkill === 'writing' ? 'selected' : ''}`}
            onClick={() => setActiveSkill((prev) => (prev === 'writing' ? null : 'writing'))}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setActiveSkill((prev) => (prev === 'writing' ? null : 'writing'));
              }
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div style={{ width: 46, height: 46, borderRadius: 15, background: 'linear-gradient(135deg, #fce7f3, #fbcfe8)', color: '#be185d', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <PenTool size={22} />
              </div>
              <span className="badge badge-amber">{activeSkill === 'writing' ? 'Đang mở' : 'Writing'}</span>
            </div>
            <div>
              <h3 style={{ margin: '0 0 0.25rem', fontSize: '1.1rem' }}>1. Viết (Writing)</h3>
              <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                Viết đoạn văn theo chủ đề và nhờ AI sửa lỗi ngữ pháp, diễn đạt.
              </p>
            </div>
            <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#be185d', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
              <span>{activeSkill === 'writing' ? 'Thu gọn khung Viết' : 'Mở bài tập Viết'}</span>
              <ArrowRight size={14} />
            </div>
          </div>

          <div
            role="button"
            tabIndex={0}
            className={`pd-sub-card ${activeSkill === 'listening' ? 'selected' : ''}`}
            onClick={() => setActiveSkill((prev) => (prev === 'listening' ? null : 'listening'))}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setActiveSkill((prev) => (prev === 'listening' ? null : 'listening'));
              }
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div style={{ width: 46, height: 46, borderRadius: 15, background: 'linear-gradient(135deg, #d1fae5, #a7f3d0)', color: '#047857', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Headphones size={22} />
              </div>
              <span className="badge badge-green">{activeSkill === 'listening' ? 'Đang mở' : 'Listening'}</span>
            </div>
            <div>
              <h3 style={{ margin: '0 0 0.25rem', fontSize: '1.1rem' }}>2. Nghe (Listening)</h3>
              <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                Nghe audio tiếng Anh chuẩn và luyện đọc hiểu qua transcript.
              </p>
            </div>
            <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#047857', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
              <span>{activeSkill === 'listening' ? 'Thu gọn khung Nghe' : 'Mở bài tập Nghe'}</span>
              <ArrowRight size={14} />
            </div>
          </div>

          <div
            role="button"
            tabIndex={0}
            className={`pd-sub-card ${activeSkill === 'applied-grammar' ? 'selected' : ''}`}
            onClick={() => onNavigate('grammar')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onNavigate('grammar');
              }
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div style={{ width: 46, height: 46, borderRadius: 15, background: 'linear-gradient(135deg, #dbeafe, #bfdbfe)', color: '#1d4ed8', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <BookMarked size={22} />
              </div>
              <span className="badge badge-blue">14 chuyên đề</span>
            </div>
            <div>
              <h3 style={{ margin: '0 0 0.25rem', fontSize: '1.1rem' }}>3. Đọc / Ngữ pháp ứng dụng</h3>
              <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                Ứng dụng cấu trúc ngữ pháp vào đọc hiểu câu và làm bài tập thực hành.
              </p>
            </div>
            <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#1d4ed8', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
              <span>Vào Ngữ pháp ứng dụng</span>
              <ArrowRight size={14} />
            </div>
          </div>
        </div>

        {activeSkill === 'writing' && (
          <div className="card" style={{ borderColor: '#f9a8d4', background: 'linear-gradient(135deg, #fdf2f8, #ffffff)', display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 800, color: '#be185d' }}>
                <PenTool size={18} />
                <span>Không gian luyện Viết (Placeholder sẵn sàng gắn dữ liệu)</span>
              </div>
              <span className="badge badge-amber">Writing Practice</span>
            </div>
            <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-muted)' }}>
              Đề bài gợi ý: <em>“Write a short paragraph (80–100 words) about how technology helps students learn English effectively.”</em>
            </p>
            <textarea
              className="textarea"
              rows={4}
              placeholder="Nhập đoạn văn tiếng Anh của bạn tại đây..."
              value={writingDraft}
              onChange={(e) => setWritingDraft(e.target.value)}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
              <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 700 }}>
                Số từ: {writingDraft.trim() ? writingDraft.trim().split(/\s+/).length : 0}
              </span>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {onAskAi && (
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() =>
                      onAskAi({
                        mode: 'correction',
                        level: 'Grade 10-12',
                        prompt: writingDraft.trim()
                          ? `Hãy sửa lỗi ngữ pháp, từ vựng và gợi ý cách viết hay hơn cho đoạn văn sau:\n\n${writingDraft}`
                          : 'Hãy gợi ý dàn ý và từ vựng hay cho chủ đề: How technology helps students learn English.'
                      })
                    }
                  >
                    <Sparkles size={14} /> Nhờ AI sửa bài viết
                  </button>
                )}
                <button type="button" className="btn btn-outline btn-sm" onClick={() => setActiveSkill(null)}>
                  Đóng
                </button>
              </div>
            </div>
          </div>
        )}

        {activeSkill === 'listening' && (
          <div className="card" style={{ borderColor: '#6ee7b7', background: 'linear-gradient(135deg, #ecfdf5, #ffffff)', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 800, color: '#047857' }}>
                <Headphones size={18} />
                <span>Luyện Nghe &amp; Bài tập đọc hiểu ({LISTENING_TRACKS.length} Audio)</span>
              </div>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => {
                  stopAudio();
                  setActiveSkill(null);
                }}
              >
                Đóng
              </button>
            </div>

            {/* Chọn Audio Track */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '0.6rem' }}>
              {LISTENING_TRACKS.map((track) => {
                const selected = track.id === currentTrack.id;
                return (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() => {
                      stopAudio();
                      setSelectedTrackId(track.id);
                      setShowListeningTranscript(false);
                    }}
                    style={{
                      textAlign: 'left',
                      padding: '0.7rem 0.85rem',
                      borderRadius: 14,
                      border: `2px solid ${selected ? '#059669' : '#d1fae5'}`,
                      background: selected ? '#d1fae5' : '#ffffff',
                      cursor: 'pointer',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.25rem',
                      transition: 'all 0.16s ease'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.35rem' }}>
                      <span className="badge badge-green" style={{ fontSize: '0.7rem' }}>{track.level}</span>
                      <span style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--text-muted)' }}>⏱ {track.duration}</span>
                    </div>
                    <div style={{ fontWeight: 800, fontSize: '0.86rem', color: '#065f46' }}>{track.title}</div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>{track.topic} • {track.questions.length} câu hỏi</div>
                  </button>
                );
              })}
            </div>

            {/* Trình phát Audio */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem', padding: '0.95rem 1rem', borderRadius: 16, background: '#ffffff', border: '1.5px solid #a7f3d0' }}>
              <div>
                <div style={{ fontWeight: 800, fontSize: '0.96rem', color: '#065f46' }}>{currentTrack.title}</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                  {currentTrack.topic} • {isPlayingAudio ? '🔊 Đang phát audio...' : 'Nhấn Phát Audio để nghe và trả lời câu hỏi bên dưới'}
                </div>
              </div>

              <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap', alignItems: 'center' }}>
                <select
                  aria-label="Tốc độ đọc"
                  className="select"
                  style={{ width: 'auto', padding: '0.38rem 0.6rem', fontSize: '0.82rem' }}
                  value={listeningRate}
                  onChange={(e) => setListeningRate(Number(e.target.value))}
                >
                  <option value={0.75}>0.75x (Chậm)</option>
                  <option value={0.92}>0.92x (Chuẩn)</option>
                  <option value={1.08}>1.08x (Nhanh)</option>
                </select>

                {!isPlayingAudio ? (
                  <button
                    type="button"
                    className="btn btn-accent btn-sm"
                    onClick={() => speakSample(currentTrack.audioText, listeningRate)}
                  >
                    <Volume2 size={15} /> Phát Audio
                  </button>
                ) : (
                  <button
                    type="button"
                    className="btn btn-sm"
                    style={{ background: '#ef4444', color: '#fff' }}
                    onClick={stopAudio}
                  >
                    <Square size={13} /> Dừng
                  </button>
                )}

                <button type="button" className="btn btn-outline btn-sm" onClick={() => setShowListeningTranscript((v) => !v)}>
                  {showListeningTranscript ? 'Ẩn Transcript' : 'Xem Transcript'}
                </button>
              </div>
            </div>

            {showListeningTranscript && (
              <div style={{ fontSize: '0.88rem', padding: '0.85rem 1rem', borderRadius: 14, background: '#f8fafc', border: '1.5px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <div><strong>Transcript (EN):</strong> “{currentTrack.audioText}”</div>
                <div style={{ color: 'var(--text-muted)' }}><strong>Tóm tắt (VI):</strong> {currentTrack.viSummary}</div>
              </div>
            )}

            {/* Bài tập trắc nghiệm Listening */}
            <QuizRunner
              key={currentTrack.id}
              title={`Bài tập Nghe hiểu: ${currentTrack.title}`}
              questions={currentTrack.questions}
              mode="practice"
              onRecordAttempt={handleRecordListeningAttempt}
              onAskAi={onAskAi}
            />
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // VIEW 1: GIAO DIỆN BẮT ĐẦU (GAMIFIED ISLAND MAP + DAILY GOALS + VOCAB CARDS + LEVEL UP!)
  // =========================================================================
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.35rem' }}>
      {/* Hero Gamified Island Map + Cute Kitty Mascot */}
      <section className="home-hero" aria-labelledby="home-hero-title">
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

        <div className="home-hero-copy">
          <span className="home-eyebrow">YOUR ENGLISH LEARNING JOURNEY</span>
          <h1 id="home-hero-title">Học tiếng Anh thông minh,<br />tiến bộ mỗi ngày.</h1>
          <p>Học từ vựng, ngữ pháp và kỹ năng theo lộ trình của riêng bạn — từng bước nhỏ tạo nên tiến bộ lớn.</p>
        </div>

        {/* Rich Illustrated Island Path + Cute Waving Kitty */}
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

            <circle cx="835" cy="36" r="26" fill="rgba(254, 240, 138, 0.4)" />
            <circle cx="835" cy="36" r="17" fill="url(#sunGrad2)" />
            <circle className="sparkle-twinkle" cx="250" cy="24" r="3" fill="#ffffff" />
            <circle className="sparkle-twinkle" cx="555" cy="22" r="3.5" fill="#fef08a" />
            <circle className="sparkle-twinkle" cx="760" cy="28" r="2.5" fill="#ffffff" />

            <g fill="rgba(255,255,255,0.92)">
              <ellipse cx="120" cy="38" rx="44" ry="15" />
              <ellipse cx="150" cy="31" rx="28" ry="14" />
              <ellipse cx="430" cy="28" rx="38" ry="12" opacity="0.8" />
              <ellipse cx="670" cy="36" rx="48" ry="14" />
              <ellipse cx="705" cy="30" rx="28" ry="12" />
            </g>

            <rect x="0" y="102" width="900" height="103" fill="url(#oceanGrad2)" rx="18" />
            <path d="M30 162 Q 100 150 170 162 T 310 162 T 450 162 T 590 162 T 730 162 T 870 162" stroke="rgba(255,255,255,0.4)" strokeWidth="3" fill="none" />
            <path d="M60 184 Q 140 174 220 184 T 380 184 T 540 184 T 700 184 T 860 184" stroke="rgba(255,255,255,0.22)" strokeWidth="2.5" fill="none" />

            <g className="boat-bob" transform="translate(335, 82)">
              <path d="M4 22 H34 L28 30 H10 Z" fill="#fb7185" />
              <path d="M18 4 L18 21 L32 21 Z" fill="#ffffff" />
              <path d="M16 8 L16 21 L7 21 Z" fill="#fde047" />
            </g>

            <path
              d="M 110 122 Q 200 156 290 134 T 460 116 T 625 134 T 785 114"
              stroke="#ffffff"
              strokeWidth="5"
              strokeDasharray="10 10"
              fill="none"
              strokeLinecap="round"
            />

            <ellipse cx="110" cy="134" rx="68" ry="22" fill="#fde68a" />
            <ellipse cx="110" cy="126" rx="56" ry="17" fill="#4ade80" />
            <circle cx="80" cy="126" r="3.5" fill="#f472b6" />
            <circle cx="140" cy="128" r="3.5" fill="#fef08a" />
            <circle cx="110" cy="84" r="27" fill="#fbbf24" stroke="#ffffff" strokeWidth="4" />
            <path d="M98 104 L92 122 L106 114 L110 122 L114 114 L128 122 L122 104" fill="#f97316" />
            <path d="M100 92 L110 74 L120 92 Z" fill="#b45309" />

            <ellipse cx="290" cy="144" rx="52" ry="18" fill="#fde68a" />
            <ellipse cx="290" cy="136" rx="42" ry="13" fill="#4ade80" />
            <circle cx="290" cy="134" r="7" fill="#86efac" />

            <ellipse cx="460" cy="124" rx="66" ry="22" fill="rgba(255,255,255,0.35)" />
            <ellipse cx="460" cy="124" rx="58" ry="20" fill="#fde68a" />
            <ellipse cx="460" cy="116" rx="47" ry="14" fill="#22c55e" />

            <g transform="translate(428, 42)">
              <g className="mascot-float">
                <rect x="48" y="-12" width="114" height="24" rx="12" fill="#ffffff" />
                <text x="105" y="4" textAnchor="middle" fontSize="11" fontWeight="800" fill="#db2777">Meow! Cùng học! ✨</text>
                <path d="M13 30 L17 12 L28 24 Z" fill="#ffffff" stroke="#fbcfe8" strokeWidth="2" />
                <path d="M51 30 L47 12 L36 24 Z" fill="#ffffff" stroke="#fbcfe8" strokeWidth="2" />
                <path d="M16 27 L19 16 L25 24 Z" fill="#f9a8d4" />
                <path d="M48 27 L45 16 L39 24 Z" fill="#f9a8d4" />
                <ellipse cx="32" cy="48" rx="20" ry="19" fill="#ffffff" stroke="#fbcfe8" strokeWidth="2" />
                <ellipse cx="32" cy="36" rx="21" ry="17" fill="#ffffff" stroke="#fbcfe8" strokeWidth="2" />
                <circle cx="17" cy="40" r="3.8" fill="#fbcfe8" />
                <circle cx="47" cy="40" r="3.8" fill="#fbcfe8" />
                <circle cx="24" cy="35" r="4.2" fill="#1e293b" />
                <circle cx="40" cy="35" r="4.2" fill="#1e293b" />
                <circle cx="22.5" cy="33.5" r="1.5" fill="#ffffff" />
                <circle cx="38.5" cy="33.5" r="1.5" fill="#ffffff" />
                <ellipse cx="32" cy="39" rx="2.5" ry="1.8" fill="#f472b6" />
                <path d="M29 42 Q32 45 35 42" stroke="#64748b" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                <line x1="10" y1="36" x2="18" y2="38" stroke="#cbd5e1" strokeWidth="1.4" />
                <line x1="10" y1="41" x2="18" y2="41" stroke="#cbd5e1" strokeWidth="1.4" />
                <line x1="54" y1="36" x2="46" y2="38" stroke="#cbd5e1" strokeWidth="1.4" />
                <line x1="54" y1="41" x2="46" y2="41" stroke="#cbd5e1" strokeWidth="1.4" />
                <path d="M20 51 Q32 55 44 51" stroke="#f472b6" strokeWidth="3.5" fill="none" strokeLinecap="round" />
                <circle cx="32" cy="55" r="3.5" fill="#fbbf24" />
              </g>
            </g>

            <ellipse cx="625" cy="142" rx="52" ry="18" fill="#fde68a" />
            <ellipse cx="625" cy="134" rx="41" ry="13" fill="#4ade80" />
            <path d="M609 134 L620 118 L633 124 L641 134 Z" fill="#94a3b8" />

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
          <button type="submit" className="btn btn-primary" style={{ whiteSpace: 'nowrap', flexShrink: 0 }}>
            <Search size={16} /> Tra cứu
          </button>
        </form>
      </section>

      {/* ĐÚNG 3 THẺ LỰA CHỌN ĐIỀU HƯỚNG CHÍNH: HỌC TẬP | GAME | LUYỆN 3 KỸ NĂNG */}
      <section aria-label="3 lựa chọn điều hướng chính">
        <div className="pd-home-grid">
          {/* 1. Học tập */}
          <div
            role="button"
            tabIndex={0}
            className="pd-main-card"
            style={{ borderColor: '#93c5fd', background: 'linear-gradient(155deg, #ffffff 0%, #eff6ff 100%)' }}
            onClick={() => setView('study-menu')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setView('study-menu');
              }
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 18,
                  background: 'linear-gradient(135deg, #3b82f6, #2563eb)',
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 8px 18px rgba(37, 99, 235, 0.25)'
                }}
              >
                <GraduationCap size={28} />
              </div>
              <span className="badge badge-blue">5 mục học tập</span>
            </div>

            <div>
              <h3 style={{ margin: '0 0 0.3rem', fontSize: '1.3rem', color: '#1e3a8a' }}>1. Học tập</h3>
              <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                Study, Vocabulary, Grammar, Bài tập bổ sung và Quiz ngắn.
              </p>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontWeight: 800, fontSize: '0.88rem', color: '#2563eb' }}>
              <span>Mở danh sách học tập</span>
              <ArrowRight size={16} />
            </div>
          </div>

          {/* 2. Game */}
          <div
            role="button"
            tabIndex={0}
            className="pd-main-card"
            style={{ borderColor: '#f9a8d4', background: 'linear-gradient(155deg, #ffffff 0%, #fdf2f8 100%)' }}
            onClick={() => onNavigate('games')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onNavigate('games');
              }
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 18,
                  background: 'linear-gradient(135deg, #f472b6, #a855f7)',
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 8px 18px rgba(168, 85, 247, 0.25)'
                }}
              >
                <Gamepad2 size={28} />
              </div>
              <span className="badge badge-amber">2 chế độ chơi</span>
            </div>

            <div>
              <h3 style={{ margin: '0 0 0.3rem', fontSize: '1.3rem', color: '#9d174d' }}>2. Game</h3>
              <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                8 English Mini-Games &amp; Chinh phục Hầm ngục Kiến thức 3D.
              </p>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontWeight: 800, fontSize: '0.88rem', color: '#be185d' }}>
              <span>Vào khu vực Game</span>
              <ArrowRight size={16} />
            </div>
          </div>

          {/* 3. Luyện 3 kỹ năng */}
          <div
            role="button"
            tabIndex={0}
            className="pd-main-card"
            style={{ borderColor: '#6ee7b7', background: 'linear-gradient(155deg, #ffffff 0%, #ecfdf5 100%)' }}
            onClick={() => setView('skills-menu')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setView('skills-menu');
              }
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 18,
                  background: 'linear-gradient(135deg, #34d399, #059669)',
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 8px 18px rgba(5, 150, 105, 0.25)'
                }}
              >
                <Layers size={28} />
              </div>
              <span className="badge badge-green">3 kỹ năng</span>
            </div>

            <div>
              <h3 style={{ margin: '0 0 0.3rem', fontSize: '1.3rem', color: '#065f46' }}>3. Luyện 3 kỹ năng</h3>
              <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                Viết (Writing), Nghe (Listening) và Đọc / Ngữ pháp ứng dụng.
              </p>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontWeight: 800, fontSize: '0.88rem', color: '#047857' }}>
              <span>Chọn kỹ năng luyện tập</span>
              <ArrowRight size={16} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
