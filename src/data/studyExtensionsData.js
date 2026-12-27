// Extended Study Data for BASIC & ADVANCED tracks (THPT Standard)

export const BASIC_SENTENCE_STRUCTURES = [
  {
    id: 'struct-too-to',
    pattern: 'S + be/V + too + adj/adv + (for O) + to-V',
    meaning: 'Quá ... đến nỗi không thể làm gì',
    example: 'The physics problem is too difficult for me to solve in two minutes.',
    vi: 'Bài toán vật lý này quá khó để tôi giải trong hai phút.'
  },
  {
    id: 'struct-enough',
    pattern: 'S + be + adj + enough + (for O) + to-V',
    meaning: 'Đủ ... để làm gì',
    example: 'She is confident enough to present her STEM project in English.',
    vi: 'Cô ấy đủ tự tin để thuyết trình dự án STEM bằng tiếng Anh.'
  },
  {
    id: 'struct-used-to',
    pattern: 'S + used to + V-inf  vs.  S + be/get used to + V-ing/N',
    meaning: 'Đã từng làm gì (quá khứ) vs. Quen với việc gì (hiện tại)',
    example: 'I used to struggle with listening, but now I am used to practicing every morning.',
    vi: 'Tôi từng gặp khó khăn khi nghe, nhưng giờ tôi đã quen luyện tập mỗi sáng.'
  },
  {
    id: 'struct-prefer',
    pattern: 'S + prefer + V-ing/N + to + V-ing/N',
    meaning: 'Thích cái gì hơn cái gì',
    example: 'Most students prefer interactive games to memorizing long lists.',
    vi: 'Hầu hết học sinh thích trò chơi tương tác hơn là học thuộc danh sách dài.'
  },
  {
    id: 'struct-it-takes',
    pattern: 'It takes/took + (O) + time + to-V',
    meaning: 'Mất bao nhiêu thời gian để làm gì',
    example: 'It takes 15 minutes a day to review 10 new vocabulary words.',
    vi: 'Mất 15 phút mỗi ngày để ôn tập 10 từ vựng mới.'
  },
  {
    id: 'struct-so-such',
    pattern: 'S + V + so + adj/adv + that + S + V  /  such + (a/an) + adj + N + that + S + V',
    meaning: 'Quá ... đến nỗi mà ...',
    example: 'It was such an inspiring presentation that everyone applauded.',
    vi: 'Đó là một bài thuyết trình truyền cảm hứng đến nỗi mọi người đều vỗ tay.'
  }
];

export const BASIC_FILL_BLANKS = [
  {
    id: 'bfb-1',
    prompt: 'She usually ______ (go) to the school library after class.',
    answer: 'goes',
    hint: 'Thì Hiện tại đơn với chủ ngữ số ít "She".',
    explanation: '"Usually" là dấu hiệu thì Hiện tại đơn; chủ ngữ "She" chia động từ thêm -es -> "goes".'
  },
  {
    id: 'bfb-2',
    prompt: 'The box is ______ heavy for the boy to lift alone.',
    answer: 'too',
    hint: 'Cấu trúc: too + adj + (for O) + to-V (quá... để...).',
    explanation: 'Cấu trúc "too + adj + for O + to-V" diễn tả mức độ quá đến mức không thể làm gì.'
  },
  {
    id: 'bfb-3',
    prompt: 'We have studied English ______ five years.',
    answer: 'for',
    hint: 'Giới từ chỉ khoảng thời gian trong thì Hiện tại hoàn thành.',
    explanation: 'Dùng "for + khoảng thời gian" (five years); dùng "since + mốc thời gian".'
  },
  {
    id: 'bfb-4',
    prompt: 'If it rains tomorrow, we ______ stay at home and review grammar.',
    answer: 'will',
    hint: 'Câu điều kiện loại 1: If + S + V(s/es), S + ... + V-inf.',
    explanation: 'Câu điều kiện loại 1 diễn tả khả năng có thật ở tương lai: mệnh đề chính dùng "will + V-inf".'
  },
  {
    id: 'bfb-5',
    prompt: 'This robotics kit is ______ useful that every team wants one.',
    answer: 'so',
    hint: 'Cấu trúc: so + adj + that...',
    explanation: 'Sau chỗ trống là tính từ "useful" (không có danh từ đi kèm), nên dùng "so".'
  }
];

export const BASIC_LEVEL_PRACTICE = {
  level1: [
    {
      id: 'bl1-1',
      prompt: 'My brother ______ football with his friends every Sunday.',
      options: ['play', 'plays', 'is playing', 'played'],
      correctIndex: 1,
      answer: 'plays',
      explanation: 'Thói quen lặp lại ("every Sunday") dùng Hiện tại đơn; chủ ngữ "My brother" số ít -> "plays".'
    },
    {
      id: 'bl1-2',
      prompt: 'There ______ two laptops and a projector in the STEM lab.',
      options: ['is', 'are', 'was', 'be'],
      correctIndex: 1,
      answer: 'are',
      explanation: 'Danh từ gần nhất là "two laptops" (số nhiều) nên dùng "There are".'
    },
    {
      id: 'bl1-3',
      prompt: 'Our English class starts ______ 7:30 a.m.',
      options: ['in', 'on', 'at', 'for'],
      correctIndex: 2,
      answer: 'at',
      explanation: 'Dùng giới từ "at" trước giờ giấc cụ thể (at 7:30 a.m.).'
    }
  ],
  level2: [
    {
      id: 'bl2-1',
      prompt: 'While I ______ my homework, the power suddenly went out.',
      options: ['did', 'was doing', 'am doing', 'have done'],
      correctIndex: 1,
      answer: 'was doing',
      explanation: 'Hành động đang diễn ra trong quá khứ (was doing) thì hành động khác xen vào (went out).'
    },
    {
      id: 'bl2-2',
      prompt: 'The new science museum ______ by thousands of students last month.',
      options: ['visited', 'was visited', 'is visited', 'visiting'],
      correctIndex: 1,
      answer: 'was visited',
      explanation: 'Câu bị động ở thì Quá khứ đơn ("last month"): was/were + V3/ed -> "was visited".'
    },
    {
      id: 'bl2-3',
      prompt: 'She speaks English much ______ than she did last year.',
      options: ['fluent', 'more fluent', 'more fluently', 'fluently'],
      correctIndex: 2,
      answer: 'more fluently',
      explanation: 'Bổ nghĩa cho động từ "speaks" cần trạng từ "fluently"; so sánh hơn trạng từ dài -> "more fluently".'
    }
  ],
  level3: [
    {
      id: 'bl3-1',
      prompt: 'The student ______ won the national coding prize is in grade 11.',
      options: ['which', 'who', 'whom', 'whose'],
      correctIndex: 1,
      answer: 'who',
      explanation: '"Who" làm chủ ngữ thay thế cho danh từ chỉ người "The student".'
    },
    {
      id: 'bl3-2',
      prompt: 'He asked me where ______ the next morning.',
      options: ['I will go', 'will I go', 'I would go', 'would I go'],
      correctIndex: 2,
      answer: 'I would go',
      explanation: 'Câu tường thuật dạng Wh-question: giữ trật tự S + V và lùi thì "will" -> "would".'
    },
    {
      id: 'bl3-3',
      prompt: 'You ______ wear a helmet when riding an electric bike; it is the law.',
      options: ['must', 'might', 'could', 'would'],
      correctIndex: 0,
      answer: 'must',
      explanation: '"Must" diễn tả nghĩa vụ bắt buộc theo quy định/luật lệ.'
    }
  ]
};

export const ACADEMIC_VOCABULARY = [
  {
    word: 'hypothesis',
    ipa: '/haɪˈpɒθ.ə.sɪs/',
    pos: 'noun',
    vi: 'giả thuyết khoa học',
    example: 'Scientists test a hypothesis through controlled experiments.'
  },
  {
    word: 'sustainable',
    ipa: '/səˈsteɪ.nə.bəl/',
    pos: 'adjective',
    vi: 'bền vững, thân thiện lâu dài',
    example: 'Solar power is a sustainable source of energy for schools.'
  },
  {
    word: 'innovative',
    ipa: '/ˈɪn.ə.veɪ.tɪv/',
    pos: 'adjective',
    vi: 'đổi mới, sáng tạo',
    example: 'High school students designed an innovative water-filtering robot.'
  },
  {
    word: 'significant',
    ipa: '/sɪɡˈnɪf.ɪ.kənt/',
    pos: 'adjective',
    vi: 'đáng kể, quan trọng',
    example: 'Daily practice leads to a significant improvement in reading speed.'
  },
  {
    word: 'consequently',
    ipa: '/ˈkɒn.sɪ.kwənt.li/',
    pos: 'adverb',
    vi: 'do đó, kết quả là',
    example: 'She missed two sessions; consequently, she reviewed the notes carefully.'
  },
  {
    word: 'demonstrate',
    ipa: '/ˈdem.ən.streɪt/',
    pos: 'verb',
    vi: 'chứng minh, minh họa',
    example: 'The experiment clearly demonstrates how air pressure works.'
  },
  { word: 'abundant', ipa: '/əˈbʌn.dənt/', pos: 'adjective', vi: 'dồi dào, phong phú', example: 'Sunlight is an abundant source of clean energy.' },
  { word: 'accelerate', ipa: '/əkˈsel.ə.reɪt/', pos: 'verb', vi: 'tăng tốc, thúc đẩy', example: 'Digital tools accelerate vocabulary acquisition.' },
  { word: 'accumulate', ipa: '/əˈkjuː.mjə.leɪt/', pos: 'verb', vi: 'tích lũy', example: 'Students accumulate knowledge through daily reading.' },
  { word: 'acknowledge', ipa: '/əkˈnɒl.ɪdʒ/', pos: 'verb', vi: 'thừa nhận, công nhận', example: 'Researchers must acknowledge all data sources.' },
  { word: 'advocate', ipa: '/ˈæd.və.keɪt/', pos: 'verb', vi: 'ủng hộ, tán thành', example: 'Teachers advocate interactive learning methods.' },
  { word: 'alleviate', ipa: '/əˈliː.vi.eɪt/', pos: 'verb', vi: 'làm giảm nhẹ', example: 'Green roofs help alleviate urban heat.' },
  { word: 'ambiguous', ipa: '/æmˈbɪɡ.ju.əs/', pos: 'adjective', vi: 'mơ hồ, không rõ ràng', example: 'Avoid ambiguous wording in scientific reports.' },
  { word: 'analyze', ipa: '/ˈæn.əl.aɪz/', pos: 'verb', vi: 'phân tích', example: 'We analyze survey results before drawing conclusions.' },
  { word: 'authentic', ipa: '/ɔːˈθen.tɪk/', pos: 'adjective', vi: 'xác thực, chân thật', example: 'Reading authentic articles improves academic style.' },
  { word: 'coherent', ipa: '/kəʊˈhɪə.rənt/', pos: 'adjective', vi: 'mạch lạc, chặt chẽ', example: 'A coherent essay connects every paragraph logically.' },
  { word: 'comprehensive', ipa: '/ˌkɒm.prɪˈhen.sɪv/', pos: 'adjective', vi: 'toàn diện, bao quát', example: 'The guide offers a comprehensive grammar review.' },
  { word: 'concise', ipa: '/kənˈsaɪs/', pos: 'adjective', vi: 'súc tích, ngắn gọn', example: 'Keep your summary concise and accurate.' },
  { word: 'consensus', ipa: '/kənˈsen.səs/', pos: 'noun', vi: 'sự đồng thuận', example: 'The committee reached a consensus on the project.' },
  { word: 'controversial', ipa: '/ˌkɒn.trəˈvɜː.ʃəl/', pos: 'adjective', vi: 'gây tranh cãi', example: 'Geoengineering remains a controversial topic.' },
  { word: 'crucial', ipa: '/ˈkruː.ʃəl/', pos: 'adjective', vi: 'then chốt, cực kỳ quan trọng', example: 'Listening practice is crucial for fluency.' },
  { word: 'deteriorate', ipa: '/dɪˈtɪə.ri.ə.reɪt/', pos: 'verb', vi: 'xấu đi, suy thoái', example: 'Air quality can deteriorate without strict policies.' },
  { word: 'diligent', ipa: '/ˈdɪl.ɪ.dʒənt/', pos: 'adjective', vi: 'chăm chỉ, cần cù', example: 'Diligent learners review notes every evening.' },
  { word: 'eliminate', ipa: '/ɪˈlɪm.ɪ.neɪt/', pos: 'verb', vi: 'loại bỏ', example: 'Careful proofreading helps eliminate careless errors.' },
  { word: 'emphasize', ipa: '/ˈem.fə.saɪz/', pos: 'verb', vi: 'nhấn mạnh', example: 'Speakers often emphasize key words with pauses.' },
  { word: 'enhance', ipa: '/ɪnˈhɑːns/', pos: 'verb', vi: 'nâng cao, tăng cường', example: 'Visual diagrams enhance memory retention.' },
  { word: 'ethical', ipa: '/ˈeθ.ɪ.kəl/', pos: 'adjective', vi: 'thuộc đạo đức', example: 'AI developers must consider ethical standards.' },
  { word: 'evaluate', ipa: '/ɪˈvæl.ju.eɪt/', pos: 'verb', vi: 'đánh giá', example: 'Judges evaluate each STEM prototype fairly.' },
  { word: 'facilitate', ipa: '/fəˈsɪl.ɪ.teɪt/', pos: 'verb', vi: 'tạo điều kiện thuận lợi', example: 'Online platforms facilitate group collaboration.' },
  { word: 'feasible', ipa: '/ˈfiː.zə.bəl/', pos: 'adjective', vi: 'khả thi', example: 'The solar-powered irrigation plan is feasible.' },
  { word: 'fluctuate', ipa: '/ˈflʌk.tʃu.eɪt/', pos: 'verb', vi: 'dao động, biến động', example: 'Temperatures fluctuate sharply during spring.' },
  { word: 'fundamental', ipa: '/ˌfʌn.dəˈmen.təl/', pos: 'adjective', vi: 'cơ bản, nền tảng', example: 'Grammar is fundamental to clear writing.' },
  { word: 'implement', ipa: '/ˈɪm.plɪ.ment/', pos: 'verb', vi: 'triển khai, thực hiện', example: 'The school will implement a recycling program.' },
  { word: 'inevitable', ipa: '/ɪnˈev.ɪ.tə.bəl/', pos: 'adjective', vi: 'không thể tránh khỏi', example: 'Making mistakes is an inevitable part of learning.' },
  { word: 'integrity', ipa: '/ɪnˈteɡ.rə.ti/', pos: 'noun', vi: 'sự chính trực, liêm chính', example: 'Academic integrity means citing every source honestly.' },
  { word: 'mitigate', ipa: '/ˈmɪt.ɪ.ɡeɪt/', pos: 'verb', vi: 'giảm thiểu', example: 'Planting trees helps mitigate carbon emissions.' },
  { word: 'objective', ipa: '/əbˈdʒek.tɪv/', pos: 'adjective', vi: 'khách quan', example: 'Scientists aim to remain objective during experiments.' },
  { word: 'phenomenon', ipa: '/fəˈnɒm.ɪ.nən/', pos: 'noun', vi: 'hiện tượng', example: 'A solar eclipse is a fascinating natural phenomenon.' },
  { word: 'pragmatic', ipa: '/præɡˈmæt.ɪk/', pos: 'adjective', vi: 'thực tế, thực dụng', example: 'The team proposed a pragmatic solution to save water.' },
  { word: 'resilient', ipa: '/rɪˈzɪl.i.ənt/', pos: 'adjective', vi: 'kiên cường, phục hồi nhanh', example: 'Resilient students bounce back after tough exams.' },
  { word: 'arbitrary', ipa: '/ˈɑː.bɪ.trər.i/', pos: 'adjective', vi: 'tùy tiện, độc đoán', example: 'Grading criteria should never be arbitrary.' },
  { word: 'articulate', ipa: '/ɑːˈtɪk.jə.lət/', pos: 'adjective', vi: 'lưu loát, diễn đạt rõ ràng', example: 'She is an articulate speaker in English debates.' },
  { word: 'consequence', ipa: '/ˈkɒn.sɪ.kwəns/', pos: 'noun', vi: 'hậu quả, kết quả', example: 'Every decision has a measurable consequence.' },
  { word: 'contradict', ipa: '/ˌkɒn.trəˈdɪkt/', pos: 'verb', vi: 'mâu thuẫn, phủ nhận', example: 'New evidence may contradict the older theory.' },
  { word: 'deduce', ipa: '/dɪˈdʒuːs/', pos: 'verb', vi: 'suy luận, suy ra', example: 'Readers can deduce the meaning from context.' },
  { word: 'diminish', ipa: '/dɪˈmɪn.ɪʃ/', pos: 'verb', vi: 'giảm bớt, suy giảm', example: 'Good preparation helps diminish exam anxiety.' },
  { word: 'distinct', ipa: '/dɪˈstɪŋkt/', pos: 'adjective', vi: 'riêng biệt, rõ rệt', example: 'Each region has a distinct cultural identity.' },
  { word: 'diverse', ipa: '/daɪˈvɜːs/', pos: 'adjective', vi: 'đa dạng', example: 'A diverse team brings broader perspectives.' },
  { word: 'elaborate', ipa: '/ɪˈlæb.ə.rət/', pos: 'adjective', vi: 'tỉ mỉ, công phu', example: 'They built an elaborate model of the solar system.' },
  { word: 'emerge', ipa: '/ɪˈmɜːdʒ/', pos: 'verb', vi: 'xuất hiện, nổi lên', example: 'New careers emerge as technology advances.' },
  { word: 'explicit', ipa: '/ɪkˈsplɪs.ɪt/', pos: 'adjective', vi: 'rõ ràng, tường minh', example: 'Give explicit instructions before the lab test.' },
  { word: 'foster', ipa: '/ˈfɒs.tər/', pos: 'verb', vi: 'nuôi dưỡng, thúc đẩy', example: 'Group projects foster creativity and teamwork.' },
  { word: 'hinder', ipa: '/ˈhɪn.dər/', pos: 'verb', vi: 'cản trở, gây trở ngại', example: 'Lack of sleep can hinder concentration.' },
  { word: 'implicit', ipa: '/ɪmˈplɪs.ɪt/', pos: 'adjective', vi: 'ngầm hiểu, hàm ý', example: 'Understand the implicit message in the passage.' },
  { word: 'intricate', ipa: '/ˈɪn.trɪ.kət/', pos: 'adjective', vi: 'phức tạp, tinh vi', example: 'The watch has an intricate mechanical design.' },
  { word: 'justify', ipa: '/ˈdʒʌs.tɪ.faɪ/', pos: 'verb', vi: 'biện minh, chứng minh hợp lý', example: 'Always justify your answer with evidence.' },
  { word: 'mandatory', ipa: '/ˈmæn.də.tər.i/', pos: 'adjective', vi: 'bắt buộc', example: 'Safety goggles are mandatory in the chemistry lab.' },
  { word: 'paradigm', ipa: '/ˈpær.ə.daɪm/', pos: 'noun', vi: 'mô hình chuẩn, hệ mẫu', example: 'AI created a new paradigm in personalized study.' },
  { word: 'prevalent', ipa: '/ˈprev.ə.lənt/', pos: 'adjective', vi: 'thịnh hành, phổ biến', example: 'Smart learning apps are prevalent among teens.' },
  { word: 'scrutinize', ipa: '/ˈskruː.tɪ.naɪz/', pos: 'verb', vi: 'xem xét kỹ lưỡng', example: 'Scrutinize the data before writing the report.' }
];

export const PHRASAL_VERBS_LIST = [
  {
    pv: 'carry out',
    meaning: 'tiến hành, thực hiện (thí nghiệm, khảo sát)',
    example: 'The biology club will carry out a survey on plastic waste.'
  },
  {
    pv: 'come up with',
    meaning: 'nghĩ ra, nảy ra (ý tưởng, giải pháp)',
    example: 'Our team came up with a smart way to save electricity.'
  },
  {
    pv: 'look up to',
    meaning: 'kính trọng, ngưỡng mộ',
    example: 'Many young learners look up to dedicated teachers.'
  },
  {
    pv: 'put off',
    meaning: 'trì hoãn',
    example: 'Never put off your revision until the night before the exam.'
  },
  {
    pv: 'figure out',
    meaning: 'tìm ra, hiểu ra cách giải quyết',
    example: 'It took us ten minutes to figure out the logic puzzle.'
  },
  {
    pv: 'turn down',
    meaning: 'từ chối (lời mời, đề nghị) / vặn nhỏ',
    example: 'He had to turn down the invitation because of his science fair.'
  }
];

export const IDIOMS_LIST = [
  {
    idiom: 'piece of cake',
    meaning: 'việc rất dễ dàng',
    example: 'After practicing for a month, the grammar section was a piece of cake.'
  },
  {
    idiom: 'hit the books',
    meaning: 'bắt đầu học hành chăm chỉ',
    example: 'Final exams are next week, so it is time to hit the books!'
  },
  {
    idiom: 'break the ice',
    meaning: 'phá tan sự ngại ngùng ban đầu',
    example: 'The teacher used a quick English game to break the ice.'
  },
  {
    idiom: 'once in a blue moon',
    meaning: 'rất hiếm khi xảy ra',
    example: 'Such a rare solar eclipse happens only once in a blue moon.'
  },
  {
    idiom: 'on the same page',
    meaning: 'cùng chung quan điểm, hiểu thống nhất',
    example: 'Before building the slide deck, make sure the whole group is on the same page.'
  }
];

export const ADVANCED_READING_PASSAGE = {
  title: 'AI & Gamification in Modern High School Classrooms',
  level: 'B2 – THPT Nâng cao',
  paragraphs: [
    'Over the past decade, digital classrooms have shifted from passive slide presentations to interactive learning ecosystems. Rather than memorizing isolated vocabulary lists, high school students increasingly learn through contextual challenges, instant pronunciation feedback, and adaptive quizzes.',
    'Gamification—the use of game elements such as experience points, levels, and unlockable rooms—plays a key role in sustaining motivation. When learners see clear progress after each completed mission, their anxiety about making mistakes drops significantly, encouraging them to experiment with complex grammar structures.'
  ],
  questions: [
    {
      id: 'read-1',
      prompt: 'According to the passage, how have digital classrooms changed over the past decade?',
      options: [
        'They replaced all teachers with robots.',
        'They shifted from passive slides to interactive learning ecosystems.',
        'They stopped teaching vocabulary and grammar.',
        'They only use printed textbooks now.'
      ],
      correctIndex: 1,
      answer: 'They shifted from passive slides to interactive learning ecosystems.',
      explanation: 'Đoạn 1 nêu rõ: "digital classrooms have shifted from passive slide presentations to interactive learning ecosystems."'
    },
    {
      id: 'read-2',
      prompt: 'What does "sustaining" in paragraph 2 most closely mean?',
      options: ['reducing', 'ignoring', 'maintaining', 'canceling'],
      correctIndex: 2,
      answer: 'maintaining',
      explanation: '"Sustaining motivation" nghĩa là duy trì động lực (maintaining).'
    },
    {
      id: 'read-3',
      prompt: 'Why does gamification help reduce students’ fear of making mistakes?',
      options: [
        'Because games have no rules.',
        'Because learners see clear progress after each mission.',
        'Because exams are removed completely.',
        'Because students do not need to read passages.'
      ],
      correctIndex: 1,
      answer: 'Because learners see clear progress after each mission.',
      explanation: 'Đoạn 2: "When learners see clear progress after each completed mission, their anxiety about making mistakes drops significantly..."'
    }
  ]
};

export const ADVANCED_CHALLENGE_QUIZ = [
  {
    id: 'adv-ch-1',
    prompt: 'Not only ______ the science competition, but she also inspired younger students.',
    options: ['she won', 'did she win', 'won she', 'has she win'],
    correctIndex: 1,
    answer: 'did she win',
    explanation: 'Đảo ngữ với "Not only" ở đầu câu: Not only + trợ động từ (did) + S + V-inf.'
  },
  {
    id: 'adv-ch-2',
    prompt: 'Had she studied harder, she ______ the scholarship.',
    options: ['will win', 'would win', 'would have won', 'won'],
    correctIndex: 2,
    answer: 'would have won',
    explanation: 'Đảo ngữ câu điều kiện loại 3: Had + S + V3/ed, S + would have + V3/ed.'
  },
  {
    id: 'adv-ch-3',
    prompt: 'The scientist ______ research changed renewable energy won the award.',
    options: ['who', 'whom', 'whose', 'which'],
    correctIndex: 2,
    answer: 'whose',
    explanation: '"Whose" chỉ sở hữu đứng trước danh từ "research".'
  },
  {
    id: 'adv-ch-4',
    prompt: 'The committee decided to ______ the outdated regulations next semester.',
    options: ['do away with', 'look up to', 'keep up with', 'run out of'],
    correctIndex: 0,
    answer: 'do away with',
    explanation: '"Do away with" nghĩa là bãi bỏ, loại bỏ (quy định lỗi thời).'
  }
];

