# STEM ENGLISH – Smart English Learning & Intelligent Educational Platform

Nền tảng học tập, tra cứu, đánh giá năng lực và phân tích tiến độ tiếng Anh thông minh dành cho học sinh THCS & THPT (trọng tâm lớp 10), được thiết kế hướng tới dự án STEM / KHKT.

## 1. Kiến trúc hệ thống

Dự án được tổ chức theo mô hình Full-stack tách biệt rõ ràng:

- `src/` (Frontend – React + Vite):
  - `src/pages/`: 10 phân hệ liên kết chặt chẽ (`HomePage`, `StudyPage`, `VocabularyPage`, `GrammarPage`, `ExercisesPage`, `QuickTestPage`, `AiAssistantPage`, `AnalyticsPage`, `SmartReviewPage`, `HowToUsePage`).
  - `src/components/QuizRunner.jsx`: Trình làm bài tập/kiểm tra tự động chấm điểm, đo thời gian làm bài và giải thích đáp án.
  - `src/data/`: Dữ liệu giáo dục tách riêng (`vocabularyData.js`, `grammarData.js`, `studyData.js`).
  - `src/services/api.js`: Giao tiếp REST API với backend.
- `server/` (Backend – Node.js + Express):
  - `server/index.js`: API server phục vụ lưu trữ, tra cứu từ điển trực tuyến (`api.dictionaryapi.dev`), AI Assistant và Learning Analytics.
  - `server/storage/db.js`: Lưu trữ dữ liệu bền vững tại `server/data/db.json`.
  - `server/services/intelligenceService.js`: Thuật toán Smart Learning Intelligence.
  - `server/services/aiService.js`: Tích hợp Google Gemini API qua backend (bảo vệ API key).
  - `server/tests/intelligence.test.js`: Bộ kiểm thử đơn vị (unit tests) cho các thuật toán thông minh.

## 2. Các thuật toán Smart Learning Intelligence

1. **Knowledge Gap Detection**: Nhóm lịch sử trả lời theo `knowledgeTag`, chỉ kết luận lỗ hổng (`weak`) khi `attempts >= 2` và độ chính xác `< 70%` (không kết luận khi thiếu dữ liệu).
2. **Adaptive Learning**: Đánh giá cửa sổ 15 câu gần nhất (độ chính xác + thời gian trả lời trung bình) để điều chỉnh mức đề xuất (`beginner`, `intermediate`, `advanced`).
3. **Smart Question Recommendation**: Chấm điểm ưu tiên câu hỏi dựa trên trọng số (+45 tag yếu, +30 từng làm sai, +25 đúng trình độ mục tiêu, +18 câu mới, -50 vừa làm đúng gần đây).
4. **Learning Progress Prediction**: Hồi quy tuyến tính OLS trên chuỗi điểm kiểm tra (yêu cầu tối thiểu 3 bài kiểm tra), so sánh MAE/RMSE với mô hình cơ sở (Historical Mean Baseline).

## 3. Hướng dẫn cài đặt và chạy

```bash
# 1. Cài đặt thư viện
npm install

# 2. (Tùy chọn) Cấu hình Gemini API cho AI English Assistant
cp .env.example .env
# Mở .env và điền GEMINI_API_KEY=...

# 3. Chạy kiểm thử thuật toán
npm test

# 4. Build giao diện production & chạy server
npm run build
npm start
```

Hoặc chạy chế độ phát triển (Frontend `:5173` + Backend `:3001`):

```bash
npm run dev
```

