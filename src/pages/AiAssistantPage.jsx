import React, { useState, useEffect } from 'react';
import { Sparkles, Send, AlertTriangle, CheckCircle2, RefreshCw } from 'lucide-react';
import { api } from '../services/api';

const AI_MODES = [
  { id: 'word-meaning', label: 'Giải thích nghĩa & cách dùng từ' },
  { id: 'confusing-words', label: 'Phân biệt từ dễ nhầm lẫn' },
  { id: 'grammar', label: 'Giải thích cấu trúc ngữ pháp' },
  { id: 'sentence-analysis', label: 'Phân tích câu tiếng Anh' },
  { id: 'error-analysis', label: 'Phân tích & sửa lỗi sai' },
  { id: 'answer-explain', label: 'Giải thích đáp án bài tập' },
  { id: 'examples', label: 'Tạo ví dụ theo trình độ' },
  { id: 'practice', label: 'Hỗ trợ luyện tập tiếng Anh' }
];

export default function AiAssistantPage({ prefill = null }) {
  const [status, setStatus] = useState(null);
  const [mode, setMode] = useState(prefill?.mode || 'grammar');
  const [level, setLevel] = useState(prefill?.level || 'Grade 10 / Intermediate');
  const [prompt, setPrompt] = useState(prefill?.prompt || '');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([]);
  const [errorMsg, setErrorMsg] = useState('');

  const checkStatus = async () => {
    try {
      const s = await api.getAiStatus();
      setStatus(s);
    } catch {
      setStatus({ connected: false, message: 'Không thể kiểm tra trạng thái backend AI.' });
    }
  };

  useEffect(() => {
    checkStatus();
  }, []);

  useEffect(() => {
    if (prefill?.prompt) {
      setMode(prefill.mode || 'answer-explain');
      if (prefill.level) setLevel(prefill.level);
      setPrompt(prefill.prompt);
    }
  }, [prefill]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!prompt.trim()) return;
    setErrorMsg('');
    const userPrompt = prompt.trim();
    setLoading(true);
    try {
      const res = await api.askAi({ mode, level, prompt: userPrompt });
      if (res.ok) {
        setMessages((prev) => [
          ...prev,
          { id: Date.now(), mode, level, prompt: userPrompt, reply: res.reply, model: res.model }
        ]);
        setPrompt('');
      } else {
        setErrorMsg(res.message || 'AI chưa phản hồi được yêu cầu.');
      }
    } catch (err) {
      setErrorMsg('Lỗi kết nối tới backend AI.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
        <div>
          <h2 style={{ marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Sparkles size={23} color="var(--primary)" /> AI ENGLISH ASSISTANT – Trợ lý Học tập AI
          </h2>
          <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)' }}>
            Kết nối qua backend bảo mật API Key. Giải thích từng bước bằng tiếng Việt với ví dụ tiếng Anh chuẩn xác.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          {status?.connected ? (
            <span className="badge badge-green">
              <CheckCircle2 size={14} /> Đã kết nối ({status.model})
            </span>
          ) : (
            <span className="badge badge-amber">
              <AlertTriangle size={14} /> AI chưa kết nối API
            </span>
          )}
          <button type="button" className="btn btn-outline btn-sm" onClick={checkStatus}>
            <RefreshCw size={14} /> Kiểm tra
          </button>
        </div>
      </div>

      {status && !status.connected && (
        <div className="alert alert-warning">
          <strong>Thông báo trạng thái thực tế:</strong> {status.message}
          <div style={{ marginTop: '0.4rem', fontSize: '0.86rem' }}>
            Hệ thống <strong>không giả lập AI</strong>. Để kích hoạt trợ lý AI thực tế: tạo tệp <code>.env</code> từ{' '}
            <code>.env.example</code> ở thư mục gốc dự án, điền <code>GEMINI_API_KEY=your_key</code> và khởi động lại backend.
          </div>
        </div>
      )}

      <div className="grid-2" style={{ gridTemplateColumns: '1fr 1.6fr', alignItems: 'start' }}>
        <form onSubmit={handleSubmit} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
          <div>
            <label style={{ fontSize: '0.84rem', fontWeight: 600 }}>Chế độ hỗ trợ</label>
            <select className="select" value={mode} onChange={(e) => setMode(e.target.value)} style={{ marginTop: 4 }}>
              {AI_MODES.map((m) => (
                <option key={m.id} value={m.id}>{m.label}</option>
              ))}
            </select>
          </div>

          <div>
            <label style={{ fontSize: '0.84rem', fontWeight: 600 }}>Trình độ người học</label>
            <select className="select" value={level} onChange={(e) => setLevel(e.target.value)} style={{ marginTop: 4 }}>
              <option value="Grade 8-9 / Beginner">THCS / Beginner</option>
              <option value="Grade 10 / Intermediate">Lớp 10 / Intermediate</option>
              <option value="Grade 11-12 / Advanced">THPT / Advanced</option>
            </select>
          </div>

          <div>
            <label style={{ fontSize: '0.84rem', fontWeight: 600 }}>Câu hỏi / Câu tiếng Anh cần phân tích</label>
            <textarea
              className="textarea"
              rows={5}
              style={{ marginTop: 4 }}
              placeholder="Ví dụ: Phân biệt 'affect' và 'effect', hoặc giải thích lỗi sai trong câu 'She suggested me to go home'."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
            />
          </div>

          {errorMsg && <div className="alert alert-danger">{errorMsg}</div>}

          <button type="submit" className="btn btn-primary" disabled={loading || !prompt.trim()}>
            <Send size={15} /> {loading ? 'Đang gửi tới Gemini API...' : 'Gửi câu hỏi tới AI'}
          </button>
        </form>

        <div className="card" style={{ minHeight: '360px', display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <div style={{ width: 38, height: 38, borderRadius: '50%', background: 'linear-gradient(135deg, #f9a8d4, #a78bfa)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.25rem' }}>
              🐱
            </div>
            <div>
              <h3 style={{ margin: 0 }}>Mochi AI English Mentor</h3>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Người hướng dẫn tiếng Anh thông minh</span>
            </div>
          </div>
          {messages.length === 0 ? (
            <div className="empty-state">
              <div style={{ fontSize: '2.2rem', marginBottom: '0.35rem' }}>🐱✨</div>
              <strong>Chưa có hội thoại nào trong phiên này</strong>
              <p style={{ margin: '0.3rem 0 0', fontSize: '0.88rem' }}>
                Hãy chọn chế độ bên trái và gửi câu hỏi (khi đã cấu hình <code>GEMINI_API_KEY</code> ở backend).
              </p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              {messages.map((m) => (
                <div key={m.id} style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <div className="chat-bubble-user">
                    <div style={{ fontSize: '0.74rem', opacity: 0.85, marginBottom: 2 }}>
                      {AI_MODES.find((x) => x.id === m.mode)?.label} • {m.level}
                    </div>
                    {m.prompt}
                  </div>
                  <div className="chat-bubble-ai">
                    <div style={{ whiteSpace: 'pre-wrap', fontSize: '0.9rem', lineHeight: 1.65 }}>{m.reply}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

