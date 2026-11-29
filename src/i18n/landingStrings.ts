import type { SupportedLanguage } from './translations';

export interface LandingCopy {
  nav: {
    home: string;
    foodAnalysis: string;
    howItWorks: string;
    features: string;
    aboutUs: string;
    contact: string;
    menuLabel: string;
  };
  hero: {
    headline: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    capabilityLine: string;
    visualCaption: string;
    activePreviewLabel: string;
  };
  howItWorks: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: {
      number: string;
      title: string;
      description: string;
    }[];
  };
  features: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: {
      id: 'scanner' | 'pantry' | 'insights' | 'assistant' | 'barcode' | 'offline';
      title: string;
      description: string;
      actionLabel: string;
    }[];
  };
  whyUs: {
    eyebrow: string;
    title: string;
    subtitle: string;
    pillars: {
      title: string;
      description: string;
    }[];
    honestTitle: string;
    honestDescription: string;
    sessionItemsLabel: string;
    enginesLabel: string;
    enginesValue: string;
    languagesLabel: string;
    languagesValue: string;
  };
  categories: {
    eyebrow: string;
    title: string;
    subtitle: string;
    scanBtn: string;
    items: {
      id: string;
      title: string;
      examples: string;
      image: string;
      mode: 'photo' | 'barcode';
    }[];
  };
  faq: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: {
      q: string;
      a: string;
    }[];
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    nameLabel: string;
    emailLabel: string;
    messageLabel: string;
    namePlaceholder: string;
    emailPlaceholder: string;
    messagePlaceholder: string;
    submitBtn: string;
    sentMsg: string;
    invalidEmailMsg: string;
    emptyMsgError: string;
    openInboxBtn: string;
  };
  footer: {
    brandDescription: string;
    navTitle: string;
    resourcesTitle: string;
    copyright: string;
    faqLink: string;
    contactLink: string;
  };
  scannerWorkspace: {
    dropzoneTitle: string;
    dropzoneHint: string;
    dropzoneBrowse: string;
    dropzoneCamera: string;
    workspaceLabel: string;
  };
}

const EN_LANDING: LandingCopy = {
  nav: {
    home: 'Home',
    foodAnalysis: 'Food Analysis',
    howItWorks: 'How It Works',
    features: 'Features',
    aboutUs: 'About Us',
    contact: 'Contact',
    menuLabel: 'Toggle navigation menu',
  },
  hero: {
    headline: 'Know Your Food. Protect Your Health.',
    subtitle: 'AI-powered food quality analysis that helps you make smarter and safer food choices.',
    primaryCta: 'Analyze Food',
    secondaryCta: 'Explore Features',
    capabilityLine: 'Visual Quality Screening · Offline Pantry Cache · Open Food Facts Barcodes · 6 Languages',
    visualCaption: 'Live optical surface inspection & calibrated freshness assessment',
    activePreviewLabel: 'Active Specimen Preview',
  },
  howItWorks: {
    eyebrow: 'Workflow',
    title: 'How It Works',
    subtitle: 'Three straightforward steps from kitchen counter photo to clear freshness and storage guidance.',
    steps: [
      {
        number: '01',
        title: 'Upload food image.',
        description:
          'Drag and drop a photo, browse your gallery, or snap directly from your device camera with optional cropping and automatic EXIF metadata removal.',
      },
      {
        number: '02',
        title: 'AI analyzes the image.',
        description:
          'Your compressed photo is inspected by Gemini Vision AI with explicit confidence calibration and honest Inconclusive safeguards when lighting is poor.',
      },
      {
        number: '03',
        title: 'View the analysis results.',
        description:
          'Review food identification, freshness score, visible defect signals, calibrated confidence, storage advice, and 7-day shelf-life projections.',
      },
    ],
  },
  features: {
    eyebrow: 'Platform Capabilities',
    title: 'Key Features Built for Everyday Decisions',
    subtitle: 'Every feature below runs live inside your workspace with zero subscription fees.',
    items: [
      {
        id: 'scanner',
        title: 'AI Food Recognition',
        description:
          'Identifies fruits, vegetables, bakery loaves, greens, and everyday ingredients from photos or packaged barcodes.',
        actionLabel: 'Open Food Scanner',
      },
      {
        id: 'offline',
        title: 'Food Quality Assessment',
        description:
          'Flags visible surface bruising, oxidation discoloration, dehydration, and mold-like texture patterns with transparent confidence scores.',
        actionLabel: 'Check Visible Quality',
      },
      {
        id: 'insights',
        title: 'Freshness Insights',
        description:
          'Compares refrigerated versus room-temperature shelf life across 7 days, tracks pantry trends, and generates printable PDF quality reports.',
        actionLabel: 'View Freshness Insights',
      },
      {
        id: 'pantry',
        title: 'Smart Recommendations',
        description:
          'Tailors storage advice to your exact fridge or countertop setup, suggests rescue recipes for aging items, and checks live FDA food recalls.',
        actionLabel: 'Open Smart Pantry',
      },
      {
        id: 'barcode',
        title: 'Easy-to-Use Interface',
        description:
          'Clean 6-language interface with audio voice readout, responsive mobile layout, and instant Light or Deep Forest Dark mode.',
        actionLabel: 'Try Barcode Lookup',
      },
      {
        id: 'assistant',
        title: 'Fast Analysis',
        description:
          '640px offscreen canvas compression, SHA-256 instant repeat caching, and structured cloud visual screening deliver rapid results.',
        actionLabel: 'Open Food Helper',
      },
    ],
  },
  whyUs: {
    eyebrow: 'About Us & Transparency',
    title: 'Why Choose Us?',
    subtitle:
      'Designed with scientific honesty: clear visual quality screening, open public nutrition data, and zero hidden costs.',
    pillars: [
      {
        title: 'Transparent Cloud & Offline Architecture',
        description:
          'Pairs Gemini Vision visual checks with offline IndexedDB pantry caching so saved inventory, storage guides, and scan history stay available anywhere.',
      },
      {
        title: 'Open Public Barcode Data',
        description:
          'Integrates directly with Open Food Facts to surface real ingredients, allergens, Nutri-Score, and additives from packaged food barcodes.',
      },
      {
        title: 'Privacy & Speed First',
        description:
          'Photos are resized locally before inspection, EXIF location tags are stripped on-device, and pantry storage works in IndexedDB or Firestore.',
      },
    ],
    honestTitle: 'Clear Distinction: Visual Screening vs. Lab Testing',
    honestDescription:
      'Camera images and AI models identify visible surface clues such as bruising, wilting, and surface mold. When confidence is low, we explicitly mark results Inconclusive—visual analysis never replaces microbiological or chemical food safety testing.',
    sessionItemsLabel: 'Tracked Pantry Items',
    enginesLabel: 'Analysis Engines',
    enginesValue: 'Gemini Vision + Offline Cache',
    languagesLabel: 'Supported Languages',
    languagesValue: '6 Languages + Voice',
  },
  categories: {
    eyebrow: 'Coverage',
    title: 'Supported Food Categories',
    subtitle: 'Inspect fresh whole produce visually or scan packaged grocery barcodes.',
    scanBtn: 'Inspect Category',
    items: [
      {
        id: 'fruits',
        title: 'Fresh Fruits & Berries',
        examples: 'Avocados, strawberries, mangoes, citrus, apples, bananas',
        image: '/src/assets/images/cat_fresh_fruits_1795682469756.jpg',
        mode: 'photo',
      },
      {
        id: 'vegetables',
        title: 'Leafy Greens & Vegetables',
        examples: 'Spinach, kale, tomatoes, broccoli, bell peppers, herbs',
        image: '/src/assets/images/cat_leafy_vegetables_1795682470330.jpg',
        mode: 'photo',
      },
      {
        id: 'bakery',
        title: 'Bakery & Dairy Staples',
        examples: 'Sourdough loaves, sliced bread, cheese, eggs, cultured dairy',
        image: '/src/assets/images/cat_dairy_bakery_1795682470681.jpg',
        mode: 'photo',
      },
      {
        id: 'packaged',
        title: 'Packaged & Pantry Goods',
        examples: 'Grains, snacks, cereals, beverages via Open Food Facts barcodes',
        image: '/src/assets/images/cat_packaged_pantry_1795682471406.jpg',
        mode: 'barcode',
      },
    ],
  },
  faq: {
    eyebrow: 'Questions & Answers',
    title: 'Frequently Asked Questions',
    subtitle: 'Honest details about how Food Quality Identifier works and what its results mean.',
    items: [
      {
        q: 'Can an AI photo prove that food is 100% microbiologically safe?',
        a: 'No. Visual AI screens surface appearance—such as discoloration, softness cues, bruising, and visible mold—to help you spot warning signs. Invisible pathogens or toxins cannot be detected from a photograph; when in doubt, always discard questionable food.',
      },
      {
        q: 'What happens if the cloud AI service is unavailable or offline?',
        a: 'When offline, your saved pantry items, expiry calendar, offline food safety guides, and scan history remain accessible locally in IndexedDB, while Cloud Vision scanning resumes once connectivity returns.',
      },
      {
        q: 'How does the barcode scanner identify packaged food?',
        a: 'It decodes compatible EAN/UPC/QR barcodes using your camera or uploaded package photo and fetches available product details—including ingredients, allergens, Nutri-Score, and NOVA processing group—from public Open Food Facts catalogs.',
      },
      {
        q: 'Are my uploaded food photos private?',
        a: 'Yes. Before inspection, images are resized to 640px on an offscreen canvas in your browser, which strips camera EXIF metadata and GPS location tags automatically.',
      },
      {
        q: 'What happens when the model is unsure about a blurry or poorly lit photo?',
        a: 'When confidence falls below threshold or image clarity is insufficient, the dashboard flags the scan as Inconclusive and prompts you to retake or crop a clearer photo instead of guessing.',
      },
      {
        q: 'Can I save my scanned foods and track spoilage over time?',
        a: 'Yes. Sign in with Google or continue locally as a guest to track items in your Smart Pantry, monitor expiry alerts, and generate cooking rescue ideas for items nearing expiry.',
      },
    ],
  },
  contact: {
    eyebrow: 'Contact & Support',
    title: 'Questions, Feedback, or Quality Reports?',
    subtitle: 'Send a note directly to the Food Quality Identifier team or open the live Assistant & Team Inbox.',
    nameLabel: 'Your Name',
    emailLabel: 'Email Address',
    messageLabel: 'How can we help?',
    namePlaceholder: 'Alex Rivera',
    emailPlaceholder: 'you@example.com',
    messagePlaceholder: 'Tell us about your food scanning workflow or share feedback...',
    submitBtn: 'Send Message',
    sentMsg: 'Message received. Thank you for helping us improve Food Quality Identifier.',
    invalidEmailMsg: 'Please enter a valid email address.',
    emptyMsgError: 'Please enter a short message before sending.',
    openInboxBtn: 'Open Assistant & Team Inbox',
  },
  footer: {
    brandDescription:
      'AI-powered food quality analysis platform combining optical surface screening, Open Food Facts barcodes, timezone-aware expiry alerts, and smart pantry management.',
    navTitle: 'Platform',
    resourcesTitle: 'Transparency & Legal',
    copyright: 'Food Quality Identifier. Built for transparent, zero-cost food quality awareness.',
    faqLink: 'FAQ',
    contactLink: 'Contact',
  },
  scannerWorkspace: {
    dropzoneTitle: 'Drop a food photo here to inspect',
    dropzoneHint: 'Supports JPG, PNG, WebP · Auto-cropped & EXIF stripped on device',
    dropzoneBrowse: 'Choose Image',
    dropzoneCamera: 'Use Camera',
    workspaceLabel: 'Live Analysis Workspace',
  },
};

export const LANDING_STRINGS: Record<SupportedLanguage, LandingCopy> = {
  en: EN_LANDING,
  hi: {
    nav: {
      home: 'होम',
      foodAnalysis: 'फ़ूड विश्लेषण',
      howItWorks: 'यह कैसे काम करता है',
      features: 'विशेषताएँ',
      aboutUs: 'हमारे बारे में',
      contact: 'संपर्क',
      menuLabel: 'नेविगेशन मेनू खोलें',
    },
    hero: {
      headline: 'अपने भोजन को जानें। अपने स्वास्थ्य की रक्षा करें।',
      subtitle: 'AI-आधारित भोजन गुणवत्ता विश्लेषण जो आपको अधिक समझदार और सुरक्षित विकल्प चुनने में मदद करता है।',
      primaryCta: 'भोजन जांचें',
      secondaryCta: 'सुविधाएँ देखें',
      capabilityLine: 'दृश्य गुणवत्ता जांच · ऑफ़लाइन पेंट्री कैश · Open Food Facts बारकोड · 6 भाषाएँ',
      visualCaption: 'लाइव ऑप्टिकल सतह निरीक्षण और ताज़गी मूल्यांकन',
      activePreviewLabel: 'सक्रिय नमूना पूर्वावलोकन',
    },
    howItWorks: {
      eyebrow: 'कार्यप्रणाली',
      title: 'यह कैसे काम करता है',
      subtitle: 'रसोई काउंटर की फ़ोटो से स्पष्ट ताज़गी और भंडारण सलाह तक तीन आसान चरण।',
      steps: [
        {
          number: '01',
          title: 'भोजन की फ़ोटो अपलोड करें',
          description: 'फ़ोटो खींचें, गैलरी से चुनें या क्रॉप करें; कैमरा EXIF और GPS डेटा डिवाइस पर ही हटा दिया जाता है।',
        },
        {
          number: '02',
          title: 'AI फ़ोटो का विश्लेषण करता है',
          description: 'आपकी संपीड़ित फ़ोटो Gemini Vision AI द्वारा स्पष्ट विश्वास स्कोर और अस्पष्टता सुरक्षा जांच के साथ परखी जाती है।',
        },
        {
          number: '03',
          title: 'विश्लेषण परिणाम देखें',
          description: 'भोजन पहचान, ताज़गी स्कोर, दृश्य दोष संकेत, स्टोरेज सलाह और 7-दिन का शेल्फ-लाइफ़ अनुमान देखें।',
        },
      ],
    },
    features: {
      eyebrow: 'प्लेटफ़ॉर्म क्षमताएँ',
      title: 'रोज़मर्रा के निर्णयों के लिए प्रमुख विशेषताएँ',
      subtitle: 'नीचे दी गई हर सुविधा बिना किसी सदस्यता शुल्क के आपके कार्यक्षेत्र में काम करती है।',
      items: [
        {
          id: 'scanner',
          title: 'AI भोजन पहचान',
          description: 'फ़ोटो या पैकेट बारकोड से फल, सब्ज़ियाँ, ब्रेड, साग और रोज़मर्रा की सामग्री की पहचान करता है।',
          actionLabel: 'फ़ूड स्कैनर खोलें',
        },
        {
          id: 'offline',
          title: 'भोजन गुणवत्ता मूल्यांकन',
          description: 'पारदर्शी विश्वास स्कोर के साथ सतह पर चोट, भूरापन, सूखापन और फफूंदी जैसे संकेतों को दिखाता है।',
          actionLabel: 'दृश्य गुणवत्ता जांचें',
        },
        {
          id: 'insights',
          title: 'ताज़गी अंतर्दृष्टि',
          description: '7 दिनों में फ्रिज बनाम कमरे के तापमान की तुलना करता है, रुझान दिखाता है और PDF रिपोर्ट बनाता है।',
          actionLabel: 'ताज़गी अंतर्दृष्टि देखें',
        },
        {
          id: 'pantry',
          title: 'स्मार्ट सिफ़ारिशें',
          description: 'आपके फ्रिज या काउंटर के अनुसार भंडारण सलाह देता है, रेस्क्यू रेसिपी सुझाता है और FDA रिकॉल जांचता है।',
          actionLabel: 'स्मार्ट पेंट्री खोलें',
        },
        {
          id: 'barcode',
          title: 'सरल और सहज इंटरफ़ेस',
          description: 'वॉइस ऑडियो रीडआउट, रिस्पॉन्सिव मोबाइल लेआउट और लाइट व डार्क मोड के साथ 6-भाषा इंटरफ़ेस।',
          actionLabel: 'बारकोड खोज आज़माएँ',
        },
        {
          id: 'assistant',
          title: 'तेज़ विश्लेषण',
          description: '640px स्थानीय कैनवास संपीड़न, SHA-256 तुरंत रिपीट कैश और संरचित विज़न जांच से तेज़ परिणाम।',
          actionLabel: 'फ़ूड सहायक खोलें',
        },
      ],
    },
    whyUs: {
      eyebrow: 'हमारे बारे में और पारदर्शिता',
      title: 'हमें क्यों चुनें?',
      subtitle: 'वैज्ञानिक ईमानदारी के साथ डिज़ाइन किया गया: स्पष्ट दृश्य जांच, खुला पोषण डेटा और शून्य छिपी लागत।',
      pillars: [
        {
          title: 'पारदर्शी क्लाउड और ऑफ़लाइन संरचना',
          description: 'Gemini Vision जांच के साथ ऑफ़लाइन IndexedDB पेंट्री कैश जोड़ता है ताकि सेव की गई सूची हर जगह उपलब्ध रहे।',
        },
        {
          title: 'खुला सार्वजनिक बारकोड डेटा',
          description: 'पैकेट वाले खाद्य पदार्थों के बारकोड से सामग्री, एलर्जी, Nutri-Score और एडिटिव्स देखने के लिए Open Food Facts से जुड़ता है।',
        },
        {
          title: 'गोपनीयता और गति सर्वोपरि',
          description: 'जांच से पहले फ़ोटो डिवाइस पर ही रीसाइज़ होती है, EXIF स्थान टैग हटा दिए जाते हैं और पेंट्री डेटा सुरक्षित रहता है।',
        },
      ],
      honestTitle: 'स्पष्ट अंतर: दृश्य जांच बनाम लैब परीक्षण',
      honestDescription:
        'कैमरे की तस्वीरें और AI मॉडल केवल चोट, मुरझाना और बाहरी फफूंदी जैसे दृश्य संकेत दिखाते हैं। कम विश्वास होने पर परिणाम को स्पष्ट रूप से अस्पष्ट (Inconclusive) बताया जाता है — यह कभी भी सूक्ष्मजीव या रासायनिक लैब परीक्षण की जगह नहीं लेता।',
      sessionItemsLabel: 'ट्रैक किए गए पेंट्री आइटम',
      enginesLabel: 'विश्लेषण इंजन',
      enginesValue: 'Gemini Vision + ऑफ़लाइन कैश',
      languagesLabel: 'समर्थित भाषाएँ',
      languagesValue: '6 भाषाएँ + वॉइस',
    },
    categories: {
      eyebrow: 'श्रेणी कवरेज',
      title: 'समर्थित खाद्य श्रेणियाँ',
      subtitle: 'ताज़ा उपज को दृश्य रूप से जांचें या पैकेट किराने के बारकोड स्कैन करें।',
      scanBtn: 'श्रेणी जांचें',
      items: [
        {
          id: 'fruits',
          title: 'ताज़े फल और बेरी',
          examples: 'एवोकाडो, स्ट्रॉबेरी, आम, संतरा, सेब, केला',
          image: '/src/assets/images/cat_fresh_fruits_1795682469756.jpg',
          mode: 'photo',
        },
        {
          id: 'vegetables',
          title: 'पत्तेदार साग और सब्ज़ियाँ',
          examples: 'पालक, केल, टमाटर, ब्रोकली, शिमला मिर्च, धनिया',
          image: '/src/assets/images/cat_leafy_vegetables_1795682470330.jpg',
          mode: 'photo',
        },
        {
          id: 'bakery',
          title: 'बेकरी और डेयरी उत्पाद',
          examples: 'ब्रेड लोफ़, स्लाइस्ड ब्रेड, पनीर, अंडे, दही',
          image: '/src/assets/images/cat_dairy_bakery_1795682470681.jpg',
          mode: 'photo',
        },
        {
          id: 'packaged',
          title: 'पैकेट और पेंट्री सामान',
          examples: 'Open Food Facts बारकोड से अनाज, स्नैक्स, सीरियल, पेय',
          image: '/src/assets/images/cat_packaged_pantry_1795682471406.jpg',
          mode: 'barcode',
        },
      ],
    },
    faq: {
      eyebrow: 'प्रश्न और उत्तर',
      title: 'अक्सर पूछे जाने वाले प्रश्न',
      subtitle: 'Food Quality Identifier कैसे काम करता है और इसके परिणामों का क्या अर्थ है।',
      items: [
        {
          q: 'क्या AI फ़ोटो साबित कर सकती है कि खाना 100% सूक्ष्मजीवी रूप से सुरक्षित है?',
          a: 'नहीं। दृश्य AI केवल बाहरी सतह — जैसे रंग बदलाव, नरमी, चोट और दिखने वाली फफूंदी — की जांच करता है। फ़ोटो से अदृश्य रोगाणु या ज़हर का पता नहीं लगाया जा सकता; संदेह होने पर संदिग्ध खाना हमेशा फेंक दें।',
        },
        {
          q: 'यदि क्लाउड AI सेवा अनुपलब्ध या ऑफ़लाइन हो तो क्या होता है?',
          a: 'ऑफ़लाइन होने पर भी आपकी सेव खाद्य सूची, एक्सपायरी कैलेंडर, ऑफ़लाइन सुरक्षा गाइड और स्कैन इतिहास IndexedDB में उपलब्ध रहते हैं।',
        },
        {
          q: 'बारकोड स्कैनर पैकेट वाले भोजन की पहचान कैसे करता है?',
          a: 'यह कैमरे या अपलोड की गई पैकेट फ़ोटो से संगत EAN/UPC/QR बारकोड पढ़ता है और सार्वजनिक Open Food Facts डेटाबेस से उपलब्ध सामग्री, एलर्जी और Nutri-Score लाता है।',
        },
        {
          q: 'क्या मेरी अपलोड की गई भोजन फ़ोटो निजी रहती हैं?',
          a: 'हाँ। जांच से पहले ब्राउज़र में ही तस्वीर को 640px में बदला जाता है, जिससे कैमरा EXIF और GPS स्थान टैग अपने आप हट जाते हैं।',
        },
        {
          q: 'धुंधली या कम रोशनी वाली फ़ोटो पर सिस्टम अनिश्चित हो तो क्या होता है?',
          a: 'विश्वास स्कोर कम या स्पष्टता अपर्याप्त होने पर डैशबोर्ड अनुमान लगाने के बजाय परिणाम को अस्पष्ट (Inconclusive) बताता है और साफ़ फ़ोटो लेने का सुझाव देता है।',
        },
        {
          q: 'क्या मैं अपने स्कैन किए गए भोजन को सेव कर सकता हूँ और समय के साथ जांच सकता हूँ?',
          a: 'हाँ। स्मार्ट पेंट्री में आइटम ट्रैक करने, एक्सपायरी अलर्ट पाने और रेस्क्यू रेसिपी बनाने के लिए Google से साइन इन करें या गेस्ट के रूप में जारी रखें।',
        },
      ],
    },
    contact: {
      eyebrow: 'संपर्क और सहायता',
      title: 'प्रश्न, सुझाव या गुणवत्ता रिपोर्ट?',
      subtitle: 'सीधे Food Quality Identifier टीम को संदेश भेजें या लाइव सहायक व टीम इनबॉक्स खोलें।',
      nameLabel: 'आपका नाम',
      emailLabel: 'ईमेल पता',
      messageLabel: 'हम कैसे मदद कर सकते हैं?',
      namePlaceholder: 'आरव शर्मा',
      emailPlaceholder: 'you@example.com',
      messagePlaceholder: 'अपना अनुभव या सुझाव लिखें...',
      submitBtn: 'संदेश भेजें',
      sentMsg: 'संदेश प्राप्त हुआ। Food Quality Identifier को बेहतर बनाने में मदद के लिए धन्यवाद।',
      invalidEmailMsg: 'कृपया एक मान्य ईमेल पता लिखें।',
      emptyMsgError: 'भेजने से पहले कृपया एक संक्षिप्त संदेश लिखें।',
      openInboxBtn: 'सहायक व टीम इनबॉक्स खोलें',
    },
    footer: {
      brandDescription:
        'AI-आधारित खाद्य गुणवत्ता विश्लेषण प्लेटफ़ॉर्म जिसमें दृश्य जांच, Open Food Facts बारकोड, टाइमज़ोन एक्सपायरी अलर्ट और स्मार्ट पेंट्री प्रबंधन शामिल हैं।',
      navTitle: 'प्लेटफ़ॉर्म',
      resourcesTitle: 'पारदर्शिता व कानूनी',
      copyright: 'Food Quality Identifier. पारदर्शी और मुफ़्त खाद्य गुणवत्ता जागरूकता के लिए निर्मित।',
      faqLink: 'सवाल-जवाब',
      contactLink: 'संपर्क',
    },
    scannerWorkspace: {
      dropzoneTitle: 'जांच के लिए भोजन की फ़ोटो यहाँ छोड़ें',
      dropzoneHint: 'JPG, PNG, WebP समर्थित · डिवाइस पर सुरक्षित संपीड़न व EXIF निष्कासन',
      dropzoneBrowse: 'फ़ोटो चुनें',
      dropzoneCamera: 'कैमरा खोलें',
      workspaceLabel: 'लाइव फ़ूड विश्लेषण कार्यक्षेत्र',
    },
  },
  gu: {
    nav: {
      home: 'હોમ',
      foodAnalysis: 'ફૂડ વિશ્લેષણ',
      howItWorks: 'કેવી રીતે કાર્ય કરે છે',
      features: 'સુવિધાઓ',
      aboutUs: 'અમારા વિશે',
      contact: 'સંપર્ક',
      menuLabel: 'મેનુ ખોલો',
    },
    hero: {
      headline: 'તમારા ખોરાકને જાણો. તમારા સ્વાસ્થ્યનું રક્ષણ કરો.',
      subtitle: 'AI-આધારિત ખાદ્ય ગુણવત્તા વિશ્લેષણ જે તમને વધુ સુરક્ષિત અને સમજદાર ખોરાક પસંદ કરવામાં મદદ કરે છે.',
      primaryCta: 'ખોરાક તપાસો',
      secondaryCta: 'સુવિધાઓ જુઓ',
      capabilityLine: 'દૃશ્ય ગુણવત્તા તપાસ · ઑફલાઇન પેન્ટ્રી કેશ · Open Food Facts બારકોડ · 6 ભાષાઓ',
      visualCaption: 'લાઇવ ઓપ્ટિકલ સપાટી તપાસ અને તાજગી મૂલ્યાંકન',
      activePreviewLabel: 'સક્રિય નમૂના પૂર્વાવલોકન',
    },
    howItWorks: {
      eyebrow: 'કાર્યપદ્ધતિ',
      title: 'કેવી રીતે કાર્ય કરે છે',
      subtitle: 'રસોડાના ફોટોથી સ્પષ્ટ તાજગી અને સ્ટોરેજ માર્ગદર્શન સુધી ત્રણ સરળ પગલાં.',
      steps: [
        {
          number: '01',
          title: 'ખોરાકનો ફોટો અપલોડ કરો',
          description: 'ફોટો ખેંચો, ગેલેરીમાંથી પસંદ કરો અથવા ક્રોપ કરો; EXIF અને GPS માહિતી ડિવાઇસ પર જ દૂર થાય છે.',
        },
        {
          number: '02',
          title: 'AI ફોટોનું વિશ્લેષણ કરે છે',
          description: 'તમારો કમ્પ્રેસ્ડ ફોટો Gemini Vision AI દ્વારા સ્પષ્ટ વિશ્વાસ સ્કોર અને અસ્પષ્ટતા સુરક્ષા સાથે તપાસાય છે.',
        },
        {
          number: '03',
          title: 'પરિણામો જુઓ',
          description: 'ખોરાકની ઓળખ, તાજગી સ્કોર, દેખાતા દોષ, વિશ્વાસ સ્તર, સ્ટોરેજ સલાહ અને 7-દિવસનો અંદાજ જુઓ.',
        },
      ],
    },
    features: {
      eyebrow: 'પ્લેટફોર્મ ક્ષમતાઓ',
      title: 'રોજિંદા નિર્ણયો માટે મુખ્ય સુવિધાઓ',
      subtitle: 'નીચેની દરેક સુવિધા કોઈપણ સબ્સ્ક્રિપ્શન ફી વિના તમારા વર્કસ્પેસમાં ચાલે છે.',
      items: [
        {
          id: 'scanner',
          title: 'AI ખોરાક ઓળખ',
          description: 'ફોટો કે પેકેટ બારકોડમાંથી ફળો, શાકભાજી, બ્રેડ, પાંદડા અને રોજિંદા ઘટકો ઓળખે છે.',
          actionLabel: 'ફૂડ સ્કેનર ખોલો',
        },
        {
          id: 'offline',
          title: 'ખોરાક ગુણવત્તા મૂલ્યાંકન',
          description: 'પારદર્શક વિશ્વાસ સ્કોર સાથે સપાટી પર દબાણ, રંગ બદલાવ, સૂકાપણું અને ફૂગ જેવા ચિહ્નો દર્શાવે છે.',
          actionLabel: 'દૃશ્ય ગુણવત્તા તપાસો',
        },
        {
          id: 'insights',
          title: 'તાજગી વિશ્લેષણ',
          description: '7 દિવસમાં ફ્રિજ વિરુદ્ધ રૂમ તાપમાનની તુલના કરે છે, વલણો ટ્રેક કરે છે અને PDF રિપોર્ટ બનાવે છે.',
          actionLabel: 'તાજગી વિશ્લેષણ જુઓ',
        },
        {
          id: 'pantry',
          title: 'સ્માર્ટ ભલામણો',
          description: 'તમારા ફ્રિજ કે કાઉન્ટર મુજબ સ્ટોરેજ સલાહ આપે છે, રેસીપી સૂચવે છે અને FDA રિકોલ તપાસે છે.',
          actionLabel: 'સ્માર્ટ પેન્ટ્રી ખોલો',
        },
        {
          id: 'barcode',
          title: 'સરળ અને સુગમ ઇન્ટરફેસ',
          description: 'વોઇસ રીડઆઉટ, મોબાઇલ-ફ્રેન્ડલી લેઆઉટ અને લાઇટ/ડાર્ક મોડ સાથે 6-ભાષા ઇન્ટરફેસ.',
          actionLabel: 'બારકોડ શોધ અજમાવો',
        },
        {
          id: 'assistant',
          title: 'ઝડપી વિશ્લેષણ',
          description: '640px કેનવાસ કમ્પ્રેશન, SHA-256 તાત્કાલિક કેશિંગ અને વ્યવસ્થિત ક્લાઉડ તપાસથી ઝડપી પરિણામ.',
          actionLabel: 'ફૂડ સહાયક ખોલો',
        },
      ],
    },
    whyUs: {
      eyebrow: 'અમારા વિશે અને પારદર્શિતા',
      title: 'અમને કેમ પસંદ કરવા?',
      subtitle: 'વૈજ્ઞાનિક પ્રામાણિકતા સાથે બનાવેલ: સ્પષ્ટ દૃશ્ય તપાસ, ખુલ્લો પોષણ ડેટા અને શૂન્ય છુપાયેલા ખર્ચ.',
      pillars: [
        {
          title: 'પારદર્શક ક્લાઉડ અને ઓફલાઇન રચના',
          description: 'Gemini Vision તપાસ સાથે ઓફલાઇન IndexedDB પેન્ટ્રી કેશ જોડે છે જેથી સાચવેલી યાદી હંમેશા ઉપલબ્ધ રહે.',
        },
        {
          title: 'ખુલ્લો જાહેર બારકોડ ડેટા',
          description: 'પેકેટ ખોરાકના બારકોડ પરથી ઘટકો, એલર્જી, Nutri-Score અને એડિટિવ્સ જોવા Open Food Facts સાથે જોડાયેલ છે.',
        },
        {
          title: 'ગોપનીયતા અને ઝડપ પ્રથમ',
          description: 'તપાસ પહેલાં ફોટો ડિવાઇસ પર નાનો થાય છે, EXIF લોકેશન દૂર થાય છે અને પેન્ટ્રી IndexedDB કે Firestore માં સચવાય છે.',
        },
      ],
      honestTitle: 'સ્પષ્ટ તફાવત: દૃશ્ય તપાસ વિરુદ્ધ લેબ પરીક્ષણ',
      honestDescription:
        'કેમેરાની તસવીરો અને AI મોડલ માત્ર દબાણ, કરમાવું અને બાહ્ય ફૂગ જેવા દૃશ્ય સંકેતો ઓળખે છે. વિશ્વાસ ઓછો હોય ત્યારે પરિણામ અસ્પષ્ટ (Inconclusive) બતાવાય છે — દૃશ્ય તપાસ ક્યારેય સૂક્ષ્મજીવ કે રાસાયણિક લેબ પરીક્ષણની જગ્યા લઈ શકતી નથી.',
      sessionItemsLabel: 'ટ્રેક કરેલ પેન્ટ્રી વસ્તુઓ',
      enginesLabel: 'વિશ્લેષણ એન્જિન',
      enginesValue: 'Gemini Vision + ઓફલાઇન કેશ',
      languagesLabel: 'સપોર્ટેડ ભાષાઓ',
      languagesValue: '6 ભાષાઓ + વોઇસ',
    },
    categories: {
      eyebrow: 'કવરેજ',
      title: 'સપોર્ટેડ ખોરાક શ્રેણીઓ',
      subtitle: 'તાજા ફળો-શાકભાજીની દૃશ્ય તપાસ કરો અથવા પેકેટ કરિયાણાના બારકોડ સ્કેન કરો.',
      scanBtn: 'શ્રેણી તપાસો',
      items: [
        {
          id: 'fruits',
          title: 'તાજા ફળો અને બેરી',
          examples: 'એવોકાડો, સ્ટ્રોબેરી, કેરી, નારંગી, સફરજન, કેળાં',
          image: '/src/assets/images/cat_fresh_fruits_1795682469756.jpg',
          mode: 'photo',
        },
        {
          id: 'vegetables',
          title: 'પાંદડાવાળા શાકભાજી',
          examples: 'પાલક, કેલ, ટામેટાં, બ્રોકોલી, કેપ્સિકમ, કોથમીર',
          image: '/src/assets/images/cat_leafy_vegetables_1795682470330.jpg',
          mode: 'photo',
        },
        {
          id: 'bakery',
          title: 'બેકરી અને ડેરી ઉત્પાદનો',
          examples: 'બ્રેડ લોફ, સ્લાઇસ્ડ બ્રેડ, ચીઝ, ઈંડાં, દહીં',
          image: '/src/assets/images/cat_dairy_bakery_1795682470681.jpg',
          mode: 'photo',
        },
        {
          id: 'packaged',
          title: 'પેકેટ અને પેન્ટ્રી સામાન',
          examples: 'Open Food Facts બારકોડ દ્વારા અનાજ, નાસ્તો, સિરિયલ, પીણાં',
          image: '/src/assets/images/cat_packaged_pantry_1795682471406.jpg',
          mode: 'barcode',
        },
      ],
    },
    faq: {
      eyebrow: 'પ્રશ્નો અને જવાબો',
      title: 'વારંવાર પૂછાતા પ્રશ્નો',
      subtitle: 'Food Quality Identifier કેવી રીતે કામ કરે છે અને તેના પરિણામોનો અર્થ શું છે.',
      items: [
        {
          q: 'શું AI ફોટો સાબિત કરી શકે છે કે ખોરાક 100% જીવાણુમુક્ત અને સુરક્ષિત છે?',
          a: 'ના. દૃશ્ય AI માત્ર બાહ્ય દેખાવ — જેમ કે રંગ બદલાવો, નરમાઈ, દબાણ અને દેખાતી ફૂગ — તપાસે છે. ફોટોથી અદ્રશ્ય જીવાણુ કે ઝેર જાણી શકાતા નથી; શંકા હોય તો ખોરાક હંમેશા ફેંકી દો.',
        },
        {
          q: 'જો ક્લાઉડ AI સેવા ઉપલબ્ધ ન હોય કે ઓફલાઇન હોય તો શું થાય?',
          a: 'ઓફલાઇન સ્થિતિમાં પણ તમારી સાચવેલી પેન્ટ્રી યાદી, એક્સપાયરી કેલેન્ડર, ઓફલાઇન સુરક્ષા ગાઇડ અને સ્કેન ઇતિહાસ IndexedDB માં ઉપલબ્ધ રહે છે.',
        },
        {
          q: 'બારકોડ સ્કેનર પેકેટ ખોરાકની ઓળખ કેવી રીતે કરે છે?',
          a: 'તે કેમેરા અથવા અપલોડ કરેલા પેકેટ ફોટોમાંથી સુસંગત EAN/UPC/QR બારકોડ વાંચે છે અને જાહેર Open Food Facts ડેટાબેઝમાંથી ઉપલબ્ધ ઘટકો, એલર્જી અને Nutri-Score લાવે છે.',
        },
        {
          q: 'શું મારા અપલોડ કરેલા ખોરાકના ફોટો ખાનગી રહે છે?',
          a: 'હા. તપાસ પહેલાં તમારા બ્રાઉઝરમાં જ ઇમેજ 640px માં નાની થાય છે, જેનાથી કેમેરા EXIF અને GPS લોકેશન આપમેળે દૂર થાય છે.',
        },
        {
          q: 'ઝાંખા કે અંધારા ફોટો વિશે સિસ્ટમ અનિશ્ચિત હોય ત્યારે શું થાય?',
          a: 'જ્યારે વિશ્વાસ ઓછો હોય કે ફોટો સ્પષ્ટ ન હોય, ત્યારે અંદાજ લગાવવાને બદલે પરિણામ અસ્પષ્ટ (Inconclusive) બતાવાય છે અને નવો સ્પષ્ટ ફોટો લેવા કહેવાય છે.',
        },
        {
          q: 'શું હું મારા સ્કેન કરેલા ખોરાકને સાચવીને સમય જતાં ટ્રેક કરી શકું?',
          a: 'હા. સ્માર્ટ પેન્ટ્રીમાં વસ્તુઓ ટ્રેક કરવા, એક્સપાયરી એલર્ટ જોવા અને રેસ્ક્યુ રેસીપી મેળવવા Google થી સાઇન ઇન કરો અથવા ગેસ્ટ તરીકે આગળ વધો.',
        },
      ],
    },
    contact: {
      eyebrow: 'સંપર્ક અને મદદ',
      title: 'પ્રશ્નો, પ્રતિસાદ અથવા ગુણવત્તા અહેવાલ?',
      subtitle: 'સીધો Food Quality Identifier ટીમને સંદેશ મોકલો અથવા લાઇવ સહાયક અને ટીમ ઇનબોક્સ ખોલો.',
      nameLabel: 'તમારું નામ',
      emailLabel: 'ઇમેઇલ સરનામું',
      messageLabel: 'અમે કેવી રીતે મદદ કરી શકીએ?',
      namePlaceholder: 'આરવ પટેલ',
      emailPlaceholder: 'you@example.com',
      messagePlaceholder: 'તમારા અનુભવ અથવા સૂચનો અહીં લખો...',
      submitBtn: 'સંદેશ મોકલો',
      sentMsg: 'સંદેશ મળ્યો. Food Quality Identifier સુધારવામાં મદદ કરવા બદલ આભાર.',
      invalidEmailMsg: 'કૃપા કરીને માન્ય ઇમેઇલ સરનામું લખો.',
      emptyMsgError: 'મોકલતા પહેલાં કૃપા કરીને ટૂંકો સંદેશ લખો.',
      openInboxBtn: 'સહાયક અને ટીમ ઇનબોક્સ ખોલો',
    },
    footer: {
      brandDescription:
        'AI-આધારિત ખાદ્ય ગુણવત્તા વિશ્લેષણ પ્લેટફોર્મ જેમાં દૃશ્ય તપાસ, Open Food Facts બારકોડ, ટાઇમઝોન એક્સપાયરી એલર્ટ અને સ્માર્ટ પેન્ટ્રી સંચાલન સામેલ છે.',
      navTitle: 'પ્લેટફોર્મ',
      resourcesTitle: 'પારદર્શિતા અને કાનૂની',
      copyright: 'Food Quality Identifier. પારદર્શક અને મફત ખાદ્ય ગુણવત્તા જાગૃતિ માટે બનાવેલ.',
      faqLink: 'પ્રશ્નોત્તરી',
      contactLink: 'સંપર્ક',
    },
    scannerWorkspace: {
      dropzoneTitle: 'તપાસ માટે ખોરાકનો ફોટો અહીં મૂકો',
      dropzoneHint: 'JPG, PNG, WebP સપોર્ટેડ · ડિવાઇસ પર સુરક્ષિત કમ્પ્રેશન અને EXIF દૂર',
      dropzoneBrowse: 'ફોટો પસંદ કરો',
      dropzoneCamera: 'કેમેરા ખોલો',
      workspaceLabel: 'લાઇવ ફૂડ વિશ્લેષણ વર્કસ્પેસ',
    },
  },
  es: {
    nav: {
      home: 'Inicio',
      foodAnalysis: 'Análisis',
      howItWorks: 'Cómo Funciona',
      features: 'Funciones',
      aboutUs: 'Nosotros',
      contact: 'Contacto',
      menuLabel: 'Abrir menú de navegación',
    },
    hero: {
      headline: 'Conoce Tu Comida. Protege Tu Salud.',
      subtitle: 'Análisis de calidad alimentaria con IA para tomar decisiones más inteligentes y seguras.',
      primaryCta: 'Analizar Alimento',
      secondaryCta: 'Explorar Funciones',
      capabilityLine: 'Inspección Visual · Caché Sin Conexión · Códigos Open Food Facts · 6 Idiomas',
      visualCaption: 'Inspección óptica en tiempo real y evaluación de frescura calibrada',
      activePreviewLabel: 'Vista Previa Activa',
    },
    howItWorks: {
      eyebrow: 'Flujo de Trabajo',
      title: 'Cómo Funciona',
      subtitle: 'Tres pasos sencillos desde una foto en tu cocina hasta consejos claros de frescura y almacenamiento.',
      steps: [
        {
          number: '01',
          title: 'Sube una imagen del alimento.',
          description:
            'Arrastra una foto, elige de tu galería o usa tu cámara con recorte opcional y eliminación automática de EXIF.',
        },
        {
          number: '02',
          title: 'La IA analiza la imagen.',
          description:
            'Tu imagen comprimida se evalúa con Gemini Vision AI aplicando calibración de confianza y estado No Concluyente cuando hay poca luz.',
        },
        {
          number: '03',
          title: 'Consulta los resultados.',
          description:
            'Revisa identificación, puntuación de frescura, defectos visibles, confianza, consejos de conservación y previsión de 7 días.',
        },
      ],
    },
    features: {
      eyebrow: 'Capacidades de la Plataforma',
      title: 'Funciones Clave para Decisiones Diarias',
      subtitle: 'Todas las herramientas funcionan en vivo en tu espacio sin suscripciones.',
      items: [
        {
          id: 'scanner',
          title: 'Reconocimiento IA',
          description: 'Identifica frutas, verduras, panadería e ingredientes mediante fotos o códigos de barras.',
          actionLabel: 'Abrir Escáner',
        },
        {
          id: 'offline',
          title: 'Evaluación de Calidad',
          description: 'Detecta magulladuras, oxidación, deshidratación y signos visibles de moho con confianza transparente.',
          actionLabel: 'Revisar Calidad Visual',
        },
        {
          id: 'insights',
          title: 'Métricas de Frescura',
          description: 'Compara 7 días en nevera vs encimera, sigue tendencias de despensa y genera informes PDF.',
          actionLabel: 'Ver Analítica',
        },
        {
          id: 'pantry',
          title: 'Recomendaciones Inteligentes',
          description: 'Adapta consejos de almacenamiento, sugiere recetas de aprovechamiento y consulta alertas FDA.',
          actionLabel: 'Abrir Despensa',
        },
        {
          id: 'barcode',
          title: 'Interfaz Sencilla',
          description: 'Diseño claro en 6 idiomas con lectura de voz, diseño móvil y modo Claro u Oscuro.',
          actionLabel: 'Probar Códigos',
        },
        {
          id: 'assistant',
          title: 'Análisis Rápido',
          description: 'Compresión local de 640px, caché SHA-256 instantáneo e inspección visual estructurada.',
          actionLabel: 'Abrir Asistente',
        },
      ],
    },
    whyUs: {
      eyebrow: 'Transparencia y Ciencia',
      title: '¿Por Qué Elegirnos?',
      subtitle: 'Diseñado con honestidad científica: evaluación visual clara, datos abiertos y cero costes ocultos.',
      pillars: [
        {
          title: 'Arquitectura Cloud y Sin Conexión',
          description: 'Combina inspección visual Gemini Vision con caché local IndexedDB para consultar tu despensa en cualquier lugar.',
        },
        {
          title: 'Datos Abiertos de Códigos de Barras',
          description: 'Conecta con Open Food Facts para mostrar ingredientes reales, alérgenos, Nutri-Score y aditivos.',
        },
        {
          title: 'Privacidad y Rapidez Primero',
          description: 'Las imágenes se reducen localmente eliminando etiquetas EXIF y GPS antes de analizar.',
        },
      ],
      honestTitle: 'Distinción Clara: Evaluación Visual vs. Laboratorio',
      honestDescription:
        'Las fotos muestran indicios superficiales como golpes, marchitamiento o moho visible. Ante baja certeza marcamos el resultado como No Concluyente; el análisis visual nunca sustituye pruebas microbiológicas o químicas.',
      sessionItemsLabel: 'Artículos en Despensa',
      enginesLabel: 'Motores de Análisis',
      enginesValue: 'Gemini Vision + Caché Local',
      languagesLabel: 'Idiomas Soportados',
      languagesValue: '6 Idiomas + Voz',
    },
    categories: {
      eyebrow: 'Cobertura',
      title: 'Categorías Compatibles',
      subtitle: 'Inspecciona alimentos frescos visualmente o escanea códigos de barras envasados.',
      scanBtn: 'Inspeccionar Categoría',
      items: [
        {
          id: 'fruits',
          title: 'Frutas Frescas y Bayas',
          examples: 'Aguacates, fresas, mangos, cítricos, manzanas, plátanos',
          image: '/src/assets/images/cat_fresh_fruits_1795682469756.jpg',
          mode: 'photo',
        },
        {
          id: 'vegetables',
          title: 'Hojas Verdes y Verduras',
          examples: 'Espinacas, kale, tomates, brócoli, pimientos, hierbas',
          image: '/src/assets/images/cat_leafy_vegetables_1795682470330.jpg',
          mode: 'photo',
        },
        {
          id: 'bakery',
          title: 'Panadería y Lácteos',
          examples: 'Pan artesanal, pan de molde, queso, huevos, lácteos',
          image: '/src/assets/images/cat_dairy_bakery_1795682470681.jpg',
          mode: 'photo',
        },
        {
          id: 'packaged',
          title: 'Envasados y Despensa',
          examples: 'Cereales, snacks y bebidas mediante códigos Open Food Facts',
          image: '/src/assets/images/cat_packaged_pantry_1795682471406.jpg',
          mode: 'barcode',
        },
      ],
    },
    faq: {
      eyebrow: 'Preguntas y Respuestas',
      title: 'Preguntas Frecuentes',
      subtitle: 'Detalles honestos sobre cómo funciona la plataforma y qué significan los resultados.',
      items: [
        {
          q: '¿Puede una foto con IA demostrar que un alimento es 100% seguro microbiológicamente?',
          a: 'No. La IA visual analiza únicamente la apariencia superficial (decoloración, golpes, moho visible). No detecta patógenos ni toxinas invisibles; ante la duda, descarta el alimento.',
        },
        {
          q: '¿Qué ocurre si el servicio en la nube no está disponible o no hay conexión?',
          a: 'Tu inventario guardado, calendario de caducidad, guías offline e historial siguen disponibles localmente en IndexedDB.',
        },
        {
          q: '¿Cómo identifica alimentos envasados el escáner de códigos?',
          a: 'Decodifica códigos EAN/UPC/QR compatibles desde la cámara o foto y consulta ingredientes, alérgenos y Nutri-Score en catálogos públicos de Open Food Facts.',
        },
        {
          q: '¿Son privadas las fotos que subo?',
          a: 'Sí. Antes del análisis se redimensionan a 640px en tu navegador, eliminando automáticamente metadatos EXIF y GPS.',
        },
        {
          q: '¿Qué pasa si la foto está borrosa u oscura?',
          a: 'Si la claridad o confianza es insuficiente, el resultado se marca como No Concluyente y se recomienda tomar una foto más nítida.',
        },
        {
          q: '¿Puedo guardar mis alimentos escaneados y seguir su estado?',
          a: 'Sí. Inicia sesión con Google o continúa como invitado local para gestionar tu Despensa Inteligente y alertas de caducidad.',
        },
      ],
    },
    contact: {
      eyebrow: 'Contacto y Soporte',
      title: '¿Dudas, Comentarios o Reportes?',
      subtitle: 'Envía una nota al equipo de Food Quality Identifier o abre el buzón del Asistente.',
      nameLabel: 'Tu Nombre',
      emailLabel: 'Correo Electrónico',
      messageLabel: '¿En qué podemos ayudar?',
      namePlaceholder: 'Alex Rivera',
      emailPlaceholder: 'tu@ejemplo.com',
      messagePlaceholder: 'Cuéntanos tu consulta o sugerencia...',
      submitBtn: 'Enviar Mensaje',
      sentMsg: 'Mensaje recibido. Gracias por ayudarnos a mejorar la plataforma.',
      invalidEmailMsg: 'Introduce un correo electrónico válido.',
      emptyMsgError: 'Escribe un mensaje breve antes de enviar.',
      openInboxBtn: 'Abrir Asistente y Buzón',
    },
    footer: {
      brandDescription:
        'Plataforma de análisis alimentario con IA que combina inspección visual, códigos Open Food Facts, alertas de caducidad y gestión de despensa.',
      navTitle: 'Plataforma',
      resourcesTitle: 'Transparencia y Legal',
      copyright: 'Food Quality Identifier. Creado para concienciar de forma transparente y gratuita.',
      faqLink: 'Preguntas',
      contactLink: 'Contacto',
    },
    scannerWorkspace: {
      dropzoneTitle: 'Arrastra o suelta una foto del alimento aquí',
      dropzoneHint: 'JPG, PNG, WebP · Compresión y eliminación de EXIF en tu dispositivo',
      dropzoneBrowse: 'Elegir Imagen',
      dropzoneCamera: 'Usar Cámara',
      workspaceLabel: 'Panel de Análisis de Alimentos',
    },
  },
  fr: {
    nav: {
      home: 'Accueil',
      foodAnalysis: 'Analyse',
      howItWorks: 'Fonctionnement',
      features: 'Fonctionnalités',
      aboutUs: 'À propos',
      contact: 'Contact',
      menuLabel: 'Ouvrir le menu',
    },
    hero: {
      headline: 'Connaissez Vos Aliments. Protégez Votre Santé.',
      subtitle: 'Analyse de qualité alimentaire par IA pour des choix plus éclairés et plus sûrs.',
      primaryCta: 'Analyser un Aliment',
      secondaryCta: 'Explorer les Fonctions',
      capabilityLine: 'Inspection Visuelle · Cache Hors Ligne · Codes Open Food Facts · 6 Langues',
      visualCaption: 'Inspection optique en direct et évaluation calibrée de la fraîcheur',
      activePreviewLabel: 'Aperçu Actif',
    },
    howItWorks: {
      eyebrow: 'Processus',
      title: 'Comment Ça Marche',
      subtitle: 'Trois étapes simples de la photo en cuisine jusqu’aux conseils de fraîcheur et conservation.',
      steps: [
        {
          number: '01',
          title: 'Importez une photo de l’aliment.',
          description:
            'Glissez une image, choisissez dans la galerie ou photographiez avec recadrage et suppression EXIF automatique.',
        },
        {
          number: '02',
          title: 'L’IA analyse l’image.',
          description:
            'Votre image compressée est inspectée par Gemini Vision AI avec calibration de confiance et garde-fou Peu Concluant.',
        },
        {
          number: '03',
          title: 'Consultez les résultats.',
          description:
            'Découvrez l’identification, le score de fraîcheur, les défauts visibles, la confiance, les conseils et la projection sur 7 jours.',
        },
      ],
    },
    features: {
      eyebrow: 'Capacités de la Plateforme',
      title: 'Fonctions Clés pour le Quotidien',
      subtitle: 'Chaque fonctionnalité ci-dessous fonctionne en direct sans abonnement.',
      items: [
        {
          id: 'scanner',
          title: 'Reconnaissance IA',
          description: 'Identifie fruits, légumes, pains et ingrédients par photo ou code-barres.',
          actionLabel: 'Ouvrir le Scanner',
        },
        {
          id: 'offline',
          title: 'Évaluation de Qualité',
          description: 'Repère chocs, oxydation, dessèchement et traces visibles de moisissure avec confiance transparente.',
          actionLabel: 'Vérifier la Qualité',
        },
        {
          id: 'insights',
          title: 'Suivi de Fraîcheur',
          description: 'Compare 7 jours au froid vs ambiant, suit les tendances et génère des rapports PDF.',
          actionLabel: 'Voir les Analyses',
        },
        {
          id: 'pantry',
          title: 'Conseils Intelligents',
          description: 'Adapte les recommandations à votre stockage, propose des recettes anti-gaspi et consulte les rappels FDA.',
          actionLabel: 'Ouvrir le Garde-Manger',
        },
        {
          id: 'barcode',
          title: 'Interface Intuitive',
          description: 'Interface claire en 6 langues avec synthèse vocale, design mobile et mode Clair/Sombre.',
          actionLabel: 'Tester le Code-Barres',
        },
        {
          id: 'assistant',
          title: 'Analyse Rapide',
          description: 'Compression locale 640px, cache SHA-256 instantané et analyse visuelle structurée.',
          actionLabel: 'Ouvrir l’Assistant',
        },
      ],
    },
    whyUs: {
      eyebrow: 'Transparence & Méthode',
      title: 'Pourquoi Nous Choisir ?',
      subtitle: 'Conçu avec rigueur scientifique : dépistage visuel clair, données ouvertes et zéro frais cachés.',
      pillars: [
        {
          title: 'Architecture Cloud & Hors Ligne',
          description: 'Associe Gemini Vision au cache local IndexedDB pour garder inventaire et guides accessibles partout.',
        },
        {
          title: 'Données Publiques Ouvertes',
          description: 'Intègre Open Food Facts pour afficher ingrédients, allergènes, Nutri-Score et additifs.',
        },
        {
          title: 'Confidentialité & Rapidité',
          description: 'Images réduites localement avec suppression des données EXIF et GPS avant envoi.',
        },
      ],
      honestTitle: 'Distinction Claire : Contrôle Visuel vs. Laboratoire',
      honestDescription:
        'Les photos détectent des indices visibles en surface comme meurtrissures ou moisissure apparente. Si la confiance est faible, le résultat est indiqué Peu Concluant — cela ne remplace jamais une analyse microbiologique.',
      sessionItemsLabel: 'Aliments Suivis',
      enginesLabel: 'Moteurs d’Analyse',
      enginesValue: 'Gemini Vision + Cache Local',
      languagesLabel: 'Langues Supportées',
      languagesValue: '6 Langues + Voix',
    },
    categories: {
      eyebrow: 'Couverture',
      title: 'Catégories Prises en Charge',
      subtitle: 'Inspectez les produits frais visuellement ou scannez les codes-barres emballés.',
      scanBtn: 'Inspecter la Catégorie',
      items: [
        {
          id: 'fruits',
          title: 'Fruits Frais & Baies',
          examples: 'Avocats, fraises, mangues, agrumes, pommes, bananes',
          image: '/src/assets/images/cat_fresh_fruits_1795682469756.jpg',
          mode: 'photo',
        },
        {
          id: 'vegetables',
          title: 'Légumes & Feuilles Vertes',
          examples: 'Épinards, chou kale, tomates, brocolis, poivrons, herbes',
          image: '/src/assets/images/cat_leafy_vegetables_1795682470330.jpg',
          mode: 'photo',
        },
        {
          id: 'bakery',
          title: 'Boulangerie & Produits Laitiers',
          examples: 'Pains au levain, pain tranché, fromage, œufs, laitages',
          image: '/src/assets/images/cat_dairy_bakery_1795682470681.jpg',
          mode: 'photo',
        },
        {
          id: 'packaged',
          title: 'Produits Emballés & Épicerie',
          examples: 'Céréales, snacks et boissons via codes Open Food Facts',
          image: '/src/assets/images/cat_packaged_pantry_1795682471406.jpg',
          mode: 'barcode',
        },
      ],
    },
    faq: {
      eyebrow: 'Questions & Réponses',
      title: 'Foire Aux Questions',
      subtitle: 'Précisions transparentes sur le fonctionnement de l’outil et le sens des résultats.',
      items: [
        {
          q: 'Une photo IA peut-elle prouver qu’un aliment est 100% sûr microbiologiquement ?',
          a: 'Non. L’IA visuelle examine uniquement l’aspect de surface (taches, mollesse, chocs, moisissure visible). Les bactéries ou toxines invisibles ne peuvent être détectées sur photo ; en cas de doute, jetez l’aliment.',
        },
        {
          q: 'Que se passe-t-il sans connexion internet ou si le cloud est indisponible ?',
          a: 'Votre garde-manger enregistré, calendrier des dates, guides hors ligne et historique restent disponibles localement dans IndexedDB.',
        },
        {
          q: 'Comment le lecteur de codes-barres identifie-t-il les produits ?',
          a: 'Il décode les codes EAN/UPC/QR compatibles via caméra ou photo et récupère ingrédients, allergènes et Nutri-Score sur Open Food Facts.',
        },
        {
          q: 'Mes photos importées restent-elles privées ?',
          a: 'Oui. Avant envoi, les images sont redimensionnées à 640px dans votre navigateur, effaçant automatiquement EXIF et géolocalisation.',
        },
        {
          q: 'Que fait le système sur une photo floue ou sombre ?',
          a: 'Lorsque la netteté ou confiance est trop faible, le scan est signalé Peu Concluant et invite à reprendre une photo claire.',
        },
        {
          q: 'Puis-je enregistrer mes aliments et suivre leurs dates ?',
          a: 'Oui. Connectez-vous avec Google ou continuez en mode invité local pour gérer votre Garde-Manger et vos alertes.',
        },
      ],
    },
    contact: {
      eyebrow: 'Contact & Support',
      title: 'Questions, Retours ou Signalements ?',
      subtitle: 'Envoyez un message à l’équipe ou ouvrez l’Assistant et la messagerie directe.',
      nameLabel: 'Votre Nom',
      emailLabel: 'Adresse E-mail',
      messageLabel: 'Comment pouvons-nous aider ?',
      namePlaceholder: 'Camille Laurent',
      emailPlaceholder: 'vous@exemple.com',
      messagePlaceholder: 'Décrivez votre besoin ou retour...',
      submitBtn: 'Envoyer le Message',
      sentMsg: 'Message reçu. Merci de nous aider à améliorer la plateforme.',
      invalidEmailMsg: 'Veuillez saisir une adresse e-mail valide.',
      emptyMsgError: 'Veuillez écrire un court message avant d’envoyer.',
      openInboxBtn: 'Ouvrir Assistant & Messagerie',
    },
    footer: {
      brandDescription:
        'Plateforme d’analyse alimentaire par IA combinant inspection optique, codes Open Food Facts, alertes d’expiration et gestion du garde-manger.',
      navTitle: 'Plateforme',
      resourcesTitle: 'Transparence & Mentions',
      copyright: 'Food Quality Identifier. Conçu pour une sensibilisation transparente et gratuite.',
      faqLink: 'FAQ',
      contactLink: 'Contact',
    },
    scannerWorkspace: {
      dropzoneTitle: 'Déposez une photo alimentaire ici pour l’analyser',
      dropzoneHint: 'JPG, PNG, WebP · Redimensionnement local et suppression EXIF',
      dropzoneBrowse: 'Choisir une image',
      dropzoneCamera: 'Caméra',
      workspaceLabel: 'Espace d’Analyse Alimentaire',
    },
  },
  ar: {
    nav: {
      home: 'الرئيسية',
      foodAnalysis: 'تحليل الطعام',
      howItWorks: 'كيف يعمل',
      features: 'المميزات',
      aboutUs: 'من نحن',
      contact: 'تواصل معنا',
      menuLabel: 'فتح قائمة التنقل',
    },
    hero: {
      headline: 'اعرف طعامك. احمِ صحتك.',
      subtitle: 'تحليل جودة الطعام بالذكاء الاصطناعي لمساعدتك على اتخاذ خيارات غذائية أذكى وأكثر أماناً.',
      primaryCta: 'فحص الطعام',
      secondaryCta: 'استكشف المميزات',
      capabilityLine: 'فحص بصري · تخزين محلي دون إنترنت · باركود Open Food Facts · 6 لغات',
      visualCaption: 'فحص بصري مباشر وتقييم معاير للنضارة',
      activePreviewLabel: 'معاينة العينة النشطة',
    },
    howItWorks: {
      eyebrow: 'آلية العمل',
      title: 'كيف يعمل',
      subtitle: 'ثلاث خطوات واضحة من صورة في مطبخك إلى إرشادات نضارة وتخزين دقيقة.',
      steps: [
        {
          number: '01',
          title: 'ارفع صورة الطعام.',
          description: 'اسحب صورة أو اخترها أو التقطها بالكاميرا مع قص اختياري وإزالة بيانات EXIF تلقائياً.',
        },
        {
          number: '02',
          title: 'يقوم الذكاء الاصطناعي بتحليل الصورة.',
          description: 'تُفحص الصورة المضغوطة عبر Gemini Vision AI مع معايرة الثقة وإظهار حالة غير حاسمة عند ضعف الإضاءة.',
        },
        {
          number: '03',
          title: 'اعرض نتائج التحليل.',
          description: 'راجع نوع الطعام، درجة النضارة، العيوب الظاهرة، نسبة الثقة، ونصائح التخزين وتوقعات 7 أيام.',
        },
      ],
    },
    features: {
      eyebrow: 'قدرات المنصة',
      title: 'مميزات رئيسية لقراراتك اليومية',
      subtitle: 'كل ميزة أدناه تعمل مباشرة داخل مساحتك دون أي رسوم اشتراك.',
      items: [
        {
          id: 'scanner',
          title: 'التعرف الذكي على الطعام',
          description: 'يتعرف على الفواكه والخضروات والمخبوزات والمكونات من الصور أو الباركود.',
          actionLabel: 'فتح فاحص الطعام',
        },
        {
          id: 'offline',
          title: 'تقييم جودة الطعام',
          description: 'يرصد الكدمات وتغير اللون والجفاف وعلامات العفن الظاهرة بشفافية.',
          actionLabel: 'فحص الجودة البصرية',
        },
        {
          id: 'insights',
          title: 'رؤى النضارة',
          description: 'يقارن مدة الحفظ في الثلاجة مقابل حرارة الغرفة لـ 7 أيام وينشئ تقارير PDF.',
          actionLabel: 'عرض تحليلات النضارة',
        },
        {
          id: 'pantry',
          title: 'توصيات ذكية',
          description: 'يخصص نصائح التخزين، ويقترح وصفات إنقاذ، ويبحث في استدعاءات FDA.',
          actionLabel: 'فتح المخزون الذكي',
        },
        {
          id: 'barcode',
          title: 'واجهة سهلة الاستخدام',
          description: 'واجهة واضحة بـ 6 لغات مع قراءة صوتية وتصميم متجاوب ووضع نهاري وليلي.',
          actionLabel: 'تجربة الباركود',
        },
        {
          id: 'assistant',
          title: 'تحليل سريع',
          description: 'ضغط محلي 640px وتخزين فوري عبر SHA-256 وفحص سحابي منظّم.',
          actionLabel: 'فتح المساعد',
        },
      ],
    },
    whyUs: {
      eyebrow: 'عن المنصة والشفافية',
      title: 'لماذا تختارنا؟',
      subtitle: 'مصمم بصدق علمي: فحص بصري واضح، بيانات غذائية مفتوحة، ودون أي تكاليف خفية.',
      pillars: [
        {
          title: 'بنية سحابية ومحلية شفافة',
          description: 'يجمع فحص Gemini Vision مع تخزين IndexedDB المحلي ليبقى مخزونك وأدلتك متاحة في أي وقت.',
        },
        {
          title: 'بيانات باركود عامة مفتوحة',
          description: 'يتصل بـ Open Food Facts لعرض المكونات ومسببات الحساسية وNutri-Score الحقيقية.',
        },
        {
          title: 'الخصوصية والسرعة أولاً',
          description: 'تُصغّر الصور محلياً وتُحذف بيانات EXIF والموقع تلقائياً قبل الإرسال.',
        },
      ],
      honestTitle: 'فرق واضح: الفحص البصري مقابل الفحص المخبري',
      honestDescription:
        'تكشف الكاميرا والذكاء الاصطناعي علامات السطح الظاهرة مثل الكدمات والذبول والعفن السطحي. وعند انخفاض الثقة نُظهر النتيجة بوضوح كـ غير حاسمة — الفحص البصري لا يغني عن الفحص المخبري.',
      sessionItemsLabel: 'عناصر المخزون المتابعة',
      enginesLabel: 'محركات التحليل',
      enginesValue: 'Gemini Vision + تخزين محلي',
      languagesLabel: 'اللغات المدعومة',
      languagesValue: '6 لغات + صوت',
    },
    categories: {
      eyebrow: 'التغطية',
      title: 'فئات الطعام المدعومة',
      subtitle: 'افحص المنتجات الطازجة بصرياً أو امسح باركود الأغذية المعبأة.',
      scanBtn: 'فحص الفئة',
      items: [
        {
          id: 'fruits',
          title: 'فواكه وتوت طازج',
          examples: 'أفوكادو، فراولة، مانجو، حمضيات، تفاح، موز',
          image: '/src/assets/images/cat_fresh_fruits_1795682469756.jpg',
          mode: 'photo',
        },
        {
          id: 'vegetables',
          title: 'خضروات وورقيات خضراء',
          examples: 'سبانخ، كيل، طماطم، بروكلي، فلفل حلو، أعشاب',
          image: '/src/assets/images/cat_leafy_vegetables_1795682470330.jpg',
          mode: 'photo',
        },
        {
          id: 'bakery',
          title: 'مخبوزات ومنتجات ألبان',
          examples: 'خبز طازج، خبز شرائح، جبن، بيض، ألبان',
          image: '/src/assets/images/cat_dairy_bakery_1795682470681.jpg',
          mode: 'photo',
        },
        {
          id: 'packaged',
          title: 'أغذية معبأة ومخزون جاف',
          examples: 'حبوب ووجبات خفيفة ومشروبات عبر باركود Open Food Facts',
          image: '/src/assets/images/cat_packaged_pantry_1795682471406.jpg',
          mode: 'barcode',
        },
      ],
    },
    faq: {
      eyebrow: 'أسئلة وأجوبة',
      title: 'الأسئلة الشائعة',
      subtitle: 'تفاصيل صادقة حول طريقة عمل المنصة وما تعنيه النتائج.',
      items: [
        {
          q: 'هل تثبت صورة الذكاء الاصطناعي أن الطعام آمن ميكروبيولوجياً بنسبة 100%؟',
          a: 'لا. الفحص البصري يقيّم المظهر الخارجي مثل تغير اللون والطراوة والكدمات والعفن الظاهر فقط، ولا يكتشف البكتيريا أو السموم غير المرئية.',
        },
        {
          q: 'ماذا يحدث إذا تعذّر الاتصال بالإنترنت أو بخدمة الذكاء السحابي؟',
          a: 'تبقى قائمة مخزونك المحفوظة وتقويم الصلاحية وأدلة التخزين وسجل الفحص متاحة محلياً عبر IndexedDB.',
        },
        {
          q: 'كيف يتعرف ماسح الباركود على المنتجات المعبأة؟',
          a: 'يقرأ رموز EAN/UPC/QR المتوافقة من الكاميرا أو الصورة ويجلب المكونات والحساسية وNutri-Score من قاعدة Open Food Facts العامة.',
        },
        {
          q: 'هل صوري المرفوعة خاصة؟',
          a: 'نعم. قبل الفحص تُصغّر الصور إلى 640px في متصفحك مع حذف بيانات الكاميرا EXIF والموقع GPS تلقائياً.',
        },
        {
          q: 'ماذا يحدث عندما تكون الصورة مهزوزة أو مظلمة؟',
          a: 'عند انخفاض الوضوح أو الثقة، يُصنّف الفحص كـ غير حاسم ويُطلب التقاط صورة أوضح بدلاً من التخمين.',
        },
        {
          q: 'هل يمكنني حفظ الأطعمة ومتابعة صلاحيتها؟',
          a: 'نعم. سجّل الدخول عبر Google أو تابع كضيف محلي لإدارة مخزونك وتنبيهات الصلاحية ووصفات الإنقاذ.',
        },
      ],
    },
    contact: {
      eyebrow: 'التواصل والدعم',
      title: 'أسئلة أو ملاحظات أو تقارير؟',
      subtitle: 'أرسل ملاحظة مباشرة إلى فريق المنصة أو افتح المساعد وصندوق الدعم.',
      nameLabel: 'اسمك',
      emailLabel: 'البريد الإلكتروني',
      messageLabel: 'كيف يمكننا مساعدتك؟',
      namePlaceholder: 'أحمد سامي',
      emailPlaceholder: 'you@example.com',
      messagePlaceholder: 'شاركنا استفسارك أو ملاحظاتك...',
      submitBtn: 'إرسال الرسالة',
      sentMsg: 'تم استلام رسالتك. شكراً لمساعدتنا في تحسين المنصة.',
      invalidEmailMsg: 'يرجى إدخال بريد إلكتروني صحيح.',
      emptyMsgError: 'يرجى كتابة رسالة قصيرة قبل الإرسال.',
      openInboxBtn: 'فتح المساعد وصندوق الفريق',
    },
    footer: {
      brandDescription:
        'منصة تحليل جودة الطعام بالذكاء الاصطناعي تجمع الفحص البصري وباركود Open Food Facts وتنبيهات الصلاحية وإدارة المخزون.',
      navTitle: 'المنصة',
      resourcesTitle: 'الشفافية والقانون',
      copyright: 'Food Quality Identifier. بُني للتوعية الشفافة والمجانية بجودة الطعام.',
      faqLink: 'الأسئلة الشائعة',
      contactLink: 'تواصل معنا',
    },
    scannerWorkspace: {
      dropzoneTitle: 'أسقط صورة الطعام هنا للفحص',
      dropzoneHint: 'يدعم JPG وPNG وWebP · إزالة بيانات EXIF على جهازك تلقائياً',
      dropzoneBrowse: 'اختر صورة',
      dropzoneCamera: 'الكاميرا',
      workspaceLabel: 'مساحة تحليل جودة الطعام',
    },
  },
};
