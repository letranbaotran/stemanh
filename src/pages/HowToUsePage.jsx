import React, { useState } from 'react';
import { HelpCircle, FlaskConical, Search, BookOpen, GraduationCap, Zap, Sparkles, BarChart3, Target } from 'lucide-react';

const GUIDE_STEPS = [
  {
    icon: Search,
    title: '1. Tra cứu Từ vựng & Word Family (Vocabulary)',
    steps: [
      'Nhập từ tiếng Anh vào thanh tìm kiếm rồi nhấn Enter hoặc nút Search.',
      'Xem phiên âm IPA, bấm nút Phát âm để nghe, xem nghĩa tiếng Việt, Synonyms/Antonyms và Word Family.',
      'Nhấn vào bất kỳ từ liên quan nào để tra cứu dây chuyền; bấm Yêu thích để lưu vào danh sách ôn tập.'
    ]
  },
  {
    icon: BookOpen,
    title: '2. Học Ngữ pháp 14 Chuyên đề (Grammar)',
    steps: [
      'Chọn chuyên đề bên cột trái (hoặc gõ tên chuyên đề để lọc nhanh).',
      'Đọc đủ 10 mục: Introduction → Theory → Formulas → Usage → Signals → Examples → Common Mistakes → Practice → Mini Test → Summary.'
    ]
  },
  {
    icon: GraduationCap,
    title: '3. Lộ trình Study Basic & Advanced',
    steps: [
      'Chuyển đổi giữa 2 lộ trình A. BASIC (4 Module) và B. ADVANCED (4 Module).',
      'Dùng thanh điều hướng trong bài học để đi từng phần và bấm "Đánh dấu hoàn thành" hoặc làm Mini Test để lưu tiến độ.'
    ]
  },
  {
    icon: Zap,
    title: '4. Quick Test & Placement Test',
    steps: [
      'Làm Placement Test đầu vào để hệ thống phân tích năng lực theo từng nhóm kiến thức.',
      'Dùng Quick Test để tùy chọn chủ đề, cấp độ, số lượng câu hỏi và tự động chấm điểm.'
    ]
  },
  {
    icon: Sparkles,
    title: '5. AI English Assistant',
    steps: [
      'Chọn chế độ hỗ trợ (giải thích từ, phân biệt từ, phân tích câu, sửa lỗi, giải thích đáp án).',
      'Cấu hình GEMINI_API_KEY trong tệp .env ở backend để kích hoạt kết nối Gemini API thực tế.'
    ]
  },
  {
    icon: BarChart3,
    title: '6. Learning Analytics & Smart Review',
    steps: [
      'Theo dõi biểu đồ độ chính xác theo từng nhóm kiến thức, phát hiện lỗ hổng (< 70%) và xem dự đoán xu hướng điểm OLS (khi có ≥ 3 bài kiểm tra).',
      'Vào Smart Review để nhận bộ câu hỏi ôn tập ưu tiên đúng phần kiến thức đang yếu.'
    ]
  }
];

export default function HowToUsePage() {
  const [tab, setTab] = useState('guide'); // 'guide' | 'research'

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <div className="card" style={{ padding: '1.15rem 1.35rem' }}>
        <h2 style={{ marginBottom: '0.35rem' }}>Hướng dẫn sử dụng &amp; Hồ sơ Nghiên cứu STEM</h2>
        <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          Tài liệu hướng dẫn thao tác từng bước và khung nghiên cứu khoa học kỹ thuật (KHKT) cho dự án STEM ENGLISH.
        </p>
      </div>

      <div className="tabs">
        <button className={`tab-btn ${tab === 'guide' ? 'active' : ''}`} onClick={() => setTab('guide')}>
          <HelpCircle size={15} style={{ verticalAlign: 'middle', marginRight: 5 }} /> Hướng dẫn sử dụng (How To Use)
        </button>
        <button className={`tab-btn ${tab === 'research' ? 'active' : ''}`} onClick={() => setTab('research')}>
          <FlaskConical size={15} style={{ verticalAlign: 'middle', marginRight: 5 }} /> Nghiên cứu KHKT &amp; Kiến trúc hệ thống
        </button>
      </div>

      {tab === 'guide' && (
        <div className="grid-2">
          {GUIDE_STEPS.map((g) => {
            const Icon = g.icon;
            return (
              <div key={g.title} className="card">
                <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary)' }}>
                  <Icon size={20} /> {g.title}
                </h3>
                <ol style={{ margin: 0, paddingLeft: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                  {g.steps.map((s, i) => <li key={i}>{s}</li>)}
                </ol>
              </div>
            );
          })}
        </div>
      )}

      {tab === 'research' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="card">
            <h3>1. Đặt vấn đề &amp; Lý do chọn đề tài</h3>
            <p>
              <strong>Vấn đề thực tiễn:</strong> Học sinh THCS và THPT (đặc biệt học sinh lớp 10 chuyển cấp) thường gặp khó khăn khi tự học tiếng Anh qua các website rời rạc: làm bài tập đại trà không phân tích được mình yếu ở chuyên đề nào, thiếu sự liên kết giữa Từ vựng – Ngữ pháp – Luyện tập, và không có cơ chế phản hồi thích ứng.
            </p>
            <p style={{ marginBottom: 0 }}>
              <strong>Mục tiêu nghiên cứu:</strong> Xây dựng và kiểm chứng nền tảng <em>STEM ENGLISH</em> tích hợp Knowledge Gap Detection, Adaptive Question Recommendation, Learning Analytics và AI Assistant có kiểm soát.
            </p>
          </div>

          <div className="card">
            <h3>2. Câu hỏi nghiên cứu &amp; Giả thuyết khoa học</h3>
            <ul>
              <li><strong>Câu hỏi nghiên cứu (RQ1):</strong> Cơ chế phát hiện lỗ hổng kiến thức và gợi ý câu hỏi theo trọng số có giúp học sinh nhận diện và cải thiện các chuyên đề yếu nhanh hơn so với luyện tập ngẫu nhiên hay không?</li>
              <li><strong>Câu hỏi nghiên cứu (RQ2):</strong> Mô hình hồi quy tuyến tính OLS trên chuỗi điểm kiểm tra có sai số (MAE/RMSE) thấp hơn phương pháp trung bình cơ sở (Historical Mean Baseline) khi người học có xu hướng tiến bộ ổn định không?</li>
              <li><strong>Giả thuyết khoa học:</strong> Nếu học sinh sử dụng hệ sinh thái tích hợp Smart Review và giải thích từng bước bằng AI trong quá trình tự học, tỷ lệ trả lời đúng ở nhóm kiến thức yếu sẽ cải thiện có ý nghĩa thống kê sau giai đoạn thực nghiệm.</li>
            </ul>
          </div>

          <div className="card">
            <h3>3. Kiến trúc Thuật toán Smart Learning Intelligence</h3>
            <div className="grid-2">
              <div style={{ background: 'var(--surface-soft)', padding: '0.9rem', borderRadius: 10 }}>
                <strong>Knowledge Gap Detection</strong>
                <p style={{ fontSize: '0.86rem', margin: '0.35rem 0 0' }}>
                  Nhóm lịch sử trả lời theo <code>knowledgeTag</code>. Chỉ kết luận <code>weak</code> khi số lượt làm <code>attempts ≥ 2</code> và độ chính xác <code>&lt; 70%</code> (tránh kết luận vội khi thiếu dữ liệu).
                </p>
              </div>
              <div style={{ background: 'var(--surface-soft)', padding: '0.9rem', borderRadius: 10 }}>
                <strong>Smart Question Recommendation</strong>
                <p style={{ fontSize: '0.86rem', margin: '0.35rem 0 0' }}>
                  Tính điểm ưu tiên: +45 nếu thuộc tag yếu, +30 nếu từng làm sai, +25 nếu khớp trình độ Adaptive hiện tại, +18 nếu câu mới, -50 nếu vừa làm đúng gần đây.
                </p>
              </div>
              <div style={{ background: 'var(--surface-soft)', padding: '0.9rem', borderRadius: 10 }}>
                <strong>Adaptive Difficulty</strong>
                <p style={{ fontSize: '0.86rem', margin: '0.35rem 0 0' }}>
                  Dựa trên cửa sổ 15 câu gần nhất: &lt; 60% → Beginner; ≥ 82% và thời gian TB ≤ 25s → Advanced; còn lại → Intermediate.
                </p>
              </div>
              <div style={{ background: 'var(--surface-soft)', padding: '0.9rem', borderRadius: 10 }}>
                <strong>Learning Progress Prediction</strong>
                <p style={{ fontSize: '0.86rem', margin: '0.35rem 0 0' }}>
                  Hồi quy tuyến tính (OLS) trên chuỗi điểm kiểm tra (yêu cầu ≥ 3 bài), đối chiếu MAE/RMSE trực tiếp với Baseline trung bình lịch sử.
                </p>
              </div>
            </div>
          </div>

          <div className="card">
            <h3>4. Quy trình Thực nghiệm 5 Giai đoạn (Dành cho hồ sơ dự thi KHKT)</h3>
            <ol style={{ margin: 0, paddingLeft: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
              <li><strong>Giai đoạn 1:</strong> Khảo sát thực trạng tự học tiếng Anh của học sinh THPT (thu thập cỡ mẫu N thực tế bằng phiếu khảo sát).</li>
              <li><strong>Giai đoạn 2:</strong> Triển khai hệ thống STEM ENGLISH hoàn chỉnh trên máy chủ cục bộ/trực tuyến.</li>
              <li><strong>Giai đoạn 3:</strong> Tổ chức thử nghiệm có nhóm thực nghiệm (dùng STEM ENGLISH + Smart Review) và nhóm đối chứng (luyện tập thông thường).</li>
              <li><strong>Giai đoạn 4:</strong> Thu thập dữ liệu Pre-test, Post-test, tỷ lệ hoàn thành bài học và bảng hỏi mức độ hữu ích.</li>
              <li><strong>Giai đoạn 5:</strong> Phân tích thống kê (so sánh điểm trung bình trước–sau, độ lệch chuẩn, kiểm định t-test) và đánh giá hạn chế/sai số.</li>
            </ol>
          </div>
        </div>
      )}
    </div>
  );
}

