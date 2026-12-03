import { Language, Specialty } from '../types';

export const KANJI_NUMERALS = ['壹', '貳', '參', '肆', '伍', '陸', '柒', '捌', '玖', '拾'] as const;

export function formatSpecialtyNumeral(index: number, language: Language): string {
  if (language === 'zh-HK') {
    return KANJI_NUMERALS[index] ?? String(index + 1);
  }
  return String(index + 1).padStart(2, '0');
}

export const SPECIALTIES: Specialty[] = [
  {
    id: 'acupuncture-pain',
    slug: 'acupuncture-pain',
    title: {
      zh: '傷科針灸・痛症專門',
      en: 'Acupuncture & Pain Orthopedics',
    },
    shortTitle: {
      zh: '傷科痛症',
      en: 'Pain & Ortho',
    },
    summary: {
      zh: '結合精準針灸、溫灸、拔罐與輕柔正骨理筋，針對筋膜沾黏與關節錯位，速效止痛並預防復發。',
      en: 'Combines targeted acupuncture, moxibustion, cupping, and gentle structural tuina to release fascia tension and restore joint mobility.',
    },
    symptoms: [
      { zh: '網球肘', en: 'Tennis Elbow' },
      { zh: '媽媽手', en: 'De Quervain’s Tenosynovitis' },
      { zh: '頸椎病', en: 'Cervical Spondylosis' },
      { zh: '肩周炎（五十肩）', en: 'Frozen Shoulder' },
      { zh: '腰背坐骨神經痛', en: 'Sciatica & Lower Back Pain' },
      { zh: '脊柱側彎', en: 'Scoliosis Support' },
      { zh: '跌打正骨', en: 'Sports Sprain & Bonesetting' },
    ],
    modalities: [
      { zh: '針灸鬆解', en: 'Trigger-Point Acupuncture' },
      { zh: '跌打理筋正骨', en: 'Gentle Structural Tuina' },
      { zh: '溫灸走罐', en: 'Warm Moxibustion & Cupping' },
    ],
    doctorIds: ['lau', 'wong'],
    iconName: 'Activity',
  },
  {
    id: 'allergy-dermatology',
    slug: 'allergy-dermatology',
    title: {
      zh: '過敏與皮膚專科',
      en: 'Allergy & Dermatology',
    },
    shortTitle: {
      zh: '皮膚過敏',
      en: 'Skin & Allergy',
    },
    summary: {
      zh: '從脾胃濕熱、血燥風盛等內在根源辨證，內服濃縮中藥配合戒口及護理指導，減少對類固醇依賴。',
      en: 'Addresses internal damp-heat, wind, and blood dryness through customized herbal prescriptions and practical trigger-avoidance guidance.',
    },
    symptoms: [
      { zh: '急慢性濕疹', en: 'Acute & Chronic Eczema' },
      { zh: '暗瘡粉刺', en: 'Hormonal & Inflammatory Acne' },
      { zh: '蕁麻疹（風癩）', en: 'Urticaria (Hives)' },
      { zh: '過敏性鼻炎', en: 'Allergic Rhinitis' },
      { zh: '皮膚乾燥痕癢', en: 'Pruritus & Sensitive Skin' },
    ],
    modalities: [
      { zh: '清熱祛濕內調', en: 'Heat & Dampness Clearing Herbs' },
      { zh: '養血熄風止癢', en: 'Blood-Nourishing Anti-Itch Plan' },
      { zh: '個人飲食禁忌指引', en: 'Tailored Dietary Checklist' },
    ],
    doctorIds: ['lau'],
    iconName: 'Sparkles',
  },
  {
    id: 'gynecology',
    slug: 'gynecology',
    title: {
      zh: '婦科調理',
      en: 'Women’s Health & Gynecology',
    },
    shortTitle: {
      zh: '婦科調理',
      en: 'Gynecology',
    },
    summary: {
      zh: '按月經行經期、經後期、排卵期及經前期四期節律分階段用藥及針灸，改善經痛與荷爾蒙波動。',
      en: 'Cycle-synced herbal and acupuncture protocols across menstrual, follicular, ovulatory, and luteal phases to stabilize hormones naturally.',
    },
    symptoms: [
      { zh: '月經失調', en: 'Irregular Menstruation' },
      { zh: '原發／繼發性痛經', en: 'Dysmenorrhea (Period Pain)' },
      { zh: '多囊卵巢綜合症 (PCOS)', en: 'PCOS Support' },
      { zh: '經前綜合症 (PMS)', en: 'PMS & Mood Swings' },
      { zh: '更年期潮熱盜汗', en: 'Menopausal Symptoms' },
      { zh: '產後坐月補身', en: 'Postpartum Recovery' },
    ],
    modalities: [
      { zh: '月經四期調週療法', en: '4-Phase Cycle Regulation' },
      { zh: '暖宮艾灸療法', en: 'Uterine-Warming Moxibustion' },
      { zh: '疏肝養血中藥', en: 'Liver-Soothing Herbal Formulas' },
    ],
    doctorIds: ['wong'],
    iconName: 'HeartHandshake',
  },
  {
    id: 'fertility',
    slug: 'fertility',
    title: {
      zh: '男女備孕・助孕專門',
      en: 'Fertility & Preconception Care',
    },
    shortTitle: {
      zh: '備孕助孕',
      en: 'Fertility',
    },
    summary: {
      zh: '提倡夫妻同調，改善子宮內膜血流與卵子／精子質素，並配合輔助生育療程 (IVF / IUI) 提高着床穩定度。',
      en: 'Preconception conditioning for couples to optimize endometrial receptivity, gamete quality, and complement IVF/IUI cycles safely.',
    },
    symptoms: [
      { zh: '男女孕前體質調理', en: 'Couple Preconception Prep' },
      { zh: '宮寒難孕', en: 'Uterine Cold & Infertility' },
      { zh: 'IVF / IUI 療程配合', en: 'IVF / IUI Complementary Care' },
      { zh: '男性精子活力偏低', en: 'Male Sperm Quality Support' },
      { zh: '高齡備孕養陰補腎', en: 'Advanced Maternal Age Support' },
    ],
    modalities: [
      { zh: '補腎填精中藥', en: 'Kidney-Essence Tonification' },
      { zh: '助孕針灸（促排／移植前後）', en: 'Fertility Acupuncture Protocols' },
      { zh: '基礎體溫分析追蹤', en: 'BBT Chart Tracking' },
    ],
    doctorIds: ['wong', 'lau'],
    iconName: 'Baby',
  },
  {
    id: 'gastrointestinal',
    slug: 'gastrointestinal',
    title: {
      zh: '腸胃與消化系統',
      en: 'Digestive & Gut Health',
    },
    shortTitle: {
      zh: '腸胃消化',
      en: 'Digestive',
    },
    summary: {
      zh: '針對香港人飲食不定與壓力性腸胃問題，調和肝脾升降功能，修復脾胃運化及腸道節律。',
      en: 'Restores spleen-stomach transformation and liver-gut harmony for stress-induced and dietary digestive disorders.',
    },
    symptoms: [
      { zh: '胃食道逆流（胃酸倒流）', en: 'Acid Reflux / GERD' },
      { zh: '飯後胃脹氣', en: 'Post-Meal Bloating' },
      { zh: '消化不良及胃痛', en: 'Indigestion & Epigastric Pain' },
      { zh: '腸易激腹瀉', en: 'IBS & Loose Stools' },
      { zh: '習慣性便秘', en: 'Chronic Constipation' },
    ],
    modalities: [
      { zh: '健脾和胃處方', en: 'Spleen-Strengthening Formulas' },
      { zh: '腹部溫灸與腹針', en: 'Abdominal Acupuncture & Moxa' },
      { zh: '飲食品性微調', en: 'Practical Gut-Friendly Diet' },
    ],
    doctorIds: ['lau', 'wong'],
    iconName: 'Utensils',
  },
  {
    id: 'sleep-emotional',
    slug: 'sleep-emotional',
    title: {
      zh: '睡眠與情志調理',
      en: 'Sleep & Emotional Wellness',
    },
    shortTitle: {
      zh: '睡眠情志',
      en: 'Sleep & Mood',
    },
    summary: {
      zh: '以「安神、疏肝、養心腎」為綱，擺脫入睡困難、淺睡多夢與高壓焦慮造成的身心耗竭。',
      en: 'Calms the Shen and unblocks constrained Liver Qi to alleviate insomnia, fragmented sleep, and burnout without grogginess.',
    },
    symptoms: [
      { zh: '入睡困難及多夢', en: 'Difficulty Falling Asleep & Vivid Dreams' },
      { zh: '淺睡易醒', en: 'Light / Fragmented Sleep' },
      { zh: '工作壓力與焦慮', en: 'Work Stress & Anxiety' },
      { zh: '慢性疲勞倦怠', en: 'Chronic Fatigue' },
      { zh: '都市亞健康狀態', en: 'Sub-Health Burnout' },
    ],
    modalities: [
      { zh: '安神解鬱針灸', en: 'Mind-Calming Acupuncture' },
      { zh: '交通心腎方劑', en: 'Heart-Kidney Harmonizing Herbs' },
      { zh: '耳穴壓豆輔助', en: 'Auricular Acupressure' },
    ],
    doctorIds: ['wong', 'lau'],
    iconName: 'MoonStar',
  },
  {
    id: 'pediatrics',
    slug: 'pediatrics',
    title: {
      zh: '兒少體質調理',
      en: 'Pediatric & Adolescent Care',
    },
    shortTitle: {
      zh: '兒少體質',
      en: 'Pediatrics',
    },
    summary: {
      zh: '小兒脾常不足、肺常虛。運用溫和易服濃縮顆粒及無痛推拿／天灸貼藥，增強兒童自身免疫力。',
      en: 'Gentle, child-friendly herbal granules, pediatric tuina, and seasonal acupoint patches to fortify respiratory and digestive resilience.',
    },
    symptoms: [
      { zh: '兒童鼻敏感', en: 'Pediatric Allergic Rhinitis' },
      { zh: '反覆感冒咳嗽', en: 'Recurrent Colds & Cough' },
      { zh: '胃口欠佳・開脾健胃', en: 'Poor Appetite & Digestion' },
      { zh: '夜間磨牙或汗多', en: 'Night Sweats & Restlessness' },
      { zh: '青春期成長發育調理', en: 'Adolescent Growth Support' },
    ],
    modalities: [
      { zh: '溫和小兒推拿', en: 'Gentle Pediatric Tuina' },
      { zh: '無針三伏／三九天灸', en: 'Needle-Free Tianjiu Patches' },
      { zh: '低苦味健脾中藥', en: 'Mild-Tasting Herbal Granules' },
    ],
    doctorIds: ['lau', 'wong'],
    iconName: 'Sprout',
  },
  {
    id: 'internal-andrology-oncology',
    slug: 'internal-andrology-oncology',
    title: {
      zh: '特別內科・男科與術後調養',
      en: 'Internal Medicine, Andrology & Oncology Recovery',
    },
    shortTitle: {
      zh: '內科術後',
      en: 'Internal & Recovery',
    },
    summary: {
      zh: '由具腫瘤學深造資歷的註冊醫師主理，支援頑固久咳、男科精力衰退、三高代謝與癌症術後放化療減副調養。',
      en: 'Led by oncology-trained CMP care for chronic cough, men’s vitality, metabolic constitution, and post-operative cancer recovery support.',
    },
    symptoms: [
      { zh: '頑固久咳氣喘', en: 'Chronic Cough & Asthma' },
      { zh: '男科精力與機能調理', en: 'Men’s Vitality & Andrology' },
      { zh: '三高體質輔助管理', en: 'Metabolic & Blood Pressure Support' },
      { zh: '腫瘤術後／放化療元氣恢復', en: 'Post-Op & Oncology Recovery' },
      { zh: '病後體虛調理', en: 'Post-Illness Qi Restoration' },
    ],
    modalities: [
      { zh: '扶正祛邪精準方藥', en: 'Vitality-Supporting Precision Herbs' },
      { zh: '中西醫配合避忌諮詢', en: 'Integrative Herb-Drug Safety Review' },
      { zh: '長遠體質監測', en: 'Longitudinal Constitution Tracking' },
    ],
    doctorIds: ['lau'],
    iconName: 'ShieldPlus',
  },
  {
    id: 'endocrine-metabolism',
    slug: 'endocrine-metabolism',
    title: {
      zh: '內分泌代謝',
      en: 'Endocrine & Metabolism',
    },
    shortTitle: {
      zh: '內分泌代謝',
      en: 'Endocrine',
    },
    summary: {
      zh: '從疏肝理氣、健脾化痰與調整臟腑氣機入手，改善甲狀腺機能失衡、代謝減慢水腫及荷爾蒙波動。',
      en: 'Regulates Liver Qi, Spleen transformation, and internal fluid metabolism to balance thyroid function, weight metabolism, and hormones.',
    },
    symptoms: [
      { zh: '甲狀腺機能亢進／減退', en: 'Hyperthyroidism / Hypothyroidism' },
      { zh: '甲狀腺結節調理', en: 'Thyroid Nodules Care' },
      { zh: '代謝循環減重與防復胖', en: 'Metabolic Weight & Rebound Care' },
      { zh: '血糖與血脂偏高調理', en: 'Blood Sugar & Lipid Regulation' },
      { zh: '多囊性卵巢與荷爾蒙失調', en: 'PCOS & Hormonal Imbalance' },
      { zh: '易倦水腫', en: 'Fatigue & Fluid Retention' },
    ],
    modalities: [
      { zh: '個人化濃縮中藥調氣化痰', en: 'Qi-Regulating & Phlegm-Resolving Herbs' },
      { zh: '精準針灸促代謝循環', en: 'Metabolic-Boosting Acupuncture' },
      { zh: '飲食與作息體質指導', en: 'Dietary & Circadian Constitution Plan' },
    ],
    doctorIds: ['lau', 'wong'],
    iconName: 'Gauge',
  },
  {
    id: 'cardiovascular',
    slug: 'cardiovascular',
    title: {
      zh: '心臟血管',
      en: 'Cardiovascular Health',
    },
    shortTitle: {
      zh: '心臟血管',
      en: 'Cardiovascular',
    },
    summary: {
      zh: '著重益氣養心、活血通絡與溫陽固本，協助改善心悸氣短、血壓波動、頭暈耳鳴及末梢微循環不暢。',
      en: 'Nourishes Heart Qi and activates meridian circulation to ease palpitations, blood pressure fluctuations, dizziness, and cold extremities.',
    },
    symptoms: [
      { zh: '心悸胸悶氣短', en: 'Palpitations, Chest Tightness & Shortness of Breath' },
      { zh: '血壓波動調理', en: 'Blood Pressure Fluctuation Support' },
      { zh: '氣血循環欠佳', en: 'Sluggish Qi & Blood Circulation' },
      { zh: '頭暈耳鳴', en: 'Dizziness & Tinnitus' },
      { zh: '手腳冰冷麻痺', en: 'Cold or Numb Extremities' },
      { zh: '心血管慢性調養與術後扶正', en: 'Chronic Cardiovascular & Post-Op Recovery' },
    ],
    modalities: [
      { zh: '益氣活血通絡中藥處方', en: 'Qi-Tonifying & Blood-Activating Formulas' },
      { zh: '安神定悸針灸調理', en: 'Heart-Calming & Rhythm Acupuncture' },
      { zh: '溫灸扶陽', en: 'Yang-Warming Moxibustion' },
    ],
    doctorIds: ['lau', 'wong'],
    iconName: 'HeartPulse',
  },
];

export const getSpecialtyById = (id: string): Specialty | undefined =>
  SPECIALTIES.find((item) => item.id === id || item.slug === id);
