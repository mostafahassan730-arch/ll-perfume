/* =========================================================
   L&L Perfume — Interactive Storefront Logic
   ========================================================= */

const FREE_SHIPPING_THRESHOLD = 1500;
const SHIPPING_RATES = {
  'القاهرة': 90,
  'الجيزة': 90,
  'القليوبية': 90,
  'الإسكندرية': 120,
  'البحيرة': 120,
  'المنوفية': 120,
  'الغربية (طنطا)': 120,
  'الدقهلية (المنصورة)': 120,
  'الشرقية': 120,
  'كفر الشيخ': 120,
  'دمياط': 120,
  'بورسعيد': 120,
  'الإسماعيلية': 120,
  'السويس': 120,
  'الفيوم': 120,
  'بني سويف': 120,
  'المنيا': 120,
  'أسيوط': 120,
  'سوهاج': 120,
  'قنا': 120,
  'الأقصر': 120,
  'أسوان': 120,
  'البحر الأحمر': 120,
  'مطروح': 120,
  'جنوب سيناء': 120,
  'شمال سيناء': 120,
  'الوادي الجديد': 120,
};
const WHATSAPP_NUMBER = '201280894761';
const WHATSAPP_DISPLAY = '01280894761';
const INSTAPAY_NUMBER = '01280894761';
const VODAFONE_CASH_NUMBER = '01068368615';
const PROMO_CODES = {
  LL10: 0.10,
  ROYAL15: 0.15,
};

// Image resolver — allows seamless reuse in standalone artifact (window.LL_ASSETS)
function imgSrc(key) {
  if (window.LL_ASSETS && window.LL_ASSETS[key]) {
    return window.LL_ASSETS[key];
  }
  return `assets/${key}.webp`;
}

// 16 Most Popular & Iconic Perfumes
const PERFUMES = [
  {
    id: 'sauvage',
    nameAr: 'سوفاج',
    nameEn: 'Dior Sauvage',
    gender: 'men',
    genderLabel: 'رجالي',
    categories: ['men', 'bestseller', 'fresh'],
    family: 'منعش وتوابل',
    badge: 'الأكثر مبيعاً',
    badgeType: 'default',
    rating: 4.9,
    reviews: 342,
    image: 'fresh_blue',
    concentration: 'Eau de Parfum',
    desc: 'أيقونة الانتعاش الرجالي الجريء. مزيج ساحر يجمع بين حموضة برغموت كالابريا الفوّار ونفحات الفلفل الأسود والأمبروكسان العميق، يمنحك حضوراً لا يُنسى طوال اليوم.',
    notesShort: 'برغموت · فلفل · أمبروكسان',
    pyramid: {
      top: 'برغموت كالابريا، فلفل أسود',
      heart: 'لافندر، باتشولي، إبرة الراعي، نجيل الهند',
      base: 'أمبروكسان، أرز، لابدانوم',
    },
    longevity: 92,
    sillage: 90,
    season: 'جميع المواسم · يومي ومسائي',
    prices: { 30: 175, 50: 275, 100: 475 },
    oldPrice100: null,
    tags: ['fresh', 'daily', 'all'],
  },
  {
    id: 'baccarat-rouge',
    nameAr: 'باكارات روج 540',
    nameEn: 'Baccarat Rouge 540',
    gender: 'unisex',
    genderLabel: 'للجنسين',
    categories: ['unisex', 'niche', 'bestseller', 'vanilla'],
    family: 'نيش عنبر وزهور',
    badge: 'نيش فاخر',
    badgeType: 'niche',
    rating: 5.0,
    reviews: 289,
    image: 'ruby_rouge',
    concentration: 'Extrait de Parfum',
    desc: 'تحفة عطرية أسطورية تفيض بالفخامة والرقي. تتراقص خيوط الزعفران والياسمين فوق قاعدة دافئة من العنبر الخشبي والسكر المكرمل لإحساس ملكي آسر يلفت الأنظار فوراً.',
    notesShort: 'زعفران · عنبر · ياسمين',
    pyramid: {
      top: 'زعفران، ياسمين فاخر',
      heart: 'أمبرغريس، خشب العنبر',
      base: 'راتينج التنوب، خشب الأرز، سكر محروق',
    },
    longevity: 98,
    sillage: 96,
    season: 'خريف وشتاء · سهرات ومناسبات',
    prices: { 30: 175, 50: 275, 100: 475 },
    oldPrice100: null,
    tags: ['niche', 'evening', 'warm'],
  },
  {
    id: 'bleu-de-chanel',
    nameAr: 'بلو دي شانيل',
    nameEn: 'Bleu de Chanel',
    gender: 'men',
    genderLabel: 'رجالي',
    categories: ['men', 'bestseller', 'fresh'],
    family: 'خشبي أروماتيك',
    badge: 'الأكثر مبيعاً',
    badgeType: 'default',
    rating: 4.9,
    reviews: 274,
    image: 'fresh_blue',
    concentration: 'Eau de Parfum',
    desc: 'عنوان الأناقة الرجالية الراقية والثقة الهادئة. يبدأ بانفجار حمضي منعش مع النعناع والزنجبيل، ويستقر على خشب الصندل والبخور الفاخر المناسب للعمل والمناسبات.',
    notesShort: 'جريب فروت · بخور · صندل',
    pyramid: {
      top: 'جريب فروت، ليمون، نعناع، فلفل وردي',
      heart: 'زنجبيل، جوزة الطيب، ياسمين',
      base: 'بخور، نجيل الهند، أرز، خشب الصندل',
    },
    longevity: 88,
    sillage: 84,
    season: 'ربيع وصيف وخريف · يومي وعمل',
    prices: { 30: 175, 50: 275, 100: 475 },
    oldPrice100: null,
    tags: ['fresh', 'daily', 'all'],
  },
  {
    id: 'creed-aventus',
    nameAr: 'أفينتوس',
    nameEn: 'Creed Aventus',
    gender: 'men',
    genderLabel: 'رجالي',
    categories: ['men', 'niche', 'bestseller', 'fresh'],
    family: 'نيش فاكهي خشبي',
    badge: 'نيش فاخر',
    badgeType: 'niche',
    rating: 4.9,
    reviews: 318,
    image: 'citrus_emerald',
    concentration: 'Eau de Parfum',
    desc: 'عطر الملوك والقادة الأكثر شهرة في عالم النيش. افتتاحية آسرة من الأناناس المدخن والبرغموت والتفاح الأخضر تمتزج مع البتولا والمسك والطحالب لهيبة لا تُضاهى.',
    notesShort: 'أناناس · بتولا · مسك عنبر',
    pyramid: {
      top: 'أناناس، برغموت، كشمش أسود، تفاح',
      heart: 'خشب البتولا، باتشولي، ياسمين مغربي',
      base: 'مسك، طحلب السنديان، عنبر، فانيليا',
    },
    longevity: 91,
    sillage: 89,
    season: 'جميع المواسم · طوال اليوم',
    prices: { 30: 175, 50: 275, 100: 475 },
    oldPrice100: null,
    tags: ['niche', 'all', 'fresh'],
  },
  {
    id: 'oud-wood',
    nameAr: 'عود وود',
    nameEn: 'Tom Ford Oud Wood',
    gender: 'unisex',
    genderLabel: 'للجنسين',
    categories: ['unisex', 'oud', 'niche', 'bestseller'],
    family: 'شرقي وعود فاخر',
    badge: 'توقيع الدار',
    badgeType: 'niche',
    rating: 4.9,
    reviews: 210,
    image: 'oud_royal',
    concentration: 'Eau de Parfum',
    desc: 'العود الأكثر أناقة وعصرية على الإطلاق. نوتات العود النادر وخشب الورد تمتزج بنعومة مع الهيل وخشب الصندل والفانيليا لتقدم فخامة هادئة ومخملية.',
    notesShort: 'عود نادر · هيل · صندل',
    pyramid: {
      top: 'عود، خشب الورد البرازيلي، هيل',
      heart: 'خشب الصندل، نجيل الهند، فلفل سيتشوان',
      base: 'تونكا، عنبر، فانيليا ناعمة',
    },
    longevity: 93,
    sillage: 87,
    season: 'خريف وشتاء · سهرات رسمية',
    prices: { 30: 175, 50: 275, 100: 475 },
    oldPrice100: null,
    tags: ['oud', 'niche', 'evening'],
  },
  {
    id: 'ysl-libre',
    nameAr: 'ليبر',
    nameEn: 'YSL Libre',
    gender: 'women',
    genderLabel: 'حريمي',
    categories: ['women', 'bestseller', 'vanilla'],
    family: 'زهري عنبري',
    badge: 'الأكثر مبيعاً',
    badgeType: 'default',
    rating: 4.9,
    reviews: 256,
    image: 'floral_rose',
    concentration: 'Eau de Parfum',
    desc: 'صرخة أنوثة جريئة وراقية تجمع بين نقاء اللافندر الفرنسي ودفء زهر البرتقال المغربي مع فانيليا مدغشقر الحريرية لثبات أنثوي لا يُقاوم.',
    notesShort: 'لافندر · زهر البرتقال · فانيليا',
    pyramid: {
      top: 'لافندر، يوسفي، كشمش أسود',
      heart: 'زهر البرتقال، ياسمين، لافندر أبيض',
      base: 'فانيليا مدغشقر، مسك، عنبر، أرز',
    },
    longevity: 91,
    sillage: 88,
    season: 'جميع المواسم · مسائي ويومي',
    prices: { 30: 175, 50: 275, 100: 475 },
    oldPrice100: null,
    tags: ['warm', 'all', 'evening'],
  },
  {
    id: 'stronger-with-you',
    nameAr: 'سترونجر ويذ يو إنتنسلي',
    nameEn: 'Stronger With You Intensely',
    gender: 'men',
    genderLabel: 'رجالي',
    categories: ['men', 'bestseller', 'vanilla'],
    family: 'فانيليا وتوابل دافئة',
    badge: 'الأكثر طلباً',
    badgeType: 'default',
    rating: 4.9,
    reviews: 298,
    image: 'amber_niche',
    concentration: 'Eau de Parfum',
    desc: 'ملك عطور الشتاء والسهرات الرومانسية. دفء التوفي والكستناء المحمصة مع القرفة والفانيليا المدخنة يخلق هالة جذابة ودافئة تأسر القلوب من اللحظة الأولى.',
    notesShort: 'توفي · قرفة · فانيليا',
    pyramid: {
      top: 'فلفل وردي، عرعر، بنفسج',
      heart: 'توفي، قرفة، لافندر، مريمية',
      base: 'فانيليا، كهرمان، حبوب التونكا، جلد',
    },
    longevity: 95,
    sillage: 92,
    season: 'شتاء وخريف · سهرات ومناسبات',
    prices: { 30: 175, 50: 275, 100: 475 },
    oldPrice100: null,
    tags: ['warm', 'evening'],
  },
  {
    id: 'coco-mademoiselle',
    nameAr: 'كوكو مدموزيل',
    nameEn: 'Coco Mademoiselle',
    gender: 'women',
    genderLabel: 'حريمي',
    categories: ['women', 'bestseller', 'fresh'],
    family: 'زهري شيبر كلاسيكي',
    badge: 'كلاسيكي خالد',
    badgeType: 'default',
    rating: 4.9,
    reviews: 224,
    image: 'floral_rose',
    concentration: 'Eau de Parfum',
    desc: 'الأنوثة الباريسية الخالدة في زجاجة. توازن بديع بين البرتقال الحيوي وباقة الورد التركي والياسمين مع قاعدة الباتشولي والمسك الأبيض الناعم.',
    notesShort: 'برتقال · ورد تركي · باتشولي',
    pyramid: {
      top: 'برتقال، برغموت، جريب فروت',
      heart: 'ورد تركي، ياسمين، ليتشي',
      base: 'باتشولي، مسك أبيض، فانيليا، نجيل الهند',
    },
    longevity: 90,
    sillage: 86,
    season: 'ربيع وخريف · طوال اليوم',
    prices: { 30: 175, 50: 275, 100: 475 },
    oldPrice100: null,
    tags: ['fresh', 'daily', 'all'],
  },
  {
    id: 'angels-share',
    nameAr: 'أنجيلز شير',
    nameEn: "Kilian Angels' Share",
    gender: 'unisex',
    genderLabel: 'للجنسين',
    categories: ['unisex', 'niche', 'vanilla', 'oud'],
    family: 'نيش غورماند دافئ',
    badge: 'نيش فاخر',
    badgeType: 'niche',
    rating: 5.0,
    reviews: 194,
    image: 'amber_niche',
    concentration: 'Extrait de Parfum',
    desc: 'رائحة فاخرة تشبه حلوى القرفة الملكية المعتقة في براميل البلوط. يمتزج شراب البرالين مع القرفة وحبوب التونكا والفانيليا لإحساس شتوي مترف ومُدمن.',
    notesShort: 'قرفة · برالين · بلوط وفانيليا',
    pyramid: {
      top: 'نفحات دافئة عنبرية',
      heart: 'قرفة، حبوب التونكا، خشب البلوط',
      base: 'فانيليا، برالين، خشب الصندل',
    },
    longevity: 97,
    sillage: 94,
    season: 'شتاء · سهرات فاخرة',
    prices: { 30: 175, 50: 275, 100: 475 },
    oldPrice100: null,
    tags: ['niche', 'warm', 'evening'],
  },
  {
    id: 'black-opium',
    nameAr: 'بلاك أوبيوم',
    nameEn: 'YSL Black Opium',
    gender: 'women',
    genderLabel: 'حريمي',
    categories: ['women', 'vanilla', 'bestseller'],
    family: 'فانيليا وقهوة داكنة',
    badge: 'جديد ومحبوب',
    badgeType: 'default',
    rating: 4.8,
    reviews: 215,
    image: 'noir_obsidian',
    concentration: 'Eau de Parfum',
    desc: 'عطر السهرة الجريئة والمثيرة. توليفة آسرة تفتتحها نوتة القهوة المحمصة الممزوجة بالكمثرى والزهور البيضاء، لتستقر على فانيليا كثيفة دافئة وساحرة.',
    notesShort: 'قهوة داكنة · ياسمين · فانيليا',
    pyramid: {
      top: 'كمثرى، فلفل وردي، زهر البرتقال',
      heart: 'قهوة، ياسمين، لوز مر',
      base: 'فانيليا، باتشولي، خشب الأرز، كشمير',
    },
    longevity: 89,
    sillage: 87,
    season: 'خريف وشتاء · مسائي',
    prices: { 30: 175, 50: 275, 100: 475 },
    oldPrice100: null,
    tags: ['warm', 'evening'],
  },
  {
    id: 'oud-ispahan',
    nameAr: 'عود أصفهان',
    nameEn: 'Dior Oud Ispahan',
    gender: 'unisex',
    genderLabel: 'للجنسين',
    categories: ['unisex', 'oud', 'niche'],
    family: 'شرقي عود وورد',
    badge: 'ملكي فاخر',
    badgeType: 'niche',
    rating: 4.9,
    reviews: 176,
    image: 'oud_royal',
    concentration: 'Extrait de Parfum',
    desc: 'رحلة إلى قصور الشرق العريقة. يتعانق العود المدخن الفخم مع الورد الدمشقي واللبان والزعفران ليترك أثراً ملكياً طويلاً يدوم ليوم كامل وأكثر.',
    notesShort: 'عود مدخن · ورد دمشقي · لبان',
    pyramid: {
      top: 'لابدانوم فاخر',
      heart: 'ورد دمشقي، باتشولي، زعفران',
      base: 'عود لاوسي، خشب الصندل، أرز',
    },
    longevity: 99,
    sillage: 97,
    season: 'شتاء ومناسبات خاصة',
    prices: { 30: 175, 50: 275, 100: 475 },
    oldPrice100: null,
    tags: ['oud', 'niche', 'evening'],
  },
  {
    id: 'imagination',
    nameAr: 'إيماجينيشن',
    nameEn: 'Louis Vuitton Imagination',
    gender: 'unisex',
    genderLabel: 'للجنسين',
    categories: ['unisex', 'niche', 'fresh'],
    family: 'نيش حمضيات وشاي أسود',
    badge: 'نيش صيفي',
    badgeType: 'niche',
    rating: 4.9,
    reviews: 162,
    image: 'citrus_emerald',
    concentration: 'Eau de Parfum',
    desc: 'نقاء صيفي استثنائي يشبه النسيم المنعش فوق البحر الأبيض المتوسط. يجمع بين الأترج الصقلي والبرغموت مع الشاي الأسود الصيني والأمبروكسان الراقي.',
    notesShort: 'حمضيات · شاي أسود · أمبروكسان',
    pyramid: {
      top: 'أترج، برغموت كالابريا، برتقال صقلي',
      heart: 'زنجبيل نيجيري، نيرولي تونسي، قرفة',
      base: 'شاي أسود صيني، أمبروكسان، غاياك',
    },
    longevity: 89,
    sillage: 86,
    season: 'ربيع وصيف · صباحي ويومي',
    prices: { 30: 175, 50: 275, 100: 475 },
    oldPrice100: null,
    tags: ['niche', 'fresh', 'daily'],
  },
  {
    id: 'versace-eros',
    nameAr: 'فرزاتشي إيروس',
    nameEn: 'Versace Eros',
    gender: 'men',
    genderLabel: 'رجالي',
    categories: ['men', 'fresh', 'vanilla'],
    family: 'منعش سويت شبابي',
    badge: 'الأكثر شبابية',
    badgeType: 'default',
    rating: 4.8,
    reviews: 231,
    image: 'fresh_blue',
    concentration: 'Eau de Parfum',
    desc: 'طاقة شبابية لا تهدأ وجاذبية لافتة. يبدأ ببرودة النعناع والتفاح الأخضر والليمون ثم ينفتح على دفء حبوب التونكا والفانيليا لإطلالة جريئة ومحبوبة.',
    notesShort: 'نعناع · تفاح أخضر · فانيليا',
    pyramid: {
      top: 'نعناع، تفاح أخضر، ليمون إيطالي',
      heart: 'حبوب التونكا، أمبروكسان، إبرة الراعي',
      base: 'فانيليا مدغشقر، أرز، طحلب السنديان',
    },
    longevity: 88,
    sillage: 90,
    season: 'ربيع وخريف · خروجات وسهرات',
    prices: { 30: 175, 50: 275, 100: 475 },
    oldPrice100: null,
    tags: ['fresh', 'warm', 'evening'],
  },
  {
    id: 'good-girl',
    nameAr: 'جود جيرل',
    nameEn: 'Carolina Herrera Good Girl',
    gender: 'women',
    genderLabel: 'حريمي',
    categories: ['women', 'vanilla'],
    family: 'زهري سويت دافئ',
    badge: 'محبوب جداً',
    badgeType: 'default',
    rating: 4.8,
    reviews: 208,
    image: 'blush_velvet',
    concentration: 'Eau de Parfum',
    desc: 'التناقض الساحر بين الرقة والجرأة. يمزج بين اللوز والقهوة وباقة مسك الروم والياسمين مع الكاكاو والتونكا الفاخرة لعطر أنثوي مسائي بامتياز.',
    notesShort: 'لوز · مسك الروم · كاكاو وفانيليا',
    pyramid: {
      top: 'لوز، قهوة، برغموت، ليمون',
      heart: 'مسك الروم، ياسمين سامباك، سوسن',
      base: 'تونكا، كاكاو، فانيليا، برالين، قرفة',
    },
    longevity: 90,
    sillage: 88,
    season: 'خريف وشتاء · مسائي',
    prices: { 30: 175, 50: 275, 100: 475 },
    oldPrice100: null,
    tags: ['warm', 'evening'],
  },
  {
    id: 'la-vie-est-belle',
    nameAr: 'لا في إيه بيل',
    nameEn: 'Lancôme La Vie Est Belle',
    gender: 'women',
    genderLabel: 'حريمي',
    categories: ['women', 'vanilla', 'bestseller'],
    family: 'فانيليا وسوسن حلو',
    badge: 'الأكثر مبيعاً',
    badgeType: 'default',
    rating: 4.9,
    reviews: 245,
    image: 'blush_velvet',
    concentration: 'Eau de Parfum',
    desc: 'إشراقة السعادة والأنوثة الدافئة. زهرة السوسن الفاخرة تمتزج مع الكشمش الأسود والكمثرى وقاعدة غنية من البرالين والفانيليا لرائحة دافئة تدوم ساعات طويلة.',
    notesShort: 'سوسن · برالين · فانيليا وكمثرى',
    pyramid: {
      top: 'كشمش أسود، كمثرى ناضجة',
      heart: 'سوسن، ياسمين، زهر البرتقال',
      base: 'برالين، فانيليا، باتشولي، حبوب التونكا',
    },
    longevity: 91,
    sillage: 89,
    season: 'خريف وشتاء · يومي ومسائي',
    prices: { 30: 175, 50: 275, 100: 475 },
    oldPrice100: null,
    tags: ['warm', 'all'],
  },
  {
    id: 'musk-tahara',
    nameAr: 'مسك الطهارة الملكي',
    nameEn: 'Royal White Musk',
    gender: 'unisex',
    genderLabel: 'للجنسين',
    categories: ['unisex', 'vanilla', 'oud', 'fresh'],
    family: 'مسك أبيض ناعم',
    badge: 'توقيع الدار',
    badgeType: 'default',
    rating: 4.9,
    reviews: 187,
    image: 'musk_velvet',
    concentration: 'Extrait de Parfum',
    desc: 'نقاء مخملي يأسر الحواس. مسك أبيض فرنسي فائق النعومة ممزوج بلمسات الفانيليا الكريمية وزهرة القطن والبودرة الراقية لإحساس دائم بالنظافة والفخامة.',
    notesShort: 'مسك أبيض · فانيليا · زهر القطن',
    pyramid: {
      top: 'زهور بيضاء، نسمات قطنية نقية',
      heart: 'مسك أبيض فاخر، ورد ناعم',
      base: 'فانيليا كريمية، عنبر ناعم، خشب الصندل',
    },
    longevity: 94,
    sillage: 78,
    season: 'جميع المواسم · يومي بعد الاستحمام',
    prices: { 30: 175, 50: 275, 100: 475 },
    oldPrice100: null,
    tags: ['fresh', 'warm', 'daily', 'all'],
  },
];

const CATEGORIES = [
  { id: 'all', label: 'الكل' },
  { id: 'bestseller', label: 'الأكثر مبيعاً' },
  { id: 'men', label: 'رجالي' },
  { id: 'women', label: 'حريمي' },
  { id: 'unisex', label: 'للجنسين' },
  { id: 'oud', label: 'شرقي وعود' },
  { id: 'niche', label: 'نيش فاخرة' },
  { id: 'vanilla', label: 'فانيليا ومسك' },
  { id: 'fresh', label: 'منعش وصيفي' },
];

// Application State
const state = {
  activeCategory: 'all',
  searchQuery: '',
  sortBy: 'popular',
  selectedSizes: {}, // perfumeId -> 30 | 50 | 100
  cart: [], // [{ id, size, qty }]
  wishlist: [], // [perfumeId]
  promoCode: null,
  selectedGov: 'القاهرة',
  paymentMethod: 'cash',
  quizStep: 0,
  quizAnswers: { gender: '', style: '', time: '' },
};

// Default size = 100ml for display
PERFUMES.forEach((p) => {
  state.selectedSizes[p.id] = 100;
});

// Load saved cart/wishlist safely
try {
  const savedCart = JSON.parse(localStorage.getItem('ll_cart') || '[]');
  if (Array.isArray(savedCart)) state.cart = savedCart;
  const savedWish = JSON.parse(localStorage.getItem('ll_wish') || '[]');
  if (Array.isArray(savedWish)) state.wishlist = savedWish;
} catch (_) {}

function persistState() {
  try {
    localStorage.setItem('ll_cart', JSON.stringify(state.cart));
    localStorage.setItem('ll_wish', JSON.stringify(state.wishlist));
  } catch (_) {}
}

// Helpers
const formatEGP = (n) => Number(n).toLocaleString('en-US');

let toastTimer;
function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.innerHTML = `<span class="dot"></span><span>${msg}</span>`;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2800);
}

// Populate static image tags from imgSrc (supports standalone data URI injection)
function hydrateStaticImages() {
  document.querySelectorAll('[data-img]').forEach((img) => {
    const key = img.getAttribute('data-img');
    img.src = imgSrc(key);
  });
}

// Render Category Filter Tabs
function renderCategoryTabs() {
  const container = document.getElementById('categoryTabs');
  if (!container) return;
  container.innerHTML = CATEGORIES.map((c) => {
    const count = c.id === 'all'
      ? PERFUMES.length
      : PERFUMES.filter((p) => p.categories.includes(c.id)).length;
    return `
      <button type="button" class="tab-btn ${state.activeCategory === c.id ? 'active' : ''}"
              data-cat="${c.id}" aria-pressed="${state.activeCategory === c.id}">
        ${c.label} <span style="opacity:.72;font-size:.78em;">(${count})</span>
      </button>`;
  }).join('');

  container.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeCategory = btn.dataset.cat;
      renderCategoryTabs();
      renderProducts();
    });
  });
}

// Filter & Sort Products
function getFilteredProducts() {
  let list = PERFUMES.filter((p) => {
    const matchesCat = state.activeCategory === 'all' || p.categories.includes(state.activeCategory);
    if (!matchesCat) return false;
    if (!state.searchQuery.trim()) return true;
    const q = state.searchQuery.trim().toLowerCase();
    return (
      p.nameAr.toLowerCase().includes(q) ||
      p.nameEn.toLowerCase().includes(q) ||
      p.family.toLowerCase().includes(q) ||
      p.notesShort.toLowerCase().includes(q) ||
      p.pyramid.top.toLowerCase().includes(q) ||
      p.pyramid.heart.toLowerCase().includes(q) ||
      p.pyramid.base.toLowerCase().includes(q)
    );
  });

  if (state.sortBy === 'price-asc') {
    list.sort((a, b) => a.prices[state.selectedSizes[a.id]] - b.prices[state.selectedSizes[b.id]]);
  } else if (state.sortBy === 'price-desc') {
    list.sort((a, b) => b.prices[state.selectedSizes[b.id]] - a.prices[state.selectedSizes[a.id]]);
  } else if (state.sortBy === 'rating') {
    list.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
  } else {
    list.sort((a, b) => b.reviews - a.reviews);
  }
  return list;
}

// Render Products Grid
function renderProducts() {
  const grid = document.getElementById('productsGrid');
  const countEl = document.getElementById('resultCount');
  if (!grid) return;

  const list = getFilteredProducts();
  if (countEl) {
    countEl.textContent = `عرض ${list.length} من ${PERFUMES.length} عطر`;
  }

  if (!list.length) {
    grid.innerHTML = `
      <div class="empty-state">
        <h3>لم نجد عطراً مطابقاً لبحثك</h3>
        <p>جرب البحث باسم آخر مثل "سوفاج"، "فانيليا"، "عود"، أو استعرض كل العطور.</p>
        <button type="button" class="btn btn-outline btn-sm" id="resetFiltersBtn">عرض كل العطور</button>
      </div>`;
    document.getElementById('resetFiltersBtn')?.addEventListener('click', () => {
      state.activeCategory = 'all';
      state.searchQuery = '';
      const searchInput = document.getElementById('searchInput');
      if (searchInput) searchInput.value = '';
      renderCategoryTabs();
      renderProducts();
    });
    return;
  }

  grid.innerHTML = list.map((p) => {
    const size = state.selectedSizes[p.id] || 100;
    const price = p.prices[size];
    const oldPrice = size === 100 ? p.oldPrice100 : null;
    const isWish = state.wishlist.includes(p.id);
    return `
      <article class="product-card" data-id="${p.id}">
        <div class="card-media" data-action="quickview" data-id="${p.id}">
          <img src="${imgSrc(p.image)}" alt="${p.nameAr} - ${p.nameEn}" />
          <span class="card-badge ${p.badgeType === 'niche' ? 'niche' : ''}">${p.badge}</span>
          <button type="button" class="wish-btn ${isWish ? 'active' : ''}" data-action="wish" data-id="${p.id}" aria-label="إضافة للمفضلة">
            <svg viewBox="0 0 24 24" fill="${isWish ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
          </button>
          <div class="quick-view-overlay">
            <span class="quick-view-pill">عرض التفاصيل والهرم العطري</span>
          </div>
        </div>
        <div class="card-body">
          <div class="card-meta">
            <span>${p.genderLabel} · ${p.family}</span>
            <span class="card-rating">★ ${p.rating.toFixed(1)}</span>
          </div>
          <h3 class="card-title-ar" data-action="quickview" data-id="${p.id}">${p.nameAr}</h3>
          <div class="card-title-en">${p.nameEn}</div>
          <p class="card-notes">${p.notesShort}</p>
          <div class="size-pills" role="group" aria-label="اختر الحجم">
            ${[30, 50, 100].map((s) => `
              <button type="button" class="size-pill ${size === s ? 'active' : ''}" data-action="size" data-id="${p.id}" data-size="${s}">
                ${s} مل
              </button>
            `).join('')}
          </div>
          <div class="card-footer">
            <div class="price-box">
              <span class="price-current tabular-nums">${formatEGP(price)}<small>ج.م</small></span>
              ${oldPrice ? `<span class="price-old tabular-nums">${formatEGP(oldPrice)} ج.م</span>` : ''}
            </div>
            <button type="button" class="add-btn" data-action="add" data-id="${p.id}">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 0 1-8 0"/>
              </svg>
              أضف للسلة
            </button>
          </div>
        </div>
      </article>`;
  }).join('');
}

// Product Grid Event Delegation
function setupGridDelegation() {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;
  grid.addEventListener('click', (e) => {
    const target = e.target.closest('[data-action]');
    if (!target) return;
    const action = target.dataset.action;
    const id = target.dataset.id;

    if (action === 'size') {
      const size = Number(target.dataset.size);
      state.selectedSizes[id] = size;
      renderProducts();
    } else if (action === 'wish') {
      e.stopPropagation();
      toggleWishlist(id);
    } else if (action === 'add') {
      const size = state.selectedSizes[id] || 100;
      addToCart(id, size);
    } else if (action === 'quickview') {
      openQuickView(id);
    }
  });
}

// Wishlist
function toggleWishlist(id) {
  const idx = state.wishlist.indexOf(id);
  const p = PERFUMES.find((x) => x.id === id);
  if (idx >= 0) {
    state.wishlist.splice(idx, 1);
    showToast(`تمت إزالة ${p.nameAr} من المفضلة`);
  } else {
    state.wishlist.push(id);
    showToast(`تمت إضافة ${p.nameAr} إلى المفضلة`);
  }
  persistState();
  updateHeaderBadges();
  renderProducts();
  renderWishlistDrawer();
}

// Cart Functions
function addToCart(id, size = 100) {
  const p = PERFUMES.find((x) => x.id === id);
  if (!p) return;
  const existing = state.cart.find((item) => item.id === id && item.size === size);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ id, size, qty: 1 });
  }
  persistState();
  updateHeaderBadges();
  renderCartDrawer();
  showToast(`أُضيف ${p.nameAr} (${size} مل) إلى السلة`);
}

function updateCartQty(id, size, delta) {
  const item = state.cart.find((x) => x.id === id && x.size === size);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    state.cart = state.cart.filter((x) => !(x.id === id && x.size === size));
  }
  persistState();
  updateHeaderBadges();
  renderCartDrawer();
}

function removeFromCart(id, size) {
  state.cart = state.cart.filter((x) => !(x.id === id && x.size === size));
  persistState();
  updateHeaderBadges();
  renderCartDrawer();
}

function buildGovOptions(selected) {
  return Object.entries(SHIPPING_RATES)
    .map(([gov, fee]) => `<option value="${gov}" ${gov === selected ? 'selected' : ''}>${gov} (${fee} ج.م)</option>`)
    .join('');
}

function getCartTotals(gov = state.selectedGov) {
  const subtotal = state.cart.reduce((sum, item) => {
    const p = PERFUMES.find((x) => x.id === item.id);
    return sum + (p ? p.prices[item.size] * item.qty : 0);
  }, 0);
  const discountRate = state.promoCode ? PROMO_CODES[state.promoCode] || 0 : 0;
  const discount = Math.round(subtotal * discountRate);
  const afterDiscount = subtotal - discount;
  const baseShipping = SHIPPING_RATES[gov] ?? 120;
  const shipping = subtotal === 0 ? 0 : (afterDiscount >= FREE_SHIPPING_THRESHOLD ? 0 : baseShipping);
  const total = afterDiscount + shipping;
  return { subtotal, discount, shipping, total, discountRate, baseShipping };
}

function updateHeaderBadges() {
  const cartCount = state.cart.reduce((s, i) => s + i.qty, 0);
  const wishCount = state.wishlist.length;
  const cartBadge = document.getElementById('cartBadge');
  const wishBadge = document.getElementById('wishBadge');
  if (cartBadge) {
    cartBadge.textContent = cartCount;
    cartBadge.classList.toggle('visible', cartCount > 0);
  }
  if (wishBadge) {
    wishBadge.textContent = wishCount;
    wishBadge.classList.toggle('visible', wishCount > 0);
  }
}

function renderCartDrawer() {
  const body = document.getElementById('cartBody');
  const footer = document.getElementById('cartFooter');
  const progress = document.getElementById('shippingProgress');
  if (!body || !footer || !progress) return;

  const { subtotal, discount, shipping, total } = getCartTotals();

  // Shipping Progress
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - (subtotal - discount));
  const pct = Math.min(100, Math.round(((subtotal - discount) / FREE_SHIPPING_THRESHOLD) * 100));
  if (subtotal === 0) {
    progress.innerHTML = `أضف عطوراً بقيمة <strong>${formatEGP(FREE_SHIPPING_THRESHOLD)} ج.م</strong> للحصول على شحن مجاني!`;
  } else if (remaining === 0) {
    progress.innerHTML = `مبروك! طلبك مؤهل للحصول على <strong>شحن مجاني</strong> لجميع المحافظات <div class="progress-track"><div class="progress-fill" style="width:100%"></div></div>`;
  } else {
    progress.innerHTML = `باقي <strong>${formatEGP(remaining)} ج.م</strong> فقط للحصول على شحن مجاني <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>`;
  }

  if (!state.cart.length) {
    body.innerHTML = `
      <div class="cart-empty">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4">
          <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
          <line x1="3" y1="6" x2="21" y2="6"/>
          <path d="M16 10a4 4 0 0 1-8 0"/>
        </svg>
        <h4>سلة التسوق فارغة حالياً</h4>
        <p>تصفح مجموعتنا المختارة من أشهر العطور العالمية</p>
      </div>`;
    footer.style.display = 'none';
    return;
  }

  footer.style.display = 'flex';
  body.innerHTML = state.cart.map((item) => {
    const p = PERFUMES.find((x) => x.id === item.id);
    if (!p) return '';
    const linePrice = p.prices[item.size] * item.qty;
    return `
      <div class="cart-item">
        <img src="${imgSrc(p.image)}" alt="${p.nameAr}" />
        <div class="cart-item-info">
          <div class="cart-item-top">
            <div>
              <div class="cart-item-title">${p.nameAr}</div>
              <div class="cart-item-size">${p.nameEn} · ${item.size} مل</div>
            </div>
            <button type="button" class="remove-btn" data-remove="${p.id}" data-size="${item.size}" aria-label="حذف">✕</button>
          </div>
          <div class="cart-item-bottom">
            <div class="qty-control">
              <button type="button" class="qty-btn" data-qty="${p.id}" data-size="${item.size}" data-delta="1">+</button>
              <span class="qty-val tabular-nums">${item.qty}</span>
              <button type="button" class="qty-btn" data-qty="${p.id}" data-size="${item.size}" data-delta="-1">−</button>
            </div>
            <span class="cart-item-price tabular-nums">${formatEGP(linePrice)} ج.م</span>
          </div>
        </div>
      </div>`;
  }).join('');

  body.querySelectorAll('[data-qty]').forEach((b) => {
    b.addEventListener('click', () => updateCartQty(b.dataset.qty, Number(b.dataset.size), Number(b.dataset.delta)));
  });
  body.querySelectorAll('[data-remove]').forEach((b) => {
    b.addEventListener('click', () => removeFromCart(b.dataset.remove, Number(b.dataset.size)));
  });

  document.getElementById('sumSubtotal').textContent = `${formatEGP(subtotal)} ج.م`;
  const discLine = document.getElementById('sumDiscountLine');
  if (discount > 0) {
    discLine.style.display = 'flex';
    document.getElementById('sumDiscount').textContent = `− ${formatEGP(discount)} ج.م`;
  } else {
    discLine.style.display = 'none';
  }
  document.getElementById('sumShipping').textContent = shipping === 0 ? 'مجاني' : `${formatEGP(shipping)} ج.م`;
  document.getElementById('sumTotal').textContent = `${formatEGP(total)} ج.م`;
  const cartGov = document.getElementById('cartGovSelect');
  if (cartGov && cartGov.value !== state.selectedGov) {
    cartGov.value = state.selectedGov;
  }
}

function renderWishlistDrawer() {
  const body = document.getElementById('wishBody');
  if (!body) return;
  if (!state.wishlist.length) {
    body.innerHTML = `
      <div class="cart-empty">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
        </svg>
        <h4>قائمة المفضلة فارغة</h4>
        <p>اضغط على علامة القلب بجانب أي عطر لحفظه هنا</p>
      </div>`;
    return;
  }

  body.innerHTML = state.wishlist.map((id) => {
    const p = PERFUMES.find((x) => x.id === id);
    if (!p) return '';
    return `
      <div class="cart-item">
        <img src="${imgSrc(p.image)}" alt="${p.nameAr}" />
        <div class="cart-item-info">
          <div class="cart-item-top">
            <div>
              <div class="cart-item-title">${p.nameAr}</div>
              <div class="cart-item-size">${p.nameEn} · يبدأ من ${formatEGP(p.prices[30])} ج.م</div>
            </div>
            <button type="button" class="remove-btn" data-unwish="${p.id}" aria-label="إزالة">✕</button>
          </div>
          <div class="cart-item-bottom">
            <button type="button" class="add-btn" data-wish-add="${p.id}">أضف 100 مل للسلة</button>
          </div>
        </div>
      </div>`;
  }).join('');

  body.querySelectorAll('[data-unwish]').forEach((b) => {
    b.addEventListener('click', () => toggleWishlist(b.dataset.unwish));
  });
  body.querySelectorAll('[data-wish-add]').forEach((b) => {
    b.addEventListener('click', () => addToCart(b.dataset.wishAdd, 100));
  });
}

// Overlay Control
function closeAllOverlays() {
  document.getElementById('backdrop')?.classList.remove('open');
  document.querySelectorAll('.drawer, .modal').forEach((el) => el.classList.remove('open'));
  document.body.style.overflow = '';
}

function openOverlay(id) {
  closeAllOverlays();
  document.getElementById('backdrop')?.classList.add('open');
  document.getElementById(id)?.classList.add('open');
  document.body.style.overflow = 'hidden';
}

// Quick View Modal
function openQuickView(id) {
  const p = PERFUMES.find((x) => x.id === id);
  if (!p) return;
  let activeSize = state.selectedSizes[id] || 100;
  const content = document.getElementById('quickViewContent');
  if (!content) return;

  function render() {
    const isWish = state.wishlist.includes(p.id);
    const price = p.prices[activeSize];
    content.innerHTML = `
      <button type="button" class="close-btn modal-close" id="qvCloseBtn" aria-label="إغلاق">✕</button>
      <div class="qv-grid">
        <div class="qv-media">
          <img src="${imgSrc(p.image)}" alt="${p.nameAr}" />
        </div>
        <div class="qv-content">
          <div class="qv-eyebrow">${p.genderLabel} · ${p.family} · ${p.concentration}</div>
          <h2 class="qv-title-ar">${p.nameAr}</h2>
          <div class="qv-title-en">${p.nameEn}</div>
          <div style="font-size:.82rem;color:var(--gold-bright);">★ ${p.rating.toFixed(1)} <span style="color:var(--text-muted);">(${p.reviews} تقييم) · ${p.season}</span></div>
          <p class="qv-desc">${p.desc}</p>
          <div class="pyramid">
            <div class="pyramid-row"><strong>مقدمة العطر</strong><span>${p.pyramid.top}</span></div>
            <div class="pyramid-row"><strong>قلب العطر</strong><span>${p.pyramid.heart}</span></div>
            <div class="pyramid-row"><strong>قاعدة العطر</strong><span>${p.pyramid.base}</span></div>
          </div>
          <div class="meters">
            <div class="meter">
              <label><span>الثبات</span><span>${p.longevity}%</span></label>
              <div class="meter-bar"><div class="meter-fill" style="width:${p.longevity}%"></div></div>
            </div>
            <div class="meter">
              <label><span>الفوحان</span><span>${p.sillage}%</span></label>
              <div class="meter-bar"><div class="meter-fill" style="width:${p.sillage}%"></div></div>
            </div>
          </div>
          <div>
            <div style="font-size:.78rem;color:var(--text-muted);margin-bottom:6px;">اختر الحجم المناسب:</div>
            <div class="size-pills">
              ${[30, 50, 100].map((s) => `
                <button type="button" class="size-pill ${activeSize === s ? 'active' : ''}" data-qv-size="${s}">
                  ${s} مل — ${formatEGP(p.prices[s])} ج.م
                </button>`).join('')}
            </div>
          </div>
          <div class="qv-price-row">
            <span class="qv-price tabular-nums">${formatEGP(price)} <small style="font-size:.82rem;color:var(--text-stone);">ج.م</small></span>
            <span style="font-size:.78rem;color:var(--success);">متوفر للشحن الفوري</span>
          </div>
          <div class="qv-actions">
            <button type="button" class="btn btn-gold" style="flex:1;" id="qvAddBtn">أضف إلى السلة</button>
            <button type="button" class="icon-btn ${isWish ? 'active' : ''}" id="qvWishBtn" style="border-radius:6px;width:48px;height:48px;" aria-label="المفضلة">
              <svg viewBox="0 0 24 24" fill="${isWish ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
            </button>
          </div>
        </div>
      </div>`;

    content.querySelector('#qvCloseBtn')?.addEventListener('click', closeAllOverlays);
    content.querySelectorAll('[data-qv-size]').forEach((b) => {
      b.addEventListener('click', () => {
        activeSize = Number(b.dataset.qvSize);
        state.selectedSizes[p.id] = activeSize;
        render();
        renderProducts();
      });
    });
    content.querySelector('#qvAddBtn')?.addEventListener('click', () => {
      addToCart(p.id, activeSize);
      closeAllOverlays();
      openOverlay('cartDrawer');
    });
    content.querySelector('#qvWishBtn')?.addEventListener('click', () => {
      toggleWishlist(p.id);
      render();
    });
  }

  render();
  openOverlay('quickViewModal');
}

// Scent Finder Quiz Modal
const QUIZ_STEPS = [
  {
    key: 'gender',
    label: 'السؤال 1 من 3',
    q: 'العطر مخصص لمين؟',
    options: [
      { value: 'men', title: 'رجالي', desc: 'حضور قوي وأناقة ذكورية' },
      { value: 'women', title: 'حريمي', desc: 'أنوثة راقية وجاذبية ناعمة' },
      { value: 'unisex', title: 'للجنسين', desc: 'عطور فاخرة تناسب الجميع' },
      { value: 'any', title: 'مش فارقة، الأهم الرائحة', desc: 'اعرض لي أفضل الترشيحات' },
    ],
  },
  {
    key: 'style',
    label: 'السؤال 2 من 3',
    q: 'إيه الطابع العطري اللي بتفضله؟',
    options: [
      { value: 'fresh', title: 'منعش وصيفي', desc: 'حمضيات، برغموت، نفحات بحرية' },
      { value: 'warm', title: 'دافئ وفانيليا', desc: 'فانيليا، توفي، عنبر ناعم' },
      { value: 'oud', title: 'شرقي وعود ملكي', desc: 'عود فاخر، بخور، ورد دمشقي' },
      { value: 'niche', title: 'نيش مميز ومختلف', desc: 'روائح نادرة تلفت الأنظار فوراً' },
    ],
  },
  {
    key: 'time',
    label: 'السؤال 3 من 3',
    q: 'هتستخدم العطر امتى أغلب الوقت؟',
    options: [
      { value: 'daily', title: 'يومي صباحي وعمل', desc: 'أنيق وخفيف ومنعش' },
      { value: 'evening', title: 'سهرات ومناسبات', desc: 'ثابت وفواح يلفت الانتباه' },
      { value: 'all', title: 'عطر واحد لكل الأوقات', desc: 'متوازن وشيك طوال اليوم' },
    ],
  },
];

function openScentFinder() {
  state.quizStep = 0;
  state.quizAnswers = { gender: '', style: '', time: '' };
  renderQuiz();
  openOverlay('quizModal');
}

function renderQuiz() {
  const container = document.getElementById('quizBody');
  if (!container) return;

  if (state.quizStep < QUIZ_STEPS.length) {
    const step = QUIZ_STEPS[state.quizStep];
    container.innerHTML = `
      <div class="quiz-step-label">${step.label}</div>
      <div class="quiz-question">${step.q}</div>
      <div class="quiz-options">
        ${step.options.map((opt) => `
          <button type="button" class="quiz-opt" data-qval="${opt.value}">
            <strong>${opt.title}</strong>
            <span>${opt.desc}</span>
          </button>
        `).join('')}
      </div>
      ${state.quizStep > 0 ? `<button type="button" class="btn btn-outline btn-sm" id="quizBackBtn">← رجوع للسؤال السابق</button>` : ''}
    `;

    container.querySelectorAll('.quiz-opt').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.quizAnswers[step.key] = btn.dataset.qval;
        state.quizStep += 1;
        renderQuiz();
      });
    });
    container.querySelector('#quizBackBtn')?.addEventListener('click', () => {
      state.quizStep -= 1;
      renderQuiz();
    });
    return;
  }

  // Score perfumes based on quiz answers
  const { gender, style, time } = state.quizAnswers;
  const matches = PERFUMES.map((p) => {
    let score = 0;
    if (gender === 'any' || p.gender === gender) score += 4;
    else if (p.gender === 'unisex') score += 2;
    if (p.tags.includes(style)) score += 4;
    if (p.tags.includes(time)) score += 2;
    return { p, score };
  })
    .sort((a, b) => b.score - a.score || b.p.rating - a.p.rating)
    .slice(0, 3)
    .map((x) => x.p);

  container.innerHTML = `
    <div class="quiz-step-label">نتيجة اختيارك</div>
    <div class="quiz-question">أفضل 3 عطور مناسبة لذوقك</div>
    <div class="quiz-results">
      ${matches.map((p) => `
        <div class="quiz-match">
          <img src="${imgSrc(p.image)}" alt="${p.nameAr}" />
          <div class="quiz-match-info">
            <strong>${p.nameAr}</strong>
            <small>${p.nameEn} · ${p.family}</small>
            <p>${p.notesShort}</p>
          </div>
          <div style="display:flex;flex-direction:column;gap:6px;flex-shrink:0;">
            <button type="button" class="btn btn-gold btn-sm" data-qadd="${p.id}">أضف 100 مل</button>
            <button type="button" class="btn btn-outline btn-sm" data-qview="${p.id}">التفاصيل</button>
          </div>
        </div>
      `).join('')}
    </div>
    <div style="display:flex;gap:10px;justify-content:space-between;">
      <button type="button" class="btn btn-outline btn-sm" id="quizRestartBtn">إعادة الاختبار</button>
      <button type="button" class="btn btn-gold btn-sm" id="quizCloseDoneBtn">متابعة التسوق</button>
    </div>
  `;

  container.querySelectorAll('[data-qadd]').forEach((b) => {
    b.addEventListener('click', () => {
      addToCart(b.dataset.qadd, 100);
      openOverlay('cartDrawer');
    });
  });
  container.querySelectorAll('[data-qview]').forEach((b) => {
    b.addEventListener('click', () => openQuickView(b.dataset.qview));
  });
  container.querySelector('#quizRestartBtn')?.addEventListener('click', openScentFinder);
  container.querySelector('#quizCloseDoneBtn')?.addEventListener('click', closeAllOverlays);
}

// Checkout Modal
function openCheckout() {
  if (!state.cart.length) {
    showToast('السلة فارغة، أضف عطوراً أولاً');
    return;
  }
  const body = document.getElementById('checkoutBody');
  let totals = getCartTotals(state.selectedGov);
  state.paymentMethod = 'cash';

  body.innerHTML = `
    <form id="checkoutForm">
      <div class="form-grid">
        <div class="field">
          <label for="coName">الاسم الكامل *</label>
          <input id="coName" type="text" required placeholder="مثال: أحمد محمد" />
        </div>
        <div class="field">
          <label for="coPhone">رقم الموبايل *</label>
          <input id="coPhone" type="tel" required placeholder="01XXXXXXXXX" />
        </div>
        <div class="field">
          <label for="coGov">المحافظة *</label>
          <select id="coGov" required>${buildGovOptions(state.selectedGov)}</select>
        </div>
        <div class="field">
          <label for="coArea">المنطقة / الحي</label>
          <input id="coArea" type="text" placeholder="مثال: مدينة نصر" />
        </div>
        <div class="field full">
          <label for="coAddress">العنوان بالتفصيل *</label>
          <input id="coAddress" type="text" required placeholder="اسم الشارع، رقم العمارة، الشقة" />
        </div>
      </div>

      <div style="font-size:.82rem;font-weight:600;color:var(--text-stone);margin-bottom:8px;">طريقة الدفع</div>
      <div class="payment-options">
        <button type="button" class="pay-option active" data-pay="cash">الدفع عند الاستلام</button>
        <button type="button" class="pay-option" data-pay="vodafone">فودافون كاش</button>
        <button type="button" class="pay-option" data-pay="instapay">InstaPay</button>
      </div>
      <div class="payment-info-box" id="paymentInfoBox"></div>

      <div class="summary-lines" style="padding:14px;background:var(--bg-card);border:1px solid var(--gold-line);border-radius:8px;margin-bottom:18px;">
        <div class="summary-line"><span>عدد المنتجات</span><span>${state.cart.reduce((s, i) => s + i.qty, 0)}</span></div>
        <div class="summary-line"><span>الإجمالي الفرعي</span><span>${formatEGP(totals.subtotal)} ج.م</span></div>
        ${totals.discount > 0 ? `<div class="summary-line discount"><span>الخصم (${state.promoCode})</span><span>− ${formatEGP(totals.discount)} ج.م</span></div>` : ''}
        <div class="summary-line"><span>الشحن (<span id="coShipGov">${state.selectedGov}</span>)</span><span id="coShipCost">${totals.shipping === 0 ? 'مجاني' : `${formatEGP(totals.shipping)} ج.م`}</span></div>
        <div class="summary-line total"><span>الإجمالي المطلوب</span><span id="coTotal">${formatEGP(totals.total)} ج.م</span></div>
      </div>

      <button type="submit" class="btn btn-gold btn-block">تأكيد الطلب الآن</button>
    </form>
  `;

  body.querySelector('#coGov')?.addEventListener('change', (ev) => {
    state.selectedGov = ev.target.value;
    totals = getCartTotals(state.selectedGov);
    const shipGov = body.querySelector('#coShipGov');
    const shipCost = body.querySelector('#coShipCost');
    const totalEl = body.querySelector('#coTotal');
    if (shipGov) shipGov.textContent = state.selectedGov;
    if (shipCost) shipCost.textContent = totals.shipping === 0 ? 'مجاني' : `${formatEGP(totals.shipping)} ج.م`;
    if (totalEl) totalEl.textContent = `${formatEGP(totals.total)} ج.م`;
    renderCartDrawer();
  });

  function updatePaymentInfo() {
    const box = body.querySelector('#paymentInfoBox');
    if (!box) return;
    if (state.paymentMethod === 'cash') {
      box.innerHTML = 'الدفع نقداً عند استلام الطلب من المندوب.';
    } else if (state.paymentMethod === 'vodafone') {
      box.innerHTML = `
        <div>يرجى تحويل المبلغ على رقم <strong>فودافون كاش</strong> وإرسال صورة التحويل على واتساب (${WHATSAPP_DISPLAY}):</div>
        <div class="payment-info-row">
          <span class="pay-num">${VODAFONE_CASH_NUMBER}</span>
          <button type="button" class="copy-mini-btn" data-copy-num="${VODAFONE_CASH_NUMBER}">نسخ الرقم</button>
        </div>`;
    } else {
      box.innerHTML = `
        <div>يرجى التحويل عبر <strong>انستا باي (InstaPay)</strong> وإرسال صورة التحويل على واتساب (${WHATSAPP_DISPLAY}):</div>
        <div class="payment-info-row">
          <span class="pay-num">${INSTAPAY_NUMBER}</span>
          <button type="button" class="copy-mini-btn" data-copy-num="${INSTAPAY_NUMBER}">نسخ الرقم</button>
        </div>`;
    }
    box.querySelector('[data-copy-num]')?.addEventListener('click', (ev) => {
      const num = ev.currentTarget.dataset.copyNum;
      navigator.clipboard?.writeText(num).then(() => showToast(`تم نسخ الرقم ${num}`))
        .catch(() => showToast(`الرقم: ${num}`));
    });
  }

  updatePaymentInfo();

  body.querySelectorAll('.pay-option').forEach((btn) => {
    btn.addEventListener('click', () => {
      body.querySelectorAll('.pay-option').forEach((x) => x.classList.remove('active'));
      btn.classList.add('active');
      state.paymentMethod = btn.dataset.pay;
      updatePaymentInfo();
    });
  });

  body.querySelector('#checkoutForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = body.querySelector('#coName').value.trim();
    const phone = body.querySelector('#coPhone').value.trim();
    const gov = body.querySelector('#coGov').value;
    totals = getCartTotals(gov);
    const area = body.querySelector('#coArea').value.trim();
    const address = body.querySelector('#coAddress').value.trim();
    const payLabel = state.paymentMethod === 'cash'
      ? 'الدفع عند الاستلام'
      : (state.paymentMethod === 'vodafone'
          ? `فودافون كاش (${VODAFONE_CASH_NUMBER})`
          : `InstaPay (${INSTAPAY_NUMBER})`);

    const orderNo = `LL-${Math.floor(1000 + Math.random() * 9000)}`;
    const lines = state.cart.map((item) => {
      const p = PERFUMES.find((x) => x.id === item.id);
      return `• ${p.nameAr} (${item.size} مل) × ${item.qty} = ${formatEGP(p.prices[item.size] * item.qty)} ج.م`;
    }).join('\n');

    const shippingLine = totals.shipping === 0
      ? 'الشحن: مجاني (طلب فوق 1,500 ج.م)'
      : `الشحن (${gov}): ${formatEGP(totals.shipping)} ج.م`;
    const discountLine = totals.discount > 0 ? `\nالخصم (${state.promoCode}): − ${formatEGP(totals.discount)} ج.م` : '';
    const summaryText = `طلب جديد من L&L Perfume\nرقم الطلب: #${orderNo}\nالعميل: ${name} (${phone})\nالعنوان: ${gov}${area ? ' - ' + area : ''}، ${address}\nالدفع: ${payLabel}\n\nالمنتجات:\n${lines}\n\nالمجموع الفرعي: ${formatEGP(totals.subtotal)} ج.م${discountLine}\n${shippingLine}\nالإجمالي النهائي: ${formatEGP(totals.total)} ج.م`;
    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(summaryText)}`;

    body.innerHTML = `
      <div class="order-success">
        <div class="success-icon">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
        </div>
        <h4 style="font-size:1.3rem;margin-bottom:4px;">تم تجهيز طلبك بنجاح!</h4>
        <p style="font-size:.9rem;color:var(--text-stone);">اضغط على زر واتساب لإرسال الطلب مباشرة وتأكيده على رقم ${WHATSAPP_DISPLAY}</p>
        <div class="order-code">#${orderNo}</div>
        <div class="order-summary-text">${summaryText}</div>
        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
          <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-sm">إرسال الطلب عبر واتساب</a>
          <button type="button" class="btn btn-gold btn-sm" id="copyOrderBtn">نسخ التفاصيل</button>
          <button type="button" class="btn btn-outline btn-sm" id="doneOrderBtn">العودة للمتجر</button>
        </div>
      </div>
    `;

    state.cart = [];
    state.promoCode = null;
    persistState();
    updateHeaderBadges();
    renderCartDrawer();

    body.querySelector('#copyOrderBtn')?.addEventListener('click', () => {
      navigator.clipboard?.writeText(summaryText).then(() => showToast('تم نسخ تفاصيل الطلب بنجاح'))
        .catch(() => showToast('يمكنك تحديد النص ونسخه يدوياً'));
    });
    body.querySelector('#doneOrderBtn')?.addEventListener('click', closeAllOverlays);
  });

  openOverlay('checkoutModal');
}

// Jump to Category from Collections / Footer
function jumpToCategory(cat) {
  state.activeCategory = cat;
  renderCategoryTabs();
  renderProducts();
  document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Initialization
function init() {
  hydrateStaticImages();
  renderCategoryTabs();
  renderProducts();
  const cartGovSelect = document.getElementById('cartGovSelect');
  if (cartGovSelect) {
    cartGovSelect.innerHTML = buildGovOptions(state.selectedGov);
    cartGovSelect.addEventListener('change', (e) => {
      state.selectedGov = e.target.value;
      renderCartDrawer();
    });
  }
  renderCartDrawer();
  renderWishlistDrawer();
  updateHeaderBadges();
  setupGridDelegation();

  // Header scroll effect
  const header = document.getElementById('siteHeader');
  window.addEventListener('scroll', () => {
    header?.classList.toggle('scrolled', window.scrollY > 24);
  });

  // Search & Sort
  document.getElementById('searchInput')?.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    renderProducts();
  });

  document.getElementById('sortSelect')?.addEventListener('change', (e) => {
    state.sortBy = e.target.value;
    renderProducts();
  });

  // Buttons to open drawers / modals
  document.getElementById('openCartBtn')?.addEventListener('click', () => openOverlay('cartDrawer'));
  document.getElementById('openWishBtn')?.addEventListener('click', () => openOverlay('wishDrawer'));
  document.getElementById('openQuizHero')?.addEventListener('click', openScentFinder);
  document.getElementById('openQuizNav')?.addEventListener('click', openScentFinder);
  document.getElementById('openQuizStory')?.addEventListener('click', openScentFinder);
  document.getElementById('checkoutBtn')?.addEventListener('click', openCheckout);

  // Close overlays
  document.getElementById('backdrop')?.addEventListener('click', closeAllOverlays);
  document.querySelectorAll('[data-close]').forEach((btn) => {
    btn.addEventListener('click', closeAllOverlays);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllOverlays();
  });

  // Promo code apply
  document.getElementById('applyPromoBtn')?.addEventListener('click', () => {
    const input = document.getElementById('promoInput');
    const msg = document.getElementById('promoMsg');
    const code = (input?.value || '').trim().toUpperCase();
    if (PROMO_CODES[code]) {
      state.promoCode = code;
      msg.textContent = `تم تطبيق خصم ${Math.round(PROMO_CODES[code] * 100)}% بنجاح!`;
      msg.className = 'promo-msg ok';
      renderCartDrawer();
      showToast(`تم تفعيل كود الخصم ${code}`);
    } else {
      state.promoCode = null;
      msg.textContent = 'الكود غير صالح. جرب LL10';
      msg.className = 'promo-msg err';
      renderCartDrawer();
    }
  });

  // Copy promo from announcement bar
  document.getElementById('promoChipBtn')?.addEventListener('click', () => {
    navigator.clipboard?.writeText('LL10').catch(() => {});
    const input = document.getElementById('promoInput');
    if (input) input.value = 'LL10';
    showToast('تم نسخ كود الخصم LL10 (خصم 10%)');
  });

  // Focus search button in header
  document.getElementById('focusSearchBtn')?.addEventListener('click', () => {
    document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => document.getElementById('searchInput')?.focus(), 420);
  });

  // Mobile Menu
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const mobileNav = document.getElementById('mobileNav');
  mobileBtn?.addEventListener('click', () => mobileNav?.classList.toggle('open'));
  mobileNav?.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => mobileNav.classList.remove('open'));
  });

  // Curated Collections & Footer Category Links
  document.querySelectorAll('[data-jump-cat]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      jumpToCategory(el.dataset.jumpCat);
    });
  });

  // Newsletter Form
  document.getElementById('newsletterForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = e.target.querySelector('input');
    if (input && input.value.trim()) {
      input.value = '';
      showToast('شكراً لاشتراكك! سيصلك أحدث العروض وكود LL10');
    }
  });
}

document.addEventListener('DOMContentLoaded', init);
