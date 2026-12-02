import { Language } from '../types';

export const TRANSLATIONS: Record<
  Language,
  {
    nav: {
      about: string;
      services: string;
      cases: string;
      team: string;
      reviews: string;
      quiz: string;
      shop: string;
      bookCta: string;
      langToggle: string;
      menuOpen: string;
      menuClose: string;
    };
    status: {
      open: string;
      lunch: string;
      closed: string;
      whatsapp24h: string;
    };
    common: {
      readMore: string;
      bookNow: string;
      whatsappBook: string;
      viewAll: string;
      backToList: string;
      allFilter: string;
      attendingDoctor: string;
      relatedCases: string;
      learnMore: string;
      disclaimerShort: string;
    };
    home: {
      eyebrow: string;
      heroTitle: string;
      heroSubtitle: string;
      heroCtaPrimary: string;
      heroCtaSecondary: string;
      philosophyTitle: string;
      philosophyBody: string;
      specialtiesTitle: string;
      specialtiesSubtitle: string;
      casesTitle: string;
      casesSubtitle: string;
      teamTitle: string;
      teamSubtitle: string;
      reviewsTitle: string;
      reviewsSubtitle: string;
      quizShopTitle: string;
      quizShopDesc: string;
      quizBtn: string;
      shopBtn: string;
    };
    feedback: {
      pageTitle: string;
      pageSubtitle: string;
      stepAuthTitle: string;
      stepAuthDesc: string;
      demoAuthBtn: string;
      demoNotice: string;
      signedInAs: string;
      switchAccount: string;
      ratingLabel: string;
      doctorLabel: string;
      specialtyLabel: string;
      aliasLabel: string;
      aliasPlaceholder: string;
      contentLabel: string;
      contentPlaceholder: string;
      contentHelper: string;
      submitBtn: string;
      submittingBtn: string;
      successTitle: string;
      successSubtitle: string;
      copiedBanner: string;
      copyFailedBanner: string;
      copyAgainBtn: string;
      copiedDoneBtn: string;
      googleMapsCta: string;
      googleMapsStepGuide: string;
      errorRequired: string;
      errorSubmitFailed: string;
      demoSubmitNote: string;
      clinicOverall: string;
      generalConsultation: string;
    };
    reviews: {
      pageTitle: string;
      pageSubtitle: string;
      googleMapsBtn: string;
      filterByDoctor: string;
      filterBySpecialty: string;
      loadingSheet: string;
      sheetConnectedBadge: string;
      emptyFiltered: string;
    };
    footer: {
      tagline: string;
      quickLinks: string;
      clinicDetails: string;
      copyright: string;
      privacyNote: string;
    };
  }
> = {
  'zh-HK': {
    nav: {
      about: '關於杞子',
      services: '分科與療程',
      cases: '病案分享',
      team: '醫師團隊',
      reviews: '患者回饋',
      quiz: '體質分析',
      shop: '杞子商店',
      bookCta: '預約診症',
      langToggle: 'EN',
      menuOpen: '開啟選單',
      menuClose: '關閉選單',
    },
    status: {
      open: '現正應診中',
      lunch: '午休時段 (13:30–15:00)',
      closed: '今日應診已結束',
      whatsapp24h: 'WhatsApp 隨時接收預約查詢',
    },
    common: {
      readMore: '查看詳情',
      bookNow: '立即預約診症',
      whatsappBook: 'WhatsApp 預約',
      viewAll: '瀏覽全部',
      backToList: '返回列表',
      allFilter: '全部',
      attendingDoctor: '主診醫師',
      relatedCases: '相關臨床病案',
      learnMore: '了解更多',
      disclaimerShort:
        '醫療資訊僅供參考，個別病況及用藥須由香港註冊中醫師四診合參後面診評估。',
    },
    home: {
      eyebrow: '上環新街・香港註冊中醫診所',
      heroTitle: '杞子中醫 – 傳承古法，調和身心',
      heroSubtitle:
        '以「一人一方・精準辨證」為本，融合針灸、正骨理筋與濃縮中藥調理，為香港都市人度身訂造溫潤而治本的康復方案。',
      heroCtaPrimary: 'WhatsApp 預約診症',
      heroCtaSecondary: '3分鐘體質分析',
      philosophyTitle: '一人一方・如杞子般溫潤入微',
      philosophyBody:
        '杞子性平味甘，滋補而不燥滯。我們相信理想的中醫治療不單止消除表面疼痛或疹癢，更透過望聞問切找出體質失衡根源，以清雅安靜的上環診所空間，陪你重拾身體原有的自癒節律。',
      specialtiesTitle: '八大患者導向專科',
      specialtiesSubtitle:
        '從常見痛症針灸、濕疹皮膚、婦科備孕到高壓睡眠調理，按你的不適徵狀對應臨床方案與真實病案。',
      casesTitle: '精選臨床病案分享',
      casesSubtitle: '真實記錄中醫辨證思路、針藥治療細節與患者康復進度。',
      teamTitle: '香港註冊中醫師團隊',
      teamSubtitle: '香港大學中醫學院出身，具備臨床經驗與細心耐性的一對一診療。',
      reviewsTitle: '患者真實回饋與口碑',
      reviewsSubtitle: '感謝每一位前來診所的患者信任與真實分享。',
      quizShopTitle: '未確定自己屬於哪種體質？',
      quizShopDesc:
        '花 3 分鐘完成體質分析問卷，即時獲取個人化飲食建議及專屬「杞子商店」養生茶飲配搭。',
      quizBtn: '開始體質分析',
      shopBtn: '探索杞子商店',
    },
    feedback: {
      pageTitle: '診症體驗與就診回饋',
      pageSubtitle:
        '多謝你抽空分享對杞子中醫診所的意見。你的真實感想能幫助更多受同樣症狀困擾的人找到合適方向。',
      stepAuthTitle: '步驟 1：Google 帳戶驗證（防止機械人刷評）',
      stepAuthDesc:
        '為確保每則評價來自真實訪客，請先登入 Google 帳戶。你的電郵僅供內部核實，絕不會公開顯示。',
      demoAuthBtn: 'Demo Sign-In (Local Preview) / 本地預覽模擬登入',
      demoNotice:
        '目前處於本地預覽模式（未設定 VITE_GOOGLE_CLIENT_ID），生產環境將顯示官方 Sign in with Google 按鈕。',
      signedInAs: '已驗證帳戶',
      switchAccount: '切換帳戶',
      ratingLabel: '整體就診滿意度',
      doctorLabel: '主診中醫師',
      specialtyLabel: '就診分科／調理項目',
      aliasLabel: '公開顯示稱呼（保護個人私隱）',
      aliasPlaceholder: '例如：陳小姐、洋洋、Mr. Wong',
      contentLabel: '你的治療感受與診所體驗',
      contentPlaceholder:
        '歡迎分享是次調理的主要症狀、醫師問診細心度、針藥後改善情況或診所環境感受⋯⋯',
      contentHelper:
        '送出時系統會自動為你複製文字，方便你順道於 Google Maps 一鍵貼上留念！',
      submitBtn: '送出回饋並自動複製文字',
      submittingBtn: '正在提交回饋⋯⋯',
      successTitle: '感謝回饋！你的評價已自動複製到剪貼簿',
      successSubtitle:
        '我們已收到你的寶貴意見並會交由診所團隊審閱。若方便的話，誠邀你花 3 秒於 Google Maps 貼上剛才的感想，支持我們做得更好：',
      copiedBanner: '已成功自動複製到剪貼簿！直接前往 Google Maps 貼上即可。',
      copyFailedBanner:
        '你的瀏覽器限制了自動複製，請點擊下方「再次複製文字」按鈕。',
      copyAgainBtn: '再次複製文字',
      copiedDoneBtn: '已複製到剪貼簿 ✓',
      googleMapsCta: '一鍵前往 Google Maps 貼上評價（只需 3 秒）',
      googleMapsStepGuide:
        '步驟提示：點擊按鈕打開 Google Maps → 點選「撰寫評論」及星級 → 長按輸入框選擇「貼上」即可完成。',
      errorRequired: '請填寫公開稱呼並輸入至少 6 個字的回饋內容。',
      errorSubmitFailed: '提交過程出現網絡異常，請檢查連線後再試。',
      demoSubmitNote:
        '（預覽提示：未設定 VITE_GAS_WEBAPP_URL，目前為本地模擬提交，實際文字仍已自動複製到剪貼簿。）',
      clinicOverall: '診所整體體驗',
      generalConsultation: '一般綜合調理',
    },
    reviews: {
      pageTitle: '患者回饋與口碑牆',
      pageSubtitle:
        '每一則回饋均經實名電郵核實並隱藏個人私隱資料後展示，記錄治療路上真實的改變。',
      googleMapsBtn: '瀏覽 Google Maps 全部真實評價',
      filterByDoctor: '按醫師篩選',
      filterBySpecialty: '按分科篩選',
      loadingSheet: '正在同步最新經審核的患者回饋⋯⋯',
      sheetConnectedBadge: '已連結實時審核資料庫',
      emptyFiltered: '暫無符合此篩選條件的回饋紀錄，歡迎查看全部評價。',
    },
    footer: {
      tagline: '上環註冊中醫診所・傳承古法，調和身心',
      quickLinks: '診所導覽',
      clinicDetails: '診所資訊與預約',
      copyright: '© 2026 杞子中醫診所 Great TCM 版權所有。',
      privacyNote:
        '患者個人私隱受嚴格保護；網站所載之病案及養生資訊僅供參考，不構成個別醫療診斷。',
    },
  },
  'en-US': {
    nav: {
      about: 'About Us',
      services: 'Specialties',
      cases: 'Case Studies',
      team: 'Practitioners',
      reviews: 'Reviews',
      quiz: 'Body Quiz',
      shop: 'Goji Shop',
      bookCta: 'Book Visit',
      langToggle: '繁中',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
    },
    status: {
      open: 'Open Now',
      lunch: 'Lunch Break (13:30–15:00)',
      closed: 'Closed Now',
      whatsapp24h: '24/7 WhatsApp Booking Available',
    },
    common: {
      readMore: 'View Details',
      bookNow: 'Book Consultation',
      whatsappBook: 'Book via WhatsApp',
      viewAll: 'View All',
      backToList: 'Back to List',
      allFilter: 'All',
      attendingDoctor: 'Attending CMP',
      relatedCases: 'Related Cases',
      learnMore: 'Learn More',
      disclaimerShort:
        'Health content is for educational reference only; individualized prescriptions require an in-person Registered CMP assessment.',
    },
    home: {
      eyebrow: 'Sheung Wan, Hong Kong・Registered TCM Clinic',
      heroTitle: 'Great TCM – Classical Wisdom, Modern Balance',
      heroSubtitle:
        'Rooted in individualized pattern differentiation ("One Patient, One Formula"), integrating acupuncture, structural tuina, and concentrated herbs in a calm Sheung Wan sanctuary.',
      heroCtaPrimary: 'Book via WhatsApp',
      heroCtaSecondary: '3-Min Body Constitution Quiz',
      philosophyTitle: 'Individualized Care・Gentle Yet Decisive',
      philosophyBody:
        'Named after the humble Goji berry—nourishing without harshness—Great TCM looks beyond temporary symptom relief to identify root imbalances through Four-Examination diagnostics.',
      specialtiesTitle: '8 Patient-Centric Specialties',
      specialtiesSubtitle:
        'Locate your symptoms across our clinical specialties and explore matching cases and practitioner focus.',
      casesTitle: 'Clinical Case Studies',
      casesSubtitle:
        'Transparent documentation of TCM diagnostics, treatment methods, and measurable progress.',
      teamTitle: 'Registered Practitioners',
      teamSubtitle:
        'HKU-trained Registered Chinese Medicine Practitioners offering unhurried, attentive 1-on-1 consultations.',
      reviewsTitle: 'Patient Feedback & Stories',
      reviewsSubtitle:
        'Verified words from patients who trusted us along their recovery journey.',
      quizShopTitle: 'Not sure which constitution fits you best?',
      quizShopDesc:
        'Take our 3-minute Body Constitution Quiz for tailored dietary guidance and matching herbal tea blends from Goji Shop.',
      quizBtn: 'Start Body Quiz',
      shopBtn: 'Browse Goji Shop',
    },
    feedback: {
      pageTitle: 'Share Your Clinic Experience',
      pageSubtitle:
        'Thank you for taking a moment to share how your treatment went—your story helps others navigating similar symptoms.',
      stepAuthTitle: 'Step 1: Verify via Google Sign-In',
      stepAuthDesc:
        'Sign in with Google to verify genuine visits. Your email is used strictly for private clinic moderation and never displayed publicly.',
      demoAuthBtn: 'Demo Sign-In (Local Preview)',
      demoNotice:
        'Local preview mode (VITE_GOOGLE_CLIENT_ID not set). Production renders the official Sign in with Google button.',
      signedInAs: 'Verified as',
      switchAccount: 'Switch Account',
      ratingLabel: 'Overall Experience Rating',
      doctorLabel: 'Attending Practitioner',
      specialtyLabel: 'Specialty / Focus Area',
      aliasLabel: 'Public Display Alias (Privacy Protected)',
      aliasPlaceholder: 'e.g., Ms. Chan, Owen, Yang',
      contentLabel: 'Your Feedback & Treatment Experience',
      contentPlaceholder:
        'Feel free to share what symptoms brought you in, how the consultation felt, and your progress after acupuncture or herbs...',
      contentHelper:
        'On submit, your text is automatically copied so you can paste it onto Google Maps in seconds.',
      submitBtn: 'Submit & Copy Text',
      submittingBtn: 'Submitting Feedback...',
      successTitle: 'Thank You! Your review has been copied to your clipboard',
      successSubtitle:
        'Our clinic team has received your feedback for review. If you have 3 seconds, tap below to paste your review directly onto Google Maps:',
      copiedBanner: 'Copied to clipboard! Ready to paste on Google Maps.',
      copyFailedBanner:
        'Your browser blocked auto-copy—tap "Copy Text Again" below before opening Maps.',
      copyAgainBtn: 'Copy Text Again',
      copiedDoneBtn: 'Copied to Clipboard ✓',
      googleMapsCta: 'Open Google Maps & Paste Review (3 Sec)',
      googleMapsStepGuide:
        'Tip: Tap above to open Google Maps → Click "Write a review" & pick stars → Long-press & Paste.',
      errorRequired: 'Please enter a display alias and at least 6 characters of feedback.',
      errorSubmitFailed: 'Network error while submitting. Please check connection and try again.',
      demoSubmitNote:
        '(Preview note: VITE_GAS_WEBAPP_URL is unset, so submission was simulated locally—clipboard auto-copy still ran.)',
      clinicOverall: 'Overall Clinic Experience',
      generalConsultation: 'General Consultation',
    },
    reviews: {
      pageTitle: 'Patient Reviews Wall',
      pageSubtitle:
        'Every displayed review is verified and moderated for privacy before publication.',
      googleMapsBtn: 'View All Reviews on Google Maps',
      filterByDoctor: 'Filter by Practitioner',
      filterBySpecialty: 'Filter by Specialty',
      loadingSheet: 'Syncing latest approved reviews...',
      sheetConnectedBadge: 'Live Moderated Sheet Connected',
      emptyFiltered: 'No reviews match this filter yet—try selecting All.',
    },
    footer: {
      tagline: 'Sheung Wan Registered TCM Clinic・Classical Wisdom, Modern Balance',
      quickLinks: 'Explore',
      clinicDetails: 'Visit & Booking',
      copyright: '© 2026 Great TCM Clinic (杞子中醫診所). All rights reserved.',
      privacyNote:
        'Patient confidentiality is strictly upheld. Case studies and articles are educational and do not substitute an in-person diagnosis.',
    },
  },
};
