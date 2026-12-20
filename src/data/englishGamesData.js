// ENGLISH GAMES – Game Center Metadata, 8 Game Datasets & Achievements

export const GAMES_CATALOG = [
  {
    id: 'guess-the-word',
    title: 'Guess the Word',
    viTitle: 'Đoán từ qua hình ảnh',
    category: 'vocabulary',
    difficulty: 'Easy',
    emoji: '🖼️',
    color: 'linear-gradient(135deg, #60a5fa, #2563eb)',
    description: 'Nhìn hình minh họa, nhập hoặc chọn đúng từ tiếng Anh. Có nút gợi ý thông minh.',
    instructions: 'Quan sát biểu tượng, gõ từ tiếng Anh (hoặc chọn nhanh) và nhấn Kiểm tra. Dùng Gợi ý nếu cần!'
  },
  {
    id: 'word-match',
    title: 'Word Match',
    viTitle: 'Ghép cặp từ vựng',
    category: 'vocabulary',
    difficulty: 'Easy',
    emoji: '🧩',
    color: 'linear-gradient(135deg, #34d399, #059669)',
    description: 'Ghép từ tiếng Anh với nghĩa tiếng Việt và biểu tượng tương ứng nhanh nhất có thể.',
    instructions: 'Chọn 1 thẻ tiếng Anh bên trái và 1 thẻ nghĩa tiếng Việt bên phải để ghép thành cặp đúng.'
  },
  {
    id: 'word-scramble',
    title: 'Word Scramble',
    viTitle: 'Sắp xếp chữ cái',
    category: 'vocabulary',
    difficulty: 'Medium',
    emoji: '🔤',
    color: 'linear-gradient(135deg, #fbbf24, #d97706)',
    description: 'Sắp xếp các chữ cái bị đảo lộn thành từ tiếng Anh chuẩn xác với độ khó tăng dần.',
    instructions: 'Nhấn vào từng chữ cái hoặc gõ từ hoàn chỉnh từ các ký tự đã xáo trộn.'
  },
  {
    id: 'grammar-challenge',
    title: 'Grammar Challenge',
    viTitle: 'Thử thách Ngữ pháp',
    category: 'grammar',
    difficulty: 'Medium',
    emoji: '📐',
    color: 'linear-gradient(135deg, #a78bfa, #7c3aed)',
    description: 'Chinh phục câu hỏi ngữ pháp A/B/C/D tăng dần độ khó kèm giải thích chi tiết.',
    instructions: 'Đọc kỹ câu hỏi ngữ pháp, chọn đáp án A, B, C hoặc D và xem giải thích sau mỗi câu.'
  },
  {
    id: 'word-detective',
    title: 'Word Detective',
    viTitle: 'Thám tử Từ vựng',
    category: 'vocabulary',
    difficulty: 'Hard',
    emoji: '🕵️',
    color: 'linear-gradient(135deg, #f472b6, #db2777)',
    description: 'Suy luận từ tiếng Anh qua 3 cấp độ gợi ý. Càng dùng ít gợi ý điểm càng cao!',
    instructions: 'Đọc manh mối đầu tiên (+100đ). Mở thêm gợi ý sẽ giảm điểm tối đa (75đ → 50đ).'
  },
  {
    id: 'sentence-builder',
    title: 'Sentence Builder',
    viTitle: 'Xây dựng Câu chuẩn',
    category: 'grammar',
    difficulty: 'Medium',
    emoji: '🧱',
    color: 'linear-gradient(135deg, #38bdf8, #0284c7)',
    description: 'Sắp xếp các từ bị xáo trộn thành câu tiếng Anh hoàn chỉnh đúng ngữ pháp.',
    instructions: 'Nhấn lần lượt vào các mảnh từ để ghép thành câu hoàn chỉnh theo đúng trật tự ngữ pháp.'
  },
  {
    id: 'speed-quiz',
    title: 'Speed Quiz',
    viTitle: 'Trắc nghiệm Tốc độ',
    category: 'grammar',
    difficulty: 'Hard',
    emoji: '⚡',
    color: 'linear-gradient(135deg, #fb7185, #e11d48)',
    description: 'Trả lời liên hoàn trong 45 giây! Tích lũy Combo để nhân đôi điểm số.',
    instructions: 'Bạn có 45 giây để trả lời càng nhiều câu càng tốt. Trả lời đúng liên tiếp để tăng Combo!'
  },
  {
    id: 'listen-guess',
    title: 'Listen & Guess',
    viTitle: 'Nghe & Đoán từ',
    category: 'vocabulary',
    difficulty: 'Medium',
    emoji: '🎧',
    color: 'linear-gradient(135deg, #2dd4bf, #0d9488)',
    description: 'Nghe phát âm tiếng Anh chuẩn và chọn đúng từ tương ứng. Có thể nghe lại nhiều lần.',
    instructions: 'Nhấn nút Nghe âm thanh (có thể nghe lại), sau đó chọn từ tiếng Anh chính xác.'
  }
];

export const GAME_ACHIEVEMENTS = [
  { id: 'vocab-master', title: 'Vocabulary Master', emoji: '📚', desc: 'Đạt từ 3 câu đúng trở lên trong một trò chơi Từ vựng.' },
  { id: 'grammar-explorer', title: 'Grammar Explorer', emoji: '📐', desc: 'Đạt từ 3 câu đúng trở lên trong một trò chơi Ngữ pháp.' },
  { id: 'speed-champion', title: 'Speed Champion', emoji: '⚡', desc: 'Đạt từ 120 điểm trở lên trong Speed Quiz.' },
  { id: 'word-detective', title: 'Word Detective', emoji: '🕵️', desc: 'Đạt từ 100 điểm trở lên trong Word Detective.' },
  { id: 'listening-star', title: 'Listening Star', emoji: '🎧', desc: 'Đạt từ 3 câu đúng trở lên trong Listen & Guess.' }
];

export const GUESS_WORD_DATA = [
  { id: 'gw1', emoji: '♻️', word: 'recycle', hint: 'Tái chế rác thải để bảo vệ môi trường (7 chữ cái, bắt đầu bằng r)', options: ['recycle', 'pollute', 'destroy', 'consume'], vi: 'tái chế' },
  { id: 'gw2', emoji: '🎓', word: 'scholarship', hint: 'Khoản tiền hỗ trợ học sinh xuất sắc (11 chữ cái, bắt đầu bằng s)', options: ['scholarship', 'homework', 'textbook', 'blackboard'], vi: 'học bổng' },
  { id: 'gw3', emoji: '🧭', word: 'compass', hint: 'Dụng cụ chỉ hướng Bắc-Nam (7 chữ cái, bắt đầu bằng c)', options: ['compass', 'calendar', 'lantern', 'backpack'], vi: 'la bàn' },
  { id: 'gw4', emoji: '🥗', word: 'nutrition', hint: 'Dinh dưỡng cho cơ thể khỏe mạnh (9 chữ cái, bắt đầu bằng n)', options: ['nutrition', 'pollution', 'tradition', 'emotion'], vi: 'dinh dưỡng' },
  { id: 'gw5', emoji: '🤖', word: 'algorithm', hint: 'Thuật toán trong khoa học máy tính (9 chữ cái, bắt đầu bằng a)', options: ['algorithm', 'keyboard', 'software', 'monitor'], vi: 'thuật toán' }
];

export const WORD_MATCH_PAIRS = [
  { id: 'wm1', en: 'sustainable', vi: 'bền vững 🌱' },
  { id: 'wm2', en: 'heritage', vi: 'di sản 🏛️' },
  { id: 'wm3', en: 'volunteer', vi: 'tình nguyện 🤝' },
  { id: 'wm4', en: 'curriculum', vi: 'chương trình học 📖' },
  { id: 'wm5', en: 'biodiversity', vi: 'đa dạng sinh học 🦋' },
  { id: 'wm6', en: 'innovation', vi: 'sự đổi mới 💡' }
];

export const WORD_SCRAMBLE_DATA = [
  { id: 'ws1', word: 'healthy', hint: 'Tính từ: khỏe mạnh (bắt đầu bằng H)', level: 'Easy', vi: 'khỏe mạnh' },
  { id: 'ws2', word: 'protect', hint: 'Động từ: bảo vệ (bắt đầu bằng P)', level: 'Easy', vi: 'bảo vệ' },
  { id: 'ws3', word: 'creative', hint: 'Tính từ: sáng tạo (bắt đầu bằng C)', level: 'Medium', vi: 'sáng tạo' },
  { id: 'ws4', word: 'decision', hint: 'Danh từ: sự quyết định (bắt đầu bằng D)', level: 'Medium', vi: 'quyết định' },
  { id: 'ws5', word: 'environment', hint: 'Danh từ: môi trường (bắt đầu bằng E)', level: 'Hard', vi: 'môi trường' }
];

export const GRAMMAR_CHALLENGE_DATA = [
  {
    id: 'gc1',
    level: 'Easy',
    tag: 'tenses',
    prompt: 'She ______ her English vocabulary every evening.',
    options: ['reviews', 'review', 'is review', 'reviewing'],
    answer: 'reviews',
    explanation: 'Thì Hiện tại đơn với "every evening" và chủ ngữ "She" -> reviews.'
  },
  {
    id: 'gc2',
    level: 'Easy',
    tag: 'prepositions',
    prompt: 'Our STEM club meets ______ 3:00 p.m. ______ Friday.',
    options: ['at / on', 'on / at', 'in / on', 'at / in'],
    answer: 'at / on',
    explanation: 'Giờ cụ thể dùng "at", thứ trong tuần dùng "on".'
  },
  {
    id: 'gc3',
    level: 'Medium',
    tag: 'passive-voice',
    prompt: 'This smart learning app ______ by Grade 10 students last month.',
    options: ['was built', 'built', 'is built', 'has built'],
    answer: 'was built',
    explanation: 'Bị động Quá khứ đơn với "last month" -> was built.'
  },
  {
    id: 'gc4',
    level: 'Medium',
    tag: 'relative-clauses',
    prompt: 'The scientist ______ research inspired our project won an award.',
    options: ['whose', 'who', 'which', 'whom'],
    answer: 'whose',
    explanation: 'Chỉ sở hữu trước danh từ "research" -> dùng "whose".'
  },
  {
    id: 'gc5',
    level: 'Hard',
    tag: 'conditionals',
    prompt: 'Had they tested the model earlier, they ______ the error sooner.',
    options: ['would have found', 'would find', 'will find', 'had found'],
    answer: 'would have found',
    explanation: 'Đảo ngữ câu điều kiện loại 3: Had + S + V3, S + would have + V3.'
  }
];

export const WORD_DETECTIVE_DATA = [
  {
    id: 'wd1',
    word: 'library',
    vi: 'thư viện',
    clues: [
      'Đây là một nơi yên tĩnh có rất nhiều sách để đọc và mượn.',
      'Học sinh thường đến đây để tự học hoặc tìm tài liệu nghiên cứu.',
      'Từ có 7 chữ cái, bắt đầu bằng "L" và kết thúc bằng "Y".'
    ]
  },
  {
    id: 'wd2',
    word: 'ecosystem',
    vi: 'hệ sinh thái',
    clues: [
      'Khái niệm sinh học chỉ mối quan hệ giữa sinh vật và môi trường sống.',
      'Rạn san hô và rừng mưa nhiệt đới là những ví dụ tiêu biểu.',
      'Từ ghép 9 chữ cái, bắt đầu bằng "eco..."'
    ]
  },
  {
    id: 'wd3',
    word: 'perseverance',
    vi: 'sự kiên trì',
    clues: [
      'Phẩm chất không bỏ cuộc dù gặp bài tập hay thử thách khó.',
      'Danh từ học thuật trình độ B2 đồng nghĩa với persistence.',
      'Từ có 12 chữ cái, bắt đầu bằng "P" và kết thúc bằng "...ce".'
    ]
  },
  {
    id: 'wd4',
    word: 'scholarship',
    vi: 'học bổng',
    clues: [
      'Phần thưởng tài chính dành cho học sinh có thành tích xuất sắc.',
      'Giúp chi trả học phí khi học đại học hoặc du học.',
      'Từ có 11 chữ cái, bắt đầu bằng "sch..."'
    ]
  }
];

export const SENTENCE_BUILDER_DATA = [
  {
    id: 'sb1',
    words: ['Students', 'practice', 'English', 'every', 'day'],
    answer: 'Students practice English every day',
    vi: 'Học sinh luyện tập tiếng Anh mỗi ngày.',
    explanation: 'Trật tự câu đơn chuẩn: S (Students) + V (practice) + O (English) + Adv (every day).'
  },
  {
    id: 'sb2',
    words: ['Although', 'it', 'rained,', 'we', 'joined', 'the', 'fair'],
    answer: 'Although it rained, we joined the fair',
    vi: 'Mặc dù trời mưa, chúng tôi vẫn tham gia hội chợ.',
    explanation: 'Mệnh đề nhượng bộ: Although + S + V, S + V (không dùng "but").'
  },
  {
    id: 'sb3',
    words: ['The', 'report', 'was', 'analyzed', 'by', 'our', 'team'],
    answer: 'The report was analyzed by our team',
    vi: 'Báo cáo đã được phân tích bởi nhóm chúng tôi.',
    explanation: 'Câu bị động Quá khứ đơn: S + was/were + V3/V-ed + by O.'
  },
  {
    id: 'sb4',
    words: ['If', 'you', 'review', 'mistakes,', 'you', 'will', 'improve'],
    answer: 'If you review mistakes, you will improve',
    vi: 'Nếu bạn ôn lại lỗi sai, bạn sẽ tiến bộ.',
    explanation: 'Câu điều kiện loại 1: If + S + V(hiện tại đơn), S + will + V-bare.'
  }
];

export const SPEED_QUIZ_DATA = [
  { id: 'sq1', tag: 'vocab-education', prompt: 'Nghĩa của "assignment" là gì?', options: ['Bài tập được giao', 'Phòng thí nghiệm', 'Học bổng', 'Điểm danh'], answer: 'Bài tập được giao' },
  { id: 'sq2', tag: 'tenses', prompt: 'They ______ in Da Nang since 2021.', options: ['have lived', 'lived', 'live', 'are living'], answer: 'have lived' },
  { id: 'sq3', tag: 'vocab-environment', prompt: 'Từ trái nghĩa với "pollute" (làm ô nhiễm)?', options: ['protect', 'destroy', 'waste', 'burn'], answer: 'protect' },
  { id: 'sq4', tag: 'word-forms', prompt: 'She solved the puzzle ______.', options: ['creatively', 'creative', 'create', 'creation'], answer: 'creatively' },
  { id: 'sq5', tag: 'modals', prompt: 'You ______ wear a helmet when riding.', options: ['must', 'might', 'would', 'could'], answer: 'must' },
  { id: 'sq6', tag: 'conjunctions', prompt: '______ the heavy rain, they arrived on time.', options: ['Despite', 'Although', 'Because', 'So'], answer: 'Despite' },
  { id: 'sq7', tag: 'vocab-technology', prompt: 'Từ nào nghĩa là "thuật toán"?', options: ['algorithm', 'hardware', 'keyboard', 'browser'], answer: 'algorithm' },
  { id: 'sq8', tag: 'verb-patterns', prompt: 'He suggested ______ more reading passages.', options: ['practicing', 'to practice', 'practice', 'practiced'], answer: 'practicing' }
];

export const LISTEN_GUESS_DATA = [
  { id: 'lg1', word: 'sustainable', vi: 'bền vững', options: ['sustainable', 'comfortable', 'forgettable', 'believable'] },
  { id: 'lg2', word: 'communication', vi: 'sự giao tiếp', options: ['communication', 'education', 'celebration', 'transportation'] },
  { id: 'lg3', word: 'biodiversity', vi: 'đa dạng sinh học', options: ['biodiversity', 'university', 'electricity', 'community'] },
  { id: 'lg4', word: 'achievement', vi: 'thành tựu', options: ['achievement', 'agreement', 'equipment', 'environment'] },
  { id: 'lg5', word: 'analyze', vi: 'phân tích', options: ['analyze', 'organize', 'realize', 'memorize'] }
];

