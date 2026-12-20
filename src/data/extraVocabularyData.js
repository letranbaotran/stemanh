// 100 High-Utility Academic, STEM & THPT Vocabulary Words
// Complete with IPA, POS, Vietnamese meanings, Synonyms, Antonyms, Word Families, and Examples.

const makeEntry = (
  word,
  ipa,
  pos,
  viMeaning,
  synonyms,
  antonyms,
  wordFamily,
  en,
  vi,
  usage
) => ({
  word,
  ipa,
  pos,
  viMeaning,
  synonyms,
  antonyms,
  wordFamily,
  examples: [{ en, vi }],
  usage
});

const wf = (noun, verb, adjective, adverb) => ({
  noun: noun ? (Array.isArray(noun) ? noun : [noun]) : [],
  verb: verb ? (Array.isArray(verb) ? verb : [verb]) : [],
  adjective: adjective ? (Array.isArray(adjective) ? adjective : [adjective]) : [],
  adverb: adverb ? (Array.isArray(adverb) ? adverb : [adverb]) : []
});

// Shared family definitions
const F_ACHIEVE = wf('achievement', 'achieve', 'achievable', '');
const F_PROTECT = wf('protection', 'protect', 'protective', 'protectively');
const F_INNOVATE = wf('innovation', 'innovate', 'innovative', 'innovatively');
const F_POLLUTE = wf(['pollution', 'pollutant'], 'pollute', 'polluted', '');
const F_BENEFIT = wf(['benefit', 'beneficiary'], 'benefit', 'beneficial', 'beneficially');
const F_DEPEND = wf('dependence', 'depend', 'dependent', 'dependently');
const F_IMPROVE = wf('improvement', 'improve', ['improved', 'improvable'], '');
const F_COMPARE = wf('comparison', 'compare', 'comparative', 'comparatively');
const F_CONNECT = wf('connection', 'connect', ['connected', 'connective'], '');
const F_DECIDE = wf('decision', 'decide', 'decisive', 'decisively');
const F_EXPAND = wf('expansion', 'expand', 'expansive', 'expansively');
const F_CONSERVE = wf('conservation', 'conserve', 'conservative', 'conservatively');
const F_PRODUCE = wf('production', 'produce', 'productive', 'productively');
const F_COOPERATE = wf('cooperation', 'cooperate', 'cooperative', 'cooperatively');
const F_SIGNIFY = wf('significance', 'signify', 'significant', 'significantly');
const F_EFFICIENT = wf('efficiency', '', ['efficient', 'inefficient'], 'efficiently');
const F_FLEXIBLE = wf('flexibility', 'flex', 'flexible', 'flexibly');
const F_ACCURATE = wf('accuracy', '', ['accurate', 'inaccurate'], 'accurately');
const F_VARY = wf('variety', 'vary', 'various', 'variously');
const F_SOLVE = wf('solution', 'solve', ['solvable', 'unsolved'], '');
const F_ATTRACT = wf('attraction', 'attract', 'attractive', 'attractively');
const F_MOTIVATE = wf('motivation', 'motivate', ['motivated', 'motivating'], '');
const F_CONTRIBUTE = wf(['contribution', 'contributor'], 'contribute', 'contributory', '');
const F_ADAPT = wf('adaptation', 'adapt', ['adaptable', 'adaptive'], '');
const F_RECOGNIZE = wf('recognition', 'recognize', 'recognizable', 'recognizably');

export const EXTRA_CURATED_DICTIONARY = {
  // 1. Achieve
  achieve: makeEntry('achieve', '/əˈtʃiːv/', 'verb', 'đạt được, hoàn thành', ['accomplish', 'attain', 'reach'], ['fail', 'miss', 'lose'], F_ACHIEVE, 'Students can achieve higher scores through consistent practice.', 'Học sinh có thể đạt điểm cao hơn nhờ luyện tập đều đặn.', 'Thường đi với tân ngữ: achieve a goal / success / results.'),
  achievement: makeEntry('achievement', '/əˈtʃiːv.mənt/', 'noun', 'thành tựu, thành tích', ['accomplishment', 'feat', 'triumph'], ['failure', 'defeat'], F_ACHIEVE, 'Winning the science competition was a proud achievement.', 'Giành giải cuộc thi khoa học là một thành tựu đáng tự hào.', 'Hay dùng: sense of achievement, remarkable achievement.'),
  achievable: makeEntry('achievable', '/əˈtʃiː.və.bəl/', 'adjective', 'có thể đạt được', ['attainable', 'feasible', 'realistic'], ['unachievable', 'impossible'], F_ACHIEVE, 'Break big projects into small, achievable targets.', 'Hãy chia dự án lớn thành những mục tiêu nhỏ có thể đạt được.', 'Dùng trước danh từ: achievable goal / target.'),
  achiever: makeEntry('achiever', '/əˈtʃiː.vər/', 'noun', 'người thành đạt, người nỗ lực', ['winner', 'performer', 'striver'], ['underachiever', 'quitter'], F_ACHIEVE, 'She is known as a high achiever in mathematics.', 'Cô ấy được biết đến là người đạt thành tích cao môn toán.', 'Cụm phổ biến: high achiever.'),

  // 2. Protect
  protect: makeEntry('protect', '/prəˈtekt/', 'verb', 'bảo vệ, che chở', ['defend', 'guard', 'shield'], ['harm', 'endanger', 'neglect'], F_PROTECT, 'We must protect endangered species and their habitats.', 'Chúng ta phải bảo vệ các loài có nguy cơ tuyệt chủng và môi trường sống của chúng.', 'Cấu trúc: protect someone/something from/against...'),
  protection: makeEntry('protection', '/prəˈtek.ʃən/', 'noun', 'sự bảo vệ', ['defense', 'safeguard', 'security'], ['exposure', 'vulnerability'], F_PROTECT, 'Environmental protection is everyone’s responsibility.', 'Bảo vệ môi trường là trách nhiệm của mọi người.', 'Cụm hay gặp: environmental protection, offer protection.'),
  protective: makeEntry('protective', '/prəˈtek.tɪv/', 'adjective', 'mang tính bảo vệ, che chắn', ['defensive', 'sheltering', 'caring'], ['negligent', 'harmful'], F_PROTECT, 'Always wear protective goggles in the chemistry lab.', 'Luôn đeo kính bảo hộ trong phòng thí nghiệm hóa học.', 'Cụm thông dụng: protective gear / clothing / goggles.'),
  protectively: makeEntry('protectively', '/prəˈtek.tɪv.li/', 'adverb', 'một cách che chở, bảo vệ', ['defensively', 'cautiously'], ['carelessly', 'recklessly'], F_PROTECT, 'The mother bird stood protectively over her nest.', 'Chim mẹ đứng che chở một cách cẩn trọng trên tổ của mình.', 'Bổ nghĩa cho động từ chỉ hành động chăm sóc, bảo vệ.'),

  // 3. Innovate
  innovate: makeEntry('innovate', '/ˈɪn.ə.veɪt/', 'verb', 'đổi mới, sáng tạo', ['modernize', 'pioneer', 'invent'], ['imitate', 'stagnate'], F_INNOVATE, 'Tech companies must constantly innovate to stay competitive.', 'Các công ty công nghệ phải liên tục đổi mới để giữ sức cạnh tranh.', 'Dùng nội động từ hoặc với in (innovate in design).'),
  innovation: makeEntry('innovation', '/ˌɪn.əˈveɪ.ʃən/', 'noun', 'sự đổi mới, phát minh mới', ['creativity', 'breakthrough', 'invention'], ['stagnation', 'tradition'], F_INNOVATE, 'Medical innovation has saved millions of lives.', 'Đổi mới y học đã cứu sống hàng triệu người.', 'Từ khóa trọng tâm chủ đề Technology & STEM.'),
  innovative: makeEntry('innovative', '/ˈɪn.ə.və.tɪv/', 'adjective', 'mang tính đổi mới, sáng tạo', ['creative', 'original', 'groundbreaking'], ['conventional', 'outdated'], F_INNOVATE, 'They proposed an innovative solution to save water.', 'Họ đề xuất một giải pháp sáng tạo để tiết kiệm nước.', 'Thường đi với: innovative idea / approach / design.'),
  innovatively: makeEntry('innovatively', '/ˈɪn.ə.və.tɪv.li/', 'adverb', 'một cách sáng tạo, đổi mới', ['creatively', 'originally'], ['conventionally', 'traditionally'], F_INNOVATE, 'The students solved the engineering challenge innovatively.', 'Các học sinh đã giải quyết thử thách kỹ thuật một cách sáng tạo.', 'Bổ nghĩa cho động từ: think / design innovatively.'),

  // 4. Pollute
  pollute: makeEntry('pollute', '/pəˈluːt/', 'verb', 'làm ô nhiễm', ['contaminate', 'taint', 'spoil'], ['purify', 'cleanse'], F_POLLUTE, 'Industrial waste can severely pollute local rivers.', 'Chất thải công nghiệp có thể làm ô nhiễm nghiêm trọng các con sông địa phương.', 'Ngoại động từ: pollute air / water / soil.'),
  pollution: makeEntry('pollution', '/pəˈluː.ʃən/', 'noun', 'sự ô nhiễm', ['contamination', 'smog', 'impurity'], ['cleanliness', 'purity'], F_POLLUTE, 'Air pollution is a major concern in crowded cities.', 'Ô nhiễm không khí là mối lo ngại lớn ở các thành phố đông đúc.', 'Danh từ không đếm được: air / water / noise pollution.'),
  polluted: makeEntry('polluted', '/pəˈluː.tɪd/', 'adjective', 'bị ô nhiễm', ['contaminated', 'dirty', 'toxic'], ['clean', 'pure', 'unpolluted'], F_POLLUTE, 'Fish cannot survive in heavily polluted water.', 'Cá không thể sống trong nguồn nước bị ô nhiễm nặng.', 'Trái nghĩa trực tiếp: unpolluted / clean.'),
  pollutant: makeEntry('pollutant', '/pəˈluː.tənt/', 'noun', 'chất gây ô nhiễm', ['contaminant', 'toxin', 'chemical'], ['purifier', 'cleanser'], F_POLLUTE, 'Carbon monoxide is a dangerous air pollutant.', 'Khí CO là một chất gây ô nhiễm không khí nguy hiểm.', 'Danh từ đếm được chỉ tác nhân gây ô nhiễm.'),

  // 5. Benefit
  benefit: makeEntry('benefit', '/ˈben.ɪ.fɪt/', 'noun', 'lợi ích; (v) mang lại lợi ích', ['advantage', 'gain', 'profit'], ['drawback', 'harm', 'disadvantage'], F_BENEFIT, 'Regular reading brings many long-term benefits.', 'Đọc sách thường xuyên mang lại nhiều lợi ích lâu dài.', 'Cụm hay gặp: benefit from (hưởng lợi từ).'),
  beneficiary: makeEntry('beneficiary', '/ˌben.ɪˈfɪʃ.ər.i/', 'noun', 'người thụ hưởng', ['recipient', 'heir', 'receiver'], ['donor', 'giver'], F_BENEFIT, 'Rural students are the main beneficiaries of the scholarship.', 'Học sinh vùng nông thôn là những người thụ hưởng chính của học bổng.', 'Chỉ người hoặc tổ chức nhận lợi ích.'),
  beneficial: makeEntry('beneficial', '/ˌben.ɪˈfɪʃ.əl/', 'adjective', 'có lợi, hữu ích', ['helpful', 'advantageous', 'favorable'], ['harmful', 'detrimental'], F_BENEFIT, 'A balanced diet is beneficial to your health.', 'Chế độ ăn cân bằng rất có lợi cho sức khỏe của bạn.', 'Cấu trúc: be beneficial to/for someone.'),
  beneficially: makeEntry('beneficially', '/ˌben.ɪˈfɪʃ.əl.i/', 'adverb', 'một cách có lợi', ['helpfully', 'favorably'], ['harmfully', 'adversely'], F_BENEFIT, 'The new policy affected small schools beneficially.', 'Chính sách mới đã tác động tích cực đến các trường nhỏ.', 'Bổ nghĩa cho động từ tác động.'),

  // 6. Depend
  depend: makeEntry('depend', '/dɪˈpend/', 'verb', 'phụ thuộc, tùy thuộc', ['rely', 'count', 'hinge'], ['be independent', 'stand alone'], F_DEPEND, 'Your exam result will depend on how well you prepare.', 'Kết quả thi của bạn sẽ phụ thuộc vào mức độ chuẩn bị.', 'Luôn đi với giới từ "on": depend on.'),
  dependence: makeEntry('dependence', '/dɪˈpen.dəns/', 'noun', 'sự phụ thuộc', ['reliance', 'subordination'], ['independence', 'autonomy'], F_DEPEND, 'Reducing dependence on fossil fuels is essential.', 'Giảm sự phụ thuộc vào nhiên liệu hóa thạch là điều thiết yếu.', 'Giới từ đi kèm: dependence on.'),
  dependent: makeEntry('dependent', '/dɪˈpen.dənt/', 'adjective', 'phụ thuộc vào', ['reliant', 'conditional'], ['independent', 'self-reliant'], F_DEPEND, 'Many ecosystems are dependent on clean rainfall.', 'Nhiều hệ sinh thái phụ thuộc vào lượng mưa sạch.', 'Cấu trúc: be dependent on.'),
  dependently: makeEntry('dependently', '/dɪˈpen.dənt.li/', 'adverb', 'một cách phụ thuộc', ['reliantly'], ['independently', 'freely'], F_DEPEND, 'The two variables behave dependently in this experiment.', 'Hai biến số hoạt động phụ thuộc nhau trong thí nghiệm này.', 'Trái nghĩa phổ biến: independently.'),

  // 7. Improve
  improve: makeEntry('improve', '/ɪmˈpruːv/', 'verb', 'cải thiện, nâng cao', ['enhance', 'upgrade', 'boost'], ['worsen', 'deteriorate', 'decline'], F_IMPROVE, 'Listening to podcasts can quickly improve your pronunciation.', 'Nghe podcast có thể nhanh chóng cải thiện phát âm của bạn.', 'Dùng được cả nội động từ và ngoại động từ.'),
  improvement: makeEntry('improvement', '/ɪmˈpruːv.mənt/', 'noun', 'sự cải thiện, tiến bộ', ['progress', 'advancement', 'upgrade'], ['decline', 'worsening'], F_IMPROVE, 'There has been a noticeable improvement in his writing.', 'Đã có một sự tiến bộ rõ rệt trong bài viết của cậu ấy.', 'Cụm hay dùng: room for improvement.'),
  improved: makeEntry('improved', '/ɪmˈpruːvd/', 'adjective', 'được cải tiến, tốt hơn', ['enhanced', 'upgraded', 'better'], ['worsened', 'inferior'], F_IMPROVE, 'The improved battery lasts twice as long.', 'Pin được cải tiến có thời lượng gấp đôi.', 'Dùng trước danh từ chỉ sản phẩm, phiên bản mới.'),
  improvable: makeEntry('improvable', '/ɪmˈpruː.və.bəl/', 'adjective', 'có thể cải thiện được', ['fixable', 'correctable'], ['unimprovable', 'hopeless'], F_IMPROVE, 'Every draft is improvable with careful editing.', 'Mọi bản nháp đều có thể cải thiện nếu biên tập kỹ.', 'Nhấn mạnh khả năng nâng cấp thêm.'),

  // 8. Compare
  compare: makeEntry('compare', '/kəmˈpeər/', 'verb', 'so sánh, đối chiếu', ['contrast', 'liken', 'evaluate'], ['ignore', 'separate'], F_COMPARE, 'Compare the two graphs before writing your conclusion.', 'Hãy so sánh hai biểu đồ trước khi viết kết luận.', 'Cấu trúc: compare A with/to B.'),
  comparison: makeEntry('comparison', '/kəmˈpær.ɪ.sən/', 'noun', 'sự so sánh', ['contrast', 'similarity', 'parallel'], ['difference', 'disparity'], F_COMPARE, 'In comparison with last year, scores rose by 12%.', 'So với năm ngoái, điểm số đã tăng 12%.', 'Cụm cố định: in comparison with, by comparison.'),
  comparative: makeEntry('comparative', '/kəmˈpær.ə.tɪv/', 'adjective', 'tương đối; so sánh', ['relative', 'parallel'], ['absolute', 'unrelated'], F_COMPARE, 'They live in comparative comfort near the campus.', 'Họ sống khá thoải mái gần khuôn viên trường.', 'Cũng dùng trong ngữ pháp: comparative adjective (tính từ so sánh hơn).'),
  comparatively: makeEntry('comparatively', '/kəmˈpær.ə.tɪv.li/', 'adverb', 'tương đối, một cách so sánh', ['relatively', 'moderately'], ['absolutely', 'extremely'], F_COMPARE, 'This grammar topic is comparatively easy to master.', 'Chuyên đề ngữ pháp này tương đối dễ nắm vững.', 'Dùng trước tính từ hoặc trạng từ.'),

  // 9. Connect
  connect: makeEntry('connect', '/kəˈnekt/', 'verb', 'kết nối, liên kết', ['link', 'join', 'unite'], ['disconnect', 'separate', 'divide'], F_CONNECT, 'The bridge connects the island to the mainland.', 'Cây cầu kết nối hòn đảo với đất liền.', 'Giới từ đi kèm: connect A to/with B.'),
  connection: makeEntry('connection', '/kəˈnek.ʃən/', 'noun', 'sự kết nối, mối liên hệ', ['link', 'bond', 'relationship'], ['disconnection', 'separation'], F_CONNECT, 'There is a strong connection between sleep and memory.', 'Có một mối liên hệ chặt chẽ giữa giấc ngủ và trí nhớ.', 'Cụm hay gặp: internet connection, connection between A and B.'),
  connected: makeEntry('connected', '/kəˈnek.tɪd/', 'adjective', 'được kết nối, có liên quan', ['linked', 'related', 'joined'], ['disconnected', 'unrelated'], F_CONNECT, 'Make sure your laptop is connected to Wi-Fi.', 'Hãy đảm bảo máy tính của bạn đã kết nối Wi-Fi.', 'Cấu trúc: be connected to/with.'),
  connective: makeEntry('connective', '/kəˈnek.tɪv/', 'adjective', 'có tính liên kết', ['linking', 'binding'], ['separating', 'divisive'], F_CONNECT, 'Connective words like "however" make essays flow smoothly.', 'Các từ nối như "however" giúp bài luận trôi chảy.', 'Dùng trong sinh học (connective tissue) và ngôn ngữ học.'),

  // 10. Decide
  decide: makeEntry('decide', '/dɪˈsaɪd/', 'verb', 'quyết định, lựa chọn', ['choose', 'determine', 'resolve'], ['hesitate', 'waver'], F_DECIDE, 'We need to decide which topic to present next week.', 'Chúng ta cần quyết định sẽ thuyết trình chủ đề nào tuần tới.', 'Cấu trúc: decide to V / decide on + Noun.'),
  decision: makeEntry('decision', '/dɪˈsɪʒ.ən/', 'noun', 'sự quyết định', ['choice', 'resolution', 'verdict'], ['indecision', 'hesitation'], F_DECIDE, 'Choosing a major is an important decision.', 'Chọn chuyên ngành là một quyết định quan trọng.', 'Động từ đi kèm: make a decision.'),
  decisive: makeEntry('decisive', '/dɪˈsaɪ.sɪv/', 'adjective', 'quyết đoán; mang tính quyết định', ['determined', 'crucial', 'conclusive'], ['indecisive', 'hesitant'], F_DECIDE, 'Quick thinking was the decisive factor in the match.', 'Tư duy nhanh là yếu tố quyết định trong trận đấu.', 'Trái nghĩa: indecisive (do dự).'),
  decisively: makeEntry('decisively', '/dɪˈsaɪ.sɪv.li/', 'adverb', 'một cách quyết đoán', ['firmly', 'resolutely'], ['hesitantly', 'indecisively'], F_DECIDE, 'The team leader acted decisively during the crisis.', 'Trưởng nhóm đã hành động quyết đoán trong lúc khủng hoảng.', 'Bổ nghĩa cho động từ hành động.'),

  // 11. Expand
  expand: makeEntry('expand', '/ɪkˈspænd/', 'verb', 'mở rộng, phát triển thêm', ['enlarge', 'broaden', 'extend'], ['shrink', 'contract', 'narrow'], F_EXPAND, 'Reading daily helps expand your English vocabulary.', 'Đọc hàng ngày giúp mở rộng vốn từ vựng tiếng Anh của bạn.', 'Hay dùng: expand vocabulary / business / horizons.'),
  expansion: makeEntry('expansion', '/ɪkˈspæn.ʃən/', 'noun', 'sự mở rộng, bành trướng', ['growth', 'enlargement', 'extension'], ['contraction', 'reduction'], F_EXPAND, 'The expansion of online learning reached remote areas.', 'Sự mở rộng của học trực tuyến đã vươn tới vùng sâu vùng xa.', 'Danh từ của expand.'),
  expansive: makeEntry('expansive', '/ɪkˈspæn.sɪv/', 'adjective', 'rộng lớn, bao quát; cởi mở', ['vast', 'broad', 'comprehensive'], ['narrow', 'restricted'], F_EXPAND, 'The observatory offers an expansive view of the night sky.', 'Đài quan sát mang lại tầm nhìn bao quát bầu trời đêm.', 'Mô tả không gian rộng hoặc tính cách cởi mở.'),
  expansively: makeEntry('expansively', '/ɪkˈspæn.sɪv.li/', 'adverb', 'một cách rộng rãi, cởi mở', ['broadly', 'openly'], ['narrowly', 'reservedly'], F_EXPAND, 'She gestured expansively while explaining her model.', 'Cô ấy cử chỉ cởi mở khi giải thích mô hình của mình.', 'Ít gặp hơn nhưng hữu ích trong bài đọc mô tả.'),

  // 12. Conserve
  conserve: makeEntry('conserve', '/kənˈsɜːv/', 'verb', 'bảo tồn, giữ gìn, tiết kiệm', ['preserve', 'save', 'protect'], ['waste', 'squander', 'destroy'], F_CONSERVE, 'Turning off unused lights helps conserve energy.', 'Tắt đèn khi không dùng giúp tiết kiệm năng lượng.', 'Rất hay gặp trong chủ đề Environment: conserve water / energy.'),
  conservation: makeEntry('conservation', '/ˌkɒn.səˈveɪ.ʃən/', 'noun', 'sự bảo tồn', ['preservation', 'protection', 'saving'], ['destruction', 'waste'], F_CONSERVE, 'Wildlife conservation protects rare plants and animals.', 'Bảo tồn động vật hoang dã giúp bảo vệ các loài quý hiếm.', 'Cụm phổ biến: wildlife / energy conservation.'),
  conservative: makeEntry('conservative', '/kənˈsɜː.və.tɪv/', 'adjective', 'bảo thủ; dè dặt, thận trọng', ['traditional', 'cautious', 'moderate'], ['progressive', 'radical'], F_CONSERVE, 'The scientist gave a conservative estimate of the cost.', 'Nhà khoa học đưa ra ước tính thận trọng về chi phí.', 'Nghĩa học thuật: conservative estimate (ước tính dè dặt).'),
  conservatively: makeEntry('conservatively', '/kənˈsɜː.və.tɪv.li/', 'adverb', 'một cách thận trọng, truyền thống', ['cautiously', 'traditionally'], ['radically', 'recklessly'], F_CONSERVE, 'The project budget was conservatively calculated.', 'Ngân sách dự án được tính toán một cách thận trọng.', 'Bổ nghĩa cho động từ đánh giá, ước tính.'),

  // 13. Produce
  produce: makeEntry('produce', '/prəˈdjuːs/', 'verb', 'sản xuất, tạo ra', ['manufacture', 'generate', 'create'], ['consume', 'destroy'], F_PRODUCE, 'Solar panels produce electricity from sunlight.', 'Pin mặt trời tạo ra điện từ ánh sáng mặt trời.', 'Lưu ý phát âm: /prəˈdjuːs/ (v) vs /ˈprɒd.juːs/ (n: nông sản).'),
  production: makeEntry('production', '/prəˈdʌk.ʃən/', 'noun', 'sự sản xuất, sản lượng', ['manufacturing', 'output', 'creation'], ['consumption', 'destruction'], F_PRODUCE, 'Clean energy production is growing every year.', 'Sản lượng năng lượng sạch đang tăng mỗi năm.', 'Cụm hay dùng: mass production (sản xuất hàng loạt).'),
  productive: makeEntry('productive', '/prəˈdʌk.tɪv/', 'adjective', 'có năng suất, hiệu quả', ['fruitful', 'effective', 'prolific'], ['unproductive', 'idle'], F_PRODUCE, 'We had a very productive study session this morning.', 'Chúng tôi đã có một buổi học rất hiệu quả sáng nay.', 'Cụm hay gặp: productive day / meeting / discussion.'),
  productively: makeEntry('productively', '/prəˈdʌk.tɪv.li/', 'adverb', 'một cách năng suất, hiệu quả', ['effectively', 'fruitfully'], ['unproductively', 'idly'], F_PRODUCE, 'Students use digital tools more productively with guidance.', 'Học sinh dùng công cụ số hiệu quả hơn khi có hướng dẫn.', 'Bổ nghĩa cho động từ làm việc, học tập.'),

  // 14. Cooperate
  cooperate: makeEntry('cooperate', '/kəʊˈɒp.ə.reɪt/', 'verb', 'hợp tác, phối hợp', ['collaborate', 'team up', 'unite'], ['compete', 'oppose'], F_COOPERATE, 'Countries must cooperate to fight climate change.', 'Các quốc gia phải hợp tác để chống biến đổi khí hậu.', 'Cấu trúc: cooperate with someone on something.'),
  cooperation: makeEntry('cooperation', '/kəʊˌɒp.əˈreɪ.ʃən/', 'noun', 'sự hợp tác', ['collaboration', 'teamwork', 'partnership'], ['conflict', 'opposition'], F_COOPERATE, 'International cooperation speeds up scientific discovery.', 'Hợp tác quốc tế đẩy nhanh các phát hiện khoa học.', 'Cụm thông dụng: in cooperation with.'),
  cooperative: makeEntry('cooperative', '/kəʊˈɒp.ər.ə.tɪv/', 'adjective', 'có tinh thần hợp tác', ['collaborative', 'helpful', 'supportive'], ['uncooperative', 'hostile'], F_COOPERATE, 'Cooperative learning encourages students to share ideas.', 'Học tập hợp tác khuyến khích học sinh chia sẻ ý tưởng.', 'Trái nghĩa: uncooperative.'),
  cooperatively: makeEntry('cooperatively', '/kəʊˈɒp.ər.ə.tɪv.li/', 'adverb', 'một cách hợp tác', ['collaboratively', 'together'], ['independently', 'hostilely'], F_COOPERATE, 'The lab partners worked cooperatively on the report.', 'Các bạn cùng nhóm thí nghiệm đã làm việc hợp tác cho bản báo cáo.', 'Bổ nghĩa cho động từ làm việc nhóm.'),

  // 15. Signify
  signify: makeEntry('signify', '/ˈsɪɡ.nɪ.faɪ/', 'verb', 'biểu thị, có nghĩa là', ['mean', 'indicate', 'represent'], ['conceal', 'hide'], F_SIGNIFY, 'A green light signifies that the system is ready.', 'Đèn xanh biểu thị rằng hệ thống đã sẵn sàng.', 'Trang trọng hơn "mean" trong văn viết học thuật.'),
  significance: makeEntry('significance', '/sɪɡˈnɪf.ɪ.kəns/', 'noun', 'tầm quan trọng, ý nghĩa', ['importance', 'meaning', 'value'], ['insignificance', 'triviality'], F_SIGNIFY, 'Do not underestimate the significance of daily review.', 'Đừng đánh giá thấp tầm quan trọng của việc ôn tập hàng ngày.', 'Cụm hay gặp: great significance, of significance.'),
  significant: makeEntry('significant', '/sɪɡˈnɪf.ɪ.kənt/', 'adjective', 'đáng kể, quan trọng', ['important', 'notable', 'major'], ['insignificant', 'minor', 'trivial'], F_SIGNIFY, 'There was a significant rise in test accuracy.', 'Đã có sự gia tăng đáng kể về độ chính xác bài kiểm tra.', 'Rất phổ biến khi mô tả biểu đồ, số liệu.'),
  significantly: makeEntry('significantly', '/sɪɡˈnɪf.ɪ.kənt.li/', 'adverb', 'một cách đáng kể', ['considerably', 'notably', 'markedly'], ['slightly', 'negligibly'], F_SIGNIFY, 'Her vocabulary improved significantly after two months.', 'Vốn từ vựng của cô ấy cải thiện đáng kể sau hai tháng.', 'Thường đứng trước động từ tăng/giảm.'),

  // 16. Efficient
  efficiency: makeEntry('efficiency', '/ɪˈfɪʃ.ən.si/', 'noun', 'hiệu suất, sự hiệu quả', ['effectiveness', 'productivity', 'competence'], ['inefficiency', 'waste'], F_EFFICIENT, 'Solar inverters improve energy efficiency.', 'Bộ biến tần mặt trời giúp cải thiện hiệu suất năng lượng.', 'Khác với effectiveness (đạt mục tiêu), efficiency nhấn mạnh ít tốn kém.'),
  efficient: makeEntry('efficient', '/ɪˈfɪʃ.ənt/', 'adjective', 'có hiệu suất cao, hiệu quả', ['effective', 'productive', 'capable'], ['inefficient', 'wasteful'], F_EFFICIENT, 'Using flashcards is an efficient way to memorize words.', 'Dùng flashcard là cách hiệu quả để ghi nhớ từ vựng.', 'Cụm hay gặp: time-efficient, energy-efficient.'),
  efficiently: makeEntry('efficiently', '/ɪˈfɪʃ.ənt.li/', 'adverb', 'một cách hiệu quả, nhanh gọn', ['effectively', 'competently', 'smoothly'], ['inefficiently', 'wastefully'], F_EFFICIENT, 'The new algorithm sorts student errors efficiently.', 'Thuật toán mới phân loại lỗi sai của học sinh một cách hiệu quả.', 'Bổ nghĩa cho động từ vận hành, xử lý.'),
  inefficient: makeEntry('inefficient', '/ˌɪn.ɪˈfɪʃ.ənt/', 'adjective', 'kém hiệu quả, lãng phí', ['wasteful', 'unproductive', 'slow'], ['efficient', 'productive'], F_EFFICIENT, 'Old engines are often noisy and inefficient.', 'Động cơ cũ thường ồn ào và kém hiệu quả.', 'Từ trái nghĩa trực tiếp của efficient.'),

  // 17. Flexible
  flexibility: makeEntry('flexibility', '/ˌflek.səˈbɪl.ə.ti/', 'noun', 'sự linh hoạt, mềm dẻo', ['adaptability', 'versatility', 'elasticity'], ['rigidity', 'inflexibility'], F_FLEXIBLE, 'Online courses offer great flexibility for busy learners.', 'Khóa học trực tuyến mang lại sự linh hoạt lớn cho người bận rộn.', 'Danh từ của flexible.'),
  flex: makeEntry('flex', '/fleks/', 'verb', 'uốn cong, co giãn; điều chỉnh', ['bend', 'stretch', 'adapt'], ['stiffen', 'harden'], F_FLEXIBLE, 'Athletes flex their muscles before running.', 'Vận động viên co giãn cơ trước khi chạy.', 'Cũng có nghĩa bóng: flex your schedule.'),
  flexible: makeEntry('flexible', '/ˈflek.sə.bəl/', 'adjective', 'linh hoạt, dễ thích nghi', ['adaptable', 'versatile', 'adjustable'], ['rigid', 'inflexible', 'strict'], F_FLEXIBLE, 'A flexible study plan helps reduce exam stress.', 'Lịch học linh hoạt giúp giảm căng thẳng thi cử.', 'Cụm phổ biến: flexible schedule / hours.'),
  flexibly: makeEntry('flexibly', '/ˈflek.sə.bəl.i/', 'adverb', 'một cách linh hoạt', ['adaptably', 'freely'], ['rigidly', 'strictly'], F_FLEXIBLE, 'Teachers respond flexibly to different learning speeds.', 'Giáo viên phản hồi linh hoạt theo tốc độ học khác nhau.', 'Bổ nghĩa cho động từ làm việc, giảng dạy.'),

  // 18. Accurate
  accuracy: makeEntry('accuracy', '/ˈæk.jər.ə.si/', 'noun', 'độ chính xác', ['precision', 'exactness', 'correctness'], ['inaccuracy', 'error'], F_ACCURATE, 'Check your answers carefully for grammatical accuracy.', 'Kiểm tra đáp án cẩn thận để đảm bảo độ chính xác ngữ pháp.', 'Từ khóa quan trọng trong phân tích dữ liệu học tập.'),
  accurate: makeEntry('accurate', '/ˈæk.jər.ət/', 'adjective', 'chính xác, đúng đắn', ['precise', 'exact', 'correct'], ['inaccurate', 'wrong', 'false'], F_ACCURATE, 'The weather forecast was surprisingly accurate.', 'Dự báo thời tiết chính xác đến bất ngờ.', 'Trái nghĩa trực tiếp: inaccurate.'),
  accurately: makeEntry('accurately', '/ˈæk.jər.ət.li/', 'adverb', 'một cách chính xác', ['precisely', 'exactly', 'correctly'], ['inaccurately', 'wrongly'], F_ACCURATE, 'The sensor measures room temperature accurately.', 'Cảm biến đo nhiệt độ phòng một cách chính xác.', 'Hay đi với: measure / predict / describe accurately.'),
  inaccurate: makeEntry('inaccurate', '/ɪnˈæk.jər.ət/', 'adjective', 'không chính xác, sai lệch', ['incorrect', 'wrong', 'imprecise'], ['accurate', 'precise', 'exact'], F_ACCURATE, 'Rushing through the test leads to inaccurate answers.', 'Làm bài vội vàng dễ dẫn đến đáp án không chính xác.', 'Tiền tố phủ định in- của accurate.'),

  // 19. Vary
  variety: makeEntry('variety', '/vəˈraɪ.ə.ti/', 'noun', 'sự đa dạng, nhiều loại', ['diversity', 'assortment', 'range'], ['uniformity', 'monotony'], F_VARY, 'The platform offers a wide variety of interactive games.', 'Nền tảng cung cấp đa dạng các trò chơi tương tác.', 'Cụm cố định: a wide variety of + danh từ số nhiều.'),
  vary: makeEntry('vary', '/ˈveə.ri/', 'verb', 'thay đổi, khác nhau', ['differ', 'fluctuate', 'diversify'], ['remain', 'stay constant'], F_VARY, 'Test difficulty can vary depending on your level.', 'Độ khó bài kiểm tra có thể thay đổi tùy theo trình độ của bạn.', 'Cụm hay gặp: vary from A to B.'),
  various: makeEntry('various', '/ˈveə.ri.əs/', 'adjective', 'nhiều, khác nhau, đa dạng', ['diverse', 'numerous', 'several'], ['identical', 'single', 'uniform'], F_VARY, 'Students learn through various methods such as games and quizzes.', 'Học sinh học qua nhiều phương pháp khác nhau như trò chơi và quiz.', 'Luôn đi với danh từ số nhiều.'),
  variously: makeEntry('variously', '/ˈveə.ri.əs.li/', 'adverb', 'một cách khác nhau, đa dạng', ['differently', 'diversely'], ['uniformly', 'identically'], F_VARY, 'The word "bank" is variously interpreted by context.', 'Từ "bank" được hiểu theo nhiều cách khác nhau tùy ngữ cảnh.', 'Thường dùng với động từ bị động (be variously described/defined).'),

  // 20. Solve
  solution: makeEntry('solution', '/səˈluː.ʃən/', 'noun', 'giải pháp; dung dịch (hóa học)', ['answer', 'remedy', 'resolution'], ['problem', 'dilemma'], F_SOLVE, 'Teamwork helped us find a clever solution.', 'Làm việc nhóm giúp chúng tôi tìm ra một giải pháp thông minh.', 'Giới từ đi kèm: solution to a problem.'),
  solve: makeEntry('solve', '/sɒlv/', 'verb', 'giải quyết, tìm lời giải', ['resolve', 'crack', 'figure out'], ['complicate', 'create a problem'], F_SOLVE, 'Can you solve this riddle in thirty seconds?', 'Bạn có thể giải câu đố này trong 30 giây không?', 'Cụm hay gặp: solve a problem / mystery / puzzle.'),
  solvable: makeEntry('solvable', '/ˈsɒl.və.bəl/', 'adjective', 'có thể giải quyết được', ['resolvable', 'manageable'], ['unsolvable', 'impossible'], F_SOLVE, 'With the right data, this issue is completely solvable.', 'Với dữ liệu phù hợp, vấn đề này hoàn toàn giải quyết được.', 'Trái nghĩa: unsolvable.'),
  unsolved: makeEntry('unsolved', '/ʌnˈsɒlvd/', 'adjective', 'chưa được giải quyết, còn bỏ ngỏ', ['unresolved', 'open', 'unanswered'], ['solved', 'resolved', 'settled'], F_SOLVE, 'Several math problems remained unsolved after class.', 'Một vài bài toán vẫn chưa được giải xong sau giờ học.', 'Dùng trước danh từ: unsolved mystery / problem.'),

  // 21. Attract
  attraction: makeEntry('attraction', '/əˈtræk.ʃən/', 'noun', 'sự thu hút; điểm tham quan', ['appeal', 'charm', 'magnetism'], ['repulsion', 'boredom'], F_ATTRACT, 'Ha Long Bay is a famous tourist attraction.', 'Vịnh Hạ Long là một điểm thu hút khách du lịch nổi tiếng.', 'Cụm phổ biến: tourist attraction.'),
  attract: makeEntry('attract', '/əˈtrækt/', 'verb', 'thu hút, hấp dẫn', ['draw', 'appeal to', 'captivate'], ['repel', 'deter'], F_ATTRACT, 'Bright visuals help attract young learners’ attention.', 'Hình ảnh tươi sáng giúp thu hút sự chú ý của người học trẻ.', 'Cụm hay dùng: attract attention / tourists / investment.'),
  attractive: makeEntry('attractive', '/əˈtræk.tɪv/', 'adjective', 'hấp dẫn, thu hút', ['appealing', 'charming', 'engaging'], ['unattractive', 'dull', 'boring'], F_ATTRACT, 'The app has an attractive and easy-to-use interface.', 'Ứng dụng có giao diện hấp dẫn và dễ sử dụng.', 'Trái nghĩa: unattractive.'),
  attractively: makeEntry('attractively', '/əˈtræk.tɪv.li/', 'adverb', 'một cách thu hút, bắt mắt', ['appealingly', 'charmingly'], ['unattractively', 'plainly'], F_ATTRACT, 'The vocabulary cards are attractively designed.', 'Các thẻ từ vựng được thiết kế một cách bắt mắt.', 'Bổ nghĩa cho động từ design / present / display.'),

  // 22. Motivate
  motivation: makeEntry('motivation', '/ˌməʊ.tɪˈveɪ.ʃən/', 'noun', 'động lực, sự thúc đẩy', ['inspiration', 'drive', 'encouragement'], ['discouragement', 'apathy'], F_MOTIVATE, 'Small rewards can boost students’ motivation.', 'Phần thưởng nhỏ có thể tăng động lực cho học sinh.', 'Cụm hay gặp: intrinsic motivation, lack of motivation.'),
  motivate: makeEntry('motivate', '/ˈməʊ.tɪ.veɪt/', 'verb', 'thúc đẩy, tạo động lực', ['inspire', 'encourage', 'stimulate'], ['discourage', 'demotivate'], F_MOTIVATE, 'Good teachers know how to motivate their students.', 'Giáo viên giỏi biết cách tạo động lực cho học sinh.', 'Cấu trúc: motivate someone to V.'),
  motivated: makeEntry('motivated', '/ˈməʊ.tɪ.veɪ.tɪd/', 'adjective', 'có động lực, hăng hái', ['driven', 'enthusiastic', 'inspired'], ['unmotivated', 'apathetic'], F_MOTIVATE, 'Highly motivated learners practice every day.', 'Người học có động lực cao luyện tập mỗi ngày.', 'Dùng cho người (tính từ đuôi -ed).'),
  motivating: makeEntry('motivating', '/ˈməʊ.tɪ.veɪ.tɪŋ/', 'adjective', 'truyền cảm hứng, tạo động lực', ['inspiring', 'encouraging', 'uplifting'], ['discouraging', 'boring'], F_MOTIVATE, 'Seeing your XP grow is a motivating experience.', 'Thấy điểm XP tăng lên là một trải nghiệm đầy động lực.', 'Dùng cho sự vật, trải nghiệm (tính từ đuôi -ing).'),

  // 23. Contribute
  contribution: makeEntry('contribution', '/ˌkɒn.trɪˈbjuː.ʃən/', 'noun', 'sự đóng góp', ['donation', 'input', 'share'], ['subtraction', 'hindrance'], F_CONTRIBUTE, 'Every team member made a valuable contribution.', 'Mỗi thành viên trong nhóm đều có đóng góp quý giá.', 'Động từ đi kèm: make a contribution to...'),
  contribute: makeEntry('contribute', '/kənˈtrɪb.juːt/', 'verb', 'đóng góp, góp phần', ['donate', 'add', 'assist'], ['withhold', 'hinder'], F_CONTRIBUTE, 'Clean habits contribute to a healthier school.', 'Thói quen sạch sẽ góp phần tạo nên ngôi trường khỏe mạnh hơn.', 'Cấu trúc: contribute to + Noun / V-ing.'),
  contributory: makeEntry('contributory', '/kənˈtrɪb.jʊ.tər.i/', 'adjective', 'góp phần, đóng góp vào', ['supporting', 'causal', 'helping'], ['unrelated', 'preventive'], F_CONTRIBUTE, 'Lack of sleep is a contributory factor in poor focus.', 'Thiếu ngủ là một yếu tố góp phần gây mất tập trung.', 'Thường dùng: contributory factor.'),
  contributor: makeEntry('contributor', '/kənˈtrɪb.jʊ.tər/', 'noun', 'người đóng góp, nhân tố góp phần', ['supporter', 'donor', 'participant'], ['opponent', 'detractor'], F_CONTRIBUTE, 'Plastic waste is a major contributor to ocean pollution.', 'Rác thải nhựa là tác nhân lớn góp phần gây ô nhiễm đại dương.', 'Chỉ cả người đóng góp lẫn tác nhân gây ra.'),

  // 24. Adapt
  adaptation: makeEntry('adaptation', '/ˌæd.æpˈteɪ.ʃən/', 'noun', 'sự thích nghi; tác phẩm chuyển thể', ['adjustment', 'modification', 'version'], ['inflexibility', 'resistance'], F_ADAPT, 'Camouflage is a clever biological adaptation.', 'Ngụy trang là một sự thích nghi sinh học thông minh.', 'Rất hay gặp trong bài đọc sinh học / văn học.'),
  adapt: makeEntry('adapt', '/əˈdæpt/', 'verb', 'thích nghi; điều chỉnh cho phù hợp', ['adjust', 'modify', 'acclimate'], ['resist', 'remain rigid'], F_ADAPT, 'Students quickly adapt to new learning technologies.', 'Học sinh nhanh chóng thích nghi với công nghệ học tập mới.', 'Cấu trúc: adapt to something.'),
  adaptable: makeEntry('adaptable', '/əˈdæp.tə.bəl/', 'adjective', 'dễ thích nghi, linh hoạt', ['flexible', 'versatile', 'adjustable'], ['inflexible', 'rigid'], F_ADAPT, 'Employers value adaptable graduates.', 'Nhà tuyển dụng đánh giá cao sinh viên tốt nghiệp dễ thích nghi.', 'Từ đồng nghĩa gần nhất: flexible.'),
  adaptive: makeEntry('adaptive', '/əˈdæp.tɪv/', 'adjective', 'có tính thích ứng', ['responsive', 'tailored', 'flexible'], ['static', 'fixed'], F_ADAPT, 'Adaptive quizzes adjust difficulty based on your answers.', 'Bài quiz thích ứng tự điều chỉnh độ khó theo câu trả lời của bạn.', 'Thuật ngữ phổ biến trong EdTech: adaptive learning.'),

  // 25. Recognize
  recognition: makeEntry('recognition', '/ˌrek.əɡˈnɪʃ.ən/', 'noun', 'sự công nhận, nhận ra', ['acknowledgment', 'appreciation', 'identification'], ['denial', 'ignorance'], F_RECOGNIZE, 'She received public recognition for her STEM project.', 'Cô ấy nhận được sự công nhận rộng rãi cho dự án STEM của mình.', 'Cụm hay gặp: speech recognition, gain recognition.'),
  recognize: makeEntry('recognize', '/ˈrek.əɡ.naɪz/', 'verb', 'nhận ra, công nhận', ['identify', 'acknowledge', 'spot'], ['ignore', 'overlook', 'forget'], F_RECOGNIZE, 'Can you recognize the passive voice in this sentence?', 'Bạn có thể nhận ra câu bị động trong câu này không?', 'Không chia ở thì tiếp diễn khi mang nghĩa "nhận ra".'),
  recognizable: makeEntry('recognizable', '/ˈrek.əɡ.naɪ.zə.bəl/', 'adjective', 'có thể nhận ra được', ['identifiable', 'distinctive', 'familiar'], ['unrecognizable', 'obscure'], F_RECOGNIZE, 'The Eiffel Tower is an instantly recognizable landmark.', 'Tháp Eiffel là công trình có thể nhận ra ngay lập tức.', 'Trái nghĩa: unrecognizable.'),
  recognizably: makeEntry('recognizably', '/ˈrek.əɡ.naɪ.zə.bə.li/', 'adverb', 'một cách dễ nhận ra', ['noticeably', 'distinctly'], ['unrecognizably', 'vaguely'], F_RECOGNIZE, 'His pronunciation became recognizably clearer.', 'Phát âm của cậu ấy trở nên rõ ràng hơn một cách dễ nhận thấy.', 'Bổ nghĩa cho tính từ hoặc động từ.'),

  // 26. Common Everyday Essentials (Happy, Sad, Good, Bad, Important, etc.)
  happy: makeEntry('happy', '/ˈhæp.i/', 'adjective', 'vui vẻ, hạnh phúc, hài lòng', ['joyful', 'cheerful', 'glad', 'delighted'], ['sad', 'unhappy', 'miserable'], wf('happiness', '', ['happy', 'unhappy'], 'happily'), 'She felt happy after passing the English exam.', 'Cô ấy cảm thấy rất vui sau khi vượt qua kỳ thi tiếng Anh.', 'Cấu trúc: be happy with / about / to V.'),
  happiness: makeEntry('happiness', '/ˈhæp.i.nəs/', 'noun', 'niềm vui, sự hạnh phúc', ['joy', 'delight', 'bliss'], ['sadness', 'sorrow', 'misery'], wf('happiness', '', ['happy', 'unhappy'], 'happily'), 'True happiness comes from sharing with others.', 'Hạnh phúc đích thực đến từ sự sẻ chia với người khác.', 'Danh từ không đếm được của happy.'),
  happily: makeEntry('happily', '/ˈhæp.i.li/', 'adverb', 'một cách vui vẻ, hạnh phúc', ['joyfully', 'cheerfully', 'gladly'], ['sadly', 'unhappily'], wf('happiness', '', ['happy', 'unhappy'], 'happily'), 'The children played happily in the schoolyard.', 'Lũ trẻ chơi đùa một cách vui vẻ ngoài sân trường.', 'Trạng từ của happy.'),
  unhappy: makeEntry('unhappy', '/ʌnˈhæp.i/', 'adjective', 'không vui, buồn bã, không hài lòng', ['sad', 'upset', 'dissatisfied'], ['happy', 'cheerful', 'pleased'], wf('happiness', '', ['happy', 'unhappy'], 'happily'), 'He was unhappy with his low test score.', 'Cậu ấy không hài lòng với điểm kiểm tra thấp của mình.', 'Trái nghĩa trực tiếp của happy.'),
  sad: makeEntry('sad', '/sæd/', 'adjective', 'buồn bã, đáng tiếc', ['unhappy', 'sorrowful', 'downcast'], ['happy', 'joyful', 'cheerful'], wf('sadness', 'sadden', 'sad', 'sadly'), 'It is sad to see plastic waste on the beach.', 'Thật đáng buồn khi thấy rác thải nhựa trên bãi biển.', 'Cụm hay gặp: feel sad, sad news.'),
  good: makeEntry('good', '/ɡʊd/', 'adjective', 'tốt, giỏi, có ích', ['excellent', 'fine', 'great', 'beneficial'], ['bad', 'poor', 'terrible'], wf('goodness', '', 'good', 'well'), 'Practicing every day is good for your fluency.', 'Luyện tập mỗi ngày rất tốt cho sự trôi chảy của bạn.', 'Cụm phổ biến: be good at (giỏi về), be good for (tốt cho).'),
  bad: makeEntry('bad', '/bæd/', 'adjective', 'xấu, tồi tệ, có hại', ['poor', 'terrible', 'harmful'], ['good', 'excellent', 'beneficial'], wf('badness', '', 'bad', 'badly'), 'Too much screen time is bad for your eyes.', 'Nhìn màn hình quá lâu có hại cho mắt bạn.', 'Cụm phổ biến: be bad for, be bad at.'),
  important: makeEntry('important', '/ɪmˈpɔː.tənt/', 'adjective', 'quan trọng, thiết yếu', ['essential', 'vital', 'crucial', 'significant'], ['unimportant', 'trivial', 'minor'], wf('importance', '', 'important', 'importantly'), 'Time management is important for exam success.', 'Quản lý thời gian rất quan trọng để thành công trong kỳ thi.', 'Cấu trúc: It is important to V.'),
  difficult: makeEntry('difficult', '/ˈdɪf.ɪ.kəlt/', 'adjective', 'khó khăn, phức tạp', ['hard', 'challenging', 'tough'], ['easy', 'simple', 'effortless'], wf('difficulty', '', 'difficult', 'difficultly'), 'This grammar exercise is not as difficult as it looks.', 'Bài tập ngữ pháp này không khó như vẻ ngoài của nó.', 'Từ đồng nghĩa phổ biến: challenging / hard.'),
  easy: makeEntry('easy', '/ˈiː.zi/', 'adjective', 'dễ dàng, thoải mái', ['simple', 'effortless', 'straightforward'], ['difficult', 'hard', 'complicated'], wf('ease', 'ease', 'easy', 'easily'), 'The new interface makes vocabulary lookup very easy.', 'Giao diện mới giúp việc tra cứu từ vựng rất dễ dàng.', 'Cấu trúc: easy to V.'),
  beautiful: makeEntry('beautiful', '/ˈbjuː.tɪ.fəl/', 'adjective', 'đẹp, tuyệt đẹp', ['lovely', 'gorgeous', 'attractive'], ['ugly', 'unattractive'], wf('beauty', 'beautify', 'beautiful', 'beautifully'), 'The island map looks bright and beautiful.', 'Bản đồ hòn đảo trông thật tươi sáng và đẹp mắt.', 'Mô tả cảnh vật, con người, âm thanh.'),
  smart: makeEntry('smart', '/smɑːt/', 'adjective', 'thông minh, lanh lợi', ['intelligent', 'clever', 'bright'], ['stupid', 'dull', 'foolish'], wf('smartness', '', 'smart', 'smartly'), 'Smart review helps you focus on weak topics.', 'Ôn tập thông minh giúp bạn tập trung vào các chủ điểm yếu.', 'Cũng dùng trong: smartphone, smart learning.'),
  strong: makeEntry('strong', '/strɒŋ/', 'adjective', 'mạnh mẽ, vững chắc', ['powerful', 'sturdy', 'firm'], ['weak', 'fragile', 'feeble'], wf('strength', 'strengthen', 'strong', 'strongly'), 'Build a strong foundation in basic tenses first.', 'Hãy xây dựng nền tảng vững chắc ở các thì cơ bản trước.', 'Cụm hay gặp: strong point, strong foundation.'),
  weak: makeEntry('weak', '/wiːk/', 'adjective', 'yếu, kém, thiếu vững chắc', ['feeble', 'fragile', 'faint'], ['strong', 'powerful', 'firm'], wf('weakness', 'weaken', 'weak', 'weakly'), 'Smart Review detects your weak areas automatically.', 'Smart Review tự động phát hiện các phần kiến thức yếu của bạn.', 'Cụm hay gặp: weak point, be weak in.'),
  fast: makeEntry('fast', '/fɑːst/', 'adjective', 'nhanh, mau lẹ', ['quick', 'rapid', 'swift'], ['slow', 'sluggish'], wf('fastness', '', 'fast', 'fast'), 'A fast internet connection loads audio smoothly.', 'Kết nối mạng nhanh giúp tải âm thanh mượt mà.', 'Lưu ý: trạng từ cũng là "fast" (không có fastly).'),
  slow: makeEntry('slow', '/sləʊ/', 'adjective', 'chậm, chậm chạp', ['gradual', 'unhurried', 'sluggish'], ['fast', 'quick', 'rapid'], wf('slowness', 'slow', 'slow', 'slowly'), 'Start at a slow speed when practicing difficult listening tracks.', 'Hãy bắt đầu ở tốc độ chậm khi luyện các bài nghe khó.', 'Trạng từ: slowly.'),
  clean: makeEntry('clean', '/kliːn/', 'adjective', 'sạch sẽ, trong lành; (v) dọn sạch', ['spotless', 'pure', 'tidy'], ['dirty', 'polluted', 'messy'], wf('cleanliness', 'clean', 'clean', 'cleanly'), 'Solar power is a clean source of energy.', 'Năng lượng mặt trời là một nguồn năng lượng sạch.', 'Dùng được cả tính từ và động từ.'),
  love: makeEntry('love', '/lʌv/', 'verb', 'yêu thích, quý mến; (n) tình yêu', ['adore', 'cherish', 'like'], ['hate', 'dislike', 'detest'], wf('love', 'love', 'lovely', 'lovingly'), 'Many students love learning English through dungeon games.', 'Nhiều học sinh thích học tiếng Anh qua trò chơi hầm ngục.', 'Cấu trúc: love + V-ing / to V.'),
  help: makeEntry('help', '/help/', 'verb', 'giúp đỡ, hỗ trợ; (n) sự giúp đỡ', ['assist', 'support', 'aid'], ['hinder', 'harm', 'obstruct'], wf('help', 'help', 'helpful', 'helpfully'), 'Flashcards help learners remember new words faster.', 'Thẻ ghi nhớ giúp người học nhớ từ mới nhanh hơn.', 'Cấu trúc: help someone (to) V / with something.'),
  learn: makeEntry('learn', '/lɜːn/', 'verb', 'học, tiếp thu kiến thức', ['study', 'master', 'acquire'], ['forget', 'ignore'], wf('learning', 'learn', 'learned', ''), 'We learn best when we review our mistakes.', 'Chúng ta học tốt nhất khi xem lại các lỗi sai của mình.', 'Cấu trúc: learn to V / learn about.')
};

export const EXTRA_WORD_FAMILIES = [
  { root: 'Achieve', meaning: 'Đạt được', noun: 'achievement / achiever', verb: 'achieve', adjective: 'achievable', adverb: '—' },
  { root: 'Protect', meaning: 'Bảo vệ', noun: 'protection', verb: 'protect', adjective: 'protective', adverb: 'protectively' },
  { root: 'Innovate', meaning: 'Đổi mới', noun: 'innovation', verb: 'innovate', adjective: 'innovative', adverb: 'innovatively' },
  { root: 'Pollute', meaning: 'Ô nhiễm', noun: 'pollution / pollutant', verb: 'pollute', adjective: 'polluted', adverb: '—' },
  { root: 'Benefit', meaning: 'Lợi ích', noun: 'benefit / beneficiary', verb: 'benefit', adjective: 'beneficial', adverb: 'beneficially' },
  { root: 'Depend', meaning: 'Phụ thuộc', noun: 'dependence', verb: 'depend', adjective: 'dependent', adverb: 'dependently' },
  { root: 'Improve', meaning: 'Cải thiện', noun: 'improvement', verb: 'improve', adjective: 'improved / improvable', adverb: '—' },
  { root: 'Compare', meaning: 'So sánh', noun: 'comparison', verb: 'compare', adjective: 'comparative', adverb: 'comparatively' },
  { root: 'Connect', meaning: 'Kết nối', noun: 'connection', verb: 'connect', adjective: 'connected / connective', adverb: '—' },
  { root: 'Decide', meaning: 'Quyết định', noun: 'decision', verb: 'decide', adjective: 'decisive', adverb: 'decisively' },
  { root: 'Expand', meaning: 'Mở rộng', noun: 'expansion', verb: 'expand', adjective: 'expansive', adverb: 'expansively' },
  { root: 'Conserve', meaning: 'Bảo tồn', noun: 'conservation', verb: 'conserve', adjective: 'conservative', adverb: 'conservatively' },
  { root: 'Produce', meaning: 'Sản xuất', noun: 'production', verb: 'produce', adjective: 'productive', adverb: 'productively' },
  { root: 'Cooperate', meaning: 'Hợp tác', noun: 'cooperation', verb: 'cooperate', adjective: 'cooperative', adverb: 'cooperatively' },
  { root: 'Signify', meaning: 'Quan trọng / Ý nghĩa', noun: 'significance', verb: 'signify', adjective: 'significant', adverb: 'significantly' },
  { root: 'Efficient', meaning: 'Hiệu quả', noun: 'efficiency', verb: '—', adjective: 'efficient / inefficient', adverb: 'efficiently' },
  { root: 'Flexible', meaning: 'Linh hoạt', noun: 'flexibility', verb: 'flex', adjective: 'flexible', adverb: 'flexibly' },
  { root: 'Accurate', meaning: 'Chính xác', noun: 'accuracy', verb: '—', adjective: 'accurate / inaccurate', adverb: 'accurately' },
  { root: 'Vary', meaning: 'Đa dạng / Thay đổi', noun: 'variety', verb: 'vary', adjective: 'various', adverb: 'variously' },
  { root: 'Solve', meaning: 'Giải quyết', noun: 'solution', verb: 'solve', adjective: 'solvable / unsolved', adverb: '—' },
  { root: 'Attract', meaning: 'Thu hút', noun: 'attraction', verb: 'attract', adjective: 'attractive', adverb: 'attractively' },
  { root: 'Motivate', meaning: 'Tạo động lực', noun: 'motivation', verb: 'motivate', adjective: 'motivated / motivating', adverb: '—' },
  { root: 'Contribute', meaning: 'Đóng góp', noun: 'contribution / contributor', verb: 'contribute', adjective: 'contributory', adverb: '—' },
  { root: 'Adapt', meaning: 'Thích nghi', noun: 'adaptation', verb: 'adapt', adjective: 'adaptable / adaptive', adverb: '—' },
  { root: 'Recognize', meaning: 'Công nhận', noun: 'recognition', verb: 'recognize', adjective: 'recognizable', adverb: 'recognizably' }
];

