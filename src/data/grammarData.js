// Verified Grammar Topics (14) and Grammar Exercise Bank for STEM ENGLISH

export const GRAMMAR_TOPICS = [
  {
    id: 'english-tenses',
    title: 'English Tenses',
    viTitle: 'Các thì trong tiếng Anh',
    level: 'basic',
    knowledgeTag: 'tenses',
    introduction: 'Hệ thống thì (Tenses) là xương sống của ngữ pháp tiếng Anh, giúp xác định thời điểm và trạng thái diễn ra của hành động (quá khứ, hiện tại, tương lai).',
    theory: 'Tiếng Anh có 3 mốc thời gian chính (Present, Past, Future) kết hợp với 4 thể (Simple, Continuous, Perfect, Perfect Continuous) tạo thành 12 thì chuẩn.',
    formulas: [
      'Present Simple: S + V(s/es) | S + am/is/are + ...',
      'Present Continuous: S + am/is/are + V-ing',
      'Past Simple: S + V2/V-ed | S + was/were + ...',
      'Present Perfect: S + have/has + V3/V-ed',
      'Future Simple: S + will + V-bare'
    ],
    usage: [
      'Present Simple: thói quen, sự thật hiển nhiên, lịch trình cố định.',
      'Present Continuous: hành động đang xảy ra tại thời điểm nói hoặc kế hoạch gần.',
      'Past Simple: hành động đã xảy ra và chấm dứt hoàn toàn trong quá khứ.',
      'Present Perfect: hành động bắt đầu ở quá khứ kéo dài đến hiện tại hoặc vừa mới xảy ra.'
    ],
    recognitionSignals: [
      'Present Simple: always, usually, often, every day, once a week',
      'Present Continuous: now, right now, at the moment, Look!, Listen!',
      'Past Simple: yesterday, last week, ... ago, in 2020',
      'Present Perfect: since, for, already, yet, just, ever, never, recently'
    ],
    examples: [
      { en: 'Water boils at 100 degrees Celsius.', vi: 'Nước sôi ở 100 độ C. (Sự thật hiển nhiên - Present Simple)' },
      { en: 'She is analyzing the test data right now.', vi: 'Cô ấy đang phân tích dữ liệu bài kiểm tra ngay lúc này. (Present Continuous)' },
      { en: 'We have studied English for five years.', vi: 'Chúng tôi đã học tiếng Anh được năm năm rồi. (Present Perfect)' }
    ],
    commonMistakes: [
      'Nhầm lẫn Past Simple và Present Perfect khi có "for/since" (sai: I lived here since 2020 -> đúng: I have lived here since 2020).',
      'Quên chia -s/-es với chủ ngữ ngôi thứ 3 số ít ở Present Simple.'
    ],
    practiceExercises: [
      {
        id: 'gt-tenses-1',
        question: 'My sister ______ in Ha Noi since 2019.',
        options: ['has lived', 'lived', 'lives', 'is living'],
        answer: 'has lived',
        explanation: 'Có "since 2019" -> dùng Present Perfect (has lived).'
      },
      {
        id: 'gt-tenses-2',
        question: 'Look! The bus ______.',
        options: ['is coming', 'comes', 'came', 'has come'],
        answer: 'is coming',
        explanation: 'Từ cảm thán "Look!" báo hiệu hành động đang diễn ra ngay lúc nói -> Present Continuous.'
      }
    ],
    miniTest: [
      {
        id: 'mt-tenses-1',
        question: 'Yesterday, our team ______ the prototype for the STEM fair.',
        options: ['tested', 'tests', 'has tested', 'will test'],
        answer: 'tested',
        explanation: 'Có trạng từ thời gian xác định trong quá khứ "Yesterday" -> Past Simple.'
      }
    ],
    lessonSummary: 'Xác định đúng mốc thời gian (quá khứ/hiện tại/tương lai) và dấu hiệu nhận biết (since, for, yesterday, now, every day) để chọn thì chính xác.'
  },
  {
    id: 'yes-no-questions',
    title: 'Yes/No Questions',
    viTitle: 'Câu hỏi Yes/No',
    level: 'basic',
    knowledgeTag: 'questions',
    introduction: 'Câu hỏi Yes/No là dạng câu hỏi đóng, câu trả lời thường bắt đầu bằng Yes hoặc No.',
    theory: 'Nguyên tắc chung là đảo trợ động từ (do/does/did/have/has/can/will) hoặc động từ to be (am/is/are/was/were) lên trước chủ ngữ.',
    formulas: [
      'Với To Be: Am/Is/Are/Was/Were + S + (Adj/Noun/V-ing)...?',
      'Với Động từ thường (Hiện tại/Quá khứ): Do/Does/Did + S + V-bare...?',
      'Với Modal Verbs / Perfect: Will/Can/Have/Has + S + V...?'
    ],
    usage: [
      'Xác nhận thông tin đúng/sai.',
      'Đề nghị hoặc xin phép lịch sự (Can I...?, Would you...?).'
    ],
    recognitionSignals: ['Đầu câu là trợ động từ hoặc To Be, cuối câu có dấu chấm hỏi (?).'],
    examples: [
      { en: 'Do you practice English every day? — Yes, I do.', vi: 'Bạn có luyện tiếng Anh mỗi ngày không? — Có.' },
      { en: 'Is the AI Assistant connected? — No, it isn’t.', vi: 'Trợ lý AI đã kết nối chưa? — Chưa.' }
    ],
    commonMistakes: [
      'Chia động từ chính sau Do/Does/Did (sai: Did she went? -> đúng: Did she go?).',
      'Dùng cả Do và To Be cùng lúc (sai: Do you are ready? -> đúng: Are you ready?).'
    ],
    practiceExercises: [
      {
        id: 'gt-yn-1',
        question: '______ your classmates join the English club last week?',
        options: ['Did', 'Do', 'Were', 'Have'],
        answer: 'Did',
        explanation: 'Có "last week" (quá khứ đơn) và động từ thường "join" -> dùng trợ động từ Did.'
      }
    ],
    miniTest: [
      {
        id: 'mt-yn-1',
        question: '______ she finished her vocabulary review yet?',
        options: ['Has', 'Does', 'Did', 'Is'],
        answer: 'Has',
        explanation: 'Có "yet" và phân từ "finished" -> thì Hiện tại hoàn thành với trợ động từ Has.'
      }
    ],
    lessonSummary: 'Luôn đưa động từ chính về nguyên mẫu (V-bare) khi đã mượn trợ động từ Do/Does/Did.'
  },
  {
    id: 'wh-questions',
    title: 'WH-Questions',
    viTitle: 'Câu hỏi có từ để hỏi (WH-)',
    level: 'basic',
    knowledgeTag: 'questions',
    introduction: 'WH-Questions dùng để hỏi thông tin cụ thể về người, vật, nơi chốn, thời gian, lý do hoặc cách thức.',
    theory: 'Từ để hỏi đứng đầu câu, theo sau là cấu trúc đảo trợ động từ (trừ trường hợp từ để hỏi đóng vai trò làm chủ ngữ).',
    formulas: [
      'WH-word + Aux (do/does/did/is/can...) + S + V...?',
      'Khi Who/What làm chủ ngữ: Who/What + V (chia theo ngôi 3 số ít) + O?'
    ],
    usage: [
      'What (cái gì), Who (ai), Where (ở đâu), When (khi nào), Why (tại sao), How (như thế nào), Which (cái nào), Whose (của ai).'
    ],
    recognitionSignals: ['Bắt đầu bằng từ hỏi (Wh-/How) để lấy thông tin chi tiết, không trả lời bằng Yes/No.'],
    examples: [
      { en: 'How does the adaptive algorithm select questions?', vi: 'Thuật toán thích ứng lựa chọn câu hỏi như thế nào?' },
      { en: 'Who invented the World Wide Web?', vi: 'Ai đã phát minh ra World Wide Web? (Who làm chủ ngữ -> không cần did)' }
    ],
    commonMistakes: [
      'Quên đảo trợ động từ khi WH-word là tân ngữ (sai: Where you live? -> đúng: Where do you live?).'
    ],
    practiceExercises: [
      {
        id: 'gt-wh-1',
        question: '______ do you usually study English? — In the evening.',
        options: ['When', 'Where', 'Who', 'Why'],
        answer: 'When',
        explanation: 'Câu trả lời chỉ thời gian ("In the evening") -> dùng từ hỏi When.'
      }
    ],
    miniTest: [
      {
        id: 'mt-wh-1',
        question: '______ caused the error in the experiment?',
        options: ['What', 'What did', 'Why', 'How did'],
        answer: 'What',
        explanation: '"What" đóng vai trò chủ ngữ của động từ "caused", không cần trợ động từ "did".'
      }
    ],
    lessonSummary: 'Phân biệt WH-word làm tân ngữ (cần trợ động từ) và làm chủ ngữ (không cần mượn do/does/did).'
  },
  {
    id: 'nouns-adj-adv',
    title: 'Nouns, Adjectives and Adverbs',
    viTitle: 'Danh từ, Tính từ và Trạng từ',
    level: 'basic',
    knowledgeTag: 'word-forms',
    introduction: 'Nhận biết đúng vị trí và chức năng của Danh từ (N), Tính từ (Adj) và Trạng từ (Adv) giúp làm tốt bài tập Word Form và viết câu chuẩn.',
    theory: 'Danh từ chỉ sự vật/khái niệm; Tính từ bổ nghĩa cho danh từ hoặc đứng sau linking verbs; Trạng từ bổ nghĩa cho động từ, tính từ hoặc cả câu.',
    formulas: [
      'Mạo từ (a/an/the) / Tính từ sở hữu + (Adj) + Noun',
      'Be / Seem / Become / Look / Feel + Adjective',
      'V + Adverb | Adverb + Adj | Adverb, S + V'
    ],
    usage: [
      'Đuôi danh từ phổ biến: -tion, -ment, -ness, -ity, -er/-or.',
      'Đuôi tính từ phổ biến: -ful, -less, -ive, -ous, -al, -able.',
      'Đuôi trạng từ phổ biến: Adj + -ly (trừ một số tính từ đuôi -ly như friendly, lovely).'
    ],
    recognitionSignals: ['Vị trí chỗ trống đứng sau mạo từ, giới từ, động từ nối hay động từ thường.'],
    examples: [
      { en: 'She gave a clear explanation. (Adj + N)', vi: 'Cô ấy đã đưa ra một lời giải thích rõ ràng.' },
      { en: 'He explained the rule clearly. (V + Adv)', vi: 'Anh ấy đã giải thích quy tắc một cách rõ ràng.' }
    ],
    commonMistakes: [
      'Dùng trạng từ sau linking verb (sai: She looks happily -> đúng: She looks happy).',
      'Nhầm "friendly" là trạng từ (friendly là tính từ; dạng trạng từ là "in a friendly way").'
    ],
    practiceExercises: [
      {
        id: 'gt-naa-1',
        question: 'The students listened ______ to the teacher’s instructions.',
        options: ['carefully', 'careful', 'care', 'carefulness'],
        answer: 'carefully',
        explanation: 'Bổ nghĩa cho động từ thường "listened" -> cần trạng từ "carefully".'
      }
    ],
    miniTest: [
      {
        id: 'mt-naa-1',
        question: 'Regular exercise is ______ for your mental health.',
        options: ['beneficial', 'benefit', 'beneficially', 'beneficiary'],
        answer: 'beneficial',
        explanation: 'Sau động từ to be "is" cần tính từ -> "beneficial".'
      }
    ],
    lessonSummary: 'Xác định từ loại cần điền dựa vào từ đứng trước và sau chỗ trống (quy tắc vị trí N-Adj-Adv).'
  },
  {
    id: 'prepositions-in-on-at',
    title: 'Prepositions: In, On, At',
    viTitle: 'Giới từ: In, On, At',
    level: 'basic',
    knowledgeTag: 'prepositions',
    introduction: 'In, On, At là 3 giới từ chỉ thời gian và địa điểm xuất hiện thường xuyên nhất trong giao tiếp và đề thi.',
    theory: 'Quy tắc hình phễu từ rộng đến hẹp: IN (lớn/rộng nhất) -> ON (trung bình/bề mặt/ngày) -> AT (điểm cụ thể/giờ chính xác).',
    formulas: [
      'Thời gian: IN (tháng, năm, mùa, buổi) | ON (thứ, ngày cụ thể) | AT (giờ, dịp lễ ngắn, at night)',
      'Địa điểm: IN (quốc gia, thành phố, không gian kín) | ON (bề mặt, tên đường, tầng) | AT (địa chỉ số nhà, điểm cụ thể)'
    ],
    usage: [
      'in 2026, in May, in the morning, in Vietnam.',
      'on Monday, on October 20th, on the table, on Le Loi Street.',
      'at 7:30 a.m., at noon, at school, at 12 Nguyen Trai Street.'
    ],
    recognitionSignals: ['Danh từ chỉ thời gian hoặc không gian ngay sau chỗ trống.'],
    examples: [
      { en: 'Our STEM club meets at 2 p.m. on Friday in Room 105.', vi: 'Câu lạc bộ STEM của chúng tôi họp lúc 2 giờ chiều thứ Sáu tại Phòng 105.' }
    ],
    commonMistakes: [
      'Dùng "in" cho ngày cụ thể (sai: in Monday -> đúng: on Monday).',
      'Dùng "at" với "morning/afternoon/evening" (đúng: in the morning, nhưng at night).'
    ],
    practiceExercises: [
      {
        id: 'gt-prep-1',
        question: 'The science competition will take place ______ November 15th.',
        options: ['on', 'in', 'at', 'by'],
        answer: 'on',
        explanation: 'Có ngày cụ thể (November 15th) -> dùng giới từ "on".'
      }
    ],
    miniTest: [
      {
        id: 'mt-prep-1',
        question: 'We usually review vocabulary ______ the morning before class.',
        options: ['in', 'on', 'at', 'for'],
        answer: 'in',
        explanation: 'Buổi trong ngày dùng "in the morning / afternoon / evening".'
      }
    ],
    lessonSummary: 'Nhớ tháp In (rộng: năm/tháng/buổi) - On (ngày/bề mặt) - At (giờ/điểm cụ thể).'
  },
  {
    id: 'there-is-there-are',
    title: 'There is / There are',
    viTitle: 'Cấu trúc There is / There are',
    level: 'basic',
    knowledgeTag: 'sentence-structure',
    introduction: 'Cấu trúc "There is / There are" dùng để giới thiệu sự tồn tại của người hoặc vật ở một nơi nào đó.',
    theory: 'Động từ to be chia theo danh từ đứng ngay sau nó (số ít/không đếm được dùng is; số nhiều dùng are).',
    formulas: [
      'There is + a/an + N(số ít) / N(không đếm được)',
      'There are + N(số nhiều)',
      'Phủ định: There isn’t / There aren’t | Nghi vấn: Is there / Are there...?'
    ],
    usage: ['Mô tả tranh, phòng học, số lượng dữ liệu hoặc các thành phần có trong một hệ thống.'],
    recognitionSignals: ['Danh từ theo sau "There..." ở dạng số ít, số nhiều hay không đếm được.'],
    examples: [
      { en: 'There is a new vocabulary module on the homepage.', vi: 'Có một phân hệ từ vựng mới trên trang chủ.' },
      { en: 'There are 14 grammar topics in this platform.', vi: 'Có 14 chuyên đề ngữ pháp trong nền tảng này.' }
    ],
    commonMistakes: [
      'Dùng "have" thay cho "there is/are" (sai: In my class have 40 students -> đúng: There are 40 students in my class).'
    ],
    practiceExercises: [
      {
        id: 'gt-there-1',
        question: 'There ______ useful information in this analytics report.',
        options: ['is', 'are', 'were', 'have'],
        answer: 'is',
        explanation: '"Information" là danh từ không đếm được -> dùng "There is".'
      }
    ],
    miniTest: [
      {
        id: 'mt-there-1',
        question: '______ any grammar exercises left for Topic 3?',
        options: ['Are there', 'Is there', 'Have there', 'Do there'],
        answer: 'Are there',
        explanation: '"exercises" là danh từ số nhiều -> câu hỏi dùng "Are there".'
      }
    ],
    lessonSummary: 'Không dùng "have" đầu câu để chỉ sự tồn tại; luôn chia is/are theo danh từ thật phía sau.'
  },
  {
    id: 'conjunctions',
    title: 'Conjunctions',
    viTitle: 'Liên từ (Conjunctions)',
    level: 'basic',
    knowledgeTag: 'conjunctions',
    introduction: 'Liên từ giúp kết nối các từ, cụm từ hoặc mệnh đề để câu văn mạch lạc và logic hơn.',
    theory: 'Gồm 3 nhóm chính: Liên từ kết hợp (FANBOYS: for, and, nor, but, or, yet, so), Liên từ phụ thuộc (because, although, when, if...), và Liên từ tương quan (both...and, either...or).',
    formulas: [
      'Although / Though / Even though + S + V, S + V',
      'Despite / In spite of + Noun / V-ing, S + V',
      'Because + S + V | Because of + Noun / V-ing'
    ],
    usage: [
      'Chỉ nguyên nhân: because, since, as.',
      'Chỉ sự tương phản: but, although, however, despite.',
      'Chỉ kết quả: so, therefore.'
    ],
    recognitionSignals: ['Quan hệ nghĩa giữa hai vế câu (nguyên nhân-kết quả hay nhượng bộ-tương phản) và cấu trúc sau liên từ (mệnh đề hay cụm danh từ).'],
    examples: [
      { en: 'Although the test was challenging, she got a high score.', vi: 'Mặc dù bài kiểm tra khó, cô ấy vẫn đạt điểm cao.' },
      { en: 'Because of the rain, we stayed indoors.', vi: 'Vì trời mưa, chúng tôi đã ở trong nhà.' }
    ],
    commonMistakes: [
      'Dùng cả "Although" và "but" trong cùng một câu (sai: Although he was tired, but he studied -> bỏ "but").',
      'Dùng mệnh đề sau "Despite / Because of".'
    ],
    practiceExercises: [
      {
        id: 'gt-conj-1',
        question: '______ he practiced every day, his pronunciation improved quickly.',
        options: ['Because', 'Because of', 'Although', 'Despite'],
        answer: 'Because',
        explanation: 'Hai vế có quan hệ nguyên nhân - kết quả và phía sau là một mệnh đề (S + V) -> dùng "Because".'
      }
    ],
    miniTest: [
      {
        id: 'mt-conj-1',
        question: '______ the heavy traffic, they arrived at school on time.',
        options: ['Despite', 'Although', 'Because', 'However'],
        answer: 'Despite',
        explanation: '"the heavy traffic" là cụm danh từ và mang nghĩa tương phản -> dùng "Despite".'
      }
    ],
    lessonSummary: 'Luôn kiểm tra 2 bước: (1) Nghĩa logic giữa 2 vế, (2) Phía sau là mệnh đề (S+V) hay cụm danh từ/V-ing.'
  },
  {
    id: 'ving-and-tov',
    title: 'V-ing and To V',
    viTitle: 'Danh động từ (V-ing) và Động từ nguyên mẫu (To V)',
    level: 'basic',
    knowledgeTag: 'verb-patterns',
    introduction: 'Khi hai động từ đứng cạnh nhau, động từ thứ hai phải chia ở dạng V-ing, To V hoặc V-bare tùy thuộc vào động từ đứng trước.',
    theory: 'Một số động từ chỉ đi với V-ing (enjoy, avoid, finish, suggest), một số đi với To V (decide, want, hope, plan), và một số thay đổi nghĩa khi đổi dạng (remember, stop, try).',
    formulas: [
      'enjoy / avoid / finish / mind / suggest / practice + V-ing',
      'decide / plan / hope / want / promise / agree + To V',
      'Giới từ (in, on, at, about, of, without...) + V-ing'
    ],
    usage: [
      'stop + V-ing: dừng hẳn việc đang làm | stop + To V: dừng lại để làm việc khác.',
      'remember + V-ing: nhớ đã làm | remember + To V: nhớ phải làm.'
    ],
    recognitionSignals: ['Động từ hoặc giới từ đứng ngay trước chỗ trống.'],
    examples: [
      { en: 'She enjoys solving grammar puzzles online.', vi: 'Cô ấy thích giải các câu đố ngữ pháp trực tuyến.' },
      { en: 'Don’t forget to save your test results.', vi: 'Đừng quên lưu kết quả bài kiểm tra của bạn.' }
    ],
    commonMistakes: [
      'Quên dùng V-ing sau cụm "look forward to" (đây là giới từ "to", nên phải là: look forward to hearing from you).'
    ],
    practiceExercises: [
      {
        id: 'gt-vt-1',
        question: 'My teacher suggested ______ more reading passages every week.',
        options: ['practicing', 'to practice', 'practice', 'practiced'],
        answer: 'practicing',
        explanation: 'Cấu trúc "suggest + V-ing" (gợi ý làm gì).'
      }
    ],
    miniTest: [
      {
        id: 'mt-vt-1',
        question: 'He stopped ______ a break after studying for two hours.',
        options: ['to take', 'taking', 'take', 'taken'],
        answer: 'to take',
        explanation: 'Dừng việc học để nghỉ giải lao (chỉ mục đích) -> "stop to take".'
      }
    ],
    lessonSummary: 'Ghi nhớ nhóm động từ theo sau bởi V-ing, nhóm theo sau bởi To V và các trường hợp đặc biệt đổi nghĩa.'
  },
  {
    id: 'modal-verbs',
    title: 'Modal Verbs',
    viTitle: 'Động từ khuyết thiếu',
    level: 'basic',
    knowledgeTag: 'modals',
    introduction: 'Modal Verbs (can, could, may, might, must, have to, should, ought to) diễn đạt khả năng, sự cho phép, nghĩa vụ hoặc lời khuyên.',
    theory: 'Modal verbs không chia theo ngôi (không thêm -s), không cần trợ động từ khi phủ định/nghi vấn, và luôn theo sau bởi động từ nguyên mẫu không "to" (V-bare).',
    formulas: [
      'S + Modal + V-bare',
      'S + Modal + not + V-bare',
      'Modal + S + V-bare?'
    ],
    usage: [
      'Must: bắt buộc chủ quan / suy đoán chắc chắn | Have to: bắt buộc do nội quy/hoàn cảnh.',
      'Mustn’t: cấm đoán | Don’t have to: không cần thiết.',
      'Should / Ought to: lời khuyên.'
    ],
    recognitionSignals: ['Ngữ cảnh về lời khuyên, quy định, khả năng hoặc sự cấm đoán.'],
    examples: [
      { en: 'Students should review their weak topics regularly.', vi: 'Học sinh nên ôn tập các chuyên đề còn yếu thường xuyên.' },
      { en: 'You mustn’t share your API key publicly.', vi: 'Bạn không được phép chia sẻ API key ra bên ngoài.' }
    ],
    commonMistakes: [
      'Thêm "to" sau modal verb (sai: You should to study -> đúng: You should study).',
      'Nhầm "mustn’t" (cấm) với "don’t have to" (không cần).'
    ],
    practiceExercises: [
      {
        id: 'gt-mod-1',
        question: 'Tomorrow is Sunday, so we ______ wake up early for school.',
        options: ['don’t have to', 'mustn’t', 'can’t', 'shouldn’t'],
        answer: 'don’t have to',
        explanation: 'Ngày mai là Chủ nhật nên không cần thiết phải dậy sớm -> "don’t have to" (không phải cấm đoán).'
      }
    ],
    miniTest: [
      {
        id: 'mt-mod-1',
        question: 'You ______ wear a helmet when riding an electric bike.',
        options: ['must', 'might', 'could', 'would'],
        answer: 'must',
        explanation: 'Quy định bắt buộc đảm bảo an toàn giao thông -> "must".'
      }
    ],
    lessonSummary: 'Sau Modal Verb luôn là V-bare; phân biệt kỹ mustn’t (cấm) và don’t have to (không cần).'
  },
  {
    id: 'passive-voice',
    title: 'Passive Voice',
    viTitle: 'Câu bị động',
    level: 'basic',
    knowledgeTag: 'passive-voice',
    introduction: 'Câu bị động nhấn mạnh vào đối tượng chịu tác động của hành động hơn là người thực hiện hành động.',
    theory: 'Chuyển tân ngữ của câu chủ động lên làm chủ ngữ, động từ chuyển thành dạng "be + V3/V-ed" (be chia theo thì của câu gốc).',
    formulas: [
      'Cấu trúc chung: S + be + V3/V-ed + (by O)',
      'Hiện tại đơn: am/is/are + V3/V-ed',
      'Quá khứ đơn: was/were + V3/V-ed',
      'Hiện tại hoàn thành: have/has been + V3/V-ed',
      'Modal verbs: Modal + be + V3/V-ed'
    ],
    usage: ['Dùng khi không biết rõ người làm, người làm không quan trọng, hoặc trong văn phong khoa học/kỹ thuật.'],
    recognitionSignals: ['Chủ ngữ là vật/khái niệm không tự thực hiện được hành động, hoặc có "by + tác nhân".'],
    examples: [
      { en: 'The quiz is graded automatically by the system.', vi: 'Bài kiểm tra được chấm điểm tự động bởi hệ thống.' },
      { en: 'This bridge was built in 2015.', vi: 'Cây cầu này đã được xây dựng vào năm 2015.' }
    ],
    commonMistakes: [
      'Quên động từ "be" hoặc chia sai V3/V-ed (sai: The data analyzed -> đúng: The data was analyzed).'
    ],
    practiceExercises: [
      {
        id: 'gt-pas-1',
        question: 'Many trees ______ in our schoolyard every spring.',
        options: ['are planted', 'plant', 'planted', 'are planting'],
        answer: 'are planted',
        explanation: 'Chủ ngữ "Many trees" chịu tác động của hành động trồng và có "every spring" -> bị động hiện tại đơn: "are planted".'
      }
    ],
    miniTest: [
      {
        id: 'mt-pas-1',
        question: 'The final report must ______ before Friday.',
        options: ['be submitted', 'submit', 'submitted', 'be submitting'],
        answer: 'be submitted',
        explanation: 'Bị động với động từ khuyết thiếu: must + be + V3/V-ed.'
      }
    ],
    lessonSummary: 'Công thức bất biến của bị động là BE + V3/V-ed; chỉ cần chia "BE" đúng theo thì của câu.'
  },
  {
    id: 'relative-clauses',
    title: 'Relative Clauses',
    viTitle: 'Mệnh đề quan hệ',
    level: 'basic',
    knowledgeTag: 'relative-clauses',
    introduction: 'Mệnh đề quan hệ (bắt đầu bằng who, whom, which, that, whose, where, when) dùng để bổ sung thông tin cho danh từ đứng trước.',
    theory: 'Có 2 loại: Mệnh đề quan hệ xác định (không có dấu phẩy) và Mệnh đề quan hệ không xác định (có dấu phẩy, không dùng "that").',
    formulas: [
      'N (người) + who/that + V ...',
      'N (người) + whom/who/that + S + V ...',
      'N (vật) + which/that + (S) + V ...',
      'N + whose + N + V ... (chỉ sở hữu)'
    ],
    usage: ['Nối hai câu đơn có chung đối tượng thành một câu phức súc tích.'],
    recognitionSignals: ['Danh từ đứng trước là người, vật, nơi chốn hay sở hữu; có dấu phẩy hay không.'],
    examples: [
      { en: 'The student who won the STEM prize is in Grade 10.', vi: 'Học sinh người mà đã giành giải thưởng STEM đang học lớp 10.' },
      { en: 'STEM ENGLISH, which tracks learning analytics, helps students self-study.', vi: 'STEM ENGLISH, nền tảng theo dõi phân tích học tập, giúp học sinh tự học.' }
    ],
    commonMistakes: [
      'Dùng "that" sau dấu phẩy (sai: Ha Noi, that is the capital... -> đúng: Ha Noi, which is the capital...).',
      'Lặp lại đại từ tân ngữ cuối mệnh đề quan hệ (sai: the book which I bought it).'
    ],
    practiceExercises: [
      {
        id: 'gt-rel-1',
        question: 'The dictionary ______ you recommended is very helpful.',
        options: ['which', 'who', 'whose', 'where'],
        answer: 'which',
        explanation: '"The dictionary" là danh từ chỉ vật -> dùng "which" (hoặc "that").'
      }
    ],
    miniTest: [
      {
        id: 'mt-rel-1',
        question: 'That is the scientist ______ research inspired our project.',
        options: ['whose', 'who', 'which', 'whom'],
        answer: 'whose',
        explanation: 'Phía sau là danh từ "research" thuộc sở hữu của "the scientist" -> dùng "whose".'
      }
    ],
    lessonSummary: 'Không dùng "that" sau dấu phẩy và sau giới từ; kiểm tra chức năng chủ ngữ/tân ngữ/sở hữu để chọn đại từ đúng.'
  },
  {
    id: 'reported-speech',
    title: 'Reported Speech',
    viTitle: 'Câu tường thuật',
    level: 'basic',
    knowledgeTag: 'reported-speech',
    introduction: 'Câu tường thuật (Indirect Speech) dùng để thuật lại lời nói của người khác mà không trích dẫn nguyên văn.',
    theory: 'Khi động từ tường thuật ở quá khứ (said, told, asked), cần thực hiện 3 bước: (1) Đổi đại từ nhân xưng/sở hữu, (2) Lùi thì động từ 1 bậc, (3) Đổi trạng từ thời gian/nơi chốn.',
    formulas: [
      'Câu trần thuật: S + said (that) / told O (that) + S + V(lùi thì)',
      'Câu hỏi Yes/No: S + asked (O) + if/whether + S + V(lùi thì)',
      'Câu hỏi WH-: S + asked (O) + WH-word + S + V(lùi thì)'
    ],
    usage: ['Lùi thì: Hiện tại đơn -> Quá khứ đơn; Hiện tại tiếp diễn -> Quá khứ tiếp diễn; Will -> Would; Can -> Could; Today -> That day; Tomorrow -> The next day.'],
    recognitionSignals: ['Động từ tường thuật (said, told, asked) ở quá khứ và không còn dấu ngoặc kép.'],
    examples: [
      { en: 'She said, "I am studying grammar." -> She said she was studying grammar.', vi: 'Cô ấy nói rằng cô ấy đang học ngữ pháp.' }
    ],
    commonMistakes: [
      'Vẫn giữ trật tự đảo ngữ trong câu hỏi tường thuật (sai: He asked where did I live -> đúng: He asked where I lived).'
    ],
    practiceExercises: [
      {
        id: 'gt-rep-1',
        question: 'Nam said that he ______ his English test the next day.',
        options: ['would take', 'will take', 'takes', 'is taking'],
        answer: 'would take',
        explanation: 'Lùi thì từ "will take" -> "would take" và đổi "tomorrow" -> "the next day".'
      }
    ],
    miniTest: [
      {
        id: 'mt-rep-1',
        question: 'The teacher asked me ______ I understood the lesson.',
        options: ['whether', 'what', 'which', 'that'],
        answer: 'whether',
        explanation: 'Tường thuật câu hỏi Yes/No dùng "if" hoặc "whether".'
      }
    ],
    lessonSummary: 'Nhớ quy tắc 3 đổi (ngôi - thì - trạng từ) và không đảo ngữ trong câu hỏi tường thuật.'
  },
  {
    id: 'comparisons',
    title: 'Comparisons',
    viTitle: 'Các dạng so sánh',
    level: 'basic',
    knowledgeTag: 'comparisons',
    introduction: 'Cấu trúc so sánh dùng để đối chiếu mức độ, tính chất giữa hai hay nhiều đối tượng.',
    theory: 'Có 3 cấp độ cơ bản: So sánh bằng (as...as), So sánh hơn (-er / more...than), và So sánh nhất (the -est / the most...). Phân biệt tính từ/trạng từ ngắn (1 âm tiết) và dài (2+ âm tiết).',
    formulas: [
      'So sánh bằng: S1 + V + as + Adj/Adv + as + S2',
      'So sánh hơn: Adj-ngắn + -er + than | more + Adj-dài + than',
      'So sánh nhất: the + Adj-ngắn + -est | the most + Adj-dài'
    ],
    usage: ['Bất quy tắc: good/well -> better -> best; bad/badly -> worse -> worst; far -> farther/further -> farthest/furthest.'],
    recognitionSignals: ['Từ khóa "than", "as...as", "the ... in/of".'],
    examples: [
      { en: 'Adaptive learning is more effective than random practice.', vi: 'Học tập thích ứng hiệu quả hơn việc luyện tập ngẫu nhiên.' },
      { en: 'This is the most comprehensive module in the app.', vi: 'Đây là phân hệ toàn diện nhất trong ứng dụng.' }
    ],
    commonMistakes: [
      'Dùng cả "more" và đuôi "-er" (sai: more faster -> đúng: faster).'
    ],
    practiceExercises: [
      {
        id: 'gt-comp-1',
        question: 'Today’s quiz is ______ than yesterday’s.',
        options: ['easier', 'more easy', 'easiest', 'as easy'],
        answer: 'easier',
        explanation: 'Tính từ 2 âm tiết kết thúc bằng "-y" (easy) được coi là tính từ ngắn -> "easier than".'
      }
    ],
    miniTest: [
      {
        id: 'mt-comp-1',
        question: 'He speaks English as ______ as a native speaker.',
        options: ['fluently', 'fluent', 'more fluently', 'most fluently'],
        answer: 'fluently',
        explanation: 'Bổ nghĩa cho động từ "speaks" trong so sánh bằng -> dùng trạng từ "fluently".'
      }
    ],
    lessonSummary: 'Xác định đúng loại từ (Adj hay Adv) và độ dài (ngắn hay dài) trước khi chia dạng so sánh.'
  },
  {
    id: 'conditional-sentences',
    title: 'Conditional Sentences',
    viTitle: 'Câu điều kiện (Loại 1, 2, 3)',
    level: 'intermediate',
    knowledgeTag: 'conditionals',
    introduction: 'Câu điều kiện gồm mệnh đề điều kiện (If-clause) và mệnh đề chính (Main clause) để diễn tả giả thiết và kết quả.',
    theory: 'Loại 1: có thật ở hiện tại/tương lai. Loại 2: không có thật ở hiện tại. Loại 3: không có thật trong quá khứ.',
    formulas: [
      'Type 1: If + S + V(hiện tại đơn), S + will/can/may + V-bare',
      'Type 2: If + S + V2/V-ed (be -> were), S + would/could + V-bare',
      'Type 3: If + S + had + V3/V-ed, S + would/could + have + V3/V-ed'
    ],
    usage: [
      'Dùng "Unless = If ... not" (Trừ khi).',
      'Trong điều kiện loại 2, "were" được dùng cho tất cả các ngôi trong văn phong chuẩn.'
    ],
    recognitionSignals: ['Chia động từ ở một vế để suy ra loại điều kiện của vế còn lại.'],
    examples: [
      { en: 'If you practice 15 minutes daily, your vocabulary will grow steadily.', vi: 'Nếu bạn luyện tập 15 phút mỗi ngày, vốn từ vựng của bạn sẽ tăng đều đặn. (Loại 1)' },
      { en: 'If I were you, I would take the Placement Test first.', vi: 'Nếu tôi là bạn, tôi sẽ làm bài kiểm tra đầu vào trước. (Loại 2)' }
    ],
    commonMistakes: [
      'Dùng "will/would" trong mệnh đề If (sai: If it will rain -> đúng: If it rains).'
    ],
    practiceExercises: [
      {
        id: 'gt-cond-1',
        question: 'If she ______ harder last semester, she would have passed the exam easily.',
        options: ['had studied', 'studied', 'studies', 'would study'],
        answer: 'had studied',
        explanation: 'Mệnh đề chính dùng "would have passed" (Loại 3) -> mệnh đề If dùng Quá khứ hoàn thành "had studied".'
      }
    ],
    miniTest: [
      {
        id: 'mt-cond-1',
        question: 'If we use solar energy, we ______ reduce carbon emissions.',
        options: ['will', 'would', 'would have', 'had'],
        answer: 'will',
        explanation: 'Mệnh đề If ở Hiện tại đơn ("use") -> điều kiện loại 1 dùng "will".'
      }
    ],
    lessonSummary: 'Không bao giờ chia "will/would" trong mệnh đề If; đối chiếu cặp thì chuẩn của Loại 1, 2 và 3.'
  }
];

export const GRAMMAR_EXERCISES = [
  // Multiple Choice
  {
    id: 'g-mc-1',
    level: 'beginner',
    topic: 'english-tenses',
    knowledgeTag: 'tenses',
    exerciseType: 'multiple-choice',
    prompt: 'By the time we arrived at the lab, the experiment ______.',
    options: ['had already started', 'already started', 'has already started', 'is starting'],
    answer: 'had already started',
    explanation: 'Hành động xảy ra trước một hành động khác trong quá khứ ("arrived") -> dùng Quá khứ hoàn thành (had + V3).'
  },
  {
    id: 'g-mc-2',
    level: 'beginner',
    topic: 'prepositions-in-on-at',
    knowledgeTag: 'prepositions',
    exerciseType: 'multiple-choice',
    prompt: 'The provincial STEM exhibition opens ______ 8:00 a.m. ______ Saturday.',
    options: ['at / on', 'on / in', 'in / at', 'at / in'],
    answer: 'at / on',
    explanation: 'Giờ cụ thể dùng "at" (at 8:00 a.m.), thứ trong tuần dùng "on" (on Saturday).'
  },
  {
    id: 'g-mc-3',
    level: 'intermediate',
    topic: 'passive-voice',
    knowledgeTag: 'passive-voice',
    exerciseType: 'multiple-choice',
    prompt: 'A new adaptive algorithm ______ by the student team last month.',
    options: ['was developed', 'developed', 'has developed', 'is developed'],
    answer: 'was developed',
    explanation: 'Chủ ngữ "A new adaptive algorithm" là vật và có "last month" -> bị động Quá khứ đơn: "was developed".'
  },
  // Fill in the Blanks
  {
    id: 'g-fib-1',
    level: 'beginner',
    topic: 'conjunctions',
    knowledgeTag: 'conjunctions',
    exerciseType: 'fill-in-blanks',
    prompt: 'Điền liên từ phù hợp: "______ the heavy rain, the students attended the science workshop."',
    options: ['In spite of', 'Although', 'Because', 'So'],
    answer: 'In spite of',
    explanation: '"the heavy rain" là cụm danh từ và mang nghĩa tương phản -> dùng "In spite of" (hoặc "Despite").'
  },
  {
    id: 'g-fib-2',
    level: 'intermediate',
    topic: 'relative-clauses',
    knowledgeTag: 'relative-clauses',
    exerciseType: 'fill-in-blanks',
    prompt: 'Điền đại từ quan hệ: "The platform ______ helps students detect knowledge gaps is called STEM ENGLISH."',
    options: ['which', 'who', 'whose', 'whom'],
    answer: 'which',
    explanation: '"The platform" là danh từ chỉ vật đóng vai trò chủ ngữ -> dùng "which" (hoặc "that").'
  },
  // Verb Conjugation
  {
    id: 'g-vc-1',
    level: 'intermediate',
    topic: 'ving-and-tov',
    knowledgeTag: 'verb-patterns',
    exerciseType: 'verb-conjugation',
    prompt: 'Chia động từ trong ngoặc: "We look forward to ______ (receive) feedback from the judges."',
    options: ['receiving', 'receive', 'to receive', 'received'],
    answer: 'receiving',
    explanation: 'Trong cụm "look forward to", "to" là giới từ nên động từ theo sau phải ở dạng V-ing -> "receiving".'
  },
  {
    id: 'g-vc-2',
    level: 'advanced',
    topic: 'conditional-sentences',
    knowledgeTag: 'conditionals',
    exerciseType: 'verb-conjugation',
    prompt: 'Chia động từ: "If I ______ (have) enough data yesterday, I would have run the prediction model."',
    options: ['had had', 'had', 'have had', 'would have'],
    answer: 'had had',
    explanation: 'Câu điều kiện loại 3 (có "yesterday" và "would have run") -> mệnh đề If dùng Past Perfect: "had had".'
  },
  // Sentence Arrangement
  {
    id: 'g-sa-1',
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
    explanation: 'Cấu trúc câu hỏi WH- với modal verb: WH-word (How) + Modal (can) + S (students) + V-bare (improve) + O (their English)?'
  },
  // Error Correction
  {
    id: 'g-ec-1',
    level: 'intermediate',
    topic: 'reported-speech',
    knowledgeTag: 'reported-speech',
    exerciseType: 'error-correction',
    prompt: 'Tìm và sửa lỗi sai trong câu: "She asked me where did I buy that English book."',
    options: [
      'Sửa "did I buy" thành "I bought"',
      'Sửa "asked me" thành "told me"',
      'Sửa "where" thành "that"',
      'Sửa "that" thành "this"'
    ],
    answer: 'Sửa "did I buy" thành "I bought"',
    explanation: 'Trong câu hỏi tường thuật, không đảo trợ động từ "did" lên trước chủ ngữ -> "where I bought" (hoặc "where I had bought").'
  },
  {
    id: 'g-ec-2',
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
    explanation: 'Dạng so sánh hơn của tính từ bất quy tắc "good" là "better" (không dùng "gooder").'
  },
  // Sentence Completion
  {
    id: 'g-sc-1',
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
  // Grammar Identification
  {
    id: 'g-gi-1',
    level: 'intermediate',
    topic: 'relative-clauses',
    knowledgeTag: 'relative-clauses',
    exerciseType: 'grammar-identification',
    prompt: 'Xác định loại mệnh đề trong câu: "Marie Curie, who discovered polonium and radium, won two Nobel Prizes."',
    options: [
      'Non-defining relative clause (Mệnh đề quan hệ không xác định)',
      'Defining relative clause (Mệnh đề quan hệ xác định)',
      'Adverbial clause of condition (Mệnh đề trạng ngữ chỉ điều kiện)',
      'Reported question (Câu hỏi tường thuật)'
    ],
    answer: 'Non-defining relative clause (Mệnh đề quan hệ không xác định)',
    explanation: 'Mệnh đề được tách bởi 2 dấu phẩy và bổ nghĩa cho danh từ riêng "Marie Curie" -> mệnh đề quan hệ không xác định.'
  }
];

