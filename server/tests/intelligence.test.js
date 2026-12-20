const assert = require('assert');
const {
  detectKnowledgeGaps,
  computeAdaptiveState,
  recommendQuestions,
  predictLearningProgress
} = require('../services/intelligenceService');
const { QUESTION_BANK } = require('../services/questionBank');

// 1. Test data-sufficiency guard on Knowledge Gap Detection
const emptyGaps = detectKnowledgeGaps([]);
assert.strictEqual(emptyGaps.hasEnoughData, false, 'Should refuse to detect gaps with 0 attempts');

// 2. Test Knowledge Gap Detection with real sample
const sampleHistory = [
  { questionId: 'g-mc-1', topic: 'english-tenses', knowledgeTag: 'tenses', level: 'beginner', exerciseType: 'multiple-choice', isCorrect: false, timeSpentSec: 18, timestamp: '2026-12-20T01:00:00Z' },
  { questionId: 'g-mc-2', topic: 'prepositions-in-on-at', knowledgeTag: 'prepositions', level: 'beginner', exerciseType: 'multiple-choice', isCorrect: true, timeSpentSec: 10, timestamp: '2026-12-20T01:01:00Z' },
  { questionId: 'g-fib-1', topic: 'conjunctions', knowledgeTag: 'conjunctions', level: 'beginner', exerciseType: 'fill-in-blanks', isCorrect: true, timeSpentSec: 12, timestamp: '2026-12-20T01:02:00Z' },
  { questionId: 'g-vc-2', topic: 'conditional-sentences', knowledgeTag: 'conditionals', level: 'advanced', exerciseType: 'verb-conjugation', isCorrect: false, timeSpentSec: 25, timestamp: '2026-12-20T01:03:00Z' },
  { questionId: 'g-sc-1', topic: 'conditional-sentences', knowledgeTag: 'conditionals', level: 'advanced', exerciseType: 'sentence-completion', isCorrect: false, timeSpentSec: 20, timestamp: '2026-12-20T01:04:00Z' },
  { questionId: 'g-mc-1b', topic: 'english-tenses', knowledgeTag: 'tenses', level: 'beginner', exerciseType: 'multiple-choice', isCorrect: false, timeSpentSec: 15, timestamp: '2026-12-20T01:05:00Z' }
];

const gaps = detectKnowledgeGaps(sampleHistory);
assert.strictEqual(gaps.hasEnoughData, true);
assert.ok(gaps.weakTags.some((t) => t.tag === 'conditionals' && t.accuracy === 0), 'Conditionals should be detected as weak');
assert.ok(gaps.weakTags.some((t) => t.tag === 'tenses' && t.accuracy === 0), 'Tenses should be detected as weak');

// 3. Test Adaptive State
const adaptive = computeAdaptiveState(sampleHistory, []);
assert.strictEqual(adaptive.recommendedLevel, 'beginner', 'Low accuracy (33.3%) should adapt to beginner');

// 4. Test Smart Question Recommendation prioritizes weak tags
const rec = recommendQuestions(QUESTION_BANK, sampleHistory, { count: 5 });
assert.strictEqual(rec.strategy, 'adaptive_weighted');
assert.ok(
  rec.items.some((q) => q.knowledgeTag === 'conditionals' || q.knowledgeTag === 'tenses'),
  'Recommended questions should prioritize weak tags'
);

// 5. Test Learning Progress Prediction sufficiency guard & OLS calculation
const insufficientPred = predictLearningProgress([{ scorePercent: 60 }, { scorePercent: 70 }]);
assert.strictEqual(insufficientPred.canPredict, false, 'Should not predict with < 3 sessions');

const validPred = predictLearningProgress([
  { title: 'T1', scorePercent: 50, timestamp: '2026-12-18T00:00:00Z' },
  { title: 'T2', scorePercent: 65, timestamp: '2026-12-19T00:00:00Z' },
  { title: 'T3', scorePercent: 80, timestamp: '2026-12-20T00:00:00Z' }
]);
assert.strictEqual(validPred.canPredict, true);
assert.strictEqual(validPred.trend, 'improving');
assert.strictEqual(validPred.nextSessionPredictedScore, 95);
assert.ok(validPred.metrics.maeModel < validPred.metrics.maeBaseline, 'OLS MAE should beat constant mean baseline on linear trend');

console.log('All Smart Learning Intelligence unit tests PASSED!');

