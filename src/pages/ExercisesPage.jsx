import React, { useState, useEffect } from 'react';
import { Dumbbell, Brain, RefreshCw } from 'lucide-react';
import { VOCABULARY_EXERCISES } from '../data/vocabularyData';
import { GRAMMAR_EXERCISES } from '../data/grammarData';
import QuizRunner from '../components/QuizRunner';
import { api } from '../services/api';

const ALL_EXERCISES = [
  ...VOCABULARY_EXERCISES.map((q) => ({ ...q, category: 'vocabulary' })),
  ...GRAMMAR_EXERCISES.map((q) => ({ ...q, category: 'grammar' }))
];

export default function ExercisesPage({ onRefreshState, onAskAi }) {
  const [modeTab, setModeTab] = useState('smart'); // 'smart' | 'filter'
  const [smartData, setSmartData] = useState(null);
  const [loadingSmart, setLoadingSmart] = useState(false);

  const [category, setCategory] = useState('all');
  const [level, setLevel] = useState('all');

  const loadSmartRecommendations = async () => {
    setLoadingSmart(true);
    try {
      const res = await api.getRecommendations({ count: 6 });
      setSmartData(res);
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingSmart(false);
    }
  };

  useEffect(() => {
    loadSmartRecommendations();
  }, []);

  const filtered = ALL_EXERCISES.filter((q) => {
    if (category !== 'all' && q.category !== category) return false;
    if (level !== 'all' && q.level !== level) return false;
    return true;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <div className="card" style={{ padding: '1.15rem 1.35rem' }}>
        <h2 style={{ marginBottom: '0.35rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Dumbbell size={23} color="var(--primary)" /> EXERCISES – Luyện tập thông minh &amp; Theo chủ đề
        </h2>
        <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          Kết hợp thuật toán Smart Question Recommendation (ưu tiên lỗ hổng kiến thức) và luyện tập tùy chọn theo kỹ năng/cấp độ.
        </p>
      </div>

      <div className="tabs">
        <button className={`tab-btn ${modeTab === 'smart' ? 'active' : ''}`} onClick={() => setModeTab('smart')}>
          <Brain size={15} style={{ verticalAlign: 'middle', marginRight: 5 }} /> Đề xuất thích ứng (Smart Recommendation)
        </button>
        <button className={`tab-btn ${modeTab === 'filter' ? 'active' : ''}`} onClick={() => setModeTab('filter')}>
          Lọc toàn bộ ngân hàng câu hỏi ({ALL_EXERCISES.length})
        </button>
      </div>

      {modeTab === 'smart' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="alert alert-info" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
            <div>
              <strong>Chiến lược thuật toán:</strong>{' '}
              {smartData?.strategy === 'adaptive_weighted'
                ? `Adaptive Weighted (Ưu tiên kiến thức yếu • Trình độ mục tiêu: ${smartData.targetLevel})`
                : 'Diagnostic Baseline (Thu thập dữ liệu nền tảng ban đầu)'}
            </div>
            <button className="btn btn-outline btn-sm" onClick={loadSmartRecommendations} disabled={loadingSmart}>
              <RefreshCw size={14} /> Tạo bộ câu hỏi mới
            </button>
          </div>

          {smartData?.items && (
            <QuizRunner
              key={`smart-${smartData.items.map((i) => i.id).join('-')}`}
              title="Bộ câu hỏi luyện tập được cá nhân hóa"
              questions={smartData.items}
              mode="practice"
              onRecordAttempt={async (attempts) => {
                await api.recordAttempts(attempts);
                onRefreshState();
              }}
              onAskAi={onAskAi}
            />
          )}
        </div>
      )}

      {modeTab === 'filter' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="card" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <div>
              <label style={{ fontSize: '0.82rem', fontWeight: 600 }}>Phân loại:</label>
              <select className="select" value={category} onChange={(e) => setCategory(e.target.value)} style={{ width: 180, marginLeft: 8 }}>
                <option value="all">Tất cả</option>
                <option value="vocabulary">Vocabulary</option>
                <option value="grammar">Grammar</option>
              </select>
            </div>
            <div>
              <label style={{ fontSize: '0.82rem', fontWeight: 600 }}>Cấp độ:</label>
              <select className="select" value={level} onChange={(e) => setLevel(e.target.value)} style={{ width: 180, marginLeft: 8 }}>
                <option value="all">Tất cả</option>
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
            </div>
          </div>

          <QuizRunner
            key={`filter-${category}-${level}`}
            title={`Ngân hàng bài tập (${filtered.length} câu)`}
            questions={filtered}
            mode="practice"
            onRecordAttempt={async (attempts) => {
              await api.recordAttempts(attempts);
              onRefreshState();
            }}
            onAskAi={onAskAi}
          />
        </div>
      )}
    </div>
  );
}

