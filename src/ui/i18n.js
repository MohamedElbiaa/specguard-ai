/**
 * SpecGuard AI — Bilingual i18n Dictionary (Multi-Faculty Graduation Project Auditor)
 */

const STORAGE_KEY = 'specguard_ai_lang';

export const DICTIONARY = {
  en: {
    brandTitle: 'SpecGuard AI',
    brandSub: 'Universal Graduation Project Readiness Auditor — Engineering, Tech-Ed, CS/AI & Institutes',
    loadSample: 'Load Track Sample',
    exportJson: 'Export JSON',
    printDossier: 'Print Dossier (PDF)',
    langSwitch: 'العربية',
    trackLabel: 'Faculty / Project Track:',
    track_tech_ed: 'Technology & Education / Technical Institutes',
    track_engineering: 'Faculty of Engineering (Electrical / Mech / Civil)',
    track_cs_ai: 'Computers, Software & AI',
    track_general_research: 'Business, Applied Sciences & Higher Institutes',
    step1Title: 'Approved Proposal / Project Requirements (Specifications)',
    step2Title: 'Actual Execution Summary (Files, Components, Diagrams or Chapters)',
    uploadPrd: 'Upload .md / .txt',
    uploadTree: 'Upload Summary / Files',
    prdPlaceholder: 'Paste your graduation project requirements as bullet (- ) or numbered (1.) items...',
    treePlaceholder: 'Paste your implemented files, hardware components, drawings, lab tests, or thesis chapters...',
    runCheck: 'Run Defense Readiness Audit',
    clearAll: 'Clear Inputs',
    optionalApiLabel: 'Optional Local LLM Key (deterministic engine runs offline):',
    optionalApiPlaceholder: 'Deterministic mode active (optional)',
    kpiReadiness: 'Defense Readiness Score',
    kpiCoverage: 'Requirements Coverage',
    kpiArchGaps: 'Technical & Quality Gaps',
    kpiVerdict: 'Committee Verdict',
    verdict_ready: 'Ready for Defense',
    verdict_conditional: 'Conditional Pass',
    verdict_high_risk: 'High Defense Risk',
    tabMatrix: 'Requirement Coverage Matrix',
    tabGaps: 'Technical, Safety & Quality Gaps',
    tabJury: 'Expected Jury Questions',
    colId: 'ID',
    colRequirement: 'Proposal Requirement',
    colPriority: 'Priority',
    colStatus: 'Status',
    colEvidence: 'Matched Execution Evidence',
    colConfidence: 'Match',
    priority_must: 'Core / Must',
    priority_should: 'Standard',
    status_covered: 'Covered',
    status_partial: 'Partial',
    status_missing: 'Missing',
    noEvidence: 'No execution evidence detected',
    noGaps: 'No major technical, safety, or documentation gaps detected.',
    sev_high: 'High Risk',
    sev_medium: 'Medium Risk',
    diff_hard: 'Hard Defense Question',
    diff_medium: 'Standard Defense Question',
    rationaleLabel: 'Why the committee asks this:',
    strategyLabel: 'Recommended Defense Answer Strategy:',
    actionLabel: 'Recommended Fix Before Defense:',
    err_EMPTY_PRD: 'Please enter or upload your project proposal/requirements first.',
    err_NO_REQUIREMENTS_FOUND: 'No structured requirements found. List items using bullets (- ) or numbers (1.).',
    err_EMPTY_PROJECT: 'Please paste or upload your actual execution summary, components, or files.',
    err_GENERIC: 'Audit failed. Please verify both inputs and try again.',
    footerAuthor: 'Engineered by Eng. Mohamed Samir El-Bayaa — Digital Academy',
    footerRepo: 'GitHub Repository'
  },
  ar: {
    brandTitle: 'سبيك جارد — SpecGuard AI',
    brandSub: 'مدقّق جاهزية مشاريع التخرج لجميع الكليات والمعاهد (تكنولوجيا وتعليم • هندسة • حاسبات وAI • معاهد عليا)',
    loadSample: 'تحميل مثال للتخصص',
    exportJson: 'تصدير JSON',
    printDossier: 'طباعة ملف المناقشة (PDF)',
    langSwitch: 'EN',
    trackLabel: 'الكلية / مسار المشروع:',
    track_tech_ed: 'كلية التكنولوجيا والتعليم / المعاهد التكنولوجية',
    track_engineering: 'كلية الهندسة (كهرباء / ميكانيكا / مدني / ميكاترونكس)',
    track_cs_ai: 'كلية الحاسبات والذكاء الاصطناعي والبرمجيات',
    track_general_research: 'كليات التجارة والإدارة والإعلام والمعاهد العليا',
    step1Title: 'خطة ومقترح مشروع التخرج (المتطلبات والمواصفات المعتمدة)',
    step2Title: 'التنفيذ الفعلي (المكونات، الرسومات، الملفات، أو فصول المشروع)',
    uploadPrd: 'رفع ملف .md / .txt',
    uploadTree: 'رفع ملخص / ملفات',
    prdPlaceholder: 'الصق متطلبات وأهداف مشروع التخرج كنقاط (-) أو قائمة مرقّمة (1.) بالعربية أو الإنجليزية...',
    treePlaceholder: 'الصق ما تم تنفيذه فعلياً (المكونات العملية، الرسومات الهندسية، ملفات الكود، الاختبارات، أو فصول التقرير)...',
    runCheck: 'تشغيل فحص جاهزية المناقشة',
    clearAll: 'مسح الحقول',
    optionalApiLabel: 'مفتاح LLM اختياري (المحرك الحتمي يعمل بالكامل بدونه):',
    optionalApiPlaceholder: 'الوضع الحتمي مفعّل تلقائياً (اختياري)',
    kpiReadiness: 'درجة جاهزية المناقشة',
    kpiCoverage: 'نسبة تغطية المتطلبات',
    kpiArchGaps: 'الفجوات الفنية ومعايير الجودة',
    kpiVerdict: 'تقدير لجنة المناقشة',
    verdict_ready: 'جاهز للمناقشة',
    verdict_conditional: 'جاهز بشروط',
    verdict_high_risk: 'مخاطرة عالية في المناقشة',
    tabMatrix: 'مصفوفة تغطية المتطلبات',
    tabGaps: 'الفجوات الفنية والسلامة والتوثيق',
    tabJury: 'أسئلة لجنة المناقشة المتوقعة',
    colId: 'الرمز',
    colRequirement: 'المتطلب في خطة المشروع',
    colPriority: 'الأهمية',
    colStatus: 'الحالة',
    colEvidence: 'الأدلة المرصودة في التنفيذ',
    colConfidence: 'المطابقة',
    priority_must: 'أساسي / إلزامي',
    priority_should: 'قياسي',
    status_covered: 'مُنفّذ',
    status_partial: 'تنفيذ جزئي',
    status_missing: 'مفقود',
    noEvidence: 'لم يُرصد أثر له في التنفيذ المسلّم',
    noGaps: 'لم يتم رصد فجوات فنية أو توثيقية رئيسية.',
    sev_high: 'خطورة مرتفعة',
    sev_medium: 'خطورة متوسطة',
    diff_hard: 'سؤال لجنة صعب',
    diff_medium: 'سؤال لجنة قياسي',
    rationaleLabel: 'لماذا تسأل اللجنة هذا السؤال:',
    strategyLabel: 'استراتيجية الإجابة المقترحة أمام اللجنة:',
    actionLabel: 'الإجراء المطلوب قبل يوم المناقشة:',
    err_EMPTY_PRD: 'يرجى إدخال أو رفع متطلبات خطة مشروع التخرج أولاً.',
    err_NO_REQUIREMENTS_FOUND: 'لم يتم العثور على متطلبات منظمة. اكتب كل متطلب كبند (-) أو رقم (1.).',
    err_EMPTY_PROJECT: 'يرجى لصق أو رفع ملخص التنفيذ الفعلي (المكونات أو الملفات أو الفصول).',
    err_GENERIC: 'تعذّر إتمام الفحص. تحقّق من المدخلات وحاول مجدداً.',
    footerAuthor: 'تطوير المهندس محمد سمير البياع — Digital Academy',
    footerRepo: 'مستودع GitHub'
  }
};

let currentLang = 'ar';

export function initLanguage() {
  const saved = typeof localStorage !== 'undefined' ? localStorage.getItem(STORAGE_KEY) : null;
  currentLang = saved === 'en' || saved === 'ar' ? saved : 'ar';
  applyLanguage(currentLang);
  return currentLang;
}

export function getLanguage() {
  return currentLang;
}

export function t(key) {
  return DICTIONARY[currentLang]?.[key] ?? DICTIONARY.en[key] ?? key;
}

export function toggleLanguage() {
  currentLang = currentLang === 'ar' ? 'en' : 'ar';
  if (typeof localStorage !== 'undefined') {
    localStorage.setItem(STORAGE_KEY, currentLang);
  }
  applyLanguage(currentLang);
  return currentLang;
}

export function applyLanguage(lang) {
  const html = document.documentElement;
  html.lang = lang;
  html.dir = lang === 'ar' ? 'rtl' : 'ltr';

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (key) el.textContent = t(key);
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (key) el.setAttribute('placeholder', t(key));
  });
}
