import type { SupportedLanguage } from './translations';

export interface RedesignCopy {
  nav: {
    home: string;
    features: string;
    howItWorks: string;
    scanner: string;
    mobileApp: string;
    about: string;
    contact: string;
    dashboard: string;
    inventory: string;
    alerts: string;
    history: string;
    storageGuide: string;
    insights: string;
    assistant: string;
    business: string;
    settings: string;
    admin: string;
    startScanningCta: string;
    workspaceGroup: string;
  };
  homeHero: {
    headline: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    highlightsLine: string;
    previewTag: string;
    visualCaption: string;
    sampleCardTitle: string;
    sampleCardSub: string;
  };
  homeHighlights: Array<{
    title: string;
    description: string;
  }>;
  homeInventoryPreview: {
    eyebrow: string;
    title: string;
    subtitle: string;
    bullets: string[];
    statsActive: string;
    statsTracked: string;
    statsOutcomes: string;
    openInventoryBtn: string;
    openDashboardBtn: string;
  };
  homeAiTechnology: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cloudTitle: string;
    cloudDesc: string;
    fallbackTitle: string;
    fallbackDesc: string;
    honestyBanner: string;
  };
  mobilePromo: {
    eyebrow: string;
    title: string;
    subtitle: string;
    androidLabel: string;
    androidSummary: string;
    iosLabel: string;
    iosSummary: string;
    ctaGuide: string;
    honestNote: string;
    pwaTag: string;
  };
  howItWorksPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: Array<{
      step: string;
      title: string;
      detail: string;
      note: string;
    }>;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  featuresPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    sections: Array<{
      id: string;
      category: string;
      title: string;
      description: string;
      bullets: string[];
      actionLabel: string;
      targetPage:
        | 'scanner'
        | 'inventory'
        | 'notifications'
        | 'storage-guide'
        | 'history'
        | 'dashboard'
        | 'insights'
        | 'assistant'
        | 'business';
    }>;
  };
  mobileAppPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    distributionTitle: string;
    distributionBody: string;
    androidTitle: string;
    androidSubtitle: string;
    androidSteps: Array<{ title: string; body: string }>;
    iosTitle: string;
    iosSubtitle: string;
    iosSteps: Array<{ title: string; body: string }>;
    benefitsTitle: string;
    benefits: Array<{ title: string; body: string }>;
  };
  aboutPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    missionTitle: string;
    missionBody: string;
    visionTitle: string;
    visionBody: string;
    techTitle: string;
    techBody: string;
    principlesTitle: string;
    principles: Array<{ title: string; body: string }>;
  };
  contactPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    troubleshootingTitle: string;
    troubleshootingItems: Array<{ title: string; tip: string }>;
    feedbackCardTitle: string;
    feedbackCardSubtitle: string;
    ratingHelpful: string;
    ratingNeedsWork: string;
    subjectLabel: string;
    subjectPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitBtn: string;
    sentMsg: string;
    inboxCardTitle: string;
    inboxCardDesc: string;
    openInboxBtn: string;
  };
  barcodeSection15: {
    title: string;
    subtitle: string;
    supportedTitle: string;
    supportedFormats: string;
    limitationNotice: string;
    unsupportedHint: string;
  };
}

const EN_REDESIGN: RedesignCopy = {
  nav: {
    home: 'Home',
    features: 'Features',
    howItWorks: 'How It Works',
    scanner: 'Food Scanner',
    mobileApp: 'Mobile App',
    about: 'About',
    contact: 'Contact & Help',
    dashboard: 'My Dashboard',
    inventory: 'Food Inventory',
    alerts: 'Expiry Alerts',
    history: 'Scan History',
    storageGuide: 'Storage Guide',
    insights: 'Waste & Recipes',
    assistant: 'AI Assistant',
    business: 'Batch QC',
    settings: 'Preferences',
    admin: 'Admin',
    startScanningCta: 'Start Scanning',
    workspaceGroup: 'Kitchen Workspace',
  },
  homeHero: {
    headline: 'Know Your Food Better. Waste Less. Live Smarter.',
    subtitle:
      'Visual AI food screening, structured pantry tracking, timezone-aware expiry reminders, and evidence-based storage guidance in one modern kitchen platform.',
    primaryCta: 'Start Scanning',
    secondaryCta: 'Explore Features',
    highlightsLine:
      'Gemini Vision Screening · Structured Pantry & Expiry Calendar · Installable Android & iOS PWA · 6 Languages',
    previewTag: 'Visual Freshness Assessment',
    visualCaption: 'Real-time surface inspection preview synced to active kitchen inventory',
    sampleCardTitle: 'Structured Freshness & Storage Summary',
    sampleCardSub: 'Calibrated surface condition, 7-day shelf-life forecast, and safe storage advice.',
  },
  homeHighlights: [
    {
      title: 'Visual Food Quality Screening',
      description:
        'Upload or snap produce, bakery items, and everyday foods to flag surface bruising, browning, moisture loss, and visible mold cues.',
    },
    {
      title: 'Smart Pantry & Expiry Calendar',
      description:
        'Organize items across fridge, crisper, freezer, and pantry shelves with Best-Before, Expiry, and Use-By date tracking.',
    },
    {
      title: 'Timely Expiry Alerts',
      description:
        'Timezone-aware reminders notify you 3 days before, 1 day before, on target date, and when overdue so food is used before it spoils.',
    },
    {
      title: 'Private by Architecture',
      description:
        'Photos are compressed to 640px locally in your browser before analysis, automatically stripping camera EXIF and GPS metadata.',
    },
  ],
  homeInventoryPreview: {
    eyebrow: 'Kitchen Inventory & Expiry Control',
    title: 'Every shelf, storage zone, and expiry window organized.',
    subtitle:
      'Keep groceries organized in List, Grid, or Expiry Calendar views, log consumed versus composted meals, and track measurable food waste reduction.',
    bullets: [
      'List, Grid, and Expiry Calendar views across fridge, crisper, freezer, and counter zones',
      'Automated 3-day, 1-day, expiry-day, and overdue notifications tuned to your timezone',
      'CSV & printable PDF quality logs plus cooking rescue recipes for aging ingredients',
    ],
    statsActive: 'Active Items',
    statsTracked: 'Expiry Tracked',
    statsOutcomes: 'Logged Outcomes',
    openInventoryBtn: 'Open Food Inventory',
    openDashboardBtn: 'View My Dashboard',
  },
  homeAiTechnology: {
    eyebrow: 'Transparent Food Science',
    title: 'Cloud vision intelligence paired with honest boundaries.',
    subtitle:
      'Built for practical household clarity—never overclaiming what a camera image or product barcode can prove.',
    cloudTitle: 'Gemini Vision Analysis',
    cloudDesc:
      'Authenticated scans run through structured Gemini Vision prompts evaluating texture, discoloration, visible mold risk, storage zone sensitivity, and calibrated confidence.',
    fallbackTitle: 'Honest Local Status & Caching',
    fallbackDesc:
      'Local TensorFlow freshness scoring is explicitly disabled where unverified weights are absent, while client-side image hashing, EXIF stripping, and offline pantry IndexedDB sync remain active.',
    honestyBanner:
      'Important Notice: Visual AI screening highlights visible surface signs only. It cannot detect invisible pathogens such as Salmonella or Listeria and never replaces laboratory or microbiological testing.',
  },
  mobilePromo: {
    eyebrow: 'Installable Mobile Experience',
    title: 'Take Food Quality Identifier with you.',
    subtitle:
      'Install Food Quality Identifier directly onto your Android phone or iPhone home screen using our official Progressive Web App—no separate app store download required.',
    androidLabel: 'Android (Chrome & Edge)',
    androidSummary:
      'One-tap native browser install prompt or "Add to Home screen" for fullscreen camera scanning and offline pantry access.',
    iosLabel: 'iPhone & iPad (Safari)',
    iosSummary:
      'Install directly from Safari Share -> Add to Home Screen with native standalone app chrome and home screen icon.',
    ctaGuide: 'View Mobile Installation Guide',
    honestNote:
      'Distributed as an official installable Progressive Web App (PWA) directly from this web platform—not listed on Google Play or Apple App Store.',
    pwaTag: '(Android & iOS PWA)',
  },
  howItWorksPage: {
    eyebrow: '5-Step Inspection Workflow',
    title: 'How Food Quality Identifier Works',
    subtitle:
      'From camera capture on your kitchen counter to organized shelf-life tracking and timely alerts.',
    steps: [
      {
        step: '01',
        title: 'Capture or Upload a Clear Food Photo',
        detail:
          'Select JPG, PNG, WebP, or GIF images from your device or snap directly with your smartphone camera in natural or bright kitchen light.',
        note: 'Optional secondary Barcode mode is also available on the scanner page for packaged catalog items.',
      },
      {
        step: '02',
        title: 'On-Device Privacy Compression & EXIF Removal',
        detail:
          'Before leaving your browser, the photo is resized to 640px on a local canvas—stripping embedded camera EXIF metadata and GPS tags automatically.',
        note: 'SHA-256 content hashing avoids duplicate AI calls when re-inspecting an unchanged image.',
      },
      {
        step: '03',
        title: 'Structured Visual AI Quality Screening',
        detail:
          'Gemini Vision evaluates visible surface texture, browning/oxidation cues, moisture retention, and visible defect signs, assigning an explicit confidence score.',
        note: 'Low-clarity or poorly lit images are transparently flagged as Inconclusive instead of guessing.',
      },
      {
        step: '04',
        title: 'Review Detailed Results & Storage Advice',
        detail:
          'Explore 7-day refrigerated versus countertop freshness projections, storage zone guidance, voice audio readout in 6 languages, and FDA recall search.',
        note: 'Remember: visual checks assist everyday sorting and do not test for invisible bacteria.',
      },
      {
        step: '05',
        title: 'Save to Food Inventory & Receive Expiry Alerts',
        detail:
          'Save foods with quantity, purchase date, Best-Before / Use-By date, and storage zone to receive timely browser and in-app expiry alerts.',
        note: 'Track consumed, composted, and discarded outcomes on your personal dashboard.',
      },
    ],
    ctaPrimary: 'Try Food Scanner Now',
    ctaSecondary: 'Explore All Features',
  },
  featuresPage: {
    eyebrow: 'Platform Architecture',
    title: 'Every Feature Designed to Reduce Food Waste',
    subtitle:
      'Explore each capability inside Food Quality Identifier 2.0—engineered cleanly for real kitchens and accountable workflows.',
    sections: [
      {
        id: 'ai-scanning',
        category: '01 · Core Vision',
        title: 'AI Food Quality Scanning',
        description:
          'Dedicated drag-and-drop and mobile camera workspace tailored for fruits, leafy greens, bakery items, dairy, and leftovers.',
        bullets: [
          'Instant sample presets alongside real photo upload & camera capture',
          'Visible defect breakdown for bruising, discoloration, dehydration, and mold-like patches',
          'Inconclusive safeguards when lighting or focus is insufficient',
        ],
        actionLabel: 'Open Food Scanner',
        targetPage: 'scanner',
      },
      {
        id: 'gemini-vision',
        category: '02 · Cloud Reasoning',
        title: 'Gemini Vision Integration',
        description:
          'Authenticated server-side Gemini Vision inspection provides structured food identification, calibrated freshness scoring, and storage recalibration.',
        bullets: [
          'Server-side API key protection across Express and Cloudflare Workers',
          'Real-time recalibration when switching between Fridge, Crisper Drawer, and Countertop',
          'Supports audio readout and 6-language localized UI output',
        ],
        actionLabel: 'Launch Vision Scanner',
        targetPage: 'scanner',
      },
      {
        id: 'edge-fallback',
        category: '03 · Honest Fallback',
        title: 'Transparent Fallback & Local Readiness',
        description:
          'Instead of fabricating fake local freshness percentages, unverified local freshness scoring is explicitly disabled—while offline IndexedDB pantry caching and local image validation keep running.',
        bullets: [
          'Clear visual indicator when Cloud AI requires network or verified sign-in',
          'Full offline access to previously saved inventory, storage guides, and scan logs',
          'Client-side EXIF metadata stripping & 5 MB size validation before upload',
        ],
        actionLabel: 'Open Storage Guide',
        targetPage: 'storage-guide',
      },
      {
        id: 'inventory',
        category: '04 · Pantry Control',
        title: 'Smart Food Inventory',
        description:
          'Complete household pantry management with Grid, List, and Expiry Calendar views so nothing gets lost at the back of the fridge.',
        bullets: [
          'Track quantity, units, purchase dates, confirmed Best-Before/Use-By dates, and storage zones',
          'Mark items consumed, composted, or discarded in one click',
          'Export full inventory snapshots as CSV spreadsheets anytime',
        ],
        actionLabel: 'Open Food Inventory',
        targetPage: 'inventory',
      },
      {
        id: 'reminders',
        category: '05 · Notifications',
        title: 'Expiry Reminders & Calendar',
        description:
          'Deduplicated timezone-aware reminder engine evaluates items across Today, 1-Day, 3-Day, 7-Day, and Overdue horizons.',
        bullets: [
          'Configurable notification schedule tuned to your local timezone (default Asia/Kolkata)',
          'In-app Notification Centre plus optional Web Push browser alerts',
          'Mandatory safety reminder verifying smell, texture, and package seal before eating',
        ],
        actionLabel: 'Open Expiry Alerts',
        targetPage: 'notifications',
      },
      {
        id: 'storage',
        category: '06 · Guidance',
        title: 'Food Storage & Safety Guide',
        description:
          'Category-by-category practical temperatures, moisture control, ethylene separation tips, and visible spoilage cues.',
        bullets: [
          'Dedicated cards for Fresh Fruits, Leafy & Root Vegetables, Dairy, Bakery, Leftovers, and Pantry goods',
          'Clear temperature ranges and ideal shelf zones',
          'Direct links from scanner results into practical kitchen action',
        ],
        actionLabel: 'Read Storage Guide',
        targetPage: 'storage-guide',
      },
      {
        id: 'history-dashboard',
        category: '07 · Analytics & Logs',
        title: 'Personal Dashboard & Scan History',
        description:
          'Monitor expiring counts, storage zone breakdown, recent scan timestamps, and long-term food waste reduction impact.',
        bullets: [
          'Expiring Today, Within 3 Days, Within 7 Days, and Overdue live metrics',
          'Filterable Scan History across Photo AI checks and Barcode lookups',
          'Rescue Recipe generator and AI Cooking Helper for aging ingredients',
        ],
        actionLabel: 'Open My Dashboard',
        targetPage: 'dashboard',
      },
    ],
  },
  mobileAppPage: {
    eyebrow: 'Mobile & Cross-Device Access',
    title: 'Install Food Quality Identifier on Android & iOS',
    subtitle:
      'Use Food Quality Identifier like a dedicated mobile app right from your phone home screen via our official Progressive Web App (PWA).',
    distributionTitle: 'Official PWA Distribution Notice',
    distributionBody:
      'Food Quality Identifier is delivered as a modern installable Progressive Web App (PWA) directly through this secure web domain—not through third-party APK files, Google Play Store, or the Apple App Store. Installing via your official mobile browser keeps updates automatic and offline pantry caching active.',
    androidTitle: 'Install on Android (Chrome or Edge)',
    androidSubtitle:
      'Works on modern Android smartphones using Google Chrome, Microsoft Edge, or Samsung Internet.',
    androidSteps: [
      {
        title: '1. Open this site in Chrome on Android',
        body: 'Visit the Food Quality Identifier web app in Google Chrome over HTTPS.',
      },
      {
        title: '2. Tap Install App or open the browser menu',
        body: 'Tap the "Install App" button below when available, or tap the three-dot menu icon in the top-right corner of Chrome.',
      },
      {
        title: '3. Select "Install app" or "Add to Home screen"',
        body: 'Confirm the prompt to add the Food Quality Identifier icon directly to your Android app drawer and home screen.',
      },
      {
        title: '4. Launch fullscreen in the kitchen',
        body: 'Open directly from your home screen with offline pantry caching and fast camera access.',
      },
    ],
    iosTitle: 'Install on iPhone & iPad (Safari)',
    iosSubtitle:
      'Apple iOS supports direct home-screen PWA installation through Safari.',
    iosSteps: [
      {
        title: '1. Open this site in Apple Safari',
        body: 'Open Food Quality Identifier directly in Safari on your iPhone or iPad (not inside an embedded social app browser).',
      },
      {
        title: '2. Tap the Safari Share icon',
        body: 'Tap the square-with-up-arrow Share button at the bottom toolbar (or top right on iPad).',
      },
      {
        title: '3. Scroll and tap "Add to Home Screen"',
        body: 'Select "Add to Home Screen", confirm the app name, and tap "Add" in the top corner.',
      },
      {
        title: '4. Launch cleanly like a native app',
        body: 'Tap the new Food Quality Identifier icon on your iOS home screen for a full-screen distraction-free kitchen interface.',
      },
    ],
    benefitsTitle: 'Why Install the Mobile Web App',
    benefits: [
      {
        title: 'Instant Camera Scanning',
        body: 'Open from your home screen in one tap to photograph produce or scan supported barcodes on the kitchen counter.',
      },
      {
        title: 'Offline Pantry Access',
        body: 'Your saved food inventory, storage guide, and recent check logs remain cached locally in IndexedDB even with weak kitchen Wi-Fi.',
      },
      {
        title: 'Automatic Updates & Zero App Store Bloat',
        body: 'Lightweight footprint under a few megabytes with automatic background service-worker updates.',
      },
    ],
  },
  aboutPage: {
    eyebrow: 'About Food Quality Identifier',
    title: 'Practical food science and responsible AI for everyday kitchens.',
    subtitle:
      'We build transparent, zero-clutter digital tools that help households notice spoilage early, store food accurately, and reduce avoidable kitchen waste.',
    missionTitle: 'Our Mission',
    missionBody:
      'Millions of tonnes of edible produce, bakery goods, and refrigerated staples are discarded prematurely or forgotten at the back of kitchen shelves. Our mission is to make visual inspection, organized expiry tracking, and practical storage knowledge effortless for everyday cooks.',
    visionTitle: 'Our Vision',
    visionBody:
      'A modern kitchen companion where visual food screening, structured pantry reminders, and verified public product registries work together transparently—empowering smarter consumption without subscription friction.',
    techTitle: 'Our Technology Stack',
    techBody:
      'Food Quality Identifier pairs Gemini Vision multimodal analysis with a resilient Cloudflare Workers + Express architecture, Firebase authentication and Firestore sync, local IndexedDB caching, and open catalog lookups via Open Food Facts and FSSAI format validation.',
    principlesTitle: 'Responsible AI & Food Safety Principles',
    principles: [
      {
        title: 'Visual Screening Only — Never Microbiological Proof',
        body: 'Photographs reveal surface mold, bruising, wilting, and oxidation—never invisible pathogens like Salmonella, E. coli, or Listeria. We state this limitation clearly on every result.',
      },
      {
        title: 'Honest Confidence & Inconclusive States',
        body: 'When lighting, angle, or image sharpness is insufficient, the system flags scans as Inconclusive rather than fabricating high-confidence scores.',
      },
      {
        title: 'On-Device Privacy Preparation',
        body: 'Uploaded food images are resized on a client canvas prior to cloud transmission, removing camera EXIF details and GPS location automatically.',
      },
      {
        title: 'User Verification Before Date Tracking',
        body: 'Printed Best-Before and Use-By labels parsed by OCR or AI require explicit user confirmation against the physical package before saving.',
      },
    ],
  },
  contactPage: {
    eyebrow: 'Support & Guidance',
    title: 'Contact & Help Centre',
    subtitle:
      'Send feedback directly through your workspace, open a support message with our team, or troubleshoot common scanning questions below.',
    troubleshootingTitle: 'Quick Troubleshooting Guide',
    troubleshootingItems: [
      {
        title: 'Scan marked Inconclusive or blurry?',
        tip: 'Hold your camera 20–30 cm away in bright, even kitchen light on a plain surface and ensure the food surface is in crisp focus.',
      },
      {
        title: 'Image upload rejected?',
        tip: 'Confirm the image is JPG, PNG, WebP, or GIF and under 5 MB. Heavy camera RAW files are not supported.',
      },
      {
        title: 'Barcode not scanning or unlisted?',
        tip: 'Curved packages or glare can obscure bars—try typing the digits manually or using the photo AI package label fallback. Not all regional products exist in public Open Food Facts catalogs.',
      },
      {
        title: 'Expiry browser alerts not appearing?',
        tip: 'Allow browser notifications in site settings and check your active timezone and reminder toggles under Preferences.',
      },
    ],
    feedbackCardTitle: 'Send Feedback or Report an Issue',
    feedbackCardSubtitle:
      'Submissions are recorded directly into our platform feedback queue (authenticated accounts sync to Firestore; guests save locally).',
    ratingHelpful: 'Working Well / Helpful',
    ratingNeedsWork: 'Needs Improvement / Issue',
    subjectLabel: 'Topic or Food Item',
    subjectPlaceholder: 'e.g., Strawberry scan, Expiry calendar, Mobile PWA install',
    messageLabel: 'Your Message',
    messagePlaceholder: 'Share details, suggestions, or any issue you noticed...',
    submitBtn: 'Submit Feedback',
    sentMsg: 'Thank you—your feedback has been recorded.',
    inboxCardTitle: 'Direct Team Support Inbox',
    inboxCardDesc:
      'Signed-in users with verified accounts can exchange direct messages with platform administrators inside the Assistant Team Inbox.',
    openInboxBtn: 'Open Support & AI Assistant',
  },
  barcodeSection15: {
    title: 'Scan a Supported Product Barcode',
    subtitle:
      'Scan compatible product barcodes to access available product information. Barcode compatibility and product information availability may vary.',
    supportedTitle: 'Supported Formats & Catalog Scope',
    supportedFormats:
      'Supports EAN-13, EAN-8, UPC-A, UPC-E, Code 128, Code 93, Code 39, ITF, Codabar, QR / GS1 Digital Link, Data Matrix, Aztec, PDF-417, and 14-digit FSSAI license validation.',
    limitationNotice:
      'Barcode lookups provide available catalog nutrition, allergen, and registry metadata only. Scanning a barcode does NOT determine real-time food freshness, spoilage, storage history, or microbiological safety.',
    unsupportedHint:
      'Unsupported barcode format or unlisted item? You can add the product manually with its printed Best-Before or Use-By date.',
  },
};

const HI_REDESIGN: RedesignCopy = {
  nav: {
    home: 'होम',
    features: 'विशेषताएँ',
    howItWorks: 'कैसे काम करता है',
    scanner: 'फ़ूड स्कैनर',
    mobileApp: 'मोबाइल ऐप',
    about: 'हमारे बारे में',
    contact: 'सहायता व संपर्क',
    dashboard: 'मेरा डैशबोर्ड',
    inventory: 'खाद्य सूची',
    alerts: 'एक्सपायरी अलर्ट',
    history: 'स्कैन इतिहास',
    storageGuide: 'स्टोरेज गाइड',
    insights: 'बचत और रेसिपी',
    assistant: 'AI सहायक',
    business: 'बैच QC',
    settings: 'सेटिंग्स',
    admin: 'एडमिन',
    startScanningCta: 'स्कैनिंग शुरू करें',
    workspaceGroup: 'किचन कार्यक्षेत्र',
  },
  homeHero: {
    headline: 'अपने खाने को बेहतर समझें। बर्बादी घटाएँ। स्मार्ट तरीके से जिएँ।',
    subtitle:
      'दृश्य AI खाद्य गुणवत्ता जांच, स्मार्ट पेंट्री ट्रैकिंग, समय-आधारित एक्सपायरी रिमाइंडर और व्यावहारिक स्टोरेज मार्गदर्शन एक आधुनिक प्लेटफ़ॉर्म पर।',
    primaryCta: 'स्कैनिंग शुरू करें',
    secondaryCta: 'सुविधाएँ देखें',
    highlightsLine:
      'Gemini Vision जांच · पेंट्री और एक्सपायरी कैलेंडर · इंस्टॉल करने योग्य Android व iOS PWA · 6 भाषाएँ',
    previewTag: 'दृश्य ताज़गी मूल्यांकन',
    visualCaption: 'सक्रिय किचन पेंट्री से जुड़ा रीयल-टाइम सतह निरीक्षण पूर्वावलोकन',
    sampleCardTitle: 'संरचित ताज़गी और भंडारण सारांश',
    sampleCardSub: 'सतह की स्थिति, 7-दिन की शेल्फ-लाइफ़ अनुमान और सुरक्षित भंडारण सलाह।',
  },
  homeHighlights: [
    {
      title: 'दृश्य खाद्य गुणवत्ता जांच',
      description:
        'फल, सब्ज़ी, ब्रेड और रोज़मर्रा के भोजन की फ़ोटो से सतह के दाग, भूरापन, नमी की कमी और दिखने वाली फफूंदी जांचें।',
    },
    {
      title: 'स्मार्ट पेंट्री और एक्सपायरी कैलेंडर',
      description:
        'फ्रिज, क्रिस्पर, फ्रीज़र और अलमारी में बेस्ट-बिफोर, एक्सपायरी और यूज़-बाय तारीखों के साथ सभी चीज़ें व्यवस्थित रखें।',
    },
    {
      title: 'समय पर एक्सपायरी अलर्ट',
      description:
        'आपके टाइमज़ोन के अनुसार 3 दिन पहले, 1 दिन पहले, उसी दिन और तारीख बीतने पर रिमाइंडर मिलता है।',
    },
    {
      title: 'गोपनीयता-प्रथम डिज़ाइन',
      description:
        'जांच से पहले आपके ब्राउज़र में ही फ़ोटो को 640px में बदला जाता है और कैमरा EXIF व GPS डेटा अपने आप हटा दिया जाता है।',
    },
  ],
  homeInventoryPreview: {
    eyebrow: 'किचन इन्वेंटरी और एक्सपायरी नियंत्रण',
    title: 'हर शेल्फ, स्टोरेज ज़ोन और एक्सपायरी विंडो व्यवस्थित।',
    subtitle:
      'लिस्ट, ग्रिड या एक्सपायरी कैलेंडर में सामग्री सहेजें, उपयोग व कम्पोस्ट परिणाम दर्ज करें और भोजन की बर्बादी में कमी देखें।',
    bullets: [
      'फ्रिज, क्रिस्पर, फ्रीज़र और काउंटर ज़ोन में लिस्ट, ग्रिड और एक्सपायरी कैलेंडर व्यू',
      'आपके टाइमज़ोन के अनुसार 3-दिन, 1-दिन, अंतिम दिन और ओवरड्यू अलर्ट',
      'CSV और प्रिंटेबल PDF लॉग तथा जल्दी उपयोग होने वाली सामग्री के लिए रेस्क्यू रेसिपी',
    ],
    statsActive: 'सक्रिय आइटम',
    statsTracked: 'एक्सपायरी ट्रैक की गई',
    statsOutcomes: 'दर्ज परिणाम',
    openInventoryBtn: 'खाद्य सूची खोलें',
    openDashboardBtn: 'मेरा डैशबोर्ड देखें',
  },
  homeAiTechnology: {
    eyebrow: 'पारदर्शी खाद्य विज्ञान',
    title: 'ईमानदार सीमाओं के साथ क्लाउड विज़न बुद्धिमत्ता।',
    subtitle:
      'रोज़मर्रा की रसोई स्पष्टता के लिए निर्मित — कैमरे की तस्वीर या बारकोड जो साबित नहीं कर सकते, उसका कभी झूठा दावा नहीं करता।',
    cloudTitle: 'Gemini Vision विश्लेषण',
    cloudDesc:
      'सत्यापित स्कैन संरचित Gemini Vision जांच से गुजरते हैं जो सतह की बनावट, रंग बदलाव, दिखने वाली फफूंदी और आत्मविश्वास स्कोर का आकलन करते हैं।',
    fallbackTitle: 'ईमानदार लोकल स्थिति और कैशिंग',
    fallbackDesc:
      'जहाँ सत्यापित मॉडल वेट उपलब्ध नहीं हैं, वहाँ लोकल TensorFlow स्कोरिंग स्पष्ट रूप से बंद है, जबकि ब्राउज़र हैशिंग, EXIF हटाना और ऑफ़लाइन IndexedDB पेंट्री सिंक चालू रहते हैं।',
    honestyBanner:
      'महत्वपूर्ण सूचना: दृश्य AI जांच केवल बाहरी सतह के संकेत दिखाती है। यह साल्मोनेला या लिस्टेरिया जैसे अदृश्य रोगाणुओं का पता नहीं लगा सकती और लैब परीक्षण का विकल्प नहीं है।',
  },
  mobilePromo: {
    eyebrow: 'इंस्टॉल करने योग्य मोबाइल अनुभव',
    title: 'Food Quality Identifier को अपने साथ रखें।',
    subtitle:
      'हमारे आधिकारिक Progressive Web App (PWA) से सीधे अपने Android फ़ोन या iPhone होम स्क्रीन पर ऐप इंस्टॉल करें — अलग ऐप स्टोर डाउनलोड की ज़रूरत नहीं।',
    androidLabel: 'Android (Chrome और Edge)',
    androidSummary:
      'फ़ुलस्क्रीन कैमरा स्कैनिंग और ऑफ़लाइन पेंट्री उपयोग के लिए एक-टैप इंस्टॉल प्रॉम्प्ट या "Add to Home screen" चुनें।',
    iosLabel: 'iPhone और iPad (Safari)',
    iosSummary:
      'Safari में Share -> Add to Home Screen से सीधे होम स्क्रीन आइकन के साथ इंस्टॉल करें।',
    ctaGuide: 'मोबाइल इंस्टॉल गाइड देखें',
    honestNote:
      'यह आधिकारिक रूप से वेब से सीधे इंस्टॉल होने वाला Progressive Web App (PWA) है — Google Play या Apple App Store पर सूचीबद्ध नहीं है।',
    pwaTag: '(Android और iOS PWA)',
  },
  howItWorksPage: {
    eyebrow: '5-चरणीय निरीक्षण कार्यप्रवाह',
    title: 'Food Quality Identifier कैसे काम करता है',
    subtitle:
      'रसोई में फ़ोटो लेने से लेकर व्यवस्थित शेल्फ-लाइफ़ ट्रैकिंग और समय पर अलर्ट मिलने तक।',
    steps: [
      {
        step: '01',
        title: 'साफ़ खाद्य फ़ोटो लें या अपलोड करें',
        detail:
          'अपने डिवाइस से JPG, PNG, WebP या GIF चुनें या अच्छी रसोई रोशनी में स्मार्टफ़ोन कैमरे से सीधी फ़ोटो खींचें।',
        note: 'पैकेट वाले उत्पादों के लिए स्कैनर पेज पर वैकल्पिक बारकोड मोड भी उपलब्ध है।',
      },
      {
        step: '02',
        title: 'डिवाइस पर गोपनीयता संपीड़न और EXIF हटाना',
        detail:
          'ब्राउज़र से बाहर जाने से पहले फ़ोटो को 640px में बदला जाता है — जिससे कैमरा EXIF और GPS स्थान टैग अपने आप हट जाते हैं।',
        note: 'SHA-256 हैशिंग समान फ़ोटो पर दोबारा अनावश्यक AI कॉल से बचाती है।',
      },
      {
        step: '03',
        title: 'संरचित दृश्य AI गुणवत्ता जांच',
        detail:
          'Gemini Vision सतह की बनावट, भूरापन, नमी और दिखने वाले दोषों की जांच करके स्पष्ट विश्वास स्कोर देता है।',
        note: 'धुंधली या कम रोशनी वाली तस्वीरों में अनुमान लगाने के बजाय परिणाम "अस्पष्ट" दिखाया जाता है।',
      },
      {
        step: '04',
        title: 'विस्तृत परिणाम और भंडारण सलाह देखें',
        detail:
          '7-दिन की फ्रिज बनाम कमरे के तापमान की तुलना, स्टोरेज गाइड, 6 भाषाओं में आवाज़ से सुनना और FDA रिकॉल जांच देखें।',
        note: 'याद रखें: दृश्य जांच केवल दैनिक छंटाई में मदद करती है और अदृश्य बैक्टीरिया की जांच नहीं करती।',
      },
      {
        step: '05',
        title: 'खाद्य सूची में सेव करें और एक्सपायरी अलर्ट पाएं',
        detail:
          'मात्रा, खरीद तारीख, बेस्ट-बिफोर / यूज़-बाय तारीख और ज़ोन सेव करें ताकि समय पर ब्राउज़र और ऐप अलर्ट मिलें।',
        note: 'अपने डैशबोर्ड पर उपयोग, कम्पोस्ट और त्यागे गए आइटम ट्रैक करें।',
      },
    ],
    ctaPrimary: 'अभी फ़ूड स्कैनर आज़माएँ',
    ctaSecondary: 'सभी सुविधाएँ देखें',
  },
  featuresPage: {
    eyebrow: 'प्लेटफ़ॉर्म वास्तुकला',
    title: 'खाद्य बर्बादी घटाने के लिए डिज़ाइन की गई हर सुविधा',
    subtitle:
      'Food Quality Identifier 2.0 की हर क्षमता को जानें — असली रसोई और जिम्मेदार उपयोग के लिए निर्मित।',
    sections: [
      {
        id: 'ai-scanning',
        category: '01 · मुख्य विज़न',
        title: 'AI खाद्य गुणवत्ता स्कैनिंग',
        description:
          'फलों, पत्तेदार सब्ज़ियों, बेकरी, डेयरी और बचे भोजन के लिए ड्रैग-एंड-ड्रॉप और मोबाइल कैमरा कार्यक्षेत्र।',
        bullets: [
          'रियल फ़ोटो अपलोड और कैमरे के साथ तुरंत नमूना प्रीसेट',
          'चोट, रंग बदलाव, सूखेपन और फफूंदी जैसे धब्बों का दृश्य विवरण',
          'कम रोशनी या धुंधलेपन पर अस्पष्ट (Inconclusive) सुरक्षा चेतावनी',
        ],
        actionLabel: 'फ़ूड स्कैनर खोलें',
        targetPage: 'scanner',
      },
      {
        id: 'gemini-vision',
        category: '02 · क्लाउड विश्लेषण',
        title: 'Gemini Vision एकीकरण',
        description:
          'सर्वर-साइड सत्यापित Gemini Vision जांच भोजन की पहचान, ताज़गी स्कोर और स्टोरेज पुनर्गणना प्रदान करती है।',
        bullets: [
          'Express और Cloudflare Workers पर सुरक्षित सर्वर-साइड API कुंजी प्रबंधन',
          'फ्रिज, क्रिस्पर और काउंटर बदलने पर तुरंत ताज़गी समय की गणना',
          '6 भाषाओं में इंटरफ़ेस और वॉइस रीडआउट समर्थन',
        ],
        actionLabel: 'विज़न स्कैनर चलाएँ',
        targetPage: 'scanner',
      },
      {
        id: 'edge-fallback',
        category: '03 · ईमानदार फ़ॉलबैक',
        title: 'पारदर्शी फ़ॉलबैक और ऑफ़लाइन तैयारी',
        description:
          'नकली लोकल स्कोर दिखाने के बजाय असत्यापित लोकल स्कोरिंग बंद रखी गई है, जबकि ऑफ़लाइन IndexedDB पेंट्री कैश और लोकल इमेज जांच सक्रिय रहते हैं।',
        bullets: [
          'क्लाउड AI के लिए नेटवर्क या सत्यापित लॉगिन आवश्यक होने पर स्पष्ट संकेत',
          'सेव पेंट्री, स्टोरेज गाइड और स्कैन लॉग तक पूर्ण ऑफ़लाइन पहुँच',
          'अपलोड से पहले क्लाइंट-साइड EXIF हटाना और 5 MB आकार जांच',
        ],
        actionLabel: 'स्टोरेज गाइड खोलें',
        targetPage: 'storage-guide',
      },
      {
        id: 'inventory',
        category: '04 · पेंट्री नियंत्रण',
        title: 'स्मार्ट खाद्य सूची (Inventory)',
        description:
          'ग्रिड, लिस्ट और एक्सपायरी कैलेंडर व्यू के साथ संपूर्ण घरेलू पेंट्री प्रबंधन ताकि फ्रिज के पीछे कुछ भी खराब न हो।',
        bullets: [
          'मात्रा, इकाई, खरीद तारीख, पुष्ट एक्सपायरी तारीख और स्टोरेज ज़ोन ट्रैक करें',
          'एक क्लिक में उपयोग किया, कम्पोस्ट या हटाया चिह्नित करें',
          'किसी भी समय पूरी सूची CSV स्प्रेडशीट के रूप में डाउनलोड करें',
        ],
        actionLabel: 'खाद्य सूची खोलें',
        targetPage: 'inventory',
      },
      {
        id: 'reminders',
        category: '05 · सूचनाएँ',
        title: 'एक्सपायरी रिमाइंडर और कैलेंडर',
        description:
          'टाइमज़ोन-आधारित इंजन आज, 1-दिन, 3-दिन, 7-दिन और ओवरड्यू श्रेणियों में सभी आइटम की जांच करता है।',
        bullets: [
          'आपके स्थानीय टाइमज़ोन (डिफ़ॉल्ट Asia/Kolkata) के अनुरूप सूचना समय',
          'इन-ऐप अलर्ट केंद्र और वैकल्पिक ब्राउज़र वेब पुश नोटिफ़िकेशन',
          'खाने से पहले गंध, बनावट और पैक सील जांचने की अनिवार्य सुरक्षा याददिहानी',
        ],
        actionLabel: 'एक्सपायरी अलर्ट खोलें',
        targetPage: 'notifications',
      },
      {
        id: 'storage',
        category: '06 · मार्गदर्शन',
        title: 'भंडारण और खाद्य सुरक्षा गाइड',
        description:
          'श्रेणी के अनुसार सही तापमान, नमी नियंत्रण, एथिलीन अलगाव सुझाव और दिखने वाले खराबी संकेत।',
        bullets: [
          'ताज़े फल, सब्ज़ियाँ, डेयरी, बेकरी, बचा भोजन और सूखे पेंट्री सामान के कार्ड',
          'स्पष्ट तापमान सीमा और आदर्श शेल्फ स्थान',
          'स्कैनर परिणामों से सीधे व्यावहारिक रसोई सलाह',
        ],
        actionLabel: 'स्टोरेज गाइड पढ़ें',
        targetPage: 'storage-guide',
      },
      {
        id: 'history-dashboard',
        category: '07 · विश्लेषण और लॉग',
        title: 'व्यक्तिगत डैशबोर्ड और स्कैन इतिहास',
        description:
          'एक्सपायर हो रहे आइटम, स्टोरेज ज़ोन विभाजन, हाल के स्कैन समय और भोजन बचत प्रभाव देखें।',
        bullets: [
          'आज, 3 दिनों में, 7 दिनों में और ओवरड्यू की लाइव संख्या',
          'फ़ोटो AI और बारकोड जांच के अनुसार फ़िल्टर करने योग्य इतिहास',
          'पुरानी सामग्री के लिए रेस्क्यू रेसिपी और AI कुकिंग सहायक',
        ],
        actionLabel: 'मेरा डैशबोर्ड खोलें',
        targetPage: 'dashboard',
      },
    ],
  },
  mobileAppPage: {
    eyebrow: 'मोबाइल और क्रॉस-डिवाइस उपयोग',
    title: 'Android और iOS पर Food Quality Identifier इंस्टॉल करें',
    subtitle:
      'हमारे आधिकारिक Progressive Web App (PWA) के माध्यम से सीधे अपने फ़ोन की होम स्क्रीन से समर्पित ऐप की तरह उपयोग करें।',
    distributionTitle: 'आधिकारिक PWA वितरण सूचना',
    distributionBody:
      'Food Quality Identifier सीधे इस सुरक्षित वेब डोमेन से इंस्टॉल करने योग्य Progressive Web App (PWA) के रूप में उपलब्ध है — किसी थर्ड-पार्टी APK, Google Play Store या Apple App Store से नहीं। आधिकारिक मोबाइल ब्राउज़र से इंस्टॉल करने पर अपडेट अपने आप मिलते हैं।',
    androidTitle: 'Android पर इंस्टॉल करें (Chrome या Edge)',
    androidSubtitle:
      'Google Chrome, Microsoft Edge या Samsung Internet वाले आधुनिक Android स्मार्टफ़ोन पर काम करता है।',
    androidSteps: [
      {
        title: '1. Android पर Chrome में यह साइट खोलें',
        body: 'HTTPS पर Google Chrome में Food Quality Identifier वेब ऐप खोलें।',
      },
      {
        title: '2. "ऐप इंस्टॉल करें" दबाएँ या ब्राउज़र मेनू खोलें',
        body: 'नीचे उपलब्ध होने पर "ऐप इंस्टॉल करें" बटन दबाएँ, या Chrome के ऊपरी-दाएँ तीन-बिंदु मेनू को खोलें।',
      },
      {
        title: '3. "Install app" या "Add to Home screen" चुनें',
        body: 'अपनी Android ऐप सूची और होम स्क्रीन पर आइकन जोड़ने की पुष्टि करें।',
      },
      {
        title: '4. रसोई में फ़ुलस्क्रीन खोलें',
        body: 'ऑफ़लाइन पेंट्री कैश और तेज़ कैमरे के साथ सीधे होम स्क्रीन से उपयोग करें।',
      },
    ],
    iosTitle: 'iPhone और iPad पर इंस्टॉल करें (Safari)',
    iosSubtitle: 'Apple iOS Safari के ज़रिए सीधे होम स्क्रीन PWA इंस्टॉलेशन का समर्थन करता है।',
    iosSteps: [
      {
        title: '1. Apple Safari में यह साइट खोलें',
        body: 'अपने iPhone या iPad पर सीधे Safari में खोलें (किसी सोशल ऐप के इन-ऐप ब्राउज़र में नहीं)।',
      },
      {
        title: '2. Safari Share आइकन दबाएँ',
        body: 'नीचे के टूलबार (या iPad में ऊपर दाएँ) पर ऊपर तीर वाले Share बटन को दबाएँ।',
      },
      {
        title: '3. स्क्रॉल करें और "Add to Home Screen" चुनें',
        body: '"Add to Home Screen" चुनें, ऐप का नाम जांचें और ऊपर कोने में "Add" दबाएँ।',
      },
      {
        title: '4. मूल ऐप की तरह साफ़ उपयोग करें',
        body: 'ध्यान भटकाव-मुक्त रसोई इंटरफ़ेस के लिए iOS होम स्क्रीन पर नए आइकन पर टैप करें।',
      },
    ],
    benefitsTitle: 'मोबाइल वेब ऐप क्यों इंस्टॉल करें',
    benefits: [
      {
        title: 'तुरंत कैमरा स्कैनिंग',
        body: 'एक टैप में खोलकर किचन काउंटर पर फल-सब्ज़ी की फ़ोटो लें या समर्थित बारकोड स्कैन करें।',
      },
      {
        title: 'ऑफ़लाइन पेंट्री पहुँच',
        body: 'कमज़ोर वाई-फ़ाई होने पर भी आपकी सेव खाद्य सूची, स्टोरेज गाइड और हाल के स्कैन IndexedDB में सुरक्षित रहते हैं।',
      },
      {
        title: 'स्वचालित अपडेट और हल्का आकार',
        body: 'कुछ मेगाबाइट से कम आकार के साथ बैकग्राउंड में अपने आप अपडेट होता है।',
      },
    ],
  },
  aboutPage: {
    eyebrow: 'Food Quality Identifier के बारे में',
    title: 'रोज़मर्रा की रसोई के लिए व्यावहारिक खाद्य विज्ञान और जिम्मेदार AI।',
    subtitle:
      'हम पारदर्शी डिजिटल टूल बनाते हैं जो घरों को खराबी जल्दी पहचानने, भोजन सही रखने और अनावश्यक बर्बादी घटाने में मदद करते हैं।',
    missionTitle: 'हमारा मिशन',
    missionBody:
      'लाखों टन खाने योग्य फल, बेकरी और फ्रिज में रखा भोजन समय से पहले फेंक दिया जाता है या शेल्फ के पीछे भूल दिया जाता है। हमारा उद्देश्य दृश्य जांच, व्यवस्थित एक्सपायरी ट्रैकिंग और भंडारण ज्ञान को हर किसी के लिए सहज बनाना है।',
    visionTitle: 'हमारी दृष्टि',
    visionBody:
      'एक आधुनिक किचन साथी जहाँ दृश्य खाद्य जांच, स्मार्ट पेंट्री रिमाइंडर और खुले उत्पाद डेटाबेस पारदर्शी तरीके से साथ काम करें।',
    techTitle: 'हमारी तकनीक',
    techBody:
      'Food Quality Identifier में Gemini Vision विश्लेषण, Cloudflare Workers + Express बैकएंड, Firebase प्रमाणीकरण व Firestore सिंक, लोकल IndexedDB कैशिंग और Open Food Facts तथा FSSAI प्रारूप सत्यापन शामिल हैं।',
    principlesTitle: 'जिम्मेदार AI और खाद्य सुरक्षा सिद्धांत',
    principles: [
      {
        title: 'केवल दृश्य जांच — लैब प्रमाण नहीं',
        body: 'तस्वीरें सतह की फफूंदी, चोट या मुरझाना दिखाती हैं — साल्मोनेला या लिस्टेरिया जैसे अदृश्य रोगाणु नहीं। हर परिणाम पर यह सीमा स्पष्ट लिखी होती है।',
      },
      {
        title: 'ईमानदार विश्वास और अस्पष्ट स्थिति',
        body: 'रोशनी या स्पष्टता कम होने पर सिस्टम झूठे उच्च अंक बनाने के बजाय स्कैन को अस्पष्ट (Inconclusive) घोषित करता है।',
      },
      {
        title: 'डिवाइस पर गोपनीयता तैयारी',
        body: 'क्लाउड भेजने से पहले फ़ोटो ब्राउज़र में ही रीसाइज़ होती है, जिससे कैमरा EXIF और GPS स्थान अपने आप हट जाते हैं।',
      },
      {
        title: 'तारीख सेव करने से पहले उपयोगकर्ता पुष्टि',
        body: 'पैकेट पर छपी बेस्ट-बिफोर या यूज़-बाय तारीख सेव करने से पहले वास्तविक पैकेट से मिलान की पुष्टि आवश्यक है।',
      },
    ],
  },
  contactPage: {
    eyebrow: 'सहायता और मार्गदर्शन',
    title: 'संपर्क और सहायता केंद्र',
    subtitle:
      'अपने कार्यक्षेत्र से सीधे फ़ीडबैक भेजें, टीम सहायता इनबॉक्स खोलें या सामान्य स्कैनिंग समस्याओं का समाधान देखें।',
    troubleshootingTitle: 'त्वरित समस्या समाधान गाइड',
    troubleshootingItems: [
      {
        title: 'स्कैन अस्पष्ट (Inconclusive) दिख रहा है?',
        tip: 'सादा पृष्ठभूमि और तेज़ रोशनी में कैमरे को 20–30 सेमी दूर रखकर साफ़ फ़ोकस में फ़ोटो लें।',
      },
      {
        title: 'फ़ोटो अपलोड अस्वीकार हुआ?',
        tip: 'सुनिश्चित करें कि फ़ाइल JPG, PNG, WebP या GIF हो और आकार 5 MB से कम हो। भारी RAW फ़ाइलें समर्थित नहीं हैं।',
      },
      {
        title: 'बारकोड स्कैन नहीं हो रहा या सूची में नहीं है?',
        tip: 'मुड़े हुए पैकेट या चमक से बारकोड धुंधला हो सकता है — अंक मैन्युअल लिखें या AI लेबल रीड आज़माएँ। सभी क्षेत्रीय उत्पाद पब्लिक कैटलॉग में नहीं होते।',
      },
      {
        title: 'एक्सपायरी ब्राउज़र अलर्ट नहीं आ रहे?',
        tip: 'ब्राउज़र साइट सेटिंग्स में नोटिफ़िकेशन अनुमति दें और सेटिंग्स में अपना सक्रिय टाइमज़ोन जांचें।',
      },
    ],
    feedbackCardTitle: 'फ़ीडबैक भेजें या समस्या रिपोर्ट करें',
    feedbackCardSubtitle:
      'आपका संदेश सीधे हमारे प्लेटफ़ॉर्म फ़ीडबैक कतार में दर्ज होता है (लॉगिन खाते Firestore में और गेस्ट स्थानीय रूप से सेव होते हैं)।',
    ratingHelpful: 'अच्छा काम कर रहा है / उपयोगी',
    ratingNeedsWork: 'सुधार की आवश्यकता / समस्या',
    subjectLabel: 'विषय या खाद्य वस्तु',
    subjectPlaceholder: 'जैसे: स्ट्रॉबेरी स्कैन, एक्सपायरी कैलेंडर, मोबाइल PWA',
    messageLabel: 'आपका संदेश',
    messagePlaceholder: 'सुझाव, विवरण या कोई समस्या साझा करें...',
    submitBtn: 'फ़ीडबैक भेजें',
    sentMsg: 'धन्यवाद — आपका फ़ीडबैक दर्ज कर लिया गया है।',
    inboxCardTitle: 'सीधा टीम सहायता इनबॉक्स',
    inboxCardDesc:
      'सत्यापित खातों वाले साइन-इन उपयोगकर्ता Assistant टीम इनबॉक्स के अंदर प्लेटफ़ॉर्म एडमिन से सीधा संवाद कर सकते हैं।',
    openInboxBtn: 'सहायता व AI सहायक खोलें',
  },
  barcodeSection15: {
    title: 'समर्थित उत्पाद बारकोड स्कैन करें',
    subtitle:
      'उपलब्ध उत्पाद जानकारी देखने के लिए संगत बारकोड स्कैन करें। बारकोड संगतता और उत्पाद डेटा की उपलब्धता भिन्न हो सकती है।',
    supportedTitle: 'समर्थित प्रारूप और कैटलॉग सीमा',
    supportedFormats:
      'EAN-13, EAN-8, UPC-A, UPC-E, Code 128, Code 93, Code 39, ITF, Codabar, QR / GS1 Digital Link, Data Matrix, Aztec, PDF-417 और 14-अंकों का FSSAI लाइसेंस सत्यापन समर्थित है।',
    limitationNotice:
      'बारकोड खोज केवल उपलब्ध कैटलॉग पोषण, एलर्जी और रजिस्ट्री जानकारी दिखाती है। बारकोड स्कैन करने से भोजन की वास्तविक ताज़गी, खराबी या रोगाणु सुरक्षा का पता नहीं चलता।',
    unsupportedHint:
      'असमर्थित बारकोड या सूची में न मिलने वाला उत्पाद? आप इसकी छपी बेस्ट-बिफोर या यूज़-बाय तारीख के साथ उत्पाद मैन्युअल जोड़ सकते हैं।',
  },
};

const GU_REDESIGN: RedesignCopy = {
  nav: {
    home: 'હોમ',
    features: 'સુવિધાઓ',
    howItWorks: 'કેવી રીતે કાર્ય કરે છે',
    scanner: 'ફૂડ સ્કેનર',
    mobileApp: 'મોબાઇલ એપ',
    about: 'અમારા વિશે',
    contact: 'મદદ અને સંપર્ક',
    dashboard: 'મારું ડેશબોર્ડ',
    inventory: 'ખાદ્ય યાદી',
    alerts: 'એક્સપાયરી એલર્ટ',
    history: 'સ્કેન ઇતિહાસ',
    storageGuide: 'સ્ટોરેજ ગાઇડ',
    insights: 'બચત અને રેસીપી',
    assistant: 'AI સહાયક',
    business: 'બેચ QC',
    settings: 'સેટિંગ્સ',
    admin: 'એડમિન',
    startScanningCta: 'સ્કેનિંગ શરૂ કરો',
    workspaceGroup: 'રસોડા વર્કસ્પેસ',
  },
  homeHero: {
    headline: 'તમારા ખોરાકને વધુ સારી રીતે જાણો. બગાડ ઘટાડો. સ્માર્ટ રીતે જીવો.',
    subtitle:
      'દૃશ્ય AI ખોરાક ગુણવત્તા તપાસ, સ્માર્ટ પેન્ટ્રી ટ્રેકિંગ, સમયસર એક્સપાયરી રિમાઇન્ડર અને વિજ્ઞાન આધારિત સ્ટોરેજ માર્ગદર્શન એક જ સ્થળે.',
    primaryCta: 'સ્કેનિંગ શરૂ કરો',
    secondaryCta: 'સુવિધાઓ જુઓ',
    highlightsLine:
      'Gemini Vision તપાસ · પેન્ટ્રી અને એક્સપાયરી કેલેન્ડર · ઇન્સ્ટોલેબલ Android અને iOS PWA · 6 ભાષાઓ',
    previewTag: 'દૃશ્ય તાજગી મૂલ્યાંકન',
    visualCaption: 'સક્રિય રસોડા પેન્ટ્રી સાથે જોડાયેલ જીવંત સપાટી નિરીક્ષણ પૂર્વાવલોકન',
    sampleCardTitle: 'વ્યવસ્થિત તાજગી અને સંગ્રહ સારાંશ',
    sampleCardSub: 'સપાટીની સ્થિતિ, 7-દિવસનો તાજગી અંદાજ અને સુરક્ષિત સ્ટોરેજ સલાહ.',
  },
  homeHighlights: [
    {
      title: 'દૃશ્ય ખોરાક ગુણવત્તા તપાસ',
      description:
        'ફળ, શાકભાજી, બેકરી અને રોજિંદા ખોરાકના ફોટો દ્વારા દબાયેલા ડાઘ, રંગ બદલાવ, ભેજની કમી અને દેખાતી ફૂગ ઓળખો.',
    },
    {
      title: 'સ્માર્ટ પેન્ટ્રી અને એક્સપાયરી કેલેન્ડર',
      description:
        'ફ્રિજ, ક્રિસ્પર, ફ્રીઝર અને અભરાઈની વસ્તુઓને બેસ્ટ-બિફોર, એક્સપાયરી અને યુઝ-બાય તારીખ સાથે ગોઠવો.',
    },
    {
      title: 'સમયસર એક્સપાયરી ચેતવણીઓ',
      description:
        'તમારા ટાઇમઝોન મુજબ 3 દિવસ પહેલાં, 1 દિવસ પહેલાં, એ જ દિવસે અને મુદત વીત્યા પછી રિમાઇન્ડર મળે છે.',
    },
    {
      title: 'ગોપનીયતા-પ્રથમ રચના',
      description:
        'તપાસ પહેલાં બ્રાઉઝરમાં જ ફોટો 640px માં નાનો થાય છે અને કેમેરા EXIF તથા GPS માહિતી આપમેળે દૂર થાય છે.',
    },
  ],
  homeInventoryPreview: {
    eyebrow: 'રસોડા યાદી અને એક્સપાયરી નિયંત્રણ',
    title: 'દરેક શેલ્ફ, સ્ટોરેજ ઝોન અને એક્સપાયરી સમય વ્યવસ્થિત.',
    subtitle:
      'લિસ્ટ, ગ્રીડ અથવા એક્સપાયરી કેલેન્ડરમાં ખોરાક ગોઠવો, વપરાશ અને ખાતરના પરિણામો નોંધો અને બગાડમાં ઘટાડો માપો.',
    bullets: [
      'ફ્રિજ, ક્રિસ્પર, ફ્રીઝર અને કાઉન્ટર ઝોનમાં લિસ્ટ, ગ્રીડ અને એક્સપાયરી કેલેન્ડર વ્યૂ',
      'તમારા ટાઇમઝોન મુજબ 3-દિવસ, 1-દિવસ, અંતિમ દિવસ અને મુદત વીતેલા એલર્ટ',
      'CSV અને પ્રિન્ટેબલ PDF રિપોર્ટ તથા જૂની થતી વસ્તુઓ માટે રેસ્ક્યુ રેસીપી',
    ],
    statsActive: 'સક્રિય વસ્તુઓ',
    statsTracked: 'એક્સપાયરી નોંધાયેલ',
    statsOutcomes: 'નોંધાયેલ પરિણામ',
    openInventoryBtn: 'ખાદ્ય યાદી ખોલો',
    openDashboardBtn: 'મારું ડેશબોર્ડ જુઓ',
  },
  homeAiTechnology: {
    eyebrow: 'પારદર્શક ખાદ્ય વિજ્ઞાન',
    title: 'પ્રામાણિક મર્યાદાઓ સાથે ક્લાઉડ વિઝન બુદ્ધિમત્તા.',
    subtitle:
      'રોજિંદા ઘરેલુ સ્પષ્ટતા માટે બનાવેલ — કેમેરાની તસવીર કે બારકોડ જે સાબિત ન કરી શકે તેનો ક્યારેય ખોટો દાવો કરતું નથી.',
    cloudTitle: 'Gemini Vision વિશ્લેષણ',
    cloudDesc:
      'ચકાસાયેલ સ્કેન વ્યવસ્થિત Gemini Vision તપાસ દ્વારા સપાટીની રચના, રંગ બદલાવ, દેખાતી ફૂગ અને ચોકસાઈ સ્કોર તપાસે છે.',
    fallbackTitle: 'પ્રામાણિક સ્થાનિક સ્થિતિ અને કેશિંગ',
    fallbackDesc:
      'જ્યાં ચકાસાયેલ મોડલ વેઇટ નથી ત્યાં સ્થાનિક TensorFlow સ્કોરિંગ સ્પષ્ટપણે બંધ રાખેલ છે, જ્યારે ઇમેજ હેશિંગ, EXIF દૂર કરવું અને ઓફલાઇન IndexedDB સિંક ચાલુ રહે છે.',
    honestyBanner:
      'મહત્વની નોંધ: દૃશ્ય AI તપાસ માત્ર સપાટીના બાહ્ય ચિહ્નો દર્શાવે છે. તે સાલ્મોનેલા કે લિસ્ટેરિયા જેવા અદ્રશ્ય જીવાણુઓ શોધી શકતી નથી અને લેબોરેટરી તપાસનું સ્થાન લઈ શકતી નથી.',
  },
  mobilePromo: {
    eyebrow: 'ઇન્સ્ટોલ થઈ શકે તેવો મોબાઇલ અનુભવ',
    title: 'Food Quality Identifier તમારી સાથે રાખો.',
    subtitle:
      'અમારી સત્તાવાર Progressive Web App (PWA) દ્વારા સીધા તમારા Android ફોન કે iPhone હોમ સ્ક્રીન પર ઇન્સ્ટોલ કરો — અલગ એપ સ્ટોર ડાઉનલોડની જરૂર નથી.',
    androidLabel: 'Android (Chrome અને Edge)',
    androidSummary:
      'ફૂલસ્ક્રીન કેમેરા સ્કેનિંગ અને ઓફલાઇન પેન્ટ્રી માટે એક-ટેપ ઇન્સ્ટોલ અથવા "Add to Home screen" વાપરો.',
    iosLabel: 'iPhone અને iPad (Safari)',
    iosSummary:
      'Safari Share -> Add to Home Screen દ્વારા સીધા હોમ સ્ક્રીન આઇકન સાથે ઇન્સ્ટોલ કરો.',
    ctaGuide: 'મોબાઇલ ઇન્સ્ટોલ ગાઇડ જુઓ',
    honestNote:
      'આ વેબ પ્લેટફોર્મ પરથી સીધી ઇન્સ્ટોલ થતી સત્તાવાર Progressive Web App (PWA) છે — Google Play કે Apple App Store પર ઉપલબ્ધ નથી.',
    pwaTag: '(Android અને iOS PWA)',
  },
  howItWorksPage: {
    eyebrow: '5-પગલાંની તપાસ પ્રક્રિયા',
    title: 'Food Quality Identifier કેવી રીતે કામ કરે છે',
    subtitle:
      'રસોડામાં ફોટો પાડવાથી લઈને વ્યવસ્થિત તાજગી ટ્રેકિંગ અને સમયસર ચેતવણીઓ સુધી.',
    steps: [
      {
        step: '01',
        title: 'સ્પષ્ટ ખોરાકનો ફોટો પાડો અથવા અપલોડ કરો',
        detail:
          'તમારા ડિવાઇસમાંથી JPG, PNG, WebP કે GIF પસંદ કરો અથવા સારા અજવાળામાં ફોન કેમેરાથી સીધો ફોટો લો.',
        note: 'પેકેટવાળા ઉત્પાદનો માટે સ્કેનર પેજ પર વૈકલ્પિક બારકોડ મોડ પણ ઉપલબ્ધ છે.',
      },
      {
        step: '02',
        title: 'ડિવાઇસ પર ગોપનીયતા કમ્પ્રેશન અને EXIF દૂર કરવું',
        detail:
          'બ્રાઉઝરમાંથી બહાર મોકલતા પહેલાં ફોટો 640px માં બદલાય છે — જેનાથી કેમેરા EXIF અને GPS લોકેશન આપમેળે દૂર થાય છે.',
        note: 'SHA-256 હેશિંગ સમાન ફોટો પર ફરીથી વધારાના AI કોલ ટાળે છે.',
      },
      {
        step: '03',
        title: 'વ્યવસ્થિત દૃશ્ય AI ગુણવત્તા તપાસ',
        detail:
          'Gemini Vision સપાટીની રચના, રંગ બદલાવ, ભેજ અને દેખાતી ખામીઓ તપાસીને સ્પષ્ટ વિશ્વાસ સ્કોર આપે છે.',
        note: 'ઝાંખા કે અંધારા ફોટોમાં અંદાજ લગાવવાને બદલે પરિણામ અસ્પષ્ટ (Inconclusive) બતાવાય છે.',
      },
      {
        step: '04',
        title: 'વિગતવાર પરિણામો અને સ્ટોરેજ સલાહ જુઓ',
        detail:
          '7-દિવસની ફ્રિજ વિરુદ્ધ રૂમ તાપમાનની સરખામણી, સ્ટોરેજ ગાઇડ, 6 ભાષામાં અવાજમાં વાંચન અને FDA રિકોલ તપાસ જુઓ.',
        note: 'યાદ રાખો: દૃશ્ય તપાસ માત્ર રોજિંદા ઉપયોગમાં મદદ કરે છે અને અદ્રશ્ય બેક્ટેરિયા તપાસતી નથી.',
      },
      {
        step: '05',
        title: 'ખાદ્ય યાદીમાં સાચવો અને એક્સપાયરી એલર્ટ મેળવો',
        detail:
          'જથ્થો, ખરીદી તારીખ, બેસ્ટ-બિફોર / યુઝ-બાય તારીખ અને ઝોન સાચવો જેથી સમયસર એલર્ટ મળે.',
        note: 'તમારા ડેશબોર્ડ પર વપરાયેલ, ખાતર અને કાઢી નાખેલ પરિણામો જુઓ.',
      },
    ],
    ctaPrimary: 'હવે ફૂડ સ્કેનર અજમાવો',
    ctaSecondary: 'બધી સુવિધાઓ જુઓ',
  },
  featuresPage: {
    eyebrow: 'પ્લેટફોર્મ રચના',
    title: 'ખોરાકનો બગાડ ઘટાડવા બનાવેલી દરેક સુવિધા',
    subtitle:
      'Food Quality Identifier 2.0 ની દરેક સુવિધા જુઓ — વાસ્તવિક રસોડા અને જવાબદાર ઉપયોગ માટે બનાવેલ.',
    sections: [
      {
        id: 'ai-scanning',
        category: '01 · મુખ્ય વિઝન',
        title: 'AI ખોરાક ગુણવત્તા સ્કેનિંગ',
        description:
          'ફળો, પાંદડાવાળા શાકભાજી, બેકરી, ડેરી અને બચેલા ખોરાક માટે ડ્રેગ-એન્ડ-ડ્રોપ અને મોબાઇલ કેમેરા વર્કસ્પેસ.',
        bullets: [
          'અસલી ફોટો અપલોડ અને કેમેરા સાથે તરત નમૂના પ્રીસેટ',
          'દબાયેલા ડાઘ, રંગ બદલાવ, સૂકાપણું અને ફૂગ જેવા ધબ્બાની વિગત',
          'ઓછા અજવાળા કે ઝાંખા ફોટો માટે અનિશ્ચિત (Inconclusive) સુરક્ષા',
        ],
        actionLabel: 'ફૂડ સ્કેનર ખોલો',
        targetPage: 'scanner',
      },
      {
        id: 'gemini-vision',
        category: '02 · ક્લાઉડ વિશ્લેષણ',
        title: 'Gemini Vision એકીકરણ',
        description:
          'સર્વર-સાઇડ ચકાસાયેલ Gemini Vision તપાસ ખોરાકની ઓળખ, તાજગી સ્કોર અને સ્ટોરેજ ગણતરી આપે છે.',
        bullets: [
          'Express અને Cloudflare Workers પર સુરક્ષિત API કી રક્ષણ',
          'ફ્રિજ, ક્રિસ્પર અને કાઉન્ટર બદલતાં તરત તાજગી પુનઃગણતરી',
          '6 ભાષામાં UI અને વોઇસ રીડઆઉટ સપોર્ટ',
        ],
        actionLabel: 'વિઝન સ્કેનર શરૂ કરો',
        targetPage: 'scanner',
      },
      {
        id: 'edge-fallback',
        category: '03 · પ્રામાણિક ફોલબેક',
        title: 'પારદર્શક ફોલબેક અને ઓફલાઇન તૈયારી',
        description:
          'ખોટા સ્થાનિક સ્કોર બતાવવાને બદલે અચકાસાયેલ સ્થાનિક સ્કોરિંગ બંધ રાખેલ છે, જ્યારે ઓફલાઇન IndexedDB પેન્ટ્રી કેશ અને ફોટો ચકાસણી ચાલુ રહે છે.',
        bullets: [
          'ક્લાઉડ AI માટે ઇન્ટરનેટ કે લોગિન જરૂરી હોય ત્યારે સ્પષ્ટ સૂચના',
          'સાચવેલી યાદી, સ્ટોરેજ ગાઇડ અને સ્કેન લોગની સંપૂર્ણ ઓફલાઇન ઍક્સેસ',
          'અપલોડ પહેલાં EXIF દૂર કરવું અને 5 MB સાઇઝ તપાસ',
        ],
        actionLabel: 'સ્ટોરેજ ગાઇડ ખોલો',
        targetPage: 'storage-guide',
      },
      {
        id: 'inventory',
        category: '04 · પેન્ટ્રી નિયંત્રણ',
        title: 'સ્માર્ટ ખાદ્ય યાદી (Inventory)',
        description:
          'ગ્રીડ, લિસ્ટ અને એક્સપાયરી કેલેન્ડર વ્યૂ સાથે સંપૂર્ણ ઘરેલુ પેન્ટ્રી સંચાલન જેથી ફ્રિજમાં કંઈ બગડે નહીં.',
        bullets: [
          'જથ્થો, એકમ, ખરીદી તારીખ, ચકાસાયેલ એક્સપાયરી તારીખ અને ઝોન ટ્રેક કરો',
          'એક ક્લિકમાં વપરાયેલ, ખાતર કે કાઢી નાખેલ નોંધો',
          'કોઈપણ સમયે સંપૂર્ણ યાદી CSV તરીકે ડાઉનલોડ કરો',
        ],
        actionLabel: 'ખાદ્ય યાદી ખોલો',
        targetPage: 'inventory',
      },
      {
        id: 'reminders',
        category: '05 · સૂચનાઓ',
        title: 'એક્સપાયરી રિમાઇન્ડર અને કેલેન્ડર',
        description:
          'ટાઇમઝોન મુજબ આજ, 1-દિવસ, 3-દિવસ, 7-દિવસ અને મુદત વીતેલા વિભાગોમાં બધી વસ્તુઓની તપાસ કરે છે.',
        bullets: [
          'તમારા સ્થાનિક ટાઇમઝોન (ડિફોલ્ટ Asia/Kolkata) મુજબ રિમાઇન્ડર સમય',
          'ઇન-એપ એલર્ટ કેન્દ્ર અને વૈકલ્પિક બ્રાઉઝર વેબ પુશ ચેતવણીઓ',
          'ખાતા પહેલાં ગંધ, રચના અને પેકેટ સીલ તપાસવાની ફરજિયાત સલામતી નોંધ',
        ],
        actionLabel: 'એક્સપાયરી એલર્ટ ખોલો',
        targetPage: 'notifications',
      },
      {
        id: 'storage',
        category: '06 · માર્ગદર્શન',
        title: 'ખાદ્ય સંગ્રહ અને સલામતી ગાઇડ',
        description:
          'શ્રેણી મુજબ યોગ્ય તાપમાન, ભેજ નિયંત્રણ, ઇથિલીન અલગ રાખવાની ટિપ્સ અને બગાડના ચિહ્નો.',
        bullets: [
          'તાજા ફળો, શાકભાજી, ડેરી, બેકરી, રાંધેલ ખોરાક અને પેન્ટ્રી માટે કાર્ડ',
          'સ્પષ્ટ તાપમાન મર્યાદા અને આદર્શ શેલ્ફ સ્થાન',
          'સ્કેનર પરિણામોમાંથી સીધી વ્યવહારુ રસોડા સલાહ',
        ],
        actionLabel: 'સ્ટોરેજ ગાઇડ વાંચો',
        targetPage: 'storage-guide',
      },
      {
        id: 'history-dashboard',
        category: '07 · વિશ્લેષણ અને લોગ',
        title: 'વ્યક્તિગત ડેશબોર્ડ અને સ્કેન ઇતિહાસ',
        description:
          'એક્સપાયર થતી વસ્તુઓ, સ્ટોરેજ ઝોન વિભાજન, તાજેતરના સ્કેન અને ખોરાક બચત અસર જુઓ.',
        bullets: [
          'આજ, 3 દિવસમાં, 7 દિવસમાં અને મુદત વીતેલી વસ્તુઓની જીવંત ગણતરી',
          'ફોટો AI અને બારકોડ તપાસ મુજબ ફિલ્ટર કરી શકાય તેવો ઇતિહાસ',
          'જૂની વસ્તુઓ વાપરવા રેસ્ક્યુ રેસીપી અને AI રસોઈ સહાયક',
        ],
        actionLabel: 'મારું ડેશબોર્ડ ખોલો',
        targetPage: 'dashboard',
      },
    ],
  },
  mobileAppPage: {
    eyebrow: 'મોબાઇલ અને ક્રોસ-ડિવાઇસ ઍક્સેસ',
    title: 'Android અને iOS પર Food Quality Identifier ઇન્સ્ટોલ કરો',
    subtitle:
      'અમારી સત્તાવાર Progressive Web App (PWA) દ્વારા સીધા તમારા ફોનની હોમ સ્ક્રીન પરથી મોબાઇલ એપની જેમ ઉપયોગ કરો.',
    distributionTitle: 'સત્તાવાર PWA વિતરણ નોંધ',
    distributionBody:
      'Food Quality Identifier આ સુરક્ષિત વેબ ડોમેન પરથી સીધી ઇન્સ્ટોલ થઈ શકે તેવી Progressive Web App (PWA) તરીકે આપવામાં આવે છે — કોઈ થર્ડ-પાર્ટી APK, Google Play Store કે Apple App Store દ્વારા નહીં.',
    androidTitle: 'Android પર ઇન્સ્ટોલ કરો (Chrome અથવા Edge)',
    androidSubtitle:
      'Google Chrome, Microsoft Edge અથવા Samsung Internet ધરાવતા આધુનિક Android ફોન પર ચાલે છે.',
    androidSteps: [
      {
        title: '1. Android પર Chrome માં આ સાઇટ ખોલો',
        body: 'HTTPS પર Google Chrome માં Food Quality Identifier વેબ એપ ખોલો.',
      },
      {
        title: '2. "એપ ઇન્સ્ટોલ કરો" દબાવો અથવા બ્રાઉઝર મેનૂ ખોલો',
        body: 'નીચે ઉપલબ્ધ હોય ત્યારે "એપ ઇન્સ્ટોલ કરો" દબાવો, અથવા Chrome ના ઉપર-જમણે ત્રણ ટપકાં મેનૂ ખોલો.',
      },
      {
        title: '3. "Install app" અથવા "Add to Home screen" પસંદ કરો',
        body: 'તમારી Android હોમ સ્ક્રીન પર આઇકન ઉમેરવાની પુષ્ટિ કરો.',
      },
      {
        title: '4. રસોડામાં ફૂલસ્ક્રીન ખોલો',
        body: 'ઓફલાઇન પેન્ટ્રી અને ઝડપી કેમેરા સાથે સીધા હોમ સ્ક્રીનથી શરૂ કરો.',
      },
    ],
    iosTitle: 'iPhone અને iPad પર ઇન્સ્ટોલ કરો (Safari)',
    iosSubtitle: 'Apple iOS Safari દ્વારા સીધી હોમ-સ્ક્રીન PWA ઇન્સ્ટોલેશન સપોર્ટ કરે છે.',
    iosSteps: [
      {
        title: '1. Apple Safari માં આ સાઇટ ખોલો',
        body: 'તમારા iPhone કે iPad પર સીધા Safari માં ખોલો (સોશિયલ એપની અંદરના બ્રાઉઝરમાં નહીં).',
      },
      {
        title: '2. Safari Share આઇકન દબાવો',
        body: 'નીચેના ટૂલબાર (અથવા iPad માં ઉપર જમણે) પર Share બટન દબાવો.',
      },
      {
        title: '3. સ્ક્રોલ કરી "Add to Home Screen" દબાવો',
        body: '"Add to Home Screen" પસંદ કરો, નામ તપાસો અને ઉપર "Add" દબાવો.',
      },
      {
        title: '4. નેટિવ એપની જેમ સ્વચ્છ રીતે ચલાવો',
        body: 'ફૂલ-સ્ક્રીન રસોડા ઇન્ટરફેસ માટે iOS હોમ સ્ક્રીન પર નવા આઇકન પર ટેપ કરો.',
      },
    ],
    benefitsTitle: 'મોબાઇલ વેબ એપ કેમ ઇન્સ્ટોલ કરવી',
    benefits: [
      {
        title: 'ત્વરિત કેમેરા સ્કેનિંગ',
        body: 'એક ટેપમાં ખોલીને ફળોનો ફોટો લો અથવા સુસંગત બારકોડ સ્કેન કરો.',
      },
      {
        title: 'ઓફલાઇન પેન્ટ્રી ઍક્સેસ',
        body: 'નબળા Wi-Fi વખતે પણ તમારી સાચવેલી યાદી અને સ્ટોરેજ ગાઇડ IndexedDB માં ઉપલબ્ધ રહે છે.',
      },
      {
        title: 'આપમેળે અપડેટ અને ઓછો ડેટા',
        body: 'ખૂબ ઓછી જગ્યા રોકે છે અને બેકગ્રાઉન્ડમાં આપમેળે અપડેટ થાય છે.',
      },
    ],
  },
  aboutPage: {
    eyebrow: 'Food Quality Identifier વિશે',
    title: 'રોજિંદા રસોડા માટે વ્યવહારુ ખાદ્ય વિજ્ઞાન અને જવાબદાર AI.',
    subtitle:
      'અમે પારદર્શક ડિજિટલ સાધનો બનાવીએ છીએ જે ઘરોને બગાડ વહેલો ઓળખવામાં, ખોરાક યોગ્ય રાખવામાં અને બિનજરૂરી બગાડ ઘટાડવામાં મદદ કરે છે.',
    missionTitle: 'અમારું મિશન',
    missionBody:
      'લાખો ટન ખાવાલાયક ફળો, બેકરી અને ફ્રિજનો ખોરાક સમય પહેલાં ફેંકી દેવાય છે અથવા ભૂલાઈ જાય છે. દૃશ્ય તપાસ, એક્સપાયરી ટ્રેકિંગ અને સંગ્રહ જ્ઞાનને દરેક માટે સરળ બનાવવું અમારું લક્ષ્ય છે.',
    visionTitle: 'અમારું વિઝન',
    visionBody:
      'એક આધુનિક રસોડું સાથી જ્યાં દૃશ્ય ખોરાક તપાસ, સ્માર્ટ પેન્ટ્રી એલર્ટ અને ખુલ્લા ઉત્પાદન ડેટાબેઝ પારદર્શક રીતે સાથે કામ કરે.',
    techTitle: 'અમારી ટેકનોલોજી',
    techBody:
      'Food Quality Identifier માં Gemini Vision વિશ્લેષણ, Cloudflare Workers + Express આર્કિટેક્ચર, Firebase લોગિન અને Firestore સિંક, IndexedDB કેશિંગ અને Open Food Facts તથા FSSAI ચકાસણી સામેલ છે.',
    principlesTitle: 'જવાબદાર AI અને ખાદ્ય સલામતી સિદ્ધાંતો',
    principles: [
      {
        title: 'માત્ર દૃશ્ય તપાસ — લેબોરેટરી પુરાવો નહીં',
        body: 'ફોટો સપાટીની ફૂગ, દબાણ કે કરમાવું બતાવે છે — સાલ્મોનેલા કે લિસ્ટેરિયા જેવા અદ્રશ્ય જીવાણુ નહીં. આ મર્યાદા દરેક પરિણામ પર સ્પષ્ટ દર્શાવાય છે.',
      },
      {
        title: 'પ્રામાણિક વિશ્વાસ અને અસ્પષ્ટ સ્થિતિ',
        body: 'અજવાળું કે સ્પષ્ટતા ઓછી હોય ત્યારે ખોટા ઊંચા અંક આપવાને બદલે સ્કેન અસ્પષ્ટ (Inconclusive) બતાવાય છે.',
      },
      {
        title: 'ડિવાઇસ પર ગોપનીયતા તૈયારી',
        body: 'અપલોડ પહેલાં ફોટો બ્રાઉઝરમાં નાનો થાય છે, જેનાથી EXIF અને GPS લોકેશન આપમેળે દૂર થાય છે.',
      },
      {
        title: 'તારીખ સાચવતા પહેલાં વપરાશકર્તા પુષ્ટિ',
        body: 'પેકેટ પરની બેસ્ટ-બિફોર કે યુઝ-બાય તારીખ સાચવતા પહેલાં અસલી પેકેટ સાથે ચકાસણી જરૂરી છે.',
      },
    ],
  },
  contactPage: {
    eyebrow: 'સહાય અને માર્ગદર્શન',
    title: 'સંપર્ક અને સહાય કેન્દ્ર',
    subtitle:
      'સીધો પ્રતિસાદ મોકલો, અમારી ટીમ સાથે સંદેશ વ્યવહાર ખોલો અથવા સામાન્ય સ્કેનિંગ પ્રશ્નોના ઉકેલ જુઓ.',
    troubleshootingTitle: 'ઝડપી સમસ્યા નિવારણ માર્ગદર્શિકા',
    troubleshootingItems: [
      {
        title: 'સ્કેન અસ્પષ્ટ (Inconclusive) કે ઝાંખો દેખાય છે?',
        tip: 'સાદા બેકગ્રાઉન્ડ અને સારા અજવાળામાં કેમેરાને 20–30 સેમી દૂર રાખી સ્પષ્ટ ફોકસમાં ફોટો પાડો.',
      },
      {
        title: 'ફોટો અપલોડ રદ થયો?',
        tip: 'ચકાસો કે ફાઇલ JPG, PNG, WebP કે GIF છે અને 5 MB થી નાની છે. ભારે RAW ફાઇલો સપોર્ટેડ નથી.',
      },
      {
        title: 'બારકોડ સ્કેન થતો નથી કે યાદીમાં નથી?',
        tip: 'વળેલા પેકેટ કે ચમકથી લાઇન અસ્પષ્ટ થઈ શકે — નંબર જાતે લખો અથવા AI લેબલ રીડ વાપરો. બધા સ્થાનિક ઉત્પાદનો જાહેર ડેટાબેઝમાં નથી હોતા.',
      },
      {
        title: 'એક્સપાયરી બ્રાઉઝર એલર્ટ દેખાતા નથી?',
        tip: 'બ્રાઉઝર સાઇટ સેટિંગ્સમાં નોટિફિકેશન ચાલુ કરો અને સેટિંગ્સમાં ટાઇમઝોન તપાસો.',
      },
    ],
    feedbackCardTitle: 'પ્રતિસાદ મોકલો અથવા સમસ્યા જણાવો',
    feedbackCardSubtitle:
      'તમારો સંદેશ સીધો અમારા પ્લેટફોર્મ ફીડબેક કતારમાં નોંધાય છે (લોગિન ખાતા Firestore માં અને ગેસ્ટ સ્થાનિક રીતે સાચવે છે).',
    ratingHelpful: 'સારી રીતે ચાલે છે / ઉપયોગી',
    ratingNeedsWork: 'સુધારાની જરૂર / સમસ્યા',
    subjectLabel: 'વિષય અથવા ખોરાકની વસ્તુ',
    subjectPlaceholder: 'દા.ત. સ્ટ્રોબેરી સ્કેન, એક્સપાયરી કેલેન્ડર, મોબાઇલ PWA',
    messageLabel: 'તમારો સંદેશ',
    messagePlaceholder: 'વિગતો, સૂચનો અથવા ધ્યાનમાં આવેલી કોઈ સમસ્યા લખો...',
    submitBtn: 'પ્રતિસાદ મોકલો',
    sentMsg: 'આભાર — તમારો પ્રતિસાદ નોંધાઈ ગયો છે.',
    inboxCardTitle: 'સીધો ટીમ સપોર્ટ ઇનબોક્સ',
    inboxCardDesc:
      'ચકાસાયેલ ખાતાવાળા સાઇન-ઇન વપરાશકર્તાઓ Assistant ટીમ ઇનબોક્સમાં એડમિન સાથે સીધી વાતચીત કરી શકે છે.',
    openInboxBtn: 'સપોર્ટ અને AI સહાયક ખોલો',
  },
  barcodeSection15: {
    title: 'સુસંગત ઉત્પાદન બારકોડ સ્કેન કરો',
    subtitle:
      'ઉપલબ્ધ ઉત્પાદન માહિતી જોવા માટે સુસંગત બારકોડ સ્કેન કરો. બારકોડ સુસંગતતા અને ઉત્પાદન માહિતીની ઉપલબ્ધતા બદલાઈ શકે છે.',
    supportedTitle: 'સપોર્ટેડ ફોર્મેટ અને કેટેલોગ મર્યાદા',
    supportedFormats:
      'EAN-13, EAN-8, UPC-A, UPC-E, Code 128, Code 93, Code 39, ITF, Codabar, QR / GS1 Digital Link, Data Matrix, Aztec, PDF-417 અને 14-અંકનું FSSAI લાઇસન્સ ચકાસણી સપોર્ટ કરે છે.',
    limitationNotice:
      'બારકોડ શોધ માત્ર ઉપલબ્ધ કેટેલોગ પોષણ, એલર્જી અને રજિસ્ટ્રી માહિતી આપે છે. બારકોડ સ્કેન કરવાથી ખોરાકની હાલની તાજગી, બગાડ કે જીવાણુ સુરક્ષા નક્કી થતી નથી.',
    unsupportedHint:
      'અસુસંગત બારકોડ અથવા યાદીમાં ન હોય તેવી વસ્તુ? તમે છાપેલી બેસ્ટ-બિફોર કે યુઝ-બાય તારીખ સાથે વસ્તુ જાતે ઉમેરી શકો છો.',
  },
};

const ES_REDESIGN: RedesignCopy = {
  nav: {
    home: 'Inicio',
    features: 'Funciones',
    howItWorks: 'Cómo Funciona',
    scanner: 'Escáner',
    mobileApp: 'App Móvil',
    about: 'Nosotros',
    contact: 'Contacto y Ayuda',
    dashboard: 'Mi Panel',
    inventory: 'Inventario',
    alerts: 'Alertas',
    history: 'Historial',
    storageGuide: 'Guía de Conservación',
    insights: 'Ahorro y Recetas',
    assistant: 'Asistente IA',
    business: 'QC Lotes',
    settings: 'Preferencias',
    admin: 'Admin',
    startScanningCta: 'Iniciar Escaneo',
    workspaceGroup: 'Espacio de Cocina',
  },
  homeHero: {
    headline: 'Conoce Mejor Tu Comida. Desperdicia Menos. Vive Más Inteligente.',
    subtitle:
      'Inspección visual alimentaria con IA, gestión estructurada de despensa, recordatorios de caducidad según tu zona horaria y guías de conservación basadas en evidencia.',
    primaryCta: 'Iniciar Escaneo',
    secondaryCta: 'Explorar Funciones',
    highlightsLine:
      'Inspección Gemini Vision · Despensa y Calendario · PWA Instalable Android e iOS · 6 Idiomas',
    previewTag: 'Evaluación Visual de Frescura',
    visualCaption: 'Vista previa de inspección superficial en tiempo real sincronizada con tu despensa',
    sampleCardTitle: 'Resumen de Frescura y Conservación',
    sampleCardSub: 'Estado superficial calibrado, previsión de 7 días y consejos de almacenamiento.',
  },
  homeHighlights: [
    {
      title: 'Evaluación Visual de Alimentos',
      description:
        'Sube o fotografía frutas, verduras, pan y alimentos diarios para detectar magulladuras, pardeamiento, deshidratación y signos visibles de moho.',
    },
    {
      title: 'Despensa Inteligente y Calendario',
      description:
        'Organiza alimentos entre frigorífico, cajón de verduras, congelador y despensa con seguimiento de fechas de consumo preferente y caducidad.',
    },
    {
      title: 'Alertas Puntuales de Caducidad',
      description:
        'Los recordatorios según tu zona horaria avisan 3 días antes, 1 día antes, el mismo día y cuando vencen.',
    },
    {
      title: 'Privacidad por Arquitectura',
      description:
        'Las fotos se reducen a 640px localmente en tu navegador antes del análisis, eliminando metadatos EXIF y ubicación GPS.',
    },
  ],
  homeInventoryPreview: {
    eyebrow: 'Control de Inventario y Caducidad',
    title: 'Cada estante, zona y fecha límite perfectamente organizados.',
    subtitle:
      'Consulta tus alimentos en vista Lista, Cuadrícula o Calendario, registra consumos o compostaje y mide la reducción de desperdicio.',
    bullets: [
      'Vistas Lista, Cuadrícula y Calendario por nevera, cajón, congelador y encimera',
      'Notificaciones automáticas a 3 días, 1 día, el día límite y vencidos',
      'Exportación CSV e informes PDF además de recetas de aprovechamiento',
    ],
    statsActive: 'Artículos Activos',
    statsTracked: 'Con Fecha',
    statsOutcomes: 'Resultados Registrados',
    openInventoryBtn: 'Abrir Inventario',
    openDashboardBtn: 'Ver Mi Panel',
  },
  homeAiTechnology: {
    eyebrow: 'Ciencia Alimentaria Transparente',
    title: 'Visión en la nube acompañada de límites honestos.',
    subtitle:
      'Diseñado para brindar claridad real en el hogar, sin afirmar jamás lo que una foto o un código de barras no pueden demostrar.',
    cloudTitle: 'Análisis Gemini Vision',
    cloudDesc:
      'Los escaneos autenticados evalúan textura, decoloración, riesgo visible de moho, sensibilidad térmica y nivel de confianza calibrado.',
    fallbackTitle: 'Estado Local Honesto y Caché',
    fallbackDesc:
      'La puntuación local con TensorFlow está deshabilitada explícitamente cuando faltan pesos verificados, manteniendo activo el caché IndexedDB y la limpieza EXIF.',
    honestyBanner:
      'Aviso importante: la inspección visual con IA muestra únicamente signos superficiales visibles. No detecta patógenos invisibles como Salmonella o Listeria y nunca sustituye análisis de laboratorio.',
  },
  mobilePromo: {
    eyebrow: 'Experiencia Móvil Instalable',
    title: 'Lleva Food Quality Identifier contigo.',
    subtitle:
      'Instala la plataforma directamente en la pantalla de inicio de tu Android o iPhone mediante nuestra Progressive Web App (PWA) oficial, sin descargas de tienda.',
    androidLabel: 'Android (Chrome y Edge)',
    androidSummary:
      'Instalación directa con un toque o "Añadir a pantalla de inicio" para escaneo a pantalla completa y acceso sin conexión.',
    iosLabel: 'iPhone y iPad (Safari)',
    iosSummary:
      'Instala desde Safari Compartir -> Añadir a pantalla de inicio con experiencia de aplicación independiente.',
    ctaGuide: 'Ver Guía de Instalación Móvil',
    honestNote:
      'Distribuida oficialmente como Progressive Web App (PWA) instalable desde este sitio web; no está publicada en Google Play ni Apple App Store.',
    pwaTag: '(PWA Android e iOS)',
  },
  howItWorksPage: {
    eyebrow: 'Flujo de Inspección en 5 Pasos',
    title: 'Cómo Funciona Food Quality Identifier',
    subtitle: 'Desde la foto en tu cocina hasta el control organizado de fechas y alertas.',
    steps: [
      {
        step: '01',
        title: 'Toma o Sube una Foto Clara',
        detail:
          'Selecciona archivos JPG, PNG, WebP o GIF o fotografía directamente con buena luz natural o de cocina.',
        note: 'También hay un modo opcional de Código de Barras para alimentos envasados.',
      },
      {
        step: '02',
        title: 'Compresión Local y Eliminación de EXIF',
        detail:
          'Antes de salir de tu dispositivo, la foto se redimensiona a 640px y elimina metadatos EXIF y GPS automáticamente.',
        note: 'El hash SHA-256 evita llamadas repetidas si inspeccionas la misma imagen.',
      },
      {
        step: '03',
        title: 'Evaluación Visual Estructurada por IA',
        detail:
          'Gemini Vision analiza textura superficial, oxidación, retención de humedad y signos visibles asignando confianza calibrada.',
        note: 'Si la foto está borrosa u oscura, se marca como No Concluyente en lugar de adivinar.',
      },
      {
        step: '04',
        title: 'Revisa Resultados y Consejos de Conservación',
        detail:
          'Consulta la proyección de 7 días en nevera vs encimera, lectura por voz en 6 idiomas y búsqueda de alertas FDA.',
        note: 'Recuerda: la inspección visual apoya la revisión diaria y no analiza bacterias invisibles.',
      },
      {
        step: '05',
        title: 'Guarda en Inventario y Recibe Alertas',
        detail:
          'Registra cantidad, compra, fecha de caducidad y zona para recibir alertas oportunas en navegador y app.',
        note: 'Controla alimentos consumidos, compostados o descartados desde tu panel.',
      },
    ],
    ctaPrimary: 'Probar Escáner Ahora',
    ctaSecondary: 'Ver Todas las Funciones',
  },
  featuresPage: {
    eyebrow: 'Arquitectura de Plataforma',
    title: 'Cada Función Pensada para Reducir el Desperdicio',
    subtitle: 'Explora las herramientas integradas en Food Quality Identifier 2.0.',
    sections: [
      {
        id: 'ai-scanning',
        category: '01 · Visión Principal',
        title: 'Escaneo Visual de Calidad con IA',
        description:
          'Área de carga por arrastre y cámara móvil optimizada para frutas, verduras, panadería, lácteos y sobras.',
        bullets: [
          'Muestras instantáneas junto con carga real de fotos y cámara',
          'Desglose visible de golpes, decoloración, sequedad y posible moho',
          'Protección de estado No Concluyente ante poca luz o desenfoque',
        ],
        actionLabel: 'Abrir Escáner',
        targetPage: 'scanner',
      },
      {
        id: 'gemini-vision',
        category: '02 · Análisis Cloud',
        title: 'Integración Gemini Vision',
        description:
          'Inspección autenticada en servidor que ofrece identificación, puntuación de frescura y recálculo según zona.',
        bullets: [
          'Protección de claves API en servidor Express y Cloudflare Workers',
          'Recálculo inmediato entre Nevera, Cajón y Encimera',
          'Lectura de voz y salida localizada en 6 idiomas',
        ],
        actionLabel: 'Iniciar Escáner',
        targetPage: 'scanner',
      },
      {
        id: 'edge-fallback',
        category: '03 · Respaldo Honesto',
        title: 'Estado Local Transparente y Sin Conexión',
        description:
          'La puntuación local sin pesos verificados está deshabilitada para no inventar cifras, mientras el caché IndexedDB sigue activo.',
        bullets: [
          'Aviso claro cuando Cloud AI requiere conexión o cuenta verificada',
          'Acceso sin conexión a despensa guardada, guías e historial',
          'Eliminación de EXIF y límite de 5 MB antes de subir',
        ],
        actionLabel: 'Abrir Guía',
        targetPage: 'storage-guide',
      },
      {
        id: 'inventory',
        category: '04 · Control de Despensa',
        title: 'Inventario Inteligente',
        description: 'Vistas Lista, Cuadrícula y Calendario de Caducidad para no olvidar nada.',
        bullets: [
          'Control de cantidad, compra, fechas confirmadas y zonas',
          'Marca alimentos como consumidos, compostados o descartados en un clic',
          'Exportación completa en CSV cuando la necesites',
        ],
        actionLabel: 'Abrir Inventario',
        targetPage: 'inventory',
      },
      {
        id: 'reminders',
        category: '05 · Notificaciones',
        title: 'Recordatorios y Calendario',
        description: 'Motor por zona horaria para Hoy, 1 día, 3 días, 7 días y Vencidos.',
        bullets: [
          'Configuración ajustada a tu zona horaria',
          'Centro de notificaciones y alertas web opcionales',
          'Recordatorio obligatorio de verificar olor, textura y envase',
        ],
        actionLabel: 'Abrir Alertas',
        targetPage: 'notifications',
      },
      {
        id: 'storage',
        category: '06 · Consejos',
        title: 'Guía de Conservación y Seguridad',
        description: 'Temperaturas prácticas, humedad, etileno y señales visibles de deterioro.',
        bullets: [
          'Fichas para frutas, verduras, lácteos, panadería, sobras y envasados',
          'Rangos de temperatura y estante recomendado',
          'Enlace directo desde resultados hacia medidas prácticas',
        ],
        actionLabel: 'Leer Guía',
        targetPage: 'storage-guide',
      },
      {
        id: 'history-dashboard',
        category: '07 · Analítica',
        title: 'Panel Personal e Historial',
        description: 'Supervisa caducidades próximas, zonas y métricas reales de ahorro.',
        bullets: [
          'Contadores en vivo: Hoy, 3 días, 7 días y Vencidos',
          'Historial filtrable entre análisis con Foto IA y Códigos de Barras',
          'Recetas de rescate y asistente de cocina IA',
        ],
        actionLabel: 'Abrir Mi Panel',
        targetPage: 'dashboard',
      },
    ],
  },
  mobileAppPage: {
    eyebrow: 'Acceso Móvil Multiplataforma',
    title: 'Instala Food Quality Identifier en Android e iOS',
    subtitle:
      'Úsalo como una app dedicada desde la pantalla de inicio con nuestra Progressive Web App (PWA).',
    distributionTitle: 'Aviso Oficial de Distribución PWA',
    distributionBody:
      'Se instala directamente desde este dominio web seguro como Progressive Web App (PWA), no mediante APK de terceros ni en Google Play o Apple App Store.',
    androidTitle: 'Instalar en Android (Chrome o Edge)',
    androidSubtitle: 'Compatible con Chrome, Microsoft Edge y Samsung Internet.',
    androidSteps: [
      { title: '1. Abre este sitio en Chrome', body: 'Visita la aplicación web por HTTPS.' },
      {
        title: '2. Pulsa Instalar App o abre el menú',
        body: 'Pulsa el botón "Instalar App" o el menú de tres puntos arriba a la derecha.',
      },
      {
        title: '3. Elige "Instalar aplicación" o "Añadir a pantalla de inicio"',
        body: 'Confirma para añadir el icono directo a tu dispositivo.',
      },
      {
        title: '4. Abre a pantalla completa en la cocina',
        body: 'Accede con cámara rápida y despensa sin conexión.',
      },
    ],
    iosTitle: 'Instalar en iPhone y iPad (Safari)',
    iosSubtitle: 'Apple iOS permite instalación directa en pantalla de inicio desde Safari.',
    iosSteps: [
      {
        title: '1. Abre este sitio en Apple Safari',
        body: 'Ábrelo directamente en Safari (no en navegadores integrados).',
      },
      {
        title: '2. Pulsa el icono Compartir',
        body: 'Toca el botón con flecha hacia arriba en la barra inferior.',
      },
      {
        title: '3. Selecciona "Añadir a pantalla de inicio"',
        body: 'Confirma el nombre y pulsa "Añadir".',
      },
      {
        title: '4. Inicia sin distracciones',
        body: 'Toca el icono en tu pantalla de inicio.',
      },
    ],
    benefitsTitle: 'Ventajas de la App Web Móvil',
    benefits: [
      {
        title: 'Escaneo Rápido con Cámara',
        body: 'Abre en un toque para fotografiar alimentos o leer códigos de barras.',
      },
      {
        title: 'Despensa Sin Conexión',
        body: 'Tu inventario y guías siguen disponibles localmente en IndexedDB.',
      },
      {
        title: 'Actualizaciones Automáticas',
        body: 'Tamaño ligero y actualización continua sin ocupar espacio de tienda.',
      },
    ],
  },
  aboutPage: {
    eyebrow: 'Sobre Food Quality Identifier',
    title: 'Ciencia alimentaria práctica e IA responsable para el día a día.',
    subtitle:
      'Creamos herramientas claras y transparentes para detectar señales de deterioro a tiempo y evitar el desperdicio.',
    missionTitle: 'Nuestra Misión',
    missionBody:
      'Facilitar la inspección visual, el control de fechas y el almacenamiento correcto para reducir millones de toneladas de desperdicio doméstico.',
    visionTitle: 'Nuestra Visión',
    visionBody:
      'Un compañero de cocina confiable donde visión artificial, recordatorios y registros públicos trabajen con total claridad.',
    techTitle: 'Arquitectura Tecnológica',
    techBody:
      'Combina Gemini Vision, Express + Cloudflare Workers, Firebase Auth y Firestore, caché local IndexedDB y catálogos Open Food Facts + FSSAI.',
    principlesTitle: 'Principios de IA Responsable y Seguridad',
    principles: [
      {
        title: 'Solo Evaluación Visual — Nunca Prueba Microbiológica',
        body: 'Las fotos muestran defectos superficiales, nunca bacterias invisibles como Salmonella o Listeria.',
      },
      {
        title: 'Confianza Honesta y Estado No Concluyente',
        body: 'Si falta luz o nitidez, el sistema informa No Concluyente en vez de inventar puntuaciones.',
      },
      {
        title: 'Privacidad en el Dispositivo',
        body: 'Las imágenes se reducen localmente eliminando EXIF y coordenadas GPS.',
      },
      {
        title: 'Confirmación Manual de Fechas',
        body: 'Cualquier fecha extraída requiere verificación visual con el envase real.',
      },
    ],
  },
  contactPage: {
    eyebrow: 'Soporte y Ayuda',
    title: 'Centro de Contacto y Ayuda',
    subtitle: 'Envía comentarios, abre soporte directo o resuelve dudas habituales.',
    troubleshootingTitle: 'Solución Rápida de Problemas',
    troubleshootingItems: [
      {
        title: '¿Resultado marcado como No Concluyente?',
        tip: 'Coloca la cámara a 20–30 cm con luz uniforme y enfoque nítido sobre una superficie lisa.',
      },
      {
        title: '¿Archivo rechazado al subir?',
        tip: 'Usa JPG, PNG, WebP o GIF menores de 5 MB.',
      },
      {
        title: '¿Código de barras no encontrado?',
        tip: 'Introduce los dígitos manualmente o usa la lectura de etiqueta con IA; no todos los productos locales figuran en Open Food Facts.',
      },
      {
        title: '¿No llegan alertas al navegador?',
        tip: 'Permite las notificaciones del sitio y revisa tu zona horaria en Preferencias.',
      },
    ],
    feedbackCardTitle: 'Enviar Comentarios o Reportar Problema',
    feedbackCardSubtitle:
      'Se guarda en la cola de soporte (Firestore para cuentas autenticadas; local para invitados).',
    ratingHelpful: 'Funciona Bien / Útil',
    ratingNeedsWork: 'Necesita Mejora / Incidencia',
    subjectLabel: 'Tema o Alimento',
    subjectPlaceholder: 'Ej.: Escaneo de fresas, Calendario, Instalación PWA',
    messageLabel: 'Tu Mensaje',
    messagePlaceholder: 'Cuéntanos detalles o sugerencias...',
    submitBtn: 'Enviar Comentario',
    sentMsg: 'Gracias: tu comentario ha sido registrado.',
    inboxCardTitle: 'Buzón Directo con el Equipo',
    inboxCardDesc:
      'Las cuentas verificadas pueden intercambiar mensajes directos con administradores desde el Asistente.',
    openInboxBtn: 'Abrir Soporte y Asistente IA',
  },
  barcodeSection15: {
    title: 'Escanear Código de Barras Compatible',
    subtitle:
      'Escanea códigos de barras compatibles para consultar información disponible del producto. La compatibilidad y disponibilidad de datos pueden variar.',
    supportedTitle: 'Formatos Compatibles y Alcance',
    supportedFormats:
      'Compatible con EAN-13, EAN-8, UPC-A, UPC-E, Code 128, Code 93, Code 39, ITF, Codabar, QR / GS1 Digital Link, Data Matrix, Aztec, PDF-417 y validación FSSAI de 14 dígitos.',
    limitationNotice:
      'La consulta por código de barras aporta únicamente datos nutricionales, alérgenos y registro del catálogo. NO determina frescura actual, deterioro ni seguridad microbiológica.',
    unsupportedHint:
      '¿Formato no compatible o producto ausente? Puedes añadirlo manualmente con su fecha impresa.',
  },
};

const FR_REDESIGN: RedesignCopy = {
  nav: {
    home: 'Accueil',
    features: 'Fonctionnalités',
    howItWorks: 'Fonctionnement',
    scanner: 'Scanner Alimentaire',
    mobileApp: 'App Mobile',
    about: 'À propos',
    contact: 'Contact & Aide',
    dashboard: 'Tableau de Bord',
    inventory: 'Inventaire',
    alerts: 'Alertes Dates',
    history: 'Historique',
    storageGuide: 'Guide Conservation',
    insights: 'Économies & Recettes',
    assistant: 'Assistant IA',
    business: 'Contrôle QC',
    settings: 'Préférences',
    admin: 'Admin',
    startScanningCta: 'Lancer un Scan',
    workspaceGroup: 'Espace Cuisine',
  },
  homeHero: {
    headline: 'Mieux Connaître Vos Aliments. Moins Gaspiller.',
    subtitle:
      'Analyse visuelle par IA, suivi structuré du garde-manger, rappels selon votre fuseau horaire et conseils de conservation fondés sur la science.',
    primaryCta: 'Lancer un Scan',
    secondaryCta: 'Explorer les Fonctions',
    highlightsLine:
      'Inspection Gemini Vision · Garde-Manger & Calendrier · PWA Android & iOS · 6 Langues',
    previewTag: 'Évaluation Visuelle de Fraîcheur',
    visualCaption: 'Aperçu d’inspection optique en direct synchronisé avec votre cuisine',
    sampleCardTitle: 'Synthèse Fraîcheur & Conservation',
    sampleCardSub: 'État de surface calibré, projection sur 7 jours et conseils de stockage.',
  },
  homeHighlights: [
    {
      title: 'Inspection Visuelle par IA',
      description:
        'Photographiez fruits, légumes, pains et produits frais pour repérer meurtrissures, brunissement, déshydratation et traces visibles de moisissure.',
    },
    {
      title: 'Garde-Manger & Calendrier',
      description:
        'Classez vos aliments par réfrigérateur, bac à légumes, congélateur et placard avec suivi DLC et DDM.',
    },
    {
      title: 'Alertes d’Expiration Précises',
      description:
        'Rappels adaptés à votre fuseau horaire à J-3, J-1, le jour même et après échéance.',
    },
    {
      title: 'Confidentialité Intégrée',
      description:
        'Les photos sont redimensionnées localement à 640px dans le navigateur, supprimant EXIF et géolocalisation GPS.',
    },
  ],
  homeInventoryPreview: {
    eyebrow: 'Contrôle d’Inventaire & Dates',
    title: 'Chaque étagère, zone et date limite parfaitement organisées.',
    subtitle:
      'Passez en vue Liste, Grille ou Calendrier, enregistrez vos aliments consommés ou compostés et mesurez vos économies.',
    bullets: [
      'Vues Liste, Grille et Calendrier par zone (frigo, bac, congélateur, comptoir)',
      'Rappels automatisés à 3 jours, 1 jour, le jour J et en retard',
      'Exports CSV, rapports PDF imprimables et recettes anti-gaspi',
    ],
    statsActive: 'Aliments Actifs',
    statsTracked: 'Dates Suivies',
    statsOutcomes: 'Bilans Enregistrés',
    openInventoryBtn: 'Ouvrir l’Inventaire',
    openDashboardBtn: 'Voir Mon Tableau de Bord',
  },
  homeAiTechnology: {
    eyebrow: 'Science Alimentaire Transparente',
    title: 'Vision cloud associée à des limites scientifiques claires.',
    subtitle:
      'Conçu pour la clarté du quotidien sans jamais prétendre prouver ce qu’une photo ou un code-barres ne peut pas mesurer.',
    cloudTitle: 'Analyse Gemini Vision',
    cloudDesc:
      'Les scans authentifiés évaluent texture, décoloration, risque visible de moisissure et score de confiance calibré.',
    fallbackTitle: 'État Local Honnête & Cache',
    fallbackDesc:
      'Le scoring local TensorFlow est explicitement désactivé faute de poids vérifiés, tandis que le hachage client, la suppression EXIF et le cache IndexedDB restent actifs.',
    honestyBanner:
      'Avis important : l’IA visuelle signale uniquement les indices de surface visibles. Elle ne détecte ni Salmonelle ni Listéria et ne remplace jamais un test en laboratoire.',
  },
  mobilePromo: {
    eyebrow: 'Expérience Mobile Installable',
    title: 'Emportez Food Quality Identifier partout.',
    subtitle:
      'Installez l’application directement sur l’écran d’accueil Android ou iPhone via notre Progressive Web App (PWA) officielle.',
    androidLabel: 'Android (Chrome & Edge)',
    androidSummary:
      'Installation en un geste via l’invite navigateur ou "Ajouter à l’écran d’accueil".',
    iosLabel: 'iPhone & iPad (Safari)',
    iosSummary:
      'Installez depuis Safari Partager -> Sur l’écran d’accueil avec icône dédiée.',
    ctaGuide: 'Voir le Guide d’Installation Mobile',
    honestNote:
      'Distribuée officiellement en Progressive Web App (PWA) depuis ce site — non listée sur Google Play ou Apple App Store.',
    pwaTag: '(PWA Android & iOS)',
  },
  howItWorksPage: {
    eyebrow: 'Processus en 5 Étapes',
    title: 'Comment Fonctionne Food Quality Identifier',
    subtitle: 'De la prise de photo en cuisine jusqu’aux alertes de conservation.',
    steps: [
      {
        step: '01',
        title: 'Prenez ou Importez une Photo Nette',
        detail: 'Importez JPG, PNG, WebP ou GIF ou utilisez l’appareil photo sous un bon éclairage.',
        note: 'Un mode Code-Barres secondaire existe aussi pour les produits emballés.',
      },
      {
        step: '02',
        title: 'Compression Locale & Suppression EXIF',
        detail:
          'Avant envoi, l’image est réduite à 640px sur votre appareil et les balises EXIF/GPS sont effacées.',
        note: 'Le hachage SHA-256 évite les requêtes IA redondantes.',
      },
      {
        step: '03',
        title: 'Inspection Visuelle IA Structurée',
        detail:
          'Gemini Vision évalue texture, oxydation, humidité et défauts visibles avec un score de confiance explicite.',
        note: 'Une photo floue ou sombre est marquée Peu Concluante au lieu de deviner.',
      },
      {
        step: '04',
        title: 'Consultez Résultats & Conseils',
        detail:
          'Comparez 7 jours au réfrigérateur ou à température ambiante, écoutez le résumé vocal en 6 langues et vérifiez les rappels FDA.',
        note: 'Rappel : le contrôle visuel aide au tri et ne teste pas les bactéries invisibles.',
      },
      {
        step: '05',
        title: 'Ajoutez à l’Inventaire & Recevez des Alertes',
        detail:
          'Enregistrez quantité, achat, date limite et zone pour recevoir des rappels précis.',
        note: 'Suivez les bilans consommés, compostés ou jetés depuis votre tableau de bord.',
      },
    ],
    ctaPrimary: 'Essayer le Scanner',
    ctaSecondary: 'Voir Toutes les Fonctions',
  },
  featuresPage: {
    eyebrow: 'Architecture de la Plateforme',
    title: 'Chaque Fonction Conçue Contre le Gaspillage',
    subtitle: 'Découvrez chaque module intégré à Food Quality Identifier 2.0.',
    sections: [
      {
        id: 'ai-scanning',
        category: '01 · Vision Principale',
        title: 'Scan Visuel IA de Fraîcheur',
        description:
          'Import glisser-déposer et caméra mobile adaptés aux fruits, légumes, boulangerie, produits laitiers et restes.',
        bullets: [
          'Exemples instantanés et capture photo réelle',
          'Détail visible des chocs, taches, déshydratation et moisissures',
          'Sécurité Peu Concluante si la netteté est insuffisante',
        ],
        actionLabel: 'Ouvrir le Scanner',
        targetPage: 'scanner',
      },
      {
        id: 'gemini-vision',
        category: '02 · Analyse Cloud',
        title: 'Intégration Gemini Vision',
        description:
          'Inspection authentifiée côté serveur pour identification, score de fraîcheur et recalibrage par zone.',
        bullets: [
          'Clés API protégées côté serveur Express et Cloudflare Workers',
          'Recalcul en direct entre Frigo, Bac et Comptoir',
          'Synthèse vocale et interface en 6 langues',
        ],
        actionLabel: 'Lancer le Scanner',
        targetPage: 'scanner',
      },
      {
        id: 'edge-fallback',
        category: '03 · Repli Honnête',
        title: 'Mode Hors Ligne Transparent',
        description:
          'Les scores locaux non calibrés restent désactivés pendant que le cache IndexedDB conserve vos données hors ligne.',
        bullets: [
          'Indication claire lorsque le Cloud IA requiert réseau ou compte vérifié',
          'Accès hors ligne aux aliments enregistrés, guides et historique',
          'Suppression EXIF client et limite 5 Mo',
        ],
        actionLabel: 'Ouvrir le Guide',
        targetPage: 'storage-guide',
      },
      {
        id: 'inventory',
        category: '04 · Garde-Manger',
        title: 'Inventaire Intelligent',
        description: 'Vues Liste, Grille et Calendrier des dates limites.',
        bullets: [
          'Quantités, dates d’achat, dates confirmées et zones de stockage',
          'Statut consommé, composté ou jeté en un clic',
          'Export CSV complet à tout moment',
        ],
        actionLabel: 'Ouvrir l’Inventaire',
        targetPage: 'inventory',
      },
      {
        id: 'reminders',
        category: '05 · Notifications',
        title: 'Rappels & Calendrier',
        description: 'Évaluation par fuseau horaire : Aujourd’hui, 1j, 3j, 7j et Expirés.',
        bullets: [
          'Rappels calés sur votre fuseau horaire',
          'Centre d’alertes et notifications navigateur Web Push',
          'Rappel systématique de contrôler odeur, texture et emballage',
        ],
        actionLabel: 'Ouvrir les Alertes',
        targetPage: 'notifications',
      },
      {
        id: 'storage',
        category: '06 · Conseils',
        title: 'Guide de Conservation & Sécurité',
        description: 'Températures idéales, humidité, séparation éthylène et signes de dégradation.',
        bullets: [
          'Fiches dédiées fruits, légumes, laitiers, pain, restes et conserves',
          'Plages de température et zone recommandée',
          'Accès direct depuis chaque résultat de scan',
        ],
        actionLabel: 'Lire le Guide',
        targetPage: 'storage-guide',
      },
      {
        id: 'history-dashboard',
        category: '07 · Analytique',
        title: 'Tableau de Bord & Historique',
        description: 'Suivez les échéances proches, la répartition par zone et l’anti-gaspi.',
        bullets: [
          'Compteurs en direct : Aujourd’hui, 3 jours, 7 jours, En retard',
          'Historique filtrable Photo IA et Code-Barres',
          'Idées recettes anti-gaspi et Assistant cuisine',
        ],
        actionLabel: 'Ouvrir Mon Tableau de Bord',
        targetPage: 'dashboard',
      },
    ],
  },
  mobileAppPage: {
    eyebrow: 'Accès Mobile Multi-Appareils',
    title: 'Installer Food Quality Identifier sur Android & iOS',
    subtitle:
      'Utilisez la plateforme comme une application dédiée via notre Progressive Web App (PWA).',
    distributionTitle: 'Notice Officielle de Distribution PWA',
    distributionBody:
      'Distribuée directement en Progressive Web App (PWA) depuis ce domaine sécurisé — sans fichier APK tiers ni publication Google Play / App Store.',
    androidTitle: 'Installer sur Android (Chrome ou Edge)',
    androidSubtitle: 'Fonctionne sous Chrome, Microsoft Edge et Samsung Internet.',
    androidSteps: [
      { title: '1. Ouvrez ce site dans Chrome', body: 'Accédez à l’application en HTTPS.' },
      {
        title: '2. Appuyez sur Installer l’application',
        body: 'Utilisez le bouton ci-dessous ou le menu trois points en haut à droite.',
      },
      {
        title: '3. Validez "Ajouter à l’écran d’accueil"',
        body: 'L’icône apparaît immédiatement sur votre écran d’accueil.',
      },
      {
        title: '4. Ouvrez en plein écran',
        body: 'Profitez de la caméra rapide et du cache hors ligne.',
      },
    ],
    iosTitle: 'Installer sur iPhone & iPad (Safari)',
    iosSubtitle: 'Safari iOS prend en charge l’installation directe sur l’écran d’accueil.',
    iosSteps: [
      { title: '1. Ouvrez le site dans Safari', body: 'Utilisez directement Apple Safari.' },
      { title: '2. Touchez Partager', body: 'Icône carrée avec flèche vers le haut.' },
      {
        title: '3. Touchez "Sur l’écran d’accueil"',
        body: 'Vérifiez le nom et appuyez sur Ajouter.',
      },
      { title: '4. Lancez en mode autonome', body: 'Ouvrez depuis votre écran d’accueil.' },
    ],
    benefitsTitle: 'Pourquoi Installer la PWA',
    benefits: [
      { title: 'Scan Caméra Instantané', body: 'Un geste suffit depuis le plan de travail.' },
      {
        title: 'Accès Hors Ligne',
        body: 'Votre inventaire et vos guides restent en cache IndexedDB.',
      },
      {
        title: 'Mises à Jour Automatiques',
        body: 'Léger et toujours à jour sans téléchargement manuel.',
      },
    ],
  },
  aboutPage: {
    eyebrow: 'À Propos',
    title: 'Science alimentaire pratique et IA responsable au quotidien.',
    subtitle:
      'Des outils clairs et transparents pour repérer tôt les signes d’altération et limiter le gaspillage.',
    missionTitle: 'Notre Mission',
    missionBody:
      'Rendre l’inspection visuelle, le suivi des dates et les bonnes pratiques de stockage accessibles sans friction.',
    visionTitle: 'Notre Vision',
    visionBody:
      'Un compagnon de cuisine transparent unissant vision par IA, rappels fiables et données publiques vérifiables.',
    techTitle: 'Architecture Technique',
    techBody:
      'Combine Gemini Vision, Express + Cloudflare Workers, Firebase Auth & Firestore, IndexedDB et Open Food Facts + FSSAI.',
    principlesTitle: 'Principes de Sécurité & IA Responsable',
    principles: [
      {
        title: 'Dépistage Visuel Uniquement',
        body: 'Les photos montrent moisissures ou chocs de surface, jamais les bactéries invisibles.',
      },
      {
        title: 'Confiance Honnête',
        body: 'Une photo floue est signalée Peu Concluante plutôt que sur-interprétée.',
      },
      {
        title: 'Confidentialité Locale',
        body: 'Redimensionnement 640px et suppression EXIF/GPS sur votre appareil.',
      },
      {
        title: 'Validation Humaine des Dates',
        body: 'Les dates lues sur emballage demandent votre confirmation visuelle.',
      },
    ],
  },
  contactPage: {
    eyebrow: 'Support & Conseils',
    title: 'Centre de Contact et d’Aide',
    subtitle: 'Envoyez un retour, contactez l’équipe ou consultez le dépannage rapide.',
    troubleshootingTitle: 'Dépannage Rapide',
    troubleshootingItems: [
      {
        title: 'Résultat marqué Peu Concluant ?',
        tip: 'Tenez l’appareil à 20–30 cm sous une lumière uniforme et faites la mise au point.',
      },
      {
        title: 'Image refusée ?',
        tip: 'Utilisez JPG, PNG, WebP ou GIF de moins de 5 Mo.',
      },
      {
        title: 'Code-barres non reconnu ?',
        tip: 'Saisissez les chiffres manuellement ou utilisez la lecture IA d’étiquette.',
      },
      {
        title: 'Alertes navigateur absentes ?',
        tip: 'Autorisez les notifications et vérifiez votre fuseau horaire dans Préférences.',
      },
    ],
    feedbackCardTitle: 'Envoyer un Retour ou Signaler un Problème',
    feedbackCardSubtitle:
      'Enregistré dans notre file support (Firestore pour comptes connectés ; localement en invité).',
    ratingHelpful: 'Fonctionne Bien / Utile',
    ratingNeedsWork: 'À Améliorer / Problème',
    subjectLabel: 'Sujet ou Aliment',
    subjectPlaceholder: 'Ex. : Scan fraises, Calendrier, Installation PWA',
    messageLabel: 'Votre Message',
    messagePlaceholder: 'Décrivez votre retour ou suggestion...',
    submitBtn: 'Envoyer le Retour',
    sentMsg: 'Merci — votre message a bien été enregistré.',
    inboxCardTitle: 'Messagerie Directe avec l’Équipe',
    inboxCardDesc:
      'Les comptes vérifiés peuvent écrire directement aux administrateurs depuis l’Assistant.',
    openInboxBtn: 'Ouvrir Support & Assistant IA',
  },
  barcodeSection15: {
    title: 'Scanner un Code-Barres Produit Compatible',
    subtitle:
      'Scannez les codes-barres pris en charge pour consulter les données disponibles. La compatibilité et la disponibilité des fiches peuvent varier.',
    supportedTitle: 'Formats Supportés & Portée Catalogue',
    supportedFormats:
      'Compatible EAN-13, EAN-8, UPC-A, UPC-E, Code 128, Code 93, Code 39, ITF, Codabar, QR / GS1 Digital Link, Data Matrix, Aztec, PDF-417 et validation FSSAI 14 chiffres.',
    limitationNotice:
      'La recherche code-barres fournit uniquement les métadonnées nutritionnelles, allergènes et registre disponibles. Elle ne mesure PAS la fraîcheur réelle ni la sécurité microbiologique.',
    unsupportedHint:
      'Code non pris en charge ou absent ? Ajoutez le produit manuellement avec sa date imprimée.',
  },
};

const AR_REDESIGN: RedesignCopy = {
  nav: {
    home: 'الرئيسية',
    features: 'المميزات',
    howItWorks: 'كيف يعمل',
    scanner: 'فحص الطعام',
    mobileApp: 'تطبيق الجوال',
    about: 'عن المنصة',
    contact: 'التواصل والمساعدة',
    dashboard: 'لوحة التحكم',
    inventory: 'مخزون الطعام',
    alerts: 'تنبيهات الصلاحية',
    history: 'سجل الفحص',
    storageGuide: 'دليل التخزين',
    insights: 'التوفير والوصفات',
    assistant: 'المساعد الذكي',
    business: 'فحص الدفعات',
    settings: 'التفضيلات',
    admin: 'الإدارة',
    startScanningCta: 'ابدأ الفحص',
    workspaceGroup: 'مساحة المطبخ',
  },
  homeHero: {
    headline: 'اعرف طعامك أفضل. قلّل الهدر. عِش بذكاء.',
    subtitle:
      'فحص بصري لجودة الطعام بالذكاء الاصطناعي، وإدارة منظمة للمخزون، وتنبيهات انتهاء الصلاحية حسب منطقتك الزمنية، وإرشادات تخزين موثوقة في منصة واحدة.',
    primaryCta: 'ابدأ الفحص',
    secondaryCta: 'استكشف المميزات',
    highlightsLine:
      'فحص Gemini Vision · مخزون وتقويم الصلاحية · تطبيق PWA لنظامي Android وiOS · 6 لغات',
    previewTag: 'تقييم النضارة البصري',
    visualCaption: 'معاينة مباشرة لفحص السطح متزامنة مع مخزون مطبخك النشط',
    sampleCardTitle: 'ملخص النضارة والتخزين المنظّم',
    sampleCardSub: 'حالة السطح المعايرة، توقعات 7 أيام، ونصائح التخزين الآمن.',
  },
  homeHighlights: [
    {
      title: 'فحص بصري لجودة الطعام',
      description:
        'ارفع أو صوّر الفواكه والخضروات والمخبوزات لرصد الكدمات والاسمرار وفقدان الرطوبة وعلامات العفن الظاهرة.',
    },
    {
      title: 'مخزون ذكي وتقويم صلاحية',
      description:
        'رتّب العناصر بين الثلاجة ودرج الخضار والفريزر والمخزن مع تتبع تواريخ الصلاحية والاستهلاك.',
    },
    {
      title: 'تنبيهات صلاحية في وقتها',
      description:
        'تذكيرات حسب منطقتك الزمنية قبل 3 أيام، وقبل يوم، وفي يوم الانتهاء، وعند التجاوز.',
    },
    {
      title: 'خصوصية مدمجة في التصميم',
      description:
        'تُصغّر الصور إلى 640px محلياً في متصفحك قبل الإرسال مع حذف بيانات الكاميرا EXIF والموقع GPS تلقائياً.',
    },
  ],
  homeInventoryPreview: {
    eyebrow: 'التحكم في المخزون والصلاحية',
    title: 'كل رفّ ومنطقة تخزين وموعد انتهاء في مكان منظم.',
    subtitle:
      'استعرض أطعمتك في قائمة أو شبكة أو تقويم الصلاحية وسجّل ما استُهلك أو استُخدم لتقليل هدر الطعام.',
    bullets: [
      'عروض القائمة والشبكة وتقويم الصلاحية عبر الثلاجة والفريزر والمخزن',
      'إشعارات تلقائية قبل 3 أيام ويوم ويوم الانتهاء وبعد التجاوز حسب توقيتك',
      'تصدير CSV وتقارير PDF قابلة للطباعة مع وصفات إنقاذ للمكونات القريبة من الانتهاء',
    ],
    statsActive: 'عناصر نشطة',
    statsTracked: 'بتاريخ متابع',
    statsOutcomes: 'نتائج مسجلة',
    openInventoryBtn: 'فتح مخزون الطعام',
    openDashboardBtn: 'عرض لوحة التحكم',
  },
  homeAiTechnology: {
    eyebrow: 'علوم غذائية شفافة',
    title: 'ذكاء بصري سحابي بحدود علمية صادقة.',
    subtitle:
      'مصمم للوضوح العملي في المنزل — دون الادعاء أبداً بما لا تستطيع صورة الكاميرا أو الباركود إثباته.',
    cloudTitle: 'تحليل Gemini Vision',
    cloudDesc:
      'تفحص الطلبات الموثقة الملمس وتغير اللون وعلامات العفن الظاهرة وحساسية التخزين مع درجة ثقة معايرة.',
    fallbackTitle: 'حالة محلية صادقة وتخزين مؤقت',
    fallbackDesc:
      'تم تعطيل التقييم المحلي عبر TensorFlow صراحةً عند غياب أوزان موثقة، بينما يبقى تجزئة الصور وحذف EXIF والمزامنة المحلية عبر IndexedDB فعالة.',
    honestyBanner:
      'تنبيه مهم: الفحص البصري بالذكاء الاصطناعي يكشف علامات السطح المرئية فقط، ولا يكتشف البكتيريا غير المرئية مثل السالمونيلا أو الليستيريا ولا يغني عن الفحص المخبري.',
  },
  mobilePromo: {
    eyebrow: 'تجربة جوال قابلة للتثبيت',
    title: 'اصطحب Food Quality Identifier معك دائماً.',
    subtitle:
      'ثبّت التطبيق مباشرة على الشاشة الرئيسية في Android أو iPhone عبر تطبيق الويب التقدمي (PWA) الرسمي دون الحاجة لمتاجر التطبيقات.',
    androidLabel: 'أندرويد (Chrome وEdge)',
    androidSummary:
      'تثبيت بلمسة واحدة أو عبر "الإضافة إلى الشاشة الرئيسية" لكاميرا ملء الشاشة والعمل دون إنترنت.',
    iosLabel: 'آيفون وآيباد (Safari)',
    iosSummary:
      'ثبّت مباشرة من زر المشاركة في Safari -> إضافة إلى الشاشة الرئيسية.',
    ctaGuide: 'عرض دليل التثبيت على الجوال',
    honestNote:
      'يُوزّع رسمياً كتطبيق ويب تقدمي (PWA) قابل للتثبيت من هذا الموقع مباشرة — غير مدرج في Google Play أو Apple App Store.',
    pwaTag: '(تطبيق ويب Android وiOS)',
  },
  howItWorksPage: {
    eyebrow: 'سير عمل من 5 خطوات',
    title: 'كيف يعمل Food Quality Identifier',
    subtitle: 'من التقاط صورة في المطبخ إلى متابعة الصلاحية وتلقي التنبيهات.',
    steps: [
      {
        step: '01',
        title: 'التقط أو ارفع صورة واضحة للطعام',
        detail: 'اختر صورة JPG أو PNG أو WebP أو GIF أو صوّر مباشرة بإضاءة جيدة.',
        note: 'يتوفر أيضاً وضع باركود اختياري للمنتجات المعبأة.',
      },
      {
        step: '02',
        title: 'ضغط الخصوصية وحذف EXIF على جهازك',
        detail: 'قبل الإرسال يُضبط حجم الصورة إلى 640px وتُزال بيانات EXIF وGPS تلقائياً.',
        note: 'تجزئة SHA-256 تمنع تكرار الطلبات لنفس الصورة.',
      },
      {
        step: '03',
        title: 'فحص جودة بصري منظّم بالذكاء الاصطناعي',
        detail: 'يقيّم Gemini Vision الملمس والاسمرار والرطوبة والعيوب المرئية بدرجة ثقة واضحة.',
        note: 'الصور المظلمة أو المهزوزة تُوسم بأنها غير حاسمة بدلاً من التخمين.',
      },
      {
        step: '04',
        title: 'راجع النتائج التفصيلية ونصائح التخزين',
        detail:
          'تصفح توقعات 7 أيام بين الثلاجة والغرفة مع القراءة الصوتية بـ 6 لغات وبحث استدعاءات FDA.',
        note: 'تذكّر: الفحص البصري يساعد في الفرز اليومي ولا يختبر البكتيريا غير المرئية.',
      },
      {
        step: '05',
        title: 'احفظ في المخزون واستلم تنبيهات الصلاحية',
        detail: 'سجّل الكمية وتاريخ الشراء والانتهاء والمنطقة لتصلك التنبيهات في وقتها.',
        note: 'تابع الأطعمة المستهلكة والمهدرة من لوحة التحكم.',
      },
    ],
    ctaPrimary: 'جرّب فاحص الطعام الآن',
    ctaSecondary: 'استكشف جميع المميزات',
  },
  featuresPage: {
    eyebrow: 'بنية المنصة',
    title: 'كل ميزة مصممة لتقليل هدر الطعام',
    subtitle: 'استكشف قدرات Food Quality Identifier 2.0 المصممة للاستخدام اليومي.',
    sections: [
      {
        id: 'ai-scanning',
        category: '01 · الرؤية الأساسية',
        title: 'فحص جودة الطعام بالذكاء الاصطناعي',
        description:
          'مساحة سحب وإفلات وكاميرا جوال مخصصة للفواكه والخضار والمخبوزات والألبان وبقايا الطعام.',
        bullets: [
          'أمثلة جاهزة بجانب رفع الصور الحقيقية والكاميرا',
          'تفصيل مرئي للكدمات وتغير اللون والجفاف وعلامات العفن',
          'حماية النتيجة غير الحاسمة عند ضعف الإضاءة أو الوضوح',
        ],
        actionLabel: 'فتح الفاحص',
        targetPage: 'scanner',
      },
      {
        id: 'gemini-vision',
        category: '02 · التحليل السحابي',
        title: 'تكامل Gemini Vision',
        description: 'فحص موثّق على الخادم للتعرف على الطعام وتقييم النضارة وإعادة الحساب حسب التخزين.',
        bullets: [
          'حماية مفاتيح API على الخادم عبر Express وCloudflare Workers',
          'إعادة حساب فورية بين الثلاجة ودرج الخضار وسطح المطبخ',
          'دعم القراءة الصوتية و6 لغات',
        ],
        actionLabel: 'تشغيل الفاحص',
        targetPage: 'scanner',
      },
      {
        id: 'edge-fallback',
        category: '03 · وضع احتياطي صادق',
        title: 'الشفافية والجاهزية دون إنترنت',
        description:
          'تُعطل النسب المحلية غير المعايرة لتجنب الأرقام الوهمية مع بقاء التخزين المحلي IndexedDB فعالاً.',
        bullets: [
          'تنبيه واضح عند حاجة الذكاء السحابي للاتصال أو التحقق',
          'وصول كامل دون إنترنت للمخزون والأدلة وسجل الفحص',
          'حذف EXIF وفحص حد 5 ميجابايت قبل الرفع',
        ],
        actionLabel: 'فتح دليل التخزين',
        targetPage: 'storage-guide',
      },
      {
        id: 'inventory',
        category: '04 · إدارة المخزون',
        title: 'مخزون الطعام الذكي',
        description: 'إدارة منزلية كاملة بعروض القائمة والشبكة وتقويم الصلاحية.',
        bullets: [
          'تتبع الكمية وتاريخ الشراء وتواريخ الانتهاء المؤكدة ومناطق الحفظ',
          'تحديد الحالة مستهلك أو سماد أو مستبعد بنقرة واحدة',
          'تصدير كامل البيانات إلى CSV في أي وقت',
        ],
        actionLabel: 'فتح المخزون',
        targetPage: 'inventory',
      },
      {
        id: 'reminders',
        category: '05 · التنبيهات',
        title: 'تذكيرات الصلاحية والتقويم',
        description: 'محرك تنبيهات حسب التوقيت المحلي لليوم و1 و3 و7 أيام والمتأخرة.',
        bullets: [
          'جدول إشعارات مضبوط على منطقتك الزمنية',
          'مركز تنبيهات داخل التطبيق مع إشعارات المتصفح الاختيارية',
          'تذكير سلامة إلزامي بفحص الرائحة والملمس والعبوة',
        ],
        actionLabel: 'فتح التنبيهات',
        targetPage: 'notifications',
      },
      {
        id: 'storage',
        category: '06 · الإرشادات',
        title: 'دليل التخزين وسلامة الغذاء',
        description: 'درجات حرارة عملية، ضبط الرطوبة، فصل الإيثيلين، وعلامات التلف المرئية.',
        bullets: [
          'بطاقات مخصصة للفواكه والخضار والألبان والمخبوزات وبقايا الطعام',
          'نطاقات حرارة واضحة وأفضل رف للتخزين',
          'روابط مباشرة من نتائج الفحص للعمل في المطبخ',
        ],
        actionLabel: 'قراءة الدليل',
        targetPage: 'storage-guide',
      },
      {
        id: 'history-dashboard',
        category: '07 · التحليلات والسجل',
        title: 'لوحة التحكم وسجل الفحص',
        description: 'راقب المواد القريبة من الانتهاء وتوزيع التخزين وأثر تقليل الهدر.',
        bullets: [
          'مقاييس حية: ينتهي اليوم، خلال 3 أيام، خلال 7 أيام، ومنتهي',
          'تصفية السجل بين فحص الصور بالذكاء الاصطناعي والباركود',
          'مولد وصفات الإنقاذ ومساعد الطهي الذكي',
        ],
        actionLabel: 'فتح لوحة التحكم',
        targetPage: 'dashboard',
      },
    ],
  },
  mobileAppPage: {
    eyebrow: 'الوصول عبر الجوال',
    title: 'ثبّت Food Quality Identifier على Android وiOS',
    subtitle: 'استخدم المنصة كتطبيق مستقل من الشاشة الرئيسية عبر تطبيق الويب التقدمي (PWA).',
    distributionTitle: 'إشعار التوزيع الرسمي PWA',
    distributionBody:
      'يُقدّم التطبيق كتطبيق ويب تقدمي (PWA) مباشر عبر هذا النطاق الآمن وليس عبر ملفات APK خارجية أو متجر Google Play أو Apple App Store.',
    androidTitle: 'التثبيت على Android (Chrome أو Edge)',
    androidSubtitle: 'يعمل على هواتف أندرويد الحديثة عبر Chrome وEdge وSamsung Internet.',
    androidSteps: [
      { title: '1. افتح الموقع في Chrome', body: 'ادخل إلى التطبيق عبر HTTPS.' },
      {
        title: '2. اضغط تثبيت التطبيق أو القائمة',
        body: 'اختر "تثبيت التطبيق" أو قائمة النقاط الثلاث أعلى اليمين.',
      },
      {
        title: '3. اختر "الإضافة إلى الشاشة الرئيسية"',
        body: 'أكّد الإضافة لظهور الأيقونة على شاشتك.',
      },
      {
        title: '4. افتحه بملء الشاشة في المطبخ',
        body: 'استمتع بالكاميرا السريعة والمخزون دون إنترنت.',
      },
    ],
    iosTitle: 'التثبيت على iPhone وiPad (Safari)',
    iosSubtitle: 'يدعم نظام iOS التثبيت المباشر من متصفح Safari.',
    iosSteps: [
      { title: '1. افتح الموقع في Safari', body: 'افتحه في Safari مباشرة وليس داخل متصفح تطبيق آخر.' },
      { title: '2. اضغط أيقونة المشاركة', body: 'اضغط مربع المشاركة بالسهم المتجه للأعلى.' },
      { title: '3. اختر "إضافة إلى الشاشة الرئيسية"', body: 'راجع الاسم واضغط "إضافة".' },
      { title: '4. ابدأ مثل التطبيقات الأصلية', body: 'افتح الأيقونة الجديدة بواجهة نظيفة كاملة.' },
    ],
    benefitsTitle: 'لماذا تثبّت تطبيق الويب للجوال',
    benefits: [
      { title: 'فحص فوري بالكاميرا', body: 'افتحه بلمسة واحدة لتصوير الأطعمة أو قراءة الباركود.' },
      { title: 'وصول للمخزون دون إنترنت', body: 'تبقى قائمتك والأدلة محفوظة محلياً في IndexedDB.' },
      { title: 'تحديثات تلقائية وحجم خفيف', body: 'لا يشغل مساحة كبيرة ويتحدث تلقائياً في الخلفية.' },
    ],
  },
  aboutPage: {
    eyebrow: 'عن Food Quality Identifier',
    title: 'علوم غذائية عملية وذكاء اصطناعي مسؤول لكل مطبخ.',
    subtitle: 'نبني أدوات رقمية واضحة تساعد الأسر على ملاحظة التلف مبكراً وتقليل الهدر.',
    missionTitle: 'رسالتنا',
    missionBody:
      'جعل الفحص البصري ومتابعة تواريخ الصلاحية ومعرفة التخزين السليم متاحة بسهولة للجميع.',
    visionTitle: 'رؤيتنا',
    visionBody:
      'رفيق مطبخ حديث يجمع بين الفحص البصري والتنبيهات الدقيقة وسجلات المنتجات المفتوحة بشفافية.',
    techTitle: 'البنية التقنية',
    techBody:
      'يجمع بين Gemini Vision وبنية Cloudflare Workers + Express ومصادقة Firebase وFirestore وIndexedDB وبيانات Open Food Facts وFSSAI.',
    principlesTitle: 'مبادئ الذكاء الاصطناعي المسؤول والسلامة',
    principles: [
      {
        title: 'فحص بصري فقط — وليس دليلاً مخبرياً',
        body: 'الصور تكشف العفن الظاهر والكدمات، ولا تكشف البكتيريا غير المرئية.',
      },
      {
        title: 'درجة ثقة صادقة',
        body: 'عند ضعف الإضاءة أو الوضوح تُصنف النتيجة غير حاسمة بدلاً من التخمين.',
      },
      {
        title: 'خصوصية على الجهاز',
        body: 'تُضغط الصور محلياً وتُزال بيانات EXIF والموقع تلقائياً.',
      },
      {
        title: 'تحقق المستخدم من التواريخ',
        body: 'التواريخ المقروءة من العبوات تتطلب تأكيداً يدوياً قبل الحفظ.',
      },
    ],
  },
  contactPage: {
    eyebrow: 'الدعم والإرشاد',
    title: 'مركز التواصل والمساعدة',
    subtitle: 'أرسل ملاحظاتك أو تواصل مع الفريق أو راجع حلول المشكلات الشائعة.',
    troubleshootingTitle: 'دليل الحل السريع للمشكلات',
    troubleshootingItems: [
      {
        title: 'النتيجة غير حاسمة أو مهزوزة؟',
        tip: 'ثبّت الكاميرا على بعد 20–30 سم تحت إضاءة ساطعة متساوية.',
      },
      {
        title: 'تم رفض الصورة المرفوعة؟',
        tip: 'تأكد من أنها JPG أو PNG أو WebP أو GIF وبحجم أقل من 5 ميجابايت.',
      },
      {
        title: 'الباركود لا يُقرأ أو غير موجود؟',
        tip: 'أدخل الأرقام يدوياً أو استخدم قراءة الملصق بالذكاء الاصطناعي؛ لا تتوفر كل المنتجات المحلية في Open Food Facts.',
      },
      {
        title: 'لا تظهر تنبيهات المتصفح؟',
        tip: 'اسمح بالإشعارات في إعدادات الموقع وتأكد من منطقتك الزمنية في التفضيلات.',
      },
    ],
    feedbackCardTitle: 'أرسل ملاحظاتك أو أبلغ عن مشكلة',
    feedbackCardSubtitle: 'تُسجّل في قائمة المراجعة (تزامن مع Firestore للمسجلين ومحلياً للضيوف).',
    ratingHelpful: 'يعمل جيداً / مفيد',
    ratingNeedsWork: 'يحتاج تحسيناً / مشكلة',
    subjectLabel: 'الموضوع أو العنصر الغذائي',
    subjectPlaceholder: 'مثال: فحص الفراولة، تقويم الصلاحية، تثبيت PWA',
    messageLabel: 'رسالتك',
    messagePlaceholder: 'شارك التفاصيل أو الاقتراحات...',
    submitBtn: 'إرسال الملاحظات',
    sentMsg: 'شكراً لك — تم تسجيل ملاحظاتك بنجاح.',
    inboxCardTitle: 'صندوق الدعم المباشر مع الفريق',
    inboxCardDesc: 'يمكن للحسابات الموثقة مراسلة الإدارة مباشرة داخل صفحة المساعد.',
    openInboxBtn: 'فتح الدعم والمساعد الذكي',
  },
  barcodeSection15: {
    title: 'مسح باركود منتج مدعوم',
    subtitle:
      'امسح الرموز الشريطية المتوافقة للوصول إلى معلومات المنتج المتاحة. قد يختلف التوافق وتوفر البيانات حسب المنتج.',
    supportedTitle: 'التنسيقات المدعومة ونطاق القاعدة',
    supportedFormats:
      'يدعم EAN-13 وEAN-8 وUPC-A وUPC-E وCode 128 وCode 93 وCode 39 وITF وCodabar وQR / GS1 Digital Link وData Matrix وAztec وPDF-417 والتحقق من ترخيص FSSAI المكون من 14 رقماً.',
    limitationNotice:
      'يوفر البحث بالباركود بيانات التغذية ومسببات الحساسية والسجل المتاحة فقط، ولا يحدد نضارة الطعام الحالية أو تلفه أو سلامته الميكروبية.',
    unsupportedHint:
      'تنسيق غير مدعوم أو منتج غير مدرج؟ يمكنك إضافته يدوياً مع تاريخ الصلاحية المطبوع.',
  },
};

export const REDESIGN_STRINGS: Record<SupportedLanguage, RedesignCopy> = {
  en: EN_REDESIGN,
  hi: HI_REDESIGN,
  gu: GU_REDESIGN,
  es: ES_REDESIGN,
  fr: FR_REDESIGN,
  ar: AR_REDESIGN,
};
