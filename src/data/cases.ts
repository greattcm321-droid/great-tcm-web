import { ClinicalCase } from '../types';

export const CLINICAL_CASES: ClinicalCase[] = [
  {
    id: 'case-tennis-elbow',
    slug: 'tennis-elbow-acupuncture-recovery',
    specialtyId: 'acupuncture-pain',
    doctorId: 'lau',
    title: {
      zh: '三個月頑固網球肘（肱骨外上髁炎）針灸理筋康復案',
      en: 'Three-Month Chronic Tennis Elbow (Lateral Epicondylitis) Acupuncture Recovery',
    },
    subtitle: {
      zh: '手肘外側提重物劇痛三個月，經筋膜針灸配合局部理筋後重拾日常活動',
      en: 'Painful gripping resolved through targeted tendon-releasing acupuncture and gentle forearm fascia work',
    },
    durationTag: {
      zh: '療程觀察：約 4 週（6 次覆診）',
      en: 'Course: ~4 Weeks (6 Visits)',
    },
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
  {
    id: 'case-adult-eczema',
    slug: 'adult-eczema-damp-heat-skin-care',
    specialtyId: 'allergy-dermatology',
    doctorId: 'lau',
    title: {
      zh: '反覆性成人濕疹伴夜間劇癢：健脾祛濕清熱調理案',
      en: 'Recurrent Adult Eczema with Nocturnal Pruritus: Spleen-Dampness & Heat Clearing',
    },
    subtitle: {
      zh: '擺脫反覆滲液與抓痕，從脾虛濕蘊、血熱風燥入手逐步穩定皮膚屏障',
      en: 'Calming flares and nightly itching by addressing internal spleen dampness and wind-heat',
    },
    durationTag: {
      zh: '療程觀察：約 8 週內服調理',
      en: 'Course: ~8 Weeks Herbal Care',
    },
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
  {
    id: 'case-gynecology-dysmenorrhea',
    slug: 'gynecology-cycle-regulation-dysmenorrhea',
    specialtyId: 'gynecology',
    doctorId: 'wong',
    title: {
      zh: '中度痛經伴月經週期延後：四期調週與暖宮疏肝案',
      en: 'Dysmenorrhea & Delayed Cycles: Four-Phase Cycle Regulation & Uterine Warming',
    },
    subtitle: {
      zh: '由每次須服止痛藥到週期準時無痛來潮，並為後續備孕打好氣血基礎',
      en: 'Transitioning from painkiller reliance to punctual, comfortable cycles ready for preconception',
    },
    durationTag: {
      zh: '療程觀察：3 個月經週期',
      en: 'Course: 3 Menstrual Cycles',
    },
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
  {
    id: 'case-insomnia-neck-tension',
    slug: 'stress-insomnia-cervical-tension-care',
    specialtyId: 'sleep-emotional',
    doctorId: 'wong',
    title: {
      zh: '高壓失眠淺睡伴頸肩僵硬：交通心腎與顱頸針灸案',
      en: 'Stress Insomnia & Cervical Tension: Heart-Kidney Harmonization & Cranio-Cervical Acupuncture',
    },
    subtitle: {
      zh: '改善凌晨三點易醒與思緒停不下來的困擾，同步釋放上背斜方肌緊繃',
      en: 'Resolving 3 AM awakenings and racing thoughts while releasing upper trapezius tension',
    },
    durationTag: {
      zh: '療程觀察：約 5 週（每週 1–2 次）',
      en: 'Course: ~5 Weeks (1–2x/Week)',
    },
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
];

export const getCaseBySlug = (slug: string): ClinicalCase | undefined =>
  CLINICAL_CASES.find((c) => c.slug === slug || c.id === slug);
