import { PatientReview } from '../types';

export const SEED_REVIEWS: PatientReview[] = [
  {
    id: 'seed-yangyang-tennis-elbow',
    publicAlias: '洋洋',
    rating: 5,
    doctorId: 'lau',
    doctorName: '劉毅聰 註冊中醫師',
    specialtyId: 'acupuncture-pain',
    specialtyName: '傷科針灸・痛症專門',
    content:
      '醫師好細心，醫術仲好好呀！醫好困擾咗我成三個月嘅網球手，十分推薦。而且診所幾靚，幾舒服。',
    timestamp: '2026-08-18',
    verifiedSource: 'seed',
  },
  {
    id: 'seed-miss-chan-gynecology',
    publicAlias: '陳小姐 (Rachel)',
    rating: 5,
    doctorId: 'wong',
    doctorName: '黃歷恒 註冊中醫師',
    specialtyId: 'gynecology',
    specialtyName: '婦科調理',
    content:
      '以前每次黎M第一日都要食止痛藥先返到工，跟黃醫師做咗三個週期中藥加艾灸調理之後，經痛已經減輕九成，週期亦準時返好多，醫師解釋得好清晰令人好安心。',
    timestamp: '2026-09-24',
    verifiedSource: 'seed',
  },
  {
    id: 'seed-mr-cheung-eczema',
    publicAlias: '張先生',
    rating: 5,
    doctorId: 'lau',
    doctorName: '劉毅聰 註冊中醫師',
    specialtyId: 'allergy-dermatology',
    specialtyName: '過敏與皮膚專科',
    content:
      '濕疹反覆兩年幾晚晚痕醒，劉醫師會逐樣飲食習慣同生活細節問得好仔細，配藥好溫和唔會令腸胃唔舒服，調理咗個幾月紅印退咗好多，終於可以一覺瞓天光。',
    timestamp: '2026-10-15',
    verifiedSource: 'seed',
  },
  {
    id: 'seed-ms-lam-sleep',
    publicAlias: '林太',
    rating: 5,
    doctorId: 'wong',
    doctorName: '黃歷恒 註冊中醫師',
    specialtyId: 'sleep-emotional',
    specialtyName: '睡眠與情志調理',
    content:
      '上環診所環境好寧靜乾淨，完全無傳統藥材舖既壓迫感。針灸鬆肩頸同改善淺睡好見效，醫師仲會教返屋企點按穴位同伸展，非常貼心。',
    timestamp: '2026-11-06',
    verifiedSource: 'seed',
  },
];
