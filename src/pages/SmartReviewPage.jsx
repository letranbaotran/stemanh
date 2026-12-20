import React, { useState, useEffect } from 'react';
import { Target, RefreshCw, BookOpen, AlertTriangle, ArrowLeft } from 'lucide-react';
import { api } from '../services/api';
import QuizRunner from '../components/QuizRunner';

export default function SmartReviewPage({ analytics, onRefreshState, onNavigate, onAskAi }) {
  const [reviewQuiz, setReviewQuiz] = useState(null);
  const [loading, setLoading] = useState(false);

  const gaps = analytics?.knowledgeGaps;
  const recommendedLessons = analytics?.recommendedLessons || [];

  const loadReviewQuiz = async () => {
    setLoading(true);
    try {
      const rec = await api.getRecommendations({ count: 6 });
      setReviewQuiz(rec);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (gaps?.hasEnoughData) {
      loadReviewQuiz();
    }
  }, [gaps?.hasEnoughData]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {onNavigate && (
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
          <button type="button" className="btn btn-outline btn-sm" onClick={() => onNavigate('home')}>
            <ArrowLeft size={14} /> Quay lại màn hình chính
          </button>
          <button type="button" className="btn btn-primary btn-sm" onClick={() => onNavigate('analytics')}>
            Xem Phân tích lỗ hổng (Analytics) →
          </button>
        </div>
      )}
      <div className="card" style={{ padding: '1.15rem 1.35rem' }}>
        <h2 style={{ marginBottom: '0.35rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Target size={23} color="var(--primary)" /> SMART REVIEW – Ôn tập thông minh dựa trên dữ liệu
        </h2>
        <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)' }}>
          Tự động tổng hợp lỗi sai, xác định lỗ hổng kiến thức và tạo bộ câu hỏi ôn tập cá nhân hóa.
        </p>
      </div>

      {!gaps?.hasEnoughData ? (
        <div className="card">
          <div className="alert alert-warning" style={{ display: 'flex', gap: '0.6rem', alignItems: 'flex-start' }}>
            <AlertTriangle size={20} style={{ flexShrink: 0, marginTop: 2 }} />
            <div>
              <strong>Chưa đủ dữ liệu để kích hoạt Smart Review:</strong> {gaps?.message || 'Hãy làm ít nhất 3 câu hỏi ở Vocabulary, Grammar hoặc Quick Test.'}
              <div style={{ marginTop: '0.65rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                <button className="btn btn-primary btn-sm" onClick={() => onNavigate('quick-test')}>
                  Làm Quick Test / Placement Test ngay
                </button>
                <button className="btn btn-outline btn-sm" onClick={() => onNavigate('exercises')}>
                  Luyện tập bài tập
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <>
          <div className="grid-2">
            <div className="card">
              <h3>Nhóm kiến thức cần ưu tiên ôn tập</h3>
              {gaps.weakTags.length === 0 ? (
                <div className="alert alert-success">
                  Hiện tại chưa có nhóm kiến thức nào dưới 70%. Bạn có thể luyện tập nâng cao để duy trì phong độ!
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  {gaps.weakTags.map((t) => (
                    <div key={t.tag} style={{ padding: '0.7rem 0.9rem', borderRadius: 10, background: 'var(--danger-soft)', display: 'flex', justifyContent: 'space-between' }}>
                      <div>
                        <strong>{t.tag}</strong>
                        <div style={{ fontSize: '0.82rem', color: '#7f1d1d' }}>Đúng {t.correct}/{t.attempts} câu</div>
                      </div>
                      <strong style={{ color: '#b91c1c' }}>{t.accuracy}%</strong>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="card">
              <h3>Bài học được đề xuất ôn lại</h3>
              {recommendedLessons.length === 0 ? (
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                  Chưa có bài học cụ thể cần ôn lại gấp. Hãy tiếp tục lộ trình Study Basic/Advanced.
                </p>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  {recommendedLessons.map((l) => (
                    <div key={l.id} style={{ padding: '0.75rem', borderRadius: 10, background: 'var(--surface-soft)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                      <div>
                        <strong>{l.title}</strong> <span className="badge badge-blue">{l.track}</span>
                        <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{l.reason}</div>
                      </div>
                      <button className="btn btn-primary btn-sm" onClick={() => onNavigate('study')}>
                        <BookOpen size={14} /> Ôn bài
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
              <h3 style={{ margin: 0 }}>Bộ câu hỏi Ôn tập Thông minh (Targeted Review)</h3>
              <button className="btn btn-outline btn-sm" onClick={loadReviewQuiz} disabled={loading}>
                <RefreshCw size={14} /> Làm mới danh sách ôn tập
              </button>
            </div>

            {reviewQuiz?.items && (
              <QuizRunner
                key={`sr-${reviewQuiz.items.map((i) => i.id).join('-')}`}
                title="Smart Review Session"
                questions={reviewQuiz.items}
                mode="test"
                testType="smart-review"
                onCompleteTest={async (payload) => {
                  await api.submitTest(payload);
                  onRefreshState();
                }}
                onAskAi={onAskAi}
              />
            )}
          </div>
        </>
      )}
    </div>
  );
}

