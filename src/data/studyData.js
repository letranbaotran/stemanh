// Complete Study System: BASIC (4 Modules) & ADVANCED (4 Modules)
// Advanced lessons genuinely expand upon Basic concepts (inversion, mixed conditionals, reporting verbs, impersonal passive, etc.)

function makeLesson({
  id,
  track,
  moduleId,
  moduleTitle,
  title,
  viTitle,
  topic,
  tags,
  introduction,
  objectives,
  theory,
  examples,
  commonMistakes,
  practice,
  miniTest,
  summary
}) {
  return {
    id,
    track,
    moduleId,
    moduleTitle,
    title,
    viTitle,
    topic,
    tags,
    introduction,
    objectives,
    theory,
    examples,
    commonMistakes,
    practice,
    miniTest,
    summary
  };
}

export const STUDY_MODULES = [
  // ==================== BASIC TRACK ====================
  {
    id: 'basic-m1',
    track: 'basic',
    title: 'MODULE 1: BASIC TENSES',
    description: '6 thì nền tảng quan trọng nhất trong giao tiếp và đề thi THPT.',
    lessons: [
      makeLesson({
        id: 'b-present-simple',
        track: 'basic',
        moduleId: 'basic-m1',
        moduleTitle: 'MODULE 1: BASIC TENSES',
        title: 'Present Simple',
        viTitle: 'Thì Hiện tại đơn',
        topic: 'english-tenses',
        tags: ['tenses', 'present-simple'],
        introduction: 'Thì Hiện tại đơn diễn tả thói quen hàng ngày, chân lý khoa học và lịch trình cố định.',
        objectives: ['Nắm vững cấu trúc với To Be và Động từ thường', 'Chia đúng đuôi -s/-es với ngôi thứ 3 số ít', 'Nhận diện qua trạng từ tần suất'],
        theory: 'Khẳng định: S + V(s/es) | S + am/is/are. Phủ định: S + don’t/doesn’t + V-bare. Nghi vấn: Do/Does + S + V-bare? Thêm -es với động từ kết thúc bằng o, s, x, ch, sh, z.',
        examples: [
          { en: 'The Earth revolves around the Sun.', vi: 'Trái Đất quay quanh Mặt Trời.' },
          { en: 'She studies English for 30 minutes every evening.', vi: 'Cô ấy học tiếng Anh 30 phút mỗi tối.' }
        ],
        commonMistakes: ['Quên thêm -s/-es khi chủ ngữ là he/she/it hoặc danh từ số ít.', 'Chia động từ sau doesn’t (sai: doesn’t goes).'],
        practice: [
          { id: 'bp1', question: 'Water ______ at 0°C.', options: ['freezes', 'freeze', 'is freezing', 'froze'], answer: 'freezes', explanation: 'Chân lý khoa học + chủ ngữ số ít "Water" -> freezes.' },
          { id: 'bp2', question: '______ your brother like science?', options: ['Does', 'Do', 'Is', 'Are'], answer: 'Does', explanation: 'Động từ thường "like" với chủ ngữ ngôi 3 số ít "your brother" -> Does.' }
        ],
        miniTest: [
          { id: 'bm1', question: 'The school library ______ at 7:00 a.m. every weekday.', options: ['opens', 'open', 'is opening', 'opened'], answer: 'opens', explanation: 'Lịch trình cố định hàng ngày -> Present Simple (opens).' }
        ],
        summary: 'Present Simple = thói quen + sự thật + lịch trình; luôn chú ý ngôi thứ 3 số ít.'
      }),
      makeLesson({
        id: 'b-present-continuous',
        track: 'basic',
        moduleId: 'basic-m1',
        moduleTitle: 'MODULE 1: BASIC TENSES',
        title: 'Present Continuous',
        viTitle: 'Thì Hiện tại tiếp diễn',
        topic: 'english-tenses',
        tags: ['tenses', 'present-continuous'],
        introduction: 'Diễn tả hành động đang xảy ra ngay tại thời điểm nói hoặc xung quanh hiện tại.',
        objectives: ['Dùng đúng am/is/are + V-ing', 'Nhận biết các động từ trạng thái (stative verbs) không chia tiếp diễn'],
        theory: 'Công thức: S + am/is/are + V-ing. Dấu hiệu: now, right now, at the moment, Look!, Listen!. Lưu ý: know, like, understand, believe thường không dùng ở thì tiếp diễn.',
        examples: [
          { en: 'We are testing our new web application right now.', vi: 'Chúng tôi đang kiểm thử ứng dụng web mới ngay lúc này.' }
        ],
        commonMistakes: ['Quên động từ to be trước V-ing (sai: He working now).'],
        practice: [
          { id: 'bp3', question: 'Listen! Someone ______ the piano.', options: ['is playing', 'plays', 'played', 'play'], answer: 'is playing', explanation: 'Có "Listen!" -> hành động đang diễn ra -> is playing.' }
        ],
        miniTest: [
          { id: 'bm2', question: 'I ______ what you mean now.', options: ['understand', 'am understanding', 'understands', 'understood'], answer: 'understand', explanation: '"understand" là động từ chỉ nhận thức (stative verb), không chia tiếp diễn.' }
        ],
        summary: 'Present Continuous = am/is/are + V-ing; tránh dùng với động từ trạng thái.'
      }),
      makeLesson({
        id: 'b-past-simple',
        track: 'basic',
        moduleId: 'basic-m1',
        moduleTitle: 'MODULE 1: BASIC TENSES',
        title: 'Past Simple',
        viTitle: 'Thì Quá khứ đơn',
        topic: 'english-tenses',
        tags: ['tenses', 'past-simple'],
        introduction: 'Diễn tả hành động đã xảy ra và kết thúc hoàn toàn tại một thời điểm xác định trong quá khứ.',
        objectives: ['Phân biệt động từ có quy tắc (-ed) và bất quy tắc (V2)', 'Dùng đúng did / didn’t'],
        theory: 'S + V2/V-ed | S + was/were. Phủ định: S + didn’t + V-bare. Dấu hiệu: yesterday, last night, ... ago, in 2022.',
        examples: [
          { en: 'Alan Turing proposed the Turing Test in 1950.', vi: 'Alan Turing đã đề xuất Phép thử Turing vào năm 1950.' }
        ],
        commonMistakes: ['Giữ nguyên V2 sau didn’t (sai: didn’t went).'],
        practice: [
          { id: 'bp4', question: 'They ______ the science fair two days ago.', options: ['attended', 'attend', 'have attended', 'are attending'], answer: 'attended', explanation: 'Có "two days ago" -> Past Simple.' }
        ],
        miniTest: [
          { id: 'bm3', question: 'She ______ at the library yesterday afternoon.', options: ['was', 'were', 'is', 'has been'], answer: 'was', explanation: 'Chủ ngữ "She" + quá khứ "yesterday" -> was.' }
        ],
        summary: 'Past Simple dùng cho mốc thời gian quá khứ xác định; sau did/didn’t luôn là V-bare.'
      }),
      makeLesson({
        id: 'b-past-continuous',
        track: 'basic',
        moduleId: 'basic-m1',
        moduleTitle: 'MODULE 1: BASIC TENSES',
        title: 'Past Continuous',
        viTitle: 'Thì Quá khứ tiếp diễn',
        topic: 'english-tenses',
        tags: ['tenses', 'past-continuous'],
        introduction: 'Diễn tả hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ, hoặc hành động đang diễn ra thì có hành động khác xen vào.',
        objectives: ['Kết hợp chuẩn giữa Past Continuous (when/while) và Past Simple'],
        theory: 'S + was/were + V-ing. Hành động dài đang diễn ra: Past Continuous; hành động ngắn xen vào: Past Simple.',
        examples: [
          { en: 'I was coding when the power went out.', vi: 'Tôi đang lập trình thì mất điện.' }
        ],
        commonMistakes: ['Dùng "was" cho chủ ngữ "you/we/they".'],
        practice: [
          { id: 'bp5', question: 'At 8 p.m. last night, we ______ for the English quiz.', options: ['were revising', 'revised', 'revise', 'are revising'], answer: 'were revising', explanation: 'Thời điểm xác định trong quá khứ ("At 8 p.m. last night") -> Past Continuous.' }
        ],
        miniTest: [
          { id: 'bm4', question: 'While she ______ the report, her computer crashed.', options: ['was writing', 'wrote', 'writes', 'has written'], answer: 'was writing', explanation: 'Hành động đang diễn ra sau "While" -> was writing.' }
        ],
        summary: 'Past Continuous = was/were + V-ing cho hành động đang diễn ra tại điểm thời gian quá khứ.'
      }),
      makeLesson({
        id: 'b-future-simple',
        track: 'basic',
        moduleId: 'basic-m1',
        moduleTitle: 'MODULE 1: BASIC TENSES',
        title: 'Future Simple',
        viTitle: 'Thì Tương lai đơn',
        topic: 'english-tenses',
        tags: ['tenses', 'future-simple'],
        introduction: 'Diễn tả quyết định tức thời, dự đoán không có căn cứ chắc chắn, hoặc lời hứa.',
        objectives: ['Phân biệt will + V-bare và be going to + V-bare'],
        theory: 'S + will + V-bare. Phủ định: won’t + V-bare. Dùng với: think, believe, hope, tomorrow, next week.',
        examples: [
          { en: 'I think this STEM platform will help many Grade 10 students.', vi: 'Tôi nghĩ nền tảng STEM này sẽ giúp ích cho nhiều học sinh lớp 10.' }
        ],
        commonMistakes: ['Chia động từ sau will (sai: will helps).'],
        practice: [
          { id: 'bp6', question: 'I promise I ______ you with the grammar homework.', options: ['will help', 'help', 'helped', 'am helping'], answer: 'will help', explanation: 'Lời hứa ("promise") -> Future Simple (will help).' }
        ],
        miniTest: [
          { id: 'bm5', question: 'We ______ probably launch the updated version next Monday.', options: ['will', 'are', 'were', 'did'], answer: 'will', explanation: 'Có "probably" + "next Monday" -> will.' }
        ],
        summary: 'Future Simple (will + V-bare) dùng cho dự đoán, lời hứa và quyết định ngay lúc nói.'
      }),
      makeLesson({
        id: 'b-present-perfect',
        track: 'basic',
        moduleId: 'basic-m1',
        moduleTitle: 'MODULE 1: BASIC TENSES',
        title: 'Present Perfect',
        viTitle: 'Thì Hiện tại hoàn thành',
        topic: 'english-tenses',
        tags: ['tenses', 'present-perfect'],
        introduction: 'Kết nối quá khứ với hiện tại: hành động bắt đầu trong quá khứ còn tiếp tục hoặc kết quả còn ảnh hưởng đến hiện tại.',
        objectives: ['Phân biệt since (+ mốc thời gian) và for (+ khoảng thời gian)', 'Phân biệt với Past Simple'],
        theory: 'S + have/has + V3/V-ed. Dấu hiệu: since, for, already, yet, just, ever, never, so far, recently.',
        examples: [
          { en: 'She has completed five lessons so far.', vi: 'Cho đến nay cô ấy đã hoàn thành 5 bài học.' }
        ],
        commonMistakes: ['Dùng "since" với khoảng thời gian (sai: since 3 years -> đúng: for 3 years).'],
        practice: [
          { id: 'bp7', question: 'Have you ______ visited a science museum?', options: ['ever', 'yesterday', 'ago', 'last'], answer: 'ever', explanation: 'Trong câu hỏi trải nghiệm với Present Perfect dùng "ever".' }
        ],
        miniTest: [
          { id: 'bm6', question: 'They ______ each other for ten years.', options: ['have known', 'knew', 'know', 'are knowing'], answer: 'have known', explanation: 'Có "for ten years" -> have known.' }
        ],
        summary: 'Present Perfect = have/has + V3/V-ed; nhớ cặp since (mốc) và for (khoảng).'
      }),
      makeLesson({
        id: 'b-present-perfect-continuous',
        track: 'basic',
        moduleId: 'basic-m1',
        moduleTitle: 'MODULE 1: BASIC TENSES',
        title: 'Present Perfect Continuous',
        viTitle: 'Thì Hiện tại hoàn thành tiếp diễn',
        topic: 'english-tenses',
        tags: ['tenses', 'present-perfect-continuous'],
        introduction: 'Nhấn mạnh tính liên tục của hành động bắt đầu trong quá khứ và vẫn đang kéo dài tới hiện tại.',
        objectives: ['Nắm công thức have/has + been + V-ing', 'Phân biệt với Present Perfect khi nhấn mạnh thời gian kéo dài'],
        theory: 'S + have/has + been + V-ing. Dấu hiệu: all morning, for hours, since + mốc thời gian, how long.',
        examples: [
          { en: 'I have been studying English for two hours.', vi: 'Tôi đã và đang học tiếng Anh liên tục được 2 tiếng rồi.' }
        ],
        commonMistakes: ['Quên "been" giữa have/has và V-ing.'],
        practice: [
          { id: 'bp-ppc1', question: 'She ______ been practicing piano all afternoon.', options: ['has', 'have', 'is', 'was'], answer: 'has', explanation: 'Chủ ngữ số ít "She" dùng "has been + V-ing".' }
        ],
        miniTest: [
          { id: 'bm-ppc1', question: 'How long have you ______ waiting for the bus?', options: ['been', 'being', 'be', 'are'], answer: 'been', explanation: 'Cấu trúc Present Perfect Continuous: have/has + S + been + V-ing.' }
        ],
        summary: 'Present Perfect Continuous = have/has + been + V-ing (nhấn mạnh quá trình liên tục).'
      }),
      makeLesson({
        id: 'b-past-perfect',
        track: 'basic',
        moduleId: 'basic-m1',
        moduleTitle: 'MODULE 1: BASIC TENSES',
        title: 'Past Perfect',
        viTitle: 'Thì Quá khứ hoàn thành',
        topic: 'english-tenses',
        tags: ['tenses', 'past-perfect'],
        introduction: 'Diễn tả hành động đã xảy ra và hoàn tất trước một hành động hoặc thời điểm khác trong quá khứ.',
        objectives: ['Dùng had + V3/V-ed cho hành động xảy ra trước', 'Phối hợp với Past Simple qua before, after, by the time'],
        theory: 'S + had + V3/V-ed. Dấu hiệu: before, after, by the time, already, until + mốc quá khứ.',
        examples: [
          { en: 'By the time we arrived, the class had already started.', vi: 'Lúc chúng tôi đến thì lớp học đã bắt đầu rồi.' }
        ],
        commonMistakes: ['Dùng Past Simple cho cả hai hành động khi cần phân biệt rõ thứ tự trước – sau.'],
        practice: [
          { id: 'bp-pp1', question: 'After he ______ his homework, he played English Dungeon.', options: ['had finished', 'finishes', 'is finishing', 'has finished'], answer: 'had finished', explanation: 'Hành động hoàn thành bài tập xảy ra trước "played" -> dùng Past Perfect (had finished).' }
        ],
        miniTest: [
          { id: 'bm-pp1', question: 'She told me she ______ that movie twice before.', options: ['had seen', 'saw', 'sees', 'has seen'], answer: 'had seen', explanation: 'Xảy ra trước thời điểm kể lại trong quá khứ -> had seen.' }
        ],
        summary: 'Past Perfect = had + V3/V-ed (xảy ra trước một mốc/hành động khác trong quá khứ).'
      }),
      makeLesson({
        id: 'b-past-perfect-continuous',
        track: 'basic',
        moduleId: 'basic-m1',
        moduleTitle: 'MODULE 1: BASIC TENSES',
        title: 'Past Perfect Continuous',
        viTitle: 'Thì Quá khứ hoàn thành tiếp diễn',
        topic: 'english-tenses',
        tags: ['tenses', 'past-perfect-continuous'],
        introduction: 'Nhấn mạnh quá trình kéo dài liên tục của một hành động trước khi hành động khác xảy ra trong quá khứ.',
        objectives: ['Nắm công thức had + been + V-ing', 'Diễn tả nguyên nhân của một kết quả trong quá khứ'],
        theory: 'S + had + been + V-ing. Dấu hiệu: for + khoảng thời gian + before/when + S + V2/ed.',
        examples: [
          { en: 'They had been working for three hours before they took a break.', vi: 'Họ đã làm việc liên tục 3 tiếng trước khi nghỉ giải lao.' }
        ],
        commonMistakes: ['Nhầm với Past Continuous (was/were V-ing) khi có khoảng thời gian kéo dài trước mốc quá khứ.'],
        practice: [
          { id: 'bp-papc1', question: 'He was tired because he ______ running for an hour.', options: ['had been', 'has been', 'was', 'is'], answer: 'had been', explanation: 'Nhấn mạnh hành động kéo dài trước một trạng thái quá khứ ("was tired") -> had been running.' }
        ],
        miniTest: [
          { id: 'bm-papc1', question: 'We had been ______ for twenty minutes when the train arrived.', options: ['waiting', 'waited', 'wait', 'waits'], answer: 'waiting', explanation: 'Sau "had been" là động từ V-ing -> waiting.' }
        ],
        summary: 'Past Perfect Continuous = had + been + V-ing.'
      }),
      makeLesson({
        id: 'b-future-continuous',
        track: 'basic',
        moduleId: 'basic-m1',
        moduleTitle: 'MODULE 1: BASIC TENSES',
        title: 'Future Continuous',
        viTitle: 'Thì Tương lai tiếp diễn',
        topic: 'english-tenses',
        tags: ['tenses', 'future-continuous'],
        introduction: 'Diễn tả hành động sẽ đang diễn ra tại một thời điểm xác định trong tương lai.',
        objectives: ['Nắm công thức will + be + V-ing', 'Nhận biết các mốc giờ tương lai: at 8 p.m. tomorrow, this time next week'],
        theory: 'S + will + be + V-ing. Dấu hiệu: at this time tomorrow, at 9 a.m. next Monday.',
        examples: [
          { en: 'At 8 p.m. tomorrow, we will be reviewing vocabulary together.', vi: 'Vào 8 giờ tối mai, chúng ta sẽ đang cùng nhau ôn từ vựng.' }
        ],
        commonMistakes: ['Quên "be" sau "will" (sai: will studying -> đúng: will be studying).'],
        practice: [
          { id: 'bp-fc1', question: 'This time next week, I ______ on the beach.', options: ['will be relaxing', 'will relax', 'relaxed', 'am relax'], answer: 'will be relaxing', explanation: 'Có mốc "This time next week" -> Future Continuous: will be relaxing.' }
        ],
        miniTest: [
          { id: 'bm-fc1', question: 'Don’t call at 7 p.m.; I ______ dinner with my family.', options: ['will be having', 'have', 'had', 'am have'], answer: 'will be having', explanation: 'Hành động đang diễn ra tại giờ cụ thể trong tương lai -> will be having.' }
        ],
        summary: 'Future Continuous = will + be + V-ing.'
      }),
      makeLesson({
        id: 'b-future-perfect',
        track: 'basic',
        moduleId: 'basic-m1',
        moduleTitle: 'MODULE 1: BASIC TENSES',
        title: 'Future Perfect',
        viTitle: 'Thì Tương lai hoàn thành',
        topic: 'english-tenses',
        tags: ['tenses', 'future-perfect'],
        introduction: 'Diễn tả hành động sẽ hoàn tất trước một thời điểm hoặc hành động khác trong tương lai.',
        objectives: ['Nắm công thức will + have + V3/V-ed', 'Dùng đúng với by + mốc thời gian tương lai'],
        theory: 'S + will + have + V3/V-ed. Dấu hiệu: by tomorrow, by next month, by the end of this year.',
        examples: [
          { en: 'By the end of this month, she will have learned 200 new words.', vi: 'Đến cuối tháng này, cô ấy sẽ học xong 200 từ mới.' }
        ],
        commonMistakes: ['Dùng "will has" với chủ ngữ số ít (sai -> luôn là "will have").'],
        practice: [
          { id: 'bp-fp1', question: 'By next Friday, our team ______ the STEM report.', options: ['will have finished', 'will finish', 'finished', 'finishes'], answer: 'will have finished', explanation: '"By next Friday" là dấu hiệu chuẩn của Future Perfect -> will have finished.' }
        ],
        miniTest: [
          { id: 'bm-fp1', question: 'By 2030, electric cars will ______ much more common.', options: ['have become', 'become', 'became', 'becoming'], answer: 'have become', explanation: 'Cấu trúc Future Perfect: will + have + V3 (become).' }
        ],
        summary: 'Future Perfect = will + have + V3/V-ed (hoàn tất trước mốc tương lai).'
      }),
      makeLesson({
        id: 'b-future-perfect-continuous',
        track: 'basic',
        moduleId: 'basic-m1',
        moduleTitle: 'MODULE 1: BASIC TENSES',
        title: 'Future Perfect Continuous',
        viTitle: 'Thì Tương lai hoàn thành tiếp diễn',
        topic: 'english-tenses',
        tags: ['tenses', 'future-perfect-continuous'],
        introduction: 'Nhấn mạnh khoảng thời gian một hành động đã diễn ra liên tục tính đến một mốc trong tương lai.',
        objectives: ['Nắm công thức will + have + been + V-ing', 'Kết hợp by + mốc tương lai với for + khoảng thời gian'],
        theory: 'S + will + have + been + V-ing. Dấu hiệu: by ... for + khoảng thời gian.',
        examples: [
          { en: 'By June, I will have been studying at this high school for three years.', vi: 'Tính đến tháng 6, tôi sẽ theo học ở trường THPT này được tròn 3 năm.' }
        ],
        commonMistakes: ['Thiếu "been" trước V-ing.'],
        practice: [
          { id: 'bp-fpc1', question: 'By 5 p.m., they will have ______ working for six hours.', options: ['been', 'be', 'being', 'was'], answer: 'been', explanation: 'Cấu trúc Future Perfect Continuous: will + have + been + V-ing.' }
        ],
        miniTest: [
          { id: 'bm-fpc1', question: 'Next month, she will have been ______ English here for five years.', options: ['teaching', 'taught', 'teach', 'teaches'], answer: 'teaching', explanation: 'Sau "will have been" dùng V-ing -> teaching.' }
        ],
        summary: 'Future Perfect Continuous = will + have + been + V-ing.'
      })
    ]
  },
  {
    id: 'basic-m2',
    track: 'basic',
    title: 'MODULE 2: SENTENCE STRUCTURE',
    description: 'Cấu trúc câu cơ bản, từ loại cốt lõi, giới từ và câu hỏi.',
    lessons: [
      makeLesson({
        id: 'b-sentence-structure',
        track: 'basic',
        moduleId: 'basic-m2',
        moduleTitle: 'MODULE 2: SENTENCE STRUCTURE',
        title: 'Basic Sentence Structure',
        viTitle: 'Cấu trúc câu cơ bản (S-V-O)',
        topic: 'there-is-there-are',
        tags: ['sentence-structure'],
        introduction: 'Mọi câu tiếng Anh chuẩn đều tuân theo trật tự Chủ ngữ (S) + Động từ (V) + Tân ngữ/Bổ ngữ (O/C).',
        objectives: ['Xác định đúng Subject, Verb, Object, Adverbial'],
        theory: '5 mẫu câu cơ bản: S+V, S+V+O, S+V+C, S+V+IO+DO, S+V+O+C.',
        examples: [{ en: 'Students (S) learn (V) English (O) online (Adv).', vi: 'Học sinh học tiếng Anh trực tuyến.' }],
        commonMistakes: ['Thiếu động từ chính trong câu (sai: My brother very tall -> đúng: My brother is very tall).'],
        practice: [{ id: 'bp8', question: 'Câu nào đúng trật tự S-V-O?', options: ['The team built a smart app.', 'Built the team a smart app.', 'A smart app built the team.', 'The team a smart app built.'], answer: 'The team built a smart app.', explanation: 'Chủ ngữ "The team" + Động từ "built" + Tân ngữ "a smart app".' }],
        miniTest: [{ id: 'bm7', question: 'Chọn thành phần còn thiếu: "Our school ______ modern labs."', options: ['has', 'with', 'having', 'to have'], answer: 'has', explanation: 'Câu cần một động từ chính chia theo chủ ngữ "Our school" -> has.' }],
        summary: 'Một câu hoàn chỉnh tối thiểu phải có Chủ ngữ và Động từ chia thì.'
      }),
      makeLesson({
        id: 'b-nouns-verbs-adj-adv',
        track: 'basic',
        moduleId: 'basic-m2',
        moduleTitle: 'MODULE 2: SENTENCE STRUCTURE',
        title: 'Nouns, Verbs, Adjectives & Adverbs',
        viTitle: 'Danh từ, Động từ, Tính từ & Trạng từ',
        topic: 'nouns-adj-adv',
        tags: ['word-forms'],
        introduction: 'Tổng hợp 4 từ loại chính tạo nên câu tiếng Anh hoàn chỉnh.',
        objectives: ['Phân biệt chức năng và vị trí của N, V, Adj, Adv'],
        theory: 'Noun làm S/O; Verb diễn tả hành động/trạng thái; Adj bổ nghĩa cho Noun; Adv bổ nghĩa cho V/Adj/câu.',
        examples: [{ en: 'Good (Adj) students (N) study (V) effectively (Adv).', vi: 'Học sinh giỏi học tập một cách hiệu quả.' }],
        commonMistakes: ['Dùng tính từ bổ nghĩa cho động từ thường (sai: run quick -> đúng: run quickly).'],
        practice: [{ id: 'bp9', question: 'The platform provides ______ feedback.', options: ['instant', 'instantly', 'instance', 'instancy'], answer: 'instant', explanation: 'Trước danh từ "feedback" cần tính từ -> instant.' }],
        miniTest: [{ id: 'bm8', question: 'The algorithm works ______.', options: ['efficiently', 'efficient', 'efficiency', 'efficiencies'], answer: 'efficiently', explanation: 'Bổ nghĩa cho động từ "works" -> trạng từ efficiently.' }],
        summary: 'Nắm chắc quy tắc vị trí để không nhầm lẫn giữa Adj và Adv.'
      }),
      makeLesson({
        id: 'b-prepositions-there-questions',
        track: 'basic',
        moduleId: 'basic-m2',
        moduleTitle: 'MODULE 2: SENTENCE STRUCTURE',
        title: 'Prepositions, There is/are & Questions',
        viTitle: 'Giới từ, There is/are & Câu hỏi Yes/No, WH-',
        topic: 'prepositions-in-on-at',
        tags: ['prepositions', 'questions', 'sentence-structure'],
        introduction: 'Kết hợp giới từ In/On/At, cấu trúc tồn tại There is/are và cách đặt câu hỏi chuẩn.',
        objectives: ['Dùng đúng in/on/at, there is/are, Yes/No và WH-questions'],
        theory: 'In (tháng/năm/buổi), On (ngày/thứ), At (giờ). There is + N(ít/không đếm được), There are + N(nhiều). Câu hỏi đảo trợ động từ lên trước S.',
        examples: [{ en: 'Are there any new lessons on Monday?', vi: 'Có bài học mới nào vào thứ Hai không?' }],
        commonMistakes: ['Dùng "in" trước thứ trong tuần (sai: in Monday -> đúng: on Monday).'],
        practice: [{ id: 'bp10', question: 'The workshop starts ______ 8:30 a.m.', options: ['at', 'on', 'in', 'to'], answer: 'at', explanation: 'Giờ chính xác dùng "at".' }],
        miniTest: [{ id: 'bm9', question: '______ do you prefer: vocabulary or grammar?', options: ['Which', 'Who', 'Where', 'When'], answer: 'Which', explanation: 'Hỏi lựa chọn giữa 2 phương án cụ thể -> Which.' }],
        summary: 'Áp dụng tháp In-On-At và quy tắc đảo trợ động từ khi đặt câu hỏi.'
      })
    ]
  },
  {
    id: 'basic-m3',
    track: 'basic',
    title: 'MODULE 3: BASIC GRAMMAR',
    description: 'Modal Verbs, Conjunctions, Verb Patterns, Passive, Relative, Reported, Comparisons & 1st Conditional.',
    lessons: [
      makeLesson({
        id: 'b-modals-conjunctions-patterns',
        track: 'basic',
        moduleId: 'basic-m3',
        moduleTitle: 'MODULE 3: BASIC GRAMMAR',
        title: 'Modal Verbs, Conjunctions & Verb Patterns',
        viTitle: 'Động từ khuyết thiếu, Liên từ & V-ing/To V',
        topic: 'modal-verbs',
        tags: ['modals', 'conjunctions', 'verb-patterns'],
        introduction: 'Ba chuyên đề ngữ pháp thiết yếu giúp mở rộng câu đơn thành câu ghép giàu ý nghĩa.',
        objectives: ['Dùng đúng Modal + V-bare, Although/Because/Despite, và V-ing/To V'],
        theory: 'Modal + V-bare. Although + S + V; Despite + N/V-ing. Enjoy/Suggest + V-ing; Decide/Want + To V.',
        examples: [{ en: 'Although it rained, we decided to attend the science fair.', vi: 'Mặc dù trời mưa, chúng tôi vẫn quyết định tham dự hội chợ khoa học.' }],
        commonMistakes: ['Dùng "Although ... but ..." trong cùng một câu.'],
        practice: [{ id: 'bp11', question: 'She avoids ______ late for class.', options: ['being', 'to be', 'be', 'been'], answer: 'being', explanation: 'Sau "avoid" dùng V-ing -> being.' }],
        miniTest: [{ id: 'bm10', question: 'You ______ forget to save your progress.', options: ['mustn’t', 'don’t have to', 'needn’t', 'mightn’t'], answer: 'mustn’t', explanation: 'Mang nghĩa nhắc nhở/cấm không được quên -> mustn’t.' }],
        summary: 'Kiểm tra cấu trúc theo sau liên từ (mệnh đề hay cụm danh từ) và động từ (V-ing hay To V).'
      }),
      makeLesson({
        id: 'b-passive-relative-reported',
        track: 'basic',
        moduleId: 'basic-m3',
        moduleTitle: 'MODULE 3: BASIC GRAMMAR',
        title: 'Passive Voice, Relative Clauses & Reported Speech',
        viTitle: 'Bị động, Mệnh đề quan hệ & Câu tường thuật cơ bản',
        topic: 'passive-voice',
        tags: ['passive-voice', 'relative-clauses', 'reported-speech'],
        introduction: 'Nền tảng chuyển đổi câu trọng tâm trong chương trình Tiếng Anh lớp 10.',
        objectives: ['Chuyển câu chủ động sang bị động cơ bản', 'Nối câu bằng who/which/that', 'Tường thuật câu trần thuật cơ bản'],
        theory: 'Bị động: S + be + V3/V-ed. Quan hệ: who (người), which (vật), that (người/vật trong mệnh đề xác định). Tường thuật: lùi thì 1 bậc khi động từ dẫn ở quá khứ.',
        examples: [{ en: 'The app which we built is used by students.', vi: 'Ứng dụng mà chúng tôi xây dựng được học sinh sử dụng.' }],
        commonMistakes: ['Quên lùi thì khi tường thuật với "said / told".'],
        practice: [{ id: 'bp12', question: 'English ______ in many countries.', options: ['is spoken', 'speaks', 'is speaking', 'spoke'], answer: 'is spoken', explanation: 'Bị động hiện tại đơn -> is spoken.' }],
        miniTest: [{ id: 'bm11', question: 'He told me he ______ busy then.', options: ['was', 'is', 'will be', 'has been'], answer: 'was', explanation: 'Tường thuật với "told" -> lùi thì từ "am/is" thành "was".' }],
        summary: 'Ghi nhớ 3 quy tắc vàng: Be+V3 (bị động), Who/Which/That (quan hệ), Lùi thì (tường thuật).'
      }),
      makeLesson({
        id: 'b-comparisons-first-cond',
        track: 'basic',
        moduleId: 'basic-m3',
        moduleTitle: 'MODULE 3: BASIC GRAMMAR',
        title: 'Comparisons & First Conditional',
        viTitle: 'So sánh cơ bản & Câu điều kiện loại 1',
        topic: 'comparisons',
        tags: ['comparisons', 'conditionals'],
        introduction: 'So sánh tính chất sự vật và đặt giả thiết có thật ở hiện tại/tương lai.',
        objectives: ['Dùng đúng so sánh bằng, hơn, nhất', 'Viết đúng câu điều kiện loại 1'],
        theory: 'So sánh hơn: -er/more...than. So sánh nhất: the -est/the most. Điều kiện loại 1: If + S + V(hiện tại đơn), S + will + V-bare.',
        examples: [{ en: 'If you study consistently, you will achieve better results.', vi: 'Nếu bạn học đều đặn, bạn sẽ đạt kết quả tốt hơn.' }],
        commonMistakes: ['Dùng "will" trong mệnh đề If của câu điều kiện loại 1.'],
        practice: [{ id: 'bp13', question: 'If it ______ tomorrow, we will stay home.', options: ['rains', 'will rain', 'rained', 'rain'], answer: 'rains', explanation: 'Mệnh đề If loại 1 chia Hiện tại đơn -> rains.' }],
        miniTest: [{ id: 'bm12', question: 'This exercise is ______ than the previous one.', options: ['more interesting', 'most interesting', 'interestinger', 'interesting'], answer: 'more interesting', explanation: 'Tính từ dài trong so sánh hơn -> more interesting than.' }],
        summary: 'Không dùng "will" sau "If"; tính từ dài dùng "more/most".'
      })
    ]
  },
  {
    id: 'basic-m4',
    track: 'basic',
    title: 'MODULE 4: PRACTICE & REVIEW',
    description: 'Luyện tập tổng hợp các dạng bài cơ bản và kiểm tra cuối cấp độ Basic.',
    lessons: [
      makeLesson({
        id: 'b-practice-review',
        track: 'basic',
        moduleId: 'basic-m4',
        moduleTitle: 'MODULE 4: PRACTICE & REVIEW',
        title: 'Basic Mixed Practice & Final Review',
        viTitle: 'Ôn tập & Kiểm tra tổng hợp Basic',
        topic: 'english-tenses',
        tags: ['tenses', 'passive-voice', 'prepositions', 'modals'],
        introduction: 'Tổng hợp 6 dạng bài tập cốt lõi: Multiple Choice, Fill in the Blanks, Sentence Arrangement, Error Correction, Sentence Completion và Final Test.',
        objectives: ['Đạt tối thiểu 80% câu đúng để sẵn sàng bước lên lộ trình Advanced'],
        theory: 'Rà soát lại thì, giới từ, từ loại, bị động và câu điều kiện loại 1 trước khi làm bài kiểm tra tổng hợp.',
        examples: [{ en: 'Practice makes progress, and smart review fixes weak spots.', vi: 'Luyện tập tạo nên tiến bộ, và ôn tập thông minh khắc phục điểm yếu.' }],
        commonMistakes: ['Đọc lướt không để ý dấu hiệu thời gian hoặc chủ ngữ số ít/nhiều.'],
        practice: [
          { id: 'bp14', question: '[Error Correction] "She don’t like studying late at night." -> Sửa lỗi:', options: ['don’t -> doesn’t', 'like -> likes', 'studying -> study', 'at -> in'], answer: 'don’t -> doesn’t', explanation: 'Chủ ngữ "She" ở Hiện tại đơn dùng trợ động từ "doesn’t".' },
          { id: 'bp15', question: '[Sentence Completion] "If we protect the forest, ______."', options: ['wild animals will have a safe habitat', 'wild animals would had a safe habitat', 'wild animals has a safe habitat', 'wild animals are having yesterday'], answer: 'wild animals will have a safe habitat', explanation: 'Điều kiện loại 1: mệnh đề chính dùng will + V-bare.' }
        ],
        miniTest: [
          { id: 'bm13', question: '[Final Check] The vocabulary list ______ by our teacher yesterday.', options: ['was updated', 'updated', 'is updated', 'has updated'], answer: 'was updated', explanation: 'Bị động quá khứ đơn với "yesterday" -> was updated.' }
        ],
        summary: 'Hoàn thành Module 4 giúp bạn củng cố toàn bộ nền tảng Basic trước khi lên Advanced.'
      })
    ]
  },

  // ==================== ADVANCED TRACK ====================
  {
    id: 'adv-m1',
    track: 'advanced',
    title: 'MODULE 1: ADVANCED TENSES',
    description: 'Mở rộng hệ thống thì với 6 thì hoàn thành tiếp diễn và tương lai nâng cao.',
    lessons: [
      makeLesson({
        id: 'a-perfect-continuous',
        track: 'advanced',
        moduleId: 'adv-m1',
        moduleTitle: 'MODULE 1: ADVANCED TENSES',
        title: 'Present & Past Perfect Continuous',
        viTitle: 'Hiện tại & Quá khứ hoàn thành tiếp diễn',
        topic: 'english-tenses',
        tags: ['tenses', 'advanced-tenses'],
        introduction: 'Khác với thì Hoàn thành đơn nhấn mạnh kết quả, thì Hoàn thành tiếp diễn nhấn mạnh tính liên tục và độ dài thời gian của hành động.',
        objectives: ['Phân biệt Present Perfect vs Present Perfect Continuous', 'Sử dụng Past Perfect Continuous cho hành động kéo dài trước một mốc quá khứ'],
        theory: 'Present Perfect Continuous: S + have/has + been + V-ing. Past Perfect Continuous: S + had + been + V-ing.',
        examples: [
          { en: 'They have been collecting experimental data for three weeks.', vi: 'Họ đã và đang thu thập dữ liệu thực nghiệm liên tục suốt 3 tuần qua.' },
          { en: 'She was tired because she had been coding all morning.', vi: 'Cô ấy mệt vì đã lập trình suốt cả buổi sáng (trước thời điểm quá khứ).' }
        ],
        commonMistakes: ['Dùng thì tiếp diễn khi câu nêu rõ số lượng kết quả (sai: I have been writing 5 emails -> đúng: I have written 5 emails).'],
        practice: [
          { id: 'ap1', question: 'How long ______ you ______ for the test results?', options: ['have / been waiting', 'did / wait', 'are / waiting', 'had / wait'], answer: 'have / been waiting', explanation: 'Nhấn mạnh quá trình chờ đợi liên tục từ quá khứ tới hiện tại -> Present Perfect Continuous.' }
        ],
        miniTest: [
          { id: 'am1', question: 'By the time the judge arrived, the students ______ the presentation for an hour.', options: ['had been rehearsing', 'have rehearsed', 'rehearse', 'will rehearse'], answer: 'had been rehearsing', explanation: 'Hành động kéo dài liên tục trước một mốc quá khứ ("arrived") -> had been rehearsing.' }
        ],
        summary: 'Hoàn thành đơn = kết quả/số lượng; Hoàn thành tiếp diễn = quá trình liên tục.'
      }),
      makeLesson({
        id: 'a-past-future-perfect',
        track: 'advanced',
        moduleId: 'adv-m1',
        moduleTitle: 'MODULE 1: ADVANCED TENSES',
        title: 'Past Perfect, Future Continuous, Future Perfect & Future Perfect Continuous',
        viTitle: 'Quá khứ hoàn thành & Các thì Tương lai nâng cao',
        topic: 'english-tenses',
        tags: ['tenses', 'advanced-tenses'],
        introduction: 'Làm chủ các thì diễn tả thứ tự thời gian phức tạp trong quá khứ và tương lai.',
        objectives: ['Dùng chuẩn Past Perfect (had + V3)', 'Phân biệt Future Continuous (will be V-ing) và Future Perfect (will have V3)'],
        theory: 'Past Perfect: hành động xảy ra trước một hành động quá khứ khác. Future Continuous: đang diễn ra tại thời điểm tương lai. Future Perfect: hoàn tất trước một mốc tương lai (by + time).',
        examples: [
          { en: 'By next June, our school will have implemented the smart learning system.', vi: 'Tính đến tháng 6 tới, trường chúng tôi sẽ đã triển khai xong hệ thống học thông minh.' }
        ],
        commonMistakes: ['Dùng Future Simple thay cho Future Perfect khi có "by the end of next month".'],
        practice: [
          { id: 'ap2', question: 'At 9 a.m. tomorrow, I ______ the provincial STEM presentation.', options: ['will be delivering', 'will have delivered', 'deliver', 'delivered'], answer: 'will be delivering', explanation: 'Thời điểm cụ thể trong tương lai ("At 9 a.m. tomorrow") -> Future Continuous.' }
        ],
        miniTest: [
          { id: 'am2', question: 'By 2028, she ______ from high school.', options: ['will have graduated', 'will graduate', 'is graduating', 'graduates'], answer: 'will have graduated', explanation: 'Có "By 2028" (hoàn tất trước mốc tương lai) -> Future Perfect.' }
        ],
        summary: 'Nhớ dấu hiệu "By + mốc tương lai" -> Future Perfect; "At + giờ + ngày mai" -> Future Continuous.'
      })
    ]
  },
  {
    id: 'adv-m2',
    track: 'advanced',
    title: 'MODULE 2: ADVANCED GRAMMAR',
    description: 'Mở rộng chuyên sâu: Đảo ngữ điều kiện, Bị động khách quan, Mệnh đề quan hệ rút gọn & Câu phức.',
    lessons: [
      makeLesson({
        id: 'a-adv-passive-conditionals',
        track: 'advanced',
        moduleId: 'adv-m2',
        moduleTitle: 'MODULE 2: ADVANCED GRAMMAR',
        title: 'Advanced Passive, Conditionals (Mixed & Inversion) & Modal Perfect',
        viTitle: 'Bị động nâng cao, Điều kiện hỗn hợp/Đảo ngữ & Modal Perfect',
        topic: 'conditional-sentences',
        tags: ['conditionals', 'passive-voice', 'modals'],
        introduction: 'Kiến thức ngữ pháp phân loại điểm 9–10 trong các kỳ thi THPT và học sinh giỏi.',
        objectives: ['Viết bị động với động từ tường thuật (It is said that...)', 'Dùng đảo ngữ điều kiện (Should/Were/Had) và điều kiện hỗn hợp (Mixed)', 'Phân biệt must have V3 vs should have V3'],
        theory: 'Bị động khách quan: It is believed that... / S + is believed to V. Đảo ngữ điều kiện: Had + S + V3, S + would have V3. Modal Perfect: should have V3 (lẽ ra nên làm nhưng đã không làm).',
        examples: [
          { en: 'Had we tested the API earlier, we would have spotted the bug.', vi: 'Giá như chúng tôi kiểm thử API sớm hơn, chúng tôi đã phát hiện ra lỗi.' },
          { en: 'The platform is reported to have improved student engagement.', vi: 'Nền tảng được báo cáo là đã cải thiện sự hứng thú của học sinh.' }
        ],
        commonMistakes: ['Dùng "If" cùng lúc với đảo ngữ (sai: If had I known -> đúng: Had I known).'],
        practice: [
          { id: 'ap3', question: '______ you need further help, feel free to ask the AI Assistant.', options: ['Should', 'Were', 'Had', 'If should'], answer: 'Should', explanation: 'Đảo ngữ câu điều kiện loại 1: Should + S + V-bare.' }
        ],
        miniTest: [
          { id: 'am3', question: 'You ______ harder for yesterday’s exam; now it’s too late.', options: ['should have studied', 'must study', 'can have studied', 'would study'], answer: 'should have studied', explanation: 'Sự nuối tiếc về việc lẽ ra nên làm trong quá khứ -> should have + V3.' }
        ],
        summary: 'Đảo ngữ điều kiện bỏ "If" và đưa Should/Were/Had lên đầu câu.'
      }),
      makeLesson({
        id: 'a-adv-relative-reported-complex',
        track: 'advanced',
        moduleId: 'adv-m2',
        moduleTitle: 'MODULE 2: ADVANCED GRAMMAR',
        title: 'Reduced Relative Clauses, Reporting Verbs & Complex Sentences',
        viTitle: 'Rút gọn Mệnh đề quan hệ, Động từ tường thuật & Câu phức',
        topic: 'relative-clauses',
        tags: ['relative-clauses', 'reported-speech', 'conjunctions'],
        introduction: 'Nâng cấp văn phong học thuật bằng rút gọn mệnh đề quan hệ (V-ing / V3 / To V) và động từ tường thuật nâng cao.',
        objectives: ['Rút gọn mệnh đề quan hệ chủ động (V-ing) và bị động (V3/V-ed)', 'Dùng cấu trúc suggest/advise/warn/insist trong tường thuật'],
        theory: 'Rút gọn chủ động -> V-ing; Bị động -> V3/V-ed; Sau số thứ tự (the first/last/only) -> To V. Tường thuật nâng cao: advise O to V, apologize for V-ing, accuse O of V-ing.',
        examples: [
          { en: 'The data collected from the survey was analyzed carefully.', vi: 'Dữ liệu được thu thập từ khảo sát đã được phân tích cẩn thận. (rút gọn bị động)' }
        ],
        commonMistakes: ['Rút gọn thành V-ing khi danh từ đóng vai trò bị động.'],
        practice: [
          { id: 'ap4', question: 'The students ______ in the robotics lab won the first prize.', options: ['working', 'worked', 'to working', 'work'], answer: 'working', explanation: 'Rút gọn mệnh đề quan hệ chủ động ("who were working") -> working.' }
        ],
        miniTest: [
          { id: 'am4', question: 'He apologized ______ submitting the assignment late.', options: ['for', 'to', 'about', 'with'], answer: 'for', explanation: 'Cấu trúc cố định: apologize (to someone) for + V-ing.' }
        ],
        summary: 'Kiểm tra chủ động (V-ing) hay bị động (V3) trước khi rút gọn mệnh đề quan hệ.'
      })
    ]
  },
  {
    id: 'adv-m3',
    track: 'advanced',
    title: 'MODULE 3: ADVANCED SENTENCE TRANSFORMATION',
    description: 'Kỹ thuật viết lại câu, kết hợp câu và biến đổi cấu trúc tương đương ngữ nghĩa.',
    lessons: [
      makeLesson({
        id: 'a-sentence-transformation',
        track: 'advanced',
        moduleId: 'adv-m3',
        moduleTitle: 'MODULE 3: ADVANCED SENTENCE TRANSFORMATION',
        title: 'Rewriting, Combining, Passive, Reported, Conditional & Comparison Transformations',
        viTitle: 'Biến đổi & Viết lại câu nâng cao',
        topic: 'comparisons',
        tags: ['comparisons', 'conditionals', 'passive-voice', 'reported-speech'],
        introduction: 'Rèn kỹ năng chuyển đổi linh hoạt giữa các cấu trúc: So sánh kép, Điều kiện, Bị động và Tường thuật.',
        objectives: ['Thành thạo so sánh kép (The + comparative..., the + comparative...)', 'Chuyển đổi giữa Although/Despite, Too...to/So...that, và câu điều kiện'],
        theory: 'So sánh kép: The more + S + V, the more + S + V. Quá khứ không có thật -> Điều kiện loại 3. Bị động kép với say/think/believe.',
        examples: [
          { en: 'The more you practice, the more confident you become.', vi: 'Bạn càng luyện tập nhiều, bạn càng trở nên tự tin hơn.' }
        ],
        commonMistakes: ['Quên mạo từ "The" ở đầu mỗi vế trong so sánh kép.'],
        practice: [
          { id: 'ap5', question: 'Viết lại câu: "He didn’t review the notes, so he failed the quiz."', options: ['If he had reviewed the notes, he wouldn’t have failed the quiz.', 'If he reviewed the notes, he wouldn’t fail.', 'If he had reviewed the notes, he wouldn’t fail.', 'Unless he reviewed, he wouldn’t pass.'], answer: 'If he had reviewed the notes, he wouldn’t have failed the quiz.', explanation: 'Thực tế ở quá khứ ("didn’t review / failed") -> viết lại bằng điều kiện loại 3 trái ngược quá khứ.' }
        ],
        miniTest: [
          { id: 'am5', question: 'Hoàn thành so sánh kép: "The harder the problem is, ______."', options: ['the more satisfying the solution feels', 'the most satisfying the solution feels', 'more satisfying the solution feels', 'it feels more satisfying'], answer: 'the more satisfying the solution feels', explanation: 'Cấu trúc so sánh kép: The + so sánh hơn..., the + so sánh hơn...' }
        ],
        summary: 'Luôn giữ nguyên thì và ý nghĩa gốc khi biến đổi câu tương đương.'
      })
    ]
  },
  {
    id: 'adv-m4',
    track: 'advanced',
    title: 'MODULE 4: ADVANCED PRACTICE',
    description: 'Luyện đề nâng cao: Error Identification, Grammar in Reading, Academic Writing & Advanced Final Test.',
    lessons: [
      makeLesson({
        id: 'a-advanced-practice',
        track: 'advanced',
        moduleId: 'adv-m4',
        moduleTitle: 'MODULE 4: ADVANCED PRACTICE',
        title: 'Advanced Practice, Error Identification & Final Test',
        viTitle: 'Thực hành nâng cao & Kiểm tra cuối khóa Advanced',
        topic: 'conditional-sentences',
        tags: ['advanced-tenses', 'conditionals', 'relative-clauses', 'word-forms'],
        introduction: 'Tổng hợp bài tập đọc hiểu ngữ pháp, tìm lỗi sai học thuật và bài kiểm tra đầu ra mức Advanced.',
        objectives: ['Vận dụng tổng hợp kiến thức ngữ pháp nâng cao trong ngữ cảnh đọc-viết thực tế'],
        theory: 'Khi đọc đoạn văn học thuật, chú ý sự hòa hợp chủ-vị (Subject-Verb Agreement), cấu trúc song song (Parallelism) và liên kết logic giữa các câu.',
        examples: [
          { en: 'Not only does the system grade quizzes, but it also identifies knowledge gaps.', vi: 'Hệ thống không chỉ chấm điểm bài kiểm tra mà còn phát hiện các lỗ hổng kiến thức.' }
        ],
        commonMistakes: ['Quên đảo ngữ sau "Not only" đứng đầu câu (Not only does the system...).'],
        practice: [
          { id: 'ap6', question: '[Error Identification] "Neither the teacher nor the students was aware of the schedule change."', options: ['was -> were', 'Neither -> Either', 'nor -> or', 'aware -> awareness'], answer: 'was -> were', explanation: 'Với "Neither A nor B", động từ chia theo chủ ngữ gần nhất B ("the students" số nhiều) -> were.' }
        ],
        miniTest: [
          { id: 'am6', question: 'Not only ______ vocabulary, but it also analyzes grammar mistakes.', options: ['does it teach', 'it teaches', 'teaches it', 'is it teach'], answer: 'does it teach', explanation: 'Đảo ngữ với "Not only" đứng đầu câu: Not only + Aux + S + V-bare.' }
        ],
        summary: 'Chúc mừng bạn đã hoàn thành lộ trình Advanced — hãy kiểm tra lại Learning Analytics để theo dõi sự tiến bộ!'
      })
    ]
  }
];

export const ALL_STUDY_LESSONS = STUDY_MODULES.flatMap((m) => m.lessons);

