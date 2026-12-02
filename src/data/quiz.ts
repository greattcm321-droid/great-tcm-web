import { ConstitutionKey, ConstitutionProfile, QuizQuestion } from '../types';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q-energy',
    category: { zh: '體能與氣力', en: 'Energy & Stamina' },
    question: {
      zh: '過去三個月，你的日常精力與疲勞程度如何？',
      en: 'Over the past 3 months, how has your daily energy and stamina felt?',
    },
    options: [
      {
        id: 'energy-balanced',
        label: { zh: '精神尚算飽滿，睡醒後能恢復體力', en: 'Generally energetic and refreshed after sleep' },
        weights: { balanced: 3 },
      },
      {
        id: 'energy-qi',
        label: { zh: '容易疲倦氣短、說話或爬樓梯覺累、容易感冒', en: 'Easily fatigued, short of breath, or prone to catching colds' },
        weights: { qiDeficiency: 4 },
      },
      {
        id: 'energy-damp',
        label: { zh: '身體常覺沉重困倦，尤其午後或陰雨天更昏沉', en: 'Heavy, sluggish feeling—especially in the afternoon or humid weather' },
        weights: { phlegmDampness: 3, dampHeat: 2 },
      },
    ],
  },
  {
    id: 'q-temperature',
    category: { zh: '寒熱與流汗', en: 'Temperature & Sweating' },
    question: {
      zh: '面對冷氣環境或季節轉變時，你較常出現以下哪種反應？',
      en: 'How does your body typically respond to air-conditioning or seasonal shifts?',
    },
    options: [
      {
        id: 'temp-yang',
        label: { zh: '特別怕冷，手腳及腰腹常冰涼，吹冷氣易不適', en: 'Sensitive to cold with cold hands, feet, or lower abdomen' },
        weights: { yangDeficiency: 4, qiDeficiency: 1 },
      },
      {
        id: 'temp-yin',
        label: { zh: '手心腳心易發熱、口乾咽燥，下午或夜晚偶有潮熱', en: 'Warm palms/soles, dry mouth/throat, or afternoon/night heat' },
        weights: { yinDeficiency: 4 },
      },
      {
        id: 'temp-heat',
        label: { zh: '怕熱多汗、易生暗瘡或口苦口氣', en: 'Feel hot easily, oily skin, breakouts, or bitter taste in mouth' },
        weights: { dampHeat: 4 },
      },
      {
        id: 'temp-normal',
        label: { zh: '寒熱適中，少有明顯手腳冰冷或燥熱', en: 'Comfortable temperature balance without extremes' },
        weights: { balanced: 2 },
      },
    ],
  },
  {
    id: 'q-sleep-mood',
    category: { zh: '睡眠與情志', en: 'Sleep & Emotions' },
    question: {
      zh: '你最近的睡眠質素及壓力情緒狀態最接近哪一項？',
      en: 'Which best describes your recent sleep quality and emotional stress?',
    },
    options: [
      {
        id: 'sleep-stagnation',
        label: { zh: '工作壓力大、容易緊張煩躁或嘆氣，肩頸繃緊、胸脅脹悶', en: 'Stressed, tense, sighing often, with stiff neck/shoulders or chest tightness' },
        weights: { qiStagnation: 4 },
      },
      {
        id: 'sleep-yin',
        label: { zh: '入睡困難、淺睡多夢易醒，醒後心煩難再入眠', en: 'Hard to fall asleep, vivid dreams, or waking feeling restless' },
        weights: { yinDeficiency: 3, qiStagnation: 2 },
      },
      {
        id: 'sleep-good',
        label: { zh: '一般能順利入睡，情緒較為平穩', en: 'Usually fall asleep smoothly with steady mood' },
        weights: { balanced: 2 },
      },
    ],
  },
  {
    id: 'q-digestion',
    category: { zh: '腸胃與二便', en: 'Digestion & Bowels' },
    question: {
      zh: '觀察你的飲食消化與排便情況，哪項最貼切？',
      en: 'Which statement best reflects your digestion and bowel habits?',
    },
    options: [
      {
        id: 'dig-qi',
        label: { zh: '食少少便胃脹、偶爾胃酸倒流，進食生冷即易軟便或腹瀉', en: 'Bloated easily, occasional reflux, or loose stools after cold foods' },
        weights: { qiDeficiency: 3, yangDeficiency: 2 },
      },
      {
        id: 'dig-damp',
        label: { zh: '大便常黏膩沖不淨、口中黏膩或腹部易積聚鬆軟贅肉', en: 'Sticky stools, heavy/sticky mouth feel, or tendency toward water retention' },
        weights: { phlegmDampness: 4, dampHeat: 2 },
      },
      {
        id: 'dig-yin',
        label: { zh: '大便偏乾結難解，偶伴眼乾或口乾唇燥', en: 'Dry stools/constipation paired with dry eyes or lips' },
        weights: { yinDeficiency: 3 },
      },
      {
        id: 'dig-ok',
        label: { zh: '胃口及排便規律正常，很少脹氣', en: 'Steady appetite and regular bowel movements' },
        weights: { balanced: 2 },
      },
    ],
  },
  {
    id: 'q-skin-pain',
    category: { zh: '皮膚與痛症', en: 'Skin & Body Aches' },
    question: {
      zh: '皮膚狀態或肌肉關節有沒有以下徵狀？',
      en: 'Do you experience any of the following skin or musculoskeletal signs?',
    },
    options: [
      {
        id: 'skin-dampheat',
        label: { zh: '面部／背部易出油生暗瘡，或濕疹痕癢紅腫', en: 'Oily skin/acne breakouts or red, itchy eczema patches' },
        weights: { dampHeat: 4 },
      },
      {
        id: 'skin-stagnation',
        label: { zh: '固定部位肩頸痛、腰痛或女性痛經伴血塊', en: 'Localized neck/back pain or menstrual cramps with clots' },
        weights: { qiStagnation: 3, yangDeficiency: 1 },
      },
      {
        id: 'skin-qi',
        label: { zh: '皮膚較易泛敏、起風癩或伴鼻敏感打噴嚏', en: 'Sensitive skin/hives or allergic sneezing' },
        weights: { qiDeficiency: 3, phlegmDampness: 1 },
      },
      {
        id: 'skin-ok',
        label: { zh: '皮膚與關節大體舒適，無明顯不適', en: 'Skin and joints feel comfortable overall' },
        weights: { balanced: 2 },
      },
    ],
  },
];

export const CONSTITUTION_PROFILES: Record<ConstitutionKey, ConstitutionProfile> = {
  balanced: {
    key: 'balanced',
    name: { zh: '平和質（陰陽調和）', en: 'Balanced Constitution' },
    tagline: {
      zh: '氣血充沛、臟腑協調，重在順應四時保持平衡',
      en: 'Harmonious Qi and Blood—focus on seasonal preventative care',
    },
    description: {
      zh: '你的整體氣血與寒熱表現較為均衡，精力與睡眠俱佳。都市忙碌中只需注意規律作息及四時茶飲保養，便能穩守「治未病」的理想狀態。',
      en: 'Your Qi, Blood, Yin, and Yang are well-balanced. Maintain regular sleep, moderate exercise, and gentle seasonal teas to preserve vitality.',
    },
    dietAdvice: {
      zh: '飲食宜多樣清淡、七分飽為佳，可間中以杞子、菊花或生熟薏米作日常茶飲。',
      en: 'Keep meals varied, fresh, and unhurried; rotate light herbal teas like goji berries and chrysanthemum.',
    },
    lifestyleAdvice: {
      zh: '維持每週 2–3 次帶氧運動及拉筋，避免連續熬夜透支陰血。',
      en: 'Maintain 2–3 weekly moderate workouts and gentle stretching while avoiding late-night overwork.',
    },
    recommendedProductId: 'tea-balanced-goji-chrysanthemum',
    recommendedSpecialtyId: 'sleep-emotional',
  },
  qiDeficiency: {
    key: 'qiDeficiency',
    name: { zh: '氣虛質（元氣不足）', en: 'Qi-Deficient Constitution' },
    tagline: {
      zh: '易倦氣短、脾肺偏弱，重在補氣健脾固表',
      en: 'Prone to fatigue and low immunity—prioritize Spleen & Lung Qi tonification',
    },
    description: {
      zh: '常見容易疲累、飯後困倦、說話中氣不足或轉季易鼻敏感冒，反映脾肺之氣偏弱，需要溫和補益而非過度猛補或苦寒清熱。',
      en: 'Tendency toward low stamina, post-meal drowsiness, and frequent colds reflects mild Spleen and Lung Qi depletion.',
    },
    dietAdvice: {
      zh: '宜多選小米、淮山、南瓜、紅棗及瘦肉等健脾益氣食材，忌生冷凍飲及過度節食。',
      en: 'Favor warm cooked foods like Chinese yam, millet, pumpkin, and jujube; minimize iced drinks and raw salads.',
    },
    lifestyleAdvice: {
      zh: '運動以柔和快步、八段錦或太極為主，不宜過度大汗耗氣；可搭配天灸或艾灸足三里。',
      en: 'Choose steady walking or Tai Chi over exhausting workouts; seasonal Tianjiu or gentle moxa at ST36 helps fortify Qi.',
    },
    recommendedProductId: 'tea-qi-astragalus-codonopsis',
    recommendedSpecialtyId: 'gastrointestinal',
  },
  yangDeficiency: {
    key: 'yangDeficiency',
    name: { zh: '陽虛質（溫煦不足）', en: 'Yang-Deficient Constitution' },
    tagline: {
      zh: '怕冷手足冰涼，重在溫補脾腎、暖宮散寒',
      en: 'Cold-sensitive—focus on warming Kidney & Spleen Yang',
    },
    description: {
      zh: '身體「火力」偏弱，面對辦公室冷氣易感頸背發涼、手足冰冷、腸胃怕冷或女性經期冷痛，需要從溫煦下焦與中焦脾胃入手。',
      en: 'Lower internal warmth shows up as cold hands and feet, cold intolerance in air-con rooms, or cold-type menstrual cramps.',
    },
    dietAdvice: {
      zh: '適量加入生薑、黑豆、核桃、羊肉或肉桂溫運陽氣；切忌空腹喝凍咖啡及綠茶。',
      en: 'Incorporate ginger, black beans, walnuts, and warm broths; strictly limit iced coffee and cooling herbal drinks.',
    },
    lifestyleAdvice: {
      zh: '注重後頸與腰腹保暖，睡前溫水泡腳至微微發暖，非常適合艾灸暖宮或溫灸調理。',
      en: 'Protect neck and lower back from cold drafts; soak feet in warm water nightly or consider gentle moxibustion.',
    },
    recommendedProductId: 'tea-yang-ginger-mulberry',
    recommendedSpecialtyId: 'gynecology',
  },
  yinDeficiency: {
    key: 'yinDeficiency',
    name: { zh: '陰虛質（津液偏虧）', en: 'Yin-Deficient Constitution' },
    tagline: {
      zh: '易燥熱口乾、淺睡多夢，重在滋陰養肝腎',
      en: 'Dryness & restless sleep—nourish Liver & Kidney Yin',
    },
    description: {
      zh: '長期熬夜、過度用眼與用腦容易耗傷肝腎陰液，表現為口咽乾、眼澀、手足心微熱、大便偏乾及淺睡多夢。',
      en: 'Late nights and prolonged screen time gradually deplete cooling fluids, causing dry eyes, throat dryness, and light sleep.',
    },
    dietAdvice: {
      zh: '宜多食杞子、桑椹、百合、雪耳、沙參及黒芝麻等滋潤食材，少吃煎炸燒烤及辛辣。',
      en: 'Include goji berries, mulberries, lily bulb, snow fungus, and black sesame; reduce spicy, fried, and grilled dishes.',
    },
    lifestyleAdvice: {
      zh: '儘量於晚上十一時半前熄燈休息，避免過量咖啡與劇烈焗桑拿，以免加重耗陰。',
      en: 'Aim for sleep before 11:30 PM and avoid excessive sauna sweating or late-afternoon caffeine.',
    },
    recommendedProductId: 'tea-yin-mulberry-goji',
    recommendedSpecialtyId: 'sleep-emotional',
  },
  phlegmDampness: {
    key: 'phlegmDampness',
    name: { zh: '痰濕質（水濕停聚）', en: 'Phlegm-Dampness Constitution' },
    tagline: {
      zh: '身重倦怠易水腫，重在健脾化痰祛濕',
      en: 'Heaviness & sluggishness—strengthen Spleen and resolve dampness',
    },
    description: {
      zh: '香港潮濕氣候加上久坐及甘肥飲食，令水濕停滯體內，常見身重昏沉、舌苔厚膩、大便黏馬桶及體態浮腫。',
      en: 'Humidity, sedentary desk work, and rich meals slow water metabolism, leading to heaviness, bloating, and sticky stools.',
    },
    dietAdvice: {
      zh: '善用陳皮、茯苓、生熟薏米、白扁豆及赤小豆健脾祛濕，嚴格減少奶茶甜品與宵夜。',
      en: 'Use aged tangerine peel (Chenpi), Poria, and coix seed; cut back on sugary milk teas, pastries, and late dinners.',
    },
    lifestyleAdvice: {
      zh: '每天維持微汗有氧運動（如急步走 30 分鐘）促進陽氣推動水濕排出。',
      en: 'Build a daily brisk 30-minute walk to activate metabolism and clear retained dampness.',
    },
    recommendedProductId: 'tea-damp-chenpi-poria',
    recommendedSpecialtyId: 'gastrointestinal',
  },
  dampHeat: {
    key: 'dampHeat',
    name: { zh: '濕熱質（濕鬱化熱）', en: 'Damp-Heat Constitution' },
    tagline: {
      zh: '面油暗瘡、濕疹易作，重在清熱利濕止癢',
      en: 'Oiliness, acne, or eczema flares—clear heat and drain dampness',
    },
    description: {
      zh: '體內濕氣與內熱交織，易於皮膚表現為反覆暗瘡、濕疹紅癢、口氣苦黏或小便偏黃，遇壓力與熬夜更易爆發。',
      en: 'Combined internal dampness and heat frequently manifest as acne, itchy red eczema, oily skin, and irritability.',
    },
    dietAdvice: {
      zh: '宜清淡少油糖，可適量飲用赤小豆、土茯苓、夏枯草或金銀花茶；戒辣酒海鮮牛羊等發物。',
      en: 'Keep meals clean and low-oil; avoid spicy food, alcohol, and trigger seafood during skin flares.',
    },
    lifestyleAdvice: {
      zh: '保持皮膚透氣乾爽，避免熬夜助長虛火，配合註冊中醫師處方內調最為治本。',
      en: 'Keep skin cool and breathable, prioritize sleep regularity, and consider targeted herbal care to address internal triggers.',
    },
    recommendedProductId: 'tea-damp-chenpi-poria',
    recommendedSpecialtyId: 'allergy-dermatology',
  },
  qiStagnation: {
    key: 'qiStagnation',
    name: { zh: '氣鬱血瘀質（氣機阻滯）', en: 'Qi-Stagnation & Blood-Stasis Constitution' },
    tagline: {
      zh: '壓力緊繃、肩頸痛或經痛，重在疏肝理氣活血',
      en: 'Tension, neck/shoulder aches, or cycle discomfort—unblock Qi and Blood flow',
    },
    description: {
      zh: '高壓工作或久坐少動令肝氣疏泄不暢，繼而「氣滯血瘀」，常伴隨肩頸肌肉頑固繃緊、頭痛、情緒緊繃或經前不適。',
      en: 'Prolonged stress and desk posture constrain Liver Qi flow, causing stiff shoulders, tension headaches, or menstrual discomfort.',
    },
    dietAdvice: {
      zh: '可適量飲用玫瑰花、佛手、陳皮或山楂泡茶理氣解鬱，忌過度飲冰及空腹鬱悶進食。',
      en: 'Sip rosebud, finger citron, or tangerine peel teas to soothe Qi; avoid eating under stress or rushing meals.',
    },
    lifestyleAdvice: {
      zh: '針灸與理筋非常適合即時打通經絡鬱結；日常可配合深呼吸及胸椎伸展釋放壓力。',
      en: 'Acupuncture and myofascial tuina rapidly release blocked meridians; pair with mindful breathing and chest-opening stretches.',
    },
    recommendedProductId: 'tea-stagnation-rose-bergamot',
    recommendedSpecialtyId: 'acupuncture-pain',
  },
};

export function evaluateConstitutionQuiz(
  answers: Record<string, string>,
  questions: QuizQuestion[]
): {
  primary: ConstitutionProfile;
  secondary: ConstitutionProfile | null;
  scores: { key: ConstitutionKey; score: number }[];
} {
  const scoreMap: Record<ConstitutionKey, number> = {
    balanced: 0,
    qiDeficiency: 0,
    yangDeficiency: 0,
    yinDeficiency: 0,
    phlegmDampness: 0,
    dampHeat: 0,
    qiStagnation: 0,
  };

  for (const q of questions) {
    const selectedOptionId = answers[q.id];
    const opt = q.options.find((o) => o.id === selectedOptionId);
    if (!opt) continue;
    (Object.keys(opt.weights) as ConstitutionKey[]).forEach((k) => {
      scoreMap[k] += opt.weights[k] ?? 0;
    });
  }

  const sorted = (Object.keys(scoreMap) as ConstitutionKey[])
    .map((key) => ({ key, score: scoreMap[key] }))
    .sort((a, b) => b.score - a.score);

  const primaryKey = sorted[0]?.key ?? 'balanced';
  const secondaryCandidate =
    sorted[1] && sorted[1].score > 0 && sorted[1].key !== 'balanced'
      ? CONSTITUTION_PROFILES[sorted[1].key]
      : null;

  return {
    primary: CONSTITUTION_PROFILES[primaryKey],
    secondary: primaryKey === 'balanced' && secondaryCandidate ? secondaryCandidate : secondaryCandidate,
    scores: sorted,
  };
}
