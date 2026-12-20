import React, { useState, useEffect } from 'react';
import { CheckCircle2, GraduationCap, ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';
import { STUDY_MODULES, ALL_STUDY_LESSONS } from '../data/studyData';
import QuizRunner from '../components/QuizRunner';
import { api } from '../services/api';

const LESSON_SECTIONS = [
  { id: 'intro', label: 'Introduction & Objectives' },
  { id: 'theory', label: 'Theory & Examples' },
  { id: 'mistakes', label: 'Common Mistakes' },
  { id: 'practice', label: 'Interactive Practice' },
  { id: 'minitest', label: 'Mini Test & Summary' }
];

export default function StudyPage({ appState, onRefreshState, onAskAi, initialLessonId = '', initialTrack = 'basic' }) {
  const [track, setTrack] = useState(initialTrack === 'advanced' ? 'advanced' : 'basic');
  const [selectedLessonId, setSelectedLessonId] = useState(() => {
    if (initialLessonId) return initialLessonId;
    const targetTrack = initialTrack === 'advanced' ? 'advanced' : 'basic';
    return STUDY_MODULES.find((m) => m.track === targetTrack)?.lessons[0]?.id || STUDY_MODULES[0].lessons[0].id;
  });
  const [activeSection, setActiveSection] = useState('intro');
  const [savingDone, setSavingDone] = useState(false);

  useEffect(() => {
    if (initialTrack === 'basic' || initialTrack === 'advanced') {
      setTrack(initialTrack);
      const firstOfTrack = STUDY_MODULES.find((m) => m.track === initialTrack)?.lessons[0];
      if (firstOfTrack && !initialLessonId) {
        setSelectedLessonId(firstOfTrack.id);
        setActiveSection('intro');
      }
    }
  }, [initialTrack, initialLessonId]);

  const modules = STUDY_MODULES.filter((m) => m.track === track);
  const currentLesson =
    ALL_STUDY_LESSONS.find((l) => l.id === selectedLessonId) || modules[0].lessons[0];

  const completedSet = new Set((appState?.completedLessons || []).map((c) => c.lessonId));
  const isCompleted = completedSet.has(currentLesson.id);

  const handleTrackSwitch = (newTrack) => {
    setTrack(newTrack);
    const firstOfTrack = STUDY_MODULES.find((m) => m.track === newTrack)?.lessons[0];
    if (firstOfTrack) {
      setSelectedLessonId(firstOfTrack.id);
      setActiveSection('intro');
    }
  };

  const handleMarkCompleted = async (miniTestScore = null) => {
    setSavingDone(true);
    try {
      await api.completeLesson({
        lessonId: currentLesson.id,
        track: currentLesson.track,
        moduleId: currentLesson.moduleId,
        miniTestScore
      });
      await onRefreshState();
    } finally {
      setSavingDone(false);
    }
  };

  const currentIdx = ALL_STUDY_LESSONS.findIndex((l) => l.id === currentLesson.id);
  const prevLesson = currentIdx > 0 ? ALL_STUDY_LESSONS[currentIdx - 1] : null;
  const nextLesson = currentIdx < ALL_STUDY_LESSONS.length - 1 ? ALL_STUDY_LESSONS[currentIdx + 1] : null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
        <div>
          <h2 style={{ marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <GraduationCap size={24} color="var(--primary)" /> STUDY – Lộ trình học tập Basic &amp; Advanced
          </h2>
          <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)' }}>
            Lộ trình Basic xây dựng nền tảng; lộ trình Advanced mở rộng chuyên sâu (không sao chép nội dung Basic).
          </p>
        </div>

        <div className="tabs" style={{ margin: 0 }}>
          <button
            className={`tab-btn ${track === 'basic' ? 'active' : ''}`}
            onClick={() => handleTrackSwitch('basic')}
          >
            A. BASIC (Cơ bản)
          </button>
          <button
            className={`tab-btn ${track === 'advanced' ? 'active' : ''}`}
            onClick={() => handleTrackSwitch('advanced')}
          >
            B. ADVANCED (Nâng cao)
          </button>
        </div>
      </div>

      <div className="grid-2" style={{ gridTemplateColumns: '320px 1fr', alignItems: 'start' }}>
        {/* Module & Lesson Sidebar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          {modules.map((mod) => (
            <div key={mod.id} className="card" style={{ padding: '0.95rem' }}>
              <div style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--primary)', marginBottom: '0.35rem' }}>
                {mod.title}
              </div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: '0 0 0.6rem' }}>
                {mod.description}
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                {mod.lessons.map((lesson) => {
                  const done = completedSet.has(lesson.id);
                  const active = currentLesson.id === lesson.id;
                  return (
                    <button
                      key={lesson.id}
                      type="button"
                      className={`nav-btn ${active ? 'active' : ''}`}
                      style={{ justifyContent: 'space-between', textAlign: 'left', padding: '0.5rem 0.65rem' }}
                      onClick={() => {
                        setSelectedLessonId(lesson.id);
                        setActiveSection('intro');
                      }}
                    >
                      <span>{lesson.title}</span>
                      {done && <CheckCircle2 size={15} color={active ? '#fff' : '#10b981'} />}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Lesson Detail */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.6rem' }}>
            <div>
              <span className={`badge ${currentLesson.track === 'basic' ? 'badge-blue' : 'badge-green'}`}>
                {currentLesson.track.toUpperCase()} • {currentLesson.moduleTitle}
              </span>
              <h2 style={{ margin: '0.4rem 0 0.15rem' }}>{currentLesson.title}</h2>
              <div style={{ color: 'var(--text-muted)', fontWeight: 600 }}>{currentLesson.viTitle}</div>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              <button
                type="button"
                className={`btn btn-sm ${isCompleted ? 'btn-accent' : 'btn-primary'}`}
                disabled={savingDone}
                onClick={() => handleMarkCompleted(null)}
              >
                <CheckCircle2 size={15} /> {isCompleted ? 'Đã hoàn thành' : 'Đánh dấu hoàn thành'}
              </button>
            </div>
          </div>

          {/* Section Navigation Bar */}
          <div className="tabs" style={{ marginBottom: 0 }}>
            {LESSON_SECTIONS.map((sec) => (
              <button
                key={sec.id}
                type="button"
                className={`tab-btn ${activeSection === sec.id ? 'active' : ''}`}
                onClick={() => setActiveSection(sec.id)}
              >
                {sec.label}
              </button>
            ))}
          </div>

          {activeSection === 'intro' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <h4>Lesson Introduction</h4>
                <p style={{ margin: 0 }}>{currentLesson.introduction}</p>
              </div>
              <div className="alert alert-info">
                <h4 style={{ margin: '0 0 0.4rem' }}>Learning Objectives (Mục tiêu bài học)</h4>
                <ul style={{ margin: 0, paddingLeft: '1.2rem' }}>
                  {currentLesson.objectives.map((obj, i) => <li key={i}>{obj}</li>)}
                </ul>
              </div>
            </div>
          )}

          {activeSection === 'theory' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <h4>Theory (Lý thuyết cốt lõi)</h4>
                <p style={{ margin: 0 }}>{currentLesson.theory}</p>
              </div>
              <div>
                <h4>Examples (Ví dụ minh họa)</h4>
                <div style={{ display: 'grid', gap: '0.5rem' }}>
                  {currentLesson.examples.map((ex, i) => (
                    <div key={i} style={{ padding: '0.7rem 0.9rem', background: 'var(--surface-soft)', borderRadius: 10 }}>
                      <div style={{ fontWeight: 600 }}>{ex.en}</div>
                      <div style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>→ {ex.vi}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeSection === 'mistakes' && (
            <div className="alert alert-warning">
              <h4 style={{ margin: '0 0 0.4rem' }}>Common Mistakes (Các lỗi học sinh hay mắc)</h4>
              <ul style={{ margin: 0, paddingLeft: '1.2rem' }}>
                {currentLesson.commonMistakes.map((m, i) => <li key={i}>{m}</li>)}
              </ul>
            </div>
          )}

          {activeSection === 'practice' && (
            <QuizRunner
              key={`study-p-${currentLesson.id}`}
              title="Interactive Practice"
              questions={currentLesson.practice.map((q) => ({
                ...q,
                topic: currentLesson.topic,
                knowledgeTag: currentLesson.tags[0] || currentLesson.topic,
                level: currentLesson.track === 'advanced' ? 'advanced' : 'beginner'
              }))}
              mode="practice"
              onRecordAttempt={async (attempts) => {
                await api.recordAttempts(attempts);
                onRefreshState();
              }}
              onAskAi={onAskAi}
            />
          )}

          {activeSection === 'minitest' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <QuizRunner
                key={`study-m-${currentLesson.id}`}
                title="Mini Test"
                questions={currentLesson.miniTest.map((q) => ({
                  ...q,
                  topic: currentLesson.topic,
                  knowledgeTag: currentLesson.tags[0] || currentLesson.topic,
                  level: currentLesson.track === 'advanced' ? 'advanced' : 'beginner'
                }))}
                mode="test"
                testType="lesson-mini-test"
                onCompleteTest={async (payload) => {
                  const res = await api.submitTest(payload);
                  await handleMarkCompleted(res.result?.scorePercent ?? null);
                }}
                onAskAi={onAskAi}
              />
              <div className="alert alert-success">
                <strong>Lesson Summary:</strong> {currentLesson.summary}
              </div>
            </div>
          )}

          {/* Prev / Next Lesson Footer */}
          <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '0.75rem', borderTop: '1px solid var(--border)' }}>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              disabled={!prevLesson}
              onClick={() => {
                if (prevLesson) {
                  setTrack(prevLesson.track);
                  setSelectedLessonId(prevLesson.id);
                  setActiveSection('intro');
                }
              }}
            >
              <ArrowLeft size={14} /> Bài trước
            </button>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              disabled={!nextLesson}
              onClick={() => {
                if (nextLesson) {
                  setTrack(nextLesson.track);
                  setSelectedLessonId(nextLesson.id);
                  setActiveSection('intro');
                }
              }}
            >
              Bài tiếp theo <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

