import { ShopProduct } from '../types';

export const SHOP_PRODUCTS: ShopProduct[] = [
  {
    id: 'tea-balanced-goji-chrysanthemum',
    category: 'tea',
    constitutionKey: 'balanced',
    title: {
      zh: '杞子杭菊明目清肝茶',
      en: 'Goji & Chrysanthemum Eye-Bright Tea',
    },
    subtitle: {
      zh: '日常潤目抗疲勞・適合電腦族及平和／陰虛傾向',
      en: 'Daily screen-fatigue relief for balanced & mild Yin types',
    },
    priceHkd: 148,
    unitLabel: { zh: '10 包獨立茶包 / 盒', en: '10 Tea Sachets / Box' },
    ingredients: {
      zh: '寧夏特優紅杞子、杭州白菊花、炒決明子、紅棗片',
      en: 'Ningxia Goji Berries, White Chrysanthemum, Roasted Cassia Seed, Red Date',
    },
    brewingOrUsage: {
      zh: '每日一包以 350ml 熱水焗泡 10 分鐘即可飲用，可反覆回沖至味淡。',
      en: 'Steep 1 sachet in 350ml hot water for 10 mins; re-steep throughout the day.',
    },
    suitableFor: {
      zh: '長期面對電腦及手機、眼乾疲勞、輕度熬夜之日常保養。',
      en: 'Ideal for screen users experiencing mild eye dryness or occasional late nights.',
    },
    badge: { zh: '鎮店招牌', en: 'Signature' },
  },
  {
    id: 'tea-qi-astragalus-codonopsis',
    category: 'tea',
    constitutionKey: 'qiDeficiency',
    title: {
      zh: '北芪黨參健脾元氣茶',
      en: 'Astragalus & Codonopsis Qi-Boost Tea',
    },
    subtitle: {
      zh: '溫補脾肺・改善午後倦怠與換季易敏',
      en: 'Gentle Spleen & Lung support for daytime fatigue',
    },
    priceHkd: 168,
    unitLabel: { zh: '10 包獨立茶包 / 盒', en: '10 Tea Sachets / Box' },
    ingredients: {
      zh: '內蒙北芪、潞黨參、雲苓、去核紅棗、炒白朮',
      en: 'Astragalus Root, Codonopsis, Poria, Seedless Jujube, Roasted Atractylodes',
    },
    brewingOrUsage: {
      zh: '建議上午或飯後以沸水悶泡 15 分鐘飲用，外感發燒期間暫停。',
      en: 'Steep in boiling water for 15 mins after breakfast or lunch; pause during acute fever.',
    },
    suitableFor: {
      zh: '氣虛易累、說話氣短、鼻敏感體質及病後恢復期。',
      en: 'Suited for low stamina, shortness of breath, allergic tendencies, and recovery.',
    },
  },
  {
    id: 'tea-damp-chenpi-poria',
    category: 'tea',
    constitutionKey: 'phlegmDampness',
    title: {
      zh: '新會陳皮茯苓輕身祛濕茶',
      en: 'Aged Chenpi & Poria Damp-Clearing Tea',
    },
    subtitle: {
      zh: '健脾化濕消脹・減輕春夏季困倦浮腫',
      en: 'Eases bloating, heaviness, and humid-weather sluggishness',
    },
    priceHkd: 158,
    unitLabel: { zh: '10 包獨立茶包 / 盒', en: '10 Tea Sachets / Box' },
    ingredients: {
      zh: '十年新會陳皮、雲南茯苓、炒薏米、赤小豆、生甘草',
      en: '10-Yr Aged Tangerine Peel, Poria, Roasted Coix Seed, Rice Bean, Licorice',
    },
    brewingOrUsage: {
      zh: '以 400ml 熱水焗泡 15 分鐘，或保溫壺悶泡後全日飲用。',
      en: 'Steep in 400ml hot water or thermal flask for 15 mins and sip warm.',
    },
    suitableFor: {
      zh: '飯後胃脹、四肢沉重、易水腫、痰濕或輕度濕熱體質。',
      en: 'Recommended for post-meal fullness, water retention, and damp constitutions.',
    },
    badge: { zh: '香港回南天熱賣', en: 'Humid Season Pick' },
  },
  {
    id: 'tea-yin-mulberry-goji',
    category: 'tea',
    constitutionKey: 'yinDeficiency',
    title: {
      zh: '黑桑椹杞子安神滋陰茶',
      en: 'Black Mulberry & Goji Yin-Nourish Tea',
    },
    subtitle: {
      zh: '養血安神潤燥・改善淺睡多夢及口乾眼澀',
      en: 'Calms Shen and replenishes Yin for restless sleepers',
    },
    priceHkd: 168,
    unitLabel: { zh: '10 包獨立茶包 / 盒', en: '10 Tea Sachets / Box' },
    ingredients: {
      zh: '新疆黑桑椹、紅杞子、蘭州甜百合、桂圓肉、酸棗仁',
      en: 'Black Mulberry, Goji Berry, Lily Bulb, Longan, Sour Jujube Seed',
    },
    brewingOrUsage: {
      zh: '傍晚或睡前兩小時以熱水悶泡 12 分鐘溫飲，助身心放鬆。',
      en: 'Steep for 12 mins and enjoy warm 2 hours before bedtime.',
    },
    suitableFor: {
      zh: '陰虛火旺、加班夜睡、淺睡易醒、皮膚及雙眼乾燥人士。',
      en: 'Ideal for light sleep, late schedules, dryness, and eye fatigue.',
    },
  },
  {
    id: 'tea-stagnation-rose-bergamot',
    category: 'tea',
    constitutionKey: 'qiStagnation',
    title: {
      zh: '玫瑰佛手陳皮舒肝解鬱茶',
      en: 'Rosebud & Bergamot Liver-Soothing Tea',
    },
    subtitle: {
      zh: '理氣行血寬胸・舒緩職場高壓與經前煩躁',
      en: 'Unblocks constrained Qi to ease work stress and PMS tension',
    },
    priceHkd: 158,
    unitLabel: { zh: '10 包獨立茶包 / 盒', en: '10 Tea Sachets / Box' },
    ingredients: {
      zh: '平陰重瓣玫瑰花、廣佛手片、陳皮、炒麥芽、茉莉花',
      en: 'Pingyin Rosebuds, Finger Citron, Tangerine Peel, Roasted Malt, Jasmine',
    },
    brewingOrUsage: {
      zh: '85°C 熱水沖泡 8 分鐘保留花香揮發油，經前 7 天飲用尤佳。',
      en: 'Steep in 85°C water for 8 mins to preserve floral aromatics; great premenstrually.',
    },
    suitableFor: {
      zh: '情緒緊繃、肩頸憋悶、胃氣頂住及女性經前胸脹不適。',
      en: 'Suited for emotional tension, chest tightness, and PMS irritability.',
    },
  },
  {
    id: 'tea-yang-ginger-mulberry',
    category: 'tea',
    constitutionKey: 'yangDeficiency',
    title: {
      zh: '懷薑黑豆核桃暖宮溫陽茶',
      en: 'Aged Ginger & Black Bean Warming Tea',
    },
    subtitle: {
      zh: '驅寒暖胃暖宮・適合常處冷氣室手足冰冷者',
      en: 'Restores core warmth for air-con chills & cold hands/feet',
    },
    priceHkd: 162,
    unitLabel: { zh: '10 包獨立茶包 / 盒', en: '10 Tea Sachets / Box' },
    ingredients: {
      zh: '炒熟懷薑、青仁黑豆、杞子、桂圓肉、紅糖粒（獨立調配）',
      en: 'Roasted Ginger, Green-Core Black Bean, Goji Berry, Longan, Muscovado',
    },
    brewingOrUsage: {
      zh: '每日上午或下午以滾水悶泡 15 分鐘趁溫飲用；熱盛咽痛時暫停。',
      en: 'Steep in boiling water for 15 mins and drink warm during daytime; avoid with sore throat.',
    },
    suitableFor: {
      zh: '手腳冰涼、下腹冷痛、經期血塊偏多及辦公室冷氣畏寒人士。',
      en: 'Best for cold extremities, cold-type menstrual cramps, and chilly office environments.',
    },
  },
  {
    id: 'wellness-acupuncture-package',
    category: 'wellness',
    title: {
      zh: '傷科痛症針灸理筋體驗／療程券（5 次方案）',
      en: 'Acupuncture & Pain Recovery 5-Session Wellness Pass',
    },
    subtitle: {
      zh: '包含面診辨證、精準針灸及局部筋膜鬆解，節省單次診金',
      en: 'Includes CMP assessment, targeted acupuncture & myofascial release',
    },
    priceHkd: 2400,
    unitLabel: { zh: '5 次完整療程券（半年有效期）', en: '5 Sessions (Valid 6 Months)' },
    ingredients: {
      zh: '由註冊中醫師一對一評估，按每次痛症改善進度調整針灸穴位與手法',
      en: '1-on-1 Registered CMP assessment with adaptive acupuncture & manual therapy per visit',
    },
    brewingOrUsage: {
      zh: '預留後透過 WhatsApp 預約具體診症時段，診所登記即可使用。',
      en: 'Reserve via WhatsApp and schedule sessions flexibly at our Sheung Wan clinic.',
    },
    suitableFor: {
      zh: '網球肘、媽媽手、肩周炎、慢性頸腰痛或定期姿勢復康人士。',
      en: 'Designed for stubborn tendonitis, neck/back pain, and ongoing postural rehab.',
    },
    badge: { zh: '診所療程優惠', en: 'Clinic Pass' },
  },
];
