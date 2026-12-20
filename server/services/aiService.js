const GEMINI_API_BASE = 'https://generativelanguage.googleapis.com/v1beta/models';

const SYSTEM_INSTRUCTION = `Bạn là Trợ lý Học tập Tiếng Anh Thông minh (AI English Assistant) của nền tảng STEM ENGLISH dành cho học sinh THCS và THPT (đặc biệt học sinh lớp 10 tại Việt Nam).
Nguyên tắc bắt buộc:
1. Trả lời bằng tiếng Việt rõ ràng, dễ hiểu, có cấu trúc từng bước (Step-by-step).
2. Sử dụng ví dụ tiếng Anh chính xác về mặt ngữ pháp và ngữ nghĩa, kèm bản dịch tiếng Việt.
3. Giải thích chính xác về mặt ngôn ngữ học, không bịa đặt quy tắc ngữ pháp sai.
4. Phù hợp với chương trình tiếng Anh THPT.
5. Nếu người dùng hỏi về lỗi sai hoặc phân tích câu, chỉ ra rõ: (a) Thành phần câu / cấu trúc, (b) Lỗi sai cụ thể (nếu có), (c) Cách sửa đúng, (d) Quy tắc ghi nhớ.`;

function getAiStatus() {
  const apiKey = (process.env.GEMINI_API_KEY || '').trim();
  const model = (process.env.GEMINI_MODEL || 'gemini-2.0-flash').trim();
  if (!apiKey) {
    return {
      connected: false,
      status: 'not_connected',
      provider: 'Google Gemini API',
      model,
      message: 'AI chưa được kết nối: Chưa cấu hình GEMINI_API_KEY trong tệp .env ở backend.'
    };
  }
  return {
    connected: true,
    status: 'connected',
    provider: 'Google Gemini API',
    model,
    message: `Đã kết nối Google Gemini API (${model}).`
  };
}

async function askAiAssistant({ mode, prompt, level = 'Grade 10 / Intermediate', context = '' }) {
  const status = getAiStatus();
  if (!status.connected) {
    return {
      ok: false,
      errorCode: 'AI_NOT_CONNECTED',
      ...status
    };
  }

  const modeLabels = {
    'word-meaning': 'Giải thích nghĩa từ và cách dùng',
    'confusing-words': 'Phân biệt các từ dễ nhầm lẫn',
    'grammar': 'Giải thích cấu trúc ngữ pháp',
    'sentence-analysis': 'Phân tích cấu trúc câu tiếng Anh',
    'error-analysis': 'Phân tích và sửa lỗi sai',
    'answer-explain': 'Giải thích đáp án bài tập',
    'examples': 'Tạo ví dụ theo trình độ học sinh',
    'practice': 'Hỗ trợ luyện tập tiếng Anh'
  };

  const userContent = [
    `Chế độ hỗ trợ: ${modeLabels[mode] || 'Hỗ trợ học tiếng Anh'}`,
    `Trình độ người học: ${level}`,
    context ? `Ngữ cảnh / Dữ liệu kèm theo: ${context}` : '',
    `Câu hỏi của học sinh: ${prompt}`
  ]
    .filter(Boolean)
    .join('\n');

  const url = `${GEMINI_API_BASE}/${encodeURIComponent(status.model)}:generateContent?key=${encodeURIComponent(process.env.GEMINI_API_KEY.trim())}`;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 20000);

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        system_instruction: {
          parts: [{ text: SYSTEM_INSTRUCTION }]
        },
        contents: [
          {
            role: 'user',
            parts: [{ text: userContent }]
          }
        ],
        generationConfig: {
          temperature: 0.4,
          maxOutputTokens: 1200
        }
      })
    });

    clearTimeout(timeoutId);

    if (response.status === 429) {
      return {
        ok: false,
        connected: true,
        errorCode: 'RATE_LIMITED',
        message: 'Đã vượt quá giới hạn truy vấn Gemini API (429). Vui lòng thử lại sau ít phút.'
      };
    }

    if (!response.ok) {
      const errBody = await response.text();
      return {
        ok: false,
        connected: false,
        errorCode: 'API_ERROR',
        message: `Lỗi từ Gemini API (HTTP ${response.status}). Kiểm tra lại GEMINI_API_KEY hoặc model.`,
        details: errBody.slice(0, 300)
      };
    }

    const data = await response.json();
    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!reply) {
      return {
        ok: false,
        connected: true,
        errorCode: 'EMPTY_RESPONSE',
        message: 'Gemini API không trả về nội dung phản hồi.'
      };
    }

    return {
      ok: true,
      connected: true,
      model: status.model,
      reply
    };
  } catch (err) {
    clearTimeout(timeoutId);
    const isTimeout = err.name === 'AbortError';
    return {
      ok: false,
      connected: false,
      errorCode: isTimeout ? 'TIMEOUT' : 'NETWORK_ERROR',
      message: isTimeout
        ? 'Yêu cầu tới Gemini API bị quá thời gian (timeout 20s).'
        : `Không thể kết nối tới Gemini API: ${err.message}`
    };
  }
}

module.exports = {
  getAiStatus,
  askAiAssistant
};

