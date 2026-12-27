// English Dungeon Rooms & 5 Mission Types:
// 1. 'guess'    - Đoán từ (Word Guess)
// 2. 'match'    - Ghép từ (Word Match)
// 3. 'complete' - Hoàn thành câu (Sentence Completion)
// 4. 'choice'   - Chọn đáp án (Multiple Choice)
// 5. 'grammar'  - Thử thách ngữ pháp (Grammar Challenge)

export const DUNGEON_ACHIEVEMENTS = [
  { id: 'ach-first-room', title: 'Người Mở Cửa Hầm Ngục', desc: 'Hoàn thành căn phòng đầu tiên', icon: '🗝️' },
  { id: 'ach-scholar', title: 'Chiến Binh Ngữ Pháp', desc: 'Đạt 200 XP trong English Dungeon', icon: '🛡️' },
  { id: 'ach-explorer', title: 'Nhà Thám Hiểm 3 Phòng', desc: 'Mở khóa và chinh phục 3 căn phòng', icon: '🧭' },
  { id: 'ach-master', title: 'Bá Chủ Hầm Ngục', desc: 'Hoàn thành toàn bộ 6 căn phòng', icon: '👑' }
];

export const DUNGEON_ROOMS = [
  {
    id: 'room-school',
    order: 1,
    title: 'Phòng 1: Học Đường & Đời Sống',
    topic: 'School & Daily Life',
    difficulty: 'Cơ bản (A2)',
    xpReward: 80,
    badge: '📚',
    description: 'Khởi đầu hành trình tại thư viện cổ điển. Vượt qua 5 thử thách từ vựng và thì cơ bản.',
    missions: [
      {
        id: 'r1-m1',
        type: 'guess',
        label: 'Nhiệm vụ 1: Đoán từ',
        prompt: 'Đoán từ tiếng Anh có nghĩa là "thư viện" (7 chữ cái, bắt đầu bằng L):',
        hint: 'L _ B _ A _ Y',
        answer: 'library',
        explanation: '"Library" (/ˈlaɪ.brər.i/) nghĩa là thư viện.'
      },
      {
        id: 'r1-m2',
        type: 'match',
        label: 'Nhiệm vụ 2: Ghép từ',
        prompt: 'Ghép mỗi từ tiếng Anh bên trái với nghĩa tiếng Việt đúng bên phải:',
        pairs: [
          { en: 'assignment', vi: 'bài tập được giao' },
          { en: 'schedule', vi: 'thời khóa biểu' },
          { en: 'concentrate', vi: 'tập trung' }
        ]
      },
      {
        id: 'r1-m3',
        type: 'complete',
        label: 'Nhiệm vụ 3: Hoàn thành câu',
        prompt: 'Điền 1 từ thích hợp vào chỗ trống: "Students should ______ notes carefully during the lecture."',
        hint: 'Cụm từ cố định: ______ notes (ghi chép).',
        answer: 'take',
        explanation: '"Take notes" là cụm động từ chuẩn nghĩa là ghi chép.'
      },
      {
        id: 'r1-m4',
        type: 'choice',
        label: 'Nhiệm vụ 4: Chọn đáp án',
        prompt: 'Which word means "đồng phục học sinh"?',
        options: ['uniform', 'certificate', 'experiment', 'notebook'],
        correctIndex: 0,
        explanation: '"Uniform" nghĩa là đồng phục.'
      },
      {
        id: 'r1-m5',
        type: 'grammar',
        label: 'Nhiệm vụ 5: Thử thách ngữ pháp',
        prompt: 'Lan usually ______ to school by electric bike.',
        options: ['go', 'goes', 'going', 'is go'],
        correctIndex: 1,
        explanation: 'Thì Hiện tại đơn với chủ ngữ số ít "Lan" -> "goes".'
      }
    ]
  },
  {
    id: 'room-tech',
    order: 2,
    title: 'Phòng 2: Phòng Lab Công Nghệ',
    topic: 'Science & Technology',
    difficulty: 'Cơ bản+ (B1)',
    xpReward: 100,
    badge: '🔬',
    description: 'Khám phá phòng thí nghiệm STEM với thuật ngữ công nghệ và câu điều kiện.',
    missions: [
      {
        id: 'r2-m1',
        type: 'guess',
        label: 'Nhiệm vụ 1: Đoán từ',
        prompt: 'Đoán từ tiếng Anh có nghĩa là "thí nghiệm" (10 chữ cái, bắt đầu bằng E):',
        hint: 'E X _ E R _ M _ N T',
        answer: 'experiment',
        explanation: '"Experiment" (/ɪkˈsper.ɪ.mənt/) nghĩa là cuộc thí nghiệm.'
      },
      {
        id: 'r2-m2',
        type: 'match',
        label: 'Nhiệm vụ 2: Ghép từ',
        prompt: 'Ghép cặp từ vựng Công nghệ:',
        pairs: [
          { en: 'algorithm', vi: 'thuật toán' },
          { en: 'device', vi: 'thiết bị' },
          { en: 'innovation', vi: 'sự đổi mới' }
        ]
      },
      {
        id: 'r2-m3',
        type: 'complete',
        label: 'Nhiệm vụ 3: Hoàn thành câu',
        prompt: 'Điền 1 từ: "Artificial intelligence can ______ students personalize their study plan."',
        hint: 'Động từ có nghĩa "giúp đỡ" (4 chữ cái).',
        answer: 'help',
        explanation: 'Cấu trúc: help + O + V-inf.'
      },
      {
        id: 'r2-m4',
        type: 'choice',
        label: 'Nhiệm vụ 4: Chọn đáp án',
        prompt: 'What does "renewable energy" mean?',
        options: ['Năng lượng tái tạo', 'Nhiên liệu hóa thạch', 'Pin dùng một lần', 'Nhiệt độ phòng'],
        correctIndex: 0,
        explanation: '"Renewable energy" là năng lượng tái tạo (năng lượng mặt trời, gió...).'
      },
      {
        id: 'r2-m5',
        type: 'grammar',
        label: 'Nhiệm vụ 5: Thử thách ngữ pháp',
        prompt: 'If we use solar panels, we ______ reduce electricity bills.',
        options: ['will', 'would', 'had', 'were'],
        correctIndex: 0,
        explanation: 'Câu điều kiện loại 1 diễn tả kết quả có thật: If + S + V(hiện tại), S + will + V-inf.'
      }
    ]
  },
  {
    id: 'room-grammar',
    order: 3,
    title: 'Phòng 3: Pháo Đài Ngữ Pháp',
    topic: 'Grammar & Sentence Structure',
    difficulty: 'Trung cấp (B1+)',
    xpReward: 120,
    badge: '🏰',
    description: 'Thử thách câu bị động, mệnh đề quan hệ và cấu trúc câu thông dụng.',
    missions: [
      {
        id: 'r3-m1',
        type: 'guess',
        label: 'Nhiệm vụ 1: Đoán từ',
        prompt: 'Từ tiếng Anh chỉ "ngữ pháp" (7 chữ cái, bắt đầu bằng G):',
        hint: 'G R _ M _ A R',
        answer: 'grammar',
        explanation: '"Grammar" (/ˈɡræm.ər/) nghĩa là ngữ pháp.'
      },
      {
        id: 'r3-m2',
        type: 'match',
        label: 'Nhiệm vụ 2: Ghép từ',
        prompt: 'Ghép đại từ quan hệ với chức năng đúng:',
        pairs: [
          { en: 'who', vi: 'thay thế cho người (chủ ngữ)' },
          { en: 'which', vi: 'thay thế cho vật/sự việc' },
          { en: 'whose', vi: 'chỉ sự sở hữu' }
        ]
      },
      {
        id: 'r3-m3',
        type: 'complete',
        label: 'Nhiệm vụ 3: Hoàn thành câu',
        prompt: 'Điền 1 từ: "The bridge ______ built in 2020." (Thì quá khứ đơn, câu bị động)',
        hint: 'Động từ to-be số ít ở quá khứ.',
        answer: 'was',
        explanation: 'Câu bị động quá khứ đơn với chủ ngữ số ít "The bridge" -> "was built".'
      },
      {
        id: 'r3-m4',
        type: 'choice',
        label: 'Nhiệm vụ 4: Chọn đáp án',
        prompt: 'Choose the correct sentence:',
        options: [
          'The book who I bought is interesting.',
          'The book which I bought is interesting.',
          'The book whose I bought is interesting.',
          'The book whom I bought is interesting.'
        ],
        correctIndex: 1,
        explanation: '"The book" là danh từ chỉ vật nên dùng đại từ quan hệ "which".'
      },
      {
        id: 'r3-m5',
        type: 'grammar',
        label: 'Nhiệm vụ 5: Thử thách ngữ pháp',
        prompt: 'This puzzle is ______ difficult for me to solve without a hint.',
        options: ['too', 'enough', 'such', 'many'],
        correctIndex: 0,
        explanation: 'Cấu trúc: too + adj + for O + to-V.'
      }
    ]
  },
  {
    id: 'room-idioms',
    order: 4,
    title: 'Phòng 4: Kho Báu Phrasal Verbs & Idioms',
    topic: 'Phrasal Verbs & Idioms',
    difficulty: 'Nâng cao (B2)',
    xpReward: 140,
    badge: '💎',
    description: 'Giải mã các cụm động từ và thành ngữ thường xuất hiện trong đề thi THPT.',
    missions: [
      {
        id: 'r4-m1',
        type: 'guess',
        label: 'Nhiệm vụ 1: Đoán từ',
        prompt: 'Điền từ còn thiếu trong thành ngữ: "A ______ of cake" (việc rất dễ dàng):',
        hint: 'P _ E _ E',
        answer: 'piece',
        explanation: '"A piece of cake" nghĩa là dễ như ăn bánh.'
      },
      {
        id: 'r4-m2',
        type: 'match',
        label: 'Nhiệm vụ 2: Ghép từ',
        prompt: 'Ghép Phrasal Verb với nghĩa đúng:',
        pairs: [
          { en: 'carry out', vi: 'tiến hành, thực hiện' },
          { en: 'put off', vi: 'trì hoãn' },
          { en: 'figure out', vi: 'tìm ra cách giải quyết' }
        ]
      },
      {
        id: 'r4-m3',
        type: 'complete',
        label: 'Nhiệm vụ 3: Hoàn thành câu',
        prompt: 'Điền giới từ: "We need to come ______ with a smart solution."',
        hint: 'Cụm: come ____ with (nghĩ ra ý tưởng).',
        answer: 'up',
        explanation: '"Come up with" = nghĩ ra, nảy ra ý tưởng.'
      },
      {
        id: 'r4-m4',
        type: 'choice',
        label: 'Nhiệm vụ 4: Chọn đáp án',
        prompt: '"Hit the books" means:',
        options: ['Đọc sách ngược', 'Bắt đầu học chăm chỉ', 'Đóng sách lại', 'Mua sách mới'],
        correctIndex: 1,
        explanation: '"Hit the books" là thành ngữ chỉ việc tập trung học hành chăm chỉ.'
      },
      {
        id: 'r4-m5',
        type: 'grammar',
        label: 'Nhiệm vụ 5: Thử thách ngữ pháp',
        prompt: 'She asked me not to ______ the meeting until next week.',
        options: ['put off', 'put on', 'look after', 'take off'],
        correctIndex: 0,
        explanation: '"Put off" = trì hoãn.'
      }
    ]
  },
  {
    id: 'room-environment',
    order: 5,
    title: 'Phòng 5: Rừng Xanh & Môi Trường',
    topic: 'Environment & Sustainability',
    difficulty: 'Nâng cao (B2)',
    xpReward: 150,
    badge: '🌿',
    description: 'Chinh phục từ vựng học thuật về môi trường, khí hậu và phát triển bền vững.',
    missions: [
      {
        id: 'r5-m1',
        type: 'guess',
        label: 'Nhiệm vụ 1: Đoán từ',
        prompt: 'Đoán từ tiếng Anh có nghĩa là "tái chế" (7 chữ cái, bắt đầu bằng R):',
        hint: 'R E _ Y _ L E',
        answer: 'recycle',
        explanation: '"Recycle" (/ˌriːˈsaɪ.kəl/) nghĩa là tái chế.'
      },
      {
        id: 'r5-m2',
        type: 'match',
        label: 'Nhiệm vụ 2: Ghép từ',
        prompt: 'Ghép từ vựng Môi trường:',
        pairs: [
          { en: 'sustainable', vi: 'bền vững' },
          { en: 'ecosystem', vi: 'hệ sinh thái' },
          { en: 'conservation', vi: 'sự bảo tồn' }
        ]
      },
      {
        id: 'r5-m3',
        type: 'complete',
        label: 'Nhiệm vụ 3: Hoàn thành câu',
        prompt: 'Điền 1 từ: "Planting more trees helps protect the ______." (môi trường)',
        hint: 'E _ V _ R _ N _ E _ T',
        answer: 'environment',
        explanation: '"Environment" nghĩa là môi trường.'
      },
      {
        id: 'r5-m4',
        type: 'choice',
        label: 'Nhiệm vụ 4: Chọn đáp án',
        prompt: 'Which word is a synonym for "significant"?',
        options: ['minor', 'important', 'careless', 'temporary'],
        correctIndex: 1,
        explanation: '"Significant" đồng nghĩa với "important" (quan trọng, đáng kể).'
      },
      {
        id: 'r5-m5',
        type: 'grammar',
        label: 'Nhiệm vụ 5: Thử thách ngữ pháp',
        prompt: 'Despite ______ heavy rain, the clean-up campaign continued.',
        options: ['the', 'of', 'although', 'because'],
        correctIndex: 0,
        explanation: '"Despite + cụm danh từ" (Despite the heavy rain), không dùng "Despite of".'
      }
    ]
  },
  {
    id: 'room-boss',
    order: 6,
    title: 'Phòng 6: Điện Thờ Boss Học Thuật',
    topic: 'Academic Mastery & Inversion',
    difficulty: 'Thử thách Boss (B2–C1)',
    xpReward: 200,
    badge: '👑',
    description: 'Căn phòng cuối cùng! Vượt qua đảo ngữ, từ vựng học thuật và câu điều kiện hỗn hợp.',
    missions: [
      {
        id: 'r6-m1',
        type: 'guess',
        label: 'Nhiệm vụ 1: Đoán từ',
        prompt: 'Từ học thuật chỉ "giả thuyết" (10 chữ cái, bắt đầu bằng H):',
        hint: 'H Y _ O _ H _ S I S',
        answer: 'hypothesis',
        explanation: '"Hypothesis" (/haɪˈpɒθ.ə.sɪs/) nghĩa là giả thuyết.'
      },
      {
        id: 'r6-m2',
        type: 'match',
        label: 'Nhiệm vụ 2: Ghép từ',
        prompt: 'Ghép từ nối học thuật (Linking Words):',
        pairs: [
          { en: 'consequently', vi: 'do đó, kết quả là' },
          { en: 'nevertheless', vi: 'tuy nhiên' },
          { en: 'furthermore', vi: 'hơn nữa' }
        ]
      },
      {
        id: 'r6-m3',
        type: 'complete',
        label: 'Nhiệm vụ 3: Hoàn thành câu',
        prompt: 'Điền 1 từ (đảo ngữ): "Never ______ I seen such an impressive STEM project!"',
        hint: 'Trợ động từ thì Hiện tại hoàn thành với chủ ngữ "I".',
        answer: 'have',
        explanation: 'Đảo ngữ với "Never": Never + have/has + S + V3/ed.'
      },
      {
        id: 'r6-m4',
        type: 'choice',
        label: 'Nhiệm vụ 4: Chọn đáp án',
        prompt: 'The results ______ how effective daily spaced repetition is.',
        options: ['demonstrate', 'postpone', 'hesitate', 'complain'],
        correctIndex: 0,
        explanation: '"Demonstrate" nghĩa là chứng minh, minh họa rõ ràng.'
      },
      {
        id: 'r6-m5',
        type: 'grammar',
        label: 'Nhiệm vụ 5: Thử thách ngữ pháp Boss',
        prompt: 'Hardly ______ the lab when the experiment began.',
        options: ['she had entered', 'had she entered', 'she entered', 'did she entered'],
        correctIndex: 1,
        explanation: 'Cấu trúc đảo ngữ: Hardly + had + S + V3/ed + when + S + V2/ed.'
      }
    ]
  }
];

