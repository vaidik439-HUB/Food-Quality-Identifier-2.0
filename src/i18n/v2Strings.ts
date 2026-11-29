import type { SupportedLanguage } from './translations';

export interface V2LanguageStrings {
  nav: {
    business: string;
    homeMode: string;
    businessMode: string;
  };
  safety: {
    visualDisclaimer: string;
    inconclusiveTitle: string;
    inconclusiveHint: string;
    expirySafetyNotice: string;
    confidenceLabel: string;
    uncalibratedNote: string;
  };
  defects: {
    heading: string;
    bruising: string;
    discoloration: string;
    moldLike: string;
    physicalDamage: string;
    none: string;
    mild: string;
    moderate: string;
    severe: string;
  };
  crop: {
    title: string;
    subtitle: string;
    zoomLabel: string;
    rotateBtn: string;
    aspectFree: string;
    aspectSquare: string;
    aspectLandscape: string;
    retakeBtn: string;
    useFullBtn: string;
    analyzeCroppedBtn: string;
    cancelBtn: string;
  };
  scannerModes: {
    photoTab: string;
    barcodeTab: string;
    modelCacheReady: string;
    cacheModelBtn: string;
    cachingModelBtn: string;
  };
  barcode: {
    title: string;
    subtitle: string;
    startScan: string;
    stopScan: string;
    uploadBarcodePhoto: string;
    manualLabel: string;
    manualPlaceholder: string;
    lookupBtn: string;
    sampleLabel: string;
    scanningHint: string;
    notFound: string;
    apiError: string;
    decodeError: string;
    ingredientsTitle: string;
    allergensTitle: string;
    additivesTitle: string;
    labelsTitle: string;
    nutritionTitle: string;
    per100g: string;
    calories: string;
    protein: string;
    carbs: string;
    sugars: string;
    fat: string;
    salt: string;
    nutriScore: string;
    novaGroup: string;
    missingDataNote: string;
    communitySourceNote: string;
    viewOnOff: string;
    saveToPantry: string;
    savedToPantry: string;
    cachedBadge: string;
    torchOnBtn: string;
    torchOffBtn: string;
    quickAddTitle: string;
    quickAddHint: string;
    quickAddNameLabel: string;
    quickAddBrandLabel: string;
    quickAddExpiryLabel: string;
    quickAddBtn: string;
    flipCameraBtn: string;
    captureDeepScanBtn: string;
    aiReadingLabel: string;
    fssaiLookupBtn: string;
    fssaiVerifiedLabel: string;
    gs1RegistryLabel: string;
    verifyFoscosBtn: string;
    manufacturerLabel: string;
    groundingSourcesTitle: string;
    checkDigitValid: string;
    checkDigitInvalid: string;
    licenseTypeLabel: string;
    stateLabel: string;
    yearLabel: string;
    fboSerialLabel: string;
  };
  pantry2: {
    addItemBtn: string;
    editBtn: string;
    deleteBtn: string;
    confirmDeleteBtn: string;
    deleteConfirmBtn: string;
    listViewBtn: string;
    gridViewBtn: string;
    calendarViewBtn: string;
    filterExpiring: string;
    allCategoriesFilter: string;
    sortByExpiry: string;
    sortByFreshness: string;
    sortByRecent: string;
    expiredBadge: string;
    expiringSoonBadge: string;
    freshDateBadge: string;
    daysLeft: string;
    daysAgo: string;
    purchaseDateLabel: string;
    expiryDateLabel: string;
    quantityLabel: string;
    unitLabel: string;
    zoneLabel: string;
    notesLabel: string;
    foodNameLabel: string;
    categoryLabel: string;
    brandLabel: string;
    saveItemBtn: string;
    cancelBtn: string;
    modalAddTitle: string;
    modalEditTitle: string;
    calendarEmpty: string;
    calendarNoDate: string;
    zones: {
      fridge: string;
      crisper: string;
      freezer: string;
      pantry: string;
      counter: string;
    };
  };
  knowledge: {
    quickGuidesTitle: string;
    quickGuidesSubtitle: string;
    searchPlaceholder: string;
    noMatches: string;
    askAssistantBtn: string;
  };
  insights2: {
    chartsTitle: string;
    chartsSubtitle: string;
    categoryChartTitle: string;
    statusChartTitle: string;
    downloadPdfBtn: string;
    generatingPdf: string;
    freshLabel: string;
    soonLabel: string;
    spoiledLabel: string;
    itemsLabel: string;
    avgScoreLabel: string;
  };
  businessQc: {
    title: string;
    subtitle: string;
    newInspectionTitle: string;
    itemNameLabel: string;
    categoryLabel: string;
    supplierLabel: string;
    batchCodeLabel: string;
    tempLabel: string;
    quantityKgLabel: string;
    notesLabel: string;
    checklistTitle: string;
    checkNoMold: string;
    checkNoBruising: string;
    checkPackaging: string;
    checkTemp: string;
    checkNoOdor: string;
    decisionLabel: string;
    pass: string;
    hold: string;
    reject: string;
    saveRecordBtn: string;
    exportCsvBtn: string;
    exportPdfBtn: string;
    recordsTitle: string;
    emptyRecords: string;
    totalBatches: string;
    passRate: string;
    holdCount: string;
    rejectCount: string;
  };
}

const EN: V2LanguageStrings = {
  nav: {
    business: 'Business QC',
    homeMode: 'Home Kitchen',
    businessMode: 'Business QC',
  },
  safety: {
    visualDisclaimer:
      'Visual & surface screening only. A photo check or expiry date cannot detect invisible bacteria, toxins, or chemical contamination.',
    inconclusiveTitle: 'Inconclusive Visual Check',
    inconclusiveHint:
      'Confidence is low because the item is unclear, too dark, blurry, or not clearly recognized as produce/food. Retake a close, bright photo.',
    expirySafetyNotice:
      'Never judge food safe merely because its expiry date has not passed—always check smell, texture, mold, and cold storage.',
    confidenceLabel: 'Estimated certainty',
    uncalibratedNote: 'Visual estimate',
  },
  defects: {
    heading: 'Visible Defect Signals',
    bruising: 'Bruising',
    discoloration: 'Discoloration',
    moldLike: 'Mold-Like Spots',
    physicalDamage: 'Physical Damage',
    none: 'None seen',
    mild: 'Mild',
    moderate: 'Moderate',
    severe: 'High',
  },
  crop: {
    title: 'Crop & Frame Food Photo',
    subtitle: 'Center the food closely before checking so background clutter is removed.',
    zoomLabel: 'Zoom',
    rotateBtn: 'Rotate 90°',
    aspectFree: '4:3 Frame',
    aspectSquare: '1:1 Square',
    aspectLandscape: '16:9 Wide',
    retakeBtn: 'Choose Another',
    useFullBtn: 'Use Full Photo',
    analyzeCroppedBtn: 'Crop & Analyze Food',
    cancelBtn: 'Cancel',
  },
  scannerModes: {
    photoTab: 'Food Photo AI',
    barcodeTab: 'Barcode & Packaged Food',
    modelCacheReady: 'Offline AI model ready',
    cacheModelBtn: 'Download Offline Model (~4MB)',
    cachingModelBtn: 'Loading Offline Model...',
  },
  barcode: {
    title: 'Barcode & Packaged Food Lookup',
    subtitle: 'Scan a barcode with your camera, upload a package photo, or type the number using Open Food Facts (free database).',
    startScan: 'Scan Barcode with Camera',
    stopScan: 'Stop Camera Scanner',
    uploadBarcodePhoto: 'Upload Barcode Photo',
    manualLabel: 'Barcode (EAN / UPC / GTIN) or 14-Digit FSSAI Lic. No.',
    manualPlaceholder: 'e.g. 8901491101837, 3017620422003 or FSSAI 10014022002751',
    lookupBtn: 'Lookup Product',
    sampleLabel: 'Try sample barcodes:',
    scanningHint: 'Hold barcode or FSSAI QR steady inside the green frame under good light.',
    notFound: 'Product not found in public catalogs. You can verify its GS1/FSSAI details or save it to Smart Pantry.',
    apiError: 'Could not reach product catalog servers right now. Check your connection and try again.',
    decodeError: 'No readable barcode spotted in that photo. Try a sharper close-up, use Capture & AI Read, or type the numbers.',
    ingredientsTitle: 'Ingredients',
    allergensTitle: 'Declared Allergens',
    additivesTitle: 'Additives & E-Numbers',
    labelsTitle: 'Labels & Certifications',
    nutritionTitle: 'Nutrition Facts',
    per100g: 'per 100g',
    calories: 'Energy',
    protein: 'Protein',
    carbs: 'Carbs',
    sugars: 'Sugars',
    fat: 'Fat',
    salt: 'Salt',
    nutriScore: 'Nutri-Score',
    novaGroup: 'NOVA Processing',
    missingDataNote: 'Partial catalog entry — some fields are missing:',
    communitySourceNote: 'Sources: Open Food Facts (Global & India), GS1 / FSSAI FoSCoS Registry & Live Web Grounding. Always verify the physical package label for allergies.',
    viewOnOff: 'View Source Record',
    saveToPantry: 'Save to Smart Pantry',
    savedToPantry: 'Saved to Pantry',
    cachedBadge: 'Offline Cached',
    torchOnBtn: 'Flashlight On',
    torchOffBtn: 'Flashlight Off',
    quickAddTitle: 'Barcode Scanned — Add to Smart Pantry',
    quickAddHint: 'This barcode was read cleanly, though no public database has this local/new product yet. Enter or confirm its name below to save and track expiry.',
    quickAddNameLabel: 'Product Name',
    quickAddBrandLabel: 'Brand / Company (optional)',
    quickAddExpiryLabel: 'Expiry / Best-Before',
    quickAddBtn: 'Save Scanned Barcode',
    flipCameraBtn: 'Flip Camera',
    captureDeepScanBtn: 'Capture & AI Read Label',
    aiReadingLabel: 'Reading barcode, brand & FSSAI Lic. No. with AI...',
    fssaiLookupBtn: 'Verify FSSAI Lic.',
    fssaiVerifiedLabel: 'FSSAI License Registry (India)',
    gs1RegistryLabel: 'GS1 Barcode Verification',
    verifyFoscosBtn: 'Verify on FSSAI FoSCoS Portal',
    manufacturerLabel: 'Manufacturer / Packer',
    groundingSourcesTitle: 'Verified Web & Registry Sources',
    checkDigitValid: 'Valid Check Digit',
    checkDigitInvalid: 'Check Digit Mismatch',
    licenseTypeLabel: 'License Tier',
    stateLabel: 'State / UT',
    yearLabel: 'Reg. Year',
    fboSerialLabel: 'FBO Serial',
  },
  pantry2: {
    addItemBtn: 'Add Food',
    editBtn: 'Edit',
    deleteBtn: 'Delete',
    confirmDeleteBtn: 'Confirm?',
    deleteConfirmBtn: 'Remove',
    listViewBtn: 'List View',
    gridViewBtn: 'Grid',
    calendarViewBtn: 'Expiry Calendar',
    filterExpiring: 'Expiring ≤ 3d',
    allCategoriesFilter: 'All Categories',
    sortByExpiry: 'Sort: Expiry Date',
    sortByFreshness: 'Sort: Freshness',
    sortByRecent: 'Sort: Recent',
    expiredBadge: 'Past Date',
    expiringSoonBadge: 'Use Soon',
    freshDateBadge: 'On Track',
    daysLeft: 'd left',
    daysAgo: 'd past',
    purchaseDateLabel: 'Bought On',
    expiryDateLabel: 'Best-Before / Expiry',
    quantityLabel: 'Quantity',
    unitLabel: 'Unit',
    zoneLabel: 'Storage Zone',
    notesLabel: 'Notes',
    foodNameLabel: 'Food Name',
    categoryLabel: 'Category',
    brandLabel: 'Brand (optional)',
    saveItemBtn: 'Save Item',
    cancelBtn: 'Cancel',
    modalAddTitle: 'Add Food to Smart Pantry',
    modalEditTitle: 'Edit Pantry Item & Expiry',
    calendarEmpty: 'No items match this expiry view.',
    calendarNoDate: 'No Expiry Date Set',
    zones: {
      fridge: 'Fridge (4°C)',
      crisper: 'Crisper Drawer (2°C)',
      freezer: 'Freezer (-18°C)',
      pantry: 'Dry Pantry (20°C)',
      counter: 'Countertop (21°C)',
    },
  },
  knowledge: {
    quickGuidesTitle: 'Offline Kitchen & Food Safety Guides',
    quickGuidesSubtitle: 'Works with zero paid APIs — tap any guide to view storage, labels, defects, and hygiene rules.',
    searchPlaceholder: 'Search guides (e.g. mold, milk, best-before, fridge)...',
    noMatches: 'No offline guides matched that keyword.',
    askAssistantBtn: 'Send Question to Helper',
  },
  insights2: {
    chartsTitle: 'Visual Analytics & Waste Trends',
    chartsSubtitle: 'Interactive breakdown by category and freshness state.',
    categoryChartTitle: 'Average Freshness by Food Type',
    statusChartTitle: 'Inventory Health Mix',
    downloadPdfBtn: 'Download PDF Report',
    generatingPdf: 'Creating PDF...',
    freshLabel: 'Peak Fresh',
    soonLabel: 'Use Soon',
    spoiledLabel: 'Spoiled / Low',
    itemsLabel: 'Items',
    avgScoreLabel: 'Avg Score',
  },
  businessQc: {
    title: 'Business & Kitchen Receiving QC',
    subtitle: 'Log incoming produce/food batches, check receiving temperature, record visual defects, and export CSV/PDF inspection sheets.',
    newInspectionTitle: 'Log Batch Inspection',
    itemNameLabel: 'Item / Lot Name',
    categoryLabel: 'Category',
    supplierLabel: 'Supplier / Farm',
    batchCodeLabel: 'Lot / Batch #',
    tempLabel: 'Received Temp (°C)',
    quantityKgLabel: 'Batch Weight (kg)',
    notesLabel: 'Inspector Notes',
    checklistTitle: '5-Point Visual & Hygiene Check',
    checkNoMold: 'No visible mold or slime',
    checkNoBruising: 'No severe bruising or rot',
    checkPackaging: 'Clean & intact packaging/crates',
    checkTemp: 'Within safe receiving temperature',
    checkNoOdor: 'No sour or off-odor noted',
    decisionLabel: 'Batch Decision',
    pass: 'Pass',
    hold: 'Hold',
    reject: 'Reject',
    saveRecordBtn: 'Save QC Inspection',
    exportCsvBtn: 'Export CSV',
    exportPdfBtn: 'Download QC PDF',
    recordsTitle: 'Recent Batch Inspections',
    emptyRecords: 'No batch inspections recorded yet. Log your first incoming food check above.',
    totalBatches: 'Batches Checked',
    passRate: 'Pass Rate',
    holdCount: 'On Hold',
    rejectCount: 'Rejected',
  },
};

const HI: V2LanguageStrings = {
  nav: {
    business: 'बिज़नेस QC',
    homeMode: 'घर की रसोई',
    businessMode: 'बिज़नेस QC',
  },
  safety: {
    visualDisclaimer:
      'यह केवल बाहरी फोटो जांच है। कोई भी फोटो या एक्सपायरी तारीख छिपे बैक्टीरिया, ज़हर या केमिकल मिलावट की पक्की जांच नहीं कर सकती।',
    inconclusiveTitle: 'अस्पष्ट फोटो — दोबारा जांचें',
    inconclusiveHint:
      'फोटो धुंधली, कम रोशनी में या खाने की चीज़ साफ न दिखने से नतीजा पक्का नहीं है। पास से और साफ रोशनी में फोटो लें।',
    expirySafetyNotice:
      'सिर्फ इसलिए खाना सुरक्षित न मानें कि तारीख बाकी है — गंध, बनावट, फफूंदी और फ्रिज का तापमान हमेशा जांचें।',
    confidenceLabel: 'अनुमानित विश्वास',
    uncalibratedNote: 'बाहरी दृश्य अनुमान',
  },
  defects: {
    heading: 'दिखने वाले दोष संकेत',
    bruising: 'दबे / चोट के निशान',
    discoloration: 'रंग बदलना',
    moldLike: 'फफूंदी जैसे धब्बे',
    physicalDamage: 'बाहरी टूट-फूट',
    none: 'नहीं दिखा',
    mild: 'हल्का',
    moderate: 'मध्यम',
    severe: 'ज़्यादा',
  },
  crop: {
    title: 'फोटो क्रॉप और फ्रेम करें',
    subtitle: 'सटीक जांच के लिए खाने को बीच में लाएं ताकि आसपास की चीज़ें हट जाएं।',
    zoomLabel: 'ज़ूम',
    rotateBtn: '90° घुमाएं',
    aspectFree: '4:3 फ्रेम',
    aspectSquare: '1:1 चौकोर',
    aspectLandscape: '16:9 चौड़ा',
    retakeBtn: 'दूसरी फोटो चुनें',
    useFullBtn: 'पूरी फोटो उपयोग करें',
    analyzeCroppedBtn: 'क्रॉप करके जांचें',
    cancelBtn: 'रद्द करें',
  },
  scannerModes: {
    photoTab: 'फोटो AI जांच',
    barcodeTab: 'बारकोड और पैकेट जांच',
    modelCacheReady: 'ऑफ़लाइन AI मॉडल तैयार',
    cacheModelBtn: 'ऑफ़लाइन मॉडल सेव करें (~4MB)',
    cachingModelBtn: 'मॉडल लोड हो रहा है...',
  },
  barcode: {
    title: 'बारकोड और पैकेट फूड जानकारी',
    subtitle: 'कैमरे से बारकोड स्कैन करें, फोटो अपलोड करें, या नंबर लिखें (Open Food Facts मुफ्त डेटाबेस)।',
    startScan: 'कैमरे से बारकोड स्कैन करें',
    stopScan: 'कैमरा बंद करें',
    uploadBarcodePhoto: 'बारकोड फोटो अपलोड करें',
    manualLabel: 'बारकोड नंबर (EAN / UPC) या 14-अंकों का FSSAI लाइसेंस नं.',
    manualPlaceholder: 'जैसे 8901491101837 या FSSAI 10014022002751',
    lookupBtn: 'प्रोडक्ट खोजें',
    sampleLabel: 'नमूना बारकोड आज़माएं:',
    scanningHint: 'अच्छी रोशनी में बारकोड या FSSAI QR को हरे फ्रेम के अंदर स्थिर रखें।',
    notFound: 'यह प्रोडक्ट पब्लिक डेटाबेस में नहीं मिला। आप इसकी GS1/FSSAI जांच देख सकते हैं या स्मार्ट पेंट्री में जोड़ सकते हैं।',
    apiError: 'अभी प्रोडक्ट डेटाबेस से जुड़ नहीं पाए। इंटरनेट जांचें और दोबारा कोशिश करें।',
    decodeError: 'फोटो में बारकोड पढ़ा नहीं जा सका। पास से साफ फोटो लें, "फोटो से AI रीड" दबाएं, या नंबर लिखें।',
    ingredientsTitle: 'सामग्री (Ingredients)',
    allergensTitle: 'एलर्जी चेतावनी (Allergens)',
    additivesTitle: 'एडिटिव्स व रंग',
    labelsTitle: 'लेबल और सर्टिफिकेट',
    nutritionTitle: 'पोषण जानकारी',
    per100g: 'प्रति 100g',
    calories: 'ऊर्जा',
    protein: 'प्रोटीन',
    carbs: 'कार्बोहाइड्रेट',
    sugars: 'शक्कर',
    fat: 'वसा',
    salt: 'नमक',
    nutriScore: 'Nutri-Score',
    novaGroup: 'NOVA प्रोसेसिंग',
    missingDataNote: 'अधूरी एंट्री — कुछ जानकारी यहाँ उपलब्ध नहीं है:',
    communitySourceNote: 'स्रोत: Open Food Facts (Global व India), GS1 / FSSAI FoSCoS रजिस्ट्री और लाइव वेब खोज। एलर्जी के लिए असली पैकेट जरूर पढ़ें।',
    viewOnOff: 'मूल रिकॉर्ड देखें',
    saveToPantry: 'स्मार्ट पेंट्री में सेव करें',
    savedToPantry: 'पेंट्री में सेव हो गया',
    cachedBadge: 'ऑफ़लाइन सेव',
    torchOnBtn: 'फ्लैशलाइट चालू',
    torchOffBtn: 'फ्लैशलाइट बंद',
    quickAddTitle: 'बारकोड स्कैन हो गया — पेंट्री में जोड़ें',
    quickAddHint: 'बारकोड नंबर साफ पढ़ा गया है, लेकिन यह लोकल/नया प्रोडक्ट अभी मुफ्त डेटाबेस में नहीं है। एक्सपायरी ट्रैक करने के लिए नाम लिखकर सेव करें।',
    quickAddNameLabel: 'प्रोडक्ट का नाम',
    quickAddBrandLabel: 'ब्रांड / कंपनी (वैकल्पिक)',
    quickAddExpiryLabel: 'एक्सपायरी तारीख',
    quickAddBtn: 'स्कैन बारकोड सेव करें',
    flipCameraBtn: 'कैमरा बदलें',
    captureDeepScanBtn: 'फोटो खींचकर AI से पढ़ें',
    aiReadingLabel: 'AI से बारकोड, ब्रांड और FSSAI नंबर पढ़ा जा रहा है...',
    fssaiLookupBtn: 'FSSAI जांचें',
    fssaiVerifiedLabel: 'FSSAI लाइसेंस रजिस्ट्री (भारत)',
    gs1RegistryLabel: 'GS1 बारकोड सत्यापन',
    verifyFoscosBtn: 'FSSAI FoSCoS पोर्टल पर जांचें',
    manufacturerLabel: 'निर्माता / पैकर',
    groundingSourcesTitle: 'सत्यापित वेब और रजिस्ट्री स्रोत',
    checkDigitValid: 'सही चेक डिजिट',
    checkDigitInvalid: 'चेक डिजिट असंगत',
    licenseTypeLabel: 'लाइसेंस प्रकार',
    stateLabel: 'राज्य / क्षेत्र',
    yearLabel: 'पंजीकरण वर्ष',
    fboSerialLabel: 'FBO क्रमांक',
  },
  pantry2: {
    addItemBtn: 'खाना जोड़ें',
    editBtn: 'बदलें',
    deleteBtn: 'हटाएं',
    confirmDeleteBtn: 'पक्का हटाएं?',
    deleteConfirmBtn: 'हटाएं',
    listViewBtn: 'लिस्ट देखें',
    gridViewBtn: 'ग्रिड',
    calendarViewBtn: 'एक्सपायरी कैलेंडर',
    filterExpiring: '3 दिन में खराब',
    allCategoriesFilter: 'सभी श्रेणियां',
    sortByExpiry: 'क्रम: एक्सपायरी तारीख',
    sortByFreshness: 'क्रम: ताज़गी स्कोर',
    sortByRecent: 'क्रम: हालिया स्कैन',
    expiredBadge: 'तारीख बीत गई',
    expiringSoonBadge: 'जल्दी खाएं',
    freshDateBadge: 'ठीक समय',
    daysLeft: 'दिन बाकी',
    daysAgo: 'दिन बीते',
    purchaseDateLabel: 'खरीद की तारीख',
    expiryDateLabel: 'एक्सपायरी / बेस्ट-बिफोर',
    quantityLabel: 'मात्रा',
    unitLabel: 'इकाई',
    zoneLabel: 'रखने की जगह',
    notesLabel: 'नोट्स',
    foodNameLabel: 'खाने का नाम',
    categoryLabel: 'श्रेणी',
    brandLabel: 'ब्रांड (वैकल्पिक)',
    saveItemBtn: 'सेव करें',
    cancelBtn: 'रद्द करें',
    modalAddTitle: 'पेंट्री में नया खाना जोड़ें',
    modalEditTitle: 'मात्रा और एक्सपायरी बदलें',
    calendarEmpty: 'इस दृश्य में कोई आइटम नहीं है।',
    calendarNoDate: 'एक्सपायरी तारीख नहीं लिखी',
    zones: {
      fridge: 'फ्रिज (4°C)',
      crisper: 'सब्ज़ी दराज (2°C)',
      freezer: 'फ्रीज़र (-18°C)',
      pantry: 'सूखी अलमारी (20°C)',
      counter: 'कमरे में बाहर (21°C)',
    },
  },
  knowledge: {
    quickGuidesTitle: 'ऑफ़लाइन रसोई और फूड सेफ्टी गाइड',
    quickGuidesSubtitle: 'बिना किसी पेड API के काम करता है — स्टोरेज, एक्सपायरी लेबल, और फफूंदी नियम पढ़ें।',
    searchPlaceholder: 'गाइड खोजें (जैसे फफूंदी, दूध, एक्सपायरी, फ्रिज)...',
    noMatches: 'इस शब्द से जुड़ी गाइड नहीं मिली।',
    askAssistantBtn: 'सहायक से पूछें',
  },
  insights2: {
    chartsTitle: 'ताज़गी चार्ट और बचत विश्लेषण',
    chartsSubtitle: 'खाने के प्रकार और ताज़गी के हिसाब से स्पष्ट ग्राफ़।',
    categoryChartTitle: 'प्रकार के अनुसार औसत ताज़गी',
    statusChartTitle: 'पेंट्री की स्थिति',
    downloadPdfBtn: 'PDF रिपोर्ट डाउनलोड करें',
    generatingPdf: 'PDF बन रहा है...',
    freshLabel: 'बिल्कुल ताज़ा',
    soonLabel: 'जल्दी उपयोग करें',
    spoiledLabel: 'खराब / कम स्कोर',
    itemsLabel: 'आइटम',
    avgScoreLabel: 'औसत स्कोर',
  },
  businessQc: {
    title: 'बिज़नेस और किचन QC जांच',
    subtitle: 'आने वाले माल के बैच, सप्लायर, तापमान (°C) और बाहरी जांच का रिकॉर्ड रखें तथा CSV/PDF रिपोर्ट निकालें।',
    newInspectionTitle: 'नया बैच दर्ज करें',
    itemNameLabel: 'आइटम का नाम',
    categoryLabel: 'श्रेणी',
    supplierLabel: 'सप्लायर / फार्म',
    batchCodeLabel: 'बैच / लॉट नंबर',
    tempLabel: 'तापमान (°C)',
    quantityKgLabel: 'वज़न (kg)',
    notesLabel: 'जांच टिप्पणी',
    checklistTitle: '5-बिंदु स्वच्छता व गुणवत्ता जांच',
    checkNoMold: 'कोई फफूंदी या चिकनापन नहीं',
    checkNoBruising: 'ज़्यादा चोट या सड़न नहीं',
    checkPackaging: 'पैकिंग साफ़ और सुरक्षित है',
    checkTemp: 'सही ठंडे तापमान पर प्राप्त',
    checkNoOdor: 'कोई खराब या खट्टी गंध नहीं',
    decisionLabel: 'बैच निर्णय',
    pass: 'पास (Pass)',
    hold: 'रोकें (Hold)',
    reject: 'अस्वीकार (Reject)',
    saveRecordBtn: 'QC रिकॉर्ड सेव करें',
    exportCsvBtn: 'CSV डाउनलोड',
    exportPdfBtn: 'QC PDF डाउनलोड',
    recordsTitle: 'हाल के बैच रिकॉर्ड',
    emptyRecords: 'अभी कोई बैच रिकॉर्ड नहीं है। ऊपर पहला बैच जोड़ें।',
    totalBatches: 'कुल बैच',
    passRate: 'पास प्रतिशत',
    holdCount: 'होल्ड पर',
    rejectCount: 'अस्वीकृत',
  },
};

const GU: V2LanguageStrings = {
  nav: {
    business: 'બિઝનેસ QC',
    homeMode: 'ઘરનું રસોડું',
    businessMode: 'બિઝનેસ QC',
  },
  safety: {
    visualDisclaimer:
      'આ માત્ર બાહ્ય ફોટો તપાસ છે. કોઈ ફોટો કે એક્સપાયરી તારીખ અદ્રશ્ય બેક્ટેરિયા, ઝેર કે કેમિકલ ભેળસેળની ખાતરી આપી શકતી નથી.',
    inconclusiveTitle: 'અસ્પષ્ટ ફોટો — ફરી તપાસો',
    inconclusiveHint:
      'ફોટો ઝાંખો, અંધારાવાળો અથવા ખોરાક સ્પષ્ટ ન દેખાતો હોવાથી પરિણામ અનિશ્ચિત છે. નજીકથી અને પૂરતા અજવાળામાં ફોટો પાડો.',
    expirySafetyNotice:
      'ફક્ત એક્સપાયરી તારીખ બાકી હોવાથી ખોરાક સલામત ન માનો — હંમેશા ગંધ, રંગ, ફૂગ અને ઠંડક તપાસો.',
    confidenceLabel: 'અંદાજિત ચોકસાઈ',
    uncalibratedNote: 'દ્રશ્ય અંદાજ',
  },
  defects: {
    heading: 'દેખાતી ખામીના સંકેતો',
    bruising: 'દબાયેલા ડાઘ',
    discoloration: 'રંગ બદલાવો',
    moldLike: 'ફૂગ જેવા ડાઘ',
    physicalDamage: 'બાહ્ય નુકસાન',
    none: 'નથી દેખાતું',
    mild: 'હળવું',
    moderate: 'મધ્યમ',
    severe: 'વધારે',
  },
  crop: {
    title: 'ફોટો ક્રોપ અને ફ્રેમ કરો',
    subtitle: 'વધુ સારી તપાસ માટે ખોરાકને વચ્ચે રાખો જેથી આજુબાજુની વધારાની વસ્તુ દૂર થાય.',
    zoomLabel: 'ઝૂમ',
    rotateBtn: '90° ફેરવો',
    aspectFree: '4:3 ફ્રેમ',
    aspectSquare: '1:1 ચોરસ',
    aspectLandscape: '16:9 પહોળો',
    retakeBtn: 'બીજો ફોટો પસંદ કરો',
    useFullBtn: 'આખો ફોટો વાપરો',
    analyzeCroppedBtn: 'ક્રોપ કરીને તપાસો',
    cancelBtn: 'રદ કરો',
  },
  scannerModes: {
    photoTab: 'ફોટો AI તપાસ',
    barcodeTab: 'બારકોડ અને પેકેટ તપાસ',
    modelCacheReady: 'ઓફલાઇન AI મોડલ તૈયાર',
    cacheModelBtn: 'ઓફલાઇન મોડલ સાચવો (~4MB)',
    cachingModelBtn: 'મોડલ લોડ થઈ રહ્યું છે...',
  },
  barcode: {
    title: 'બારકોડ અને પેકેટ ફૂડ માહિતી',
    subtitle: 'કેમેરાથી બારકોડ સ્કેન કરો, ફોટો અપલોડ કરો અથવા નંબર લખો (Open Food Facts મફત ડેટાબેઝ).',
    startScan: 'કેમેરાથી બારકોડ સ્કેન કરો',
    stopScan: 'કેમેરા બંધ કરો',
    uploadBarcodePhoto: 'બારકોડ ફોટો અપલોડ કરો',
    manualLabel: 'બારકોડ નંબર (EAN / UPC) અથવા 14-અંકનો FSSAI લાઇસન્સ નં.',
    manualPlaceholder: 'દા.ત. 8901491101837 અથવા FSSAI 10014022002751',
    lookupBtn: 'પ્રોડક્ટ શોધો',
    sampleLabel: 'નમૂના બારકોડ અજમાવો:',
    scanningHint: 'સારા અજવાળામાં બારકોડ અથવા FSSAI QR ને લીલી ફ્રેમની અંદર સ્થિર રાખો.',
    notFound: 'આ પ્રોડક્ટ પબ્લિક ડેટાબેઝમાં મળ્યું નથી. તમે તેની GS1/FSSAI વિગત જોઈ શકો છો અથવા સ્માર્ટ પેન્ટ્રીમાં ઉમેરી શકો છો.',
    apiError: 'હાલ પ્રોડક્ટ ડેટાબેઝ સાથે જોડાઈ શકાયું નથી. ઇન્ટરનેટ તપાસો અને ફરી પ્રયાસ કરો.',
    decodeError: 'ફોટોમાં બારકોડ વાંચી શકાયો નહીં. નજીકથી સ્પષ્ટ ફોટો લો, AI રીડ વાપરો અથવા નંબર લખો.',
    ingredientsTitle: 'ઘટકો (Ingredients)',
    allergensTitle: 'એલર્જી ચેતવણી (Allergens)',
    additivesTitle: 'એડિટિવ્સ અને રંગ',
    labelsTitle: 'લેબલ અને પ્રમાણપત્ર',
    nutritionTitle: 'પોષણ માહિતી',
    per100g: 'પ્રતિ 100g',
    calories: 'કેલરી / ઊર્જા',
    protein: 'પ્રોટીન',
    carbs: 'કાર્બ્સ',
    sugars: 'ખાંડ',
    fat: 'ચરબી',
    salt: 'મીઠું',
    nutriScore: 'Nutri-Score',
    novaGroup: 'NOVA પ્રોસેસિંગ',
    missingDataNote: 'અધૂરી માહિતી — અમુક વિગત ઉપલબ્ધ નથી:',
    communitySourceNote: 'સ્ત્રોત: Open Food Facts (Global અને India), GS1 / FSSAI FoSCoS રજિસ્ટ્રી અને લાઇવ વેબ સર્ચ. એલર્જી માટે અસલી પેકેટ જરૂર વાંચો.',
    viewOnOff: 'મૂળ રેકોર્ડ જુઓ',
    saveToPantry: 'સ્માર્ટ પેન્ટ્રીમાં સાચવો',
    savedToPantry: 'પેન્ટ્રીમાં સાચવાયું',
    cachedBadge: 'ઓફલાઇન સેવ',
    torchOnBtn: 'ફ્લેશલાઇટ ચાલુ',
    torchOffBtn: 'ફ્લેશલાઇટ બંધ',
    quickAddTitle: 'બારકોડ સ્કેન થયો — પેન્ટ્રીમાં ઉમેરો',
    quickAddHint: 'બારકોડ નંબર બરાબર વંચાયો છે, પરંતુ આ સ્થાનિક/નવું પ્રોડક્ટ હજી જાહેર ડેટાબેઝમાં નથી. એક્સપાયરી ટ્રેક કરવા નીચે નામ લખીને સાચવો.',
    quickAddNameLabel: 'પ્રોડક્ટનું નામ',
    quickAddBrandLabel: 'બ્રાન્ડ / કંપની (મરજિયાત)',
    quickAddExpiryLabel: 'એક્સપાયરી તારીખ',
    quickAddBtn: 'સ્કેન બારકોડ સાચવો',
    flipCameraBtn: 'કેમેરા ફેરવો',
    captureDeepScanBtn: 'ફોટો પાડી AI થી વાંચો',
    aiReadingLabel: 'AI વડે બારકોડ, બ્રાન્ડ અને FSSAI નંબર વાંચી રહ્યા છીએ...',
    fssaiLookupBtn: 'FSSAI તપાસો',
    fssaiVerifiedLabel: 'FSSAI લાઇસન્સ રજિસ્ટ્રી (ભારત)',
    gs1RegistryLabel: 'GS1 બારકોડ ચકાસણી',
    verifyFoscosBtn: 'FSSAI FoSCoS પોર્ટલ પર તપાસો',
    manufacturerLabel: 'ઉત્પાદક / પેકર',
    groundingSourcesTitle: 'ચકાસાયેલ વેબ અને રજિસ્ટ્રી સ્ત્રોતો',
    checkDigitValid: 'સાચો ચેક ડિજિટ',
    checkDigitInvalid: 'ચેક ડિજિટ મેળ ખાતો નથી',
    licenseTypeLabel: 'લાઇસન્સ પ્રકાર',
    stateLabel: 'રાજ્ય / વિસ્તાર',
    yearLabel: 'નોંધણી વર્ષ',
    fboSerialLabel: 'FBO નંબર',
  },
  pantry2: {
    addItemBtn: 'ખોરાક ઉમેરો',
    editBtn: 'ફેરફાર',
    deleteBtn: 'કાઢો',
    confirmDeleteBtn: 'ખાતરી કરો?',
    deleteConfirmBtn: 'દૂર કરો',
    listViewBtn: 'લિસ્ટ જુઓ',
    gridViewBtn: 'ગ્રીડ',
    calendarViewBtn: 'એક્સપાયરી કેલેન્ડર',
    filterExpiring: '3 દિવસમાં પૂરું',
    allCategoriesFilter: 'બધા પ્રકારો',
    sortByExpiry: 'ક્રમ: એક્સપાયરી તારીખ',
    sortByFreshness: 'ક્રમ: તાજગી',
    sortByRecent: 'ક્રમ: તાજેતરનું',
    expiredBadge: 'તારીખ વીતી',
    expiringSoonBadge: 'જલ્દી વાપરો',
    freshDateBadge: 'સમય છે',
    daysLeft: 'દિવસ બાકી',
    daysAgo: 'દિવસ વીત્યા',
    purchaseDateLabel: 'ખરીદીની તારીખ',
    expiryDateLabel: 'એક્સપાયરી / બેસ્ટ-બિફોર',
    quantityLabel: 'જથ્થો',
    unitLabel: 'એકમ',
    zoneLabel: 'રાખવાની જગ્યા',
    notesLabel: 'નોંધ',
    foodNameLabel: 'ખોરાકનું નામ',
    categoryLabel: 'પ્રકાર',
    brandLabel: 'બ્રાન્ડ (મરજિયાત)',
    saveItemBtn: 'સાચવો',
    cancelBtn: 'રદ કરો',
    modalAddTitle: 'પેન્ટ્રીમાં નવો ખોરાક ઉમેરો',
    modalEditTitle: 'જથ્થો અને એક્સપાયરી બદલો',
    calendarEmpty: 'આ વિભાગમાં કોઈ વસ્તુ નથી.',
    calendarNoDate: 'એક્સપાયરી તારીખ લખી નથી',
    zones: {
      fridge: 'ફ્રિજ (4°C)',
      crisper: 'શાકભાજીનું ખાનું (2°C)',
      freezer: 'ફ્રીઝર (-18°C)',
      pantry: 'સૂકી અભરાઈ (20°C)',
      counter: 'રૂમમાં બહાર (21°C)',
    },
  },
  knowledge: {
    quickGuidesTitle: 'ઓફલાઇન રસોડું અને ફૂડ સેફ્ટી ગાઇડ',
    quickGuidesSubtitle: 'કોઈ પેઇડ API વગર ચાલે છે — સ્ટોરેજ, એક્સપાયરી લેબલ અને ફૂગના નિયમો વાંચો.',
    searchPlaceholder: 'ગાઇડ શોધો (દા.ત. ફૂગ, દૂધ, એક્સપાયરી, ફ્રિજ)...',
    noMatches: 'આ શબ્દ માટે કોઈ ગાઇડ મળી નથી.',
    askAssistantBtn: 'સહાયકને પૂછો',
  },
  insights2: {
    chartsTitle: 'તાજગી ગ્રાફ અને બચત વિશ્લેષણ',
    chartsSubtitle: 'ખોરાકના પ્રકાર અને તાજગી મુજબ સરળ ચાર્ટ.',
    categoryChartTitle: 'પ્રકાર મુજબ સરેરાશ તાજગી',
    statusChartTitle: 'પેન્ટ્રીની સ્થિતિ',
    downloadPdfBtn: 'PDF રિપોર્ટ ડાઉનલોડ કરો',
    generatingPdf: 'PDF બની રહ્યું છે...',
    freshLabel: 'એકદમ તાજું',
    soonLabel: 'જલ્દી વાપરો',
    spoiledLabel: 'ખરાબ / ઓછો સ્કોર',
    itemsLabel: 'વસ્તુઓ',
    avgScoreLabel: 'સરેરાશ સ્કોર',
  },
  businessQc: {
    title: 'બિઝનેસ અને કિચન QC તપાસ',
    subtitle: 'આવતા માલના બેચ, સપ્લાયર, તાપમાન (°C) અને ગુણવત્તા તપાસ નોંધો તથા CSV/PDF રિપોર્ટ ડાઉનલોડ કરો.',
    newInspectionTitle: 'નવો બેચ નોંધો',
    itemNameLabel: 'વસ્તુનું નામ',
    categoryLabel: 'પ્રકાર',
    supplierLabel: 'સપ્લાયર / ફાર્મ',
    batchCodeLabel: 'બેચ / લોટ નંબર',
    tempLabel: 'તાપમાન (°C)',
    quantityKgLabel: 'વજન (kg)',
    notesLabel: 'તપાસ નોંધ',
    checklistTitle: '5-મુદ્દાની સ્વચ્છતા અને ગુણવત્તા તપાસ',
    checkNoMold: 'કોઈ ફૂગ કે ચીકાશ નથી',
    checkNoBruising: 'વધારે દબાયેલું કે સડેલું નથી',
    checkPackaging: 'પેકિંગ ચોખ્ખું અને અખંડ છે',
    checkTemp: 'યોગ્ય ઠંડા તાપમાને મળેલ છે',
    checkNoOdor: 'કોઈ ખરાબ કે ખાટી વાસ નથી',
    decisionLabel: 'બેચ નિર્ણય',
    pass: 'પાસ (Pass)',
    hold: 'રોકો (Hold)',
    reject: 'રદ (Reject)',
    saveRecordBtn: 'QC રેકોર્ડ સાચવો',
    exportCsvBtn: 'CSV ડાઉનલોડ',
    exportPdfBtn: 'QC PDF ડાઉનલોડ',
    recordsTitle: 'તાજેતરના બેચ રેકોર્ડ',
    emptyRecords: 'હજુ સુધી કોઈ બેચ નોંધાયો નથી. ઉપર પહેલી તપાસ ઉમેરો.',
    totalBatches: 'કુલ બેચ',
    passRate: 'પાસ ટકાવારી',
    holdCount: 'હોલ્ડ પર',
    rejectCount: 'રદ થયેલ',
  },
};

const ES: V2LanguageStrings = {
  nav: { business: 'QC Comercial', homeMode: 'Cocina Hogar', businessMode: 'QC Comercial' },
  safety: {
    visualDisclaimer:
      'Solo evaluación visual superficial. Una foto o fecha de caducidad no detecta bacterias invisibles, toxinas ni contaminación química.',
    inconclusiveTitle: 'Resultado Visual No Concluyente',
    inconclusiveHint:
      'La confianza es baja porque la foto está borrosa, oscura o no muestra claramente el alimento. Toma otra foto más cerca y con buena luz.',
    expirySafetyNotice:
      'Nunca asumas que un alimento es seguro solo por la fecha: revisa olor, textura, moho y refrigeración.',
    confidenceLabel: 'Certeza estimada',
    uncalibratedNote: 'Estimación visual',
  },
  defects: {
    heading: 'Señales de Defectos Visibles',
    bruising: 'Magulladuras',
    discoloration: 'Decoloración',
    moldLike: 'Manchas tipo Moho',
    physicalDamage: 'Daño Físico',
    none: 'No visible',
    mild: 'Leve',
    moderate: 'Moderado',
    severe: 'Alto',
  },
  crop: {
    title: 'Recortar Foto del Alimento',
    subtitle: 'Centra el alimento para eliminar el fondo antes de analizar.',
    zoomLabel: 'Zoom',
    rotateBtn: 'Girar 90°',
    aspectFree: 'Marco 4:3',
    aspectSquare: '1:1 Cuadrado',
    aspectLandscape: '16:9 Panorámico',
    retakeBtn: 'Elegir Otra',
    useFullBtn: 'Usar Foto Completa',
    analyzeCroppedBtn: 'Recortar y Analizar',
    cancelBtn: 'Cancelar',
  },
  scannerModes: {
    photoTab: 'Foto Alimento IA',
    barcodeTab: 'Código de Barras y Envasados',
    modelCacheReady: 'Caché sin conexión listo',
    cacheModelBtn: 'Preparar caché local (~4MB)',
    cachingModelBtn: 'Cargando recursos...',
  },
  barcode: {
    title: 'Escáner de Código de Barras y Envasados',
    subtitle: 'Escanea con cámara, sube una foto o escribe el número usando Open Food Facts.',
    startScan: 'Escanear con Cámara',
    stopScan: 'Detener Escáner',
    uploadBarcodePhoto: 'Subir Foto de Código',
    manualLabel: 'Código (EAN / UPC / GTIN) o Licencia FSSAI (14 dígitos)',
    manualPlaceholder: 'Ej. 8901491101837, 3017620422003 o FSSAI 10014022002751',
    lookupBtn: 'Buscar Producto',
    sampleLabel: 'Prueba códigos de ejemplo:',
    scanningHint: 'Mantén el código o QR FSSAI estable dentro del marco verde con buena luz.',
    notFound: 'Producto no hallado en catálogos públicos. Puedes verificar su código GS1/FSSAI o añadirlo a tu despensa.',
    apiError: 'No se pudo conectar al servidor de catálogo. Revisa tu conexión e inténtalo de nuevo.',
    decodeError: 'No se leyó ningún código en la foto. Acércate más, usa Capturar y Leer con IA o escribe los números.',
    ingredientsTitle: 'Ingredientes',
    allergensTitle: 'Alérgenos Declarados',
    additivesTitle: 'Aditivos y Números E',
    labelsTitle: 'Sellos y Certificaciones',
    nutritionTitle: 'Información Nutricional',
    per100g: 'por 100g',
    calories: 'Energía',
    protein: 'Proteínas',
    carbs: 'Carbohidratos',
    sugars: 'Azúcares',
    fat: 'Grasas',
    salt: 'Sal',
    nutriScore: 'Nutri-Score',
    novaGroup: 'Procesado NOVA',
    missingDataNote: 'Ficha parcial — faltan algunos campos:',
    communitySourceNote: 'Fuentes: Open Food Facts, Registro GS1 / FSSAI FoSCoS y búsqueda web. Revisa siempre el envase físico por alergias.',
    viewOnOff: 'Ver Ficha Original',
    saveToPantry: 'Guardar en Despensa',
    savedToPantry: 'Guardado',
    cachedBadge: 'En Caché Local',
    torchOnBtn: 'Encender Linterna',
    torchOffBtn: 'Apagar Linterna',
    quickAddTitle: 'Código Escaneado — Añadir a Despensa',
    quickAddHint: 'Se leyó el código, aunque no figura en el catálogo público. Escribe el nombre para seguir su caducidad.',
    quickAddNameLabel: 'Nombre del Producto',
    quickAddBrandLabel: 'Marca / Empresa (opcional)',
    quickAddExpiryLabel: 'Caducidad / Consumo Preferente',
    quickAddBtn: 'Guardar Código',
    flipCameraBtn: 'Cambiar Cámara',
    captureDeepScanBtn: 'Capturar y Leer Etiqueta con IA',
    aiReadingLabel: 'Leyendo código, marca y FSSAI con IA...',
    fssaiLookupBtn: 'Verificar FSSAI',
    fssaiVerifiedLabel: 'Registro FSSAI (India)',
    gs1RegistryLabel: 'Verificación GS1',
    verifyFoscosBtn: 'Verificar en Portal FSSAI FoSCoS',
    manufacturerLabel: 'Fabricante / Envasador',
    groundingSourcesTitle: 'Fuentes Web y Registro Verificadas',
    checkDigitValid: 'Dígito de Control Válido',
    checkDigitInvalid: 'Dígito de Control Inválido',
    licenseTypeLabel: 'Tipo de Licencia',
    stateLabel: 'Estado / UT',
    yearLabel: 'Año Reg.',
    fboSerialLabel: 'Serie FBO',
  },
  pantry2: {
    addItemBtn: 'Añadir Alimento',
    editBtn: 'Editar',
    deleteBtn: 'Eliminar',
    confirmDeleteBtn: '¿Confirmar?',
    deleteConfirmBtn: 'Quitar',
    listViewBtn: 'Lista',
    gridViewBtn: 'Cuadrícula',
    calendarViewBtn: 'Calendario',
    filterExpiring: 'Caduca ≤ 3d',
    allCategoriesFilter: 'Todas las Categorías',
    sortByExpiry: 'Orden: Caducidad',
    sortByFreshness: 'Orden: Frescura',
    sortByRecent: 'Orden: Reciente',
    expiredBadge: 'Vencido',
    expiringSoonBadge: 'Usar Pronto',
    freshDateBadge: 'En Fecha',
    daysLeft: 'd rest.',
    daysAgo: 'd venc.',
    purchaseDateLabel: 'Comprado El',
    expiryDateLabel: 'Consumo Preferente / Caducidad',
    quantityLabel: 'Cantidad',
    unitLabel: 'Unidad',
    zoneLabel: 'Zona de Almacenamiento',
    notesLabel: 'Notas',
    foodNameLabel: 'Nombre del Alimento',
    categoryLabel: 'Categoría',
    brandLabel: 'Marca (opcional)',
    saveItemBtn: 'Guardar',
    cancelBtn: 'Cancelar',
    modalAddTitle: 'Añadir Alimento a Despensa',
    modalEditTitle: 'Editar Alimento y Caducidad',
    calendarEmpty: 'Ningún elemento coincide con esta vista.',
    calendarNoDate: 'Sin Fecha Asignada',
    zones: {
      fridge: 'Nevera (4°C)',
      crisper: 'Cajón Verduras (2°C)',
      freezer: 'Congelador (-18°C)',
      pantry: 'Despensa Seca (20°C)',
      counter: 'Encimera (21°C)',
    },
  },
  knowledge: {
    quickGuidesTitle: 'Guías Sin Conexión de Cocina y Seguridad',
    quickGuidesSubtitle: 'Disponible sin APIs de pago — consulta almacenamiento, etiquetas y reglas de higiene.',
    searchPlaceholder: 'Buscar guías (ej. moho, leche, caducidad, nevera)...',
    noMatches: 'No hay guías que coincidan con esa búsqueda.',
    askAssistantBtn: 'Preguntar al Asistente',
  },
  insights2: {
    chartsTitle: 'Gráficos y Tendencias de Ahorro',
    chartsSubtitle: 'Desglose interactivo por categoría y estado de frescura.',
    categoryChartTitle: 'Frescura Media por Tipo de Alimento',
    statusChartTitle: 'Estado del Inventario',
    downloadPdfBtn: 'Descargar Informe PDF',
    generatingPdf: 'Generando PDF...',
    freshLabel: 'Óptimo',
    soonLabel: 'Usar Pronto',
    spoiledLabel: 'Deteriorado / Bajo',
    itemsLabel: 'Artículos',
    avgScoreLabel: 'Media',
  },
  businessQc: {
    title: 'Control de Calidad de Recepción (QC)',
    subtitle: 'Registra lotes entrantes, temperatura de recepción, defectos visuales y exporta CSV/PDF.',
    newInspectionTitle: 'Registrar Inspección de Lote',
    itemNameLabel: 'Nombre del Producto / Lote',
    categoryLabel: 'Categoría',
    supplierLabel: 'Proveedor / Finca',
    batchCodeLabel: 'Nº de Lote',
    tempLabel: 'Temp. Recibida (°C)',
    quantityKgLabel: 'Peso del Lote (kg)',
    notesLabel: 'Notas del Inspector',
    checklistTitle: 'Control Visual e Higiénico (5 puntos)',
    checkNoMold: 'Sin moho ni viscosidad visible',
    checkNoBruising: 'Sin magulladuras graves ni podredumbre',
    checkPackaging: 'Envases limpios e intactos',
    checkTemp: 'Temperatura de recepción adecuada',
    checkNoOdor: 'Sin olor agrio ni anómalo',
    decisionLabel: 'Decisión del Lote',
    pass: 'Aprobado',
    hold: 'Retenido',
    reject: 'Rechazado',
    saveRecordBtn: 'Guardar Inspección QC',
    exportCsvBtn: 'Exportar CSV',
    exportPdfBtn: 'Descargar QC PDF',
    recordsTitle: 'Inspecciones Recientes',
    emptyRecords: 'Aún no hay inspecciones registradas. Añade la primera arriba.',
    totalBatches: 'Lotes Revisados',
    passRate: 'Tasa Aprobación',
    holdCount: 'Retenidos',
    rejectCount: 'Rechazados',
  },
};

const FR: V2LanguageStrings = {
  nav: { business: 'Contrôle QC', homeMode: 'Cuisine Maison', businessMode: 'Contrôle QC' },
  safety: {
    visualDisclaimer:
      'Contrôle visuel de surface uniquement. Une photo ou une date limite ne prouve pas l’absence de bactéries invisibles ou de contaminants chimiques.',
    inconclusiveTitle: 'Analyse Visuelle Peu Concluante',
    inconclusiveHint:
      'La confiance est faible (photo floue, sombre ou aliment peu clair). Reprenez une photo nette et proche.',
    expirySafetyNotice:
      'Une date non dépassée ne garantit pas la sécurité : vérifiez toujours l’odeur, la texture et le froid.',
    confidenceLabel: 'Certitude estimée',
    uncalibratedNote: 'Estimation visuelle',
  },
  defects: {
    heading: 'Indices de Défauts Visibles',
    bruising: 'Meurtrissures',
    discoloration: 'Décoloration',
    moldLike: 'Taches de Moisissure',
    physicalDamage: 'Dommage Physique',
    none: 'Aucun visible',
    mild: 'Léger',
    moderate: 'Modéré',
    severe: 'Élevé',
  },
  crop: {
    title: 'Recadrer la Photo',
    subtitle: 'Centrez l’aliment afin d’écarter l’arrière-plan avant analyse.',
    zoomLabel: 'Zoom',
    rotateBtn: 'Pivoter 90°',
    aspectFree: 'Cadre 4:3',
    aspectSquare: '1:1 Carré',
    aspectLandscape: '16:9 Large',
    retakeBtn: 'Autre Photo',
    useFullBtn: 'Photo Complète',
    analyzeCroppedBtn: 'Recadrer & Analyser',
    cancelBtn: 'Annuler',
  },
  scannerModes: {
    photoTab: 'Photo Aliment IA',
    barcodeTab: 'Code-Barres & Emballés',
    modelCacheReady: 'Cache hors ligne prêt',
    cacheModelBtn: 'Préparer cache local (~4Mo)',
    cachingModelBtn: 'Chargement...',
  },
  barcode: {
    title: 'Lecteur Code-Barres & Produits Emballés',
    subtitle: 'Scannez avec caméra, importez une photo ou saisissez le numéro (Open Food Facts).',
    startScan: 'Scanner avec Caméra',
    stopScan: 'Arrêter Caméra',
    uploadBarcodePhoto: 'Importer Code-Barres',
    manualLabel: 'Code-barres (EAN / UPC / GTIN) ou Licence FSSAI (14 chiffres)',
    manualPlaceholder: 'Ex. 8901491101837, 3017620422003 ou FSSAI 10014022002751',
    lookupBtn: 'Rechercher',
    sampleLabel: 'Tester un code exemple :',
    scanningHint: 'Maintenez le code ou QR FSSAI immobile dans le cadre vert bien éclairé.',
    notFound: 'Produit introuvable dans le catalogue public. Vérifiez GS1/FSSAI ou ajoutez-le au garde-manger.',
    apiError: 'Impossible de joindre le catalogue produit. Vérifiez votre connexion.',
    decodeError: 'Aucun code lisible détecté. Approchez-vous, utilisez Lecture IA ou saisissez les chiffres.',
    ingredientsTitle: 'Ingrédients',
    allergensTitle: 'Allergènes Déclarés',
    additivesTitle: 'Additifs & Codes E',
    labelsTitle: 'Labels & Certifications',
    nutritionTitle: 'Valeurs Nutritionnelles',
    per100g: 'pour 100g',
    calories: 'Énergie',
    protein: 'Protéines',
    carbs: 'Glucides',
    sugars: 'Sucres',
    fat: 'Lipides',
    salt: 'Sel',
    nutriScore: 'Nutri-Score',
    novaGroup: 'Groupe NOVA',
    missingDataNote: 'Fiche partielle — champs manquants :',
    communitySourceNote: 'Sources : Open Food Facts, Registre GS1 / FSSAI FoSCoS & recherche web. Vérifiez toujours l’emballage physique.',
    viewOnOff: 'Voir Fiche Source',
    saveToPantry: 'Ajouter au Garde-Manger',
    savedToPantry: 'Enregistré',
    cachedBadge: 'En Cache Local',
    torchOnBtn: 'Allumer Lampe',
    torchOffBtn: 'Éteindre Lampe',
    quickAddTitle: 'Code Scanné — Ajouter au Garde-Manger',
    quickAddHint: 'Code lu proprement, mais absent de la base publique. Saisissez le nom pour suivre sa date.',
    quickAddNameLabel: 'Nom du Produit',
    quickAddBrandLabel: 'Marque (optionnel)',
    quickAddExpiryLabel: 'Date Limite / DDM',
    quickAddBtn: 'Enregistrer le Code',
    flipCameraBtn: 'Changer Caméra',
    captureDeepScanBtn: 'Capturer & Lire Étiquette IA',
    aiReadingLabel: 'Lecture IA du code, de la marque et FSSAI...',
    fssaiLookupBtn: 'Vérifier FSSAI',
    fssaiVerifiedLabel: 'Registre FSSAI (Inde)',
    gs1RegistryLabel: 'Vérification GS1',
    verifyFoscosBtn: 'Vérifier sur Portail FSSAI FoSCoS',
    manufacturerLabel: 'Fabricant / Conditionneur',
    groundingSourcesTitle: 'Sources Web & Registre Vérifiées',
    checkDigitValid: 'Chiffre Clé Valide',
    checkDigitInvalid: 'Chiffre Clé Invalide',
    licenseTypeLabel: 'Niveau Licence',
    stateLabel: 'État / Territoire',
    yearLabel: 'Année Enreg.',
    fboSerialLabel: 'Série FBO',
  },
  pantry2: {
    addItemBtn: 'Ajouter',
    editBtn: 'Modifier',
    deleteBtn: 'Supprimer',
    confirmDeleteBtn: 'Confirmer ?',
    deleteConfirmBtn: 'Retirer',
    listViewBtn: 'Liste',
    gridViewBtn: 'Grille',
    calendarViewBtn: 'Calendrier',
    filterExpiring: 'Expire ≤ 3j',
    allCategoriesFilter: 'Toutes Catégories',
    sortByExpiry: 'Tri : Expiration',
    sortByFreshness: 'Tri : Fraîcheur',
    sortByRecent: 'Tri : Récent',
    expiredBadge: 'Expiré',
    expiringSoonBadge: 'À Consommer',
    freshDateBadge: 'Dans les Temps',
    daysLeft: 'j rest.',
    daysAgo: 'j dépassé',
    purchaseDateLabel: 'Acheté Le',
    expiryDateLabel: 'Date Limite / DDM',
    quantityLabel: 'Quantité',
    unitLabel: 'Unité',
    zoneLabel: 'Zone de Stockage',
    notesLabel: 'Notes',
    foodNameLabel: 'Nom de l’Aliment',
    categoryLabel: 'Catégorie',
    brandLabel: 'Marque (optionnel)',
    saveItemBtn: 'Enregistrer',
    cancelBtn: 'Annuler',
    modalAddTitle: 'Ajouter au Garde-Manger',
    modalEditTitle: 'Modifier Aliment & Date',
    calendarEmpty: 'Aucun élément pour cette vue.',
    calendarNoDate: 'Sans Date Définie',
    zones: {
      fridge: 'Frigo (4°C)',
      crisper: 'Bac Légumes (2°C)',
      freezer: 'Congélateur (-18°C)',
      pantry: 'Placard Sec (20°C)',
      counter: 'Comptoir (21°C)',
    },
  },
  knowledge: {
    quickGuidesTitle: 'Guides Hors Ligne Cuisine & Sécurité',
    quickGuidesSubtitle: 'Fonctionne sans API payante — stockage, dates limites et hygiène.',
    searchPlaceholder: 'Rechercher un guide (ex. moisissure, lait, frigo)...',
    noMatches: 'Aucun guide ne correspond à ce mot-clé.',
    askAssistantBtn: 'Poser la Question à l’Assistant',
  },
  insights2: {
    chartsTitle: 'Graphiques & Tendances Anti-Gaspi',
    chartsSubtitle: 'Répartition interactive par catégorie et état de fraîcheur.',
    categoryChartTitle: 'Fraîcheur Moyenne par Catégorie',
    statusChartTitle: 'État de l’Inventaire',
    downloadPdfBtn: 'Télécharger le PDF',
    generatingPdf: 'Création du PDF...',
    freshLabel: 'Très Frais',
    soonLabel: 'À Utiliser Vite',
    spoiledLabel: 'Altéré / Bas',
    itemsLabel: 'Aliments',
    avgScoreLabel: 'Score Moy.',
  },
  businessQc: {
    title: 'Contrôle Qualité Réception (QC)',
    subtitle: 'Enregistrez lots reçus, températures, défauts visibles et exportez en CSV/PDF.',
    newInspectionTitle: 'Nouvelle Inspection de Lot',
    itemNameLabel: 'Nom du Lot / Produit',
    categoryLabel: 'Catégorie',
    supplierLabel: 'Fournisseur / Ferme',
    batchCodeLabel: 'Nº de Lot',
    tempLabel: 'Temp. Réception (°C)',
    quantityKgLabel: 'Poids du Lot (kg)',
    notesLabel: 'Notes Inspecteur',
    checklistTitle: 'Contrôle Visuel & Hygiène (5 points)',
    checkNoMold: 'Aucune moisissure ni film visqueux',
    checkNoBruising: 'Pas de chocs sévères ni pourriture',
    checkPackaging: 'Emballages propres et intacts',
    checkTemp: 'Température de réception conforme',
    checkNoOdor: 'Aucune odeur aigre ou suspecte',
    decisionLabel: 'Décision Lot',
    pass: 'Validé',
    hold: 'En Attente',
    reject: 'Rejeté',
    saveRecordBtn: 'Enregistrer Contrôle QC',
    exportCsvBtn: 'Exporter CSV',
    exportPdfBtn: 'Télécharger QC PDF',
    recordsTitle: 'Inspections Récentes',
    emptyRecords: 'Aucune inspection enregistrée pour le moment.',
    totalBatches: 'Lots Contrôlés',
    passRate: 'Taux Validation',
    holdCount: 'En Attente',
    rejectCount: 'Rejetés',
  },
};

const AR: V2LanguageStrings = {
  nav: { business: 'فحص الأعمال', homeMode: 'مطبخ المنزل', businessMode: 'فحص الأعمال' },
  safety: {
    visualDisclaimer:
      'هذا فحص بصري للسطح فقط. الصورة أو تاريخ الصلاحية لا يثبتان خلو الطعام من البكتيريا غير المرئية أو المواد الكيميائية.',
    inconclusiveTitle: 'فحص غير حاسم — أعد التصوير',
    inconclusiveHint:
      'الثقة منخفضة لأن الصورة غير واضحة أو مظلمة. يرجى التقاط صورة قريبة وواضحة.',
    expirySafetyNotice:
      'لا تعتبر الطعام آمناً لمجرد عدم انتهاء صلاحيته — افحص الرائحة والملمس والتبريد دائماً.',
    confidenceLabel: 'نسبة الثقة التقديرية',
    uncalibratedNote: 'تقدير بصري',
  },
  defects: {
    heading: 'مؤشرات العيوب الظاهرة',
    bruising: 'كدمات',
    discoloration: 'تغير اللون',
    moldLike: 'بقع تشبه العفن',
    physicalDamage: 'تلف ظاهري',
    none: 'لا يوجد',
    mild: 'طفيف',
    moderate: 'متوسط',
    severe: 'مرتفع',
  },
  crop: {
    title: 'قص وتأطير الصورة',
    subtitle: 'وسّط الطعام لإزالة الخلفية قبل التحليل.',
    zoomLabel: 'تكبير',
    rotateBtn: 'تدوير 90°',
    aspectFree: 'إطار 4:3',
    aspectSquare: '1:1 مربع',
    aspectLandscape: '16:9 عريض',
    retakeBtn: 'اختيار صورة أخرى',
    useFullBtn: 'استخدام الصورة كاملة',
    analyzeCroppedBtn: 'قص وفحص الطعام',
    cancelBtn: 'إلغاء',
  },
  scannerModes: {
    photoTab: 'فحص الصورة بالذكاء',
    barcodeTab: 'الباركود والأغذية المعبأة',
    modelCacheReady: 'التخزين المحلي جاهز',
    cacheModelBtn: 'تجهيز التخزين المحلي (~4MB)',
    cachingModelBtn: 'جارٍ التحميل...',
  },
  barcode: {
    title: 'فحص الباركود والأغذية المعبأة',
    subtitle: 'امسح بالكاميرا أو ارفع صورة أو اكتب الرقم عبر Open Food Facts.',
    startScan: 'مسح الباركود بالكاميرا',
    stopScan: 'إيقاف الماسح',
    uploadBarcodePhoto: 'رفع صورة باركود',
    manualLabel: 'رقم الباركود (EAN / UPC / GTIN) أو رخصة FSSAI من 14 رقماً',
    manualPlaceholder: 'مثال: 8901491101837 أو FSSAI 10014022002751',
    lookupBtn: 'بحث المنتج',
    sampleLabel: 'جرّب رموزاً نموذجية:',
    scanningHint: 'ثبّت الباركود أو رمز FSSAI داخل الإطار الأخضر تحت إضاءة جيدة.',
    notFound: 'المنتج غير موجود في الكتالوج العام. يمكنك التحقق من GS1/FSSAI أو حفظه في المخزون.',
    apiError: 'تعذر الوصول إلى خادم المنتجات حالياً. تحقق من الاتصال وأعد المحاولة.',
    decodeError: 'لم يُقرأ باركود في الصورة. التقط صورة أقرب أو استخدم القراءة بالذكاء الاصطناعي.',
    ingredientsTitle: 'المكونات',
    allergensTitle: 'مسببات الحساسية المعلنة',
    additivesTitle: 'الإضافات والأرقام E',
    labelsTitle: 'الشهادات والملصقات',
    nutritionTitle: 'الحقائق التغذوية',
    per100g: 'لكل 100غ',
    calories: 'الطاقة',
    protein: 'البروتين',
    carbs: 'الكربوهيدرات',
    sugars: 'السكريات',
    fat: 'الدهون',
    salt: 'الملح',
    nutriScore: 'Nutri-Score',
    novaGroup: 'معالجة NOVA',
    missingDataNote: 'سجل جزئي — بعض الحقول غير متوفرة:',
    communitySourceNote: 'المصادر: Open Food Facts وسجل GS1 / FSSAI FoSCoS. راجع العبوة الفعلية دائماً للحساسية.',
    viewOnOff: 'عرض السجل الأصلي',
    saveToPantry: 'حفظ في مخزوني',
    savedToPantry: 'تم الحفظ',
    cachedBadge: 'محفوظ محلياً',
    torchOnBtn: 'تشغيل الفلاش',
    torchOffBtn: 'إطفاء الفلاش',
    quickAddTitle: 'تم مسح الباركود — أضف للمخزون',
    quickAddHint: 'قُرئ الرمز بنجاح لكنه غير مسجل بالقاعدة العامة. أدخل الاسم لمتابعة الصلاحية.',
    quickAddNameLabel: 'اسم المنتج',
    quickAddBrandLabel: 'العلامة التجارية (اختياري)',
    quickAddExpiryLabel: 'تاريخ الانتهاء',
    quickAddBtn: 'حفظ الباركود',
    flipCameraBtn: 'تبديل الكاميرا',
    captureDeepScanBtn: 'التقاط وقراءة الملصق بالذكاء',
    aiReadingLabel: 'جارٍ قراءة الباركود والعلامة ورقم FSSAI...',
    fssaiLookupBtn: 'التحقق من FSSAI',
    fssaiVerifiedLabel: 'سجل تراخيص FSSAI (الهند)',
    gs1RegistryLabel: 'تحقق باركود GS1',
    verifyFoscosBtn: 'التحقق عبر بوابة FSSAI FoSCoS',
    manufacturerLabel: 'الشركة المصنعة / المعبئ',
    groundingSourcesTitle: 'مصادر الويب والسجل الموثقة',
    checkDigitValid: 'رقم تحقق صحيح',
    checkDigitInvalid: 'رقم تحقق غير متطابق',
    licenseTypeLabel: 'فئة الترخيص',
    stateLabel: 'الولاية / الإقليم',
    yearLabel: 'سنة التسجيل',
    fboSerialLabel: 'الرقم التسلسلي FBO',
  },
  pantry2: {
    addItemBtn: 'إضافة طعام',
    editBtn: 'تعديل',
    deleteBtn: 'حذف',
    confirmDeleteBtn: 'تأكيد الحذف؟',
    deleteConfirmBtn: 'إزالة',
    listViewBtn: 'قائمة',
    gridViewBtn: 'شبكة',
    calendarViewBtn: 'تقويم الصلاحية',
    filterExpiring: 'ينتهي ≤ 3 أيام',
    allCategoriesFilter: 'جميع الفئات',
    sortByExpiry: 'الترتيب: الصلاحية',
    sortByFreshness: 'الترتيب: النضارة',
    sortByRecent: 'الترتيب: الأحدث',
    expiredBadge: 'منتهي',
    expiringSoonBadge: 'استخدم قريباً',
    freshDateBadge: 'صالح',
    daysLeft: 'ي متبقٍ',
    daysAgo: 'ي مضت',
    purchaseDateLabel: 'تاريخ الشراء',
    expiryDateLabel: 'تاريخ الانتهاء',
    quantityLabel: 'الكمية',
    unitLabel: 'الوحدة',
    zoneLabel: 'منطقة التخزين',
    notesLabel: 'ملاحظات',
    foodNameLabel: 'اسم الطعام',
    categoryLabel: 'الفئة',
    brandLabel: 'العلامة (اختياري)',
    saveItemBtn: 'حفظ العنصر',
    cancelBtn: 'إلغاء',
    modalAddTitle: 'إضافة طعام إلى المخزون',
    modalEditTitle: 'تعديل العنصر والصلاحية',
    calendarEmpty: 'لا توجد عناصر مطابقة لهذا العرض.',
    calendarNoDate: 'بدون تاريخ محدد',
    zones: {
      fridge: 'الثلاجة (4°C)',
      crisper: 'درج الخضار (2°C)',
      freezer: 'الفريزر (-18°C)',
      pantry: 'مخزن جاف (20°C)',
      counter: 'سطح المطبخ (21°C)',
    },
  },
  knowledge: {
    quickGuidesTitle: 'أدلة المطبخ وسلامة الغذاء دون إنترنت',
    quickGuidesSubtitle: 'تعمل دون واجهات مدفوعة — تصفح قواعد التخزين والعفن والنظافة.',
    searchPlaceholder: 'ابحث في الأدلة (مثل: عفن، حليب، ثلاجة)...',
    noMatches: 'لا توجد أدلة مطابقة لهذا البحث.',
    askAssistantBtn: 'اسأل المساعد',
  },
  insights2: {
    chartsTitle: 'الرسوم البيانية وتحليلات التوفير',
    chartsSubtitle: 'تفصيل تفاعلي حسب الفئة وحالة النضارة.',
    categoryChartTitle: 'متوسط النضارة حسب النوع',
    statusChartTitle: 'حالة صحة المخزون',
    downloadPdfBtn: 'تحميل تقرير PDF',
    generatingPdf: 'جارٍ إنشاء PDF...',
    freshLabel: 'طازج جداً',
    soonLabel: 'استخدم قريباً',
    spoiledLabel: 'تالف / منخفض',
    itemsLabel: 'عناصر',
    avgScoreLabel: 'متوسط الدرجة',
  },
  businessQc: {
    title: 'فحص جودة الاستلام للأعمال (QC)',
    subtitle: 'سجّل الدفعات الواردة ودرجة الحرارة والعيوب المرئية وصدّر تقارير CSV/PDF.',
    newInspectionTitle: 'تسجيل فحص دفعة',
    itemNameLabel: 'اسم الصنف / الدفعة',
    categoryLabel: 'الفئة',
    supplierLabel: 'المورد / المزرعة',
    batchCodeLabel: 'رقم الدفعة',
    tempLabel: 'حرارة الاستلام (°C)',
    quantityKgLabel: 'وزن الدفعة (كغ)',
    notesLabel: 'ملاحظات المفتش',
    checklistTitle: 'فحص النظافة والجودة (5 نقاط)',
    checkNoMold: 'خلو من العفن أو اللزوجة الظاهرة',
    checkNoBruising: 'لا توجد كدمات شديدة أو تعفن',
    checkPackaging: 'تغليف نظيف وسليم',
    checkTemp: 'ضمن درجة حرارة الاستلام الآمنة',
    checkNoOdor: 'لا توجد رائحة حامضة أو غريبة',
    decisionLabel: 'قرار الدفعة',
    pass: 'مقبول',
    hold: 'قيد المراجعة',
    reject: 'مرفوض',
    saveRecordBtn: 'حفظ سجل الفحص',
    exportCsvBtn: 'تصدير CSV',
    exportPdfBtn: 'تحميل QC PDF',
    recordsTitle: 'فحوصات الدفعات الأخيرة',
    emptyRecords: 'لم تُسجّل أي دفعات بعد. أضف أول فحص بالأعلى.',
    totalBatches: 'الدفعات المفحوصة',
    passRate: 'نسبة القبول',
    holdCount: 'قيد المراجعة',
    rejectCount: 'المرفوضة',
  },
};

export const V2_STRINGS: Record<SupportedLanguage, V2LanguageStrings> = {
  en: EN,
  hi: HI,
  gu: GU,
  es: ES,
  fr: FR,
  ar: AR,
};
