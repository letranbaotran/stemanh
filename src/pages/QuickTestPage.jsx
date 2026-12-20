import React, { useState } from 'react';
import { Zap, Award, History } from 'lucide-react';
import { VOCABULARY_EXERCISES } from '../data/vocabularyData';
import { GRAMMAR_EXERCISES } from '../data/grammarData';
import QuizRunner from '../components/QuizRunner';
import { api } from '../services/api';

const FULL_BANK = [
  ...VOCABULARY_EXERCISES.map((q) => ({ ...q, category: 'vocabulary' })),
  ...GRAMMAR_EXERCISES.map((q) => ({ ...q, category: 'grammar' }))
];

// Balanced Placement Test across knowledge groups
const PLACEMENT_QUESTIONS = [
  FULL_BANK.find((q) => q.id === 'v-beg-1'),
  FULL_BANK.find((q) => q.id === 'g-mc-1'),
  FULL_BANK.find((q) => q.id === 'g-mc-2'),
  FULL_BANK.find((q) => q.id === 'v-int-1'),
  FULL_BANK.find((q) => q.id === 'g-mc-3'),
  FULL_BANK.find((q) => q.id === 'g-ec-1'),
  FULL_BANK.find((q) => q.id === 'v-adv-2'),
  FULL_BANK.find((q) => q.id === 'g-vc-2'),
  FULL_BANK.find((q) => q.id === 'g-sc-1'),
  FULL_BANK.find((q) => q.id === 'v-adv-4')
].filter(Boolean);

export default function QuickTestPage({ appState, onRefreshState, onAskAi }) {
  const [tab, setTab] = useState('quick'); // 'quick' | 'placement' | 'history'
  const [topicFilter, setTopicFilter] = useState('all');
  const [levelFilter, setLevelFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [questionCount, setQuestionCount] = useState(5);
  const [activeQuestions, setActiveQuestions] = useState(() => FULL_BANK.slice(0, 5));
  const [lastResult, setLastResult] = useState(null);

  const buildQuickTest = () => {
    let pool = FULL_BANK.filter((q) => {
      if (topicFilter === 'vocabulary' && q.category !== 'vocabulary') return false;
      if (topicFilter === 'grammar' && q.category !== 'grammar') return false;
      if (levelFilter !== 'all' && q.level !== levelFilter) return false;
      if (typeFilter !== 'all' && q.exerciseType !== typeFilter) return false;
      return true;
    });
    if (pool.length === 0) pool = FULL_BANK;
    const shuffled = [...pool].sort(() => Math.random() - 0.5).slice(0, questionCount);
    setActiveQuestions(shuffled);
    setLastResult(null);
  };

  const handleTestComplete = async (payload) => {
    const res = await api.submitTest({
      ...payload,
      topic: topicFilter,
      level: levelFilter
    });
    setLastResult(res.result);
    onRefreshState();
  };

  const testHistory = [...(appState?.testResults || [])].reverse();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <div className="card" style={{ padding: '1.15rem 1.35rem' }}>
        <h2 style={{ marginBottom: '0.35rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Zap size={23} color="var(--primary)" /> Hệ thống Kiểm tra &amp; Đánh giá (Quick Test &amp; Placement Test)
        </h2>
        <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          Kiểm tra nhanh tùy chỉnh theo chủ đề/cấp độ hoặc làm Placement Test đầu vào để phân tích năng lực theo từng nhóm kiến thức.
        </p>
      </div>

      <div className="tabs">
        <button className={`tab-btn ${tab === 'quick' ? 'active' : ''}`} onClick={() => { setTab('quick'); setLastResult(null); }}>
          <Zap size={15} style={{ verticalAlign: 'middle', marginRight: 5 }} /> Quick Test
        </button>
        <button className={`tab-btn ${tab === 'placement' ? 'active' : ''}`} onClick={() => { setTab('placement'); setLastResult(null); }}>
          <Award size={15} style={{ verticalAlign: 'middle', marginRight: 5 }} /> Placement Test (Đầu vào)
        </button>
        <button className={`tab-btn ${tab === 'history' ? 'active' : ''}`} onClick={() => setTab('history')}>
          <History size={15} style={{ verticalAlign: 'middle', marginRight: 5 }} /> Lịch sử kiểm tra ({testHistory.length})
        </button>
      </div>

      {lastResult && (
        <div className="card" style={{ borderLeft: '5px solid var(--accent)' }}>
          <h3 style={{ marginBottom: '0.5rem' }}>Kết quả vừa ghi nhận: {lastResult.title}</h3>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '0.85rem' }}>
            <span className="badge badge-blue">Điểm: {lastResult.scorePercent}%</span>
            <span className="badge badge-green">Đúng: {lastResult.correctCount}/{lastResult.totalQuestions}</span>
            <span className="badge badge-slate">Thời gian: {lastResult.durationSec}s</span>
            {lastResult.testType === 'placement' && (
              <span className="badge badge-amber">
                Trình độ đề xuất:{' '}
                {lastResult.scorePercent >= 80 ? 'ADVANCED' : lastResult.scorePercent >= 50 ? 'INTERMEDIATE' : 'BEGINNER'}
              </span>
            )}
          </div>
          <div>
            <strong>Phân tích theo từng nhóm kiến thức:</strong>
            <div className="grid-3" style={{ marginTop: '0.5rem', gap: '0.6rem' }}>
              {(lastResult.breakdown || []).map((b) => (
                <div key={b.tag} style={{ padding: '0.6rem 0.8rem', borderRadius: 10, background: 'var(--surface-soft)' }}>
                  <div style={{ fontSize: '0.82rem', fontWeight: 700 }}>{b.tag}</div>
                  <div style={{ fontSize: '0.85rem', color: b.accuracy >= 70 ? 'var(--accent-dark)' : '#b91c1c' }}>
                    {b.correct}/{b.total} câu ({b.accuracy}%)
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'quick' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="card grid-4" style={{ alignItems: 'end' }}>
            <div>
              <label style={{ fontSize: '0.82rem', fontWeight: 600 }}>Chủ đề / Kỹ năng</label>
              <select className="select" value={topicFilter} onChange={(e) => setTopicFilter(e.target.value)}>
                <option value="all">Tất cả (Vocab + Grammar)</option>
                <option value="vocabulary">Vocabulary</option>
                <option value="grammar">Grammar</option>
              </select>
            </div>
            <div>
              <label style={{ fontSize: '0.82rem', fontWeight: 600 }}>Cấp độ</label>
              <select className="select" value={levelFilter} onChange={(e) => setLevelFilter(e.target.value)}>
                <option value="all">Hỗn hợp (All)</option>
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
            </div>
            <div>
              <label style={{ fontSize: '0.82rem', fontWeight: 600 }}>Số lượng câu hỏi</label>
              <select className="select" value={questionCount} onChange={(e) => setQuestionCount(Number(e.target.value))}>
                <option value={5}>5 câu</option>
                <option value={10}>10 câu</option>
                <option value={15}>15 câu</option>
              </select>
            </div>
            <div>
              <button type="button" className="btn btn-primary" style={{ width: '100%' }} onClick={buildQuickTest}>
                Tạo đề Quick Test
              </button>
            </div>
          </div>

          <QuizRunner
            key={`qt-${activeQuestions.map((q) => q.id).join('-')}`}
            title={`Quick Test (${activeQuestions.length} câu)`}
            questions={activeQuestions}
            mode="test"
            testType="quick-test"
            onCompleteTest={handleTestComplete}
            onAskAi={onAskAi}
          />
        </div>
      )}

      {tab === 'placement' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="alert alert-info">
            <strong>Bài kiểm tra đầu vào (Placement Test):</strong> Gồm {PLACEMENT_QUESTIONS.length} câu hỏi phân tầng từ Beginner đến Advanced, đánh giá đồng thời Từ vựng, Thì, Giới từ, Bị động, Sửa lỗi và Câu điều kiện.
          </div>
          <QuizRunner
            key="placement-test"
            title="Placement Test – Đánh giá năng lực đầu vào"
            questions={PLACEMENT_QUESTIONS}
            mode="test"
            testType="placement"
            onCompleteTest={handleTestComplete}
            onAskAi={onAskAi}
          />
        </div>
      )}

      {tab === 'history' && (
        <div className="card">
          <h3>Lịch sử các bài kiểm tra đã lưu</h3>
          {testHistory.length === 0 ? (
            <p style={{ color: 'var(--text-muted)' }}>Chưa có bài kiểm tra nào được lưu. Hãy làm Quick Test hoặc Placement Test.</p>
          ) : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Thời gian</th>
                    <th>Tên bài kiểm tra</th>
                    <th>Loại</th>
                    <th>Số câu đúng</th>
                    <th>Điểm</th>
                    <th>Thời lượng</th>
                  </tr>
                </thead>
                <tbody>
                  {testHistory.map((t) => (
                    <tr key={t.id}>
                      <td>{new Date(t.timestamp).toLocaleString('vi-VN')}</td>
                      <td><strong>{t.title}</strong></td>
                      <td><span className="badge badge-blue">{t.testType}</span></td>
                      <td>{t.correctCount}/{t.totalQuestions}</td>
                      <td>
                        <strong style={{ color: t.scorePercent >= 70 ? 'var(--accent-dark)' : '#b91c1c' }}>
                          {t.scorePercent}%
                        </strong>
                      </td>
                      <td>{t.durationSec}s</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

