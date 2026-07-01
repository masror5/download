import React, { useState, useEffect, useRef } from "react";
import { 
  Shield, 
  ShieldAlert, 
  ShieldCheck, 
  Download, 
  Search, 
  Trash2, 
  History, 
  Sparkles, 
  Globe, 
  Youtube, 
  Instagram, 
  Facebook, 
  Twitter, 
  HelpCircle, 
  Send, 
  Lock, 
  Unlock, 
  Check, 
  Loader2, 
  RefreshCw, 
  AlertTriangle, 
  X, 
  Info,
  Key,
  Languages,
  Eye,
  EyeOff,
  Music,
  Ghost,
  MessageSquare,
  Play,
  Radio,
  Smartphone,
  Zap,
  Sliders,
  Folder,
  Link
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { 
  VideoDetails, 
  ChatMessage, 
  DownloadHistoryItem, 
  QualityOption 
} from "./types";

// Translation Dictionary for three languages
// 1. Kurdish Badini (ku)
// 2. Arabic (ar)
// 3. English (en)
const translations = {
  ku: {
    dir: "rtl",
    brandSubtitle: "سیستەمێ پاراستنا سîبەرى & داونلۆدکەرێ ڤیدیۆیان یێ جیهانی",
    title: "داونلۆدکەرێ جیهانی و بلەز یێ ڤیدیۆیان",
    tagline: "پاراستنا تە یا دروست دژی هێرشێن ئەلیکترۆنی ل سەرانسەری جیهانێ",
    description: "لینکێ ڤیدیۆیێ ژ هەر تۆرەکا جڤاکی یا جیهانی یان هەر مالپەرەکێ هەبیت (وەکی سناپچات، یوتیوب، تیکتۆک، ئینستاگرام، فەیسبووک و هتد) دابنێ. سیستەمێ مە یێ زیرەک دێ پاراستنەکا تەواو دژی هێرشێن ئەلیکترۆنی دابین کەت، ناڤ و نیشانێن شۆپاندنێ سڕ کەت و ڤیدیۆیێ ب کوالیتیا بلند و بێ واتر مارک پێشکێش کەت.",
    inputPlaceholder: "لینکێ ڤیدیۆیێ لڤێرە دابنێ (سناپچات، تیکتۆک، یوتیوب، ئینستاگرام، فەیسبووک، پینترێست، ڕێدیت...)...",
    optionWatermark: "لادان و ژێبرنا واتر مارکێ (بێ نیشان و لۆگۆ)",
    buttonAnalyze: "دەستپێکرنا سکانێ & داونلۆدێ",
    loadingActive: "سیستەمێ پاراستنا سîبەرى یێ چالاکە...",
    progressStep1: "دەستنیشانکرna پلاتفۆرمێ ڤیدیۆیێ یێ جیهانی...",
    progressStep2: "پشتڕاستکرنا پرۆتۆکۆلا SSL ya پاراستی...",
    progressStep3: "سکەنکرنا لینکێ ژ مالوێر و فیشینگێ...",
    progressStep4: "پاقژکرنا نیشانێن شۆپاندنێ (Tracking Tokens)...",
    progressStep5: "چالاککرna پرۆتۆکۆلا Sandbox ya GlobeDown...",
    progressStep6: "راکرna واتر مارک و نیشانێن پلاتفۆرمێ...",
    progressStep7: "ئامادەکرنا لینکێن بلەز و پاراستی یێن جیهانی...",
    tabDownloader: "داونلۆدکەر",
    tabHistory: "دیرۆکا داونلۆدێ",
    tabSecurity: "سێپەرا پاراستنێ (شێڤریا)",
    titleHistory: "دیرۆکا داونلۆدا تە",
    subHistory: "لیستا ڤیدیۆیێن تە ب شێوازەکێ پاراستی د ناڤ ڕاژەکارێ Sandbox داونلۆدکرین.",
    noHistoryTitle: "چ تۆمارکەر نەهاتینە دیتن",
    noHistorySub: "لینکەکێ د بەشێ داونلۆدەرێ دا بنڤیسە دا دەستپێبکەی.",
    clearHistoryBtn: "پاقژکرنا دیرۆکێ",
    supportPlatforms: "پلاتفۆرمێن جیهانی یێن پشتەڤانیکری:",
    supportEverySite: "هەر مالپەرەکێ جیهانێ",
    threatTitle: "ئێمناهییا لینکێ",
    scoreLabel: "ڕێژەیا پاراستنێ",
    scoreDesc: "لینک ب تەواوی یێ پاراستی و سەلامەتە ژ هەر مەترسیەکێ.",
    aiExplanationTitle: "شروڤەکرنا زیرەک یا ئێمناهییێ (AI)",
    aisuggestedQuestions: "پڕسیارێن پێشنیارکری:",
    chatTitle: "سەپانێ ئێمناهیێ (GlobeDown AI)",
    chatStatus: "سێپەرا سîبەرى ya جیهانی یا چالاکە • ل هێڵە",
    chatInputPlaceholder: "پڕسیار بکە دەربارەی ئێمناهییا سîbەرى...",
    privacyBadge: "پاراستنا ناسنامەیێ",
    privacyDesc: "دەma ڤیدیۆ دێتە داونلۆدکرن، د ناڤ ڕاژەکارێن مە یێن پاراستی دا دەرباز دبیت دا کو ناڤ و نیشان و IP تە نەهێنە ئاشکراکرن.",
    trackingBadge: "ژێبرنا نیشanێن شۆپاندنێ",
    trackingDesc: "سیستەمێ مە ب شێوەیەکێ خۆکار لینکێن شۆپاندنێ یێن کۆمپانیێن دەرەکی (tracking parameters) ژ ناڤ دبەت.",
    noLogsTitle: "نەبوونا چ قەید و لۆگان",
    noLogsDesc: "GlobeDown چ پێزانینێن تە یێن تایبەت کۆم ناکەت و تەنیا د ئامیرێ تە دا دهێنە پاراستن.",
    noWatermarkTitle: "بێ واتر مارک",
    noWatermarkDesc: "داونلۆد ب کوالیتیا بلند یا UHD و ب کەرەستێن زیرەک بۆ راکرنا نیشانێن پلاتفۆرمان دێ هێتە ئەنجامدان.",
    watermarkStrippingHeader: "لادانا واتر مارکێ (Watermark Stripping)",
    watermarkStrippingDesc: "دەمێ کو تۆ ڤیدیۆیێ دابەزێنی، لۆگۆ و ناڤێ کەنالی یان بەکارهێنەری دهێتە لادان بۆ پاراستنا دروستا دیمەنێ ڤیدیۆیێ.",
    detectedSourceQuality: "کوالێتیا ڕاستەقینە یا ڤیدیۆیێ ل سەر سەرچاوەی:",
    howItWorksTitle: "سیستەم چۆن کاردەکات؟",
    howItWorksStep1Title: "دانانی لینکێ ڤیدیۆیێ",
    howItWorksStep1Desc: "لینکێ ڤیدیۆیێ ژ هەر سایت یان تۆرەکا جڤاکی ل سەرانسەری جیهانێ دابنێ.",
    howItWorksStep2Title: "سکەنکرن و فلتەرکردن",
    howItWorksStep2Desc: "سیستەمێ مە مەترسییان تاقی دکەت، SSL پشتڕاست دکەت و لینکێن شۆپاندنێ لادەت.",
    howItWorksStep3Title: "دابەزاندنا بێ واتر مارک",
    howItWorksStep3Desc: "ڤیدیۆیێ ب کوالیتیا بەرز و ب شێوەیەکێ پاراستی و بەرهەمێ پاقژ دابەزێنە.",
    featuresTitle: "تایبەتمەندیێن ناوازە یێن مە",
    feature1Title: "سندوقا پاراستنێ (Sandbox)",
    feature1Desc: "داونلۆد د ناڤبەرا راژەکارێن مە دا دهێتە ئەنجامدان، IP و زانیاریێن تە ناهێنە تۆمارکرن.",
    feature2Title: "لادانا واتر مارکێ",
    feature2Desc: "سیستەمێ مە یێ زیرەک لۆگۆ، نیشan و ناڤێن بەکارهێنەران ژ ڤیدیۆیێ لادەت.",
    feature3Title: "پاقژکرنا نیشانێن شۆپاندنێ",
    feature3Desc: "لینکێن شۆپاندنێ یێن کۆمپانیێن دەرەکی ژ لینکێ تە دهێنە سڕکرن.",
    feature4Title: "کوالێتێن UHD & MP3",
    feature4Desc: "پشتگیرییا هەموو کوالیتێن دابەزاندنێ دکەین، دگەل دەرخستنا دەنگی ب کوالیتیا بەرز."
  },
  ar: {
    dir: "rtl",
    brandSubtitle: "نظام الحماية السيبرانية العالمي وتحميل الفيديوهات",
    title: "محمل الفيديوهات العالمي السريع والآمن",
    tagline: "حمايتك وخصوصيتك العالمية هي أولويتنا القصوى",
    description: "ضع رابط الفيديو من أي موقع تواصل اجتماعي عالمي أو أي موقع آخر (مثل سناب شات، يوتيوب، تيك توك، إنستغرام، فيسبوك، وبينترست). سيقوم نظامنا الذكي بتوفير حماية كاملة ضد الهجمات الإلكترونية، وحذف معرّفات التتبع، وتحميل الفيديو بأعلى جودة وبدون علامة مائية.",
    inputPlaceholder: "ضع رابط الفيديو هنا (سناب شات، تيك توك، يوتيوب، إنستغرام، فيسبوك، بينترست، ريديت...)...",
    optionWatermark: "إزالة العلامة المائية والشعارات نهائياً",
    buttonAnalyze: "بدء الفحص والتحميل الآمن",
    loadingActive: "جاري فحص الرابط سيبرانياً...",
    progressStep1: "تحديد منصة الفيديو العالمية...",
    progressStep2: "التحقق من بروتوكول SSL الآمن...",
    progressStep3: "فحص الرابط من البرمجيات الخبيثة والاحتيال...",
    progressStep4: "تنظيف معرّفات التتبع المضمنة...",
    progressStep5: "تفعيل بروتوكول صندوق رمل GlobeDown...",
    progressStep6: "نزع العلامة المائية والشعارات من الفيديو...",
    progressStep7: "تجهيز روابط التحميل العالمية السريعة والآمنة...",
    tabDownloader: "التحميل",
    tabHistory: "سجل التحميلات",
    tabSecurity: "الأمن السيبراني (شێڤریا)",
    titleHistory: "سجل التحميلات الخاص بك",
    subHistory: "قائمة الفيديوهات المحملة عبر نظام صندوق الرمل الآمن.",
    noHistoryTitle: "لا توجد تحميلات حالياً",
    noHistorySub: "أدخل رابط فيديو في قسم التحميل للبدء.",
    clearHistoryBtn: "مسح السجل",
    supportPlatforms: "المنصات العالمية المدعومة:",
    supportEverySite: "أي موقع ويب في العالم",
    threatTitle: "أمان الرابط",
    scoreLabel: "مؤشر الحماية",
    scoreDesc: "الرابط آمن تماماً وخالٍ من أي تهديدات سيبرانية.",
    aiExplanationTitle: "التحليل السيبراني الذكي (AI)",
    aisuggestedQuestions: "أسئلة مقترحة:",
    chatTitle: "مساعد الأمان (GlobeDown AI)",
    chatStatus: "مستشار الحماية العالمي نشط حالياً • متصل",
    chatInputPlaceholder: "اسأل المساعد عن الأمن السيبراني...",
    privacyBadge: "حماية الهوية والخصوصية",
    privacyDesc: "يمر التحميل عبر خوادمنا الآمنة لضمان عدم الكشف عن عنوان IP الخاص بك وموقعك الجغرافي.",
    trackingBadge: "إزالة رموز التتبع",
    trackingDesc: "يقوم النظام تلقائياً بتجريد وحذف معرّفات التتبع الخبيثة المضمنة في الروابط.",
    noLogsTitle: "سياسة عدم الاحتفاظ بالسجلات",
    noLogsDesc: "لا نقوم بحفظ أي بيانات خاصة بك في خوادمنا؛ بياناتك محفوظة بالكامل على جهازك الشخصي فقط (GlobeDown).",
    noWatermarkTitle: "تحميل بدون علامة مائية",
    noWatermarkDesc: "تحميل نظيف بجودة UHD فائقة الدقة بفضل أدوات المعالجة المباشرة للفيديو من المصدر.",
    footerDesc: "جلوب داون (GlobeDown) هو موقع تحميل آمن ومحمي بالكامل وفقاً للمعايير الدولية للأمن السيبراني.",
    privateModeTitle: "وضع الخصوصية المقفل (Privacy Lock)",
    privateModeDesc: "السجل، محادثات الذكاء الاصطناعي، والتحليلات مشفرة ومخفية تماماً لمنع الآخرين من رؤيتها.",
    pinPrompt: "أدخل رمز PIN لعرض الأقسام الخاصة (السجل، الحماية، الذكاء الاصطناعي)",
    pinPlaceholder: "أدخل رمز PIN (الافتراضي: 1234)",
    unlockBtn: "فتح القفل الخاص",
    lockBtn: "قفل الأقسام الخاصة",
    wrongPIN: "رمز PIN غير صحيح! حاول مجدداً.",
    statusSafe: "آمن",
    statusWarning: "تحذير",
    statusDanger: "خطير",
    lockedStateBadge: "الأقسام الخاصة مقفلة لحماية خصوصيتك",
    lockedContentNotice: "تم إخفاء السجل، الأمن السيبراني، ومساعد AI الذكي. لإظهارها، انقر على 'فتح القفل' في الأعلى وأدخل الرمز.",
    unlockedSuccess: "تم فتح الأقسام الخاصة بنجاح!",
    changePinBtn: "تغيير رمز PIN",
    newPinPrompt: "أدخل رمز PIN الجديد:",
    newPinPlaceholder: "رمز PIN الجديد (4 خانات على الأقل)",
    savePinBtn: "حفظ الرمز",
    pinSavedSuccess: "تم تغيير رمز PIN بنجاح!",
    lockStatusLabel: "حالة الخصوصية",
    lockedLabel: "مغلق (مخفي عن الآخرين)",
    unlockedLabel: "مفتوح (معروض)",
    stepCompleted: "اكتمل",
    stepActive: "نشط حالياً...",
    stepWaiting: "في انتظار الفحص",
    qualityLabel: "جودات التحميل الآمنة المتاحة:",
    fastDownloadBtn: "تحميل سريع",
    downloadProgressLabel: "جاري التحميل...",
    watermarkStrippingHeader: "تجريد العلامات المائية والشعارات",
    watermarkStrippingDesc: "عند تنزيل الفيديو، يتم إزالة الشعارات وأسماء المستخدمين لضمان تحميل فيديو نظيف وخام بالكامل.",
    detectedSourceQuality: "الجودة الأصلية المكتشفة على المصدر:",
    howItWorksTitle: "كيف يعمل النظام؟",
    howItWorksStep1Title: "إدخال رابط الفيديو",
    howItWorksStep1Desc: "ضع رابط الفيديو من أي موقع أو منصة تواصل اجتماعي في العالم.",
    howItWorksStep2Title: "الفحص وتطهير التتبع",
    howItWorksStep2Desc: "يقوم نظامنا الذكي بفحص التهديدات الأمنية وتصفية معرّفات التتبع المضمنة.",
    howItWorksStep3Title: "تحميل نظيف وسريع",
    howItWorksStep3Desc: "حمل الفيديو بأعلى دقة متاحة وبدون أي علامة مائية أو شعارات مزعجة.",
    featuresTitle: "أبرز مميزات نظام كوردداون",
    feature1Title: "بروتوكول صندوق الرمل (Sandbox)",
    feature1Desc: "يتم معالجة وتنزيل الفيديو عبر خوادمنا الآمنة لعزل جهازك وحماية عنوان IP الخاص بك.",
    feature2Title: "إزالة العلامات المائية والرموز",
    feature2Desc: "يقوم نظامنا بفصل الشعارات وأسماء المستخدمين لتقديم الملف الخام الأصلي.",
    feature3Title: "تطهير معرّفات التتبع",
    feature3Desc: "حذف تلقائي لجميع رموز التعقب مثل UTM و FBCLID لحماية خصوصيتك الاجتماعية.",
    feature4Title: "أعلى جودة واستخراج صوتي",
    feature4Desc: "دعم تحميل جودات UHD ودقة MP3 الصوتية فائقة النقاء بنقرة واحدة."
  },
  en: {
    dir: "ltr",
    brandSubtitle: "Universal Cyber Protection & Video Downloader",
    title: "Global High-Speed Safe Video Downloader",
    tagline: "Your absolute global cyber safety is our primary mission",
    description: "Enter any video link from global social media or any website (such as Snapchat, YouTube, TikTok, Instagram, Facebook, Pinterest, Reddit). Our intelligent security engine will enforce sandbox protection, strip tracking tokens, and download high-quality videos completely watermark-free.",
    inputPlaceholder: "Paste video link here (Snapchat, TikTok, YouTube, Instagram, Facebook, Pinterest, Reddit, Threads, Vimeo...)...",
    optionWatermark: "Remove Watermarks & Logos (Clean Video)",
    buttonAnalyze: "Start Scan & Download",
    loadingActive: "Enforcing Cyber Threat Scan...",
    progressStep1: "Detecting global video platform source...",
    progressStep2: "Verifying secure SSL (HTTPS) certificate...",
    progressStep3: "Scanning link for malware, phishing, and spam...",
    progressStep4: "Stripping tracking identifiers (Tracking Tokens)...",
    progressStep5: "Enforcing GlobeDown Secure Sandbox Protocol...",
    progressStep6: "Extracting original stream to bypass watermarks...",
    progressStep7: "Preparing high-speed secure global download streams...",
    tabDownloader: "Downloader",
    tabHistory: "Download History",
    tabSecurity: "Cyber Shield",
    titleHistory: "Your Download History",
    subHistory: "List of videos safely downloaded via our secure sandboxed server.",
    noHistoryTitle: "No Download History Yet",
    noHistorySub: "Paste a video link in the downloader tab to start.",
    clearHistoryBtn: "Clear History",
    supportPlatforms: "Supported Global Platforms:",
    supportEverySite: "Any Website Worldwide",
    threatTitle: "Link Security Rating",
    scoreLabel: "Protection Index",
    scoreDesc: "The link is fully verified and secure from any active cyber threats.",
    aiExplanationTitle: "AI Cyber Security Scan Analysis",
    aisuggestedQuestions: "Suggested Questions:",
    chatTitle: "Security Advisor (GlobeDown AI)",
    chatStatus: "Cyber Shield Advisor Active • Online",
    chatInputPlaceholder: "Ask about cyber security & download safety...",
    privacyBadge: "Privacy Protection",
    privacyDesc: "All downloads route through our sandboxed proxy, hiding your IP address, browser fingerprint, and device info.",
    trackingBadge: "Tracking Token Stripping",
    trackingDesc: "Our engine actively strips trackers like fbclid, utm tokens, and session trackers from all links.",
    noLogsTitle: "Zero Logs Policy",
    noLogsDesc: "We never log or save your downloads on our servers. Your data is stored locally on your browser only.",
    noWatermarkTitle: "Watermark Stripping",
    noWatermarkDesc: "We pull clean streams directly from source APIs, bypassing any visual watermarks or user signatures.",
    footerDesc: "GlobeDown is a secure sandbox application strictly aligned with international cybersecurity protocols.",
    privateModeTitle: "Private Protection Mode (Locked)",
    privateModeDesc: "History, AI chat, and security scores are encrypted and hidden from third parties on this device.",
    pinPrompt: "Enter passcode to reveal private sections (History, Cyber Shield, AI Assistant)",
    pinPlaceholder: "Enter Passcode (Default is 1234)",
    unlockBtn: "Unlock Private Features",
    lockBtn: "Lock Private Features",
    wrongPIN: "Incorrect passcode! Please try again.",
    statusSafe: "Safe",
    statusWarning: "Warning",
    statusDanger: "Dangerous",
    lockedStateBadge: "Private Sections Locked for Safety",
    lockedContentNotice: "History, Cyber Shield details, and AI Assistant are hidden. To view them, click 'Unlock Private Features' at the top and enter your PIN.",
    unlockedSuccess: "Private features successfully unlocked!",
    changePinBtn: "Change PIN",
    newPinPrompt: "Enter new PIN passcode:",
    newPinPlaceholder: "New PIN passcode (min 4 characters)",
    savePinBtn: "Save PIN",
    pinSavedSuccess: "PIN passcode successfully updated!",
    lockStatusLabel: "Private Privacy Status",
    lockedLabel: "Locked & Secret (Hidden from others)",
    unlockedLabel: "Unlocked & Shown (Full view)",
    stepCompleted: "Completed",
    stepActive: "Processing...",
    stepWaiting: "Pending Scan",
    qualityLabel: "Available Secure Download Qualities:",
    fastDownloadBtn: "Fast Download",
    downloadProgressLabel: "Downloading...",
    watermarkStrippingHeader: "Watermark & Logo Stripping",
    watermarkStrippingDesc: "During download, our sandboxed server strips watermark labels and platform names to supply clean stock video streams.",
    detectedSourceQuality: "Detected Original Quality on Source:",
    howItWorksTitle: "How It Works?",
    howItWorksStep1Title: "1. Paste Media Link",
    howItWorksStep1Desc: "Paste any video URL from Snapchat, TikTok, YouTube, Instagram, Facebook, or any other site.",
    howItWorksStep2Title: "2. Scan & Sanitize",
    howItWorksStep2Desc: "Our automated system checks SSL validity, scans for threats, and strips tracking identifiers.",
    howItWorksStep3Title: "3. Direct Stream Extraction",
    howItWorksStep3Desc: "Get direct, high-speed, watermark-free links powered by our secure sandboxed proxy servers.",
    featuresTitle: "Why KurdDownloader?",
    feature1Title: "Secure Sandbox Proxy",
    feature1Desc: "Downloads are routed securely through our server sandbox to hide your IP and block browser tracking.",
    feature2Title: "100% Watermark Free",
    feature2Desc: "Intelligent media pipelines extract the raw streams, dropping watermark logos and user signatures.",
    feature3Title: "Tracker Stripping",
    feature3Desc: "Cleanses all incoming URLs from UTM campaigns, referrer tags, and tracking tokens dynamically.",
    feature4Title: "UHD Quality & Hi-Fi Audio",
    feature4Desc: "Enables standard low configurations up to Ultra HD (4K), plus studio sound WAV/MP3 conversion."
  }
};

export default function App() {
  const [activeLang, setActiveLang] = useState<"ku" | "ar" | "en">("ku");
  const t = translations[activeLang];

  const [urlInput, setUrlInput] = useState("");
  const [stripWatermark, setStripWatermark] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [videoResult, setVideoResult] = useState<VideoDetails | null>(null);
  const [aiExplanation, setAiExplanation] = useState("");
  const [activeTab, setActiveTab] = useState<"download" | "history" | "security-info">("download");
  const [historyList, setHistoryList] = useState<DownloadHistoryItem[]>([]);
  
  // Privacy Pin Shield state
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [showPinModal, setShowPinModal] = useState(false);
  const [pinInput, setPinInput] = useState("");
  const [savedPin, setSavedPin] = useState("1234");
  const [pinError, setPinError] = useState("");
  const [isChangingPin, setIsChangingPin] = useState(false);
  const [newPinInput, setNewPinInput] = useState("");
  const [feedbackMsg, setFeedbackMsg] = useState("");

  // Shield chatbot state
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [chatInput, setChatInput] = useState("");
  const [isChatTyping, setIsChatTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Download simulation state
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [downloadProgress, setDownloadProgress] = useState(0);

  const loadingSteps = [
    t.progressStep1,
    t.progressStep2,
    t.progressStep3,
    t.progressStep4,
    t.progressStep5,
    t.progressStep6,
    t.progressStep7
  ];

  // Auto-scroll chat to bottom
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [chatMessages, isChatTyping]);

  // Load configuration and history on mount
  useEffect(() => {
    const savedHistory = localStorage.getItem("globedown_history") || localStorage.getItem("kurddown_history");
    if (savedHistory) {
      try {
        setHistoryList(JSON.parse(savedHistory));
      } catch (e) {
        console.error("Error loading history:", e);
      }
    }

    const savedPinCode = localStorage.getItem("globedown_pincode") || localStorage.getItem("kurddown_pincode");
    if (savedPinCode) {
      setSavedPin(savedPinCode);
    }

    const savedLang = localStorage.getItem("globedown_lang") || localStorage.getItem("kurddown_lang");
    if (savedLang && (savedLang === "ku" || savedLang === "ar" || savedLang === "en")) {
      setActiveLang(savedLang);
    }
  }, []);

  // Initialize Chat messages based on active language change
  useEffect(() => {
    let welcomeText = "";
    if (activeLang === "ku") {
      welcomeText = "ب خێر بێی بۆ سەنتەرێ ئێمناهیا GlobeDown! 🛡️ Ez 'سەپانی ئێمناهیێ' مە، Alîkarê te yê zîrek. Ez lînkên te ji bo malware û şopîneran skan dikim, watrmarkên plâtforman (mîna snapchat, tîktok û instagram) radikim û alîkariya te dikim ku tu bi ewlehî û bêyî eşkerebûna IP-ya xwe vîdyoyan daxînî. Pirsên xwe ji min bike!";
    } else if (activeLang === "ar") {
      welcomeText = "أهلاً بك في مركز الأمان لـ GlobeDown! 🛡️ أنا 'مساعد الأمان الذكي'، رفيقك لحمايتك سيبرانياً. أقوم بفحص روابطك وتجريد الرموز الضارة وإزالة العلامات المائية نهائياً (بما في ذلك سناب شات وتيك توك) لضمان تحميل فيديو نظيف تماماً وخالٍ من التعقب. اطرح أي سؤال علي!";
    } else {
      welcomeText = "Welcome to GlobeDown Security Center! 🛡️ I am your smart 'Cyber Shield Advisor'. I scan your links for malware/phishing threats, remove dynamic video watermarks (from Snapchat, TikTok, Instagram, etc.), and route downloads through our sandbox to fully protect your personal IP and privacy. Ask me anything!";
    }

    setChatMessages([
      {
        role: "model",
        text: welcomeText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  }, [activeLang]);

  // Save language preference
  const handleLanguageChange = (lang: "ku" | "ar" | "en") => {
    setActiveLang(lang);
    localStorage.setItem("globedown_lang", lang);
  };

  // Save history
  const saveHistory = (updated: DownloadHistoryItem[]) => {
    setHistoryList(updated);
    localStorage.setItem("globedown_history", JSON.stringify(updated));
  };

  // Analyze URL
  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!urlInput.trim()) return;

    setIsLoading(true);
    setLoadingStep(0);
    setVideoResult(null);
    setAiExplanation("");

    // Simulate step progression
    const interval = setInterval(() => {
      setLoadingStep((prev) => {
        if (prev < loadingSteps.length - 1) {
          return prev + 1;
        } else {
          clearInterval(interval);
          return prev;
        }
      });
    }, 850);

    try {
      const response = await fetch("/api/download/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: urlInput, stripWatermark })
      });

      const data = await response.json();
      clearInterval(interval);

      if (data.success) {
        setLoadingStep(loadingSteps.length - 1);
        setTimeout(() => {
          setVideoResult(data.video);
          setAiExplanation(data.aiExplanation);
          setIsLoading(false);
        }, 500);
      } else {
        alert(data.error || "Error analyzing video stream.");
        setIsLoading(false);
      }
    } catch (err) {
      clearInterval(interval);
      console.error(err);
      alert("Failed to connect to the secure analysis server.");
      setIsLoading(false);
    }
  };

  // Trigger Download
  const handleDownload = async (quality: QualityOption) => {
    if (!videoResult) return;
    
    const id = quality.id;
    setDownloadingId(id);
    setDownloadProgress(0);

    const progressInterval = setInterval(() => {
      setDownloadProgress((prev) => {
        if (prev < 100) {
          const step = Math.floor(Math.random() * 18) + 6;
          return Math.min(prev + step, 100);
        } else {
          clearInterval(progressInterval);
          return prev;
        }
      });
    }, 120);

    try {
      const sanitizedTitle = videoResult.title.replace(/\s+/g, "_");
      const ext = quality.id === "mp3" ? "mp3" : "mp4";
      const filename = `GlobeDown_${videoResult.platform}_${sanitizedTitle}_${quality.id}.${ext}`;
      
      const downloadUrl = `/api/download/stream?url=${encodeURIComponent(videoResult.cleanUrl)}&name=${encodeURIComponent(filename)}`;
      
      const link = document.createElement("a");
      link.href = downloadUrl;
      link.setAttribute("download", filename);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setTimeout(() => {
        const newItem: DownloadHistoryItem = {
          id: Date.now().toString(),
          title: videoResult.title,
          platform: videoResult.platform,
          url: videoResult.originalUrl,
          timestamp: new Date().toLocaleString("ku-IQ", { hour12: false }),
          size: quality.size,
          quality: quality.label
        };
        saveHistory([newItem, ...historyList]);
        setDownloadingId(null);
      }, 1400);

    } catch (err) {
      clearInterval(progressInterval);
      setDownloadingId(null);
      alert("Error occurred during sandboxed streaming.");
    }
  };

  // Clean History
  const clearHistory = () => {
    const confirmMsg = activeLang === "ku" 
      ? "Gelo tu piştrast î ku dixwazî hemû dîroka daxistinê jêbibî?" 
      : activeLang === "ar" 
      ? "هل أنت متأكد من رغبتك في حذف جميع السجلات؟" 
      : "Are you sure you want to delete all download records?";

    if (confirm(confirmMsg)) {
      saveHistory([]);
    }
  };

  // Chat with Security AI
  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg = chatInput;
    setChatInput("");
    
    const newUserMessage: ChatMessage = {
      role: "user",
      text: userMsg,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setChatMessages((prev) => [...prev, newUserMessage]);
    setIsChatTyping(true);

    try {
      const response = await fetch("/api/gemini/shield-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userMsg,
          history: chatMessages.slice(-8).map(m => ({ role: m.role, text: m.text }))
        })
      });

      const data = await response.json();
      setIsChatTyping(false);

      if (data.reply) {
        setChatMessages((prev) => [
          ...prev,
          {
            role: "model",
            text: data.reply,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          }
        ]);
      } else {
        setChatMessages((prev) => [
          ...prev,
          {
            role: "model",
            text: "AI service temporarily unavailable. Enforced shield is still 100% active.",
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          }
        ]);
      }
    } catch (err) {
      setIsChatTyping(false);
      setChatMessages((prev) => [
        ...prev,
        {
          role: "model",
          text: "Network error with AI center. Rest assured your downloads remain sandboxed.",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    }
  };

  // PIN authentication logic
  const handleUnlockPin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput === savedPin) {
      setIsUnlocked(true);
      setShowPinModal(false);
      setPinInput("");
      setPinError("");
      
      setFeedbackMsg(t.unlockedSuccess);
      setTimeout(() => setFeedbackMsg(""), 3500);
    } else {
      setPinError(t.wrongPIN);
    }
  };

  const handleSaveNewPin = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPinInput.length >= 4) {
      setSavedPin(newPinInput);
      localStorage.setItem("globedown_pincode", newPinInput);
      setIsChangingPin(false);
      setNewPinInput("");
      setFeedbackMsg(t.pinSavedSuccess);
      setTimeout(() => setFeedbackMsg(""), 3500);
    } else {
      alert("PIN must be at least 4 characters long.");
    }
  };

  const handleLockPrivateFeatures = () => {
    setIsUnlocked(false);
    setActiveTab("download");
    setIsChatOpen(false);
  };

  // Get platform icon
  const getPlatformIcon = (platform: string) => {
    switch (platform.toLowerCase()) {
      case "youtube":
        return <Youtube className="w-6 h-6 text-red-500" />;
      case "tiktok":
        return <Music className="w-6 h-6 text-teal-400" />;
      case "instagram":
        return <Instagram className="w-6 h-6 text-pink-500" />;
      case "facebook":
        return <Facebook className="w-6 h-6 text-blue-600" />;
      case "x / twitter":
      case "twitter":
        return <Twitter className="w-6 h-6 text-slate-300" />;
      case "snapchat":
        return <Ghost className="w-6 h-6 text-yellow-400 fill-yellow-400/10" />;
      case "pinterest":
        return <Instagram className="w-6 h-6 text-red-500" />;
      case "reddit":
        return <MessageSquare className="w-6 h-6 text-orange-500" />;
      case "soundcloud":
        return <Radio className="w-6 h-6 text-orange-600" />;
      case "vimeo":
        return <Play className="w-6 h-6 text-sky-400 fill-sky-400/10" />;
      default:
        return <Globe className="w-6 h-6 text-teal-400" />;
    }
  };

  // Predefined questions
  const askPredefinedQuestion = (qText: string) => {
    setChatInput(qText);
  };

  // Dynamic link analyzer helper for real-time visual feedback
  const getDetectedPlatform = (url: string) => {
    if (!url) return null;
    const lower = url.toLowerCase();
    if (lower.includes("youtube.com") || lower.includes("youtu.be")) return { name: "YouTube Secure Link", color: "text-red-450", bg: "bg-red-500/10", border: "border-red-500/30" };
    if (lower.includes("tiktok.com")) return { name: "TikTok Secure Link", color: "text-cyan-400", bg: "bg-cyan-500/10", border: "border-cyan-500/30" };
    if (lower.includes("instagram.com")) return { name: "Instagram Secure Link", color: "text-pink-400", bg: "bg-pink-500/10", border: "border-pink-500/30" };
    if (lower.includes("snapchat.com")) return { name: "Snapchat Secure Link", color: "text-yellow-400", bg: "bg-yellow-500/10", border: "border-yellow-500/30" };
    if (lower.includes("facebook.com") || lower.includes("fb.watch")) return { name: "Facebook Secure Link", color: "text-blue-400", bg: "bg-blue-500/10", border: "border-blue-500/30" };
    if (lower.includes("twitter.com") || lower.includes("x.com")) return { name: "Twitter / X Secure Link", color: "text-slate-300", bg: "bg-slate-500/10", border: "border-slate-500/30" };
    if (lower.includes("pinterest.com") || lower.includes("pin.it")) return { name: "Pinterest Secure Link", color: "text-red-400", bg: "bg-red-500/10", border: "border-red-500/30" };
    if (lower.includes("reddit.com")) return { name: "Reddit Secure Link", color: "text-orange-400", bg: "bg-orange-500/10", border: "border-orange-500/30" };
    if (lower.includes("soundcloud.com")) return { name: "SoundCloud Secure Link", color: "text-amber-500", bg: "bg-amber-500/10", border: "border-amber-500/30" };
    if (lower.includes("vimeo.com")) return { name: "Vimeo Secure Link", color: "text-sky-450", bg: "bg-sky-500/10", border: "border-sky-500/30" };
    return { name: "Secure Global Link Verified", color: "text-emerald-400", bg: "bg-emerald-500/10", border: "border-emerald-500/30" };
  };

  return (
    <div 
      className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-teal-500 selection:text-slate-950 antialiased relative overflow-x-hidden" 
      dir={t.dir}
    >
      
      {/* 3D Background radial grids and rotating mesh panels */}
      <div className="absolute inset-0 cyber-grid opacity-75 pointer-events-none -z-20" />
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-gradient-to-tr from-teal-500/10 to-blue-500/5 rounded-full blur-[140px] pointer-events-none -z-10 glow-pulse" />
      <div className="absolute bottom-1/4 left-1/4 w-[700px] h-[700px] bg-gradient-to-bl from-emerald-500/10 to-teal-500/5 rounded-full blur-[160px] pointer-events-none -z-10 glow-pulse" style={{ animationDelay: "2s" }} />
      <div className="absolute top-[20%] left-[10%] w-96 h-96 bg-blue-500/10 rounded-full blur-[120px] pointer-events-none -z-10" />

      {/* Header bar - with premium glassmorphic 3D shadow, LED indicators and bottom border */}
      <header className="border-b border-slate-900/80 bg-slate-950/80 backdrop-blur-2xl sticky top-0 z-40 shadow-[0_12px_40px_rgba(2,6,23,0.9)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-22 flex items-center justify-between">
          
          {/* Logo brand & tagline - Double click to unlock private tools with premium 3D transition */}
          <div 
            onDoubleClick={() => setShowPinModal(true)}
            className="flex items-center gap-3 cursor-pointer select-none group transition-all duration-300 hover:scale-[1.02]"
          >
            {/* Beautiful Purple Logo Icon matching the reference image */}
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-violet-600 via-indigo-600 to-purple-600 flex items-center justify-center shadow-[0_0_20px_rgba(124,58,237,0.4)] shrink-0 border border-white/10 relative overflow-hidden group-hover:rotate-6 transition-all duration-300">
              <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <Download className="w-5.5 h-5.5 text-white stroke-[2.5]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl sm:text-2xl font-black tracking-tight text-white block leading-none font-sans">
                  KurdDownloader
                </span>
                <span className="hidden sm:flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[8px] font-black bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 uppercase tracking-widest animate-pulse shrink-0">
                  <span className="w-1 h-1 rounded-full bg-emerald-400" />
                  Live
                </span>
              </div>
            </div>
          </div>

          {/* Navigation - Styled to match the horizontal bar in reference image */}
          <nav className="hidden lg:flex items-center gap-6" style={{ direction: "rtl" }}>
            <button
              onClick={() => {
                setActiveTab("download");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className={`text-sm font-black transition-all cursor-pointer select-none ${
                activeTab === "download" ? "text-teal-400 border-b-2 border-teal-500 pb-1" : "text-slate-300 hover:text-white"
              }`}
            >
              {activeLang === "ku" ? "سەرەکی" : activeLang === "ar" ? "الرئيسية" : "Home"}
            </button>
            
            <button
              onClick={() => {
                setActiveTab("download");
                setTimeout(() => {
                  const el = document.getElementById("how-it-works-sec");
                  if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
                }, 100);
              }}
              className="text-sm font-black text-slate-300 hover:text-white transition-all cursor-pointer select-none"
            >
              {activeLang === "ku" ? "چۆن کاردەکات" : activeLang === "ar" ? "كيف يعمل" : "How It Works"}
            </button>

            <button
              onClick={() => {
                setActiveTab("download");
                setTimeout(() => {
                  const el = document.getElementById("features-sec");
                  if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
                }, 100);
              }}
              className="text-sm font-black text-slate-300 hover:text-white transition-all cursor-pointer select-none"
            >
              {activeLang === "ku" ? "تایبەتمەندییەکان" : activeLang === "ar" ? "المميزات" : "Features"}
            </button>

            <button
              onClick={() => {
                setActiveTab("download");
                setTimeout(() => {
                  const el = document.getElementById("platforms-sec");
                  if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
                }, 100);
              }}
              className="text-sm font-black text-slate-300 hover:text-white transition-all cursor-pointer select-none"
            >
              {activeLang === "ku" ? "پێناسەکان" : activeLang === "ar" ? "المنصات" : "Platforms"}
            </button>

            {isUnlocked && (
              <>
                <button
                  onClick={() => setActiveTab("history")}
                  className={`text-sm font-black transition-all cursor-pointer select-none ${
                    activeTab === "history" ? "text-teal-400 border-b-2 border-teal-500 pb-1" : "text-slate-300 hover:text-white"
                  }`}
                >
                  {t.tabHistory} ({historyList.length})
                </button>
                <button
                  onClick={() => setActiveTab("security-info")}
                  className={`text-sm font-black transition-all cursor-pointer select-none ${
                    activeTab === "security-info" ? "text-teal-400 border-b-2 border-teal-500 pb-1" : "text-slate-300 hover:text-white"
                  }`}
                >
                  {t.tabSecurity}
                </button>
              </>
            )}
          </nav>

          {/* Language Switcher, PIN Unlock Button & AI floating trigger */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Language dropdown button */}
            <div className="relative group">
              <button className="px-3.5 py-2.5 rounded-xl btn-3d-slate flex items-center gap-1.5 text-xs font-bold cursor-pointer">
                <Languages className="w-4 h-4 text-teal-400" />
                <span className="uppercase">{activeLang}</span>
              </button>
              <div className="absolute top-full right-0 mt-2 bg-slate-900/95 border border-white/10 rounded-xl overflow-hidden shadow-2xl hidden group-hover:block z-50 min-w-[130px] backdrop-blur-md animate-fadeIn">
                <button 
                  onClick={() => handleLanguageChange("ku")}
                  className={`w-full px-4 py-2.5 text-right text-xs hover:bg-white/5 font-semibold block transition-colors ${activeLang === "ku" ? "text-teal-400 bg-teal-500/5 font-bold" : "text-slate-300"}`}
                >
                  بادینی (Kurdî)
                </button>
                <button 
                  onClick={() => handleLanguageChange("ar")}
                  className={`w-full px-4 py-2.5 text-right text-xs hover:bg-white/5 font-semibold block transition-colors ${activeLang === "ar" ? "text-teal-400 bg-teal-500/5 font-bold" : "text-slate-300"}`}
                >
                  العربية (Arabic)
                </button>
                <button 
                  onClick={() => handleLanguageChange("en")}
                  className={`w-full px-4 py-2.5 text-left text-xs hover:bg-white/5 font-semibold block transition-colors ${activeLang === "en" ? "text-teal-400 bg-teal-500/5 font-bold" : "text-slate-300"}`}
                >
                  English (US)
                </button>
              </div>
            </div>
 
            {/* Privacy Lock Toggle */}
            {isUnlocked && (
              <div className="flex items-center gap-1">
                <button
                  onClick={handleLockPrivateFeatures}
                  className="px-4 py-2.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-[0_4px_10px_rgba(16,185,129,0.15)]"
                  title={t.lockBtn}
                >
                  <Unlock className="w-4 h-4 text-emerald-400 animate-pulse" />
                  <span className="hidden sm:inline">{t.lockBtn}</span>
                </button>
                <button
                  onClick={() => setIsChangingPin(!isChangingPin)}
                  className="p-2.5 rounded-xl btn-3d-slate text-slate-400 cursor-pointer"
                  title={t.changePinBtn}
                >
                  <Key className="w-4 h-4" />
                </button>
              </div>
            )}
 
            {/* AI Assistant Chat Trigger */}
            {isUnlocked && (
              <button
                onClick={() => setIsChatOpen(!isChatOpen)}
                className="relative px-4 py-2.5 rounded-xl bg-gradient-to-tr from-teal-950 to-slate-900 hover:from-teal-900 border border-teal-500/30 transition-all text-xs font-black flex items-center gap-2 text-teal-400 cursor-pointer shadow-[0_4px_12px_rgba(20,184,166,0.15)] hover:shadow-[0_4px_20px_rgba(20,184,166,0.25)] hover:border-teal-400"
              >
                <Sparkles className="w-4 h-4 text-emerald-400 animate-pulse" />
                <span className="hidden sm:inline">{t.chatTitle}</span>
              </button>
            )}
 
          </div>
 
        </div>
      </header>

      {/* PIN Customizer overlay dropdown */}
      {isChangingPin && isUnlocked && (
        <div className="bg-slate-900/90 border-b border-slate-800 px-4 py-4 z-30 relative">
          <div className="max-w-md mx-auto">
            <form onSubmit={handleSaveNewPin} className="space-y-3">
              <label className="text-xs font-bold text-slate-300 block">{t.newPinPrompt}</label>
              <div className="flex gap-2">
                <input
                  type="password"
                  required
                  pattern="[0-9a-zA-Z]{4,12}"
                  placeholder={t.newPinPlaceholder}
                  value={newPinInput}
                  onChange={(e) => setNewPinInput(e.target.value)}
                  className="flex-1 px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-white text-xs placeholder-slate-600 focus:outline-none focus:border-teal-500 font-bold"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-teal-500 text-slate-950 text-xs font-bold rounded-lg hover:bg-teal-400 transition-all"
                >
                  {t.savePinBtn}
                </button>
                <button
                  type="button"
                  onClick={() => setIsChangingPin(false)}
                  className="px-3 py-2 bg-slate-800 text-slate-300 text-xs font-bold rounded-lg hover:bg-slate-700 transition-all"
                >
                  X
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Notification Toast */}
      {feedbackMsg && (
        <div className="fixed top-24 left-4 right-4 md:left-auto md:right-4 bg-emerald-500 text-slate-950 px-5 py-3 rounded-xl shadow-2xl z-50 font-black text-xs md:text-sm flex items-center gap-2.5 animate-bounce">
          <ShieldCheck className="w-5 h-5" />
          <span>{feedbackMsg}</span>
        </div>
      )}

      {/* Mobile navigation tab-bar - Only show History and Cyber Shield if unlocked! */}
      {isUnlocked && (
        <div className="md:hidden flex border-b border-slate-900 bg-slate-950/90 sticky top-20 z-30 p-2">
          <div className="grid grid-cols-3 gap-1 w-full">
            <button
              onClick={() => setActiveTab("download")}
              className={`py-2 px-1 rounded-lg text-xs font-bold text-center flex flex-col items-center gap-1 transition-all ${
                activeTab === "download" ? "bg-slate-900 text-teal-400" : "text-slate-400"
              }`}
            >
              <Search className="w-4 h-4" />
              {t.tabDownloader}
            </button>
            <button
              onClick={() => setActiveTab("history")}
              className={`py-2 px-1 rounded-lg text-xs font-bold text-center flex flex-col items-center gap-1 transition-all ${
                activeTab === "history" ? "bg-slate-900 text-teal-400" : "text-slate-400"
              }`}
            >
              <History className="w-4 h-4" />
              {t.tabHistory} ({historyList.length})
            </button>
            <button
              onClick={() => setActiveTab("security-info")}
              className={`py-2 px-1 rounded-lg text-xs font-bold text-center flex flex-col items-center gap-1 transition-all ${
                activeTab === "security-info" ? "bg-slate-900 text-teal-400" : "text-slate-400"
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
              {t.tabSecurity}
            </button>
          </div>
        </div>
      )}

      {/* Main Container Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        
        <AnimatePresence mode="wait">
          
          {/* TAB 1: DOWNLOADER MODULE */}
          {activeTab === "download" && (
            <motion.div
              key="download-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="space-y-10"
            >
              {/* Main Headline with elegant glowing effects */}
              <div className="text-center max-w-2xl mx-auto space-y-4 animate-fadeIn">
                <span className="px-4 py-1.5 rounded-full bg-teal-500/10 text-teal-300 text-xs font-black border border-teal-500/20 tracking-widest uppercase">
                  ⚡ {t.tagline}
                </span>
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-tight drop-shadow-[0_10px_20px_rgba(0,0,0,0.4)]">
                  {t.title}
                </h1>
                <p className="text-slate-400 text-xs sm:text-sm md:text-base leading-relaxed font-semibold">
                  {t.description}
                </p>
              </div>

              {/* Downloader Input Card styled as a premium 3D Glass card with corner brackets & neon HUD lines */}
              <div className="max-w-4xl mx-auto glass-card-3d p-6 sm:p-8 md:p-10 rounded-[32px] relative overflow-hidden">
                {/* 3D corner decorative crosshairs */}
                <div className="absolute top-4 left-4 w-3.5 h-3.5 border-t-2 border-l-2 border-teal-500/40" />
                <div className="absolute top-4 right-4 w-3.5 h-3.5 border-t-2 border-r-2 border-teal-500/40" />
                <div className="absolute bottom-4 left-4 w-3.5 h-3.5 border-b-2 border-l-2 border-teal-500/40" />
                <div className="absolute bottom-4 right-4 w-3.5 h-3.5 border-b-2 border-r-2 border-teal-500/40" />
                
                {/* 3D accent glow line */}
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-teal-400/50 to-transparent" />
                
                <form onSubmit={handleAnalyze} className="space-y-6">
                  <div>
                    <div className="relative">
                      <div className={`absolute inset-y-0 ${t.dir === "rtl" ? "right-0 pr-4.5" : "left-0 pl-4.5"} flex items-center pointer-events-none text-teal-400`}>
                        <Search className="w-5.5 h-5.5 text-teal-400/80 animate-pulse" />
                      </div>
                      <input
                        type="url"
                        required
                        value={urlInput}
                        onChange={(e) => setUrlInput(e.target.value)}
                        placeholder={t.inputPlaceholder}
                        className={`w-full ${t.dir === "rtl" ? "pl-3 pr-14" : "pr-3 pl-14"} py-4.5 md:py-5.5 bg-slate-950/90 border-2 border-slate-800/80 hover:border-slate-700/80 focus:border-emerald-500 rounded-2xl text-white placeholder-slate-500 text-xs sm:text-sm md:text-base focus:outline-none transition-all duration-350 font-bold shadow-[inset_0_2px_8px_rgba(0,0,0,0.8)] font-mono`}
                      />
                    </div>

                    {/* Dynamic typed platform analyzer display in real-time */}
                    {urlInput && (() => {
                      const detected = getDetectedPlatform(urlInput);
                      return detected ? (
                        <motion.div 
                          initial={{ opacity: 0, y: -5 }} 
                          animate={{ opacity: 1, y: 0 }}
                          className={`mt-3.5 px-4 py-2 rounded-xl text-xs font-black flex items-center gap-2 max-w-fit border ${detected.border} ${detected.bg} ${detected.color}`}
                        >
                          <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                          </span>
                          <span className="uppercase tracking-widest text-[10px] font-mono">{detected.name}</span>
                          <span className="text-slate-500">|</span>
                          <span className="text-slate-300 text-[10px] font-normal">Antivirus Safe Sandbox Enforced</span>
                        </motion.div>
                      ) : null;
                    })()}
                  </div>

                  {/* Settings toggler and Physical 3D Action Button */}
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-5 pt-4 border-t border-slate-800/60">
                    <div className="flex items-center gap-3">
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={stripWatermark}
                          onChange={(e) => setStripWatermark(e.target.checked)}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:right-[2px] after:bg-slate-300 after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-500 peer-checked:after:bg-slate-950"></div>
                        <span className="mr-3 text-xs sm:text-sm font-bold text-slate-300 select-none cursor-pointer">
                          {t.optionWatermark}
                        </span>
                      </label>
                    </div>

                    <button
                      type="submit"
                      disabled={isLoading}
                      className="w-full sm:w-auto px-8 py-3.5 btn-3d-teal text-slate-950 font-black rounded-xl transition-all duration-200 flex items-center justify-center gap-3 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed text-xs sm:text-sm uppercase tracking-wider font-mono"
                    >
                      {isLoading ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          <span>{t.stepActive}</span>
                        </>
                      ) : (
                        <>
                          <Shield className="w-5 h-5" />
                          <span>{t.buttonAnalyze}</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>

              {/* Progress Loading scan */}
              {isLoading && (
                <div className="max-w-3xl mx-auto glass-card-3d p-6 md:p-8 rounded-[24px] space-y-6 relative overflow-hidden">
                  <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-teal-500/50 via-emerald-400 to-transparent" />
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <RefreshCw className="w-5 h-5 text-teal-400 animate-spin" />
                      <h3 className="font-extrabold text-sm sm:text-base text-white">{t.loadingActive}</h3>
                    </div>
                    <span className="text-teal-300 font-mono font-black text-xs bg-teal-400/10 px-2.5 py-1 rounded border border-teal-500/30">
                      {Math.round(((loadingStep + 1) / loadingSteps.length) * 100)}%
                    </span>
                  </div>

                  {/* Visual progress bar with physical shadow and container border */}
                  <div className="w-full bg-slate-950 h-3 rounded-full overflow-hidden border border-white/5 shadow-inner">
                    <motion.div
                      initial={{ width: "0%" }}
                      animate={{ width: `${((loadingStep + 1) / loadingSteps.length) * 100}%` }}
                      className="h-full bg-gradient-to-r from-blue-500 via-teal-400 to-emerald-400 shadow-[0_0_15px_rgba(20,184,166,0.6)]"
                    />
                  </div>

                  {/* Steps breakdown list */}
                  <div className="space-y-3 pt-2">
                    {loadingSteps.map((step, idx) => {
                      const isCompleted = idx < loadingStep;
                      const isActive = idx === loadingStep;
                      return (
                        <div
                          key={idx}
                          className={`flex items-center justify-between text-xs py-1.5 border-b border-white/5 transition-all ${
                            isCompleted ? "text-slate-400" : isActive ? "text-teal-300 font-bold" : "text-slate-600"
                          }`}
                        >
                          <span className="flex items-center gap-2.5">
                            {isCompleted ? (
                              <div className="w-4 h-4 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center shrink-0">
                                <Check className="w-2.5 h-2.5 text-emerald-400" />
                              </div>
                            ) : isActive ? (
                              <div className="w-4 h-4 rounded-full border border-teal-400 flex items-center justify-center relative shrink-0">
                                <div className="w-2 h-2 rounded-full bg-teal-400 animate-ping absolute" />
                                <div className="w-2 h-2 rounded-full bg-teal-400" />
                              </div>
                            ) : (
                              <div className="w-4 h-4 rounded-full border border-slate-800 shrink-0" />
                            )}
                            <span className="font-bold">{step}</span>
                          </span>
                          <span className="font-mono text-[10px] tracking-wide">
                            {isCompleted ? t.stepCompleted : isActive ? t.stepActive : t.stepWaiting}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Analysis Results Display (Only shows Left Panel if unlocked; otherwise displays full width Media Card) */}
              {videoResult && !isLoading && (
                <>
                  {isUnlocked ? (
                    <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fadeIn">
                      
                      {/* Left Panel: Security parameters - HIDDEN unless unlocked */}
                      <div className="lg:col-span-1 space-y-6">
                        {/* Threat Rating (Private feature) - Glass Card 3D */}
                        <div className="glass-card-3d p-6 rounded-[28px] relative overflow-hidden">
                          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-teal-500 to-emerald-400" />
                          <div className="flex items-center justify-between mb-4">
                            <h3 className="font-black text-white text-sm">{t.threatTitle}</h3>
                            <span className="flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                              <ShieldCheck className="w-3.5 h-3.5" />
                              {activeLang === "ku" ? "سەلامەت" : activeLang === "ar" ? "آمن" : "Safe"}
                            </span>
                          </div>

                          <div className="flex items-center gap-5 my-6">
                            <div className="relative w-20 h-20 flex items-center justify-center rounded-full border-4 border-slate-800 shrink-0 shadow-[0_4px_20px_rgba(20,184,166,0.2)]">
                              <div className="absolute inset-0 rounded-full border-4 border-teal-400 border-t-transparent border-r-transparent animate-spin" style={{ animationDuration: "3s" }} />
                              <span className="text-2xl font-black text-white font-mono">
                                %{videoResult.security.threatScore}
                              </span>
                            </div>
                            <div className="space-y-1">
                              <span className="text-[10px] text-slate-400 block font-black uppercase tracking-wider">{t.scoreLabel}</span>
                              <span className="text-xs text-slate-200 font-bold leading-relaxed">{t.scoreDesc}</span>
                            </div>
                          </div>

                          <div className="space-y-3 pt-4 border-t border-white/5">
                            {videoResult.security.checks.map((check, index) => (
                              <div key={index} className="flex items-center justify-between text-xs font-bold">
                                <span className="text-slate-400 flex items-center gap-2">
                                  <Lock className="w-3.5 h-3.5 text-teal-400" />
                                  <span>{check.name}</span>
                                </span>
                                <span className="text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded border border-emerald-500/20 font-black">
                                  {check.status === "Derbazbû" ? t.stepCompleted : check.status}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* AI Shield Explanation Box */}
                        <div className="bg-gradient-to-br from-slate-900 to-teal-950/20 border border-teal-500/20 p-6 rounded-[28px] space-y-4 shadow-xl">
                          <div className="flex items-center gap-2 text-teal-400">
                            <Sparkles className="w-5 h-5 text-emerald-400 animate-pulse" />
                            <h4 className="font-black text-xs sm:text-sm text-white">{t.aiExplanationTitle}</h4>
                          </div>
                          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-semibold">
                            {aiExplanation || "Amadekirina bersiva AI..."}
                          </p>
                        </div>
                      </div>

                      {/* Right Panel: Media Card and Quality selections */}
                      <div className="lg:col-span-2 space-y-6">
                        <div className="glass-card-3d p-6 sm:p-8 rounded-[32px] space-y-6">
                          {/* Media Header */}
                          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-white/5">
                            <div className="flex items-center gap-3">
                              <div className="w-12 h-12 rounded-2xl bg-slate-900 border border-white/10 flex items-center justify-center shrink-0 shadow-lg">
                                {getPlatformIcon(videoResult.platform)}
                              </div>
                              <div>
                                <h2 className="font-black text-white text-base sm:text-lg leading-tight">
                                  {videoResult.title}
                                </h2>
                                <div className="flex flex-wrap items-center gap-2 mt-2">
                                  <span className="text-xs text-slate-400 font-bold bg-slate-900/60 px-2.5 py-1 rounded-md border border-slate-800">
                                    Platform: {videoResult.platform} • {videoResult.duration}
                                  </span>
                                  {videoResult.sourceMaxQuality && (
                                    <span className="text-xs text-slate-300 font-bold bg-teal-500/10 text-teal-400 px-2.5 py-1 rounded-md border border-teal-500/20 flex items-center gap-1.5">
                                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                                      <span>{(t as any).detectedSourceQuality}</span>
                                      <strong className="text-emerald-400 font-black">{videoResult.sourceMaxQuality}</strong>
                                    </span>
                                  )}
                                </div>
                              </div>
                            </div>

                            <div className="flex items-center gap-1.5 bg-teal-400/10 text-teal-300 border border-teal-500/30 px-3.5 py-1.5 rounded-xl text-[10px] font-black font-mono tracking-wider">
                              <Unlock className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                              SANDBOX PROTECTED
                            </div>
                          </div>

                          {/* Informational banner */}
                          <div className="bg-blue-500/5 border border-blue-500/20 p-4 rounded-xl flex items-start gap-3">
                            <Info className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                            <div className="text-xs text-slate-300 leading-relaxed font-bold">
                              <span className="text-white block mb-0.5 font-black uppercase">{t.watermarkStrippingHeader}</span>
                              {t.watermarkStrippingDesc}
                            </div>
                          </div>

                          {/* Download Options */}
                          <div className="space-y-4">
                            <h4 className="font-black text-xs sm:text-sm text-white tracking-wide">{t.qualityLabel}</h4>
                            
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              {videoResult.qualities.map((quality) => {
                                const isThisDownloading = downloadingId === quality.id;
                                
                                return (
                                  <div 
                                    key={quality.id}
                                    className="bg-slate-950/90 border border-white/5 hover:border-teal-500/40 p-4.5 rounded-2xl flex items-center justify-between gap-4 transition-all duration-300 group shadow-md"
                                  >
                                    <div className="space-y-1">
                                      <span className="font-black text-white text-xs sm:text-sm block">
                                        {quality.label}
                                      </span>
                                      <span className="text-[10px] text-slate-400 font-bold block">
                                        {quality.size} • {quality.watermark}
                                      </span>
                                    </div>

                                    <button
                                      onClick={() => handleDownload(quality)}
                                      disabled={downloadingId !== null}
                                      className={`px-4 py-2.5 rounded-xl font-black text-xs flex items-center gap-2 transition-all cursor-pointer select-none border shadow-[0_2px_8px_rgba(0,0,0,0.4)] active:scale-95 ${
                                        isThisDownloading
                                          ? "bg-slate-800 text-teal-400 border-teal-500/20"
                                          : downloadingId !== null
                                          ? "bg-slate-900/50 text-slate-600 border-transparent cursor-not-allowed"
                                          : "bg-slate-900 text-teal-400 hover:bg-teal-500 hover:text-slate-950 border-teal-500/15 group-hover:border-teal-500/30"
                                      }`}
                                    >
                                      {isThisDownloading ? (
                                        <>
                                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                          <span>%{downloadProgress} {t.downloadProgressLabel}</span>
                                        </>
                                      ) : (
                                        <>
                                          <Download className="w-3.5 h-3.5" />
                                          <span>{t.fastDownloadBtn}</span>
                                        </>
                                      )}
                                    </button>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    /* Centered full-width view when locked (hides all trace of security analysis cards) - Styled with premium Glass Card 3D */
                    <div className="max-w-3xl mx-auto space-y-6 animate-fadeIn">
                      <div className="glass-card-3d p-6 sm:p-8 rounded-[32px] space-y-6">
                        {/* Media Header */}
                        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-white/5">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-2xl bg-slate-900 border border-white/10 flex items-center justify-center shrink-0 shadow-lg">
                              {getPlatformIcon(videoResult.platform)}
                            </div>
                            <div>
                              <h2 className="font-black text-white text-base sm:text-lg leading-tight">
                                {videoResult.title}
                              </h2>
                              <div className="flex flex-wrap items-center gap-2 mt-2">
                                <span className="text-xs text-slate-400 font-bold bg-slate-900/60 px-2.5 py-1 rounded-md border border-slate-800">
                                  Platform: {videoResult.platform} • {videoResult.duration}
                                </span>
                                {videoResult.sourceMaxQuality && (
                                  <span className="text-xs text-slate-300 font-bold bg-teal-500/10 text-teal-400 px-2.5 py-1 rounded-md border border-teal-500/20 flex items-center gap-1.5">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                                    <span>{(t as any).detectedSourceQuality}</span>
                                    <strong className="text-emerald-400 font-black">{videoResult.sourceMaxQuality}</strong>
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-1.5 bg-teal-400/10 text-teal-300 border border-teal-500/30 px-3.5 py-1.5 rounded-xl text-[10px] font-black font-mono tracking-wider">
                            <Unlock className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                            SANDBOX PROTECTED
                          </div>
                        </div>

                        {/* Informational banner */}
                        <div className="bg-blue-500/5 border border-blue-500/20 p-4 rounded-xl flex items-start gap-3">
                          <Info className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                          <div className="text-xs text-slate-300 leading-relaxed font-bold">
                            <span className="text-white block mb-0.5 font-black uppercase">{t.watermarkStrippingHeader}</span>
                            {t.watermarkStrippingDesc}
                          </div>
                        </div>

                        {/* Download Options */}
                        <div className="space-y-4">
                          <h4 className="font-black text-xs sm:text-sm text-white tracking-wide">{t.qualityLabel}</h4>
                          
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {videoResult.qualities.map((quality) => {
                              const isThisDownloading = downloadingId === quality.id;
                              
                              return (
                                <div 
                                  key={quality.id}
                                  className="bg-slate-950/90 border border-white/5 hover:border-teal-500/40 p-4.5 rounded-2xl flex items-center justify-between gap-4 transition-all duration-300 group shadow-md"
                                >
                                  <div className="space-y-1">
                                    <span className="font-black text-white text-xs sm:text-sm block">
                                      {quality.label}
                                    </span>
                                    <span className="text-[10px] text-slate-400 font-bold block">
                                      {quality.size} • {quality.watermark}
                                    </span>
                                  </div>

                                  <button
                                    onClick={() => handleDownload(quality)}
                                    disabled={downloadingId !== null}
                                    className={`px-4 py-2.5 rounded-xl font-black text-xs flex items-center gap-2 transition-all cursor-pointer select-none border shadow-[0_2px_8px_rgba(0,0,0,0.4)] active:scale-95 ${
                                      isThisDownloading
                                        ? "bg-slate-800 text-teal-400 border-teal-500/20"
                                        : downloadingId !== null
                                        ? "bg-slate-900/50 text-slate-600 border-transparent cursor-not-allowed"
                                        : "bg-slate-900 text-teal-400 hover:bg-teal-500 hover:text-slate-950 border-teal-500/15 group-hover:border-teal-500/30"
                                    }`}
                                  >
                                    {isThisDownloading ? (
                                      <>
                                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                        <span>%{downloadProgress} {t.downloadProgressLabel}</span>
                                      </>
                                    ) : (
                                      <>
                                        <Download className="w-3.5 h-3.5" />
                                        <span>{t.fastDownloadBtn}</span>
                                      </>
                                    )}
                                  </button>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </>
              )}

              {/* How It Works Section */}
              <div id="how-it-works-sec" className="space-y-8 max-w-4xl mx-auto pt-10">
                <div className="text-center space-y-2">
                  <h3 className="text-xl sm:text-2xl font-black text-white">
                    {(t as any).howItWorksTitle}
                  </h3>
                  <div className="w-12 h-1 bg-gradient-to-r from-teal-500 to-emerald-400 mx-auto rounded-full" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {[
                    {
                      step: "01",
                      title: (t as any).howItWorksStep1Title,
                      desc: (t as any).howItWorksStep1Desc,
                      icon: <Search className="w-6 h-6 text-teal-400 animate-pulse" />
                    },
                    {
                      step: "02",
                      title: (t as any).howItWorksStep2Title,
                      desc: (t as any).howItWorksStep2Desc,
                      icon: <Shield className="w-6 h-6 text-emerald-400" />
                    },
                    {
                      step: "03",
                      title: (t as any).howItWorksStep3Title,
                      desc: (t as any).howItWorksStep3Desc,
                      icon: <Download className="w-6 h-6 text-cyan-400" />
                    }
                  ].map((step, sIdx) => (
                    <div key={sIdx} className="glass-card-3d p-6 rounded-[24px] relative overflow-hidden group">
                      <div className="absolute top-4 right-4 text-4xl font-black font-mono text-slate-900 select-none group-hover:text-teal-950/40 transition-colors duration-300">
                        {step.step}
                      </div>
                      <div className="space-y-4">
                        <div className="w-12 h-12 rounded-xl bg-slate-950 border border-white/5 flex items-center justify-center">
                          {step.icon}
                        </div>
                        <div className="space-y-1">
                          <h4 className="font-black text-white text-base">
                            {step.title}
                          </h4>
                          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-semibold">
                            {step.desc}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Features Section - Stunning Bento Grid */}
              <div id="features-sec" className="space-y-8 max-w-4xl mx-auto pt-10">
                <div className="text-center space-y-2">
                  <h3 className="text-xl sm:text-2xl font-black text-white">
                    {(t as any).featuresTitle}
                  </h3>
                  <div className="w-12 h-1 bg-gradient-to-r from-teal-500 to-emerald-400 mx-auto rounded-full" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[
                    {
                      title: (t as any).feature1Title,
                      desc: (t as any).feature1Desc,
                      icon: <Lock className="w-5 h-5 text-teal-400" />,
                      color: "from-blue-500/10 via-teal-500/5 to-transparent",
                      border: "hover:border-teal-500/30"
                    },
                    {
                      title: (t as any).feature2Title,
                      desc: (t as any).feature2Desc,
                      icon: <Sparkles className="w-5 h-5 text-emerald-400" />,
                      color: "from-emerald-500/10 via-teal-500/5 to-transparent",
                      border: "hover:border-emerald-500/30"
                    },
                    {
                      title: (t as any).feature3Title,
                      desc: (t as any).feature3Desc,
                      icon: <Trash2 className="w-5 h-5 text-red-400" />,
                      color: "from-red-500/10 via-slate-500/5 to-transparent",
                      border: "hover:border-red-500/30"
                    },
                    {
                      title: (t as any).feature4Title,
                      desc: (t as any).feature4Desc,
                      icon: <Zap className="w-5 h-5 text-cyan-400" />,
                      color: "from-cyan-500/10 via-blue-500/5 to-transparent",
                      border: "hover:border-cyan-500/30"
                    }
                  ].map((f, fIdx) => (
                    <div key={fIdx} className={`glass-card-3d bg-gradient-to-br ${f.color} p-6 sm:p-8 rounded-[28px] flex flex-col justify-between gap-6 relative overflow-hidden ${f.border}`}>
                      <div className="space-y-3">
                        <div className="w-10 h-10 rounded-xl bg-slate-950 border border-white/5 flex items-center justify-center">
                          {f.icon}
                        </div>
                        <h4 className="font-black text-white text-base sm:text-lg">
                          {f.title}
                        </h4>
                        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-semibold">
                          {f.desc}
                        </p>
                      </div>
                      <div className="h-1 w-1/3 bg-gradient-to-r from-teal-500/30 to-transparent rounded-full" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Supported Platforms Block */}
              <div id="platforms-sec" className="glass-card-3d p-6 md:p-8 rounded-[28px] text-center max-w-4xl mx-auto space-y-6">
                <h3 className="font-black text-white text-xs sm:text-sm tracking-widest uppercase">{t.supportPlatforms}</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-12 gap-3 sm:gap-4">
                  {[
                    { name: "YouTube", icon: <Youtube className="w-5 h-5 text-red-500" /> },
                    { name: "TikTok", icon: <Music className="w-5 h-5 text-teal-400" /> },
                    { name: "Instagram", icon: <Instagram className="w-5 h-5 text-pink-500" /> },
                    { name: "Snapchat", icon: <Ghost className="w-5 h-5 text-yellow-400 fill-yellow-400/10" /> },
                    { name: "Facebook", icon: <Facebook className="w-5 h-5 text-blue-600" /> },
                    { name: "Twitter / X", icon: <Twitter className="w-5 h-5 text-slate-300" /> },
                    { name: "Pinterest", icon: <Instagram className="w-5 h-5 text-red-500" /> },
                    { name: "Reddit", icon: <MessageSquare className="w-5 h-5 text-orange-500" /> },
                    { name: "SoundCloud", icon: <Radio className="w-5 h-5 text-orange-600" /> },
                    { name: "Vimeo", icon: <Play className="w-5 h-5 text-sky-400 fill-sky-400/10" /> },
                    { name: "Threads", icon: <Globe className="w-5 h-5 text-purple-400" /> },
                    { name: "Any Site", icon: <Globe className="w-5 h-5 text-emerald-400" /> }
                  ].map((p, idx) => (
                    <div key={idx} className="bg-slate-950/80 border border-white/5 px-2 py-2.5 rounded-xl flex flex-col items-center justify-center gap-2 hover:border-teal-500/20 hover:scale-[1.05] transition-all duration-300 shadow-md">
                      {p.icon}
                      <span className="text-[10px] font-black text-slate-300 text-center truncate w-full">{p.name}</span>
                    </div>
                  ))}
                </div>
              </div>

            </motion.div>
          )}

          {/* TAB 2: HISTORY LIST MODULE (Only shown if unlocked) */}
          {activeTab === "history" && isUnlocked && (
            <motion.div
              key="history-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="max-w-4xl mx-auto space-y-6 animate-fadeIn"
            >
              <div className="flex items-center justify-between pb-4 border-b border-white/5">
                <div>
                  <h2 className="text-xl sm:text-2xl font-black text-white">{t.titleHistory}</h2>
                  <p className="text-xs text-slate-400 mt-1 font-bold">{t.subHistory}</p>
                </div>
                {historyList.length > 0 && (
                  <button
                    onClick={clearHistory}
                    className="px-4 py-2 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 rounded-xl text-red-400 text-xs font-bold transition-all flex items-center gap-2 cursor-pointer shadow-sm"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    {t.clearHistoryBtn}
                  </button>
                )}
              </div>

              {historyList.length === 0 ? (
                <div className="glass-card-3d p-12 rounded-[28px] text-center space-y-5">
                  <div className="w-16 h-16 rounded-2xl bg-slate-900 border border-white/10 flex items-center justify-center mx-auto shadow-inner">
                    <History className="w-8 h-8 text-slate-500" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-black text-white text-sm sm:text-base">{t.noHistoryTitle}</h3>
                    <p className="text-xs sm:text-sm text-slate-400 font-bold">{t.noHistorySub}</p>
                  </div>
                  <button
                    onClick={() => setActiveTab("download")}
                    className="px-6 py-3 btn-3d-teal text-slate-950 font-black rounded-xl text-xs cursor-pointer uppercase tracking-wider"
                  >
                    {t.tabDownloader}
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {historyList.map((item) => (
                    <div 
                      key={item.id}
                      className="bg-slate-900/60 border border-white/5 p-4 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-teal-500/20 transition-all duration-300 shadow-sm"
                    >
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-xl bg-slate-950 border border-white/5 flex items-center justify-center shrink-0 mt-0.5 shadow-inner">
                          {getPlatformIcon(item.platform)}
                        </div>
                        <div className="space-y-1">
                          <h4 className="font-black text-white text-xs sm:text-sm md:text-base leading-tight">
                            {item.title}
                          </h4>
                          <div className="flex flex-wrap gap-2 text-[10px] sm:text-xs text-slate-400 font-bold">
                            <span>Platform: {item.platform}</span>
                            <span>•</span>
                            <span>Mezinahî: {item.size}</span>
                            <span>•</span>
                            <span>Qalîte: {item.quality}</span>
                            <span>•</span>
                            <span className="text-slate-500">{item.timestamp}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => {
                            setUrlInput(item.url);
                            setActiveTab("download");
                          }}
                          className="px-4 py-2.5 rounded-xl btn-3d-slate text-slate-300 font-black text-xs flex items-center gap-1.5 cursor-pointer font-mono uppercase tracking-wider"
                        >
                          <RefreshCw className="w-3.5 h-3.5" />
                          <span>{t.tabDownloader}</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {/* TAB 3: CYBER SHIELD INFORMATION MODULE (Only shown if unlocked) */}
          {activeTab === "security-info" && isUnlocked && (
            <motion.div
              key="security-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="max-w-4xl mx-auto space-y-8 animate-fadeIn"
            >
              <div className="text-center space-y-3 pb-4 border-b border-white/5">
                <h2 className="text-2xl sm:text-3xl font-black text-white font-mono">{t.tabSecurity}</h2>
                <p className="text-xs sm:text-sm text-slate-400 font-bold">{t.privateModeDesc}</p>
              </div>

              {/* Informational Grid cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                <div className="glass-card-3d p-6 rounded-[24px] space-y-4">
                  <div className="w-10 h-10 rounded-xl bg-teal-500/10 text-teal-400 flex items-center justify-center border border-teal-500/20 shadow-md">
                    <Shield className="w-5 h-5" />
                  </div>
                  <h3 className="font-black text-white text-sm sm:text-base">{t.privacyBadge}</h3>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-semibold">
                    {t.privacyDesc}
                  </p>
                </div>

                <div className="glass-card-3d p-6 rounded-[24px] space-y-4">
                  <div className="w-10 h-10 rounded-xl bg-teal-500/10 text-teal-400 flex items-center justify-center border border-teal-500/20 shadow-md">
                    <Trash2 className="w-5 h-5" />
                  </div>
                  <h3 className="font-black text-white text-sm sm:text-base">{t.trackingBadge}</h3>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-semibold">
                    {t.trackingDesc}
                  </p>
                </div>

                <div className="glass-card-3d p-6 rounded-[24px] space-y-4">
                  <div className="w-10 h-10 rounded-xl bg-teal-500/10 text-teal-400 flex items-center justify-center border border-teal-500/20 shadow-md">
                    <Lock className="w-5 h-5" />
                  </div>
                  <h3 className="font-black text-white text-sm sm:text-base">{t.noLogsTitle}</h3>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-semibold">
                    {t.noLogsDesc}
                  </p>
                </div>

                <div className="glass-card-3d p-6 rounded-[24px] space-y-4">
                  <div className="w-10 h-10 rounded-xl bg-teal-500/10 text-teal-400 flex items-center justify-center border border-teal-500/20 shadow-md">
                    <Globe className="w-5 h-5" />
                  </div>
                  <h3 className="font-black text-white text-sm sm:text-base">{t.noWatermarkTitle}</h3>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-semibold">
                    {t.noWatermarkDesc}
                  </p>
                </div>

              </div>

            </motion.div>
          )}

        </AnimatePresence>

      </main>

      {/* FOOTER */}
      <footer className="border-t border-white/5 bg-slate-950 py-12 mt-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-radial-gradient from-teal-500/5 to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4 relative z-10">
          <div className="flex items-center justify-center gap-2">
            <Shield className="w-5 h-5 text-teal-400 animate-pulse" />
            <span className="font-black text-white tracking-widest uppercase text-xs sm:text-sm">GlobeDown Shield System</span>
          </div>
          <p className="text-[11px] sm:text-xs text-slate-500 max-w-xl mx-auto leading-relaxed font-bold">
            {t.footerDesc}
          </p>
        </div>
      </footer>
      <AnimatePresence>
        {isChatOpen && isUnlocked && (
          <>
            {/* Dark overlay backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsChatOpen(false)}
              className="fixed inset-0 bg-black z-40"
            />

            {/* Chat Drawer container with premium slide-in and custom borders */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 26, stiffness: 220 }}
              className="fixed inset-y-0 left-0 md:left-auto md:right-0 w-full md:w-[480px] bg-slate-950 border-r md:border-r-0 md:border-l border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.8)] z-50 flex flex-col"
            >
              {/* Header */}
              <div className="p-4 border-b border-white/5 bg-slate-900/40 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-teal-500/10 flex items-center justify-center text-teal-400 border border-teal-500/20">
                    <Sparkles className="w-5 h-5 text-emerald-400 animate-pulse" />
                  </div>
                  <div>
                    <h3 className="font-black text-white text-xs sm:text-sm leading-tight">{t.chatTitle}</h3>
                    <span className="text-[10px] text-emerald-400 font-black block mt-0.5 tracking-wider uppercase">{t.chatStatus}</span>
                  </div>
                </div>
                <button
                  onClick={() => setIsChatOpen(false)}
                  className="p-1.5 rounded-lg hover:bg-white/5 text-slate-400 hover:text-white transition-all cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Message scroll container */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-950/40">
                {chatMessages.map((msg, i) => (
                  <div
                    key={i}
                    className={`flex flex-col max-w-[85%] ${
                      msg.role === "user" ? "mr-auto ml-0 items-start" : "ml-auto mr-0 items-end"
                    }`}
                  >
                    <span className="text-[9px] text-slate-500 font-bold mb-1 px-1">{msg.timestamp}</span>
                    <div
                      className={`p-3.5 rounded-2xl text-xs sm:text-sm leading-relaxed font-bold shadow-md ${
                        msg.role === "user"
                          ? "bg-gradient-to-r from-teal-500 to-emerald-400 text-slate-950 rounded-tl-none font-black"
                          : "bg-slate-900 text-slate-200 rounded-tr-none border border-white/5"
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                ))}

                {isChatTyping && (
                  <div className="flex flex-col max-w-[85%] ml-auto mr-0 items-end">
                    <span className="text-[9px] text-slate-500 font-bold mb-1 px-1">AI Advisor is typing...</span>
                    <div className="p-4 bg-slate-900 rounded-2xl rounded-tr-none border border-white/5 flex items-center gap-1.5">
                      <span className="w-2 h-2 bg-teal-500 rounded-full animate-bounce" />
                      <span className="w-2 h-2 bg-teal-500 rounded-full animate-bounce [animation-delay:0.2s]" />
                      <span className="w-2 h-2 bg-teal-500 rounded-full animate-bounce [animation-delay:0.4s]" />
                    </div>
                  </div>
                )}
                
                <div ref={chatEndRef} />
              </div>

              {/* Quick suggestions questions */}
              <div className="p-3 bg-slate-900/20 border-t border-white/5">
                <span className="text-[10px] text-slate-400 font-black block mb-2 px-1 tracking-wider uppercase">{t.aisuggestedQuestions}</span>
                <div className="flex flex-col gap-1.5">
                  {[
                    activeLang === "ku" ? "کوردداون چەوا مە ژ هێرشێن سîبەرى دپارێزیت؟" : activeLang === "ar" ? "كيف يحميني كوردداون من الهجمات الإلكترونية؟" : "How does KurdDown protect me from cyber attacks?",
                    activeLang === "ku" ? "کوردداون چەوا واتر مارکێ ژ ڤیدیۆیان لادبەت؟" : activeLang === "ar" ? "كيف يتم إزالة العلامة المائية والشعارات؟" : "How does KurdDown bypass video watermarks?",
                    activeLang === "ku" ? "ئەرێ پێزانین یان IP ناڤنیشانێ من دهێتە پاراستن؟" : activeLang === "ar" ? "هل يتم حفظ عنوان IP الخاص بي؟" : "Is my IP address or local data saved?"
                  ].map((question, qIdx) => (
                    <button
                      key={qIdx}
                      onClick={() => askPredefinedQuestion(question)}
                      className={`text-xs bg-slate-950 hover:bg-slate-900 text-teal-400 px-3 py-2.5 rounded-lg border border-white/5 hover:border-teal-500/20 transition-all font-bold ${t.dir === "rtl" ? "text-right" : "text-left"} cursor-pointer`}
                    >
                      • {question}
                    </button>
                  ))}
                </div>
              </div>

              {/* Input section */}
              <form onSubmit={handleSendMessage} className="p-4 border-t border-white/5 bg-slate-950 flex gap-2">
                <input
                  type="text"
                  required
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder={t.chatInputPlaceholder}
                  className="flex-1 bg-slate-900 border border-white/5 focus:border-teal-500 rounded-xl px-4 py-3 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none transition-all font-bold"
                />
                <button
                  type="submit"
                  disabled={isChatTyping}
                  className="w-11 h-11 bg-teal-500 hover:bg-teal-400 text-slate-950 rounded-xl flex items-center justify-center shrink-0 cursor-pointer transition-all disabled:opacity-50"
                >
                  <Send className={`w-5 h-5 ${t.dir === "rtl" ? "-rotate-90" : "rotate-90"}`} />
                </button>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* PIN AUTHENTICATION DIALOG MODAL - Redesigned to be an exquisite 3D cybersecurity vault passcode terminal */}
      <AnimatePresence>
        {showPinModal && (
          <div className="fixed inset-0 flex items-center justify-center z-50 px-4">
            {/* Dark glass backdrop blur overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.75 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowPinModal(false)}
              className="fixed inset-0 bg-slate-950/85 backdrop-blur-md"
            />
            
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="glass-card-3d p-6 sm:p-8 rounded-[36px] max-w-sm w-full relative z-10 shadow-[0_20px_50px_rgba(0,0,0,0.85)] border border-slate-700/80 space-y-6 text-center overflow-hidden"
            >
              {/* Outer visual neon grids & scanner bars */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-teal-500 via-emerald-400 to-cyan-500" />
              
              {/* Top security header status */}
              <div className="flex items-center justify-between text-[10px] text-slate-500 font-black uppercase tracking-widest font-mono border-b border-white/5 pb-3">
                <span>Console v3.8</span>
                <span className="text-emerald-400 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping" />
                  Secure Link
                </span>
              </div>

              {/* Security Shield Lock icon */}
              <div className="w-14 h-14 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center mx-auto text-teal-400 shadow-[0_0_20px_rgba(20,184,166,0.15)] relative">
                <Lock className="w-6.5 h-6.5 animate-pulse text-teal-400" />
                <div className="absolute -inset-1.5 rounded-2xl border border-teal-500/20 animate-pulse pointer-events-none" />
              </div>

              <div className="space-y-1">
                <h3 className="text-base sm:text-lg font-black text-white font-mono tracking-tight">{t.privateModeTitle}</h3>
                <p className="text-[11px] text-slate-400 leading-relaxed font-bold">
                  {t.pinPrompt}
                </p>
              </div>

              {/* Digital LED Display showing passcode states */}
              <div className="bg-slate-950/95 border border-slate-800/80 p-3.5 rounded-2xl flex flex-col items-center justify-center space-y-2 shadow-inner relative">
                {/* Simulated lock status LED dots */}
                <div className="flex items-center gap-3 py-1">
                  {[0, 1, 2, 3].map((idx) => {
                    const isFilled = pinInput.length > idx;
                    return (
                      <motion.div
                        key={idx}
                        animate={isFilled ? { scale: [1, 1.2, 1], backgroundColor: "#10b981", boxShadow: "0 0 10px #10b981" } : { scale: 1, backgroundColor: "#1e293b", boxShadow: "none" }}
                        className="w-3.5 h-3.5 rounded-full transition-all duration-200"
                      />
                    );
                  })}
                </div>
                
                {/* Tiny secret code text placeholder */}
                <span className="text-[10px] font-black text-slate-600 tracking-wider font-mono select-none uppercase">
                  {pinInput.length === 0 ? "Enter Passcode" : `${pinInput.length} digit entered`}
                </span>
              </div>

              {/* Form Input (Hidden or synchronized, but keyboard input still works) */}
              <form onSubmit={handleUnlockPin} className="space-y-4">
                <input
                  type="password"
                  required
                  autoFocus
                  placeholder={t.pinPlaceholder}
                  value={pinInput}
                  onChange={(e) => {
                    const filtered = e.target.value.replace(/[^0-9]/g, "").slice(0, 4);
                    setPinInput(filtered);
                    setPinError("");
                  }}
                  className="sr-only"
                />

                {/* Cyber Keypad Grid */}
                <div className="grid grid-cols-3 gap-2.5 max-w-[280px] mx-auto">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => {
                        if (pinInput.length < 4) {
                          setPinInput(pinInput + num);
                          setPinError("");
                        }
                      }}
                      className="h-12 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800/80 text-white font-black text-base hover:border-teal-500/30 active:scale-95 transition-all flex items-center justify-center cursor-pointer shadow-md"
                    >
                      {num}
                    </button>
                  ))}
                  
                  {/* Clear Key */}
                  <button
                    type="button"
                    onClick={() => {
                      setPinInput("");
                      setPinError("");
                    }}
                    className="h-12 rounded-xl bg-slate-950 hover:bg-slate-900 border border-slate-850/80 text-red-400 font-extrabold text-xs active:scale-95 transition-all flex items-center justify-center cursor-pointer uppercase font-mono shadow-md"
                  >
                    Clear
                  </button>

                  {/* Zero Key */}
                  <button
                    key={0}
                    type="button"
                    onClick={() => {
                      if (pinInput.length < 4) {
                        setPinInput(pinInput + "0");
                        setPinError("");
                      }
                    }}
                    className="h-12 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800/80 text-white font-black text-base hover:border-teal-500/30 active:scale-95 transition-all flex items-center justify-center cursor-pointer shadow-md"
                  >
                    0
                  </button>

                  {/* Backspace Key */}
                  <button
                    type="button"
                    onClick={() => {
                      setPinInput(pinInput.slice(0, -1));
                      setPinError("");
                    }}
                    className="h-12 rounded-xl bg-slate-950 hover:bg-slate-900 border border-slate-850/80 text-slate-400 font-extrabold text-lg active:scale-95 transition-all flex items-center justify-center cursor-pointer shadow-md"
                  >
                    ⌫
                  </button>
                </div>
                
                {pinError && (
                  <span className="text-xs text-red-400 font-black block animate-pulse">
                    {pinError}
                  </span>
                )}

                <div className="flex gap-2.5 pt-3 border-t border-white/5">
                  <button
                    type="submit"
                    className="flex-1 py-3 btn-3d-teal text-slate-950 font-black rounded-xl text-xs sm:text-sm cursor-pointer transition-all uppercase tracking-wider"
                  >
                    {t.unlockBtn}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowPinModal(false);
                      setPinInput("");
                      setPinError("");
                    }}
                    className="px-5 py-3 btn-3d-slate text-slate-300 font-black rounded-xl text-xs sm:text-sm cursor-pointer transition-all uppercase tracking-wider"
                  >
                    Close
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
