// ENGLISH DUNGEON – Cute Fantasy 3D RPG Data (A1–B2)

export const CUTE_CLASSES = [
  {
    id: 'warrior',
    name: 'Warrior',
    viName: 'Chiến Binh Pastel',
    emoji: '⚔️',
    desc: 'HP cao, bảo vệ đồng đội với thanh kiếm ánh sao.',
    baseHp: 130,
    atk: 22,
    defaultSkin: '#f9a8d4'
  },
  {
    id: 'mage',
    name: 'Mage',
    viName: 'Pháp Sư Lavender',
    emoji: '🪄',
    desc: 'Phép thuật rực rỡ, chiêu thức Magic gây sát thương lớn.',
    baseHp: 105,
    atk: 26,
    defaultSkin: '#c4b5fd'
  },
  {
    id: 'archer',
    name: 'Archer',
    viName: 'Cung Thủ Bầu Trời',
    emoji: '🏹',
    desc: 'Nhanh nhẹn, bắn tên chuẩn xác theo chuỗi Combo.',
    baseHp: 115,
    atk: 24,
    defaultSkin: '#7dd3fc'
  },
  {
    id: 'rogue',
    name: 'Rogue',
    viName: 'Đạo Chích Bạc Hà',
    emoji: '🗡️',
    desc: 'Linh hoạt, bạo kích cao khi trả lời đúng liên tiếp.',
    baseHp: 110,
    atk: 25,
    defaultSkin: '#6ee7b7'
  }
];

export const PET_COMPANIONS = [
  {
    id: 'mochi-bunny',
    name: 'Mochi Bunny',
    emoji: '🐰',
    color: 0xfbcfe8,
    perk: '+4 ATK & +10% Gold thưởng',
    priceGems: 0,
    greeting: 'Chíp chíp! Mochi sẽ cổ vũ bạn học từ vựng thật vui!'
  },
  {
    id: 'lumi-fox',
    name: 'Lumi Fox',
    emoji: '🦊',
    color: 0xfdba74,
    perk: '+6 ATK & +15% EXP',
    priceGems: 15,
    greeting: 'Lumi đây! Cùng mình giải mã các câu đố ngữ pháp nhé!'
  },
  {
    id: 'puff-dragon',
    name: 'Puff Dragon',
    emoji: '🐲',
    color: 0xa78bfa,
    perk: '+8 ATK & +12 Heal mỗi trận',
    priceGems: 25,
    greeting: 'Khè nhẹ! Puff sẽ bảo vệ bạn trước mọi Boss!'
  },
  {
    id: 'starry-cat',
    name: 'Starry Cat',
    emoji: '🐱',
    color: 0x7dd3fc,
    perk: '+5 ATK & +1 Gem mỗi Boss',
    priceGems: 20,
    greeting: 'Meow~ Hôm nay bạn muốn chinh phục thế giới nào?'
  }
];

export const CUTE_WORLDS = [
  {
    id: 'magic-forest',
    name: 'Magic Forest',
    focus: 'Vocabulary',
    cefr: 'A1',
    subtitle: 'Khu rừng phép thuật • Từ vựng cơ bản (A1)',
    skyColor: 0xe0f2fe,
    fogColor: 0xdbeafe,
    floorColor: 0xbbf7d0,
    accentHex: '#a78bfa',
    npc: {
      name: 'Fairy Pip',
      x: -5,
      z: -4,
      dialogue: 'Chào bạn nhỏ! Trong Magic Forest (A1), hãy dùng kiến thức Từ vựng để kết bạn với các sinh vật đáng yêu và mở rương kho báu nhé!'
    },
    chests: [
      { id: 'mf-c1', x: 6, z: -5, gold: 45, gems: 3 },
      { id: 'mf-c2', x: -6, z: 5, gold: 40, gems: 2 }
    ],
    monsters: [
      { id: 'mf-m1', name: 'Mochi Slime', hp: 55, atk: 8, exp: 40, gold: 30, gems: 2, x: 4, z: 2, color: 0xf9a8d4, isBoss: false },
      { id: 'mf-m2', name: 'Leaf Sprite', hp: 70, atk: 10, exp: 50, gold: 35, gems: 2, x: -3, z: 5, color: 0x6ee7b7, isBoss: false },
      { id: 'mf-boss', name: 'Blossom Guardian (BOSS)', hp: 115, atk: 14, exp: 110, gold: 90, gems: 6, x: 0, z: -8.5, color: 0xc084fc, isBoss: true }
    ]
  },
  {
    id: 'candy-castle',
    name: 'Candy Castle',
    focus: 'Grammar',
    cefr: 'A2',
    subtitle: 'Lâu đài kẹo ngọt • Ngữ pháp (A2)',
    skyColor: 0xfce7f3,
    fogColor: 0xfbcfe8,
    floorColor: 0xfef3c7,
    accentHex: '#f472b6',
    npc: {
      name: 'Chef Macaron',
      x: -5,
      z: -4,
      dialogue: 'Chào mừng tới Candy Castle (A2)! Lâu đài này vận hành bằng những câu tiếng Anh chuẩn ngữ pháp. Sẵn sàng thử tài chưa?'
    },
    chests: [
      { id: 'cc-c1', x: 6, z: -5, gold: 60, gems: 4 },
      { id: 'cc-c2', x: -6, z: 5, gold: 55, gems: 3 }
    ],
    monsters: [
      { id: 'cc-m1', name: 'Jelly Golem', hp: 80, atk: 12, exp: 60, gold: 45, gems: 3, x: 4, z: 2, color: 0xf472b6, isBoss: false },
      { id: 'cc-m2', name: 'Cupcake Imp', hp: 95, atk: 14, exp: 75, gold: 55, gems: 3, x: -4, z: 5, color: 0xfbbf24, isBoss: false },
      { id: 'cc-boss', name: 'Sugar King (BOSS)', hp: 155, atk: 18, exp: 150, gold: 130, gems: 8, x: 0, z: -8.5, color: 0xfb7185, isBoss: true }
    ]
  },
  {
    id: 'ice-kingdom',
    name: 'Ice Kingdom',
    focus: 'Listening & Reading',
    cefr: 'B1',
    subtitle: 'Vương quốc băng giá • Nghe & Đọc hiểu (B1)',
    skyColor: 0xe0f2fe,
    fogColor: 0xbae6fd,
    floorColor: 0xe0f2fe,
    accentHex: '#38bdf8',
    npc: {
      name: 'Princess Snowflake',
      x: -5,
      z: -4,
      dialogue: 'Ice Kingdom (B1) thử thách đôi tai và khả năng đọc hiểu thư cổ của bạn. Hãy lắng nghe thật kỹ nhé!'
    },
    chests: [
      { id: 'ik-c1', x: 6, z: -5, gold: 80, gems: 5 },
      { id: 'ik-c2', x: -6, z: 5, gold: 75, gems: 4 }
    ],
    monsters: [
      { id: 'ik-m1', name: 'Snow Puff', hp: 105, atk: 15, exp: 85, gold: 60, gems: 4, x: 4, z: 2, color: 0x7dd3fc, isBoss: false },
      { id: 'ik-m2', name: 'Crystal Owl', hp: 120, atk: 17, exp: 95, gold: 70, gems: 4, x: -4, z: 5, color: 0x93c5fd, isBoss: false },
      { id: 'ik-boss', name: 'Frost Queen (BOSS)', hp: 195, atk: 22, exp: 200, gold: 170, gems: 10, x: 0, z: -8.5, color: 0x38bdf8, isBoss: true }
    ]
  },
  {
    id: 'dragon-valley',
    name: 'Dragon Valley',
    focus: 'Communication & Boss',
    cefr: 'B2',
    subtitle: 'Thung lũng rồng • Giao tiếp & Thử thách tổng hợp (B2)',
    skyColor: 0xf3e8ff,
    fogColor: 0xe9d5ff,
    floorColor: 0xfde68a,
    accentHex: '#8b5cf6',
    npc: {
      name: 'Dragon Keeper Kai',
      x: -5,
      z: -4,
      dialogue: 'Chào mừng đến Dragon Valley (B2)! Đây là nơi hội tụ cả Từ vựng, Ngữ pháp, Nghe, Đọc và Giao tiếp. Hãy tỏa sáng!'
    },
    chests: [
      { id: 'dv-c1', x: 6, z: -5, gold: 110, gems: 6 },
      { id: 'dv-c2', x: -6, z: 5, gold: 100, gems: 5 }
    ],
    monsters: [
      { id: 'dv-m1', name: 'Baby Wyvern', hp: 135, atk: 18, exp: 115, gold: 80, gems: 5, x: 4, z: 2, color: 0xa78bfa, isBoss: false },
      { id: 'dv-m2', name: 'Star Drake', hp: 150, atk: 20, exp: 130, gold: 90, gems: 5, x: -4, z: 5, color: 0xf472b6, isBoss: false },
      { id: 'dv-boss', name: 'Celestial Dragon (FINAL BOSS)', hp: 240, atk: 25, exp: 280, gold: 240, gems: 15, x: 0, z: -8.5, color: 0xfbbf24, isBoss: true }
    ]
  }
];

export const VOCAB_CARDS_A1_B2 = [
  // A1 (Magic Forest)
  { word: 'blossom', ipa: '/ˈblɒs.əm/', vi: 'bông hoa, nở hoa', emoji: '🌸', cefr: 'A1', example: 'Cherry trees blossom in spring.' },
  { word: 'castle', ipa: '/ˈkɑː.səl/', vi: 'lâu đài', emoji: '🏰', cefr: 'A1', example: 'The candy castle looks colorful.' },
  { word: 'forest', ipa: '/ˈfɒr.ɪst/', vi: 'khu rừng', emoji: '🌲', cefr: 'A1', example: 'Cute animals live in the magic forest.' },
  { word: 'lantern', ipa: '/ˈlæn.tən/', vi: 'đèn lồng', emoji: '🏮', cefr: 'A1', example: 'She carries a glowing lantern.' },
  { word: 'library', ipa: '/ˈlaɪ.brer.i/', vi: 'thư viện', emoji: '📚', cefr: 'A1', example: 'We read English books in the library.' },
  { word: 'friendship', ipa: '/ˈfrend.ʃɪp/', vi: 'tình bạn', emoji: '🤝', cefr: 'A1', example: 'Friendship makes our adventure joyful.' },

  // A2 (Candy Castle)
  { word: 'compass', ipa: '/ˈkʌm.pəs/', vi: 'la bàn', emoji: '🧭', cefr: 'A2', example: 'Explorers use a compass to find north.' },
  { word: 'snowflake', ipa: '/ˈsnəʊ.fleɪk/', vi: 'bông tuyết', emoji: '❄️', cefr: 'A2', example: 'Every snowflake has a unique shape.' },
  { word: 'treasure', ipa: '/ˈtreʒ.ər/', vi: 'kho báu', emoji: '💎', cefr: 'A2', example: 'We found a chest full of treasure.' },
  { word: 'adventure', ipa: '/ədˈven.tʃər/', vi: 'cuộc phiêu lưu', emoji: '🗺️', cefr: 'A2', example: 'Every dungeon room is a new adventure.' },
  { word: 'celebrate', ipa: '/ˈsel.ɪ.breɪt/', vi: 'ăn mừng, kỷ niệm', emoji: '🎉', cefr: 'A2', example: 'They celebrate their victory together.' },
  { word: 'discovery', ipa: '/dɪˈskʌv.ər.i/', vi: 'sự khám phá', emoji: '🔍', cefr: 'A2', example: 'Learning new words feels like a discovery.' },

  // B1 (Ice Kingdom)
  { word: 'courage', ipa: '/ˈkʌr.ɪdʒ/', vi: 'lòng dũng cảm', emoji: '🦁', cefr: 'B1', example: 'She showed great courage during the quest.' },
  { word: 'curiosity', ipa: '/ˌkjʊə.riˈɒs.ə.ti/', vi: 'sự tò mò, ham học hỏi', emoji: '✨', cefr: 'B1', example: 'Curiosity helps students learn faster.' },
  { word: 'accomplish', ipa: '/əˈkʌm.plɪʃ/', vi: 'hoàn thành, đạt được', emoji: '🏆', cefr: 'B1', example: 'You can accomplish your daily goals.' },
  { word: 'challenge', ipa: '/ˈtʃæl.ɪndʒ/', vi: 'thử thách', emoji: '⚡', cefr: 'B1', example: 'The Ice Queen gave us a listening challenge.' },
  { word: 'protection', ipa: '/prəˈtek.ʃən/', vi: 'sự bảo vệ', emoji: '🛡️', cefr: 'B1', example: 'A magic shield offers protection in battle.' },
  { word: 'encourage', ipa: '/ɪnˈkʌr.ɪdʒ/', vi: 'khích lệ, động viên', emoji: '💖', cefr: 'B1', example: 'Pets encourage players to keep practicing.' },

  // B2 (Dragon Valley)
  { word: 'harmonious', ipa: '/hɑːˈməʊ.ni.əs/', vi: 'hài hòa, hòa thuận', emoji: '🎶', cefr: 'B2', example: 'Pets and heroes live in a harmonious world.' },
  { word: 'perseverance', ipa: '/ˌpɜː.sɪˈvɪə.rəns/', vi: 'sự kiên trì', emoji: '🌟', cefr: 'B2', example: 'Perseverance leads to mastery in English.' },
  { word: 'resilient', ipa: '/rɪˈzɪl.i.ənt/', vi: 'kiên cường, bền bỉ', emoji: '🐲', cefr: 'B2', example: 'A resilient learner never gives up on hard grammar.' },
  { word: 'ingenious', ipa: '/ɪnˈdʒiː.ni.əs/', vi: 'khéo léo, tài tình', emoji: '💡', cefr: 'B2', example: 'She found an ingenious way to solve the puzzle.' },
  { word: 'collaboration', ipa: '/kəˌlæb.əˈreɪ.ʃən/', vi: 'sự hợp tác', emoji: '🤲', cefr: 'B2', example: 'Collaboration between hero and pet brings victory.' },
  { word: 'transform', ipa: '/trænsˈfɔːm/', vi: 'biến đổi, chuyển hóa', emoji: '🦋', cefr: 'B2', example: 'Daily practice can transform your English skills.' }
];

// 6 MINI-GAMES DATA
export const MINI_GAMES = {
  'word-hunt': {
    title: '1. Word Hunt (Tìm đồ vật)',
    desc: 'Tìm đúng biểu tượng đồ vật dựa trên từ tiếng Anh & phát âm!',
    items: [
      { id: 'wh1', word: 'compass', vi: 'la bàn', target: '🧭', options: ['🧭', '🏰', '🌸', '💎'], cefr: 'A2', explanation: '"Compass" là chiếc la bàn dùng để định hướng.' },
      { id: 'wh2', word: 'castle', vi: 'lâu đài', target: '🏰', options: ['❄️', '🏰', '🦁', '🧪'], cefr: 'A1', explanation: '"Castle" nghĩa là lâu đài.' },
      { id: 'wh3', word: 'snowflake', vi: 'bông tuyết', target: '❄️', options: ['🌸', '🧭', '❄️', '💎'], cefr: 'A2', explanation: '"Snowflake" nghĩa là bông tuyết.' },
      { id: 'wh4', word: 'treasure', vi: 'kho báu', target: '💎', options: ['💎', '🧪', '📖', '🛡️'], cefr: 'A2', explanation: '"Treasure" là kho báu / châu báu.' }
    ]
  },
  'word-match': {
    title: '2. Word Match (Ghép từ & nghĩa)',
    desc: 'Chọn nghĩa tiếng Việt đúng với từ tiếng Anh hiển thị.',
    items: [
      { id: 'wm1', word: 'blossom', vi: 'nở hoa / bông hoa', options: ['nở hoa / bông hoa', 'lâu đài', 'ngọn núi', 'bão tuyết'], cefr: 'A1', explanation: '"Blossom" (/ˈblɒs.əm/) nghĩa là nở hoa hoặc bông hoa.' },
      { id: 'wm2', word: 'courage', vi: 'lòng dũng cảm', options: ['sự sợ hãi', 'lòng dũng cảm', 'cơn buồn ngủ', 'sự vội vàng'], cefr: 'B1', explanation: '"Courage" là lòng dũng cảm, can đảm.' },
      { id: 'wm3', word: 'perseverance', vi: 'sự kiên trì', options: ['sự bỏ cuộc', 'sự kiên trì', 'sự may mắn', 'sự lười biếng'], cefr: 'B2', explanation: '"Perseverance" nghĩa là sự kiên trì bền bỉ.' }
    ]
  },
  'listen-find': {
    title: '3. Listen & Find (Nghe & Chọn)',
    desc: 'Nhấn nút Nghe âm thanh và chọn đáp án chính xác!',
    items: [
      { id: 'lf1', audio: 'The cute bunny is eating a sweet carrot in the magic forest.', prompt: 'Chú thỏ đang ăn gì trong khu rừng?', options: ['A sweet carrot', 'An ice cream', 'A green apple', 'A chocolate cake'], answer: 'A sweet carrot', cefr: 'A1', explanation: 'Câu nói: "eating a sweet carrot in the magic forest."' },
      { id: 'lf2', audio: 'To open the candy gate, you must say the magic password politely.', prompt: 'Để mở cổng kẹo, bạn cần làm gì?', options: ['Say the magic password politely', 'Jump over the wall', 'Find a golden hammer', 'Run away quickly'], answer: 'Say the magic password politely', cefr: 'A2', explanation: 'Câu nói: "you must say the magic password politely."' },
      { id: 'lf3', audio: 'Although the ice kingdom is cold, friendship keeps everyone warm.', prompt: 'Điều gì giữ mọi người ấm áp ở vương quốc băng?', options: ['Friendship', 'A campfire', 'Thick blankets', 'Hot tea'], answer: 'Friendship', cefr: 'B1', explanation: 'Câu nói: "friendship keeps everyone warm."' }
    ]
  },
  'magic-sentence': {
    title: '4. Magic Sentence (Sắp xếp câu phép thuật)',
    desc: 'Nhấn vào từng từ theo đúng thứ tự để tạo thành câu tiếng Anh hoàn chỉnh!',
    items: [
      { id: 'ms1', words: ['English', 'is', 'fun', 'to', 'learn'], answer: 'English is fun to learn', vi: 'Học tiếng Anh thật vui.', cefr: 'A1', explanation: 'Trật tự: Chủ ngữ (English) + is + tính từ (fun) + to V (to learn).' },
      { id: 'ms2', words: ['She', 'has', 'finished', 'her', 'quest'], answer: 'She has finished her quest', vi: 'Cô ấy đã hoàn thành nhiệm vụ của mình.', cefr: 'A2', explanation: 'Hiện tại hoàn thành: S (She) + has + V3 (finished) + O (her quest).' },
      { id: 'ms3', words: ['If', 'we', 'practice', 'daily', 'we', 'improve'], answer: 'If we practice daily we improve', vi: 'Nếu luyện tập hàng ngày, chúng ta sẽ tiến bộ.', cefr: 'B1', explanation: 'Câu điều kiện loại 0/1 diễn tả quy luật tự nhiên.' }
    ]
  },
  'talk-npc': {
    title: '5. Talk to NPC (Hội thoại tiếng Anh)',
    desc: 'Chọn câu trả lời giao tiếp tự nhiên & lịch sự nhất với NPC!',
    items: [
      { id: 'tn1', npc: 'Fairy Pip', npcLine: 'Welcome to Magic Forest! How are you feeling today?', options: ['I feel excited and ready to learn!', 'Yesterday I went to sleep.', 'Because it is raining.', 'Blue and pink.'], answer: 'I feel excited and ready to learn!', cefr: 'A1', explanation: 'Hỏi thăm cảm xúc ("How are you feeling?") -> trả lời bằng tính từ chỉ cảm xúc.' },
      { id: 'tn2', npc: 'Chef Macaron', npcLine: 'Would you like some strawberry tea before your battle?', options: ['Yes, please! That’s very kind of you.', 'No, I am a teacher.', 'It is on the table yesterday.', 'Where is the train station?'], answer: 'Yes, please! That’s very kind of you.', cefr: 'A2', explanation: 'Đáp lại lời mời lịch sự ("Would you like...?") -> "Yes, please!..."' },
      { id: 'tn3', npc: 'Dragon Keeper Kai', npcLine: 'Could you tell me why perseverance matters in learning English?', options: ['Because consistent effort helps us overcome difficult grammar and remember vocabulary.', 'Yes, I could.', 'It was invented in 1990.', 'I don’t have a pen.'], answer: 'Because consistent effort helps us overcome difficult grammar and remember vocabulary.', cefr: 'B2', explanation: 'Câu hỏi "why" đòi hỏi lời giải thích hợp lý về vai trò của sự kiên trì.' }
    ]
  },
  'boss-quiz': {
    title: '6. Boss Quiz (Thử thách tổng hợp)',
    desc: 'Kết hợp Từ vựng, Ngữ pháp, Nghe & Đọc để chinh phục Boss!',
    items: [
      { id: 'bq1', module: 'grammar', prompt: 'By the time we reached the Candy Castle, the festival ______.', options: ['had already begun', 'already begins', 'has begun', 'is beginning'], answer: 'had already begun', cefr: 'B1', explanation: 'Hành động xảy ra trước một mốc quá khứ ("reached") -> Past Perfect (had already begun).' },
      { id: 'bq2', module: 'reading', passage: 'Ancient Scroll: "Only those who speak kindly and practice every day can awaken the Celestial Dragon’s blessing."', prompt: 'Theo cuộn giấy cổ, ai có thể đánh thức phước lành của Rồng?', options: ['Those who speak kindly and practice every day', 'Those who sleep all day', 'Only warriors with heavy swords', 'People who never read books'], answer: 'Those who speak kindly and practice every day', cefr: 'B1', explanation: 'Cuộn giấy nêu rõ điều kiện: "speak kindly and practice every day".' },
      { id: 'bq3', module: 'vocabulary', prompt: 'Từ nào đồng nghĩa với "harmonious" trong "a harmonious community"?', options: ['peaceful and cooperative', 'noisy and chaotic', 'strict and cold', 'lonely and sad'], answer: 'peaceful and cooperative', cefr: 'B2', explanation: '"Harmonious" mang nghĩa hài hòa, hòa thuận và hợp tác.' }
    ]
  }
};

export const CUTE_SHOP_ITEMS = [
  { id: 'hp-potion', name: 'Strawberry HP Potion', type: 'consumable', priceGold: 25, desc: 'Hồi +50 HP ngọt ngào.' },
  { id: 'skin-lavender', name: 'Lavender Star Skin', type: 'skin', color: '#c4b5fd', priceGold: 70, desc: 'Đổi màu trang phục sang Tím Lavender lung linh.' },
  { id: 'skin-sakura', name: 'Sakura Pink Skin', type: 'skin', color: '#f9a8d4', priceGold: 70, desc: 'Đổi màu trang phục sang Hồng Phấn dễ thương.' },
  { id: 'skin-sky', name: 'Sky Mint Skin', type: 'skin', color: '#7dd3fc', priceGold: 70, desc: 'Đổi màu trang phục sang Xanh Trời mát mắt.' }
];

export const DAILY_QUESTS = [
  { id: 'dq-mini-2', title: 'Mini-Game Explorer', desc: 'Hoàn thành 2 mini-game tiếng Anh.', target: 2, rewardGold: 60, rewardGems: 4 },
  { id: 'dq-battle-2', title: 'Friendly Challenger', desc: 'Chiến thắng 2 trận đấu quái vật.', target: 2, rewardGold: 80, rewardGems: 5 },
  { id: 'dq-chest-1', title: 'Sparkle Seeker', desc: 'Mở 1 rương kho báu trong thế giới 3D.', target: 1, rewardGold: 45, rewardGems: 3 }
];

export const CUTE_BADGES = [
  { id: 'badge-first-mini', title: 'Mini-Game Star 🌟', desc: 'Hoàn thành mini-game đầu tiên.' },
  { id: 'badge-pet-friend', title: 'Pet Lover 🐾', desc: 'Sở hữu người bạn thú cưng đồng hành.' },
  { id: 'badge-combo-3', title: 'Combo Fairy ✨', desc: 'Đạt chuỗi 3 câu đúng liên tiếp trong chiến đấu.' },
  { id: 'badge-boss-clear', title: 'World Hero 🏆', desc: 'Đánh bại Boss của một thế giới.' }
];

