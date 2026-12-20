// Verified Vocabulary, Word Family, Topic & Exercise Dataset for STEM ENGLISH
// All linguistic entries (IPA, POS, forms, examples) are standard verified English forms.
import { EXTRA_CURATED_DICTIONARY, EXTRA_WORD_FAMILIES } from './extraVocabularyData';
import { COMMON_500_DICTIONARY_MAP } from './common500Vocabulary';
import { TOPIC_EXTRA_WORDS } from './topicExtraWords';

const BASE_CURATED_DICTIONARY = {
  success: {
    word: 'success',
    ipa: '/səkˈses/',
    pos: 'noun',
    viMeaning: 'sự thành công, thắng lợi',
    synonyms: ['achievement', 'triumph', 'accomplishment'],
    antonyms: ['failure', 'defeat'],
    wordFamily: {
      noun: ['success'],
      verb: ['succeed'],
      adjective: ['successful'],
      adverb: ['successfully']
    },
    examples: [
      {
        en: 'Hard work and persistence are key factors in academic success.',
        vi: 'Sự chăm chỉ và kiên trì là những yếu tố then chốt dẫn đến thành công trong học tập.'
      },
      {
        en: 'The STEM fair project was a great success for our class.',
        vi: 'Dự án hội chợ STEM đã là một thành công lớn đối với lớp chúng tôi.'
      }
    ],
    usage: 'Thường đi với động từ "achieve", "have", "be a great success" hoặc giới từ "in" (success in doing something).'
  },
  succeed: {
    word: 'succeed',
    ipa: '/səkˈsiːd/',
    pos: 'verb',
    viMeaning: 'thành công; kế nhiệm',
    synonyms: ['achieve', 'prosper', 'thrive'],
    antonyms: ['fail'],
    wordFamily: {
      noun: ['success'],
      verb: ['succeed'],
      adjective: ['successful'],
      adverb: ['successfully']
    },
    examples: [
      {
        en: 'She succeeded in solving the complex physics problem.',
        vi: 'Cô ấy đã thành công trong việc giải bài toán vật lý phức tạp.'
      }
    ],
    usage: 'Cấu trúc phổ biến: succeed in + V-ing / Noun (thành công trong việc gì).'
  },
  successful: {
    word: 'successful',
    ipa: '/səkˈses.fəl/',
    pos: 'adjective',
    viMeaning: 'thành công, đạt kết quả tốt',
    synonyms: ['prosperous', 'winning', 'effective'],
    antonyms: ['unsuccessful', 'failed'],
    wordFamily: {
      noun: ['success'],
      verb: ['succeed'],
      adjective: ['successful'],
      adverb: ['successfully']
    },
    examples: [
      {
        en: 'He became a successful software engineer after graduating.',
        vi: 'Anh ấy đã trở thành một kỹ sư phần mềm thành công sau khi tốt nghiệp.'
      }
    ],
    usage: 'Dùng trước danh từ (a successful student) hoặc sau động từ nối (be/become successful in...).'
  },
  successfully: {
    word: 'successfully',
    ipa: '/səkˈses.fəl.i/',
    pos: 'adverb',
    viMeaning: 'một cách thành công',
    synonyms: ['effectively', 'favorably'],
    antonyms: ['unsuccessfully'],
    wordFamily: {
      noun: ['success'],
      verb: ['succeed'],
      adjective: ['successful'],
      adverb: ['successfully']
    },
    examples: [
      {
        en: 'The team successfully completed the experiment before the deadline.',
        vi: 'Nhóm đã hoàn thành thí nghiệm một cách thành công trước thời hạn.'
      }
    ],
    usage: 'Thường đứng trước động từ chính hoặc cuối mệnh đề để bổ nghĩa cho hành động.'
  },
  educate: {
    word: 'educate',
    ipa: '/ˈedʒ.u.keɪt/',
    pos: 'verb',
    viMeaning: 'giáo dục, đào tạo',
    synonyms: ['teach', 'instruct', 'train'],
    antonyms: ['mislead'],
    wordFamily: {
      noun: ['education', 'educator'],
      verb: ['educate'],
      adjective: ['educational', 'educated'],
      adverb: ['educationally']
    },
    examples: [
      {
        en: 'Schools aim to educate students to think critically.',
        vi: 'Nhà trường hướng tới việc giáo dục học sinh tư duy phản biện.'
      }
    ],
    usage: 'Cấu trúc: educate someone (about/on something) hoặc educate someone to do something.'
  },
  education: {
    word: 'education',
    ipa: '/ˌedʒ.uˈkeɪ.ʃən/',
    pos: 'noun',
    viMeaning: 'nền giáo dục, sự giáo dục',
    synonyms: ['schooling', 'learning', 'instruction'],
    antonyms: ['ignorance'],
    wordFamily: {
      noun: ['education', 'educator'],
      verb: ['educate'],
      adjective: ['educational', 'educated'],
      adverb: ['educationally']
    },
    examples: [
      {
        en: 'STEM education encourages hands-on problem solving.',
        vi: 'Giáo dục STEM khuyến khích giải quyết vấn đề thông qua thực hành.'
      }
    ],
    usage: 'Danh từ không đếm được khi nói chung (higher education, quality education).'
  },
  educational: {
    word: 'educational',
    ipa: '/ˌedʒ.uˈkeɪ.ʃən.əl/',
    pos: 'adjective',
    viMeaning: 'thuộc về giáo dục, có tính giáo dục',
    synonyms: ['academic', 'instructive', 'informative'],
    antonyms: [],
    wordFamily: {
      noun: ['education', 'educator'],
      verb: ['educate'],
      adjective: ['educational', 'educated'],
      adverb: ['educationally']
    },
    examples: [
      {
        en: 'This platform provides interactive educational resources.',
        vi: 'Nền tảng này cung cấp các tài nguyên giáo dục tương tác.'
      }
    ],
    usage: 'Đứng trước danh từ: educational system, educational technology, educational value.'
  },
  environment: {
    word: 'environment',
    ipa: '/ɪnˈvaɪ.rən.mənt/',
    pos: 'noun',
    viMeaning: 'môi trường',
    synonyms: ['surroundings', 'habitat', 'ecosystem'],
    antonyms: [],
    wordFamily: {
      noun: ['environment', 'environmentalist'],
      verb: [],
      adjective: ['environmental'],
      adverb: ['environmentally']
    },
    examples: [
      {
        en: 'We must protect the natural environment from plastic pollution.',
        vi: 'Chúng ta phải bảo vệ môi trường tự nhiên khỏi ô nhiễm rác thải nhựa.'
      }
    ],
    usage: 'Thường dùng với "the environment" (môi trường tự nhiên) hoặc "a learning environment" (môi trường học tập).'
  },
  environmental: {
    word: 'environmental',
    ipa: '/ɪnˌvaɪ.rənˈmen.təl/',
    pos: 'adjective',
    viMeaning: 'thuộc về môi trường',
    synonyms: ['ecological', 'green'],
    antonyms: [],
    wordFamily: {
      noun: ['environment', 'environmentalist'],
      verb: [],
      adjective: ['environmental'],
      adverb: ['environmentally']
    },
    examples: [
      {
        en: 'Climate change is one of the biggest environmental challenges.',
        vi: 'Biến đổi khí hậu là một trong những thách thức môi trường lớn nhất.'
      }
    ],
    usage: 'Thường đi với các danh từ: environmental protection, environmental impact, environmental issues.'
  },
  environmentally: {
    word: 'environmentally',
    ipa: '/ɪnˌvaɪ.rənˈmen.təl.i/',
    pos: 'adverb',
    viMeaning: 'về mặt môi trường, thân thiện với môi trường',
    synonyms: ['ecologically'],
    antonyms: [],
    wordFamily: {
      noun: ['environment', 'environmentalist'],
      verb: [],
      adjective: ['environmental'],
      adverb: ['environmentally']
    },
    examples: [
      {
        en: 'Solar panels are an environmentally friendly source of energy.',
        vi: 'Pin mặt trời là một nguồn năng lượng thân thiện với môi trường.'
      }
    ],
    usage: 'Rất hay kết hợp trong cụm "environmentally friendly" (thân thiện với môi trường).'
  },
  technology: {
    word: 'technology',
    ipa: '/tekˈnɒl.ə.dʒi/',
    pos: 'noun',
    viMeaning: 'công nghệ, kỹ thuật',
    synonyms: ['engineering', 'innovation'],
    antonyms: [],
    wordFamily: {
      noun: ['technology', 'technologist'],
      verb: [],
      adjective: ['technological'],
      adverb: ['technologically']
    },
    examples: [
      {
        en: 'Information technology has transformed modern classrooms.',
        vi: 'Công nghệ thông tin đã làm thay đổi các lớp học hiện đại.'
      }
    ],
    usage: 'Thường dùng: information technology (IT), modern technology, advances in technology.'
  },
  technological: {
    word: 'technological',
    ipa: '/ˌtek.nəˈlɒdʒ.ɪ.kəl/',
    pos: 'adjective',
    viMeaning: 'thuộc về công nghệ',
    synonyms: ['technical', 'scientific'],
    antonyms: [],
    wordFamily: {
      noun: ['technology', 'technologist'],
      verb: [],
      adjective: ['technological'],
      adverb: ['technologically']
    },
    examples: [
      {
        en: 'Rapid technological progress requires continuous learning.',
        vi: 'Sự tiến bộ công nghệ nhanh chóng đòi hỏi việc học tập liên tục.'
      }
    ],
    usage: 'Đi trước danh từ: technological innovation, technological development.'
  },
  create: {
    word: 'create',
    ipa: '/kriˈeɪt/',
    pos: 'verb',
    viMeaning: 'tạo ra, sáng tạo',
    synonyms: ['produce', 'generate', 'invent'],
    antonyms: ['destroy'],
    wordFamily: {
      noun: ['creation', 'creativity', 'creator'],
      verb: ['create'],
      adjective: ['creative'],
      adverb: ['creatively']
    },
    examples: [
      {
        en: 'Students can create their own study schedules on the platform.',
        vi: 'Học sinh có thể tự tạo lịch học của mình trên nền tảng.'
      }
    ],
    usage: 'Ngoại động từ, theo sau bởi tân ngữ trực tiếp: create an app, create opportunities.'
  },
  creative: {
    word: 'creative',
    ipa: '/kriˈeɪ.tɪv/',
    pos: 'adjective',
    viMeaning: 'sáng tạo, có óc sáng tạo',
    synonyms: ['imaginative', 'innovative', 'original'],
    antonyms: ['unimaginative'],
    wordFamily: {
      noun: ['creation', 'creativity', 'creator'],
      verb: ['create'],
      adjective: ['creative'],
      adverb: ['creatively']
    },
    examples: [
      {
        en: 'She proposed a creative solution to reduce food waste at school.',
        vi: 'Cô ấy đã đề xuất một giải pháp sáng tạo để giảm lãng phí thực phẩm ở trường.'
      }
    ],
    usage: 'Dùng để mô tả người (creative thinker) hoặc ý tưởng/sản phẩm (creative idea).'
  },
  creatively: {
    word: 'creatively',
    ipa: '/kriˈeɪ.tɪv.li/',
    pos: 'adverb',
    viMeaning: 'một cách sáng tạo',
    synonyms: ['imaginatively', 'innovatively'],
    antonyms: [],
    wordFamily: {
      noun: ['creation', 'creativity', 'creator'],
      verb: ['create'],
      adjective: ['creative'],
      adverb: ['creatively']
    },
    examples: [
      {
        en: 'Think creatively when designing your science project.',
        vi: 'Hãy suy nghĩ một cách sáng tạo khi thiết kế dự án khoa học của bạn.'
      }
    ],
    usage: 'Thường đi với động từ: think creatively, solve problems creatively.'
  },
  creation: {
    word: 'creation',
    ipa: '/kriˈeɪ.ʃən/',
    pos: 'noun',
    viMeaning: 'sự tạo thành, tác phẩm sáng tạo',
    synonyms: ['invention', 'formation'],
    antonyms: ['destruction'],
    wordFamily: {
      noun: ['creation', 'creativity', 'creator'],
      verb: ['create'],
      adjective: ['creative'],
      adverb: ['creatively']
    },
    examples: [
      {
        en: 'The creation of renewable energy sources is vital for the future.',
        vi: 'Việc tạo ra các nguồn năng lượng tái tạo là thiết yếu cho tương lai.'
      }
    ],
    usage: 'Danh từ chỉ quá trình tạo ra hoặc kết quả được tạo ra.'
  },
  protect: {
    word: 'protect',
    ipa: '/prəˈtekt/',
    pos: 'verb',
    viMeaning: 'bảo vệ, che chở',
    synonyms: ['defend', 'guard', 'preserve'],
    antonyms: ['harm', 'endanger'],
    wordFamily: {
      noun: ['protection', 'protector'],
      verb: ['protect'],
      adjective: ['protective'],
      adverb: ['protectively']
    },
    examples: [
      {
        en: 'Trees help protect the soil from erosion.',
        vi: 'Cây xanh giúp bảo vệ đất khỏi bị xói mòn.'
      }
    ],
    usage: 'Cấu trúc: protect someone/something from/against something.'
  },
  protection: {
    word: 'protection',
    ipa: '/prəˈtek.ʃən/',
    pos: 'noun',
    viMeaning: 'sự bảo vệ',
    synonyms: ['defense', 'conservation', 'safeguard'],
    antonyms: ['exposure'],
    wordFamily: {
      noun: ['protection', 'protector'],
      verb: ['protect'],
      adjective: ['protective'],
      adverb: ['protectively']
    },
    examples: [
      {
        en: 'Environmental protection is everyone’s responsibility.',
        vi: 'Bảo vệ môi trường là trách nhiệm của mỗi người.'
      }
    ],
    usage: 'Thường dùng: environmental protection, data protection, under the protection of.'
  },
  communicate: {
    word: 'communicate',
    ipa: '/kəˈmjuː.nɪ.keɪt/',
    pos: 'verb',
    viMeaning: 'giao tiếp, truyền đạt',
    synonyms: ['interact', 'converse', 'express'],
    antonyms: [],
    wordFamily: {
      noun: ['communication', 'communicator'],
      verb: ['communicate'],
      adjective: ['communicative'],
      adverb: ['communicatively']
    },
    examples: [
      {
        en: 'Learning English helps us communicate with people worldwide.',
        vi: 'Học tiếng Anh giúp chúng ta giao tiếp với mọi người trên toàn thế giới.'
      }
    ],
    usage: 'Cấu trúc: communicate with someone (giao tiếp với ai).'
  },
  communication: {
    word: 'communication',
    ipa: '/kəˌmjuː.nɪˈkeɪ.ʃən/',
    pos: 'noun',
    viMeaning: 'sự giao tiếp, truyền thông',
    synonyms: ['interaction', 'dialogue'],
    antonyms: ['silence'],
    wordFamily: {
      noun: ['communication', 'communicator'],
      verb: ['communicate'],
      adjective: ['communicative'],
      adverb: ['communicatively']
    },
    examples: [
      {
        en: 'Effective communication is essential for teamwork.',
        vi: 'Giao tiếp hiệu quả là điều thiết yếu cho làm việc nhóm.'
      }
    ],
    usage: 'Thường dùng: communication skills, verbal/non-verbal communication.'
  },
  develop: {
    word: 'develop',
    ipa: '/dɪˈvel.əp/',
    pos: 'verb',
    viMeaning: 'phát triển, xây dựng',
    synonyms: ['grow', 'expand', 'advance'],
    antonyms: ['decline', 'shrink'],
    wordFamily: {
      noun: ['development', 'developer'],
      verb: ['develop'],
      adjective: ['developed', 'developing'],
      adverb: []
    },
    examples: [
      {
        en: 'Regular practice helps students develop their reading skills.',
        vi: 'Luyện tập thường xuyên giúp học sinh phát triển kỹ năng đọc.'
      }
    ],
    usage: 'Có thể là nội động từ (develop rapidly) hoặc ngoại động từ (develop a skill/software).'
  },
  development: {
    word: 'development',
    ipa: '/dɪˈvel.əp.mənt/',
    pos: 'noun',
    viMeaning: 'sự phát triển',
    synonyms: ['growth', 'progress', 'advancement'],
    antonyms: ['decline'],
    wordFamily: {
      noun: ['development', 'developer'],
      verb: ['develop'],
      adjective: ['developed', 'developing'],
      adverb: []
    },
    examples: [
      {
        en: 'Sustainable development balances economic growth and nature.',
        vi: 'Phát triển bền vững cân bằng giữa tăng trưởng kinh tế và thiên nhiên.'
      }
    ],
    usage: 'Cụm từ phổ biến: sustainable development, personal development.'
  },
  decide: {
    word: 'decide',
    ipa: '/dɪˈsaɪd/',
    pos: 'verb',
    viMeaning: 'quyết định',
    synonyms: ['choose', 'determine', 'resolve'],
    antonyms: ['hesitate'],
    wordFamily: {
      noun: ['decision'],
      verb: ['decide'],
      adjective: ['decisive'],
      adverb: ['decisively']
    },
    examples: [
      {
        en: 'They decided to join the provincial STEM competition.',
        vi: 'Họ đã quyết định tham gia cuộc thi KHKT/STEM cấp tỉnh.'
      }
    ],
    usage: 'Cấu trúc: decide + to V (quyết định làm gì) hoặc decide on + Noun.'
  },
  decision: {
    word: 'decision',
    ipa: '/dɪˈsɪʒ.ən/',
    pos: 'noun',
    viMeaning: 'sự quyết định',
    synonyms: ['choice', 'verdict', 'resolution'],
    antonyms: ['indecision'],
    wordFamily: {
      noun: ['decision'],
      verb: ['decide'],
      adjective: ['decisive'],
      adverb: ['decisively']
    },
    examples: [
      {
        en: 'Making a wise decision requires careful analysis.',
        vi: 'Đưa ra một quyết định sáng suốt đòi hỏi sự phân tích cẩn thận.'
      }
    ],
    usage: 'Thường đi với động từ "make": make a decision.'
  },
  health: {
    word: 'health',
    ipa: '/helθ/',
    pos: 'noun',
    viMeaning: 'sức khỏe',
    synonyms: ['well-being', 'fitness'],
    antonyms: ['illness', 'disease'],
    wordFamily: {
      noun: ['health'],
      verb: [],
      adjective: ['healthy', 'unhealthy'],
      adverb: ['healthily']
    },
    examples: [
      {
        en: 'A balanced diet and exercise are important for good health.',
        vi: 'Chế độ ăn cân bằng và tập thể dục rất quan trọng cho sức khỏe tốt.'
      }
    ],
    usage: 'Danh từ không đếm được: mental health, physical health, in good health.'
  },
  healthy: {
    word: 'healthy',
    ipa: '/ˈhel.θi/',
    pos: 'adjective',
    viMeaning: 'khỏe mạnh, lành mạnh',
    synonyms: ['fit', 'well', 'nutritious'],
    antonyms: ['unhealthy', 'sick'],
    wordFamily: {
      noun: ['health'],
      verb: [],
      adjective: ['healthy', 'unhealthy'],
      adverb: ['healthily']
    },
    examples: [
      {
        en: 'Getting enough sleep helps you stay healthy and focused.',
        vi: 'Ngủ đủ giấc giúp bạn luôn khỏe mạnh và tập trung.'
      }
    ],
    usage: 'Dùng cho người (healthy teenager) hoặc lối sống/thực phẩm (healthy lifestyle, healthy food).'
  },
  tradition: {
    word: 'tradition',
    ipa: '/trəˈdɪʃ.ən/',
    pos: 'noun',
    viMeaning: 'truyền thống',
    synonyms: ['custom', 'heritage', 'practice'],
    antonyms: ['innovation'],
    wordFamily: {
      noun: ['tradition'],
      verb: [],
      adjective: ['traditional'],
      adverb: ['traditionally']
    },
    examples: [
      {
        en: 'Preserving cultural traditions helps young people understand their roots.',
        vi: 'Gìn giữ các truyền thống văn hóa giúp giới trẻ hiểu về cội nguồn của mình.'
      }
    ],
    usage: 'Có thể đếm được hoặc không đếm được: by tradition, family traditions.'
  },
  traditional: {
    word: 'traditional',
    ipa: '/trəˈdɪʃ.ən.əl/',
    pos: 'adjective',
    viMeaning: 'thuộc về truyền thống',
    synonyms: ['customary', 'classic', 'conventional'],
    antonyms: ['modern'],
    wordFamily: {
      noun: ['tradition'],
      verb: [],
      adjective: ['traditional'],
      adverb: ['traditionally']
    },
    examples: [
      {
        en: 'Ao Dai is the traditional dress of Vietnam.',
        vi: 'Áo dài là trang phục truyền thống của Việt Nam.'
      }
    ],
    usage: 'Đứng trước danh từ: traditional festival, traditional music.'
  },
  analyze: {
    word: 'analyze',
    ipa: '/ˈæn.əl.aɪz/',
    pos: 'verb',
    viMeaning: 'phân tích',
    synonyms: ['examine', 'evaluate', 'investigate'],
    antonyms: ['ignore'],
    wordFamily: {
      noun: ['analysis', 'analyst'],
      verb: ['analyze'],
      adjective: ['analytical'],
      adverb: ['analytically']
    },
    examples: [
      {
        en: 'The system analyzes your quiz results to find weak grammar points.',
        vi: 'Hệ thống phân tích kết quả bài kiểm tra của bạn để tìm các điểm ngữ pháp còn yếu.'
      }
    ],
    usage: 'Thường dùng trong học thuật/STEM: analyze data, analyze results, analyze a sentence.'
  },
  sustainable: {
    word: 'sustainable',
    ipa: '/səˈsteɪ.nə.bəl/',
    pos: 'adjective',
    viMeaning: 'bền vững',
    synonyms: ['maintainable', 'viable', 'eco-friendly'],
    antonyms: ['unsustainable'],
    wordFamily: {
      noun: ['sustainability'],
      verb: ['sustain'],
      adjective: ['sustainable'],
      adverb: ['sustainably']
    },
    examples: [
      {
        en: 'Recycling is an important part of a sustainable lifestyle.',
        vi: 'Tái chế là một phần quan trọng của lối sống bền vững.'
      }
    ],
    usage: 'Rất phổ biến trong đề thi THPT chủ đề Environment: sustainable energy, sustainable development.'
  }
};

const TOPIC_WORDS_DICTIONARY_MAP = Object.fromEntries(
  Object.entries(TOPIC_EXTRA_WORDS).flatMap(([topicId, list]) =>
    list.map((w) => [
      w.word.toLowerCase(),
      {
        word: w.word.toLowerCase(),
        ipa: '',
        pos: w.pos,
        viMeaning: w.vi,
        synonyms: w.synonyms,
        antonyms: w.antonyms,
        wordFamily: null,
        examples: [],
        usage: `Thuộc chủ đề ${topicId.toUpperCase()} • Từ loại: ${w.pos}.`
      }
    ])
  )
);

export const CURATED_DICTIONARY = {
  ...TOPIC_WORDS_DICTIONARY_MAP,
  ...COMMON_500_DICTIONARY_MAP,
  ...BASE_CURATED_DICTIONARY,
  ...EXTRA_CURATED_DICTIONARY
};

export const WORD_FAMILIES = [
  {
    root: 'Success',
    meaning: 'Thành công',
    noun: 'success',
    verb: 'succeed',
    adjective: 'successful',
    adverb: 'successfully',
    example: 'Hard work helps you succeed and achieve great success.'
  },
  {
    root: 'Education',
    meaning: 'Giáo dục',
    noun: 'education',
    verb: 'educate',
    adjective: 'educational',
    adverb: 'educationally',
    example: 'Quality education uses educational tools to educate students.'
  },
  {
    root: 'Creation',
    meaning: 'Sáng tạo',
    noun: 'creation / creativity',
    verb: 'create',
    adjective: 'creative',
    adverb: 'creatively',
    example: 'Creative students think creatively to create new projects.'
  },
  {
    root: 'Environment',
    meaning: 'Môi trường',
    noun: 'environment',
    verb: '—',
    adjective: 'environmental',
    adverb: 'environmentally',
    example: 'We need environmentally friendly habits to protect the environment.'
  },
  {
    root: 'Technology',
    meaning: 'Công nghệ',
    noun: 'technology',
    verb: '—',
    adjective: 'technological',
    adverb: 'technologically',
    example: 'Technological advances make modern technology accessible.'
  },
  {
    root: 'Communication',
    meaning: 'Giao tiếp',
    noun: 'communication',
    verb: 'communicate',
    adjective: 'communicative',
    adverb: 'communicatively',
    example: 'Good communication helps people communicate clearly.'
  },
  {
    root: 'Development',
    meaning: 'Phát triển',
    noun: 'development',
    verb: 'develop',
    adjective: 'developed / developing',
    adverb: '—',
    example: 'Developing countries focus on sustainable development.'
  },
  {
    root: 'Decision',
    meaning: 'Quyết định',
    noun: 'decision',
    verb: 'decide',
    adjective: 'decisive',
    adverb: 'decisively',
    example: 'She acted decisively after making a firm decision.'
  },
  {
    root: 'Protection',
    meaning: 'Bảo vệ',
    noun: 'protection',
    verb: 'protect',
    adjective: 'protective',
    adverb: 'protectively',
    example: 'Environmental protection laws protect endangered species.'
  },
  {
    root: 'Health',
    meaning: 'Sức khỏe',
    noun: 'health',
    verb: '—',
    adjective: 'healthy',
    adverb: 'healthily',
    example: 'Eating healthily maintains good physical health.'
  },
  {
    root: 'Tradition',
    meaning: 'Truyền thống',
    noun: 'tradition',
    verb: '—',
    adjective: 'traditional',
    adverb: 'traditionally',
    example: 'Traditionally, families gather during traditional festivals.'
  },
  {
    root: 'Analysis',
    meaning: 'Phân tích',
    noun: 'analysis',
    verb: 'analyze',
    adjective: 'analytical',
    adverb: 'analytically',
    example: 'Data analysis requires analytical thinking to analyze results.'
  },
  ...EXTRA_WORD_FAMILIES
];

const BASE_VOCABULARY_TOPICS = [
  {
    id: 'education',
    name: 'Education',
    viName: 'Giáo dục',
    color: '#2563eb',
    icon: 'GraduationCap',
    description: 'Từ vựng trọng tâm về trường học, phương pháp học tập và giáo dục STEM.',
    words: [
      { word: 'curriculum', ipa: '/kəˈrɪk.jə.ləm/', pos: 'noun', vi: 'chương trình giảng dạy', example: 'The new curriculum integrates technology into English lessons.' },
      { word: 'scholarship', ipa: '/ˈskɒl.ə.ʃɪp/', pos: 'noun', vi: 'học bổng', example: 'She won a scholarship to study computer science.' },
      { word: 'assignment', ipa: '/əˈsaɪn.mənt/', pos: 'noun', vi: 'bài tập được giao', example: 'Submit your English assignment before Friday.' },
      { word: 'literacy', ipa: '/ˈlɪt.ər.ə.si/', pos: 'noun', vi: 'trình độ đọc viết / hiểu biết', example: 'Digital literacy is essential for high school students.' },
      { word: 'evaluate', ipa: '/ɪˈvæl.ju.eɪt/', pos: 'verb', vi: 'đánh giá', example: 'Teachers evaluate students through both tests and projects.' },
      { word: 'educate', ipa: '/ˈedʒ.u.keɪt/', pos: 'verb', vi: 'giáo dục', example: 'Schools educate students for future careers.' }
    ]
  },
  {
    id: 'environment',
    name: 'Environment',
    viName: 'Môi trường',
    color: '#10b981',
    icon: 'Leaf',
    description: 'Từ vựng về biến đổi khí hậu, bảo vệ hệ sinh thái và phát triển bền vững.',
    words: [
      { word: 'sustainable', ipa: '/səˈsteɪ.nə.bəl/', pos: 'adjective', vi: 'bền vững', example: 'Solar power is a sustainable energy source.' },
      { word: 'pollution', ipa: '/pəˈluː.ʃən/', pos: 'noun', vi: 'sự ô nhiễm', example: 'Air pollution affects urban residents.' },
      { word: 'conservation', ipa: '/ˌkɒn.səˈveɪ.ʃən/', pos: 'noun', vi: 'sự bảo tồn', example: 'Forest conservation protects biodiversity.' },
      { word: 'recycle', ipa: '/ˌriːˈsaɪ.kəl/', pos: 'verb', vi: 'tái chế', example: 'We should recycle paper and plastic bottles.' },
      { word: 'ecosystem', ipa: '/ˈiː.kəʊˌsɪs.təm/', pos: 'noun', vi: 'hệ sinh thái', example: 'Coral reefs support a rich marine ecosystem.' },
      { word: 'emission', ipa: '/iˈmɪʃ.ən/', pos: 'noun', vi: 'khí thải, sự phát thải', example: 'Electric buses help reduce carbon emissions.' }
    ]
  },
  {
    id: 'technology',
    name: 'Technology',
    viName: 'Công nghệ',
    color: '#0284c7',
    icon: 'Cpu',
    description: 'Từ vựng về trí tuệ nhân tạo, phần mềm và chuyển đổi số trong học tập.',
    words: [
      { word: 'algorithm', ipa: '/ˈæl.ɡə.rɪ.ðəm/', pos: 'noun', vi: 'thuật toán', example: 'This adaptive algorithm recommends suitable exercises.' },
      { word: 'artificial', ipa: '/ˌɑː.tɪˈfɪʃ.əl/', pos: 'adjective', vi: 'nhân tạo', example: 'Artificial intelligence assists personalized learning.' },
      { word: 'innovative', ipa: '/ˈɪn.ə.və.tɪv/', pos: 'adjective', vi: 'đổi mới, sáng tạo', example: 'They built an innovative mobile learning app.' },
      { word: 'database', ipa: '/ˈdeɪ.tə.beɪs/', pos: 'noun', vi: 'cơ sở dữ liệu', example: 'The question database stores over 100 exercises.' },
      { word: 'automate', ipa: '/ˈɔː.tə.meɪt/', pos: 'verb', vi: 'tự động hóa', example: 'The platform automates test grading and feedback.' },
      { word: 'cybersecurity', ipa: '/ˌsaɪ.bə.sɪˈkjʊə.rə.ti/', pos: 'noun', vi: 'an ninh mạng', example: 'Cybersecurity protects user data online.' }
    ]
  },
  {
    id: 'health',
    name: 'Health',
    viName: 'Sức khỏe',
    color: '#059669',
    icon: 'HeartPulse',
    description: 'Từ vựng về dinh dưỡng, thể chất, sức khỏe tinh thần và lối sống lành mạnh.',
    words: [
      { word: 'nutrition', ipa: '/njuːˈtrɪʃ.ən/', pos: 'noun', vi: 'dinh dưỡng', example: 'Good nutrition supports brain development.' },
      { word: 'immune', ipa: '/ɪˈmjuːn/', pos: 'adjective', vi: 'miễn dịch', example: 'Vitamin C strengthens the immune system.' },
      { word: 'balanced', ipa: '/ˈbæl.ənst/', pos: 'adjective', vi: 'cân bằng', example: 'Eat a balanced diet with vegetables and protein.' },
      { word: 'symptom', ipa: '/ˈsɪmp.təm/', pos: 'noun', vi: 'triệu chứng', example: 'Fatigue can be a symptom of lack of sleep.' },
      { word: 'prevent', ipa: '/prɪˈvent/', pos: 'verb', vi: 'ngăn ngừa', example: 'Washing hands helps prevent infections.' },
      { word: 'healthy', ipa: '/ˈhel.θi/', pos: 'adjective', vi: 'khỏe mạnh', example: 'Regular exercise keeps teenagers healthy.' }
    ]
  },
  {
    id: 'family',
    name: 'Family',
    viName: 'Gia đình',
    color: '#3b82f6',
    icon: 'Home',
    description: 'Từ vựng về mối quan hệ gia đình, trách nhiệm và khoảng cách thế hệ.',
    words: [
      { word: 'generation', ipa: '/ˌdʒen.əˈreɪ.ʃən/', pos: 'noun', vi: 'thế hệ', example: 'Open dialogue bridges the generation gap.' },
      { word: 'household', ipa: '/ˈhaʊs.həʊld/', pos: 'noun', vi: 'hộ gia đình / việc nhà', example: 'Sharing household chores builds responsibility.' },
      { word: 'supportive', ipa: '/səˈpɔː.tɪv/', pos: 'adjective', vi: 'ủng hộ, nâng đỡ', example: 'Her parents are very supportive of her studies.' },
      { word: 'conflict', ipa: '/ˈkɒn.flɪkt/', pos: 'noun', vi: 'xung đột, mâu thuẫn', example: 'Respectful listening helps resolve family conflicts.' },
      { word: 'bond', ipa: '/bɒnd/', pos: 'noun', vi: 'sự gắn kết', example: 'Family dinners strengthen the bond between members.' },
      { word: 'respect', ipa: '/rɪˈspekt/', pos: 'verb', vi: 'tôn trọng', example: 'Children should respect their grandparents.' }
    ]
  },
  {
    id: 'culture',
    name: 'Culture',
    viName: 'Văn hóa',
    color: '#0ea5e9',
    icon: 'Landmark',
    description: 'Từ vựng về di sản, lễ hội, bản sắc và giao lưu văn hóa toàn cầu.',
    words: [
      { word: 'heritage', ipa: '/ˈher.ɪ.tɪdʒ/', pos: 'noun', vi: 'di sản', example: 'Ha Long Bay is a UNESCO World Heritage Site.' },
      { word: 'diversity', ipa: '/daɪˈvɜː.sə.ti/', pos: 'noun', vi: 'sự đa dạng', example: 'Cultural diversity enriches our global community.' },
      { word: 'custom', ipa: '/ˈkʌs.təm/', pos: 'noun', vi: 'phong tục', example: 'Giving lucky money is a Tet custom in Vietnam.' },
      { word: 'preserve', ipa: '/prɪˈzɜːv/', pos: 'verb', vi: 'bảo tồn, giữ gìn', example: 'Museums help preserve historical artifacts.' },
      { word: 'festival', ipa: '/ˈfes.tɪ.vəl/', pos: 'noun', vi: 'lễ hội', example: 'Traditional festivals attract many visitors.' },
      { word: 'identity', ipa: '/aɪˈden.tə.ti/', pos: 'noun', vi: 'bản sắc', example: 'Language is a core part of cultural identity.' }
    ]
  },
  {
    id: 'society',
    name: 'Society',
    viName: 'Xã hội',
    color: '#14b8a6',
    icon: 'Users',
    description: 'Từ vựng về cộng đồng, tình nguyện, bình đẳng và trách nhiệm công dân.',
    words: [
      { word: 'volunteer', ipa: '/ˌvɒl.ənˈtɪər/', pos: 'noun/verb', vi: 'tình nguyện viên / tình nguyện', example: 'High school students volunteer to clean local parks.' },
      { word: 'community', ipa: '/kəˈmjuː.nə.ti/', pos: 'noun', vi: 'cộng đồng', example: 'Community service teaches empathy and teamwork.' },
      { word: 'equality', ipa: '/iˈkwɒl.ə.ti/', pos: 'noun', vi: 'sự bình đẳng', example: 'Gender equality ensures fair opportunities for all.' },
      { word: 'charity', ipa: '/ˈtʃær.ə.ti/', pos: 'noun', vi: 'từ thiện', example: 'The school raised funds for a local charity.' },
      { word: 'citizen', ipa: '/ˈsɪt.ɪ.zən/', pos: 'noun', vi: 'công dân', example: 'Responsible citizens follow traffic laws.' },
      { word: 'donate', ipa: '/dəʊˈneɪt/', pos: 'verb', vi: 'quyên góp', example: 'Students donated old books to rural schools.' }
    ]
  },
  {
    id: 'nature',
    name: 'Nature',
    viName: 'Thiên nhiên',
    color: '#16a34a',
    icon: 'Trees',
    description: 'Từ vựng về thế giới tự nhiên, động thực vật hoang dã và khí hậu.',
    words: [
      { word: 'biodiversity', ipa: '/ˌbaɪ.əʊ.daɪˈvɜː.sə.ti/', pos: 'noun', vi: 'đa dạng sinh học', example: 'National parks protect rich biodiversity.' },
      { word: 'endangered', ipa: '/ɪnˈdeɪn.dʒəd/', pos: 'adjective', vi: 'có nguy cơ tuyệt chủng', example: 'The sea turtle is an endangered species.' },
      { word: 'habitat', ipa: '/ˈhæb.ɪ.tæt/', pos: 'noun', vi: 'môi trường sống', example: 'Deforestation destroys the natural habitat of wildlife.' },
      { word: 'climate', ipa: '/ˈklaɪ.mət/', pos: 'noun', vi: 'khí hậu', example: 'Tropical climates have high humidity.' },
      { word: 'wildlife', ipa: '/ˈwaɪld.laɪf/', pos: 'noun', vi: 'động vật hoang dã', example: 'Rangers monitor wildlife in the reserve.' },
      { word: 'renewable', ipa: '/rɪˈnjuː.ə.bəl/', pos: 'adjective', vi: 'tái tạo được', example: 'Wind and solar are renewable resources.' }
    ]
  },
  {
    id: 'travel',
    name: 'Travel',
    viName: 'Du lịch',
    color: '#0369a1',
    icon: 'Plane',
    description: 'Từ vựng về du lịch sinh thái, khám phá địa điểm và trải nghiệm văn hóa.',
    words: [
      { word: 'destination', ipa: '/ˌdes.tɪˈneɪ.ʃən/', pos: 'noun', vi: 'điểm đến', example: 'Hoi An is a popular tourist destination.' },
      { word: 'ecotourism', ipa: '/ˈiː.kəʊˌtʊə.rɪ.zəm/', pos: 'noun', vi: 'du lịch sinh thái', example: 'Ecotourism promotes responsible travel to natural areas.' },
      { word: 'itinerary', ipa: '/aɪˈtɪn.ər.ər.i/', pos: 'noun', vi: 'lịch trình chuyến đi', example: 'We planned a three-day itinerary for Da Nang.' },
      { word: 'accommodation', ipa: '/əˌkɒm.əˈdeɪ.ʃən/', pos: 'noun', vi: 'chỗ ở', example: 'Book your accommodation early during holiday seasons.' },
      { word: 'explore', ipa: '/ɪkˈsplɔːr/', pos: 'verb', vi: 'khám phá', example: 'Tourists love to explore caves in Phong Nha.' },
      { word: 'souvenir', ipa: '/ˌsuː.vənˈɪər/', pos: 'noun', vi: 'quà lưu niệm', example: 'She bought a handmade souvenir at the night market.' }
    ]
  }
];

export const VOCABULARY_TOPICS = BASE_VOCABULARY_TOPICS.map((topic) => {
  const extra = TOPIC_EXTRA_WORDS[topic.id] || [];
  const extraByWord = new Map(extra.map((w) => [w.word.toLowerCase(), w]));
  const merged = topic.words.map((baseWord) => {
    const match = extraByWord.get(baseWord.word.toLowerCase());
    return match ? { ...baseWord, synonyms: match.synonyms, antonyms: match.antonyms } : baseWord;
  });
  const existingKeys = new Set(topic.words.map((w) => w.word.toLowerCase()));
  for (const item of extra) {
    if (!existingKeys.has(item.word.toLowerCase())) {
      merged.push(item);
    }
  }
  return { ...topic, words: merged };
});

export const VOCABULARY_EXERCISES = [
  // BEGINNER
  {
    id: 'v-beg-1',
    level: 'beginner',
    topic: 'environment',
    knowledgeTag: 'vocab-environment',
    exerciseType: 'visual-recognition',
    visualEmoji: '♻️',
    prompt: 'Nhìn biểu tượng ♻️ và chọn từ tiếng Anh phù hợp nhất:',
    options: ['recycle', 'pollute', 'destroy', 'consume'],
    answer: 'recycle',
    explanation: '"Recycle" (/ˌriːˈsaɪ.kəl/) có nghĩa là tái chế — phù hợp với biểu tượng mũi tên tái chế ♻️.'
  },
  {
    id: 'v-beg-2',
    level: 'beginner',
    topic: 'education',
    knowledgeTag: 'vocab-education',
    exerciseType: 'vietnamese-meaning',
    prompt: 'Từ "scholarship" có nghĩa tiếng Việt là gì?',
    options: ['Học bổng', 'Học phí', 'Thời khóa biểu', 'Bằng tốt nghiệp'],
    answer: 'Học bổng',
    explanation: '"Scholarship" (noun) là học bổng; học phí là "tuition fee", thời khóa biểu là "timetable".'
  },
  {
    id: 'v-beg-3',
    level: 'beginner',
    topic: 'health',
    knowledgeTag: 'vocab-health',
    exerciseType: 'visual-recognition',
    visualEmoji: '🥗',
    prompt: 'Biểu tượng 🥗 đại diện cho khái niệm nào sau đây?',
    options: ['balanced diet', 'air pollution', 'traffic jam', 'software bug'],
    answer: 'balanced diet',
    explanation: '"Balanced diet" nghĩa là chế độ ăn uống cân bằng, giàu rau xanh và dinh dưỡng.'
  },
  {
    id: 'v-beg-4',
    level: 'beginner',
    topic: 'travel',
    knowledgeTag: 'vocab-travel',
    exerciseType: 'matching-meaning',
    prompt: 'Chọn từ tiếng Anh tương ứng với nghĩa "điểm đến (du lịch)":',
    options: ['destination', 'souvenir', 'itinerary', 'luggage'],
    answer: 'destination',
    explanation: '"Destination" là điểm đến; "souvenir" là quà lưu niệm; "itinerary" là lịch trình.'
  },
  {
    id: 'v-beg-5',
    level: 'beginner',
    topic: 'family',
    knowledgeTag: 'vocab-family',
    exerciseType: 'basic-recognition',
    prompt: 'Từ nào chỉ "việc nhà / hộ gia đình"?',
    options: ['household', 'heritage', 'habitat', 'highway'],
    answer: 'household',
    explanation: '"Household" liên quan đến gia đình/hộ gia đình (ví dụ: household chores = việc nhà).'
  },

  // INTERMEDIATE
  {
    id: 'v-int-1',
    level: 'intermediate',
    topic: 'technology',
    knowledgeTag: 'word-family',
    exerciseType: 'pos-identification',
    prompt: 'Chọn dạng từ đúng để điền vào chỗ trống: "Rapid ______ progress has changed how students learn."',
    options: ['technological', 'technology', 'technologically', 'technologist'],
    answer: 'technological',
    explanation: 'Trước danh từ "progress" cần một tính từ (adjective) bổ nghĩa -> "technological".'
  },
  {
    id: 'v-int-2',
    level: 'intermediate',
    topic: 'environment',
    knowledgeTag: 'vocab-environment',
    exerciseType: 'context-choice',
    prompt: 'Chọn từ phù hợp ngữ cảnh: "Planting more trees is an effective way to ______ soil erosion."',
    options: ['prevent', 'donate', 'explore', 'invent'],
    answer: 'prevent',
    explanation: '"Prevent" (ngăn ngừa) phù hợp với cụm "prevent soil erosion" (ngăn ngừa xói mòn đất).'
  },
  {
    id: 'v-int-3',
    level: 'intermediate',
    topic: 'society',
    knowledgeTag: 'vocab-society',
    exerciseType: 'fill-in-blank',
    prompt: 'Điền từ thích hợp: "High school students often ______ to clean up the local beach."',
    options: ['volunteer', 'pollute', 'hesitate', 'ignore'],
    answer: 'volunteer',
    explanation: '"Volunteer to + V" nghĩa là tình nguyện làm việc gì đó cho cộng đồng.'
  },
  {
    id: 'v-int-4',
    level: 'intermediate',
    topic: 'education',
    knowledgeTag: 'word-family',
    exerciseType: 'pos-identification',
    prompt: 'Chọn từ loại đúng: "She ______ completed the STEM project ahead of schedule."',
    options: ['successfully', 'success', 'succeed', 'successful'],
    answer: 'successfully',
    explanation: 'Đứng trước động từ "completed" để bổ nghĩa cho hành động, ta cần trạng từ (adverb) -> "successfully".'
  },
  {
    id: 'v-int-5',
    level: 'intermediate',
    topic: 'culture',
    knowledgeTag: 'vocab-culture',
    exerciseType: 'near-synonym',
    prompt: 'Phân biệt từ gần nghĩa: Từ nào mang nghĩa "bảo tồn, giữ gìn di sản văn hóa lâu đời"?',
    options: ['preserve', 'observe', 'deserve', 'reserve'],
    answer: 'preserve',
    explanation: '"Preserve" = bảo tồn, giữ gìn nguyên vẹn; "observe" = quan sát; "deserve" = xứng đáng; "reserve" = đặt trước/dự trữ.'
  },

  // ADVANCED
  {
    id: 'v-adv-1',
    level: 'advanced',
    topic: 'environment',
    knowledgeTag: 'vocab-advanced',
    exerciseType: 'passage-context',
    prompt: 'Đọc đoạn văn: "Unlike fossil fuels, solar and wind power are viable alternatives that minimize ecological damage." Từ "viable" gần nghĩa nhất với:',
    options: ['feasible and sustainable', 'expensive and rare', 'harmful and outdated', 'temporary and weak'],
    answer: 'feasible and sustainable',
    explanation: 'Trong ngữ cảnh năng lượng sạch thay thế nhiên liệu hóa thạch, "viable" mang nghĩa khả thi, có thể duy trì lâu dài.'
  },
  {
    id: 'v-adv-2',
    level: 'advanced',
    topic: 'technology',
    knowledgeTag: 'word-formation',
    exerciseType: 'word-formation',
    prompt: 'Word Formation: "The ______ (create) of an adaptive learning engine requires clean data."',
    options: ['creation', 'creative', 'creatively', 'creator'],
    answer: 'creation',
    explanation: 'Sau mạo từ "The" và trước giới từ "of", ta cần danh từ chỉ quá trình tạo ra -> "creation".'
  },
  {
    id: 'v-adv-3',
    level: 'advanced',
    topic: 'nature',
    knowledgeTag: 'vocab-advanced',
    exerciseType: 'synonym-antonym',
    prompt: 'Tìm từ TRÁI NGHĨA (antonym) với "endangered" trong cụm "endangered species":',
    options: ['abundant', 'vulnerable', 'threatened', 'rare'],
    answer: 'abundant',
    explanation: '"Endangered" (có nguy cơ tuyệt chủng/khan hiếm) trái nghĩa với "abundant" (dồi dào, phong phú).'
  },
  {
    id: 'v-adv-4',
    level: 'advanced',
    topic: 'education',
    knowledgeTag: 'confusing-words',
    exerciseType: 'confusing-words',
    prompt: 'Phân biệt từ dễ nhầm lẫn: "The school organized an ______ trip to the science museum."',
    options: ['educational', 'educated', 'educator', 'education'],
    answer: 'educational',
    explanation: '"Educational" = mang tính giáo dục (dùng cho chuyến đi, chương trình, tài liệu); "educated" = có học thức (dùng cho người).'
  },
  {
    id: 'v-adv-5',
    level: 'advanced',
    topic: 'society',
    knowledgeTag: 'passage-cloze',
    exerciseType: 'passage-cloze',
    prompt: 'Điền từ vào đoạn văn: "Effective ______ between teachers and students fosters a supportive learning environment."',
    options: ['communication', 'communicative', 'communicate', 'communicator'],
    answer: 'communication',
    explanation: 'Sau tính từ "Effective" cần danh từ làm chủ ngữ cho động từ "fosters" -> "communication".'
  }
];

