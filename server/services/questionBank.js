// Unified Question Bank for Backend Smart Recommendation, Quick Test & Placement Test
const QUESTION_BANK = [
  // Vocabulary Beginner
  {
    id: 'v-beg-1',
    category: 'vocabulary',
    level: 'beginner',
    topic: 'environment',
    knowledgeTag: 'vocab-environment',
    exerciseType: 'visual-recognition',
    prompt: 'Nhìn biểu tượng ♻️ và chọn từ tiếng Anh phù hợp nhất:',
    options: ['recycle', 'pollute', 'destroy', 'consume'],
    answer: 'recycle',
    explanation: '"Recycle" (/ˌriːˈsaɪ.kəl/) có nghĩa là tái chế — phù hợp với biểu tượng mũi tên tái chế ♻️.'
  },
  {
    id: 'v-beg-2',
    category: 'vocabulary',
    level: 'beginner',
    topic: 'education',
    knowledgeTag: 'vocab-education',
    exerciseType: 'vietnamese-meaning',
    prompt: 'Từ "scholarship" có nghĩa tiếng Việt là gì?',
    options: ['Học bổng', 'Học phí', 'Thời khóa biểu', 'Bằng tốt nghiệp'],
    answer: 'Học bổng',
    explanation: '"Scholarship" (noun) là học bổng; học phí là "tuition fee".'
  },
  {
    id: 'v-beg-3',
    category: 'vocabulary',
    level: 'beginner',
    topic: 'health',
    knowledgeTag: 'vocab-health',
    exerciseType: 'visual-recognition',
    prompt: 'Biểu tượng 🥗 đại diện cho khái niệm nào sau đây?',
    options: ['balanced diet', 'air pollution', 'traffic jam', 'software bug'],
    answer: 'balanced diet',
    explanation: '"Balanced diet" nghĩa là chế độ ăn uống cân bằng, giàu rau xanh và dinh dưỡng.'
  },
  {
    id: 'v-beg-4',
    category: 'vocabulary',
    level: 'beginner',
    topic: 'travel',
    knowledgeTag: 'vocab-travel',
    exerciseType: 'matching-meaning',
    prompt: 'Chọn từ tiếng Anh tương ứng với nghĩa "điểm đến (du lịch)":',
    options: ['destination', 'souvenir', 'itinerary', 'luggage'],
    answer: 'destination',
    explanation: '"Destination" là điểm đến; "souvenir" là quà lưu niệm; "itinerary" là lịch trình.'
  },
  // Vocabulary Intermediate
  {
    id: 'v-int-1',
    category: 'vocabulary',
    level: 'intermediate',
    topic: 'technology',
    knowledgeTag: 'word-forms',
    exerciseType: 'pos-identification',
    prompt: 'Chọn dạng từ đúng: "Rapid ______ progress has changed how students learn."',
    options: ['technological', 'technology', 'technologically', 'technologist'],
    answer: 'technological',
    explanation: 'Trước danh từ "progress" cần tính từ -> "technological".'
  },
  {
    id: 'v-int-2',
    category: 'vocabulary',
    level: 'intermediate',
    topic: 'environment',
    knowledgeTag: 'vocab-environment',
    exerciseType: 'context-choice',
    prompt: 'Chọn từ phù hợp ngữ cảnh: "Planting more trees is an effective way to ______ soil erosion."',
    options: ['prevent', 'donate', 'explore', 'invent'],
    answer: 'prevent',
    explanation: '"Prevent" (ngăn ngừa) phù hợp với cụm "prevent soil erosion".'
  },
  {
    id: 'v-int-4',
    category: 'vocabulary',
    level: 'intermediate',
    topic: 'education',
    knowledgeTag: 'word-forms',
    exerciseType: 'pos-identification',
    prompt: 'Chọn từ loại đúng: "She ______ completed the STEM project ahead of schedule."',
    options: ['successfully', 'success', 'succeed', 'successful'],
    answer: 'successfully',
    explanation: 'Đứng trước động từ "completed" để bổ nghĩa cho hành động, ta cần trạng từ -> "successfully".'
  },
  // Vocabulary Advanced
  {
    id: 'v-adv-2',
    category: 'vocabulary',
    level: 'advanced',
    topic: 'technology',
    knowledgeTag: 'word-forms',
    exerciseType: 'word-formation',
    prompt: 'Word Formation: "The ______ (create) of an adaptive learning engine requires clean data."',
    options: ['creation', 'creative', 'creatively', 'creator'],
    answer: 'creation',
    explanation: 'Sau mạo từ "The" và trước giới từ "of" cần danh từ chỉ quá trình -> "creation".'
  },
  {
    id: 'v-adv-3',
    category: 'vocabulary',
    level: 'advanced',
    topic: 'nature',
    knowledgeTag: 'vocab-advanced',
    exerciseType: 'synonym-antonym',
    prompt: 'Tìm từ TRÁI NGHĨA với "endangered" trong cụm "endangered species":',
    options: ['abundant', 'vulnerable', 'threatened', 'rare'],
    answer: 'abundant',
    explanation: '"Endangered" (có nguy cơ tuyệt chủng/khan hiếm) trái nghĩa với "abundant" (dồi dào).'
  },
  {
    id: 'v-adv-4',
    category: 'vocabulary',
    level: 'advanced',
    topic: 'education',
    knowledgeTag: 'confusing-words',
    exerciseType: 'confusing-words',
    prompt: 'Phân biệt từ dễ nhầm lẫn: "The school organized an ______ trip to the science museum."',
    options: ['educational', 'educated', 'educator', 'education'],
    answer: 'educational',
    explanation: '"Educational" = mang tính giáo dục (dùng cho chuyến đi, tài liệu); "educated" = có học thức.'
  },
  // Grammar Beginner
  {
    id: 'g-mc-1',
    category: 'grammar',
    level: 'beginner',
    topic: 'english-tenses',
    knowledgeTag: 'tenses',
    exerciseType: 'multiple-choice',
    prompt: 'By the time we arrived at the lab, the experiment ______.',
    options: ['had already started', 'already started', 'has already started', 'is starting'],
    answer: 'had already started',
    explanation: 'Hành động xảy ra trước một hành động khác trong quá khứ ("arrived") -> Past Perfect (had already started).'
  },
  {
    id: 'g-mc-2',
    category: 'grammar',
    level: 'beginner',
    topic: 'prepositions-in-on-at',
    knowledgeTag: 'prepositions',
    exerciseType: 'multiple-choice',
    prompt: 'The provincial STEM exhibition opens ______ 8:00 a.m. ______ Saturday.',
    options: ['at / on', 'on / in', 'in / at', 'at / in'],
    answer: 'at / on',
    explanation: 'Giờ cụ thể dùng "at", thứ trong tuần dùng "on".'
  },
  {
    id: 'g-fib-1',
    category: 'grammar',
    level: 'beginner',
    topic: 'conjunctions',
    knowledgeTag: 'conjunctions',
    exerciseType: 'fill-in-blanks',
    prompt: '"______ the heavy rain, the students attended the science workshop."',
    options: ['In spite of', 'Although', 'Because', 'So'],
    answer: 'In spite of',
    explanation: '"the heavy rain" là cụm danh từ và mang nghĩa tương phản -> dùng "In spite of".'
  },
  {
    id: 'g-sa-1',
    category: 'grammar',
    level: 'beginner',
    topic: 'wh-questions',
    knowledgeTag: 'questions',
    exerciseType: 'sentence-arrangement',
    prompt: 'Sắp xếp thành câu hoàn chỉnh: "improve / How / English / can / students / their / ?"',
    options: [
      'How can students improve their English?',
      'How students can improve their English?',
      'Can how students improve their English?',
      'How improve can students their English?'
    ],
    answer: 'How can students improve their English?',
    explanation: 'Cấu trúc câu hỏi WH-: WH-word + Modal (can) + S + V-bare + O?'
  },
  // Grammar Intermediate
  {
    id: 'g-mc-3',
    category: 'grammar',
    level: 'intermediate',
    topic: 'passive-voice',
    knowledgeTag: 'passive-voice',
    exerciseType: 'multiple-choice',
    prompt: 'A new adaptive algorithm ______ by the student team last month.',
    options: ['was developed', 'developed', 'has developed', 'is developed'],
    answer: 'was developed',
    explanation: 'Chủ ngữ là vật và có "last month" -> bị động Quá khứ đơn: "was developed".'
  },
  {
    id: 'g-fib-2',
    category: 'grammar',
    level: 'intermediate',
    topic: 'relative-clauses',
    knowledgeTag: 'relative-clauses',
    exerciseType: 'fill-in-blanks',
    prompt: '"The platform ______ helps students detect knowledge gaps is called STEM ENGLISH."',
    options: ['which', 'who', 'whose', 'whom'],
    answer: 'which',
    explanation: '"The platform" là danh từ chỉ vật đóng vai trò chủ ngữ -> dùng "which".'
  },
  {
    id: 'g-vc-1',
    category: 'grammar',
    level: 'intermediate',
    topic: 'ving-and-tov',
    knowledgeTag: 'verb-patterns',
    exerciseType: 'verb-conjugation',
    prompt: '"We look forward to ______ (receive) feedback from the judges."',
    options: ['receiving', 'receive', 'to receive', 'received'],
    answer: 'receiving',
    explanation: 'Sau "look forward to" là V-ing -> "receiving".'
  },
  {
    id: 'g-ec-1',
    category: 'grammar',
    level: 'intermediate',
    topic: 'reported-speech',
    knowledgeTag: 'reported-speech',
    exerciseType: 'error-correction',
    prompt: 'Tìm và sửa lỗi sai: "She asked me where did I buy that English book."',
    options: [
      'Sửa "did I buy" thành "I bought"',
      'Sửa "asked me" thành "told me"',
      'Sửa "where" thành "that"',
      'Sửa "that" thành "this"'
    ],
    answer: 'Sửa "did I buy" thành "I bought"',
    explanation: 'Trong câu hỏi tường thuật không đảo trợ động từ "did" lên trước chủ ngữ.'
  },
  // Grammar Advanced
  {
    id: 'g-vc-2',
    category: 'grammar',
    level: 'advanced',
    topic: 'conditional-sentences',
    knowledgeTag: 'conditionals',
    exerciseType: 'verb-conjugation',
    prompt: '"If I ______ (have) enough data yesterday, I would have run the prediction model."',
    options: ['had had', 'had', 'have had', 'would have'],
    answer: 'had had',
    explanation: 'Điều kiện loại 3 (trái ngược quá khứ) -> mệnh đề If dùng Past Perfect "had had".'
  },
  {
    id: 'g-ec-2',
    category: 'grammar',
    level: 'advanced',
    topic: 'comparisons',
    knowledgeTag: 'comparisons',
    exerciseType: 'error-correction',
    prompt: 'Tìm và sửa lỗi sai: "The more you practice, the gooder your grammar becomes."',
    options: [
      'Sửa "gooder" thành "better"',
      'Sửa "The more" thành "The most"',
      'Sửa "practice" thành "practicing"',
      'Sửa "becomes" thành "became"'
    ],
    answer: 'Sửa "gooder" thành "better"',
    explanation: 'So sánh hơn của "good" là "better".'
  },
  {
    id: 'g-sc-1',
    category: 'grammar',
    level: 'advanced',
    topic: 'conditional-sentences',
    knowledgeTag: 'conditionals',
    exerciseType: 'sentence-completion',
    prompt: 'Hoàn thành câu: "Unless you review your mistakes regularly, ______."',
    options: [
      'you will repeat them in the final test',
      'you would have repeated them',
      'you didn’t pass the test',
      'you are repeating it yesterday'
    ],
    answer: 'you will repeat them in the final test',
    explanation: '"Unless + Hiện tại đơn" tương đương điều kiện loại 1 -> mệnh đề chính dùng "will + V-bare".'
  },
  {
    id: 'g-gi-1',
    category: 'grammar',
    level: 'intermediate',
    topic: 'relative-clauses',
    knowledgeTag: 'relative-clauses',
    exerciseType: 'grammar-identification',
    prompt: 'Xác định loại mệnh đề: "Marie Curie, who discovered polonium and radium, won two Nobel Prizes."',
    options: [
      'Non-defining relative clause (Mệnh đề quan hệ không xác định)',
      'Defining relative clause (Mệnh đề quan hệ xác định)',
      'Adverbial clause of condition',
      'Reported question'
    ],
    answer: 'Non-defining relative clause (Mệnh đề quan hệ không xác định)',
    explanation: 'Có dấu phẩy tách biệt và bổ nghĩa cho danh từ riêng -> mệnh đề quan hệ không xác định.'
  }
];

module.exports = { QUESTION_BANK };

