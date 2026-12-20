import React, { useState } from 'react';
import { BookOpen, Dumbbell, Search, AlertTriangle, CheckCircle2, Sparkles } from 'lucide-react';
import { GRAMMAR_TOPICS, GRAMMAR_EXERCISES } from '../data/grammarData';
import QuizRunner from '../components/QuizRunner';
import { api } from '../services/api';

const EXERCISE_TYPES = [
  { id: 'all', label: 'Tất cả dạng bài' },
  { id: 'multiple-choice', label: 'Multiple Choice' },
  { id: 'fill-in-blanks', label: 'Fill in the Blanks' },
  { id: 'verb-conjugation', label: 'Verb Conjugation' },
  { id: 'sentence-arrangement', label: 'Sentence Arrangement' },
  { id: 'error-correction', label: 'Error Correction' },
  { id: 'sentence-completion', label: 'Sentence Completion' },
  { id: 'grammar-identification', label: 'Grammar Identification' }
];

export default function GrammarPage({ onRefreshState, onAskAi }) {
  const [activeTab, setActiveTab] = useState('topics');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedId, setSelectedId] = useState(GRAMMAR_TOPICS[0].id);
  const [exerciseTypeFilter, setExerciseTypeFilter] = useState('all');

  const filteredTopics = GRAMMAR_TOPICS.filter(
    (t) =>
      t.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.viTitle.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const selectedTopic = GRAMMAR_TOPICS.find((t) => t.id === selectedId) || GRAMMAR_TOPICS[0];
  const filteredExercises =
    exerciseTypeFilter === 'all'
      ? GRAMMAR_EXERCISES
      : GRAMMAR_EXERCISES.filter((e) => e.exerciseType === exerciseTypeFilter);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <div className="card" style={{ padding: '1.15rem 1.35rem' }}>
        <h2 style={{ marginBottom: '0.35rem' }}>Hệ thống Ngữ pháp (Grammar – 14 Chuyên đề)</h2>
        <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          Tra cứu ngữ pháp chuẩn THPT: lý thuyết, công thức, dấu hiệu nhận biết, lỗi thường gặp, bài tập thực hành và Mini Test.
        </p>
      </div>

      <div className="tabs">
        <button className={`tab-btn ${activeTab === 'topics' ? 'active' : ''}`} onClick={() => setActiveTab('topics')}>
          <BookOpen size={15} style={{ verticalAlign: 'middle', marginRight: 5 }} /> Tra cứu 14 chuyên đề
        </button>
        <button className={`tab-btn ${activeTab === 'exercises' ? 'active' : ''}`} onClick={() => setActiveTab('exercises')}>
          <Dumbbell size={15} style={{ verticalAlign: 'middle', marginRight: 5 }} /> Ngân hàng bài tập Ngữ pháp
        </button>
      </div>

      {activeTab === 'topics' && (
        <div className="grid-2" style={{ gridTemplateColumns: '300px 1fr', alignItems: 'start' }}>
          {/* Topic Sidebar */}
          <div className="card" style={{ padding: '1rem' }}>
            <div style={{ position: 'relative', marginBottom: '0.75rem' }}>
              <input
                className="input"
                placeholder="Tìm chuyên đề ngữ pháp..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', maxHeight: '560px', overflowY: 'auto' }}>
              {filteredTopics.map((topic, idx) => (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => setSelectedId(topic.id)}
                  className={`nav-btn ${selectedTopic.id === topic.id ? 'active' : ''}`}
                  style={{ justifyContent: 'space-between', textAlign: 'left', padding: '0.55rem 0.7rem' }}
                >
                  <span>{idx + 1}. {topic.title}</span>
                </button>
              ))}
              {filteredTopics.length === 0 && (
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', padding: '0.5rem' }}>
                  Không tìm thấy chuyên đề phù hợp.
                </div>
              )}
            </div>
          </div>

          {/* Topic Detail */}
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
              <div>
                <h2 style={{ margin: 0, color: 'var(--primary)' }}>{selectedTopic.title}</h2>
                <div style={{ fontWeight: 600, color: 'var(--accent-dark)' }}>{selectedTopic.viTitle}</div>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <span className="badge badge-blue">{selectedTopic.level.toUpperCase()}</span>
                {onAskAi && (
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() =>
                      onAskAi({
                        mode: 'grammar',
                        prompt: `Hãy giải thích thêm và cho 3 ví dụ nâng cao về chuyên đề "${selectedTopic.title} (${selectedTopic.viTitle})".`
                      })
                    }
                  >
                    <Sparkles size={14} /> Hỏi AI về chuyên đề này
                  </button>
                )}
              </div>
            </div>

            <div>
              <h4>1. Introduction (Giới thiệu)</h4>
              <p style={{ margin: 0 }}>{selectedTopic.introduction}</p>
            </div>

            <div>
              <h4>2. Theory (Lý thuyết trọng tâm)</h4>
              <p style={{ margin: 0 }}>{selectedTopic.theory}</p>
            </div>

            <div style={{ background: 'var(--surface-soft)', padding: '1rem', borderRadius: 12, border: '1px solid #bfdbfe' }}>
              <h4 style={{ marginBottom: '0.5rem', color: 'var(--primary)' }}>3. Formulas (Công thức)</h4>
              <ul style={{ margin: 0, paddingLeft: '1.2rem' }}>
                {selectedTopic.formulas.map((f, i) => (
                  <li key={i} style={{ fontFamily: 'monospace', fontSize: '0.9rem', marginBottom: 4 }}>{f}</li>
                ))}
              </ul>
            </div>

            <div className="grid-2">
              <div>
                <h4>4. Usage (Cách dùng)</h4>
                <ul style={{ margin: 0, paddingLeft: '1.2rem' }}>
                  {selectedTopic.usage.map((u, i) => <li key={i}>{u}</li>)}
                </ul>
              </div>
              <div>
                <h4>5. Recognition Signals (Dấu hiệu nhận biết)</h4>
                <ul style={{ margin: 0, paddingLeft: '1.2rem' }}>
                  {selectedTopic.recognitionSignals.map((s, i) => <li key={i}>{s}</li>)}
                </ul>
              </div>
            </div>

            <div>
              <h4>6. Examples &amp; Vietnamese Translation (Ví dụ &amp; Dịch nghĩa)</h4>
              <div style={{ display: 'grid', gap: '0.5rem' }}>
                {selectedTopic.examples.map((ex, i) => (
                  <div key={i} style={{ padding: '0.65rem 0.9rem', background: '#f8fafc', borderRadius: 10, borderLeft: '3px solid var(--accent)' }}>
                    <div style={{ fontWeight: 600 }}>{ex.en}</div>
                    <div style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>→ {ex.vi}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="alert alert-warning">
              <h4 style={{ margin: '0 0 0.4rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <AlertTriangle size={16} /> 7. Common Mistakes (Lỗi thường gặp)
              </h4>
              <ul style={{ margin: 0, paddingLeft: '1.2rem' }}>
                {selectedTopic.commonMistakes.map((m, i) => <li key={i}>{m}</li>)}
              </ul>
            </div>

            <QuizRunner
              key={`gp-${selectedTopic.id}`}
              title="8. Practice Exercises (Thực hành nhanh)"
              questions={selectedTopic.practiceExercises.map((q) => ({
                ...q,
                topic: selectedTopic.id,
                knowledgeTag: selectedTopic.knowledgeTag
              }))}
              mode="practice"
              onRecordAttempt={async (attempts) => {
                await api.recordAttempts(attempts);
                onRefreshState();
              }}
              onAskAi={onAskAi}
            />

            <QuizRunner
              key={`gm-${selectedTopic.id}`}
              title="9. Mini Test (Kiểm tra ngắn)"
              questions={selectedTopic.miniTest.map((q) => ({
                ...q,
                topic: selectedTopic.id,
                knowledgeTag: selectedTopic.knowledgeTag
              }))}
              mode="test"
              testType="grammar-mini-test"
              onCompleteTest={async (payload) => {
                await api.submitTest(payload);
                onRefreshState();
              }}
              onAskAi={onAskAi}
            />

            <div className="alert alert-success">
              <h4 style={{ margin: '0 0 0.3rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <CheckCircle2 size={16} /> 10. Lesson Summary (Tổng kết bài học)
              </h4>
              <p style={{ margin: 0 }}>{selectedTopic.lessonSummary}</p>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'exercises' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="card" style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <strong>Dạng bài tập:</strong>
            {EXERCISE_TYPES.map((et) => (
              <button
                key={et.id}
                className={`tab-btn ${exerciseTypeFilter === et.id ? 'active' : ''}`}
                onClick={() => setExerciseTypeFilter(et.id)}
              >
                {et.label}
              </button>
            ))}
          </div>

          <QuizRunner
            key={`g-ex-${exerciseTypeFilter}`}
            title={`Bài tập Ngữ pháp (${EXERCISE_TYPES.find((x) => x.id === exerciseTypeFilter)?.label})`}
            questions={filteredExercises}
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

