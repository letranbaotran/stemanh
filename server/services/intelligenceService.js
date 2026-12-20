/**
 * Smart Learning Intelligence Engine
 * Implements:
 * 1. Adaptive Learning (difficulty & topic adjustment)
 * 2. Knowledge Gap Detection (tag-level & error-type analysis with data sufficiency guard)
 * 3. Smart Question Recommendation (weighted scoring instead of pure random)
 * 4. Learning Progress Prediction (linear regression with MAE/RMSE & sufficiency guard)
 * 5. Personalized Learning Report
 */

const MIN_ATTEMPTS_FOR_GAP = 2;
const WEAK_ACCURACY_THRESHOLD = 0.7;
const MASTERED_ACCURACY_THRESHOLD = 0.85;
const MIN_SESSIONS_FOR_PREDICTION = 3;

function computeTopicStats(learningHistory) {
  const byTag = {};
  const byErrorType = {};

  for (const item of learningHistory) {
    const tag = item.knowledgeTag || item.topic || 'general';
    if (!byTag[tag]) {
      byTag[tag] = {
        tag,
        topic: item.topic || tag,
        attempts: 0,
        correct: 0,
        totalTimeSec: 0,
        lastAttemptAt: item.timestamp,
        levels: {}
      };
    }
    const entry = byTag[tag];
    entry.attempts += 1;
    if (item.isCorrect) entry.correct += 1;
    entry.totalTimeSec += Number(item.timeSpentSec || 0);
    if (item.timestamp > entry.lastAttemptAt) entry.lastAttemptAt = item.timestamp;

    const lvl = item.level || 'intermediate';
    if (!entry.levels[lvl]) entry.levels[lvl] = { attempts: 0, correct: 0 };
    entry.levels[lvl].attempts += 1;
    if (item.isCorrect) entry.levels[lvl].correct += 1;

    if (!item.isCorrect && item.exerciseType) {
      byErrorType[item.exerciseType] = (byErrorType[item.exerciseType] || 0) + 1;
    }
  }

  const tags = Object.values(byTag).map((t) => {
    const accuracy = t.attempts > 0 ? t.correct / t.attempts : 0;
    const avgTimeSec = t.attempts > 0 ? Math.round((t.totalTimeSec / t.attempts) * 10) / 10 : 0;
    let status = 'insufficient_data';
    if (t.attempts >= MIN_ATTEMPTS_FOR_GAP) {
      if (accuracy < WEAK_ACCURACY_THRESHOLD) status = 'weak';
      else if (accuracy >= MASTERED_ACCURACY_THRESHOLD) status = 'mastered';
      else status = 'developing';
    }
    return {
      ...t,
      accuracy: Math.round(accuracy * 1000) / 10, // percent 0..100
      accuracyRatio: accuracy,
      avgTimeSec,
      status
    };
  });

  const errorTypes = Object.entries(byErrorType)
    .map(([type, count]) => ({ type, count }))
    .sort((a, b) => b.count - a.count);

  return { tags, errorTypes };
}

function detectKnowledgeGaps(learningHistory) {
  if (!learningHistory || learningHistory.length < 3) {
    return {
      hasEnoughData: false,
      totalAttempts: learningHistory ? learningHistory.length : 0,
      requiredMinimum: 3,
      message: 'Chưa đủ dữ liệu để kết luận lỗ hổng kiến thức. Hãy hoàn thành ít nhất 3 câu hỏi luyện tập hoặc bài kiểm tra.',
      weakTags: [],
      developingTags: [],
      masteredTags: [],
      commonErrorTypes: []
    };
  }

  const { tags, errorTypes } = computeTopicStats(learningHistory);
  const weakTags = tags
    .filter((t) => t.status === 'weak')
    .sort((a, b) => a.accuracyRatio - b.accuracyRatio || b.attempts - a.attempts);
  const developingTags = tags
    .filter((t) => t.status === 'developing')
    .sort((a, b) => a.accuracyRatio - b.accuracyRatio);
  const masteredTags = tags
    .filter((t) => t.status === 'mastered')
    .sort((a, b) => b.accuracyRatio - a.accuracyRatio);

  return {
    hasEnoughData: true,
    totalAttempts: learningHistory.length,
    weakTags,
    developingTags,
    masteredTags,
    commonErrorTypes: errorTypes
  };
}

function computeAdaptiveState(learningHistory, testResults) {
  if (!learningHistory || learningHistory.length === 0) {
    return {
      hasEnoughData: false,
      recommendedLevel: 'beginner',
      reason: 'Chưa có lịch sử luyện tập. Đề xuất bắt đầu từ mức độ Beginner hoặc làm Placement Test để xác định trình độ.',
      recentAccuracy: null,
      avgResponseTimeSec: null
    };
  }

  const recent = learningHistory.slice(-15);
  const correctCount = recent.filter((x) => x.isCorrect).length;
  const recentAccuracy = Math.round((correctCount / recent.length) * 1000) / 10;
  const totalTime = recent.reduce((acc, x) => acc + Number(x.timeSpentSec || 0), 0);
  const avgResponseTimeSec = Math.round((totalTime / recent.length) * 10) / 10;

  let recommendedLevel = 'intermediate';
  let reason = '';

  if (recent.length < 4) {
    recommendedLevel = 'beginner';
    reason = `Mới có ${recent.length} lượt trả lời gần đây. Hệ thống giữ mức Beginner/Intermediate để thu thập thêm dữ liệu đánh giá.`;
  } else if (recentAccuracy >= 82 && (avgResponseTimeSec === 0 || avgResponseTimeSec <= 25)) {
    recommendedLevel = 'advanced';
    reason = `Độ chính xác gần đây đạt ${recentAccuracy}% (trung bình ${avgResponseTimeSec}s/câu) — đủ điều kiện nâng lên mức Advanced.`;
  } else if (recentAccuracy < 60) {
    recommendedLevel = 'beginner';
    reason = `Độ chính xác gần đây là ${recentAccuracy}% (< 60%). Hệ thống điều chỉnh về mức Beginner để củng cố nền tảng.`;
  } else {
    recommendedLevel = 'intermediate';
    reason = `Độ chính xác gần đây đạt ${recentAccuracy}%. Mức Intermediate phù hợp để rèn luyện và mở rộng.`;
  }

  const lastTest = testResults && testResults.length > 0 ? testResults[testResults.length - 1] : null;

  return {
    hasEnoughData: recent.length >= 4,
    recommendedLevel,
    reason,
    recentAccuracy,
    avgResponseTimeSec,
    sampleSize: recent.length,
    lastTestScore: lastTest ? lastTest.scorePercent : null
  };
}

/**
 * Smart Question Recommendation
 * Scores each candidate question using:
 * - Weakness boost (+45 if knowledgeTag is weak, +20 if developing)
 * - Difficulty match (+25 if matches adaptive recommendedLevel)
 * - Unseen / Spaced Repetition boost (+20 if never attempted, +30 if previously answered wrong)
 * - Recent repeat penalty (-50 if answered correctly in last 5 attempts)
 */
function recommendQuestions(questionBank, learningHistory, { count = 10, focusTopic = null, levelOverride = null } = {}) {
  const adaptive = computeAdaptiveState(learningHistory, []);
  const targetLevel = levelOverride || adaptive.recommendedLevel;
  const gaps = detectKnowledgeGaps(learningHistory);
  const weakSet = new Set(gaps.weakTags.map((t) => t.tag));
  const devSet = new Set(gaps.developingTags.map((t) => t.tag));

  const lastSeenMap = new Map();
  const wrongSet = new Set();
  const recentCorrectSet = new Set();

  learningHistory.forEach((item, idx) => {
    lastSeenMap.set(item.questionId, idx);
    if (!item.isCorrect) wrongSet.add(item.questionId);
    else wrongSet.delete(item.questionId);
  });

  learningHistory.slice(-8).forEach((item) => {
    if (item.isCorrect) recentCorrectSet.add(item.questionId);
  });

  let candidates = questionBank;
  if (focusTopic && focusTopic !== 'all') {
    const filtered = questionBank.filter((q) => q.topic === focusTopic || q.knowledgeTag === focusTopic);
    if (filtered.length > 0) candidates = filtered;
  }

  const scored = candidates.map((q) => {
    let score = 10;
    const reasons = [];

    if (weakSet.has(q.knowledgeTag) || weakSet.has(q.topic)) {
      score += 45;
      reasons.push('Thuộc nhóm kiến thức đang yếu');
    } else if (devSet.has(q.knowledgeTag) || devSet.has(q.topic)) {
      score += 20;
      reasons.push('Cần củng cố thêm');
    }

    if (q.level === targetLevel) {
      score += 25;
      reasons.push(`Phù hợp trình độ ${targetLevel}`);
    }

    if (wrongSet.has(q.id)) {
      score += 30;
      reasons.push('Từng trả lời sai trước đây');
    } else if (!lastSeenMap.has(q.id)) {
      score += 18;
      reasons.push('Câu hỏi mới chưa luyện');
    }

    if (recentCorrectSet.has(q.id)) {
      score -= 50;
    }

    return { question: q, priorityScore: score, reasons };
  });

  scored.sort((a, b) => b.priorityScore - a.priorityScore);
  return {
    strategy: learningHistory.length >= 3 ? 'adaptive_weighted' : 'diagnostic_baseline',
    targetLevel,
    items: scored.slice(0, count).map((s) => ({
      ...s.question,
      recommendationReasons: s.reasons,
      priorityScore: s.priorityScore
    }))
  };
}

/**
 * Learning Progress Prediction
 * Uses Ordinary Least Squares (OLS) linear regression over chronological testResults
 * (x = session index 1..n, y = scorePercent 0..100).
 * Compares OLS against a naive baseline (mean of previous scores) using MAE and RMSE.
 * Strictly refuses to predict when n < MIN_SESSIONS_FOR_PREDICTION.
 */
function predictLearningProgress(testResults) {
  const validTests = (testResults || []).filter((t) => typeof t.scorePercent === 'number');
  if (validTests.length < MIN_SESSIONS_FOR_PREDICTION) {
    return {
      canPredict: false,
      sessionCount: validTests.length,
      requiredMinimum: MIN_SESSIONS_FOR_PREDICTION,
      message: `Cần tối thiểu ${MIN_SESSIONS_FOR_PREDICTION} bài kiểm tra đã lưu để chạy mô hình hồi quy dự đoán xu hướng (hiện có ${validTests.length}).`
    };
  }

  const n = validTests.length;
  const points = validTests.map((t, i) => ({ x: i + 1, y: t.scorePercent, label: t.title || `Test ${i + 1}`, timestamp: t.timestamp }));

  const meanX = points.reduce((s, p) => s + p.x, 0) / n;
  const meanY = points.reduce((s, p) => s + p.y, 0) / n;

  let num = 0;
  let den = 0;
  for (const p of points) {
    num += (p.x - meanX) * (p.y - meanY);
    den += (p.x - meanX) ** 2;
  }

  const slope = den === 0 ? 0 : num / den;
  const intercept = meanY - slope * meanX;

  // Evaluate in-sample MAE/RMSE vs baseline (constant mean)
  let absErrModel = 0;
  let sqErrModel = 0;
  let absErrBase = 0;
  let sqErrBase = 0;

  for (const p of points) {
    const pred = Math.max(0, Math.min(100, intercept + slope * p.x));
    absErrModel += Math.abs(p.y - pred);
    sqErrModel += (p.y - pred) ** 2;
    absErrBase += Math.abs(p.y - meanY);
    sqErrBase += (p.y - meanY) ** 2;
  }

  const maeModel = Math.round((absErrModel / n) * 100) / 100;
  const rmseModel = Math.round(Math.sqrt(sqErrModel / n) * 100) / 100;
  const maeBaseline = Math.round((absErrBase / n) * 100) / 100;
  const rmseBaseline = Math.round(Math.sqrt(sqErrBase / n) * 100) / 100;

  const nextX = n + 1;
  const nextPredicted = Math.round(Math.max(0, Math.min(100, intercept + slope * nextX)) * 10) / 10;

  let trend = 'stable';
  if (slope > 1.5) trend = 'improving';
  else if (slope < -1.5) trend = 'declining';

  return {
    canPredict: true,
    sessionCount: n,
    modelName: 'Ordinary Least Squares (Linear Trend)',
    baselineName: 'Historical Mean Baseline',
    slopePerSession: Math.round(slope * 100) / 100,
    intercept: Math.round(intercept * 100) / 100,
    nextSessionPredictedScore: nextPredicted,
    trend,
    metrics: {
      maeModel,
      rmseModel,
      maeBaseline,
      rmseBaseline
    },
    points,
    caveat: 'Dự đoán chỉ phản ánh xu hướng tuyến tính từ dữ liệu bài kiểm tra hiện có; độ tin cậy phụ thuộc vào cỡ mẫu và tính ổn định của độ khó đề thi.'
  };
}

function buildPersonalizedReport(db, lessonCatalog) {
  const { learningHistory, testResults, completedLessons } = db;
  const gaps = detectKnowledgeGaps(learningHistory);
  const adaptive = computeAdaptiveState(learningHistory, testResults);
  const prediction = predictLearningProgress(testResults);

  const totalQuestions = learningHistory.length;
  const correctQuestions = learningHistory.filter((x) => x.isCorrect).length;
  const overallAccuracy = totalQuestions > 0 ? Math.round((correctQuestions / totalQuestions) * 1000) / 10 : null;

  const basicLessons = lessonCatalog.filter((l) => l.track === 'basic');
  const advancedLessons = lessonCatalog.filter((l) => l.track === 'advanced');
  const completedSet = new Set((completedLessons || []).map((c) => c.lessonId));

  const basicDone = basicLessons.filter((l) => completedSet.has(l.id)).length;
  const advancedDone = advancedLessons.filter((l) => completedSet.has(l.id)).length;

  // Map weak tags to recommended lessons
  const recommendedLessons = [];
  if (gaps.hasEnoughData) {
    for (const weak of gaps.weakTags.slice(0, 4)) {
      const match = lessonCatalog.find(
        (l) => l.tags.includes(weak.tag) || l.topic === weak.topic || l.id.includes(weak.tag)
      );
      if (match && !recommendedLessons.some((r) => r.id === match.id)) {
        recommendedLessons.push({
          id: match.id,
          title: match.title,
          track: match.track,
          reason: `Độ chính xác ở "${weak.tag}" hiện là ${weak.accuracy}% (${weak.correct}/${weak.attempts} câu).`
        });
      }
    }
  }

  return {
    generatedAt: new Date().toISOString(),
    overview: {
      totalCompletedLessons: completedSet.size,
      totalLessons: lessonCatalog.length,
      basicCompleted: basicDone,
      basicTotal: basicLessons.length,
      basicPercent: basicLessons.length ? Math.round((basicDone / basicLessons.length) * 100) : 0,
      advancedCompleted: advancedDone,
      advancedTotal: advancedLessons.length,
      advancedPercent: advancedLessons.length ? Math.round((advancedDone / advancedLessons.length) * 100) : 0,
      totalQuestionsAnswered: totalQuestions,
      correctQuestions,
      overallAccuracy,
      totalTestsTaken: (testResults || []).length
    },
    adaptive,
    knowledgeGaps: gaps,
    prediction,
    recommendedLessons
  };
}

module.exports = {
  computeTopicStats,
  detectKnowledgeGaps,
  computeAdaptiveState,
  recommendQuestions,
  predictLearningProgress,
  buildPersonalizedReport
};

