import { Doctor } from '../types';

export const DOCTORS: Doctor[] = [
  {
    id: 'lau',
    name: {
      zh: '劉毅聰 註冊中醫師',
      en: 'Dr. Lau Ngai Chung, Registered CMP',
    },
    title: {
      zh: '創辦人及主診註冊中醫師',
      en: 'Founder & Lead Registered Chinese Medicine Practitioner',
    },
    registration: {
      zh: '香港中醫藥管理委員會註冊中醫師（全科）｜註冊編號：009906',
      en: 'Registered CMP (General Practice), CMCHK | Reg. No.: 009906',
    },
    regNumber: '009906',
    education: [
      {
        zh: '香港大學中醫學學士 (BChinMed HKU)',
        en: 'Bachelor of Chinese Medicine, The University of Hong Kong (BChinMed HKU)',
      },
      {
        zh: '中醫學深造證書（腫瘤學）',
        en: 'Postgraduate Certificate in Chinese Medicine (Oncology)',
      },
    ],
    specialties: [
      { zh: '痛症針灸與筋膜鬆解', en: 'Acupuncture & Pain Management' },
      { zh: '皮膚科（濕疹／暗瘡／蕁麻疹／敏感）', en: 'Dermatology (Eczema, Acne, Urticaria)' },
      { zh: '久咳及呼吸道敏感調理', en: 'Chronic Cough & Respiratory Care' },
      { zh: '都市亞健康與腸胃調理', en: 'Urban Sub-health & Digestive Care' },
      { zh: '腫瘤科及癌症術後中醫調養', en: 'Oncology Support & Post-Op Recovery' },
      { zh: '男科體質及精力調理', en: 'Men’s Health & Vitality' },
    ],
    specialtyIds: [
      'acupuncture-pain',
      'allergy-dermatology',
      'gastrointestinal',
      'pediatrics',
      'internal-andrology-oncology',
      'endocrine-metabolism',
      'cardiovascular',
    ],
    philosophy: {
      zh: '「辨證須細緻入微，用藥如杞子般溫潤而有力，助患者在不傷正氣的前提下穩步康復。」',
      en: '“Precise pattern differentiation paired with gentle yet decisive treatment restores balance without depleting vital Qi.”',
    },
    bio: {
      zh: '畢業於香港大學中醫藥學院並進修中醫腫瘤學。臨床著重「筋脈與臟腑同調」，擅長結合針灸解結與濃縮中藥處方，處理頑固痛症（如網球肘、肩頸勞損）、反覆皮膚濕疹及手術後體質重建。',
      en: 'Trained at HKU School of Chinese Medicine with postgraduate focus in TCM Oncology. Dr. Lau combines targeted acupuncture with customized herbal formulas for stubborn musculoskeletal pain, recurrent eczema, respiratory allergies, and post-treatment recovery.',
    },
    accentColor: 'ink',
  },
  {
    id: 'wong',
    name: {
      zh: '黃歷恒 註冊中醫師',
      en: 'Dr. Wong Lik Hang, Registered CMP',
    },
    title: {
      zh: '駐診註冊中醫師',
      en: 'Resident Registered Chinese Medicine Practitioner',
    },
    registration: {
      zh: '香港中醫藥管理委員會註冊中醫師（全科）',
      en: 'Registered CMP (General Practice), CMCHK',
    },
    education: [
      {
        zh: '香港大學中醫學學士 (BChinMed HKU)',
        en: 'Bachelor of Chinese Medicine, The University of Hong Kong (BChinMed HKU)',
      },
      {
        zh: '香港大學中醫碩士生（婦科學）',
        en: 'Master Candidate in Chinese Medicine (Gynecology), HKU',
      },
    ],
    specialties: [
      { zh: '骨傷痛症科與正骨理筋', en: 'Orthopedic Pain & Structural Tuina' },
      { zh: '脊柱側彎與姿勢勞損調理', en: 'Scoliosis & Postural Alignment' },
      { zh: '頸椎病及腰背坐骨神經痛', en: 'Cervical & Lumbar Sciatica Care' },
      { zh: '婦科週期調理（月經不調／痛經／多囊）', en: 'Gynecology (Cycle, Dysmenorrhea, PCOS)' },
      { zh: '男女備孕及 IVF/IUI 配合調理', en: 'Fertility & IVF/IUI Support' },
      { zh: '情志睡眠科（失眠／焦慮壓力）', en: 'Sleep & Emotional Balance' },
    ],
    specialtyIds: [
      'acupuncture-pain',
      'gynecology',
      'fertility',
      'sleep-emotional',
      'gastrointestinal',
      'endocrine-metabolism',
      'cardiovascular',
    ],
    philosophy: {
      zh: '「治病求本，無論筋骨錯縫或氣血失衡，皆從結構與週期節律着手，陪你走過康復每一步。」',
      en: '“Whether treating structural misalignment or hormonal disharmony, lasting recovery begins by restoring natural rhythm and root balance.”',
    },
    bio: {
      zh: '畢業於香港大學中醫學全科，現深造中醫婦科學碩士。同時精研骨傷正骨理筋與婦科週期調養，細心聆聽患者生活節奏，為備孕夫婦、經痛困擾女性及長期受頸腰痛、失眠困擾之都市人訂立階段性方案。',
      en: 'A HKU BChinMed graduate currently pursuing an HKU Master’s in TCM Gynecology. Dr. Wong integrates gentle structural alignment with cycle-based herbal and acupuncture protocols for pain relief, fertility preparation, and stress-related insomnia.',
    },
    accentColor: 'ochre',
  },
];

export const getDoctorById = (id: string): Doctor | undefined =>
  DOCTORS.find((doc) => doc.id === id);
