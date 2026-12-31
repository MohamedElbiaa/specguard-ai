/**
 * SpecGuard AI — Multi-Disciplinary Bilingual Requirement Coverage Matcher
 * Supports Engineering, Technology & Education, Computers & AI, and Business/Applied Institutes.
 */

import { normalizeText } from './parser.js';

// Cross-lingual multi-disciplinary concept clusters (AR <-> EN)
const CONCEPT_CLUSTERS = [
  // Software & AI
  ['auth', 'login', 'jwt', 'oauth', 'session', 'password', 'signup', 'signin', 'تسجيل', 'دخول', 'مصادقه'],
  ['rbac', 'role', 'roles', 'permission', 'permissions', 'admin', 'صلاحيات', 'ادوار'],
  ['database', 'db', 'sql', 'postgres', 'postgresql', 'mongo', 'schema', 'prisma', 'قاعده', 'جداول'],
  ['ai', 'ml', 'model', 'predict', 'predicting', 'inference', 'llm', 'rag', 'nlp', 'classifier', 'ذكاء', 'اصطناعي', 'نموذج', 'تنبؤ'],
  ['dashboard', 'analytics', 'chart', 'metrics', 'kpi', 'kpis', 'stats', 'لوحه', 'تحكم', 'تحليلات', 'احصائيات'],
  ['export', 'pdf', 'csv', 'excel', 'downloadable', 'تصدير', 'طباعه'],
  ['notification', 'notifications', 'alert', 'alerts', 'email', 'sms', 'تنبيه', 'تنبيهات', 'اشعار', 'اشعارات', 'بريد', 'رسائل'],
  ['rtl', 'ltr', 'arabic', 'i18n', 'locale', 'bilingual', 'عربي', 'عربيه', 'العربيه', 'الانجليزيه', 'لغتين'],
  ['booking', 'bookings', 'appointment', 'appointments', 'calendar', 'schedule', 'حجز', 'موعد', 'مواعيد'],

  // Engineering & Technology & Education (Hardware, Control, Workshops, Fabrication)
  ['plc', 'scada', 'arduino', 'esp32', 'microcontroller', 'stm32', 'sensor', 'sensors', 'actuator', 'motor', 'relay', 'حساس', 'حساسات', 'متحكم', 'محرك', 'موتور'],
  ['cad', 'autocad', 'solidworks', 'schematic', 'pcb', 'circuit', 'wiring', 'diagram', 'blueprint', 'رسم', 'هندسي', 'مخطط', 'دائره', 'توصيل', 'توصيلات'],
  ['simulation', 'matlab', 'simulink', 'proteus', 'ansys', 'multisim', 'محاكاه', 'ماتلاب', 'بروتوس'],
  ['prototype', 'hardware', 'workshop', 'fabrication', 'cnc', 'assembly', 'نموذج', 'اولي', 'تطبيق', 'عملي', 'ورشه', 'تصنيع', 'تجميع'],
  ['safety', 'protection', 'emergency', 'stop', 'breaker', 'grounding', 'iso', 'iec', 'امان', 'سلامه', 'حمايه', 'طوارئ', 'فصل', 'معايير'],
  ['calibration', 'test', 'tests', 'testing', 'measurement', 'accuracy', 'jest', 'pytest', 'معايره', 'اختبار', 'اختبارات', 'قياس', 'دقه'],
  ['solar', 'mppt', 'inverter', 'battery', 'energy', 'power', 'voltage', 'load', 'طاقه', 'شمسيه', 'بطاريه', 'احمال', 'قدره', 'كهرباء'],
  ['bom', 'cost', 'budget', 'feasibility', 'economic', 'roi', 'تكلفه', 'تكاليف', 'ميزانيه', 'جدوي', 'اقتصاديه', 'خامات'],
  ['manual', 'guide', 'training', 'curriculum', 'worksheet', 'documentation', 'دليل', 'تشغيل', 'تدريب', 'صيانه', 'شرح'],

  // Applied Research, Business, Education & Higher Institutes
  ['methodology', 'framework', 'hypothesis', 'research', 'منهجيه', 'منهج', 'فرضيات', 'بحث'],
  ['survey', 'questionnaire', 'sample', 'interview', 'field', 'استبيان', 'عينه', 'ميداني', 'مقابلات'],
  ['spss', 'statistics', 'statistical', 'regression', 'correlation', 'احصائي', 'احصاء', 'تحليل'],
  ['references', 'bibliography', 'literature', 'citations', 'مراجع', 'دراسات', 'سابقه', 'مصادر'],
  ['recommendations', 'conclusion', 'findings', 'results', 'توصيات', 'نتائج', 'خاتمه']
];

function getMatchingCluster(token) {
  return CONCEPT_CLUSTERS.find((cluster) => cluster.includes(token)) || null;
}

export function matchRequirements(requirements, project) {
  const projectTokenSet = new Set(project.tokens);
  const projectFilesNorm = project.files.map((f) => ({ raw: f, norm: normalizeText(f) }));

  return requirements.map((req) => {
    const matchedTokens = [];
    const matchedFiles = [];
    let coreClusterHits = 0;
    let totalCoreClusters = 0;

    const reqClusters = new Set();
    for (const token of req.tokens) {
      const cluster = getMatchingCluster(token);
      if (cluster) reqClusters.add(cluster);
    }
    totalCoreClusters = reqClusters.size;

    for (const cluster of reqClusters) {
      const hitToken = cluster.find((c) => projectTokenSet.has(c));
      if (hitToken) {
        coreClusterHits += 1;
        matchedTokens.push(hitToken);

        for (const f of projectFilesNorm) {
          if (cluster.some((c) => c.length >= 3 && f.norm.includes(c))) {
            matchedFiles.push(f.raw);
          }
        }
      }
    }

    let directHits = 0;
    for (const token of req.tokens) {
      if (token.length >= 3 && projectTokenSet.has(token)) {
        directHits += 1;
        if (!matchedTokens.includes(token)) matchedTokens.push(token);
      }
    }

    const uniqueFiles = [...new Set(matchedFiles)];
    const uniqueTokens = [...new Set(matchedTokens)];

    let confidence = 0;
    if (totalCoreClusters > 0) {
      const clusterRatio = coreClusterHits / totalCoreClusters;
      const fileBonus = uniqueFiles.length > 0 ? Math.min(0.2, uniqueFiles.length * 0.1) : 0;
      const directBonus = req.tokens.length > 0 ? Math.min(0.15, (directHits / req.tokens.length) * 0.2) : 0;
      confidence = Math.min(100, Math.round((clusterRatio * 0.78 + fileBonus + directBonus) * 100));
    } else {
      const directRatio = req.tokens.length > 0 ? directHits / req.tokens.length : 0;
      confidence = Math.min(100, Math.round(directRatio * 100));
    }

    let status = 'missing';
    if (confidence >= 60) {
      status = 'covered';
    } else if (confidence >= 30) {
      status = 'partial';
    }

    return {
      ...req,
      status,
      confidence,
      matchedFiles: uniqueFiles.slice(0, 4),
      matchedTokens: uniqueTokens.slice(0, 5)
    };
  });
}
