import React, { useState, useRef, useMemo } from 'react';
import { CheckCircle2, XCircle, RotateCcw, Sparkles, Clock } from 'lucide-react';

function shuffleOptions(opts) {
  const arr = [...(opts || [])];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export default function QuizRunner({
  questions,
  title = 'Bài tập tương tác',
  mode = 'practice', // 'practice' | 'test'
  testType = 'quick-test',
  onCompleteTest,
  onRecordAttempt,
  onAskAi
}) {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [checkedMap, setCheckedMap] = useState({});
  const startTimeRef = useRef(Date.now());
  const questionStartRef = useRef(Date.now());

  // Shuffle options A/B/C/D for every question so answers are never all in slot A
  const shuffledQuestions = useMemo(
    () =>
      (questions || []).map((q) => {
        if (!Array.isArray(q.options) || q.options.length <= 1) return q;
        const expected =
          q.answer !== undefined
            ? q.answer
            : typeof q.correctIndex === 'number'
            ? q.options[q.correctIndex]
            : undefined;
        return {
          ...q,
          answer: expected,
          options: shuffleOptions(q.options)
        };
      }),
    [questions]
  );

  if (!shuffledQuestions || shuffledQuestions.length === 0) {
    return <div className="alert alert-info">Chưa có câu hỏi phù hợp cho bộ lọc này.</div>;
  }

  const handleSelect = (qId, option) => {
    if (submitted) return;
    if (mode === 'practice' && checkedMap[qId]) return;
    setAnswers((prev) => ({ ...prev, [qId]: option }));
  };

  const getExpectedAnswer = (q) => {
    if (q.answer !== undefined) return q.answer;
    if (Array.isArray(q.options) && typeof q.correctIndex === 'number') {
      return q.options[q.correctIndex];
    }
    return undefined;
  };

  const handleCheckSingle = async (q) => {
    const selected = answers[q.id];
    if (!selected) return;
    const expected = getExpectedAnswer(q);
    const isCorrect = selected === expected;
    const timeSpentSec = Math.max(1, Math.round((Date.now() - questionStartRef.current) / 1000));
    questionStartRef.current = Date.now();

    setCheckedMap((prev) => ({ ...prev, [q.id]: true }));
    if (onRecordAttempt) {
      await onRecordAttempt([
        {
          questionId: q.id,
          source: 'practice',
          topic: q.topic || 'general',
          knowledgeTag: q.knowledgeTag || q.topic || 'general',
          level: q.level || 'intermediate',
          exerciseType: q.exerciseType || 'multiple-choice',
          isCorrect,
          userAnswer: selected,
          correctAnswer: expected,
          timeSpentSec
        }
      ]);
    }
  };

  const handleSubmitAll = async () => {
    const totalDurationSec = Math.max(1, Math.round((Date.now() - startTimeRef.current) / 1000));
    const perQuestionSec = Math.max(1, Math.round(totalDurationSec / shuffledQuestions.length));
    const payloadAnswers = shuffledQuestions.map((q) => {
      const userAnswer = answers[q.id] || null;
      const expected = getExpectedAnswer(q);
      return {
        questionId: q.id,
        topic: q.topic || 'general',
        knowledgeTag: q.knowledgeTag || q.topic || 'general',
        level: q.level || 'intermediate',
        exerciseType: q.exerciseType || 'multiple-choice',
        isCorrect: userAnswer === expected,
        userAnswer,
        correctAnswer: expected,
        timeSpentSec: perQuestionSec
      };
    });

    setSubmitted(true);
    const allChecked = {};
    shuffledQuestions.forEach((q) => { allChecked[q.id] = true; });
    setCheckedMap(allChecked);

    if (onCompleteTest) {
      await onCompleteTest({
        testType,
        title,
        durationSec: totalDurationSec,
        answers: payloadAnswers
      });
    } else if (onRecordAttempt) {
      await onRecordAttempt(payloadAnswers);
    }
  };

  const handleReset = () => {
    setAnswers({});
    setCheckedMap({});
    setSubmitted(false);
    startTimeRef.current = Date.now();
    questionStartRef.current = Date.now();
  };

  const correctCount = shuffledQuestions.filter((q) => answers[q.id] === getExpectedAnswer(q)).length;
  const answeredCount = Object.keys(answers).length;
  const scorePercent = Math.round((correctCount / shuffledQuestions.length) * 100);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
        <div>
          <h3 style={{ margin: 0 }}>{title}</h3>
          <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
            Đã chọn {answeredCount}/{shuffledQuestions.length} câu
          </span>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {submitted && (
            <span className={`badge ${scorePercent >= 70 ? 'badge-green' : 'badge-amber'}`}>
              Kết quả: {correctCount}/{shuffledQuestions.length} ({scorePercent}%)
            </span>
          )}
          <button className="btn btn-outline btn-sm" onClick={handleReset} type="button">
            <RotateCcw size={14} /> Làm lại
          </button>
        </div>
      </div>

      {shuffledQuestions.map((q, idx) => {
        const selected = answers[q.id];
        const expected = getExpectedAnswer(q);
        const isChecked = submitted || Boolean(checkedMap[q.id]);
        const isCorrect = selected === expected;
        const textPrompt = q.prompt || q.question;

        return (
          <div key={q.id} className="card" style={{ padding: '1.1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem', marginBottom: '0.5rem', flexWrap: 'wrap' }}>
              <span className="badge badge-blue">Câu {idx + 1}</span>
              <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
                {q.level && <span className="badge badge-slate">{q.level}</span>}
                {q.exerciseType && <span className="badge badge-green">{q.exerciseType}</span>}
                {q.recommendationReasons && q.recommendationReasons.length > 0 && (
                  <span className="badge badge-amber" title={q.recommendationReasons.join(', ')}>
                    Đề xuất: {q.recommendationReasons[0]}
                  </span>
                )}
              </div>
            </div>

            {q.visualEmoji && (
              <div style={{ fontSize: '2.2rem', marginBottom: '0.35rem' }}>{q.visualEmoji}</div>
            )}

            <p style={{ fontWeight: 600, margin: '0.35rem 0 0.75rem' }}>{textPrompt}</p>

            <div style={{ display: 'grid', gap: '0.5rem' }}>
              {(q.options || []).map((opt) => {
                let cls = 'option-btn';
                if (isChecked) {
                  if (opt === expected) cls += ' correct';
                  else if (opt === selected && opt !== expected) cls += ' wrong';
                } else if (opt === selected) {
                  cls += ' selected';
                }
                return (
                  <button
                    key={opt}
                    type="button"
                    className={cls}
                    disabled={isChecked}
                    onClick={() => handleSelect(q.id, opt)}
                  >
                    <span>{opt}</span>
                    {isChecked && opt === expected && <CheckCircle2 size={17} />}
                    {isChecked && opt === selected && opt !== expected && <XCircle size={17} />}
                  </button>
                );
              })}
            </div>

            {mode === 'practice' && !isChecked && (
              <div style={{ marginTop: '0.75rem' }}>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  disabled={!selected}
                  onClick={() => handleCheckSingle(q)}
                >
                  Kiểm tra đáp án
                </button>
              </div>
            )}

            {isChecked && (
              <div
                className={`alert ${isCorrect ? 'alert-success' : 'alert-danger'}`}
                style={{ marginTop: '0.75rem', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}
              >
                <div>
                  <strong>{isCorrect ? 'Chính xác!' : `Chưa đúng. Đáp án đúng: "${expected}"`}</strong>
                </div>
                {q.explanation && <div style={{ fontSize: '0.88rem' }}>Giải thích: {q.explanation}</div>}
              </div>
            )}
          </div>
        );
      })}

      {!submitted && (
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', alignItems: 'center' }}>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
            <Clock size={14} /> Hệ thống tự động chấm điểm &amp; cập nhật Learning Analytics
          </span>
          <button
            type="button"
            className="btn btn-accent"
            disabled={answeredCount === 0}
            onClick={handleSubmitAll}
          >
            Nộp bài &amp; Chấm điểm ({answeredCount}/{shuffledQuestions.length})
          </button>
        </div>
      )}
    </div>
  );
}

