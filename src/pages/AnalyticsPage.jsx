import React from 'react';
import { BarChart3, TrendingUp, AlertCircle, CheckCircle2, Brain, RotateCcw, ArrowLeft } from 'lucide-react';
import { api } from '../services/api';

function TagAccuracyChart({ tags }) {
  if (!tags || tags.length === 0) {
    return <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>Chưa có dữ liệu câu hỏi để vẽ biểu đồ.</p>;
  }
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
      {tags.map((t) => {
        const color =
          t.status === 'weak' ? '#ef4444' : t.status === 'mastered' ? '#10b981' : '#3b82f6';
        return (
          <div key={t.tag}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', marginBottom: 3 }}>
              <span>
                <strong>{t.tag}</strong>{' '}
                <span style={{ color: 'var(--text-muted)' }}>({t.correct}/{t.attempts} câu • TB {t.avgTimeSec}s)</span>
              </span>
              <strong style={{ color }}>{t.accuracy}%</strong>
            </div>
            <div className="progress-track">
              <div style={{ width: `${t.accuracy}%`, height: '100%', background: color, borderRadius: 999 }} />
            </div>
          </div>
        );
      })}
    </div>
  );
}

function PredictionChart({ prediction }) {
  if (!prediction || !prediction.canPredict) {
    return (
      <div className="alert alert-info">
        <strong>Chưa đủ dữ liệu dự đoán:</strong> {prediction?.message || 'Cần tối thiểu 3 bài kiểm tra đã lưu.'}
      </div>
    );
  }

  const pts = prediction.points;
  const w = 520;
  const h = 210;
  const pad = 34;
  const maxX = pts.length + 1;
  const toX = (x) => pad + ((x - 1) / Math.max(1, maxX - 1)) * (w - pad * 2);
  const toY = (y) => h - pad - (y / 100) * (h - pad * 2);

  const linePath = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${toX(p.x)} ${toY(p.y)}`).join(' ');
  const regY1 = Math.max(0, Math.min(100, prediction.intercept + prediction.slopePerSession * 1));
  const regYNext = prediction.nextSessionPredictedScore;

  return (
    <div>
      <svg viewBox={`0 0 ${w} ${h}`} style={{ width: '100%', maxWidth: '540px', background: '#f8fafc', borderRadius: 12, border: '1px solid var(--border)' }}>
        {[0, 25, 50, 75, 100].map((v) => (
          <g key={v}>
            <line x1={pad} y1={toY(v)} x2={w - pad} y2={toY(v)} stroke="#e2e8f0" strokeDasharray="3 3" />
            <text x={6} y={toY(v) + 4} fontSize="10" fill="#64748b">{v}%</text>
          </g>
        ))}

        {/* OLS Regression Line */}
        <line
          x1={toX(1)}
          y1={toY(regY1)}
          x2={toX(maxX)}
          y2={toY(regYNext)}
          stroke="#10b981"
          strokeWidth="2"
          strokeDasharray="6 4"
        />

        {/* Actual Scores */}
        <path d={linePath} fill="none" stroke="#1d4ed8" strokeWidth="2.5" />
        {pts.map((p) => (
          <g key={p.x}>
            <circle cx={toX(p.x)} cy={toY(p.y)} r="4.5" fill="#1d4ed8" />
            <text x={toX(p.x)} y={h - 10} textAnchor="middle" fontSize="10" fill="#475569">T{p.x}</text>
          </g>
        ))}

        {/* Predicted Next Point */}
        <circle cx={toX(maxX)} cy={toY(regYNext)} r="5" fill="#10b981" stroke="#fff" strokeWidth="1.5" />
        <text x={toX(maxX)} y={h - 10} textAnchor="middle" fontSize="10" fill="#047857" fontWeight="700">Dự đoán</text>
      </svg>

      <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginTop: '0.75rem', fontSize: '0.84rem' }}>
        <span className="badge badge-blue">Mô hình: {prediction.modelName}</span>
        <span className="badge badge-green">Dự đoán phiên tiếp theo: {prediction.nextSessionPredictedScore}%</span>
        <span className="badge badge-slate">
          MAE Model: {prediction.metrics.maeModel} vs Baseline: {prediction.metrics.maeBaseline}
        </span>
      </div>
      <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.5rem', marginBottom: 0 }}>
        Lưu ý khoa học: {prediction.caveat}
      </p>
    </div>
  );
}

export default function AnalyticsPage({ analytics, appState, onRefreshState, onNavigate }) {
  if (!analytics) {
    return <div className="card">Đang tải dữ liệu Learning Analytics...</div>;
  }

  const { overview, adaptive, knowledgeGaps, prediction, recommendedLessons } = analytics;
  const allTags = [
    ...(knowledgeGaps.weakTags || []),
    ...(knowledgeGaps.developingTags || []),
    ...(knowledgeGaps.masteredTags || [])
  ];

  const handleReset = async () => {
    if (!window.confirm('Bạn có chắc muốn đặt lại toàn bộ dữ liệu học tập thử nghiệm không?')) return;
    await api.resetProgress();
    onRefreshState();
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {onNavigate && (
        <div>
          <button type="button" className="btn btn-outline btn-sm" onClick={() => onNavigate('home')}>
            <ArrowLeft size={14} /> Quay lại màn hình chính
          </button>
        </div>
      )}
      <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
        <div>
          <h2 style={{ marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <BarChart3 size={23} color="var(--primary)" /> LEARNING ANALYTICS &amp; PERSONALIZED REPORT
          </h2>
          <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)' }}>
            Phân tích trực quan từ dữ liệu thực hành và kiểm tra thực tế được lưu trên hệ thống.
          </p>
        </div>
        <button type="button" className="btn btn-outline btn-sm" onClick={handleReset}>
          <RotateCcw size={14} /> Đặt lại dữ liệu demo
        </button>
      </div>

      {/* Overview KPIs */}
      <div className="grid-4">
        <div className="card">
          <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Bài học hoàn thành</div>
          <h2 style={{ margin: '0.25rem 0', color: 'var(--primary)' }}>
            {overview.totalCompletedLessons}/{overview.totalLessons}
          </h2>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            Basic: {overview.basicPercent}% • Adv: {overview.advancedPercent}%
          </div>
        </div>

        <div className="card">
          <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Tỷ lệ trả lời đúng</div>
          <h2 style={{ margin: '0.25rem 0', color: 'var(--accent-dark)' }}>
            {overview.overallAccuracy !== null ? `${overview.overallAccuracy}%` : 'Chưa có dữ liệu'}
          </h2>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            {overview.correctQuestions}/{overview.totalQuestionsAnswered} câu hỏi
          </div>
        </div>

        <div className="card">
          <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Số bài kiểm tra</div>
          <h2 style={{ margin: '0.25rem 0' }}>{overview.totalTestsTaken}</h2>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            Placement: {appState?.profile?.placementLevel || 'Chưa làm'}
          </div>
        </div>

        <div className="card">
          <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Mức Adaptive đề xuất</div>
          <h2 style={{ margin: '0.25rem 0', color: 'var(--primary)' }}>
            {adaptive.recommendedLevel.toUpperCase()}
          </h2>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            {adaptive.hasEnoughData ? `Gần đây: ${adaptive.recentAccuracy}%` : 'Đang thu thập dữ liệu'}
          </div>
        </div>
      </div>

      {/* Knowledge Gap Detection & Prediction */}
      <div className="grid-2">
        <div className="card">
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            <Brain size={19} color="var(--primary)" /> Phát hiện Lỗ hổng Kiến thức
          </h3>
          {!knowledgeGaps.hasEnoughData ? (
            <div className="alert alert-info">{knowledgeGaps.message}</div>
          ) : (
            <TagAccuracyChart tags={allTags} />
          )}

          {knowledgeGaps.commonErrorTypes?.length > 0 && (
            <div style={{ marginTop: '1rem' }}>
              <strong>Dạng câu hỏi thường mắc lỗi:</strong>
              <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', marginTop: 6 }}>
                {knowledgeGaps.commonErrorTypes.map((e) => (
                  <span key={e.type} className="badge badge-red">{e.type}: {e.count} lỗi</span>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="card">
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            <TrendingUp size={19} color="var(--accent-dark)" /> Dự đoán Tiến độ Học tập (OLS Trend)
          </h3>
          <PredictionChart prediction={prediction} />
        </div>
      </div>

      {/* Personalized Learning Report */}
      <div className="card">
        <h3>Báo cáo Học tập Cá nhân hóa (Personalized Learning Report)</h3>
        <div className="alert alert-info" style={{ marginBottom: '1rem' }}>
          <strong>Nhận định thích ứng:</strong> {adaptive.reason}
        </div>

        <div className="grid-2">
          <div>
            <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--accent-dark)' }}>
              <CheckCircle2 size={16} /> Kiến thức đã nắm vững (&ge; 85%)
            </h4>
            {knowledgeGaps.masteredTags?.length > 0 ? (
              <ul>
                {knowledgeGaps.masteredTags.map((t) => (
                  <li key={t.tag}><strong>{t.tag}</strong>: {t.accuracy}% ({t.correct}/{t.attempts})</li>
                ))}
              </ul>
            ) : (
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>Chưa có nhóm kiến thức nào đạt ngưỡng thành thạo với đủ số câu tối thiểu.</p>
            )}
          </div>

          <div>
            <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#b91c1c' }}>
              <AlertCircle size={16} /> Kiến thức cần cải thiện (&lt; 70%)
            </h4>
            {knowledgeGaps.weakTags?.length > 0 ? (
              <ul>
                {knowledgeGaps.weakTags.map((t) => (
                  <li key={t.tag}><strong>{t.tag}</strong>: {t.accuracy}% ({t.correct}/{t.attempts})</li>
                ))}
              </ul>
            ) : (
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>Chưa phát hiện nhóm kiến thức yếu nào.</p>
            )}
          </div>
        </div>

        {recommendedLessons?.length > 0 && (
          <div style={{ marginTop: '1rem' }}>
            <h4>Đề xuất bài học ôn tập:</h4>
            <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
              {recommendedLessons.map((l) => (
                <button key={l.id} className="btn btn-outline btn-sm" onClick={() => onNavigate('study')}>
                  {l.title} ({l.track}) — {l.reason}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

