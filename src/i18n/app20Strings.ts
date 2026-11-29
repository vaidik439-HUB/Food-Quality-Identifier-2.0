import type { SupportedLanguage } from './translations';
import type { FoodDateType } from '../types/bioveritas';

export interface App20LanguageStrings {
  pwa: {
    installBtn: string;
    installedLabel: string;
    guideTitle: string;
    androidStepsTitle: string;
    androidStepsBody: string;
    iosStepsTitle: string;
    iosStepsBody: string;
    closeBtn: string;
    offlineNotice: string;
    updateReadyNotice: string;
    updateBtn: string;
  };
  routes: {
    home: string;
    scanner: string;
    results: string;
    dashboard: string;
    inventory: string;
    calendar: string;
    notifications: string;
    history: string;
    storageGuide: string;
    settings: string;
    login: string;
    register: string;
    resetPassword: string;
    verifyEmail: string;
    privacy: string;
    terms: string;
    admin: string;
  };
  auth: {
    loginTitle: string;
    loginSubtitle: string;
    registerTitle: string;
    registerSubtitle: string;
    resetTitle: string;
    resetSubtitle: string;
    verifyTitle: string;
    verifySubtitle: string;
    nameLabel: string;
    emailLabel: string;
    passwordLabel: string;
    confirmPasswordLabel: string;
    signInBtn: string;
    createAccountBtn: string;
    googleBtn: string;
    guestBtn: string;
    forgotLink: string;
    noAccountLink: string;
    hasAccountLink: string;
    backToLogin: string;
    sendResetBtn: string;
    resetSentMsg: string;
    resendVerifyBtn: string;
    refreshVerifyBtn: string;
    verifySentMsg: string;
    verifyPendingNote: string;
    verifyRequiredBanner: string;
    signOutBtn: string;
    passwordMismatch: string;
    passwordShort: string;
    orDivider: string;
  };
  dashboard: {
    title: string;
    subtitle: string;
    kpiActive: string;
    kpiExpiringSoon: string;
    kpiUnreadAlerts: string;
    kpiTotalScans: string;
    expiringQueueTitle: string;
    noExpiringSoon: string;
    recentScansTitle: string;
    noRecentScans: string;
    quickScanBtn: string;
    openInventoryBtn: string;
    openNotificationsBtn: string;
    openSettingsBtn: string;
    categoryBreakdownTitle: string;
    kpiTotalSaved: string;
    kpiToday: string;
    kpiWithin3d: string;
    kpiWithin7d: string;
    kpiOverdue: string;
    wasteStatsTitle: string;
    wasteSavedLabel: string;
    consumedCountLabel: string;
    discardedCountLabel: string;
    foodCategoriesTitle: string;
    notifSummaryTitle: string;
    urgentAlertsLabel: string;
    keptPctLabel: string;
    daysLeftShort: string;
    daysOverdueShort: string;
  };
  notifications: {
    title: string;
    subtitle: string;
    checkNowBtn: string;
    markAllReadBtn: string;
    filterAll: string;
    filterUnread: string;
    filterUrgent: string;
    filterToday: string;
    filterTomorrow: string;
    filterWithin3d: string;
    filterWithin7d: string;
    filterOverdue: string;
    markReadBtn: string;
    deleteBtn: string;
    emptyTitle: string;
    emptyHint: string;
    pushCardTitle: string;
    pushEnabledDesc: string;
    pushDisabledDesc: string;
    pushDeniedDesc: string;
    pushUnsupportedDesc: string;
    pushPausedDesc: string;
    enablePushBtn: string;
    disablePushBtn: string;
    timezoneBadgeLabel: string;
    viewInPantryBtn: string;
  };
  history: {
    title: string;
    subtitle: string;
    filterAll: string;
    filterPhoto: string;
    filterBarcode: string;
    searchPlaceholder: string;
    emptyTitle: string;
    emptyHint: string;
    photoBadge: string;
    barcodeBadge: string;
  };
  storageGuide: {
    title: string;
    subtitle: string;
    safetyRule: string;
    cards: Array<{
      category: string;
      idealZone: string;
      tempHint: string;
      tip: string;
      spoilageCue: string;
    }>;
  };
  settings: {
    title: string;
    subtitle: string;
    timezoneLabel: string;
    timezoneHint: string;
    remindersSectionTitle: string;
    enableAllLabel: string;
    days3Label: string;
    day1Label: string;
    dayOfLabel: string;
    overdueLabel: string;
    channelsTitle: string;
    inAppChannelLabel: string;
    pushChannelLabel: string;
    emailChannelLabel: string;
    emailChannelNote: string;
    appearanceTitle: string;
    saveBtn: string;
    savedMsg: string;
    accountTitle: string;
    verifiedBadge: string;
    unverifiedBadge: string;
    guestBadge: string;
  };
  dateTypes: Record<FoodDateType, string>;
  barcodeConfirm: {
    bannerTitle: string;
    bannerHint: string;
    detectedTextLabel: string;
    confirmCheckboxLabel: string;
    confirmedTag: string;
    needsConfirmTag: string;
    dateTypeLabel: string;
    dateValueLabel: string;
  };
  adminMonitoring: {
    tabTelemetry: string;
    tabSecurity: string;
    tabHealth: string;
    refreshBtn: string;
    totalAiRequests: string;
    quotaBlocked: string;
    rateLimited: string;
    uploadRejected: string;
    avgLatencyMs: string;
    modelBreakdownTitle: string;
    recentEventsTitle: string;
    noEventsYet: string;
    healthTitle: string;
    edgeModelStatusLabel: string;
    edgeModelDisabledText: string;
    cronConfiguredLabel: string;
    accessDeniedMsg: string;
    errorRateLabel: string;
    fallbackCountLabel: string;
    quotaWarningBanner: string;
    activeUsers7dLabel: string;
    failedRequestsLabel: string;
    successRateLabel: string;
  };
  notFound: {
    title: string;
    subtitle: string;
    backHomeBtn: string;
    openScannerBtn: string;
  };
}

const EN: App20LanguageStrings = {
  pwa: {
    installBtn: 'Install App',
    installedLabel: 'App Installed',
    guideTitle: 'Install Food Quality Identifier',
    androidStepsTitle: 'Android / Chrome / Edge',
    androidStepsBody:
      'Open browser menu (three dots) and tap "Install app" or "Add to Home screen" to launch fullscreen with offline pantry cache.',
    iosStepsTitle: 'iPhone & iPad (Safari)',
    iosStepsBody:
      'Tap the Share icon at the bottom of Safari, scroll down, and tap "Add to Home Screen" then "Add".',
    closeBtn: 'Got it',
    offlineNotice:
      'You are offline. Saved pantry items remain accessible locally; Cloud AI scans require an internet connection.',
    updateReadyNotice: 'A newer version of Food Quality Identifier is ready.',
    updateBtn: 'Update now',
  },
  routes: {
    home: 'Home',
    scanner: 'Scanner',
    results: 'Analysis Results',
    dashboard: 'Dashboard',
    inventory: 'Inventory',
    calendar: 'Expiry Calendar',
    notifications: 'Notifications',
    history: 'Scan History',
    storageGuide: 'Storage Guide',
    settings: 'Settings',
    login: 'Sign In',
    register: 'Create Account',
    resetPassword: 'Reset Password',
    verifyEmail: 'Verify Email',
    privacy: 'Privacy',
    terms: 'Terms',
    admin: 'Admin',
  },
  auth: {
    loginTitle: 'Sign in to your kitchen workspace',
    loginSubtitle: 'Sync scans, food inventory, expiry alerts, and personal settings across devices.',
    registerTitle: 'Create your free account',
    registerSubtitle: 'Track pantry expiry dates safely and enable Cloud AI visual food screening.',
    resetTitle: 'Reset your password',
    resetSubtitle: 'Enter your email address and we will send you a Firebase password reset link.',
    verifyTitle: 'Verify your email address',
    verifySubtitle:
      'For security and abuse prevention, Cloud AI endpoints and Firestore sync require a verified email address.',
    nameLabel: 'Full Name',
    emailLabel: 'Email Address',
    passwordLabel: 'Password (min 8 characters)',
    confirmPasswordLabel: 'Confirm Password',
    signInBtn: 'Sign In',
    createAccountBtn: 'Create Free Account',
    googleBtn: 'Continue with Google',
    guestBtn: 'Continue Offline as Guest',
    forgotLink: 'Forgot password?',
    noAccountLink: 'New here? Create an account',
    hasAccountLink: 'Already have an account? Sign in',
    backToLogin: 'Back to Sign In',
    sendResetBtn: 'Send Reset Link',
    resetSentMsg: 'Password reset link sent. Check your inbox and spam folder.',
    resendVerifyBtn: 'Resend Verification Email',
    refreshVerifyBtn: 'I Verified My Email — Refresh Status',
    verifySentMsg: 'Verification email sent. Open the link in your inbox, then tap Refresh Status.',
    verifyPendingNote: 'Your account is signed in locally, awaiting email verification.',
    verifyRequiredBanner:
      'Please verify your email address before running Cloud AI scans or syncing pantry items.',
    signOutBtn: 'Sign Out',
    passwordMismatch: 'Passwords do not match.',
    passwordShort: 'Password must be at least 8 characters long.',
    orDivider: 'or',
  },
  dashboard: {
    title: 'Kitchen Overview Dashboard',
    subtitle: 'Your live snapshot of food inventory health, urgent expiry windows, and scan activity.',
    kpiActive: 'Active Tracked Foods',
    kpiExpiringSoon: 'Expiring <= 3 Days',
    kpiUnreadAlerts: 'Unread Alerts',
    kpiTotalScans: 'Saved Scan History',
    expiringQueueTitle: 'Needs Attention First',
    noExpiringSoon: 'No items expiring within the next 3 days.',
    recentScansTitle: 'Recent Food Scans',
    noRecentScans: 'No scans recorded yet. Start by scanning an item or package barcode.',
    quickScanBtn: 'Open Scanner',
    openInventoryBtn: 'Food Inventory',
    openNotificationsBtn: 'View Alerts',
    openSettingsBtn: 'Reminder Settings',
    categoryBreakdownTitle: 'Inventory by Storage Zone',
    kpiTotalSaved: 'Total Saved Items',
    kpiToday: 'Expiring Today',
    kpiWithin3d: 'Within 3 Days',
    kpiWithin7d: 'Within 7 Days',
    kpiOverdue: 'Overdue Items',
    wasteStatsTitle: 'Food Waste Reduction',
    wasteSavedLabel: 'Saved from Waste',
    consumedCountLabel: 'Consumed',
    discardedCountLabel: 'Discarded / Composted',
    foodCategoriesTitle: 'Food Categories',
    notifSummaryTitle: 'Notification Summary',
    urgentAlertsLabel: 'Urgent Alerts',
    keptPctLabel: 'kept',
    daysLeftShort: 'd left',
    daysOverdueShort: 'd overdue',
  },
  notifications: {
    title: 'Expiry Notification Centre',
    subtitle: 'Deduplicated timezone-aware reminders so nothing goes bad unnoticed.',
    checkNowBtn: 'Check Expiry Reminders Now',
    markAllReadBtn: 'Mark All Read',
    filterAll: 'All',
    filterUnread: 'Unread',
    filterUrgent: 'Urgent',
    filterToday: 'Today',
    filterTomorrow: 'Tomorrow',
    filterWithin3d: 'Within 3 Days',
    filterWithin7d: 'Within 7 Days',
    filterOverdue: 'Overdue',
    markReadBtn: 'Mark Read',
    deleteBtn: 'Dismiss',
    emptyTitle: 'No expiry alerts yet',
    emptyHint: 'Add expiry, best-before, or use-by dates in Food Inventory to receive automatic alerts.',
    pushCardTitle: 'Browser Push Notifications',
    pushEnabledDesc: 'Browser notifications enabled. You will receive expiry alerts for upcoming food windows.',
    pushDisabledDesc: 'Enable browser notifications for timely 3-day, 1-day, and expiry-day warnings.',
    pushDeniedDesc: 'Browser notification permission is denied in site settings. Re-enable notifications in browser settings or review alerts here.',
    pushUnsupportedDesc: 'Browser notifications are unavailable in this browser or context. In-app Notification Centre alerts remain active.',
    pushPausedDesc: 'Browser permission is granted, and browser alerts are currently paused.',
    enablePushBtn: 'Enable Browser Alerts',
    disablePushBtn: 'Disable Browser Alerts',
    timezoneBadgeLabel: 'Timezone',
    viewInPantryBtn: 'Open Inventory',
  },
  history: {
    title: 'Scan History',
    subtitle: 'Timestamped log of your visual AI food quality checks and barcode package lookups.',
    filterAll: 'All Scans',
    filterPhoto: 'Photo AI',
    filterBarcode: 'Barcode / FSSAI',
    searchPlaceholder: 'Filter history by food name or engine...',
    emptyTitle: 'No scan history yet',
    emptyHint: 'Completed photo inspections and barcode scans appear here automatically.',
    photoBadge: 'Photo Check',
    barcodeBadge: 'Barcode Check',
  },
  storageGuide: {
    title: 'Food Storage & Safety Guide',
    subtitle: 'Evidence-based storage temperatures and visual inspection cues by food category.',
    safetyRule:
      'Important: Visual AI and printed Best-Before dates cannot detect invisible pathogens like Salmonella or Listeria. When in doubt, throw it out.',
    cards: [
      {
        category: 'Fresh Fruits',
        idealZone: 'Crisper Drawer or Cool Counter (until ripe)',
        tempHint: '2°C – 4°C after ripening',
        tip: 'Keep ethylene producers (apples, bananas) separate from berries and leafy greens.',
        spoilageCue: 'Weeping liquid, fuzzy mold mycelium, fermented sour odor.',
      },
      {
        category: 'Leafy & Root Vegetables',
        idealZone: 'High-Humidity Crisper Drawer',
        tempHint: '1°C – 4°C (dry excess moisture)',
        tip: 'Store greens with a dry paper towel; keep potatoes & onions in a cool dark cupboard (never fridge).',
        spoilageCue: 'Dark slimy leaves, soft black spots, sprouting with shriveling.',
      },
      {
        category: 'Dairy & Eggs',
        idealZone: 'Middle / Back Fridge Shelf (never door)',
        tempHint: '1°C – 4°C',
        tip: 'Keep milk and yogurt away from the fridge door where temperatures fluctuate.',
        spoilageCue: 'Curdling, sour odor, bulging foil lid, past Use-By date.',
      },
      {
        category: 'Bakery & Breads',
        idealZone: 'Airtight Bread Box or Freezer',
        tempHint: 'Room temp <= 4 days; Freeze for months',
        tip: 'Refrigerating bread accelerates staling; freeze slices you will not eat within 3 days.',
        spoilageCue: 'Blue/green/white mold spots — discard entire loaf immediately.',
      },
      {
        category: 'Cooked Leftovers',
        idealZone: 'Shallow Sealed Fridge Containers',
        tempHint: '<= 4°C within 2 hours of cooking',
        tip: 'Label with cooked date and reheat thoroughly; consume within 3–4 days.',
        spoilageCue: 'Off odor, slimy film, gas bubbles, or sitting at room temp > 2 hours.',
      },
      {
        category: 'Packaged & Canned Foods',
        idealZone: 'Dry Cool Pantry Cupboard',
        tempHint: '10°C – 21°C away from heat',
        tip: 'Always confirm the printed Use-By vs Best-Before date and follow refrigerate-after-opening instructions.',
        spoilageCue: 'Swollen lids, broken tamper seal, leaking seams, rusted cans.',
      },
    ],
  },
  settings: {
    title: 'User Preferences & Reminder Settings',
    subtitle: 'Configure your local timezone, expiry reminder thresholds, and notification channels.',
    timezoneLabel: 'Reminder Timezone',
    timezoneHint: 'Defaults to Asia/Kolkata (IST). Reminders evaluate midnight day boundaries using this timezone.',
    remindersSectionTitle: 'Expiry Reminder Schedule',
    enableAllLabel: 'Enable automated expiry alerts',
    days3Label: '3 days before target date',
    day1Label: '1 day before target date',
    dayOfLabel: 'On the expiry / best-before day',
    overdueLabel: 'Overdue warning after target date passes',
    channelsTitle: 'Notification Channels',
    inAppChannelLabel: 'In-app Notification Centre alerts',
    pushChannelLabel: 'Web Push notifications (supported browsers)',
    emailChannelLabel: 'Email summary reminders (when mail provider is configured)',
    emailChannelNote: 'Zero-cost default runs in-app + browser push without requiring a paid email service.',
    appearanceTitle: 'Language, Theme & App Install',
    saveBtn: 'Save Preferences',
    savedMsg: 'Preferences saved.',
    accountTitle: 'Account Status',
    verifiedBadge: 'Verified Account',
    unverifiedBadge: 'Email Not Verified',
    guestBadge: 'Offline Guest Mode',
  },
  dateTypes: {
    expiry: 'Expiry Date',
    best_before: 'Best Before',
    use_by: 'Use By',
  },
  barcodeConfirm: {
    bannerTitle: 'Confirm Extracted Packaging Date',
    bannerHint: 'AI label readers can misread smeared ink. Verify the printed date before saving to inventory.',
    detectedTextLabel: 'Detected label text',
    confirmCheckboxLabel: 'I confirm this printed date matches the physical package',
    confirmedTag: 'Confirmed date',
    needsConfirmTag: 'Verify printed date',
    dateTypeLabel: 'Date Label Type',
    dateValueLabel: 'Target Date (YYYY-MM-DD)',
  },
  adminMonitoring: {
    tabTelemetry: 'AI & Quotas',
    tabSecurity: 'Security Log',
    tabHealth: 'System Health',
    refreshBtn: 'Refresh Telemetry',
    totalAiRequests: 'AI Requests Today',
    quotaBlocked: 'Quota Blocked (429)',
    rateLimited: 'Rate Limited',
    uploadRejected: 'Invalid Uploads Rejected',
    avgLatencyMs: 'Avg Latency (ms)',
    modelBreakdownTitle: 'Model Usage Split (Today)',
    recentEventsTitle: 'Masked Security & Guardrail Events',
    noEventsYet: 'No security or quota events recorded in this worker isolate yet.',
    healthTitle: 'Runtime & Security Architecture Health',
    edgeModelStatusLabel: 'Local TensorFlow Freshness Model',
    edgeModelDisabledText: 'Explicitly disabled (no verified spoilage weights bundled — zero fake local scores).',
    cronConfiguredLabel: 'Scheduled Expiry Reminder Engine',
    accessDeniedMsg: 'Admin privileges required on server.',
    errorRateLabel: 'Error Rate',
    fallbackCountLabel: 'Fallback Calls',
    quotaWarningBanner: 'Daily AI quota blocks occurred today. Review free-tier limits or traffic patterns.',
    activeUsers7dLabel: 'Active Users (7d)',
    failedRequestsLabel: 'Failed Requests',
    successRateLabel: 'Success Rate',
  },
  notFound: {
    title: 'Page not found',
    subtitle: 'The route you opened does not exist in Food Quality Identifier 2.0.',
    backHomeBtn: 'Go to Home',
    openScannerBtn: 'Open Food Scanner',
  },
};

const HI: App20LanguageStrings = {
  pwa: {
    installBtn: 'ऐप इंस्टॉल करें',
    installedLabel: 'ऐप इंस्टॉल है',
    guideTitle: 'Food Quality Identifier इंस्टॉल करें',
    androidStepsTitle: 'Android / Chrome / Edge',
    androidStepsBody: 'ब्राउज़र मेनू (तीन बिंदु) खोलें और "Install app" या "Add to Home screen" चुनें।',
    iosStepsTitle: 'iPhone और iPad (Safari)',
    iosStepsBody: 'Safari में नीचे Share आइकन दबाएं और "Add to Home Screen" चुनें।',
    closeBtn: 'ठीक है',
    offlineNotice: 'आप अभी ऑफ़लाइन हैं। सेव पेंट्री आइटम दिखेंगे, लेकिन Cloud AI के लिए इंटरनेट ज़रूरी है।',
    updateReadyNotice: 'ऐप का नया अपडेट तैयार है।',
    updateBtn: 'अभी अपडेट करें',
  },
  routes: {
    home: 'होम',
    scanner: 'स्कैनर',
    results: 'जांच परिणाम',
    dashboard: 'डैशबोर्ड',
    inventory: 'पेंट्री सूची',
    calendar: 'एक्सपायरी कैलेंडर',
    notifications: 'अलर्ट केंद्र',
    history: 'स्कैन इतिहास',
    storageGuide: 'स्टोरेज गाइड',
    settings: 'सेटिंग्स',
    login: 'साइन इन',
    register: 'खाता बनाएं',
    resetPassword: 'पासवर्ड रीसेट',
    verifyEmail: 'ईमेल सत्यापन',
    privacy: 'गोपनीयता',
    terms: 'शर्तें',
    admin: 'एडमिन',
  },
  auth: {
    loginTitle: 'अपने किचन खाते में साइन इन करें',
    loginSubtitle: 'सभी डिवाइस पर स्कैन, पेंट्री और एक्सपायरी अलर्ट सुरक्षित रखें।',
    registerTitle: 'नया मुफ़्त खाता बनाएं',
    registerSubtitle: 'खाने की एक्सपायरी तारीख और Cloud AI जांच शुरू करें।',
    resetTitle: 'पासवर्ड रीसेट करें',
    resetSubtitle: 'अपना ईमेल लिखें, हम पासवर्ड रीसेट लिंक भेजेंगे।',
    verifyTitle: 'अपना ईमेल सत्यापित करें',
    verifySubtitle: 'सुरक्षा के लिए Cloud AI और क्लाउड पेंट्री से पहले ईमेल सत्यापन ज़रूरी है।',
    nameLabel: 'पूरा नाम',
    emailLabel: 'ईमेल पता',
    passwordLabel: 'पासवर्ड (कम से कम 8 अक्षर)',
    confirmPasswordLabel: 'पासवर्ड दोबारा लिखें',
    signInBtn: 'साइन इन करें',
    createAccountBtn: 'खाता बनाएं',
    googleBtn: 'Google से जारी रखें',
    guestBtn: 'ऑफ़लाइन गेस्ट मोड में खोलें',
    forgotLink: 'पासवर्ड भूल गए?',
    noAccountLink: 'नए यूज़र हैं? खाता बनाएं',
    hasAccountLink: 'पहले से खाता है? साइन इन करें',
    backToLogin: 'साइन इन पर वापस जाएं',
    sendResetBtn: 'रीसेट लिंक भेजें',
    resetSentMsg: 'पासवर्ड रीसेट लिंक भेज दिया गया है। अपना ईमेल देखें।',
    resendVerifyBtn: 'सत्यापन ईमेल दोबारा भेजें',
    refreshVerifyBtn: 'मैंने ईमेल सत्यापित कर दिया — स्थिति जांचें',
    verifySentMsg: 'सत्यापन ईमेल भेजा गया। ईमेल लिंक खोलने के बाद स्थिति जांचें दबाएं।',
    verifyPendingNote: 'आपका खाता स्थानीय रूप से साइन इन है और ईमेल सत्यापन की प्रतीक्षा में है।',
    verifyRequiredBanner: 'Cloud AI स्कैन चलाने या पेंट्री सिंक करने से पहले कृपया अपना ईमेल सत्यापित करें।',
    signOutBtn: 'साइन आउट',
    passwordMismatch: 'दोनों पासवर्ड मेल नहीं खाते।',
    passwordShort: 'पासवर्ड कम से कम 8 अक्षरों का होना चाहिए।',
    orDivider: 'या',
  },
  dashboard: {
    title: 'किचन डैशबोर्ड',
    subtitle: 'आपके सक्रिय खाद्य पदार्थ, आने वाली एक्सपायरी और हाल के स्कैन की स्थिति।',
    kpiActive: 'सक्रिय खाद्य आइटम',
    kpiExpiringSoon: '3 दिन में एक्सपायर',
    kpiUnreadAlerts: 'नए अलर्ट',
    kpiTotalScans: 'स्कैन इतिहास',
    expiringQueueTitle: 'पहले उपयोग करें',
    noExpiringSoon: 'अगले 3 दिनों में कोई आइटम एक्सपायर नहीं हो रहा।',
    recentScansTitle: 'हाल के स्कैन',
    noRecentScans: 'अभी कोई स्कैन दर्ज नहीं है। फ़ोटो या बारकोड स्कैन करके शुरू करें।',
    quickScanBtn: 'स्कैनर खोलें',
    openInventoryBtn: 'पेंट्री देखें',
    openNotificationsBtn: 'अलर्ट देखें',
    openSettingsBtn: 'रिमाइंडर सेटिंग्स',
    categoryBreakdownTitle: 'स्टोरेज ज़ोन के अनुसार सूची',
    kpiTotalSaved: 'कुल सेव आइटम',
    kpiToday: 'आज एक्सपायर',
    kpiWithin3d: '3 दिन के भीतर',
    kpiWithin7d: '7 दिन के भीतर',
    kpiOverdue: 'तारीख बीत चुकी',
    wasteStatsTitle: 'खाद्य अपव्यय बचत',
    wasteSavedLabel: 'बचाया गया भोजन',
    consumedCountLabel: 'उपयोग किया गया',
    discardedCountLabel: 'हटाया / कम्पोस्ट',
    foodCategoriesTitle: 'खाद्य श्रेणियां',
    notifSummaryTitle: 'अलर्ट सारांश',
    urgentAlertsLabel: 'तत्काल अलर्ट',
    keptPctLabel: 'बचाया गया',
    daysLeftShort: 'दिन शेष',
    daysOverdueShort: 'दिन बीत चुके',
  },
  notifications: {
    title: 'एक्सपायरी अलर्ट केंद्र',
    subtitle: 'आपके टाइमज़ोन के अनुसार समय पर रिमाइंडर।',
    checkNowBtn: 'अभी एक्सपायरी जांचें',
    markAllReadBtn: 'सभी पढ़ा हुआ मानें',
    filterAll: 'सभी',
    filterUnread: 'अपठित',
    filterUrgent: 'अत्यावश्यक',
    filterToday: 'आज',
    filterTomorrow: 'कल',
    filterWithin3d: '3 दिन में',
    filterWithin7d: '7 दिन में',
    filterOverdue: 'तारीख बीती',
    markReadBtn: 'पढ़ा हुआ चिह्नित करें',
    deleteBtn: 'हटाएं',
    emptyTitle: 'अभी कोई एक्सपायरी अलर्ट नहीं',
    emptyHint: 'स्वचालित अलर्ट पाने के लिए खाद्य सूची में एक्सपायरी या बेस्ट-बिफोर तारीख जोड़ें।',
    pushCardTitle: 'ब्राउज़र पुश नोटिफ़िकेशन',
    pushEnabledDesc: 'ब्राउज़र अलर्ट चालू हैं। आने वाली एक्सपायरी तिथियों पर आपको सूचना मिलेगी।',
    pushDisabledDesc: '3-दिन, 1-दिन और अंतिम दिन की चेतावनी पाने के लिए ब्राउज़र अलर्ट चालू करें।',
    pushDeniedDesc: 'साइट सेटिंग्स में नोटिफ़िकेशन अनुमति बंद है। ब्राउज़र सेटिंग्स से अनुमति चालू करें।',
    pushUnsupportedDesc: 'इस ब्राउज़र में पुश नोटिफ़िकेशन उपलब्ध नहीं हैं। इन-ऐप अलर्ट केंद्र सक्रिय रहेगा।',
    pushPausedDesc: 'ब्राउज़र अनुमति प्राप्त है, और अलर्ट अभी विराम पर हैं।',
    enablePushBtn: 'ब्राउज़र अलर्ट चालू करें',
    disablePushBtn: 'ब्राउज़र अलर्ट बंद करें',
    timezoneBadgeLabel: 'टाइमज़ोन',
    viewInPantryBtn: 'पेंट्री खोलें',
  },
  history: {
    title: 'स्कैन इतिहास',
    subtitle: 'आपके दृश्य AI खाद्य गुणवत्ता जांच और बारकोड उत्पाद खोज का समयबद्ध लॉग।',
    filterAll: 'सभी स्कैन',
    filterPhoto: 'फ़ोटो AI',
    filterBarcode: 'बारकोड / FSSAI',
    searchPlaceholder: 'नाम या इंजन से इतिहास खोजें...',
    emptyTitle: 'अभी कोई स्कैन इतिहास नहीं',
    emptyHint: 'पूर्ण किए गए फ़ोटो निरीक्षण और बारकोड स्कैन यहाँ अपने आप दिखते हैं।',
    photoBadge: 'फ़ोटो जांच',
    barcodeBadge: 'बारकोड जांच',
  },
  storageGuide: {
    title: 'भंडारण और खाद्य सुरक्षा गाइड',
    subtitle: 'खाद्य श्रेणी के अनुसार साक्ष्य-आधारित भंडारण तापमान और दृश्य निरीक्षण संकेत।',
    safetyRule:
      'महत्वपूर्ण: दृश्य AI और छपी बेस्ट-बिफोर तारीखें साल्मोनेला या लिस्टेरिया जैसे अदृश्य रोगाणुओं का पता नहीं लगा सकतीं। संदेह होने पर भोजन फेंक दें।',
    cards: [
      {
        category: 'ताज़े फल',
        idealZone: 'क्रिस्पर दराज या ठंडा काउंटर (पकने तक)',
        tempHint: 'पकने के बाद 2°C – 4°C',
        tip: 'एथिलीन छोड़ने वाले फलों (सेब, केले) को बेरी और पत्तेदार साग से अलग रखें।',
        spoilageCue: 'रस निकलना, रूई जैसी फफूंदी, खट्टी किण्वित गंध।',
      },
      {
        category: 'पत्तेदार व जड़ सब्ज़ियाँ',
        idealZone: 'उच्च-नमी क्रिस्पर दराज',
        tempHint: '1°C – 4°C (अतिरिक्त नमी पोंछें)',
        tip: 'साग को सूखे पेपर टॉवल के साथ रखें; आलू और प्याज़ ठंडी अंधेरी अलमारी में रखें (फ्रिज में नहीं)।',
        spoilageCue: 'गहरे चिपचिपे पत्ते, नरम काले धब्बे, सिकुड़न के साथ अंकुरण।',
      },
      {
        category: 'डेयरी और अंडे',
        idealZone: 'फ्रिज का मध्य / पिछला शेल्फ (दरवाज़ा नहीं)',
        tempHint: '1°C – 4°C',
        tip: 'दूध और दही को फ्रिज के दरवाज़े से दूर रखें जहाँ तापमान बदलता रहता है।',
        spoilageCue: 'फटना, खट्टी गंध, फूला हुआ ढक्कन, यूज़-बाय तारीख बीतना।',
      },
      {
        category: 'बेकरी और ब्रेड',
        idealZone: 'एयरटाइट ब्रेड बॉक्स या फ्रीज़र',
        tempHint: 'कमरे में <= 4 दिन; महीनों के लिए फ्रीज़ करें',
        tip: 'फ्रिज में ब्रेड जल्दी बासी होती है; जो स्लाइस 3 दिन में न खाएँ उन्हें फ्रीज़ करें।',
        spoilageCue: 'नीले/हरे/सफ़ेद फफूंदी धब्बे — पूरा लोफ़ तुरंत हटा दें।',
      },
      {
        category: 'पका हुआ बचा भोजन',
        idealZone: 'उथले सीलबंद फ्रिज डिब्बे',
        tempHint: 'पकने के 2 घंटे में <= 4°C',
        tip: 'पकाने की तारीख लिखें, अच्छी तरह गरम करें और 3–4 दिन में उपयोग करें।',
        spoilageCue: 'अजीब गंध, चिपचिपी परत, बुलबुले या 2 घंटे से अधिक बाहर रहना।',
      },
      {
        category: 'पैकेट व डिब्बाबंद भोजन',
        idealZone: 'सूखी ठंडी पेंट्री अलमारी',
        tempHint: 'गर्मी से दूर 10°C – 21°C',
        tip: 'छपी यूज़-बाय बनाम बेस्ट-बिफोर तारीख हमेशा जांचें और खोलने के बाद फ्रिज निर्देश मानें।',
        spoilageCue: 'फूला ढक्कन, टूटी सील, रिसाव या जंग लगे डिब्बे।',
      },
    ],
  },
  settings: {
    title: 'उपयोगकर्ता प्राथमिकताएँ और रिमाइंडर सेटिंग्स',
    subtitle: 'अपना स्थानीय टाइमज़ोन, एक्सपायरी रिमाइंडर समय और सूचना चैनल सेट करें।',
    timezoneLabel: 'रिमाइंडर टाइमज़ोन',
    timezoneHint: 'डिफ़ॉल्ट Asia/Kolkata (IST)। रिमाइंडर इसी टाइमज़ोन की मध्यरात्रि के अनुसार गणना करते हैं।',
    remindersSectionTitle: 'एक्सपायरी रिमाइंडर अनुसूची',
    enableAllLabel: 'स्वचालित एक्सपायरी अलर्ट चालू करें',
    days3Label: 'लक्ष्य तारीख से 3 दिन पहले',
    day1Label: 'लक्ष्य तारीख से 1 दिन पहले',
    dayOfLabel: 'एक्सपायरी / बेस्ट-बिफोर के दिन',
    overdueLabel: 'तारीख बीतने के बाद ओवरड्यू चेतावनी',
    channelsTitle: 'सूचना माध्यम',
    inAppChannelLabel: 'इन-ऐप अलर्ट केंद्र सूचनाएँ',
    pushChannelLabel: 'वेब पुश नोटिफ़िकेशन (समर्थित ब्राउज़र)',
    emailChannelLabel: 'ईमेल सारांश रिमाइंडर (ईमेल सेवा सेट होने पर)',
    emailChannelNote: 'डिफ़ॉल्ट रूप से बिना किसी पेड ईमेल सेवा के इन-ऐप और ब्राउज़र अलर्ट चलते हैं।',
    appearanceTitle: 'भाषा, थीम और ऐप इंस्टॉल',
    saveBtn: 'सेटिंग्स सेव करें',
    savedMsg: 'सेटिंग्स सेव हो गईं।',
    accountTitle: 'खाता स्थिति',
    verifiedBadge: 'सत्यापित खाता',
    unverifiedBadge: 'ईमेल सत्यापित नहीं',
    guestBadge: 'ऑफ़लाइन गेस्ट मोड',
  },
  dateTypes: {
    expiry: 'एक्सपायरी तारीख',
    best_before: 'बेस्ट बिफोर',
    use_by: 'यूज़ बाय',
  },
  barcodeConfirm: {
    bannerTitle: 'पैकेज की छपी हुई तारीख की पुष्टि करें',
    bannerHint: 'AI लेबल रीडर धुंधली स्याही गलत पढ़ सकता है। सेव करने से पहले असली पैकेट से तारीख जांचें।',
    detectedTextLabel: 'पहचाना गया लेबल टेक्स्ट',
    confirmCheckboxLabel: 'मैं पुष्टि करता/करती हूं कि यह तारीख पैकेट से मेल खाती है',
    confirmedTag: 'पुष्ट तारीख',
    needsConfirmTag: 'तारीख जांचें',
    dateTypeLabel: 'तारीख प्रकार',
    dateValueLabel: 'लक्ष्य तारीख (YYYY-MM-DD)',
  },
  adminMonitoring: {
    tabTelemetry: 'AI व कोटा',
    tabSecurity: 'सुरक्षा लॉग',
    tabHealth: 'सिस्टम स्वास्थ्य',
    refreshBtn: 'टेलीमेट्री रीफ़्रेश करें',
    totalAiRequests: 'आज के AI अनुरोध',
    quotaBlocked: 'कोटा अवरुद्ध (429)',
    rateLimited: 'रेट सीमित',
    uploadRejected: 'अमान्य अपलोड अस्वीकृत',
    avgLatencyMs: 'औसत विलंबता (ms)',
    modelBreakdownTitle: 'मॉडल उपयोग विभाजन (आज)',
    recentEventsTitle: 'मास्क सुरक्षा व गार्डरेल घटनाएँ',
    noEventsYet: 'अभी तक इस वर्कर में कोई सुरक्षा या कोटा घटना दर्ज नहीं हुई है।',
    healthTitle: 'रनटाइम और सुरक्षा आर्किटेक्चर स्वास्थ्य',
    edgeModelStatusLabel: 'लोकल TensorFlow ताज़गी मॉडल',
    edgeModelDisabledText: 'स्पष्ट रूप से अक्षम (कोई सत्यापित वेट बंडल नहीं — शून्य नकली लोकल स्कोर)।',
    cronConfiguredLabel: 'अनुसूचित एक्सपायरी रिमाइंडर इंजन',
    accessDeniedMsg: 'सर्वर पर एडमिन अधिकार आवश्यक हैं।',
    errorRateLabel: 'त्रुटि दर',
    fallbackCountLabel: 'फ़ॉलबैक कॉल',
    quotaWarningBanner: 'आज दैनिक AI कोटा ब्लॉक हुए। फ्री-टियर सीमाएँ या ट्रैफ़िक पैटर्न जांचें।',
    activeUsers7dLabel: 'सक्रिय उपयोगकर्ता (7 दिन)',
    failedRequestsLabel: 'विफल अनुरोध',
    successRateLabel: 'सफलता दर',
  },
  notFound: {
    title: 'पृष्ठ नहीं मिला',
    subtitle: 'आपने जो मार्ग खोला है वह Food Quality Identifier 2.0 में मौजूद नहीं है।',
    backHomeBtn: 'होम पर जाएं',
    openScannerBtn: 'फ़ूड स्कैनर खोलें',
  },
};

const GU: App20LanguageStrings = {
  pwa: {
    installBtn: 'એપ ઇન્સ્ટોલ કરો',
    installedLabel: 'એપ ઇન્સ્ટોલ થયેલ છે',
    guideTitle: 'Food Quality Identifier ઇન્સ્ટોલ કરો',
    androidStepsTitle: 'Android / Chrome / Edge',
    androidStepsBody: 'બ્રાઉઝર મેનૂ (ત્રણ ટપકાં) ખોલો અને "Install app" અથવા "Add to Home screen" પસંદ કરો.',
    iosStepsTitle: 'iPhone અને iPad (Safari)',
    iosStepsBody: 'Safari માં નીચે Share આઇકન દબાવો અને "Add to Home Screen" પસંદ કરો.',
    closeBtn: 'બરાબર',
    offlineNotice: 'તમે અત્યારે ઓફલાઇન છો. સેવ કરેલ પેન્ટ્રી યાદી સ્થાનિક રીતે દેખાશે; Cloud AI માટે ઇન્ટરનેટ જરૂરી છે.',
    updateReadyNotice: 'એપનું નવું અપડેટ તૈયાર છે.',
    updateBtn: 'અત્યારે અપડેટ કરો',
  },
  routes: {
    home: 'હોમ',
    scanner: 'સ્કેનર',
    results: 'પરિણામો',
    dashboard: 'ડેશબોર્ડ',
    inventory: 'પેન્ટ્રી યાદી',
    calendar: 'એક્સપાયરી કેલેન્ડર',
    notifications: 'એલર્ટ કેન્દ્ર',
    history: 'સ્કેન ઇતિહાસ',
    storageGuide: 'સ્ટોરેજ ગાઇડ',
    settings: 'સેટિંગ્સ',
    login: 'સાઇન ઇન',
    register: 'નવું ખાતું',
    resetPassword: 'પાસવર્ડ રીસેટ',
    verifyEmail: 'ઇમેઇલ ચકાસણી',
    privacy: 'ગોપનીયતા',
    terms: 'શરતો',
    admin: 'એડમિન',
  },
  auth: {
    loginTitle: 'તમારા રસોડા ખાતામાં સાઇન ઇન કરો',
    loginSubtitle: 'તમારા બધા ડિવાઇસ પર સ્કેન, પેન્ટ્રી અને એક્સપાયરી એલર્ટ સિંક કરો.',
    registerTitle: 'મફત ખાતું બનાવો',
    registerSubtitle: 'ખોરાકની એક્સપાયરી અને Cloud AI ગુણવત્તા તપાસ શરૂ કરો.',
    resetTitle: 'પાસવર્ડ રીસેટ કરો',
    resetSubtitle: 'તમારું ઇમેઇલ લખો, અમે તમને રીસેટ લિંક મોકલીશું.',
    verifyTitle: 'તમારું ઇમેઇલ ચકાસો',
    verifySubtitle: 'સુરક્ષા માટે Cloud AI અને ક્લાઉડ સિંક પહેલાં ઇમેઇલ ચકાસણી જરૂરી છે.',
    nameLabel: 'પૂરું નામ',
    emailLabel: 'ઇમેઇલ સરનામું',
    passwordLabel: 'પાસવર્ડ (ઓછામાં ઓછા 8 અક્ષર)',
    confirmPasswordLabel: 'પાસવર્ડ ફરી લખો',
    signInBtn: 'સાઇન ઇન કરો',
    createAccountBtn: 'ખાતું બનાવો',
    googleBtn: 'Google થી આગળ વધો',
    guestBtn: 'ઓફલાઇન ગેસ્ટ મોડમાં ખોલો',
    forgotLink: 'પાસવર્ડ ભૂલી ગયા?',
    noAccountLink: 'નવા છો? ખાતું બનાવો',
    hasAccountLink: 'પહેલેથી ખાતું છે? સાઇન ઇન કરો',
    backToLogin: 'સાઇન ઇન પર પાછા જાઓ',
    sendResetBtn: 'રીસેટ લિંક મોકલો',
    resetSentMsg: 'પાસવર્ડ રીસેટ લિંક મોકલાઈ ગઈ છે. તમારું ઇનબોક્સ જુઓ.',
    resendVerifyBtn: 'ચકાસણી ઇમેઇલ ફરી મોકલો',
    refreshVerifyBtn: 'મેં ઇમેઇલ ચકાસી લીધો — સ્થિતિ તપાસો',
    verifySentMsg: 'ચકાસણી ઇમેઇલ મોકલ્યો છે. લિંક ખોલ્યા પછી સ્થિતિ તપાસો દબાવો.',
    verifyPendingNote: 'તમારું ખાતું સ્થાનિક રીતે સાઇન ઇન છે અને ઇમેઇલ ચકાસણીની રાહ જુએ છે.',
    verifyRequiredBanner: 'Cloud AI સ્કેન કે પેન્ટ્રી સિંક પહેલાં કૃપા કરીને તમારું ઇમેઇલ ચકાસો.',
    signOutBtn: 'સાઇન આઉટ',
    passwordMismatch: 'બંને પાસવર્ડ સરખા નથી.',
    passwordShort: 'પાસવર્ડ ઓછામાં ઓછા 8 અક્ષરોનો હોવો જોઈએ.',
    orDivider: 'અથવા',
  },
  dashboard: {
    title: 'રસોડું ડેશબોર્ડ',
    subtitle: 'તમારા ખોરાકની તાજગી, નજીકની એક્સપાયરી અને તાજેતરના સ્કેનની વિગતો.',
    kpiActive: 'સક્રિય ખાદ્ય વસ્તુઓ',
    kpiExpiringSoon: '3 દિવસમાં એક્સપાયર',
    kpiUnreadAlerts: 'નવા એલર્ટ',
    kpiTotalScans: 'કુલ સ્કેન',
    expiringQueueTitle: 'સૌથી પહેલાં વાપરો',
    noExpiringSoon: 'આવતા 3 દિવસમાં કોઈ વસ્તુ એક્સપાયર થતી નથી.',
    recentScansTitle: 'તાજેતરના સ્કેન',
    noRecentScans: 'હજી કોઈ સ્કેન નોંધાયેલ નથી. ફોટો અથવા બારકોડ સ્કેન કરીને શરૂ કરો.',
    quickScanBtn: 'સ્કેનર ખોલો',
    openInventoryBtn: 'પેન્ટ્રી જુઓ',
    openNotificationsBtn: 'એલર્ટ જુઓ',
    openSettingsBtn: 'રિમાઇન્ડર સેટિંગ્સ',
    categoryBreakdownTitle: 'સ્ટોરેજ ઝોન મુજબ યાદી',
    kpiTotalSaved: 'કુલ સાચવેલ વસ્તુઓ',
    kpiToday: 'આજે એક્સપાયર',
    kpiWithin3d: '3 દિવસમાં',
    kpiWithin7d: '7 દિવસમાં',
    kpiOverdue: 'તારીખ વીતી ગયેલ',
    wasteStatsTitle: 'ખોરાક બગાડ બચત',
    wasteSavedLabel: 'બચાવેલ ખોરાક',
    consumedCountLabel: 'વપરાયેલ',
    discardedCountLabel: 'કચરો / ખાતર',
    foodCategoriesTitle: 'ખોરાકના પ્રકારો',
    notifSummaryTitle: 'એલર્ટ સારાંશ',
    urgentAlertsLabel: 'તાત્કાલિક એલર્ટ',
    keptPctLabel: 'બચાવ્યું',
    daysLeftShort: 'દિ બાકી',
    daysOverdueShort: 'દિ વીત્યા',
  },
  notifications: {
    title: 'એક્સપાયરી એલર્ટ કેન્દ્ર',
    subtitle: 'તમારા ટાઇમઝોન મુજબ સમયસર એક્સપાયરી ચેતવણીઓ.',
    checkNowBtn: 'હમણાં એક્સપાયરી તપાસો',
    markAllReadBtn: 'બધું વાંચેલું ગણો',
    filterAll: 'બધા',
    filterUnread: 'ન વાંચેલા',
    filterUrgent: 'તાત્કાલિક',
    filterToday: 'આજે',
    filterTomorrow: 'આવતીકાલે',
    filterWithin3d: '3 દિવસમાં',
    filterWithin7d: '7 દિવસમાં',
    filterOverdue: 'મુદત વીતી',
    markReadBtn: 'વાંચેલું ગણો',
    deleteBtn: 'દૂર કરો',
    emptyTitle: 'હજી કોઈ એલર્ટ નથી',
    emptyHint: 'આપોઆપ એલર્ટ મેળવવા ખાદ્ય યાદીમાં એક્સપાયરી અથવા બેસ્ટ-બિફોર તારીખ ઉમેરો.',
    pushCardTitle: 'બ્રાઉઝર પુશ સૂચનાઓ',
    pushEnabledDesc: 'બ્રાઉઝર એલર્ટ ચાલુ છે. આવનારી એક્સપાયરી તારીખે તમને સૂચના મળશે.',
    pushDisabledDesc: '3-દિવસ, 1-દિવસ અને અંતિમ દિવસની ચેતવણી માટે બ્રાઉઝર એલર્ટ ચાલુ કરો.',
    pushDeniedDesc: 'સાઇટ સેટિંગ્સમાં સૂચનાની પરવાનગી બંધ છે. બ્રાઉઝર સેટિંગ્સમાં ચાલુ કરો.',
    pushUnsupportedDesc: 'આ બ્રાઉઝરમાં પુશ સૂચના ઉપલબ્ધ નથી. ઇન-એપ એલર્ટ કેન્દ્ર ચાલુ રહેશે.',
    pushPausedDesc: 'પરવાનગી આપેલી છે, અને હાલમાં બ્રાઉઝર એલર્ટ થોભાવેલ છે.',
    enablePushBtn: 'બ્રાઉઝર એલર્ટ ચાલુ કરો',
    disablePushBtn: 'બ્રાઉઝર એલર્ટ બંધ કરો',
    timezoneBadgeLabel: 'ટાઇમઝોન',
    viewInPantryBtn: 'યાદી ખોલો',
  },
  history: {
    title: 'સ્કેન ઇતિહાસ',
    subtitle: 'તમારી દૃશ્ય AI ગુણવત્તા તપાસ અને બારકોડ શોધની સમયબદ્ધ નોંધ.',
    filterAll: 'બધા સ્કેન',
    filterPhoto: 'ફોટો AI',
    filterBarcode: 'બારકોડ / FSSAI',
    searchPlaceholder: 'નામ કે એન્જિનથી ઇતિહાસ શોધો...',
    emptyTitle: 'હજી કોઈ સ્કેન ઇતિહાસ નથી',
    emptyHint: 'પૂર્ણ થયેલ ફોટો તપાસ અને બારકોડ સ્કેન અહીં આપોઆપ દેખાશે.',
    photoBadge: 'ફોટો તપાસ',
    barcodeBadge: 'બારકોડ તપાસ',
  },
  storageGuide: {
    title: 'ખાદ્ય સંગ્રહ અને સલામતી ગાઇડ',
    subtitle: 'ખોરાકની શ્રેણી મુજબ યોગ્ય સંગ્રહ તાપમાન અને દૃશ્ય તપાસ સંકેતો.',
    safetyRule:
      'મહત્વપૂર્ણ: દૃશ્ય AI અને છાપેલી બેસ્ટ-બિફોર તારીખો સાલ્મોનેલા કે લિસ્ટેરિયા જેવા અદ્રશ્ય જીવાણુ શોધી શકતી નથી. શંકા હોય તો ખોરાક ફેંકી દો.',
    cards: [
      {
        category: 'તાજા ફળો',
        idealZone: 'ક્રિસ્પર ખાનું અથવા ઠંડું કાઉન્ટર (પાકે ત્યાં સુધી)',
        tempHint: 'પાક્યા પછી 2°C – 4°C',
        tip: 'ઇથિલીન છોડતા ફળો (સફરજન, કેળાં) ને બેરી અને પાંદડાવાળા શાકભાજીથી અલગ રાખો.',
        spoilageCue: 'પાણી નીકળવું, રૂ જેવી ફૂગ, ખાટી આથવણ જેવી વાસ.',
      },
      {
        category: 'પાંદડાવાળા અને કંદ શાકભાજી',
        idealZone: 'હાઈ-હ્યુમિડિટી ક્રિસ્પર ખાનું',
        tempHint: '1°C – 4°C (વધારાનો ભેજ લૂછો)',
        tip: 'ભાજીને સૂકા પેપર ટુવાલ સાથે રાખો; બટાકા અને ડુંગળી ઠંડા અંધારા કબાટમાં રાખો (ફ્રિજમાં નહીં).',
        spoilageCue: 'ઘેરા ચીકણા પાંદડા, નરમ કાળા ડાઘ, કરચલી સાથે અંકુરણ.',
      },
      {
        category: 'ડેરી અને ઈંડાં',
        idealZone: 'ફ્રિજનું મધ્ય / પાછળનું ખાનું (દરવાજામાં નહીં)',
        tempHint: '1°C – 4°C',
        tip: 'દૂધ અને દહીંને ફ્રિજના દરવાજાથી દૂર રાખો જ્યાં તાપમાન બદલાતું રહે છે.',
        spoilageCue: 'ફાટી જવું, ખાટી વાસ, ફૂલેલું ઢાંકણ, યુઝ-બાય તારીખ વીતવી.',
      },
      {
        category: 'બેકરી અને બ્રેડ',
        idealZone: 'હવાચુસ્ત બ્રેડ બોક્સ અથવા ફ્રીઝર',
        tempHint: 'રૂમમાં <= 4 દિવસ; મહિનાઓ માટે ફ્રીઝ કરો',
        tip: 'ફ્રિજમાં બ્રેડ જલ્દી વાસી થાય છે; 3 દિવસમાં ન વપરાય તે સ્લાઇસ ફ્રીઝ કરો.',
        spoilageCue: 'વાદળી/લીલા/સફેદ ફૂગના ડાઘ — આખો લોફ તરત ફેંકી દો.',
      },
      {
        category: 'રાંધેલો બચેલો ખોરાક',
        idealZone: 'છીછરા બંધ ફ્રિજ ડબ્બા',
        tempHint: 'બનાવ્યાના 2 કલાકમાં <= 4°C',
        tip: 'તારીખ લખો, બરાબર ગરમ કરો અને 3–4 દિવસમાં વાપરો.',
        spoilageCue: 'ખરાબ વાસ, ચીકણું પડ, પરપોટા અથવા 2 કલાકથી વધુ બહાર રહેવું.',
      },
      {
        category: 'પેકેટ અને ડબ્બાબંધ ખોરાક',
        idealZone: 'સૂકી ઠંડી અભરાઈ',
        tempHint: 'ગરમીથી દૂર 10°C – 21°C',
        tip: 'છાપેલી યુઝ-બાય વિરુદ્ધ બેસ્ટ-બિફોર તારીખ તપાસો અને ખોલ્યા પછી ફ્રિજ સૂચના અનુસરો.',
        spoilageCue: 'ફૂલેલા ઢાંકણ, તૂટેલી સીલ, લીકેજ અથવા કાટ લાગેલા ડબ્બા.',
      },
    ],
  },
  settings: {
    title: 'યુઝર સેટિંગ્સ અને રિમાઇન્ડર',
    subtitle: 'તમારું સ્થાનિક ટાઇમઝોન, એક્સપાયરી રિમાઇન્ડર સમય અને સૂચના માધ્યમો પસંદ કરો.',
    timezoneLabel: 'રિમાઇન્ડર ટાઇમઝોન',
    timezoneHint: 'ડિફોલ્ટ Asia/Kolkata (IST). રિમાઇન્ડર આ ટાઇમઝોનની મધરાત મુજબ ગણતરી કરે છે.',
    remindersSectionTitle: 'એક્સપાયરી રિમાઇન્ડર સમયપત્રક',
    enableAllLabel: 'આપોઆપ એક્સપાયરી એલર્ટ ચાલુ કરો',
    days3Label: 'લક્ષ્ય તારીખના 3 દિવસ પહેલાં',
    day1Label: 'લક્ષ્ય તારીખના 1 દિવસ પહેલાં',
    dayOfLabel: 'એક્સપાયરી / બેસ્ટ-બિફોરના દિવસે',
    overdueLabel: 'તારીખ વીત્યા પછી ઓવરડ્યુ ચેતવણી',
    channelsTitle: 'સૂચના માધ્યમો',
    inAppChannelLabel: 'ઇન-એપ એલર્ટ કેન્દ્ર સૂચનાઓ',
    pushChannelLabel: 'વેબ પુશ સૂચનાઓ (સપોર્ટેડ બ્રાઉઝર)',
    emailChannelLabel: 'ઇમેઇલ સારાંશ રિમાઇન્ડર (મેઇલ સેવા ઉપલબ્ધ હોય ત્યારે)',
    emailChannelNote: 'કોઈ પેઇડ ઇમેઇલ સેવા વિના ઇન-એપ અને બ્રાઉઝર એલર્ટ ચાલે છે.',
    appearanceTitle: 'ભાષા, થીમ અને એપ ઇન્સ્ટોલ',
    saveBtn: 'સેટિંગ્સ સાચવો',
    savedMsg: 'સેટિંગ્સ સાચવાઈ ગઈ.',
    accountTitle: 'ખાતાની સ્થિતિ',
    verifiedBadge: 'ચકાસાયેલ ખાતું',
    unverifiedBadge: 'ઇમેઇલ ચકાસાયેલ નથી',
    guestBadge: 'ઓફલાઇન ગેસ્ટ મોડ',
  },
  dateTypes: {
    expiry: 'એક્સપાયરી તારીખ',
    best_before: 'બેસ્ટ બિફોર',
    use_by: 'યુઝ બાય',
  },
  barcodeConfirm: {
    bannerTitle: 'પેકેટ પરની છાપેલી તારીખની પુષ્ટિ કરો',
    bannerHint: 'AI લેબલ રીડર ઝાંખી શાહી ખોટી વાંચી શકે છે. સાચવતાં પહેલાં અસલી પેકેટ પરની તારીખ તપાસો.',
    detectedTextLabel: 'ઓળખાયેલ લેબલ લખાણ',
    confirmCheckboxLabel: 'હું ખાતરી કરું છું કે આ તારીખ પેકેટ પર લખેલી તારીખ મુજબ છે',
    confirmedTag: 'ચકાસાયેલ તારીખ',
    needsConfirmTag: 'તારીખ ચકાસો',
    dateTypeLabel: 'તારીખ પ્રકાર',
    dateValueLabel: 'લક્ષ્ય તારીખ (YYYY-MM-DD)',
  },
  adminMonitoring: {
    tabTelemetry: 'AI અને ક્વોટા',
    tabSecurity: 'સુરક્ષા લોગ',
    tabHealth: 'સિસ્ટમ હેલ્થ',
    refreshBtn: 'ટેલિમેટ્રી રીફ્રેશ કરો',
    totalAiRequests: 'આજની AI વિનંતીઓ',
    quotaBlocked: 'ક્વોટા બ્લોક (429)',
    rateLimited: 'રેટ લિમિટેડ',
    uploadRejected: 'અમાન્ય અપલોડ રદ',
    avgLatencyMs: 'સરેરાશ વિલંબ (ms)',
    modelBreakdownTitle: 'મોડલ ઉપયોગ વિભાજન (આજે)',
    recentEventsTitle: 'માસ્ક્ડ સુરક્ષા અને ગાર્ડરેલ ઘટનાઓ',
    noEventsYet: 'આ વર્કરમાં હજી કોઈ સુરક્ષા કે ક્વોટા ઘટના નોંધાઈ નથી.',
    healthTitle: 'રનટાઇમ અને સુરક્ષા આર્કિટેક્ચર હેલ્થ',
    edgeModelStatusLabel: 'સ્થાનિક TensorFlow તાજગી મોડલ',
    edgeModelDisabledText: 'સ્પષ્ટ રીતે બંધ (ચકાસાયેલ વેઇટ ઉપલબ્ધ નથી — શૂન્ય ખોટા સ્થાનિક સ્કોર).',
    cronConfiguredLabel: 'શિડ્યુલ્ડ એક્સપાયરી રિમાઇન્ડર એન્જિન',
    accessDeniedMsg: 'સર્વર પર એડમિન અધિકાર જરૂરી છે.',
    errorRateLabel: 'ભૂલ દર',
    fallbackCountLabel: 'ફોલબેક કોલ્સ',
    quotaWarningBanner: 'આજે દૈનિક AI ક્વોટા બ્લોક થયા. ફ્રી-ટાયર મર્યાદા તપાસો.',
    activeUsers7dLabel: 'સક્રિય યુઝર્સ (7 દિવસ)',
    failedRequestsLabel: 'નિષ્ફળ વિનંતીઓ',
    successRateLabel: 'સફળતા દર',
  },
  notFound: {
    title: 'પેજ મળ્યું નથી',
    subtitle: 'તમે ખોલેલો માર્ગ Food Quality Identifier 2.0 માં અસ્તિત્વમાં નથી.',
    backHomeBtn: 'હોમ પર જાઓ',
    openScannerBtn: 'ફૂડ સ્કેનર ખોલો',
  },
};

const ES: App20LanguageStrings = {
  pwa: {
    installBtn: 'Instalar App',
    installedLabel: 'App Instalada',
    guideTitle: 'Instalar Food Quality Identifier',
    androidStepsTitle: 'Android / Chrome / Edge',
    androidStepsBody:
      'Abre el menú del navegador (tres puntos) y toca "Instalar aplicación" o "Añadir a pantalla de inicio".',
    iosStepsTitle: 'iPhone y iPad (Safari)',
    iosStepsBody: 'Toca el icono Compartir abajo en Safari y selecciona "Añadir a pantalla de inicio".',
    closeBtn: 'Entendido',
    offlineNotice:
      'Estás sin conexión. Tu despensa guardada sigue disponible localmente; Cloud AI requiere internet.',
    updateReadyNotice: 'Hay una nueva versión disponible.',
    updateBtn: 'Actualizar ahora',
  },
  routes: {
    home: 'Inicio',
    scanner: 'Escáner',
    results: 'Resultados',
    dashboard: 'Panel',
    inventory: 'Inventario',
    calendar: 'Calendario',
    notifications: 'Alertas',
    history: 'Historial',
    storageGuide: 'Guía',
    settings: 'Ajustes',
    login: 'Iniciar Sesión',
    register: 'Crear Cuenta',
    resetPassword: 'Restablecer Contraseña',
    verifyEmail: 'Verificar Correo',
    privacy: 'Privacidad',
    terms: 'Términos',
    admin: 'Admin',
  },
  auth: {
    loginTitle: 'Inicia sesión en tu cocina',
    loginSubtitle: 'Sincroniza escaneos, despensa, alertas de caducidad y ajustes.',
    registerTitle: 'Crea tu cuenta gratuita',
    registerSubtitle: 'Controla fechas de caducidad y habilita el análisis visual Cloud AI.',
    resetTitle: 'Restablece tu contraseña',
    resetSubtitle: 'Introduce tu correo y te enviaremos un enlace de restablecimiento.',
    verifyTitle: 'Verifica tu correo electrónico',
    verifySubtitle: 'Por seguridad, Cloud AI y Firestore requieren una dirección verificada.',
    nameLabel: 'Nombre Completo',
    emailLabel: 'Correo Electrónico',
    passwordLabel: 'Contraseña (mín. 8 caracteres)',
    confirmPasswordLabel: 'Confirmar Contraseña',
    signInBtn: 'Iniciar Sesión',
    createAccountBtn: 'Crear Cuenta Gratis',
    googleBtn: 'Continuar con Google',
    guestBtn: 'Continuar Sin Conexión como Invitado',
    forgotLink: '¿Olvidaste tu contraseña?',
    noAccountLink: '¿Nuevo aquí? Crea una cuenta',
    hasAccountLink: '¿Ya tienes cuenta? Inicia sesión',
    backToLogin: 'Volver al Inicio de Sesión',
    sendResetBtn: 'Enviar Enlace',
    resetSentMsg: 'Enlace enviado. Revisa tu bandeja de entrada y spam.',
    resendVerifyBtn: 'Reenviar Correo de Verificación',
    refreshVerifyBtn: 'Ya Verifiqué Mi Correo — Actualizar',
    verifySentMsg: 'Correo enviado. Abre el enlace y pulsa Actualizar.',
    verifyPendingNote: 'Tu cuenta inició sesión localmente y espera verificación de correo.',
    verifyRequiredBanner: 'Verifica tu correo antes de usar Cloud AI o sincronizar la despensa.',
    signOutBtn: 'Cerrar Sesión',
    passwordMismatch: 'Las contraseñas no coinciden.',
    passwordShort: 'La contraseña debe tener al menos 8 caracteres.',
    orDivider: 'o',
  },
  dashboard: {
    title: 'Panel General de Cocina',
    subtitle: 'Resumen en vivo de tu despensa, caducidades urgentes y actividad de escaneo.',
    kpiActive: 'Alimentos Activos',
    kpiExpiringSoon: 'Caduca <= 3 Días',
    kpiUnreadAlerts: 'Alertas Sin Leer',
    kpiTotalScans: 'Escaneos Guardados',
    expiringQueueTitle: 'Atención Prioritaria',
    noExpiringSoon: 'Ningún alimento caduca en los próximos 3 días.',
    recentScansTitle: 'Escaneos Recientes',
    noRecentScans: 'Sin escaneos aún. Empieza analizando un alimento o código de barras.',
    quickScanBtn: 'Abrir Escáner',
    openInventoryBtn: 'Ver Inventario',
    openNotificationsBtn: 'Ver Alertas',
    openSettingsBtn: 'Ajustes de Avisos',
    categoryBreakdownTitle: 'Inventario por Zona',
    kpiTotalSaved: 'Total Guardados',
    kpiToday: 'Caduca Hoy',
    kpiWithin3d: 'En 3 Días',
    kpiWithin7d: 'En 7 Días',
    kpiOverdue: 'Vencidos',
    wasteStatsTitle: 'Reducción de Desperdicio',
    wasteSavedLabel: 'Evitado del Desperdicio',
    consumedCountLabel: 'Consumidos',
    discardedCountLabel: 'Descartados / Compost',
    foodCategoriesTitle: 'Categorías',
    notifSummaryTitle: 'Resumen de Alertas',
    urgentAlertsLabel: 'Alertas Urgentes',
    keptPctLabel: 'aprovechado',
    daysLeftShort: 'd rest.',
    daysOverdueShort: 'd venc.',
  },
  notifications: {
    title: 'Centro de Alertas de Caducidad',
    subtitle: 'Recordatorios según tu zona horaria para evitar que la comida se eche a perder.',
    checkNowBtn: 'Comprobar Caducidades Ahora',
    markAllReadBtn: 'Marcar Todo Leído',
    filterAll: 'Todas',
    filterUnread: 'No leídas',
    filterUrgent: 'Urgentes',
    filterToday: 'Hoy',
    filterTomorrow: 'Mañana',
    filterWithin3d: 'En 3 Días',
    filterWithin7d: 'En 7 Días',
    filterOverdue: 'Vencidos',
    markReadBtn: 'Marcar Leído',
    deleteBtn: 'Descartar',
    emptyTitle: 'Aún no hay alertas de caducidad',
    emptyHint: 'Añade fechas en Inventario para recibir avisos automáticos.',
    pushCardTitle: 'Notificaciones del Navegador',
    pushEnabledDesc: 'Alertas activadas en el navegador para próximas fechas.',
    pushDisabledDesc: 'Activa alertas para avisos de 3 días, 1 día y día límite.',
    pushDeniedDesc: 'Permiso bloqueado en el navegador. Actívalo en ajustes del sitio.',
    pushUnsupportedDesc: 'Notificaciones push no disponibles aquí; el Centro interno sigue activo.',
    pushPausedDesc: 'Permiso concedido, alertas pausadas actualmente.',
    enablePushBtn: 'Activar Alertas',
    disablePushBtn: 'Desactivar Alertas',
    timezoneBadgeLabel: 'Zona horaria',
    viewInPantryBtn: 'Abrir Inventario',
  },
  history: {
    title: 'Historial de Escaneos',
    subtitle: 'Registro cronológico de análisis visuales con IA y búsquedas de códigos.',
    filterAll: 'Todos',
    filterPhoto: 'Foto IA',
    filterBarcode: 'Código / FSSAI',
    searchPlaceholder: 'Filtrar historial por nombre o motor...',
    emptyTitle: 'Sin historial aún',
    emptyHint: 'Tus escaneos de fotos y códigos aparecerán aquí automáticamente.',
    photoBadge: 'Revisión Foto',
    barcodeBadge: 'Código de Barras',
  },
  storageGuide: {
    title: 'Guía de Conservación y Seguridad',
    subtitle: 'Temperaturas prácticas y señales visuales por categoría alimentaria.',
    safetyRule:
      'Importante: ni la IA visual ni la fecha impresa detectan patógenos invisibles como Salmonella o Listeria. Ante la duda, descarta el alimento.',
    cards: [
      {
        category: 'Frutas Frescas',
        idealZone: 'Cajón de verduras o encimera fresca',
        tempHint: '2°C – 4°C tras madurar',
        tip: 'Separa manzanas y plátanos de fresas y hojas verdes.',
        spoilageCue: 'Líquido exudado, moho velloso, olor agrio fermentado.',
      },
      {
        category: 'Hojas y Verduras de Raíz',
        idealZone: 'Cajón de alta humedad',
        tempHint: '1°C – 4°C (secar exceso de humedad)',
        tip: 'Guarda hojas con papel seco; patatas y cebollas en lugar fresco y oscuro.',
        spoilageCue: 'Hojas oscuras viscosas, manchas blandas, brotes arrugados.',
      },
      {
        category: 'Lácteos y Huevos',
        idealZone: 'Estante medio/trasero de nevera (nunca puerta)',
        tempHint: '1°C – 4°C',
        tip: 'Evita guardar leche o yogur en la puerta por los cambios de temperatura.',
        spoilageCue: 'Corte, olor agrio, tapa abombada, fecha vencida.',
      },
      {
        category: 'Panadería y Panes',
        idealZone: 'Panera hermética o congelador',
        tempHint: 'Ambiente <= 4 días; Congelar por meses',
        tip: 'La nevera endurece el pan; congela las rebanadas sobrantes.',
        spoilageCue: 'Manchas de moho azul/verde/blanco — desecha todo el pan.',
      },
      {
        category: 'Sobras Cocinadas',
        idealZone: 'Recipientes herméticos poco profundos',
        tempHint: '<= 4°C antes de 2 horas',
        tip: 'Etiqueta la fecha y consume en 3–4 días recalentando bien.',
        spoilageCue: 'Mal olor, película viscosa, burbujas o > 2h fuera.',
      },
      {
        category: 'Envasados y Conservas',
        idealZone: 'Despensa fresca y seca',
        tempHint: '10°C – 21°C lejos del calor',
        tip: 'Confirma fecha límite y sigue las instrucciones tras abrir.',
        spoilageCue: 'Tapas hinchadas, precinto roto, latas oxidadas o con fugas.',
      },
    ],
  },
  settings: {
    title: 'Preferencias y Recordatorios',
    subtitle: 'Configura tu zona horaria, umbrales de aviso y canales de notificación.',
    timezoneLabel: 'Zona Horaria',
    timezoneHint: 'Por defecto Asia/Kolkata (IST). Evalúa medianoche según esta zona.',
    remindersSectionTitle: 'Calendario de Recordatorios',
    enableAllLabel: 'Activar alertas automáticas',
    days3Label: '3 días antes de la fecha',
    day1Label: '1 día antes de la fecha',
    dayOfLabel: 'El día límite / consumo preferente',
    overdueLabel: 'Aviso tras vencer la fecha',
    channelsTitle: 'Canales de Notificación',
    inAppChannelLabel: 'Alertas dentro de la app',
    pushChannelLabel: 'Notificaciones Web Push',
    emailChannelLabel: 'Resumen por correo (si está configurado)',
    emailChannelNote: 'Por defecto funciona gratis en la app y navegador.',
    appearanceTitle: 'Idioma, Tema e Instalación',
    saveBtn: 'Guardar Preferencias',
    savedMsg: 'Preferencias guardadas.',
    accountTitle: 'Estado de la Cuenta',
    verifiedBadge: 'Cuenta Verificada',
    unverifiedBadge: 'Correo Sin Verificar',
    guestBadge: 'Modo Invitado Sin Conexión',
  },
  dateTypes: {
    expiry: 'Fecha de Caducidad',
    best_before: 'Consumo Preferente',
    use_by: 'Fecha Límite de Uso',
  },
  barcodeConfirm: {
    bannerTitle: 'Confirmar Fecha del Envase',
    bannerHint: 'Verifica siempre la fecha impresa real antes de guardar en inventario.',
    detectedTextLabel: 'Texto detectado',
    confirmCheckboxLabel: 'Confirmo que esta fecha coincide con el envase físico',
    confirmedTag: 'Fecha confirmada',
    needsConfirmTag: 'Verificar fecha',
    dateTypeLabel: 'Tipo de Fecha',
    dateValueLabel: 'Fecha Objetivo (AAAA-MM-DD)',
  },
  adminMonitoring: {
    tabTelemetry: 'IA y Cuotas',
    tabSecurity: 'Registro Seguridad',
    tabHealth: 'Salud Sistema',
    refreshBtn: 'Actualizar Telemetría',
    totalAiRequests: 'Peticiones IA Hoy',
    quotaBlocked: 'Cuota Bloqueada (429)',
    rateLimited: 'Límite Velocidad',
    uploadRejected: 'Cargas Rechazadas',
    avgLatencyMs: 'Latencia Media (ms)',
    modelBreakdownTitle: 'Uso por Modelo (Hoy)',
    recentEventsTitle: 'Eventos de Seguridad Enmascarados',
    noEventsYet: 'Aún no hay eventos registrados.',
    healthTitle: 'Estado de Seguridad y Ejecución',
    edgeModelStatusLabel: 'Modelo Local TensorFlow',
    edgeModelDisabledText: 'Deshabilitado explícitamente (sin pesos verificados; cero datos falsos).',
    cronConfiguredLabel: 'Motor Programado de Recordatorios',
    accessDeniedMsg: 'Se requieren permisos de administrador.',
    errorRateLabel: 'Tasa de Error',
    fallbackCountLabel: 'Llamadas Alternativas',
    quotaWarningBanner: 'Se alcanzaron bloqueos diarios de cuota IA hoy.',
    activeUsers7dLabel: 'Usuarios Activos (7d)',
    failedRequestsLabel: 'Peticiones Fallidas',
    successRateLabel: 'Tasa de Éxito',
  },
  notFound: {
    title: 'Página no encontrada',
    subtitle: 'La ruta solicitada no existe en Food Quality Identifier 2.0.',
    backHomeBtn: 'Ir al Inicio',
    openScannerBtn: 'Abrir Escáner',
  },
};

const FR: App20LanguageStrings = {
  pwa: {
    installBtn: 'Installer l’App',
    installedLabel: 'App Installée',
    guideTitle: 'Installer Food Quality Identifier',
    androidStepsTitle: 'Android / Chrome / Edge',
    androidStepsBody:
      'Ouvrez le menu du navigateur (trois points) et appuyez sur "Installer l’application" ou "Ajouter à l’écran d’accueil".',
    iosStepsTitle: 'iPhone & iPad (Safari)',
    iosStepsBody: 'Appuyez sur Partager en bas de Safari puis sur "Sur l’écran d’accueil".',
    closeBtn: 'Compris',
    offlineNotice:
      'Vous êtes hors ligne. Votre garde-manger reste accessible localement ; le Cloud IA nécessite internet.',
    updateReadyNotice: 'Une mise à jour est prête.',
    updateBtn: 'Mettre à jour',
  },
  routes: {
    home: 'Accueil',
    scanner: 'Scanner',
    results: 'Résultats',
    dashboard: 'Tableau de Bord',
    inventory: 'Inventaire',
    calendar: 'Calendrier',
    notifications: 'Alertes',
    history: 'Historique',
    storageGuide: 'Guide Conservation',
    settings: 'Paramètres',
    login: 'Connexion',
    register: 'Créer un Compte',
    resetPassword: 'Mot de Passe',
    verifyEmail: 'Vérifier l’E-mail',
    privacy: 'Confidentialité',
    terms: 'Conditions',
    admin: 'Admin',
  },
  auth: {
    loginTitle: 'Connectez-vous à votre espace cuisine',
    loginSubtitle: 'Synchronisez scans, inventaire, alertes et préférences.',
    registerTitle: 'Créer un compte gratuit',
    registerSubtitle: 'Suivez les dates limites et activez l’analyse visuelle Cloud IA.',
    resetTitle: 'Réinitialiser le mot de passe',
    resetSubtitle: 'Entrez votre e-mail pour recevoir un lien Firebase.',
    verifyTitle: 'Vérifiez votre adresse e-mail',
    verifySubtitle: 'Par sécurité, Cloud IA et Firestore exigent une adresse vérifiée.',
    nameLabel: 'Nom Complet',
    emailLabel: 'Adresse E-mail',
    passwordLabel: 'Mot de passe (min 8 caractères)',
    confirmPasswordLabel: 'Confirmer le mot de passe',
    signInBtn: 'Se Connecter',
    createAccountBtn: 'Créer un Compte',
    googleBtn: 'Continuer avec Google',
    guestBtn: 'Continuer Hors Ligne (Invité)',
    forgotLink: 'Mot de passe oublié ?',
    noAccountLink: 'Nouveau ? Créer un compte',
    hasAccountLink: 'Déjà un compte ? Se connecter',
    backToLogin: 'Retour à la connexion',
    sendResetBtn: 'Envoyer le lien',
    resetSentMsg: 'Lien envoyé. Vérifiez votre boîte mail et les indésirables.',
    resendVerifyBtn: 'Renvoyer l’e-mail de vérification',
    refreshVerifyBtn: 'J’ai vérifié — Actualiser le statut',
    verifySentMsg: 'E-mail envoyé. Cliquez sur le lien puis actualisez.',
    verifyPendingNote: 'Compte connecté localement, en attente de vérification e-mail.',
    verifyRequiredBanner: 'Veuillez vérifier votre e-mail avant d’utiliser le Cloud IA ou la synchronisation.',
    signOutBtn: 'Se Déconnecter',
    passwordMismatch: 'Les mots de passe ne correspondent pas.',
    passwordShort: 'Le mot de passe doit contenir au moins 8 caractères.',
    orDivider: 'ou',
  },
  dashboard: {
    title: 'Tableau de Bord Cuisine',
    subtitle: 'Aperçu en direct de votre inventaire, échéances urgentes et scans récents.',
    kpiActive: 'Aliments Suivis',
    kpiExpiringSoon: 'Expire <= 3 Jours',
    kpiUnreadAlerts: 'Alertes Non Lues',
    kpiTotalScans: 'Scans Enregistrés',
    expiringQueueTitle: 'À Consommer en Priorité',
    noExpiringSoon: 'Aucun aliment n’expire dans les 3 prochains jours.',
    recentScansTitle: 'Scans Récents',
    noRecentScans: 'Aucun scan enregistré. Commencez par scanner un aliment.',
    quickScanBtn: 'Ouvrir Scanner',
    openInventoryBtn: 'Inventaire',
    openNotificationsBtn: 'Voir Alertes',
    openSettingsBtn: 'Réglages Rappels',
    categoryBreakdownTitle: 'Inventaire par Zone',
    kpiTotalSaved: 'Total Enregistré',
    kpiToday: 'Expire Aujourd’hui',
    kpiWithin3d: 'Sous 3 Jours',
    kpiWithin7d: 'Sous 7 Jours',
    kpiOverdue: 'Expirés',
    wasteStatsTitle: 'Réduction du Gaspillage',
    wasteSavedLabel: 'Évité du Gaspillage',
    consumedCountLabel: 'Consommés',
    discardedCountLabel: 'Jetés / Compostés',
    foodCategoriesTitle: 'Catégories',
    notifSummaryTitle: 'Résumé des Alertes',
    urgentAlertsLabel: 'Alertes Urgentes',
    keptPctLabel: 'sauvé',
    daysLeftShort: 'j rest.',
    daysOverdueShort: 'j dépassé',
  },
  notifications: {
    title: 'Centre d’Alertes Expiration',
    subtitle: 'Rappels calibrés sur votre fuseau horaire pour éviter le gaspillage.',
    checkNowBtn: 'Vérifier Maintenant',
    markAllReadBtn: 'Tout Marquer Lu',
    filterAll: 'Toutes',
    filterUnread: 'Non lues',
    filterUrgent: 'Urgentes',
    filterToday: 'Aujourd’hui',
    filterTomorrow: 'Demain',
    filterWithin3d: 'Sous 3 Jours',
    filterWithin7d: 'Sous 7 Jours',
    filterOverdue: 'Expirés',
    markReadBtn: 'Marquer Lu',
    deleteBtn: 'Ignorer',
    emptyTitle: 'Aucune alerte pour le moment',
    emptyHint: 'Ajoutez des dates limites dans l’Inventaire pour recevoir des alertes.',
    pushCardTitle: 'Notifications Navigateur',
    pushEnabledDesc: 'Notifications activées pour vos prochaines échéances.',
    pushDisabledDesc: 'Activez les alertes navigateur pour les rappels J-3, J-1 et Jour J.',
    pushDeniedDesc: 'Autorisation refusée dans les réglages du navigateur.',
    pushUnsupportedDesc: 'Notifications push indisponibles ici ; les alertes internes restent actives.',
    pushPausedDesc: 'Autorisation accordée, alertes actuellement en pause.',
    enablePushBtn: 'Activer les Alertes',
    disablePushBtn: 'Désactiver les Alertes',
    timezoneBadgeLabel: 'Fuseau horaire',
    viewInPantryBtn: 'Ouvrir Inventaire',
  },
  history: {
    title: 'Historique des Scans',
    subtitle: 'Journal horodaté de vos contrôles visuels IA et lectures codes-barres.',
    filterAll: 'Tous',
    filterPhoto: 'Photo IA',
    filterBarcode: 'Code-Barres / FSSAI',
    searchPlaceholder: 'Filtrer par nom ou moteur...',
    emptyTitle: 'Aucun historique',
    emptyHint: 'Vos analyses photo et code-barres apparaîtront ici automatiquement.',
    photoBadge: 'Contrôle Photo',
    barcodeBadge: 'Code-Barres',
  },
  storageGuide: {
    title: 'Guide de Conservation & Sécurité',
    subtitle: 'Températures recommandées et signes visuels par catégorie.',
    safetyRule:
      'Important : ni l’IA visuelle ni les dates imprimées ne détectent les bactéries invisibles comme Salmonelle ou Listéria. En cas de doute, jetez.',
    cards: [
      {
        category: 'Fruits Frais',
        idealZone: 'Bac à légumes ou comptoir frais',
        tempHint: '2°C – 4°C après maturation',
        tip: 'Séparez pommes et bananes des baies et légumes-feuilles.',
        spoilageCue: 'Jus qui suinte, duvet de moisissure, odeur fermentée.',
      },
      {
        category: 'Légumes & Feuilles Vertes',
        idealZone: 'Bac haute humidité',
        tempHint: '1°C – 4°C (sécher l’excès d’eau)',
        tip: 'Enveloppez dans du papier absorbant ; pommes de terre et oignons au placard sombre.',
        spoilageCue: 'Feuilles sombres visqueuses, taches molles, germination.',
      },
      {
        category: 'Produits Laitiers & Œufs',
        idealZone: 'Étagère centrale/fond du frigo (jamais porte)',
        tempHint: '1°C – 4°C',
        tip: 'Évitez la porte du réfrigérateur où la température varie.',
        spoilageCue: 'Caillage, odeur aigre, opercule gonflé, DLC dépassée.',
      },
      {
        category: 'Boulangerie & Pains',
        idealZone: 'Boîte à pain hermétique ou congélateur',
        tempHint: 'Ambiant <= 4 jours ; Congélation plusieurs mois',
        tip: 'Le frigo rassit le pain ; congelez les tranches non consommées.',
        spoilageCue: 'Taches bleues/vertes/blanches — jetez tout le pain.',
      },
      {
        category: 'Restes Cuisinés',
        idealZone: 'Boîtes peu profondes hermétiques',
        tempHint: '<= 4°C sous 2 heures',
        tip: 'Étiquetez la date et consommez sous 3–4 jours.',
        spoilageCue: 'Odeur suspecte, film visqueux ou > 2h à température ambiante.',
      },
      {
        category: 'Aliments Emballés & Conserves',
        idealZone: 'Placard sec et frais',
        tempHint: '10°C – 21°C loin de la chaleur',
        tip: 'Vérifiez DLC vs DDM et réfrigérez après ouverture si indiqué.',
        spoilageCue: 'Couvercle bombé, sceau rompu, boîte rouillée ou fuyante.',
      },
    ],
  },
  settings: {
    title: 'Préférences & Rappels',
    subtitle: 'Configurez votre fuseau horaire, seuils d’alerte et canaux.',
    timezoneLabel: 'Fuseau Horaire',
    timezoneHint: 'Par défaut Asia/Kolkata (IST).',
    remindersSectionTitle: 'Calendrier des Rappels',
    enableAllLabel: 'Activer les alertes automatiques',
    days3Label: '3 jours avant la date',
    day1Label: '1 jour avant la date',
    dayOfLabel: 'Le jour même',
    overdueLabel: 'Alerte après dépassement',
    channelsTitle: 'Canaux de Notification',
    inAppChannelLabel: 'Alertes dans l’application',
    pushChannelLabel: 'Notifications Web Push',
    emailChannelLabel: 'Résumés e-mail (si configuré)',
    emailChannelNote: 'Fonctionnement gratuit par défaut sans service e-mail payant.',
    appearanceTitle: 'Langue, Thème & Installation',
    saveBtn: 'Enregistrer',
    savedMsg: 'Préférences enregistrées.',
    accountTitle: 'Statut du Compte',
    verifiedBadge: 'Compte Vérifié',
    unverifiedBadge: 'E-mail Non Vérifié',
    guestBadge: 'Mode Invité Hors Ligne',
  },
  dateTypes: {
    expiry: 'Date Limite',
    best_before: 'À Consommer de Préférence Avant',
    use_by: 'À Consommer Jusqu’au',
  },
  barcodeConfirm: {
    bannerTitle: 'Confirmer la Date Imprimée',
    bannerHint: 'Vérifiez toujours la date réelle sur l’emballage avant sauvegarde.',
    detectedTextLabel: 'Texte détecté',
    confirmCheckboxLabel: 'Je confirme que cette date correspond à l’emballage',
    confirmedTag: 'Date confirmée',
    needsConfirmTag: 'Vérifier la date',
    dateTypeLabel: 'Type de Date',
    dateValueLabel: 'Date Cible (AAAA-MM-JJ)',
  },
  adminMonitoring: {
    tabTelemetry: 'IA & Quotas',
    tabSecurity: 'Journal Sécurité',
    tabHealth: 'Santé Système',
    refreshBtn: 'Actualiser',
    totalAiRequests: 'Requêtes IA Aujourd’hui',
    quotaBlocked: 'Quotas Bloqués (429)',
    rateLimited: 'Limitées',
    uploadRejected: 'Fichiers Rejetés',
    avgLatencyMs: 'Latence Moy. (ms)',
    modelBreakdownTitle: 'Répartition Modèles',
    recentEventsTitle: 'Événements Sécurité Masqués',
    noEventsYet: 'Aucun événement enregistré.',
    healthTitle: 'Santé Runtime & Sécurité',
    edgeModelStatusLabel: 'Modèle Local TensorFlow',
    edgeModelDisabledText: 'Désactivé explicitement (aucun poids vérifié ; zéro faux score).',
    cronConfiguredLabel: 'Moteur Planifié de Rappels',
    accessDeniedMsg: 'Droits administrateur requis.',
    errorRateLabel: 'Taux d’Erreur',
    fallbackCountLabel: 'Appels Repli',
    quotaWarningBanner: 'Des blocages quotidiens de quota IA ont eu lieu aujourd’hui.',
    activeUsers7dLabel: 'Utilisateurs Actifs (7j)',
    failedRequestsLabel: 'Requêtes Échouées',
    successRateLabel: 'Taux de Succès',
  },
  notFound: {
    title: 'Page introuvable',
    subtitle: 'Cette route n’existe pas dans Food Quality Identifier 2.0.',
    backHomeBtn: 'Retour à l’Accueil',
    openScannerBtn: 'Ouvrir le Scanner',
  },
};

const AR: App20LanguageStrings = {
  pwa: {
    installBtn: 'تثبيت التطبيق',
    installedLabel: 'التطبيق مثبّت',
    guideTitle: 'تثبيت Food Quality Identifier',
    androidStepsTitle: 'Android / Chrome / Edge',
    androidStepsBody: 'افتح قائمة المتصفح (النقاط الثلاث) واختر "تثبيت التطبيق" أو "الإضافة إلى الشاشة الرئيسية".',
    iosStepsTitle: 'iPhone وiPad (Safari)',
    iosStepsBody: 'اضغط أيقونة المشاركة أسفل Safari ثم اختر "إضافة إلى الشاشة الرئيسية".',
    closeBtn: 'حسناً',
    offlineNotice: 'أنت غير متصل بالإنترنت. العناصر المحفوظة متاحة محلياً؛ الذكاء السحابي يتطلب اتصالاً.',
    updateReadyNotice: 'يتوفر تحديث جديد للتطبيق.',
    updateBtn: 'تحديث الآن',
  },
  routes: {
    home: 'الرئيسية',
    scanner: 'الفاحص',
    results: 'النتائج',
    dashboard: 'لوحة التحكم',
    inventory: 'المخزون',
    calendar: 'تقويم الصلاحية',
    notifications: 'التنبيهات',
    history: 'السجل',
    storageGuide: 'دليل التخزين',
    settings: 'الإعدادات',
    login: 'تسجيل الدخول',
    register: 'إنشاء حساب',
    resetPassword: 'إعادة تعيين كلمة المرور',
    verifyEmail: 'تأكيد البريد',
    privacy: 'الخصوصية',
    terms: 'الشروط',
    admin: 'الإدارة',
  },
  auth: {
    loginTitle: 'سجّل الدخول إلى مساحة مطبخك',
    loginSubtitle: 'زامن الفحوصات والمخزون وتنبيهات الصلاحية والإعدادات عبر أجهزتك.',
    registerTitle: 'أنشئ حسابك المجاني',
    registerSubtitle: 'تابع تواريخ الصلاحية بأمان وفعّل الفحص البصري السحابي.',
    resetTitle: 'إعادة تعيين كلمة المرور',
    resetSubtitle: 'أدخل بريدك الإلكتروني لنرسل لك رابط إعادة التعيين.',
    verifyTitle: 'تأكيد بريدك الإلكتروني',
    verifySubtitle: 'للحماية، يتطلب الذكاء السحابي والمزامنة بريداً إلكترونياً مؤكداً.',
    nameLabel: 'الاسم الكامل',
    emailLabel: 'البريد الإلكتروني',
    passwordLabel: 'كلمة المرور (8 أحرف على الأقل)',
    confirmPasswordLabel: 'تأكيد كلمة المرور',
    signInBtn: 'تسجيل الدخول',
    createAccountBtn: 'إنشاء حساب مجاني',
    googleBtn: 'المتابعة باستخدام Google',
    guestBtn: 'المتابعة دون إنترنت كضيف',
    forgotLink: 'نسيت كلمة المرور؟',
    noAccountLink: 'مستخدم جديد؟ أنشئ حساباً',
    hasAccountLink: 'لديك حساب بالفعل؟ سجّل الدخول',
    backToLogin: 'العودة لتسجيل الدخول',
    sendResetBtn: 'إرسال رابط التعيين',
    resetSentMsg: 'تم إرسال الرابط. تحقق من بريدك الوارد والرسائل غير المرغوب فيها.',
    resendVerifyBtn: 'إعادة إرسال بريد التحقق',
    refreshVerifyBtn: 'لقد أكدت بريدي — تحديث الحالة',
    verifySentMsg: 'تم إرسال رسالة التحقق. افتح الرابط ثم اضغط تحديث الحالة.',
    verifyPendingNote: 'تم تسجيل الدخول محلياً بانتظار تأكيد البريد الإلكتروني.',
    verifyRequiredBanner: 'يرجى تأكيد بريدك الإلكتروني قبل تشغيل الذكاء السحابي أو المزامنة.',
    signOutBtn: 'تسجيل الخروج',
    passwordMismatch: 'كلمتا المرور غير متطابقتين.',
    passwordShort: 'يجب أن تتكون كلمة المرور من 8 أحرف على الأقل.',
    orDivider: 'أو',
  },
  dashboard: {
    title: 'لوحة تحكم المطبخ',
    subtitle: 'نظرة حية على حالة المخزون والتواريخ القريبة ونشاط الفحص.',
    kpiActive: 'أطعمة متابعة نشطة',
    kpiExpiringSoon: 'ينتهي <= 3 أيام',
    kpiUnreadAlerts: 'تنبيهات غير مقروءة',
    kpiTotalScans: 'سجل الفحوصات',
    expiringQueueTitle: 'يحتاج انتباهاً أولاً',
    noExpiringSoon: 'لا توجد عناصر تنتهي خلال 3 أيام قادمة.',
    recentScansTitle: 'الفحوصات الأخيرة',
    noRecentScans: 'لا توجد فحوصات بعد. ابدأ بفحص عنصر أو باركود.',
    quickScanBtn: 'فتح الفاحص',
    openInventoryBtn: 'مخزون الطعام',
    openNotificationsBtn: 'عرض التنبيهات',
    openSettingsBtn: 'إعدادات التذكير',
    categoryBreakdownTitle: 'المخزون حسب المنطقة',
    kpiTotalSaved: 'إجمالي المحفوظ',
    kpiToday: 'ينتهي اليوم',
    kpiWithin3d: 'خلال 3 أيام',
    kpiWithin7d: 'خلال 7 أيام',
    kpiOverdue: 'منتهي الصلاحية',
    wasteStatsTitle: 'تقليل هدر الطعام',
    wasteSavedLabel: 'تم إنقاذه من الهدر',
    consumedCountLabel: 'مستهلك',
    discardedCountLabel: 'مهمل / سماد',
    foodCategoriesTitle: 'فئات الطعام',
    notifSummaryTitle: 'ملخص التنبيهات',
    urgentAlertsLabel: 'تنبيهات عاجلة',
    keptPctLabel: 'محفوظ',
    daysLeftShort: 'ي متبقٍ',
    daysOverdueShort: 'ي متجاوز',
  },
  notifications: {
    title: 'مركز تنبيهات الصلاحية',
    subtitle: 'تذكيرات مضبوطة بتوقيتك حتى لا يفسد شيء دون ملاحظة.',
    checkNowBtn: 'فحص التذكيرات الآن',
    markAllReadBtn: 'تحديد الكل كمقروء',
    filterAll: 'الكل',
    filterUnread: 'غير مقروء',
    filterUrgent: 'عاجل',
    filterToday: 'اليوم',
    filterTomorrow: 'غداً',
    filterWithin3d: 'خلال 3 أيام',
    filterWithin7d: 'خلال 7 أيام',
    filterOverdue: 'منتهي',
    markReadBtn: 'تحديد كمقروء',
    deleteBtn: 'تجاهل',
    emptyTitle: 'لا توجد تنبيهات حالياً',
    emptyHint: 'أضف تواريخ الانتهاء في المخزون لاستلام التنبيهات تلقائياً.',
    pushCardTitle: 'إشعارات المتصفح',
    pushEnabledDesc: 'تم تفعيل إشعارات المتصفح لمواعيد الصلاحية القادمة.',
    pushDisabledDesc: 'فعّل إشعارات المتصفح لتنبيهات قبل 3 أيام ويوم ويوم الانتهاء.',
    pushDeniedDesc: 'تم رفض إذن الإشعارات في إعدادات الموقع.',
    pushUnsupportedDesc: 'إشعارات المتصفح غير مدعومة هنا؛ تنبيهات التطبيق الداخلية نشطة.',
    pushPausedDesc: 'تم منح الإذن والإشعارات متوقفة مؤقتاً.',
    enablePushBtn: 'تفعيل الإشعارات',
    disablePushBtn: 'إيقاف الإشعارات',
    timezoneBadgeLabel: 'المنطقة الزمنية',
    viewInPantryBtn: 'فتح المخزون',
  },
  history: {
    title: 'سجل الفحص',
    subtitle: 'سجل مؤرخ لفحوصات الصور البصرية وبحث الباركود.',
    filterAll: 'كل الفحوصات',
    filterPhoto: 'صور AI',
    filterBarcode: 'باركود / FSSAI',
    searchPlaceholder: 'تصفية السجل بالاسم أو المحرك...',
    emptyTitle: 'لا يوجد سجل فحص بعد',
    emptyHint: 'تظهر الفحوصات المكتملة هنا تلقائياً.',
    photoBadge: 'فحص صورة',
    barcodeBadge: 'فحص باركود',
  },
  storageGuide: {
    title: 'دليل التخزين والسلامة الغذائية',
    subtitle: 'درجات الحرارة الموصى بها وعلامات التلف المرئية لكل فئة.',
    safetyRule:
      'مهم: الفحص البصري وتواريخ الصلاحية لا تكشف البكتيريا غير المرئية مثل السالمونيلا أو الليستيريا. عند الشك، تخلص من الطعام.',
    cards: [
      {
        category: 'الفواكه الطازجة',
        idealZone: 'درج الخضار أو سطح بارد حتى النضج',
        tempHint: '2°C – 4°C بعد النضج',
        tip: 'افصل التفاح والموز عن التوت والورقيات.',
        spoilageCue: 'تسرّب سوائل، عفن وبري، رائحة تخمر حامضة.',
      },
      {
        category: 'الورقيات والخضروات الجذرية',
        idealZone: 'درج عالي الرطوبة',
        tempHint: '1°C – 4°C (تجفيف الرطوبة الزائدة)',
        tip: 'احفظ الورقيات مع منشفة ورقية جافة؛ والبطاطس والبصل في خزانة مظلمة.',
        spoilageCue: 'أوراق داكنة لزجة، بقع طرية، ذبول مع إنبات.',
      },
      {
        category: 'الألبان والبيض',
        idealZone: 'الرف الأوسط/الخلفي بالثلاجة (وليس الباب)',
        tempHint: '1°C – 4°C',
        tip: 'أبعد الحليب والزبادي عن باب الثلاجة المتقلب الحرارة.',
        spoilageCue: 'تكتل، رائحة حامضة، انتفاخ الغطاء، تجاوز التاريخ.',
      },
      {
        category: 'المخبوزات والخبز',
        idealZone: 'صندوق خبز محكم أو الفريزر',
        tempHint: 'الغرفة <= 4 أيام؛ التجميد لأشهر',
        tip: 'تبريد الخبز يسرّع تيبّسه؛ جمّد الشرائح الزائدة.',
        spoilageCue: 'بقع عفن زرقاء أو خضراء أو بيضاء — تخلص من الرغيف كاملاً.',
      },
      {
        category: 'بقايا الطعام المطهو',
        idealZone: 'عبوات ضحلة محكمة بالثلاجة',
        tempHint: '<= 4°C خلال ساعتين من الطهي',
        tip: 'دوّن التاريخ وسخّن جيداً واستهلكه خلال 3–4 أيام.',
        spoilageCue: 'رائحة غريبة، طبقة لزجة، فقاعات، أو بقاء خارج الثلاجة > ساعتين.',
      },
      {
        category: 'المعلبات والأغذية المعبأة',
        idealZone: 'خزانة جافة وباردة',
        tempHint: '10°C – 21°C بعيداً عن الحرارة',
        tip: 'تأكد من تاريخ الاستخدام واتبع تعليمات التبريد بعد الفتح.',
        spoilageCue: 'أغطية منتفخة، ختم مكسور، تسريب، علب صدئة.',
      },
    ],
  },
  settings: {
    title: 'التفضيلات وإعدادات التذكير',
    subtitle: 'اضبط منطقتك الزمنية وأيام التنبيه وقنوات الإشعار.',
    timezoneLabel: 'المنطقة الزمنية للتذكير',
    timezoneHint: 'الافتراضي Asia/Kolkata (IST).',
    remindersSectionTitle: 'جدول تذكير الصلاحية',
    enableAllLabel: 'تفعيل التنبيهات التلقائية',
    days3Label: 'قبل 3 أيام من الموعد',
    day1Label: 'قبل يوم واحد من الموعد',
    dayOfLabel: 'في يوم الانتهاء',
    overdueLabel: 'تنبيه بعد تجاوز التاريخ',
    channelsTitle: 'قنوات الإشعار',
    inAppChannelLabel: 'تنبيهات مركز التطبيق الداخلي',
    pushChannelLabel: 'إشعارات الويب الفورية',
    emailChannelLabel: 'ملخص البريد الإلكتروني (عند الإعداد)',
    emailChannelNote: 'يعمل مجاناً داخل التطبيق والمتصفح دون خدمات بريد مدفوعة.',
    appearanceTitle: 'اللغة والمظهر وتثبيت التطبيق',
    saveBtn: 'حفظ الإعدادات',
    savedMsg: 'تم حفظ الإعدادات.',
    accountTitle: 'حالة الحساب',
    verifiedBadge: 'حساب موثّق',
    unverifiedBadge: 'البريد غير مؤكد',
    guestBadge: 'وضع الضيف دون إنترنت',
  },
  dateTypes: {
    expiry: 'تاريخ الانتهاء',
    best_before: 'يفضّل استهلاكه قبل',
    use_by: 'صالح للاستخدام حتى',
  },
  barcodeConfirm: {
    bannerTitle: 'تأكيد التاريخ المطبوع على العبوة',
    bannerHint: 'تحقق دائماً من التاريخ الفعلي على العبوة قبل الحفظ.',
    detectedTextLabel: 'النص المكتشف',
    confirmCheckboxLabel: 'أؤكد أن هذا التاريخ يطابق العبوة الفعلية',
    confirmedTag: 'تاريخ مؤكد',
    needsConfirmTag: 'تحقق من التاريخ',
    dateTypeLabel: 'نوع التاريخ',
    dateValueLabel: 'التاريخ المستهدف (YYYY-MM-DD)',
  },
  adminMonitoring: {
    tabTelemetry: 'الذكاء والحصص',
    tabSecurity: 'سجل الأمان',
    tabHealth: 'صحة النظام',
    refreshBtn: 'تحديث القياسات',
    totalAiRequests: 'طلبات الذكاء اليوم',
    quotaBlocked: 'محجوب للحصة (429)',
    rateLimited: 'مقيّد المعدل',
    uploadRejected: 'ملفات مرفوضة',
    avgLatencyMs: 'متوسط الاستجابة (ms)',
    modelBreakdownTitle: 'توزيع النماذج اليوم',
    recentEventsTitle: 'أحداث الأمان المقنّعة',
    noEventsYet: 'لا توجد أحداث مسجلة بعد.',
    healthTitle: 'حالة التشغيل والأمان',
    edgeModelStatusLabel: 'نموذج TensorFlow المحلي',
    edgeModelDisabledText: 'معطّل صراحةً (لا توجد أوزان معتمدة — صفر نتائج وهمية).',
    cronConfiguredLabel: 'محرك التذكير المجدول',
    accessDeniedMsg: 'تتطلب صلاحيات المشرف على الخادم.',
    errorRateLabel: 'معدل الخطأ',
    fallbackCountLabel: 'استدعاءات بديلة',
    quotaWarningBanner: 'حدث حظر يومي لحصة الذكاء الاصطناعي اليوم.',
    activeUsers7dLabel: 'المستخدمون النشطون (7أ)',
    failedRequestsLabel: 'الطلبات الفاشلة',
    successRateLabel: 'نسبة النجاح',
  },
  notFound: {
    title: 'الصفحة غير موجودة',
    subtitle: 'المسار الذي فتحته غير موجود في Food Quality Identifier 2.0.',
    backHomeBtn: 'العودة للرئيسية',
    openScannerBtn: 'فتح الفاحص',
  },
};

export const APP20_STRINGS: Record<SupportedLanguage, App20LanguageStrings> = {
  en: EN,
  hi: HI,
  gu: GU,
  es: ES,
  fr: FR,
  ar: AR,
};
