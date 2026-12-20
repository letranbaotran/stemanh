import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, Send, X, Minimize2, MessageCircle, Trash2, RefreshCw, Copy, Check } from 'lucide-react';
import { api } from '../services/api';

const AI_MODES = [
  { id: 'word-meaning', label: 'Giải thích từ' },
  { id: 'confusing-words', label: 'Phân biệt từ' },
  { id: 'grammar', label: 'Ngữ pháp' },
  { id: 'sentence-analysis', label: 'Phân tích câu' },
  { id: 'error-analysis', label: 'Sửa lỗi sai' },
  { id: 'answer-explain', label: 'Giải thích đáp án' },
  { id: 'examples', label: 'Tạo ví dụ' },
  { id: 'practice', label: 'Luyện tập' }
];

const QUICK_PROMPTS = [
  'Phân biệt affect và effect',
  'Giải thích thì Present Perfect',
  'Sửa câu: She go to school yesterday'
];

export default function AiChatbotWidget({ prefill = null, openSignal = 0 }) {
  const [isOpen, setIsOpen] = useState(false);
  const [status, setStatus] = useState(null);
  const [mode, setMode] = useState('grammar');
  const [level, setLevel] = useState('Grade 10 / Intermediate');
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([]);
  const [errorMsg, setErrorMsg] = useState('');
  const [copiedId, setCopiedId] = useState(null);
  const listEndRef = useRef(null);

  const checkStatus = async () => {
    try {
      const s = await api.getAiStatus();
      setStatus(s);
    } catch {
      setStatus({ connected: false, message: 'Không thể kết nối backend AI.' });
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
      setIsOpen(true);
    }
  }, [prefill]);

  useEffect(() => {
    if (openSignal > 0) {
      setIsOpen(true);
    }
  }, [openSignal]);

  useEffect(() => {
    if (isOpen && listEndRef.current) {
      listEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen, loading]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const sendPrompt = async (textToSend) => {
    const clean = (textToSend || '').trim();
    if (!clean || loading) return;
    setErrorMsg('');
    setPrompt('');
    setLoading(true);
    try {
      const res = await api.askAi({ mode, level, prompt: clean });
      if (res.ok) {
        setMessages((prev) => [
          ...prev,
          { id: Date.now(), prompt: clean, reply: res.reply }
        ]);
      } else {
        setErrorMsg(res.message || 'AI chưa phản hồi được yêu cầu.');
        setPrompt(clean);
      }
    } catch {
      setErrorMsg('Lỗi kết nối tới backend AI.');
      setPrompt(clean);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendPrompt(prompt);
  };

  const handleCopy = (id, text) => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        setCopiedId(id);
        setTimeout(() => setCopiedId(null), 1500);
      }).catch(() => {});
    }
  };

  return (
    <>
      {isOpen && (
        <div className="ai-chatbot-window" role="dialog" aria-label="Mochi AI Chatbot">
          <div className="ai-chatbot-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
              <div
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: '50%',
                  background: 'rgba(255,255,255,0.24)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.1rem'
                }}
              >
                🐱
              </div>
              <div>
                <div style={{ fontWeight: 800, fontSize: '0.95rem', lineHeight: 1.2 }}>
                  Mochi AI Chatbot
                </div>
                <div style={{ fontSize: '0.72rem', opacity: 0.94, display: 'flex', alignItems: 'center', gap: 4 }}>
                  <span
                    style={{
                      width: 7,
                      height: 7,
                      borderRadius: '50%',
                      background: status?.connected ? '#4ade80' : '#fde047',
                      display: 'inline-block'
                    }}
                  />
                  {status?.connected ? `Sẵn sàng (${status.model || 'Gemini'})` : 'Chưa cấu hình GEMINI_API_KEY'}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <button
                type="button"
                onClick={checkStatus}
                title="Kiểm tra lại kết nối AI"
                style={{
                  border: 'none',
                  background: 'rgba(255,255,255,0.2)',
                  color: '#fff',
                  width: 28,
                  height: 28,
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer'
                }}
              >
                <RefreshCw size={13} />
              </button>
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setMessages([]);
                    setErrorMsg('');
                  }}
                  title="Xóa lịch sử chat"
                  style={{
                    border: 'none',
                    background: 'rgba(255,255,255,0.2)',
                    color: '#fff',
                    width: 28,
                    height: 28,
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer'
                  }}
                >
                  <Trash2 size={13} />
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Thu gọn chatbot"
                title="Thu gọn (Esc)"
                style={{
                  border: 'none',
                  background: 'rgba(255,255,255,0.2)',
                  color: '#fff',
                  width: 28,
                  height: 28,
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer'
                }}
              >
                <Minimize2 size={14} />
              </button>
            </div>
          </div>

          {/* Mode & Level Bar */}
          <div style={{ padding: '0.45rem 0.75rem', borderBottom: '1px solid #e0f2fe', background: '#f8fbff', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <select
              aria-label="Chế độ hỗ trợ"
              className="select"
              value={mode}
              onChange={(e) => setMode(e.target.value)}
              style={{ padding: '0.28rem 0.5rem', fontSize: '0.78rem', borderRadius: 10, flex: 1 }}
            >
              {AI_MODES.map((m) => (
                <option key={m.id} value={m.id}>{m.label}</option>
              ))}
            </select>
            <select
              aria-label="Trình độ"
              className="select"
              value={level}
              onChange={(e) => setLevel(e.target.value)}
              style={{ padding: '0.28rem 0.5rem', fontSize: '0.78rem', borderRadius: 10, width: 'auto' }}
            >
              <option value="Grade 10 / Basic">Basic</option>
              <option value="Grade 10 / Intermediate">THPT</option>
              <option value="Grade 12 / Advanced">Advanced</option>
            </select>
          </div>

          {status && !status.connected && (
            <div style={{ padding: '0.45rem 0.75rem', background: '#fffbeb', borderBottom: '1px solid #fde68a', fontSize: '0.74rem', color: '#92400e' }}>
              Chưa có <code>GEMINI_API_KEY</code> trong <code>.env</code> — hãy thêm key và khởi động lại server để chat AI.
            </div>
          )}

          {/* Messages Area */}
          <div className="ai-chatbot-messages">
            {messages.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '1rem 0.65rem', color: 'var(--text-muted)', fontSize: '0.84rem' }}>
                <Sparkles size={22} color="#3b82f6" style={{ marginBottom: 6 }} />
                <div style={{ fontWeight: 800, color: 'var(--text)', marginBottom: 4 }}>
                  Xin chào! Mình là Mochi AI 🐱
                </div>
                <div style={{ fontSize: '0.8rem' }}>
                  Hỏi nhanh nghĩa từ, sửa câu viết, giải thích ngữ pháp hoặc đáp án bài tập.
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', justifyContent: 'center', marginTop: '0.75rem' }}>
                  {QUICK_PROMPTS.map((sample) => (
                    <button
                      key={sample}
                      type="button"
                      className="clickable-chip"
                      style={{ fontSize: '0.74rem' }}
                      onClick={() => sendPrompt(sample)}
                    >
                      {sample}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              messages.map((m) => (
                <React.Fragment key={m.id}>
                  <div className="chat-bubble-user" style={{ fontSize: '0.84rem', padding: '0.55rem 0.85rem' }}>
                    {m.prompt}
                  </div>
                  <div className="chat-bubble-ai" style={{ fontSize: '0.84rem', padding: '0.65rem 0.85rem', whiteSpace: 'pre-wrap', position: 'relative' }}>
                    <div>{m.reply}</div>
                    <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 4 }}>
                      <button
                        type="button"
                        onClick={() => handleCopy(m.id, m.reply)}
                        title="Sao chép câu trả lời"
                        style={{
                          border: 'none',
                          background: 'transparent',
                          color: 'var(--text-muted)',
                          cursor: 'pointer',
                          fontSize: '0.72rem',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 3,
                          padding: 0
                        }}
                      >
                        {copiedId === m.id ? <Check size={12} color="#10b981" /> : <Copy size={12} />}
                        <span>{copiedId === m.id ? 'Đã chép' : 'Chép'}</span>
                      </button>
                    </div>
                  </div>
                </React.Fragment>
              ))
            )}
            {loading && (
              <div className="chat-bubble-ai" style={{ fontSize: '0.82rem', padding: '0.55rem 0.85rem', opacity: 0.85 }}>
                ✨ Mochi AI đang suy nghĩ...
              </div>
            )}
            {errorMsg && (
              <div className="alert alert-warning" style={{ padding: '0.55rem 0.75rem', fontSize: '0.78rem' }}>
                {errorMsg}
              </div>
            )}
            <div ref={listEndRef} />
          </div>

          {/* Input Bar */}
          <form onSubmit={handleSubmit} className="ai-chatbot-input">
            <input
              className="input"
              placeholder="Nhập câu hỏi tiếng Anh..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              style={{ fontSize: '0.85rem', padding: '0.5rem 0.75rem', borderRadius: 999 }}
            />
            <button
              type="submit"
              className="btn btn-primary btn-sm"
              disabled={loading || !prompt.trim()}
              style={{ borderRadius: 999, padding: '0.5rem 0.85rem', flexShrink: 0 }}
            >
              <Send size={14} />
            </button>
          </form>
        </div>
      )}

      {/* Floating Launcher Button */}
      <button
        type="button"
        className="ai-chatbot-fab"
        onClick={() => setIsOpen((v) => !v)}
        aria-label={isOpen ? 'Đóng AI Chatbot' : 'Mở AI Chatbot'}
        title="Mochi AI Chatbot"
      >
        {isOpen ? <X size={20} /> : <MessageCircle size={20} />}
        <span style={{ fontSize: '0.84rem', fontWeight: 800 }}>
          {isOpen ? 'Đóng' : 'Mochi AI'}
        </span>
      </button>
    </>
  );
}
