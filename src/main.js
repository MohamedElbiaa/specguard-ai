/**
 * SpecGuard AI — Main Application Controller (All Faculties & Institutes)
 */

import { runSpecGuardAudit } from './engine/index.js';
import { initLanguage, toggleLanguage, t } from './ui/i18n.js';
import { bindFileUpload } from './ui/uploadStep.js';
import { renderCoverageMatrix } from './ui/matrixView.js';
import { renderKpis, renderGaps, renderJuryQuestions } from './ui/reportView.js';

const TRACK_SAMPLES = {
  tech_ed: {
    prd: `# خطة مشروع تخرج — كلية التكنولوجيا والتعليم (نظام أتمتة وتحكم ذكي لورشة تدريبية)
- REQ-01: تصميم وتجميع نموذج أولي عملي لخط فرز تدريبي يعمل بمتحكم PLC أو ESP32 وحساسات صناعية (إلزامي).
- REQ-02: إعداد الرسومات الهندسية ومخططات التوصيل الكهربائي (CAD / Wiring Schematic).
- REQ-03: تنفيذ محاكاة كاملة لدائرة التحكم قبل التجميع باستخدام Proteus أو MATLAB.
- REQ-04: توفير إجراءات السلامة المهنية ودوائر الحماية وزر إيقاف الطوارئ (إلزامي).
- REQ-05: إعداد جدول الخامات والتكلفة الإجمالية ودراسة الجدوى الاقتصادية (BOM & Cost).
- REQ-06: كتابة دليل تشغيل وصيانة وتدريب عملي للطلاب داخل المعمل.`,
    project: `ملخص التنفيذ الفعلي — مشروع خط الفرز التدريبي:
- تم تجميع النموذج الأولي (prototype) داخل الورشة باستخدام متحكم PLC وحساسات تقارب ومحرك سير (motor & sensors).
- تم تسليم ملفات الرسم الهندسي والتوصيلات: workshop_cad_layout.dwg و control_wiring_schematic.pdf
- تم تنفيذ محاكاة الدائرة بالكامل في ملف: control_simulation.pdsprj (Proteus Simulation).
- تم إعداد دليل التشغيل والتدريب العملي للطلاب: lab_operation_manual.pdf
- (ملاحظة: لم يتم بعد إدراج جدول اختبارات المعايرة ولا دراسة التكلفة والخامات ولا توثيق دوائر الحماية والطوارئ).`
  },
  engineering: {
    prd: `# مشروع تخرج كلية الهندسة — محطة طاقة شمسية هجينة مع تتبع تلقائي MPPT
- REQ-01: تصميم دائرة شحن وتتبع نقطة القدرة القصوى (Solar MPPT & Inverter) ومراقبة الأحمال (إلزامي).
- REQ-02: تنفيذ المحاكاة الرياضية والكهربائية باستخدام MATLAB / Simulink.
- REQ-03: إعداد المخططات الهندسية والتصميم الميكانيكي لنظام التتبع (SolidWorks CAD).
- REQ-04: إجراء اختبارات القياس والمعايرة العملية للكفاءة تحت أحمال مختلفة (إلزامي).
- REQ-05: توفير قواطع الحماية والتأريض ومعايير السلامة IEC (إلزامي).
- REQ-06: إعداد جدول الخامات والتكلفة (BOM) وتحليل الجدوى الاقتصادية.`,
    project: `ملخص التنفيذ الفعلي — مشروع الطاقة الشمسية الهجينة:
- تم تصميم دائرة MPPT والـ Inverter والبطارية مع لوحة مراقبة أحمال: solar_mppt_circuit.pcb
- تم تشغيل المحاكاة الكاملة في: mppt_simulink_model.slx (MATLAB / Simulink).
- تم تسليم الرسومات الميكانيكية للذراع الحامل: tracker_assembly.sldprt (SolidWorks CAD).
- تم توثيق التقرير الفني النهائي: engineering_thesis_report.pdf
- تم إدراج جدول التكلفة والخامات (BOM) ومقارنة السعر التجاري: project_cost_bom.xlsx`
  },
  cs_ai: {
    prd: `# Smart Hospital Triage & Appointment System (Graduation Project PRD)
- REQ-01: Must provide secure user authentication and JWT login for patients and doctors.
- REQ-02: Role-Based Access Control (RBAC) separating Patient, Doctor, and Admin permissions.
- REQ-03: AI medical triage model predicting urgency level from patient symptoms.
- REQ-04: Online clinic appointment booking and calendar schedule management.
- REQ-05: Analytics dashboard displaying hospital wait times and daily triage KPIs.
- REQ-06: Export patient triage reports as downloadable PDF and CSV files.
- REQ-07: Bilingual Arabic (RTL) and English (LTR) interface support.`,
    project: `smart-hospital-graduation/
├── backend/
│   ├── routes/auth_routes.py        # JWT login & signup endpoints
│   ├── routes/booking_routes.py     # Appointment booking & schedule API
│   ├── routes/triage_routes.py      # AI patient symptom triage endpoint
│   ├── models/triage_classifier.py  # Scikit-learn urgency classifier model
│   └── middleware/rbac_roles.py     # Role permissions
├── frontend/
│   └── src/i18n/arabic_rtl.js
└── package.json`
  },
  general_research: {
    prd: `# مشروع تخرج — دراسة تطبيقية للتحول الرقمي في المشروعات الصغيرة والمتوسطة
- REQ-01: تحديد مشكلة البحث ومنهجية الدراسة الميدانية والفرضيات بوضوح (إلزامي).
- REQ-02: تصميم استبيان ميداني وجمع بيانات من عينة ممثلة لأصحاب المشروعات (إلزامي).
- REQ-03: إجراء التحليل الإحصائي للبيانات باستخدام SPSS أو Excel وعرض المؤشرات.
- REQ-04: إعداد دراسة جدوى مالية وميزانية مقترحة لتطبيق التحول الرقمي.
- REQ-05: توثيق قائمة المراجع العلمية والدراسات السابقة الحديثة (APA).
- REQ-06: صياغة النتائج والتوصيات العملية القابلة للتنفيذ لمتخذي القرار.`,
    project: `ملخص فصول المشروع المسلّمة حالياً:
- الفصل الأول: مقدمة ومنهجية البحث والفرضيات (research_methodology_chapter1.docx).
- الفصل الثاني: الدراسات السابقة وقائمة المراجع (literature_references.pdf).
- الفصل الثالث: تصميم الاستبيان ونتائج العينة الميدانية والتحليل الإحصائي عبر SPSS (spss_survey_analysis.xlsx).
- الفصل الرابع: النتائج والتوصيات النهائية للمشروعات الصغيرة (final_recommendations_report.pdf).`
  }
};

let currentReport = null;
let activeTab = 'matrix';

const trackSelect = document.getElementById('trackSelect');
const prdInput = document.getElementById('prdInput');
const projectInput = document.getElementById('projectInput');
const errorBanner = document.getElementById('errorBanner');
const kpiContainer = document.getElementById('kpiContainer');
const dossierSection = document.getElementById('dossierSection');
const tabContent = document.getElementById('tabContent');
const exportJsonBtn = document.getElementById('exportJsonBtn');
const printBtn = document.getElementById('printBtn');

const tabButtons = {
  matrix: document.getElementById('tabBtnMatrix'),
  gaps: document.getElementById('tabBtnGaps'),
  jury: document.getElementById('tabBtnJury')
};

function showError(code) {
  errorBanner.textContent = t(`err_${code}`) || t('err_GENERIC');
  errorBanner.hidden = false;
}

function hideError() {
  errorBanner.hidden = true;
}

function renderActiveTab() {
  if (!currentReport) return;

  for (const [key, btn] of Object.entries(tabButtons)) {
    const isActive = key === activeTab;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-selected', String(isActive));
  }

  if (activeTab === 'matrix') {
    renderCoverageMatrix(tabContent, currentReport.matrix);
  } else if (activeTab === 'gaps') {
    renderGaps(tabContent, currentReport.gaps);
  } else {
    renderJuryQuestions(tabContent, currentReport.juryQuestions);
  }
}

function renderFullDossier() {
  if (!currentReport) return;
  dossierSection.hidden = false;
  renderKpis(kpiContainer, currentReport);
  document.getElementById('countMatrix').textContent = String(currentReport.matrix.length);
  document.getElementById('countGaps').textContent = String(currentReport.gaps.length);
  document.getElementById('countJury').textContent = String(currentReport.juryQuestions.length);
  renderActiveTab();
}

function executeAudit() {
  hideError();
  try {
    currentReport = runSpecGuardAudit(prdInput.value, projectInput.value, {
      track: trackSelect.value
    });
    exportJsonBtn.disabled = false;
    printBtn.disabled = false;
    renderFullDossier();
  } catch (err) {
    currentReport = null;
    dossierSection.hidden = true;
    kpiContainer.replaceChildren();
    exportJsonBtn.disabled = true;
    printBtn.disabled = true;
    showError(err?.message || 'GENERIC');
  }
}

function loadTrackSample() {
  const sample = TRACK_SAMPLES[trackSelect.value] || TRACK_SAMPLES.tech_ed;
  prdInput.value = sample.prd;
  projectInput.value = sample.project;
  activeTab = 'matrix';
  executeAudit();
}

function exportJson() {
  if (!currentReport) return;
  const blob = new Blob([JSON.stringify(currentReport, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `specguard-${trackSelect.value}-dossier.json`;
  a.click();
  URL.revokeObjectURL(url);
}

// Wire events
bindFileUpload(document.getElementById('prdFileInput'), prdInput);
bindFileUpload(document.getElementById('treeFileInput'), projectInput);

document.getElementById('runAuditBtn').addEventListener('click', executeAudit);
document.getElementById('loadSampleBtn').addEventListener('click', loadTrackSample);
document.getElementById('exportJsonBtn').addEventListener('click', exportJson);
document.getElementById('printBtn').addEventListener('click', () => window.print());

trackSelect.addEventListener('change', loadTrackSample);

document.getElementById('clearBtn').addEventListener('click', () => {
  prdInput.value = '';
  projectInput.value = '';
  currentReport = null;
  dossierSection.hidden = true;
  kpiContainer.replaceChildren();
  exportJsonBtn.disabled = true;
  printBtn.disabled = true;
  hideError();
});

for (const [key, btn] of Object.entries(tabButtons)) {
  btn.addEventListener('click', () => {
    activeTab = key;
    renderActiveTab();
  });
}

document.getElementById('langToggleBtn').addEventListener('click', () => {
  toggleLanguage();
  if (currentReport) renderFullDossier();
});

// Initialize with Technology & Education sample (works across all faculties)
initLanguage();
loadTrackSample();
