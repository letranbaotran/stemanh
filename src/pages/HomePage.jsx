import React, { useState, useEffect } from 'react';
import {
  GraduationCap,
  Gamepad2,
  BookOpen,
  ArrowRight,
  Clock,
  Flame,
  CheckCircle2,
  Target
} from 'lucide-react';
import CatBuddy from '../components/CatBuddy';
import { ALL_STUDY_LESSONS } from '../data/studyData';
import { api } from '../services/api';

function getTimeLeftToday() {
  const now = new Date();
  const end = new Date(now);
  end.setHours(23, 59, 59, 999);
  const diff = Math.max(0, end.getTime() - now.getTime());
  const h = Math.floor(diff / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);
  return `${String(h).padStart(2, '0')}g ${String(m).padStart(2, '0')}p ${String(s).padStart(2, '0')}s`;
}

export default function HomePage({ onNavigate, analytics }) {
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeftToday());
  const [streak, setStreak] = useState(() => api.getStreak());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeLeftToday());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const todayStr = new Date().toISOString().slice(0, 10);
  const checkedInToday = streak.lastCheckInDate === todayStr;

  const handleCheckIn = () => {
    const updated = api.checkInStreak();
    setStreak(updated);
  };

  const ov = analytics?.overview;
  const lessonsDone = ov?.totalCompletedLessons ?? 0;
  const totalLessons = ov?.totalLessons ?? ALL_STUDY_LESSONS.length;
  const learnedCount = api.getLearnedWords().length;
  const dungeonProgress = api.getEnglishDungeonProgress();
  const dungeonXp = dungeonProgress.xp || 0;
  const dungeonRoomsDone = (dungeonProgress.completedRooms || []).length;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem', maxWidth: 1120, margin: '0 auto', paddingTop: '0.5rem' }}>
      {/* WATERCOLOR SUNNY BANNER WITH MULTIPLE CATS, DEADLINE & STREAK */}
      <section
        style={{
          background: 'linear-gradient(135deg, #fffbeb 0%, #fef3c7 52%, #ecfdf5 100%)',
          border: '1.5px solid #eadbc8',
          borderRadius: 32,
          padding: '2.25rem 2.35rem',
          minHeight: 240,
          boxShadow: '0 14px 34px -12px rgba(140, 122, 107, 0.22)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: '1.5rem'
        }}
      >
        {/* Top Row: Cat Buddy + Message + Cute Cat Trio */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1.2rem' }}>
          <CatBuddy
            size={94}
            mood={checkedInToday ? 'celebrate' : 'happy'}
            message="Hãy cùng mình học nào! 🐾 Hoàn thành bài hôm nay để giữ chuỗi cùng tụi mình nhé!"
          />

          {/* Cute Mini Cat Friends (Neko-to-Jiichan style) */}
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: '0.65rem' }} aria-hidden="true">
            {/* Gray Kitty */}
            <svg viewBox="0 0 64 60" width="64" height="60" className="mascot-float">
              <polygon points="12,26 16,8 28,20" fill="#cbd5e1" stroke="#785a46" strokeWidth="2" strokeLinejoin="round" />
              <polygon points="52,26 48,8 36,20" fill="#cbd5e1" stroke="#785a46" strokeWidth="2" strokeLinejoin="round" />
              <ellipse cx="32" cy="36" rx="22" ry="18" fill="#e2e8f0" stroke="#785a46" strokeWidth="2" />
              <circle cx="24" cy="34" r="2.5" fill="#4a3b32" />
              <circle cx="40" cy="34" r="2.5" fill="#4a3b32" />
              <ellipse cx="19" cy="39" rx="3.5" ry="2" fill="#fda4af" opacity="0.6" />
              <ellipse cx="45" cy="39" rx="3.5" ry="2" fill="#fda4af" opacity="0.6" />
              <path d="M29 40 Q32 43 35 40" fill="none" stroke="#785a46" strokeWidth="1.8" strokeLinecap="round" />
            </svg>

            {/* Calico Kitty */}
            <svg viewBox="0 0 64 60" width="68" height="64" className="boat-bob">
              <polygon points="12,26 16,8 28,20" fill="#fbbf24" stroke="#785a46" strokeWidth="2" strokeLinejoin="round" />
              <polygon points="52,26 48,8 36,20" fill="#785a46" stroke="#785a46" strokeWidth="2" strokeLinejoin="round" />
              <ellipse cx="32" cy="36" rx="22" ry="18" fill="#fffdf8" stroke="#785a46" strokeWidth="2" />
              <path d="M16 24 Q24 22 26 30" fill="#fbbf24" opacity="0.8" />
              <circle cx="24" cy="34" r="2.5" fill="#4a3b32" />
              <circle cx="40" cy="34" r="2.5" fill="#4a3b32" />
              <ellipse cx="19" cy="39" rx="3.5" ry="2" fill="#fda4af" opacity="0.6" />
              <ellipse cx="45" cy="39" rx="3.5" ry="2" fill="#fda4af" opacity="0.6" />
              <path d="M29 40 Q32 43 35 40" fill="none" stroke="#785a46" strokeWidth="1.8" strokeLinecap="round" />
            </svg>

            {/* Cream Siamese Kitty */}
            <svg viewBox="0 0 64 60" width="64" height="60" className="mascot-float">
              <polygon points="12,26 16,8 28,20" fill="#a1887f" stroke="#785a46" strokeWidth="2" strokeLinejoin="round" />
              <polygon points="52,26 48,8 36,20" fill="#a1887f" stroke="#785a46" strokeWidth="2" strokeLinejoin="round" />
              <ellipse cx="32" cy="36" rx="22" ry="18" fill="#fffbeb" stroke="#785a46" strokeWidth="2" />
              <ellipse cx="32" cy="38" rx="11" ry="8" fill="#a1887f" opacity="0.7" />
              <circle cx="24" cy="34" r="2.5" fill="#4a3b32" />
              <circle cx="40" cy="34" r="2.5" fill="#4a3b32" />
              <path d="M29 40 Q32 43 35 40" fill="none" stroke="#fffbeb" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </div>
        </div>

        {/* 7-Day Streak Paw Strip */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '0.82rem', fontWeight: 800, color: '#785a46', marginRight: '0.25rem' }}>
            Hành trình 7 ngày:
          </span>
          {[1, 2, 3, 4, 5, 6, 7].map((day) => {
            const active = streak.count >= day;
            return (
              <div
                key={day}
                style={{
                  padding: '0.32rem 0.72rem',
                  borderRadius: 999,
                  fontSize: '0.78rem',
                  fontWeight: 800,
                  background: active ? '#fef3c7' : 'rgba(255,255,255,0.78)',
                  border: active ? '1.5px solid #f59e0b' : '1.5px solid #eadbc8',
                  color: active ? '#b45309' : '#8c7a6b'
                }}
              >
                {active ? `🐾 Ngày ${day}` : `Ngày ${day}`}
              </div>
            );
          })}
        </div>

        {/* Bottom Row: Daily Deadline + Streak Tracker + Stats */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '0.85rem',
            paddingTop: '1rem',
            borderTop: '1px dashed #e6d7c3'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
            {/* Deadline Countdown */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                background: '#ffffff',
                border: '1.5px solid #fed7aa',
                borderRadius: 999,
                padding: '0.4rem 0.9rem',
                fontSize: '0.84rem',
                fontWeight: 800,
                color: '#b45309'
              }}
            >
              <Clock size={15} /> Deadline hôm nay: <span style={{ fontVariantNumeric: 'tabular-nums' }}>{timeLeft}</span>
            </div>

            {/* Daily Streak Counter */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                background: '#ffffff',
                border: '1.5px solid #fecdd3',
                borderRadius: 999,
                padding: '0.4rem 0.9rem',
                fontSize: '0.84rem',
                fontWeight: 800,
                color: '#be123c'
              }}
            >
              <Flame size={15} /> Chuỗi học: {streak.count} ngày
            </div>

            {/* Check-in Button */}
            <button
              type="button"
              onClick={handleCheckIn}
              className={`btn btn-sm ${checkedInToday ? 'btn-outline' : 'btn-accent'}`}
              style={{ padding: '0.42rem 0.95rem', fontSize: '0.83rem' }}
            >
              {checkedInToday ? (
                <><CheckCircle2 size={14} color="#059669" /> Đã điểm danh hôm nay 🐾</>
              ) : (
                <>Điểm danh giữ chuỗi 🐾</>
              )}
            </button>
          </div>

          <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
            <span className="badge" style={{ background: 'rgba(255,255,255,0.9)', border: '1.5px solid #e6d7c3', color: '#5c4b41', padding: '0.36rem 0.8rem', fontSize: '0.82rem' }}>
              📚 {lessonsDone}/{totalLessons} bài
            </span>
            <span className="badge" style={{ background: 'rgba(255,255,255,0.9)', border: '1.5px solid #e6d7c3', color: '#5c4b41', padding: '0.36rem 0.8rem', fontSize: '0.82rem' }}>
              🐾 {learnedCount} từ
            </span>
            <span className="badge" style={{ background: 'rgba(255,255,255,0.9)', border: '1.5px solid #e6d7c3', color: '#5c4b41', padding: '0.36rem 0.8rem', fontSize: '0.82rem' }}>
              🏰 {dungeonRoomsDone}/6 phòng • {dungeonXp} XP
            </span>
          </div>
        </div>
      </section>

      {/* 3 Ô CHÍNH PHONG CÁCH MÀU NƯỚC NHẸ NHÀNG */}
      <section className="grid-3" style={{ gap: '1.5rem' }}>
        {/* Ô 1: HỌC TẬP */}
        <div
          className="card card-interactive"
          style={{
            background: 'linear-gradient(180deg, #f0f9ff 0%, #ffffff 75%)',
            border: '1.5px solid #bae6fd',
            padding: '2.35rem',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '1.5rem',
            minHeight: 345,
            borderRadius: 32
          }}
        >
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.15rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div
                  className="mascot-float"
                  style={{
                    width: 68,
                    height: 68,
                    borderRadius: 22,
                    background: '#e0f2fe',
                    border: '1.5px solid #7dd3fc',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#0284c7'
                  }}
                >
                  <GraduationCap size={32} />
                </div>
                <span style={{ fontSize: '1.65rem' }}>🌱</span>
              </div>

              <span
                style={{
                  background: '#ffffff',
                  border: '1.5px solid #bae6fd',
                  borderRadius: 999,
                  padding: '0.35rem 0.95rem',
                  fontSize: '0.84rem',
                  fontWeight: 800,
                  color: '#0369a1'
                }}
              >
                Học tập
              </span>
            </div>

            <h2 style={{ fontSize: '1.9rem', color: '#0c4a6e', marginBottom: '0.6rem' }}>
              Học Tập &amp; Từ Điển
            </h2>
            <p style={{ margin: 0, fontSize: '1rem', color: '#5c4b41', fontWeight: 600, lineHeight: 1.65 }}>
              Học ngữ pháp Cơ bản &amp; Nâng cao, cấu trúc câu, Phrasal Verbs, Idioms và tra Từ điển chuẩn IPA nhẹ nhàng như đọc truyện.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn btn-primary"
              style={{ flex: 1, minWidth: 170, padding: '0.9rem 1.35rem', fontSize: '0.98rem' }}
              onClick={() => onNavigate('study')}
            >
              Vào Học tập <ArrowRight size={17} />
            </button>
            <button
              type="button"
              className="btn btn-outline"
              style={{ padding: '0.9rem 1.3rem', fontSize: '0.98rem' }}
              onClick={() => onNavigate('dictionary')}
            >
              <BookOpen size={17} /> Từ điển
            </button>
          </div>
        </div>

        {/* Ô 2: GAME */}
        <div
          className="card card-interactive"
          style={{
            background: 'linear-gradient(180deg, #fffbeb 0%, #ffffff 75%)',
            border: '1.5px solid #fde68a',
            padding: '2.35rem',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '1.5rem',
            minHeight: 345,
            borderRadius: 32
          }}
        >
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.15rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div
                  className="mascot-float"
                  style={{
                    width: 68,
                    height: 68,
                    borderRadius: 22,
                    background: '#fef3c7',
                    border: '1.5px solid #fcd34d',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#d97706'
                  }}
                >
                  <Gamepad2 size={32} />
                </div>
                <span style={{ fontSize: '1.65rem' }}>🐾</span>
              </div>

              <span
                style={{
                  background: '#ffffff',
                  border: '1.5px solid #fde68a',
                  borderRadius: 999,
                  padding: '0.35rem 0.95rem',
                  fontSize: '0.84rem',
                  fontWeight: 800,
                  color: '#b45309'
                }}
              >
                Phiêu lưu
              </span>
            </div>

            <h2 style={{ fontSize: '1.9rem', color: '#78350f', marginBottom: '0.6rem' }}>
              Game (Hầm Ngục Mèo)
            </h2>
            <p style={{ margin: 0, fontSize: '1rem', color: '#5c4b41', fontWeight: 600, lineHeight: 1.65 }}>
              Khám phá 6 căn phòng English Dungeon cùng đàn mèo dễ thương: đoán từ, ghép từ, hoàn thành câu để nhận XP!
            </p>
          </div>

          <button
            type="button"
            className="btn btn-accent"
            style={{ width: '100%', padding: '0.9rem 1.35rem', fontSize: '0.98rem' }}
            onClick={() => onNavigate('games')}
          >
            Chơi Hầm Ngục Mèo ngay <ArrowRight size={17} />
          </button>
        </div>

        {/* Ô 3: BÀI TẬP CHUYÊN DỤNG */}
        <div
          className="card card-interactive"
          style={{
            background: 'linear-gradient(180deg, #f5f3ff 0%, #ffffff 75%)',
            border: '1.5px solid #ddd6fe',
            padding: '2.1rem',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '1.4rem',
            minHeight: 345,
            borderRadius: 32
          }}
        >
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.15rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div
                  className="mascot-float"
                  style={{
                    width: 68,
                    height: 68,
                    borderRadius: 22,
                    background: '#ede9fe',
                    border: '1.5px solid #c4b5fd',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#6d28d9'
                  }}
                >
                  <Target size={32} />
                </div>
                <span style={{ fontSize: '1.65rem' }}>🎯</span>
              </div>

              <span
                style={{
                  background: '#ffffff',
                  border: '1.5px solid #ddd6fe',
                  borderRadius: 999,
                  padding: '0.35rem 0.95rem',
                  fontSize: '0.84rem',
                  fontWeight: 800,
                  color: '#6d28d9'
                }}
              >
                Nâng cao B2–C1
              </span>
            </div>

            <h2 style={{ fontSize: '1.75rem', color: '#4c1d95', marginBottom: '0.6rem' }}>
              Bài Tập Chuyên Dụng
            </h2>
            <p style={{ margin: 0, fontSize: '0.96rem', color: '#5c4b41', fontWeight: 600, lineHeight: 1.65 }}>
              Kết hợp thử thách khó: Đọc hiểu B2–C1, điền từ học thuật và luyện phát âm chấm điểm bằng giọng nói.
            </p>
          </div>

          <button
            type="button"
            className="btn"
            style={{
              width: '100%',
              padding: '0.9rem 1.35rem',
              fontSize: '0.98rem',
              background: 'linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%)',
              color: '#ffffff',
              boxShadow: '0 6px 18px rgba(109, 40, 217, 0.25)'
            }}
            onClick={() => onNavigate('specialized')}
          >
            Làm Bài Tập Chuyên Dụng <ArrowRight size={17} />
          </button>
        </div>
      </section>
    </div>
  );
}
