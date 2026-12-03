import { KnowledgeEntry } from '../types';

/**
 * 杞子中醫「醫道手記」內容資料庫 (Journal: Clinical Cases & TCM Articles)
 *
 * 【日後新增文章／病案教學】
 * 只需複製下方任一物件格式並貼到 KNOWLEDGE_ENTRIES 陣列頂部即可自動顯示：
 * - type: 'case'（臨床病案）或 'article'（中醫科普長文）
 * - categorySlug: 對應 specialties.ts 的 slug（如 'endocrine-metabolism', 'cardiovascular' 等 10 科）
 * - coverImage: 選填（例如 '/images/clinic-treatment-room.jpg'）；留空會自動生成宣紙質感純文字雜誌封面
 * - seoTitle / seoDescription / keywords: 用於自動更新頁面 SEO Meta 與 Article JSON-LD 結構化資料
 */
export const KNOWLEDGE_ENTRIES: KnowledgeEntry[] = [
  {
    id: 'article-endocrine-thyroid-metabolism',
    slug: 'thyroid-nodules-metabolism-tcm-diet-guide',
    type: 'article',
    categorySlug: 'endocrine-metabolism',
    title: {
      zh: '甲狀腺結節與新陳代謝減慢：中醫解析「痰氣鬱結」與日常消結養脾飲食',
      en: 'Thyroid Nodules & Slow Metabolism: TCM Perspective on Qi-Phlegm Stagnation & Diet',
    },
    excerpt: {
      zh: '檢查發現甲狀腺良性結節、無故易倦水腫又難減磅？從疏肝理氣、健脾化痰拆解內分泌失調根源與日常調理禁忌。',
      en: 'Discovered benign thyroid nodules or unexplained fatigue and fluid retention? Learn how TCM unblocks Liver Qi and clears phlegm dampness.',
    },
    seoTitle: {
      zh: '甲狀腺結節與代謝減慢中醫調理｜杞子中醫診所 Great TCM',
      en: 'Thyroid Nodules & Slow Metabolism TCM Care｜Great TCM Clinic',
    },
    seoDescription: {
      zh: '香港註冊中醫師深入講解甲狀腺結節、甲減／甲亢體質「痰氣鬱結」機理，提供實用養脾消結飲食及穴位指引。',
      en: 'Registered CMP guide to thyroid nodules, sluggish metabolism, Liver-Spleen balance, and supportive daily habits.',
    },
    keywords: ['甲狀腺結節中醫', '內分泌代謝調理', '痰氣鬱結', '上環中醫', '水腫易倦'],
    publishedAt: '2026-11-28',
    doctorId: 'lau',
    readingTime: { zh: '閱讀約 5 分鐘', en: '5 min read' },
    content: {
      intro: {
        zh: '近年不少香港上班族在定期體檢時發現甲狀腺微細結節，或長期出現「食量不多卻易水腫增磅、午後特別疲倦、情緒緊繃」等代謝偏慢表現。西醫通常會建議良性微細結節先定期追蹤，而中醫則着眼於改善形成結節的內在「土壤」——即氣機阻滯與痰濕凝聚。',
        en: 'Routine checkups increasingly detect small benign thyroid nodules alongside symptoms like sluggish metabolism, afternoon fatigue, fluid retention, and neck tension. While Western care monitors benign nodules periodically, TCM focuses on shifting the internal terrain—constrained Qi and accumulated phlegm-dampness.',
      },
      sections: [
        {
          heading: {
            zh: '一、中醫點解稱甲狀腺結節為「癭病」？關鍵在「氣、痰、瘀」',
            en: '1. Why TCM Links Thyroid Nodules to Constrained Qi, Phlegm & Stasis',
          },
          body: {
            zh: '頸前部位正正是足厥陰肝經與任脈循行交會之處。長期工作壓力大、思慮過度或習慣壓抑情緒，會令「肝氣鬱結」，進而影響脾胃運化水濕的能力，形成「脾虛生痰」。當無形之氣鬱遇上有形之痰濕與血瘀交織於頸項絡脈，日久便容易形成甲狀腺結節或伴有代謝遲緩、易胖難減的情況。',
            en: 'The anterior neck lies along pathways governed by the Liver and Conception vessels. Chronic stress constrains Liver Qi, impairing Spleen fluid transformation and producing internal damp-phlegm. When Qi stagnation and phlegm-stasis linger along the neck meridians, nodules or slowed metabolic turnover gradually develop.',
          },
        },
        {
          heading: {
            zh: '二、日常養脾疏肝飲食原則（含紫菜海帶迷思拆解）',
            en: '2. Daily Diet Tips & Clearing Up the Seaweed / Iodine Myth',
          },
          body: {
            zh: '很多患者一聽到「散結」便盲目大量進食海帶或昆布，其實做法未必人人合適。若本身屬甲狀腺功能亢進（甲亢）或橋本氏甲狀腺炎，過高碘質反而可能刺激病情波動。日常宜優先選用溫和健脾化痰之品，如陳皮、茯苓、山藥、冬瓜及適量蘿蔔；同時減少凍飲、奶茶甜品及深夜進食，避免進一步困阻脾陽。',
            en: 'Not every thyroid condition benefits from high-iodine seaweed or kelp—especially in hyperthyroidism or autoimmune thyroiditis. Safer everyday allies include aged tangerine peel (Chenpi), Poria, Chinese yam, and winter melon, while limiting iced drinks, sugary milk teas, and late-night meals.',
          },
        },
        {
          heading: {
            zh: '三、臨床針藥配合：調暢氣機而不傷正氣',
            en: '3. Combining Acupuncture & Tailored Granules',
          },
          body: {
            zh: '在杞子中醫診所，醫師會按患者屬於甲減偏寒、甲亢偏火或單純痰氣交阻，度身配搭疏肝解鬱、健脾化痰或養陰軟堅濃縮中藥，並配合太衝、合谷、豐隆及內關等穴位針灸，協助釋放交感神經長期緊繃狀態，讓代謝與睡眠同步回穩。',
            en: 'At Great TCM, practitioners differentiate whether your pattern leans toward Yang deficiency, Yin-fire excess, or Qi-phlegm stagnation, pairing customized herbal granules with acupuncture at LV3, LI4, ST40, and PC6 to calm stress and normalize metabolic rhythm.',
          },
        },
      ],
      keyTakeaway: {
        zh: '核心原則：良性結節與代謝緩慢並非單靠節食可以解決；先減壓疏肝、顧護脾胃陽氣，往往比盲目進補或極端減重更有效穩定內分泌。',
        en: 'Key Takeaway: Sustainable endocrine balance relies on soothing Liver stress and protecting Spleen transformation rather than crash dieting.',
      },
      closingNote: {
        zh: '※ 醫療免責聲明：本文僅作中醫衛教分享。如發現甲狀腺腫塊迅速增大、聲線嘶啞或伴顯著心悸手震，請先接受超聲波及抽血檢查並由註冊中醫師面診評估。',
        en: '*Disclaimer: Educational content only. Rapidly growing neck lumps, hoarseness, or marked palpitations warrant ultrasound and blood testing alongside an in-person Registered CMP assessment.*',
      },
    },
  },
  {
    id: 'article-cardiovascular-circulation-palpitation',
    slug: 'cold-hands-palpitations-tcm-circulation-guide',
    type: 'article',
    categorySlug: 'cardiovascular',
    title: {
      zh: '成日手腳冰冷兼偶發心悸氣短？中醫拆解氣血循環與護心養脈穴位',
      en: 'Cold Extremities & Occasional Palpitations? TCM Guide to Circulation & Heart Care',
    },
    excerpt: {
      zh: '明明身處室內卻手腳凍僵、爬樓梯容易氣喘心慌？認識中醫「心陽不足、氣虛血瘀」信號與日常按穴護脈習慣。',
      en: 'Cold hands indoors or mild palpitations on stairs? Understand TCM signs of Heart-Qi deficiency and gentle acupoints for microcirculation.',
    },
    seoTitle: {
      zh: '心悸手腳冰冷與氣血循環中醫調理｜杞子中醫診所 Great TCM',
      en: 'Palpitations & Poor Circulation TCM Guide｜Great TCM Clinic',
    },
    seoDescription: {
      zh: '香港註冊中醫師講解心悸胸悶、血壓波動及末梢手足冰冷的中醫辨證思路，分享內關、神門與勞宮護心穴位。',
      en: 'Explore how TCM supports palpitations, blood pressure fluctuations, and cold limbs using Qi-activating herbs and acupressure.',
    },
    keywords: ['心悸氣短中醫', '手腳冰冷調理', '心臟血管中醫', '血壓波動調理', '內關穴'],
    publishedAt: '2026-11-24',
    doctorId: 'wong',
    readingTime: { zh: '閱讀約 4 分鐘', en: '4 min read' },
    content: {
      intro: {
        zh: '不少都市人明明檢查心電圖未見急性異常，卻長期受到「開冷氣手腳即冰涼麻痺、加班或飲咖啡後心跳突然加快、偶感胸口悶促兼頭暈」困擾。中醫角度認為「心主血脈」，血液能否暢順抵達四肢末梢，有賴心氣推動與心陽溫煦。',
        en: 'Many urban adults have normal baseline ECGs yet struggle with freezing fingers in air-con rooms, racing heartbeats after stress or coffee, mild chest tightness, and lightheadedness. In TCM, the Heart governs blood vessels—smooth peripheral flow relies on sufficient Heart Qi and warming Yang.',
      },
      sections: [
        {
          heading: {
            zh: '一、點分「心氣不足」定「氣滯血瘀」？',
            en: '1. Distinguishing Heart-Qi Deficiency from Qi-Blood Stagnation',
          },
          body: {
            zh: '若平日容易倦怠、說話久覺氣短、少少活動即冒汗兼面色偏淡，多偏「心脾氣血不足」；若感到胸前偶有悶緊感、肩背固定痠痛、手腳既冰冷又容易發麻，則常見兼夾「陽氣不達、血脈瘀阻」。另外高壓熬夜人士亦可能因陰血暗耗而見心煩淺睡、心跳偏快。',
            en: 'Fatigue, breathlessness during conversation, and spontaneous sweating point toward Heart-Spleen Qi deficiency; chest fullness paired with cold, numb fingers often reflects Yang constraint and sluggish blood flow. Late nights can also deplete Heart Yin, triggering restless palpitations.',
          },
        },
        {
          heading: {
            zh: '二、三個日常護心通脈自我按壓穴位',
            en: '2. Three Gentle Daily Acupoints for Calm Rhythm & Flow',
          },
          body: {
            zh: '1）內關穴（腕橫紋上兩吋、兩筋之間）：有助寧心定悸、寬胸理氣，坐車頭暈或胸悶緊張時可輕按 1–2 分鐘。\n2）神門穴（腕橫紋小指側凹陷處）：幫助收斂浮越心神，適合伴隨淺睡驚醒者睡前溫柔點按。\n3）勞宮穴（握拳時中指指尖點於掌心處）：雙掌搓熱後溫敷下腹或後腰，助氣血貫通末梢。',
            en: '1) PC6 (Neiguan): Two thumb-widths above the inner wrist crease between tendons—calms palpitations and eases chest tightness.\n2) HT7 (Shenmen): Inner wrist crease on the pinky side—steadies restless Shen before sleep.\n3) PC8 (Laogong): Center of the palm—rub palms briskly to warm and invigorate peripheral circulation.',
          },
        },
      ],
      keyTakeaway: {
        zh: '日常養護建議：避免空腹狂飲凍咖啡濃茶，午間保留 15 分鐘閉目養神，傍晚配合溫水浸腳 10 分鐘能有效減輕心脈寒凝負擔。',
        en: 'Daily Tip: Avoid iced caffeine on an empty stomach, take brief midday breathers, and soak feet in warm water to aid peripheral return.',
      },
      closingNote: {
        zh: '※ 緊急提示：若突發劇烈胸痛向左肩背放射、持續呼吸困難或暈厥，請立即前往急症室求醫；日常慢性調理與血壓波動管理，歡迎預約由註冊中醫師辨證跟進。',
        en: '*Safety Note: Sudden severe chest pain radiating to the shoulder/jaw, acute shortness of breath, or fainting requires immediate emergency medical attention.*',
      },
    },
  },
  {
    id: 'case-endocrine-thyroid-metabolism',
    slug: 'endocrine-thyroid-nodule-edema-case',
    type: 'case',
    categorySlug: 'endocrine-metabolism',
    title: {
      zh: '甲狀腺微細結節伴脾虛代謝水腫：疏肝化痰消結調理案',
      en: 'Thyroid Micro-Nodules & Metabolic Edema: Liver-Spleen Regulation Case',
    },
    excerpt: {
      zh: '三十六歲行政人員受下肢浮腫、體重難降及頸前咽緊困擾一年，經八週中藥及針灸調理後精神及水腫顯著改善。',
      en: 'A 36-year-old executive with benign thyroid nodules, afternoon leg puffiness, and sluggish weight loss saw marked relief over 8 weeks.',
    },
    seoTitle: {
      zh: '甲狀腺結節與代謝水腫中醫病案｜杞子中醫診所',
      en: 'Thyroid Nodule & Metabolic Edema Case Study｜Great TCM',
    },
    seoDescription: {
      zh: '真實記錄甲狀腺微細結節及代謝偏慢水腫患者的中醫辨證思路、疏肝健脾化痰處方與針灸方案。',
      en: 'Clinical case documenting TCM pattern differentiation, herbal granules, and acupuncture for thyroid nodules and fluid retention.',
    },
    keywords: ['甲狀腺結節病案', '代謝水腫中醫', '內分泌調理案例', '疏肝健脾'],
    coverImage: '/images/clinic-zen-water.jpg',
    publishedAt: '2026-11-18',
    doctorId: 'lau',
    durationTag: { zh: '療程觀察：約 8 週中藥配針灸', en: 'Course: ~8 Weeks Herbs & Acupuncture' },
    content: {
      patientProfile: {
        zh: '三十六歲女性行政主管，體檢發現左側甲狀腺 6mm 良性微細結節一年，近半年雖減少澱粉攝取，體重仍持續緩升且傍晚雙腳浮腫、鞋履緊迫，伴喉部偶有異物緊繃感（梅核氣感）、大便偏軟黏及晨起眼瞼微腫。舌淡胖邊齒痕、苔白膩，脈弦滑。',
        en: 'A 36-year-old female executive with a 6mm benign left thyroid nodule presented with gradual weight gain despite calorie restriction, evening leg swelling, subtle throat tightness, sticky stools, and morning eyelid puffiness. Tongue was pale and scalloped; pulse wiry-slippery.',
      },
      tcmDiagnosis: {
        zh: '辨證屬「肝鬱脾虛、痰濕氣結」。長期高壓決策令肝失疏泄，頸前咽喉氣機窒礙；脾氣受制則水濕運化失司，停聚四肢成腫、聚於頸項成結。',
        en: 'Pattern: Liver Constraint with Spleen Deficiency and Phlegm-Dampness. Chronic stress blocked throat Qi while weakened Spleen transformation caused peripheral water retention and phlegm accumulation.',
      },
      treatmentPlan: {
        zh: '1. 濃縮中藥方劑：以逍遙散合二陳湯、四君子湯加減，配少量夏枯草、浙貝母化痰散結而不苦寒傷胃。\n2. 針灸促代謝：每週一次針刺豐隆、陰陵泉、足三里、太衝及天突旁穴，改善下肢淋巴回流並舒緩頸部緊繃。\n3. 飲食調整：暫停每日兩杯凍美式咖啡及沙律代餐，改為溫熱高蛋白早餐與定時微汗步行。',
        en: '1. Herbal Granules: Modified Xiao Yao San with Er Chen Tang and Si Jun Zi Tang plus gentle phlegm-softening herbs.\n2. Acupuncture: Weekly ST40, SP9, ST36, LV3 to boost fluid clearance and ease throat tightness.\n3. Lifestyle: Swapped iced coffee and cold salads for warm protein breakfasts and brisk evening walks.',
      },
      outcomeAndNote: {
        zh: '【臨床進度】服藥三週後傍晚下肢浮腫及喉間緊繃感顯著減退；第八週覆診時體重自然回落 2.4 公斤、排便成形、午後昏沉大幅改善。\n【醫囑】維持 23:30 前休息並按西醫原定週期覆檢頸部超聲波。\n\n※ 醫療免責聲明：以上病案僅作中醫辨證思路分享，個別體質及康復進度因人而異，實際診療須由註冊中醫師面診評估。',
        en: 'Outcome: Evening ankle swelling and throat tightness subsided by week 3; by week 8 weight eased naturally by 2.4 kg with firmer stools and steady afternoon energy.\nAdvice: Sleep before 11:30 PM and continue scheduled ultrasound monitoring.\n\n*Disclaimer: Illustrates TCM reasoning only; individual results require an in-person Registered CMP evaluation.*',
      },
    },
  },
  {
    id: 'case-cardiovascular-palpitation-circulation',
    slug: 'cardiovascular-palpitation-cold-limbs-case',
    type: 'case',
    categorySlug: 'cardiovascular',
    title: {
      zh: '高壓心悸胸悶伴手足冰冷：益氣養心通絡調理案',
      en: 'Stress Palpitations & Cold Extremities: Heart-Qi & Circulation Recovery Case',
    },
    excerpt: {
      zh: '四十四歲律師常於工作忙碌時心慌氣短、夜間平臥胸悶及手指尖發涼發麻，經五週針藥並調後心律平穩、末梢回暖。',
      en: 'A 44-year-old solicitor experiencing stress-induced palpitations, chest tightness, and cold numb fingertips improved over 5 weeks.',
    },
    seoTitle: {
      zh: '心悸胸悶與氣血循環不暢中醫病案｜杞子中醫診所',
      en: 'Palpitations & Poor Circulation Case Study｜Great TCM',
    },
    seoDescription: {
      zh: '記錄職場高壓心悸胸悶及末梢血循偏弱患者的中醫辨證與針灸溫陽安神方案。',
      en: 'Clinical case detailing Heart-Qi nourishment, acupuncture, and moxibustion for palpitations and sluggish peripheral circulation.',
    },
    keywords: ['心悸胸悶病案', '手腳冰冷麻痺', '心臟血管調理', '炙甘草湯'],
    coverImage: '/images/clinic-treatment-room.jpg',
    publishedAt: '2026-11-12',
    doctorId: 'wong',
    durationTag: { zh: '療程觀察：約 5 週綜合調理', en: 'Course: ~5 Weeks Combined Care' },
    content: {
      patientProfile: {
        zh: '四十四歲法律界從業員，近半年每逢開會前或睡前即感心臟撲通亂跳、胸悶須深呼吸方舒，伴上樓梯氣促、四肢末梢常冰涼甚至打字時偶有指尖微麻。心臟科檢查排除了結構性心肌及嚴重瓣膜病變。脈象細弱偶見結代，舌色偏淡暗。',
        en: 'A 44-year-old solicitor reported 6 months of stress-triggered palpitations, air hunger requiring deep sighs, exertional shortness of breath, and cold, mildly numb fingers—with normal baseline cardiology structural workup. Pulse was thin, weak, and occasionally intermittent.',
      },
      tcmDiagnosis: {
        zh: '辨證屬「心氣不足、心陽不振兼氣血瘀阻」。過度腦力勞動暗耗心血與心氣，陽氣難以溫達四末，故見心跳失穩、胸悶歎氣及指尖凍麻。',
        en: 'Pattern: Heart-Qi and Heart-Yang Deficiency with mild Blood Stasis. Intense mental fatigue depleted Heart Qi, leaving peripheral vessels under-warmed and cardiac rhythm sensitive to stress.',
      },
      treatmentPlan: {
        zh: '1. 益氣複脈中藥：以炙甘草湯配合桂枝、丹參、黃芪加減，補心氣、養陰血兼通血脈。\n2. 安神定悸針灸：選內關、神門、膻中、心俞及足三里配合腹中溫灸，平穩交感神經過度亢奮。\n3. 作息管理：將日常兩杯濃縮咖啡減半並改於早餐後飲用，午飯後散步 10 分鐘促進胸陽宣發。',
        en: '1. Herbal Formula: Modified Zhi Gan Cao Tang with Astragalus and Salvia to strengthen Heart Qi and invigorate circulation.\n2. Acupuncture & Moxa: PC6, HT7, CV17, BL15, and ST36 with warm abdominal moxibustion to settle autonomic arousal.\n3. Habit Adjustment: Halved espresso intake and added a 10-minute post-lunch walk.',
      },
      outcomeAndNote: {
        zh: '【臨床進度】治療第二週起睡前胸悶及夜間心慌頻率大幅減少；第五週覆診時指尖溫熱感明顯改善、無再出現明顯打字麻痺感，脈搏節律轉趨勻緩有力。\n【醫囑】持續保持胸背保暖，遇突發不適應按約定覆診或接受心電追蹤。\n\n※ 醫療免責聲明：以上病案僅作中醫辨證思路分享，個別體質及康復進度因人而異；心臟不適患者須配合專科檢查並由註冊中醫師面診評估。',
        en: 'Outcome: Bedtime chest tightness subsided from week 2; by week 5 peripheral warmth returned without finger numbness and pulse rhythm felt steadier.\nAdvice: Keep chest and upper back warm and maintain routine cardiac checkups.\n\n*Disclaimer: Educational sharing only; cardiac symptoms require appropriate specialist screening alongside Registered CMP evaluation.*',
      },
    },
  },
  {
    id: 'article-neck-pain-cervical-acupuncture',
    slug: 'cervical-pain-numb-hands-office-acupuncture-guide',
    type: 'article',
    categorySlug: 'acupuncture-pain',
    title: {
      zh: '長期低頭頸椎病、手麻痹？中醫拆解筋膜勞損與辦公室護頸穴位',
      en: 'Tech Neck & Numb Fingers? TCM Breakdown of Cervical Strain & Desk Acupoints',
    },
    excerpt: {
      zh: '每日對電腦 9 小時令後頸僵直、肩胛痠痛甚至手指微麻？由註冊醫師解構筋骨失衡順序與三個即時鬆肩穴位。',
      en: 'Desk work causing stiff neck, shoulder blade knots, or tingling fingers? Learn how myofascial tension escalates and 3 relief acupoints.',
    },
    seoTitle: {
      zh: '頸椎病手麻與傷科針灸舒緩指南｜杞子中醫診所',
      en: 'Cervical Strain & Acupuncture Relief Guide｜Great TCM',
    },
    seoDescription: {
      zh: '上環註冊中醫師拆解長期低頭引起的頸源性頭痛、肩頸筋膜結節與手麻成因，介紹針灸理筋康復及日常護頸穴位。',
      en: 'Sheung Wan CMP guide to desk-related neck pain, cervicogenic headaches, gentle structural tuina, and acupressure.',
    },
    keywords: ['頸椎病針灸', '肩頸痛手麻', '網球肘中醫', '傷科痛症', '風池穴'],
    coverImage: '/images/clinic-reishi-desk.jpg',
    publishedAt: '2026-11-05',
    doctorId: 'lau',
    readingTime: { zh: '閱讀約 5 分鐘', en: '5 min read' },
    content: {
      intro: {
        zh: '現代人「低頭睇電話、烏前睇螢幕」幾乎成為常態。當頭部向前傾 15 度，頸椎承受的力學負荷便倍增；日子久了，單純按摩往往只能放鬆半天，隔天晨起又再次僵硬甚至出現偏頭痛或手臂發麻。',
        en: 'Forward-head posture multiplies mechanical load on cervical discs and deep neck extensors. That is why quick massages often relieve tightness for only a few hours before morning stiffness, tension headaches, or arm tingling returns.',
      },
      sections: [
        {
          heading: {
            zh: '一、點解會「越按越實」？因為未處理深層筋膜與關節錯縫',
            en: '1. Why Tight Shoulders Bounce Back After Ordinary Massage',
          },
          body: {
            zh: '中醫傷科講求「筋出槽、骨錯縫」。表層斜方肌之所以長期硬如石頭，往往是因為深層頸夾脊肌、前斜角肌或胸椎小關節出現代償鎖緊，甚至輕微壓迫臂叢神經引致手指麻痺。若只用力揼打表層肌肉，反而容易造成軟組織微創傷而更易抽緊。',
            en: 'In TCM orthopedics, superficial trapezius knots frequently guard deeper facet joint stiffness or scalene tension irritating brachial nerves. Aggressive pounding on the surface can trigger protective guarding; precise release of deep trigger points restores balance.',
          },
        },
        {
          heading: {
            zh: '二、針灸配溫和理筋正骨點樣幫到痛症？',
            en: '2. How Trigger-Point Acupuncture & Gentle Tuina Work Together',
          },
          body: {
            zh: '針灸能直接深入傳統手法難以觸及的深層肌腱結節，改善局部微循環並迅速降低神經痛覺敏感度；隨後配合溫和有序的理筋手法微調頸胸關節活動度，無須暴力「啪骨」亦能感到肩頸瞬間輕盈。',
            en: 'Acupuncture reaches deep myofascial trigger bands to calm nerve hypersensitivity and restore blood flow, followed by gentle longitudinal tuina to unlock cervical-thoracic mobility without forceful cracking.',
          },
        },
        {
          heading: {
            zh: '三、辦公室護頸三穴：風池、肩井、後溪',
            en: '3. Three Desk-Side Acupoints: GB20, GB21 & SI3',
          },
          body: {
            zh: '每坐 50 分鐘可起身用拇指輕揉枕骨下方凹陷處的「風池穴」，配合輕壓肩頭最高點的「肩井穴」（孕婦忌重按肩井），再沿辦公桌緣輕輕滾動手掌外側的「後溪穴」，即時牽引放鬆整條督脈與膀胱經張力。',
            en: 'Every 50 minutes, gently press GB20 at the skull base, release GB21 atop the shoulder (avoid strong pressure if pregnant), and roll SI3 along the outer palm against your desk edge to unwind spinal tension.',
          },
        },
      ],
      keyTakeaway: {
        zh: '護頸貼士：螢幕上緣應與視線平齊，打字時手肘貼近身側有支撐，避免在梳化半躺使用手提電話。',
        en: 'Posture Rule: Keep monitor top at eye level, rest forearms comfortably, and avoid scrolling propped up in bed.',
      },
      closingNote: {
        zh: '※ 醫療免責聲明：如手臂麻痹伴明顯肌力下降或步態不穩，應先接受影像檢查並由註冊中醫師評估合適治療方案。',
        en: '*Disclaimer: Progressive limb weakness or balance changes require imaging evaluation alongside Registered CMP assessment.*',
      },
    },
  },
  {
    id: 'article-eczema-three-patterns-diet',
    slug: 'eczema-tcm-three-constitutions-diet-list',
    type: 'article',
    categorySlug: 'allergy-dermatology',
    title: {
      zh: '中醫調理濕疹有效嗎？註冊中醫師拆解 3 大體質成因與戒口原則',
      en: 'TCM for Eczema: 3 Root Patterns & Practical Trigger-Avoidance Rules',
    },
    excerpt: {
      zh: '濕疹反覆滲液、轉季痕癢難眠，擦藥膏只治標不治本？看清濕熱浸淫、脾虛濕蘊與血虛風燥的區別與飲食關鍵。',
      en: 'Tired of steroid rebound? Distinguish Damp-Heat, Spleen-Dampness, and Blood-Dryness eczema patterns plus what to pause eating.',
    },
    seoTitle: {
      zh: '中醫濕疹體質分型與戒口清單｜杞子中醫診所',
      en: 'Eczema TCM Patterns & Diet Checklist｜Great TCM',
    },
    seoDescription: {
      zh: '香港註冊中醫師詳細介紹急慢性濕疹三大中醫辨證分型、發病期實戰戒口清單及溫和護理時間點。',
      en: 'HK Registered CMP guide to eczema constitutions, flare-up dietary exclusions, and skin barrier recovery.',
    },
    keywords: ['濕疹中醫', '濕疹戒口', '皮膚敏感', '脾虛濕蘊', '血虛風燥'],
    publishedAt: '2026-10-28',
    doctorId: 'lau',
    readingTime: { zh: '閱讀約 5 分鐘', en: '5 min read' },
    content: {
      intro: {
        zh: '不少濕疹患者求診時都有同一個疑問：「點解我飲過網上推介嘅祛濕茶，皮膚反而更乾更痕？」原因在於濕疹在不同階段的病機截然不同，必須先分清屬於急性「濕熱」、慢性「脾虛濕蘊」還是後期「血虛風燥」。',
        en: 'Many eczema patients ask why popular herbal "damp-clearing" teas sometimes make their skin even drier and itchier. The reason is timing: acute oozing flares, stubborn subacute patches, and dry chronic plaques require completely different herbal strategies.',
      },
      sections: [
        {
          heading: {
            zh: '一、三大常見濕疹體質逐一辨清',
            en: '1. Three Classic TCM Eczema Patterns',
          },
          body: {
            zh: '1）濕熱浸淫型：患處紅赤灼熱、容易起水泡滲液，伴大便黏臭或口乾煩躁，治法重在清熱利濕。\n2）脾虛濕蘊型：皮疹色淡暗、反覆微滲液兼見胃口差、易肚瀉倦怠，治法必須健脾益氣兼滲濕。\n3）血虛風燥型：皮膚乾燥脫屑、色素沉著甚至苔蘚化增厚，入夜極癢，治法應轉為養血潤膚熄風，絕不可再長期苦寒清熱。',
            en: '1) Damp-Heat: Bright red, hot, weeping lesions—needs clearing heat and draining dampness.\n2) Spleen Deficiency with Dampness: Dull lesions with bloating, fatigue, and loose stools—needs gentle Spleen strengthening.\n3) Blood Deficiency & Wind-Dryness: Dry, scaly, thickened skin that itches intensely at night—needs blood-nourishing herbs rather than bitter cooling teas.',
          },
        },
        {
          heading: {
            zh: '二、急性發作期戒口清單（先穩住炎症，再慢慢試回）',
            en: '2. Flare-Up Elimination Principles (Without Lifelong Starvation)',
          },
          body: {
            zh: '戒口並非一世只食白粥烚菜，而是在發炎期減輕腸道與免疫負荷。急性紅腫滲液期間應暫停：有殼海鮮（蝦蟹貝類）、芒果榴槤菠蘿、辛辣煎炸、酒精及過量精製甜品；待皮膚穩定 4–6 週後，可按醫師指導逐項少量測試耐受度。',
            en: 'Targeted avoidance calms immune hyper-reactivity during flares without causing malnutrition. Pause shellfish, tropical trigger fruits (mango/durian), deep-fried/spicy food, alcohol, and heavy sugar during active flares, then reintroduce systematically once stable.',
          },
        },
      ],
      keyTakeaway: {
        zh: '護理黃金時間：沖涼水溫切忌過熱（建議 37–39°C），抹乾後 3 分鐘內塗上無香料低敏潤膚膏鎖水，有助減少夜間搔抓醒轉。',
        en: 'Barrier Tip: Use lukewarm water (37–39°C) and apply fragrance-free moisturizer within 3 minutes of patting dry.',
      },
      closingNote: {
        zh: '※ 醫療免責聲明：皮膚問題成因複雜，如患處出現廣泛黃痂化膿或發燒，須即時就醫；中藥調理須由註冊中醫師面診望舌切脈後處方。',
        en: '*Disclaimer: Extensive crusting/infection or fever requires prompt medical care; individualized herbal care requires a Registered CMP evaluation.*',
      },
    },
  },
  {
    id: 'article-gynecology-four-phase-cycle',
    slug: 'dysmenorrhea-four-phase-cycle-regulation-tcm',
    type: 'article',
    categorySlug: 'gynecology',
    title: {
      zh: '經痛一定要靠止痛藥？中醫「四期調週法」助你穩住經期節律',
      en: 'Beyond Painkillers: How TCM Four-Phase Cycle Regulation Calms Period Pain',
    },
    excerpt: {
      zh: '每月經期都要靠止痛藥勉強上班、經血帶暗塊又手腳冰冷？認識行經、經後、排卵與經前四期精準調養節奏。',
      en: 'Relying on monthly painkillers? Discover how TCM tailors herbs and moxibustion across each phase of the menstrual cycle.',
    },
    seoTitle: {
      zh: '痛經與月經不調中醫四期調週法｜杞子中醫診所',
      en: 'Four-Phase TCM Cycle Regulation for Period Pain｜Great TCM',
    },
    seoDescription: {
      zh: '港大中醫婦科進修醫師詳解「四期調週法」如何改善原發痛經、子宮寒凝血塊及月經延後，並協助建立備孕好體質。',
      en: 'HKU-trained gynecology practitioner explains 4-phase TCM menstrual care for dysmenorrhea, clots, delayed cycles, and fertility prep.',
    },
    keywords: ['痛經中醫', '月經失調調理', '四期調週法', '暖宮艾灸', '黃歷恒醫師'],
    publishedAt: '2026-10-18',
    doctorId: 'wong',
    readingTime: { zh: '閱讀約 4 分鐘', en: '4 min read' },
    content: {
      intro: {
        zh: '很多女性以為痛經只是體質天生，「食粒止痛藥捱過頭兩日就無事」。然而反覆下腹絞痛、血塊偏多或週期經常延後，往往反映氣血運行或沖任胞宮溫煦功能失調，若不及早理順，長遠亦可能影響卵巢排卵節律與備孕條件。',
        en: 'Recurring lower abdominal cramps, dark clots, or delayed cycles are signals of obstructed uterine circulation or cold retention along the Chong-Ren vessels—not something you simply have to endure with monthly painkillers.',
      },
      sections: [
        {
          heading: {
            zh: '一、什麼是中醫「四期調週法」？',
            en: '1. Understanding the Four-Phase Cycle Protocol',
          },
          body: {
            zh: '女性身體在一個月經週期內呈現動態陰陽轉化：\n• 行經期（第 1–5 日）：重在「順暢排血」，行氣活血散寒止痛。\n• 經後期（第 6–12 日）：卵泡發育期，重在「滋腎養血」打好內膜基礎。\n• 排卵期（第 13–16 日）：重在「疏肝活血」，順暢引導排卵。\n• 經前期（第 17–28 日）：黃體高溫相，重在「溫補腎陽」減少經前乳脹與浮腫。',
            en: 'Female physiology shifts dynamically across the month:\n• Menstrual phase: Smoothly release flow and dispel cold.\n• Post-menstrual phase: Nourish Kidney Yin and Blood for follicular growth.\n• Ovulatory phase: Unblock Liver Qi to support timely ovulation.\n• Premenstrual phase: Warm Kidney Yang to sustain progesterone balance and ease PMS.',
          },
        },
        {
          heading: {
            zh: '二、日常暖宮三個微習慣',
            en: '2. Three Simple Daily Habits to Protect Uterine Warmth',
          },
          body: {
            zh: '1）辦公室冷氣強時加蓋披肩護住後腰與下腹，忌露臍穿搭直接吹冷氣。\n2）經前一週減少生冷魚生及冰凍飲品，可改飲溫熱黑糖薑母茶或玫瑰陳皮茶（熱性體質除外）。\n3）記錄基礎體溫或經期日記，覆診時有助醫師精準把握用藥時機。',
            en: '1) Shield lower abdomen and lumbar area in freezing offices.\n2) Swap iced drinks for warm ginger or rose tea one week pre-period (unless heat-dominant).\n3) Keep a simple cycle log so your practitioner can fine-tune phase timing.',
          },
        },
      ],
      keyTakeaway: {
        zh: '一般功能性痛經及週期不調建議連續調理 3 個完整週期，讓卵巢—子宮軸穩定建立新節律。',
        en: 'Tip: Allow 3 consecutive cycles for gentle, lasting recalibration of menstrual comfort and regularity.',
      },
      closingNote: {
        zh: '※ 醫療免責聲明：劇烈經痛且逐年加重者，建議先進行婦科盆腔超聲波檢查排除子宮內膜異位等器質病變，再配合註冊中醫師調理。',
        en: '*Disclaimer: Progressively severe cramps warrant pelvic ultrasound screening alongside Registered CMP evaluation.*',
      },
    },
  },
  {
    id: 'case-tennis-elbow',
    slug: 'tennis-elbow-acupuncture-recovery',
    type: 'case',
    categorySlug: 'acupuncture-pain',
    title: {
      zh: '三個月頑固網球肘（肱骨外上髁炎）針灸理筋康復案',
      en: 'Three-Month Chronic Tennis Elbow (Lateral Epicondylitis) Acupuncture Recovery',
    },
    excerpt: {
      zh: '手肘外側提重物劇痛三個月，經筋膜針灸配合局部理筋後重拾日常活動，疼痛指數由 8/10 降至 1/10。',
      en: 'Painful gripping resolved through targeted tendon-releasing acupuncture and gentle forearm fascia work over 4 weeks.',
    },
    seoTitle: {
      zh: '網球肘針灸理筋康復病案｜杞子中醫診所',
      en: 'Tennis Elbow Acupuncture Case Study｜Great TCM',
    },
    seoDescription: {
      zh: '真實記錄三個月網球肘患者接受針灸鬆解與理筋手法治療的詳細辨證思路與 6 次療程進展。',
      en: 'Documented clinical case of a 3-month tennis elbow recovery using acupuncture, moxibustion, and myofascial release.',
    },
    keywords: ['網球肘針灸', '手肘痛中醫', '肱骨外上髁炎', '傷科針灸'],
    publishedAt: '2026-09-20',
    doctorId: 'lau',
    durationTag: {
      zh: '療程觀察：約 4 週（6 次覆診）',
      en: 'Course: ~4 Weeks (6 Visits)',
    },
    content: {
      patientProfile: {
        zh: '三十餘歲上班族及運動愛好者，右肘外側疼痛近三個月，斟水、扭毛巾、提手提電腦及打球時即見刺痛，曾自行貼藥膏仍反覆發作。脈象弦細，前臂伸肌群觸診緊繃並見明顯壓痛條索。',
        en: 'An office professional in their 30s presented with 3 months of sharp right lateral elbow pain triggered by pouring water, wringing towels, lifting a laptop, and racquet sports. Topical patches offered minimal relief. Palpation revealed taut extensor tendon nodules.',
      },
      tcmDiagnosis: {
        zh: '屬中醫「肘勞／筋傷」範疇。患者長期重複使用滑鼠與腕力，導致手陽明大腸經及手少陽三焦經氣血瘀滯、經筋勞損，複感風寒之邪留滯關節，形成「不通則痛」。',
        en: 'Classified under TCM "Elbow Strain (Zhou Lao)". Repetitive wrist extension caused Qi and Blood stagnation along the Hand Yangming and Shaoyang channels, compounded by localized wind-cold retention impairing tendon nourishment.',
      },
      treatmentPlan: {
        zh: '1. 針灸鬆解：選取曲池、手三里、肘髎、阿是穴配合透刺及溫灸，鬆解伸肌總腱高張力結節。\n2. 理筋整復：以輕柔手法沿前臂肌群理順筋膜，避免暴力扳按加重微撕裂。\n3. 輔助用藥：短期內服活血通絡、舒筋止痛濃縮中藥顆粒，加快局部微循環修復。',
        en: '1. Acupuncture: Targeted needling at LI11 (Quchi), LI10 (Shousanli), LI12 (Zhouliao), and Ashi trigger points with warm moxibustion to release extensor tendon tension.\n2. Gentle Tuina: Longitudinal forearm myofascial release without aggressive joint manipulation.\n3. Herbal Support: Short-course blood-activating and sinew-relaxing concentrated granules.',
      },
      outcomeAndNote: {
        zh: '【臨床進度】首兩次針灸後晨起僵緊及靜止痛明顯減輕；完成六次療程後，提重物及日常扭轉動作恢復暢順，疼痛指數由 8/10 降至 1/10。\n【醫囑】建議打字時墊高前臂減輕腕伸肌負荷，暫停高強度拍類運動兩週並配合溫敷。\n\n※ 醫療免責聲明：以上臨床病案僅作中醫辨證思路分享，個別體質及康復進度因人而異，實際診療須由註冊中醫師面診評估。',
        en: 'Outcome: Stiffness eased noticeably after the first 2 sessions; after 6 treatments over 4 weeks, daily gripping and lifting returned to near pain-free mobility (pain score reduced from 8/10 to 1/10).\nAdvice: Use ergonomic forearm support at the desk and pause high-load racquet sports briefly while applying gentle warmth.\n\n*Disclaimer: Case studies illustrate TCM clinical reasoning only. Individual recovery varies and requires an in-person consultation with a Registered CMP.*',
      },
    },
  },
  {
    id: 'case-adult-eczema',
    slug: 'adult-eczema-damp-heat-skin-care',
    type: 'case',
    categorySlug: 'allergy-dermatology',
    title: {
      zh: '反覆性成人濕疹伴夜間劇癢：健脾祛濕清熱調理案',
      en: 'Recurrent Adult Eczema with Nocturnal Pruritus: Spleen-Dampness & Heat Clearing',
    },
    excerpt: {
      zh: '擺脫反覆滲液與抓痕，從脾虛濕蘊、血熱風燥入手分期內調八週後逐步穩定皮膚屏障。',
      en: 'Calming flares and nightly itching over 8 weeks by addressing internal spleen dampness and wind-heat.',
    },
    seoTitle: {
      zh: '成人濕疹健脾祛濕中醫病案｜杞子中醫診所',
      en: 'Adult Eczema TCM Case Study｜Great TCM',
    },
    seoDescription: {
      zh: '記錄兩年多反覆性成人濕疹伴夜間劇癢患者，經分期濃縮中藥配合戒口與針灸後紅疹轉淡平滑之過程。',
      en: 'Clinical case documenting staged herbal prescriptions, elimination tips, and acupuncture for chronic adult eczema.',
    },
    keywords: ['成人濕疹病案', '濕疹中醫治療', '脾虛濕蘊', '過敏與皮膚專科'],
    publishedAt: '2026-09-10',
    doctorId: 'lau',
    durationTag: {
      zh: '療程觀察：約 8 週內服調理',
      en: 'Course: ~8 Weeks Herbal Care',
    },
    content: {
      patientProfile: {
        zh: '二十八歲設計師，頸項、肘窩及小腿反覆起紅斑丘疹兩年多，遇悶熱天氣或熬夜趕工後滲液加重，夜間痕癢難眠。舌質淡紅胖大、邊有齒痕、苔黃膩，伴大便黏滯及午後倦怠。',
        en: 'A 28-year-old designer suffered from recurrent erythematous plaques and oozing on the neck, antecubital fossae, and shins for over 2 years, flaring after late nights and humid weather. Tongue was swollen with teeth marks and a yellow greasy coat.',
      },
      tcmDiagnosis: {
        zh: '辨證屬「脾虛濕蘊、兼夾風熱」。香港氣候潮濕加之飲食生冷辛辣及夜睡耗陰，脾失健運而生內濕，濕鬱化熱外泛肌膚，致使紅疹反覆難癒。',
        en: 'Pattern: Spleen Deficiency with Accumulated Dampness and Wind-Heat. Irregular meals, late sleep, and humidity weakened Spleen transformation, generating internal damp-heat manifesting on the skin.',
      },
      treatmentPlan: {
        zh: '1. 分期中藥處方：初期以清熱利濕、涼血止癢為主；滲液減退後轉為健脾益氣、養血潤燥以鞏固皮膚屏障。\n2. 戒口與起居指引：提供清晰飲食清單（暫避蝦蟹、芒果、酒精、炸物及冰飲）並指導溫和保濕時機。\n3. 穴位配合：針刺曲池、血海、陰陵泉、三陰交調節免疫與脾經濕濁。',
        en: '1. Staged Herbal Granules: Phase 1 cleared damp-heat and cooled blood to stop oozing; Phase 2 shifted toward Spleen tonification and blood-nourishing herbs to rebuild skin barrier.\n2. Lifestyle Guidance: Structured elimination checklist (shellfish, alcohol, fried/iced items) and barrier-moisturizing timing.\n3. Acupuncture: LI11, SP10, SP9, SP6 to regulate immune hyper-reactivity.',
      },
      outcomeAndNote: {
        zh: '【臨床進度】服藥兩週後夜間痕癢明顯降溫、滲液停止；第八週覆診時皮膚紅斑轉淡平滑，即使換季亦未見大規模復發。\n【醫囑】維持晚上十一時半前就寢，忌過度使用過熱水洗澡刺激患處。\n\n※ 醫療免責聲明：以上臨床病案僅作中醫辨證思路分享，個別體質及康復進度因人而異，實際診療須由註冊中醫師面診評估。',
        en: 'Outcome: Nighttime itching and oozing subsided within 2 weeks; by week 8, skin plaques flattened and faded, remaining stable through seasonal weather shifts.\nAdvice: Maintain bedtime before 11:30 PM and avoid hot showers over affected patches.\n\n*Disclaimer: Case studies illustrate TCM clinical reasoning only. Individual recovery varies and requires an in-person consultation with a Registered CMP.*',
      },
    },
  },
  {
    id: 'case-gynecology-dysmenorrhea',
    slug: 'gynecology-cycle-regulation-dysmenorrhea',
    type: 'case',
    categorySlug: 'gynecology',
    title: {
      zh: '中度痛經伴月經週期延後：四期調週與暖宮疏肝案',
      en: 'Dysmenorrhea & Delayed Cycles: Four-Phase Cycle Regulation & Uterine Warming',
    },
    excerpt: {
      zh: '由每次須服止痛藥到週期準時無痛來潮，經歷三個經期週期重整並為後續備孕打好氣血基礎。',
      en: 'Transitioning from painkiller reliance to punctual, comfortable cycles over 3 menstrual cycles.',
    },
    seoTitle: {
      zh: '痛經與月經延後四期調週病案｜杞子中醫診所',
      en: 'Dysmenorrhea & Delayed Cycle Case Study｜Great TCM',
    },
    seoDescription: {
      zh: '記錄三十二歲女性經痛伴血塊與週期延後至 45 日者，經黃歷恒醫師四期調週與艾灸治療三個週期之進展。',
      en: 'Clinical case on 4-phase herbal cycle care, warm moxibustion, and basal body temperature tracking for period pain.',
    },
    keywords: ['痛經病案', '月經不調中醫', '四期調週', '婦科調理'],
    publishedAt: '2026-08-29',
    doctorId: 'wong',
    durationTag: {
      zh: '療程觀察：3 個月經週期',
      en: 'Course: 3 Menstrual Cycles',
    },
    content: {
      patientProfile: {
        zh: '三十二歲金融從業員，月經週期常延後至 38–45 日，經期首兩日下腹冷痛伴血塊、手足冰冷、經前乳房脹痛及情緒煩躁，長期依賴止痛藥上班，並計劃半年後備孕。',
        en: 'A 32-year-old finance professional experienced 38–45 day irregular cycles with severe day 1–2 cramping, clots, cold extremities, premenstrual breast tenderness, and mood irritability, planning to conceive within 6 months.',
      },
      tcmDiagnosis: {
        zh: '辨證屬「腎陽不足、寒凝胞宮兼肝氣鬱結」。冷氣環境、高壓工作與生冷飲食令沖任胞宮失於溫煦，氣滯血瘀則痛經頻作、排卵延遲。',
        en: 'Pattern: Kidney Yang Deficiency with Uterine Cold and Liver Qi Stagnation. High work stress and cold exposure impaired Chong-Ren warming, delaying ovulation and obstructing menstrual flow.',
      },
      treatmentPlan: {
        zh: '1. 四期調週用藥：經期溫經活血化瘀止痛；經後期滋腎養血促卵泡發育；排卵期疏肝理氣助順暢排卵；經前期溫補腎陽維持黃體功能。\n2. 艾灸暖宮：於關元、氣海、三陰交配合溫和艾灸散寒。\n3. 基礎體溫監測：指導記錄 BBT 曲線，精準評估排卵質素與黃體高溫相。',
        en: '1. 4-Phase Herbal Protocol: Invigorating flow during menses, nourishing Kidney-Blood post-period, soothing Liver Qi around ovulation, and warming Kidney Yang in the luteal phase.\n2. Moxibustion: Warm moxa at CV4 (Guanyuan), CV6 (Qihai), and SP6.\n3. BBT Tracking: Guided basal body temperature charting to verify ovulatory timing.',
      },
      outcomeAndNote: {
        zh: '【臨床進度】調理第二個週期起已無須服用止痛藥，經血色轉鮮紅且血塊減少；第三個月週期穩定於 30–32 日，BBT 呈現清晰雙相體溫，經前乳房脹痛明顯減輕。\n【醫囑】經前一週避免冰飲及赤腳踩涼地板，睡前可溫水泡腳 15 分鐘。\n\n※ 醫療免責聲明：以上臨床病案僅作中醫辨證思路分享，個別體質及康復進度因人而異，實際診療須由註冊中醫師面診評估。',
        en: 'Outcome: Painkillers were no longer needed by cycle 2; cycle length stabilized to 30–32 days by cycle 3 with a clear biphasic BBT curve and minimal PMS tenderness.\nAdvice: Avoid iced drinks and cold floors one week prior to menstruation; soak feet in warm water before bed.\n\n*Disclaimer: Case studies illustrate TCM clinical reasoning only. Individual recovery varies and requires an in-person consultation with a Registered CMP.*',
      },
    },
  },
  {
    id: 'case-insomnia-neck-tension',
    slug: 'stress-insomnia-cervical-tension-care',
    type: 'case',
    categorySlug: 'sleep-emotional',
    title: {
      zh: '高壓失眠淺睡伴頸肩僵硬：交通心腎與顱頸針灸案',
      en: 'Stress Insomnia & Cervical Tension: Heart-Kidney Harmonization & Cranio-Cervical Acupuncture',
    },
    excerpt: {
      zh: '改善凌晨三點易醒與思緒停不下來的困擾，同步釋放上背斜方肌緊繃，五週內重拾自然深睡。',
      en: 'Resolving 3 AM awakenings and racing thoughts while releasing upper trapezius tension over 5 weeks.',
    },
    seoTitle: {
      zh: '失眠淺睡伴肩頸緊張中醫病案｜杞子中醫診所',
      en: 'Stress Insomnia & Neck Tension Case Study｜Great TCM',
    },
    seoDescription: {
      zh: '分享半年失眠易醒與頸肩頑固僵硬患者接受安神針灸配合滋陰方藥五週後入睡時間縮短之臨床紀錄。',
      en: 'Case study illustrating dual-target acupuncture and Yin-nourishing formulas for stress insomnia and cervical tightness.',
    },
    keywords: ['失眠中醫', '睡眠質素調理', '肝鬱化火', '心腎不交', '安神針灸'],
    publishedAt: '2026-08-14',
    doctorId: 'wong',
    durationTag: {
      zh: '療程觀察：約 5 週（每週 1–2 次）',
      en: 'Course: ~5 Weeks (1–2x/Week)',
    },
    content: {
      patientProfile: {
        zh: '四十一歲管理層人員，半年來每晚輾轉逾一小時方能入睡，凌晨三時常無故驚醒，日間精神緊繃、眼乾耳鳴、頸後及肩胛骨內側酸重緊痛。脈弦細數，舌尖偏紅少津。',
        en: 'A 41-year-old executive had 6 months of >1-hour sleep latency, frequent 3 AM awakenings, daytime tension, dry eyes, and heavy neck/scapular stiffness. Pulse was wiry, thin, and rapid; tongue tip red with sparse moisture.',
      },
      tcmDiagnosis: {
        zh: '辨證屬「肝鬱化火、心腎不交」兼夾「頸項筋脈失養」。長期用腦過度暗耗心陰腎水，心火上炎則神不守舍；伏案姿勢令督脈及足太陽膀胱經氣血阻滯，加重頭部昏沉感。',
        en: 'Pattern: Liver Constraint Transforming into Fire with Heart-Kidney Disharmony, accompanied by cervical sinew stagnation. Prolonged mental exertion depleted Yin, leaving the Shen restless and the upper back rigid.',
      },
      treatmentPlan: {
        zh: '1. 安神兼舒頸針灸：頭部百會、印堂、安眠穴配手部神門、內關，同時鬆解風池及頸夾脊肌群。\n2. 滋陰清心方藥：選用交通心腎、養血柔肝濃縮中藥，傍晚及睡前分服。\n3. 睡眠節律微調：建議睡前 45 分鐘減少藍光暴露，配合耳穴壓豆按壓神門與心點。',
        en: '1. Dual-Target Acupuncture: Calming points (GV20, Yintang, Anmian, HT7, PC6) paired with GB20 and cervical Jiaji release.\n2. Herbal Formula: Yin-nourishing and Liver-softening granules timed for late afternoon and evening.\n3. Sleep Hygiene & Ear Seeds: Light exposure wind-down and Shenmen auricular acupressure.',
      },
      outcomeAndNote: {
        zh: '【臨床進度】首次針灸當晚即感肩頸鬆弛、深睡時間延長；第五週覆診時已可於 20 分鐘內自然入睡並一覺睡至天明，日間專注力與肩頸靈活度顯著改善。\n【醫囑】午後兩點後減少咖啡及濃茶攝取，工作每小時起身伸展胸椎。\n\n※ 醫療免責聲明：以上臨床病案僅作中醫辨證思路分享，個別體質及康復進度因人而異，實際診療須由註冊中醫師面診評估。',
        en: 'Outcome: Sleep depth and neck comfort improved from the very first session; by week 5, sleep latency dropped under 20 minutes with uninterrupted rest through morning.\nAdvice: Limit caffeine after 2 PM and perform hourly thoracic extensions.\n\n*Disclaimer: Case studies illustrate TCM clinical reasoning only. Individual recovery varies and requires an in-person consultation with a Registered CMP.*',
      },
    },
  },
];

export const CLINICAL_CASES = KNOWLEDGE_ENTRIES;

export const getCaseBySlug = (slug: string): KnowledgeEntry | undefined =>
  KNOWLEDGE_ENTRIES.find((c) => c.slug === slug || c.id === slug);

export const getEntryBySlug = getCaseBySlug;
