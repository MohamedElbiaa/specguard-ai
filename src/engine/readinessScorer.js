/**
 * SpecGuard AI — Multi-Disciplinary Readiness & Gap Analyzer
 * Adapts quality checks to the selected faculty track:
 * - tech_ed (Technology & Education / Technical Institutes)
 * - engineering (Engineering Faculties)
 * - cs_ai (Computers & AI)
 * - general_research (Business, Applied Sciences, Media & Higher Institutes)
 */

export function analyzeArchitectureGaps(project, matrix, track = 'tech_ed') {
  const gaps = [];
  const text = project.rawText;
  const norm = project.normalizedText;
  const filesLower = project.files.map((f) => f.toLowerCase());

  // 1. Universal: Missing Core Requirements from Proposal/PRD
  const missingMust = matrix.filter((r) => r.priority === 'must' && r.status === 'missing');
  if (missingMust.length > 0) {
    gaps.push({
      id: 'SCOPE-01',
      severity: 'high',
      category: 'scope',
      title: {
        en: `${missingMust.length} Core Proposal Requirement(s) Unimplemented`,
        ar: `وجود ${missingMust.length} بند(بنود) أساسية من خطة المشروع غير مُنفّذة`
      },
      detail: {
        en: `Missing core items: ${missingMust.map((m) => m.id).join(', ')}. Committees evaluate final deliverables directly against the approved proposal.`,
        ar: `البنود الأساسية المفقودة: ${missingMust.map((m) => m.id).join('، ')}. لجنة المناقشة تقارن التسليم الفعلي بخطة المشروع المعتمدة مباشرة.`
      },
      action: {
        en: 'Deliver a working version of these items or formally document the scope adjustment with technical justification.',
        ar: 'نفّذ نسخة عاملة من هذه البنود أو وثّق سبب تعديل النطاق بمبرر علمي واضح في التقرير النهائي.'
      }
    });
  }

  // 2. Universal: Testing, Calibration, or Empirical Verification
  const hasVerification = filesLower.some((f) => /(?:test|spec|calib|valid|eval|result)/i.test(f)) ||
    /\b(?:test|testing|pytest|jest|calibration|measurement|experimental|validation|accuracy)\b|اختبار|معايره|قياس|نتائج|تحقق|تجربه/i.test(norm);
  if (!hasVerification) {
    gaps.push({
      id: 'VER-01',
      severity: 'high',
      category: 'testing',
      title: {
        en: 'No Verification, Testing, or Measurement Evidence Detected',
        ar: 'غياب أدلة الاختبار أو المعايرة أو القياس العملي'
      },
      detail: {
        en: 'No test logs, calibration tables, or evaluation results were found. Every faculty committee asks how you proved your project actually works.',
        ar: 'لم يُرصد سجل اختبارات أو جداول معايرة أو نتائج تقييم؛ كل لجان المناقشة تسأل كيف أثبتّ كفاءة المشروع بالأرقام.'
      },
      action: {
        en: 'Add a dedicated testing/evaluation section with measured inputs, outputs, and error margins before defense day.',
        ar: 'أضف قسماً موثقاً للاختبار والقياس يتضمن المدخلات والنتائج الفعلية ونسبة الخطأ قبل يوم المناقشة.'
      }
    });
  }

  // 3. Universal: Documentation / Final Report / Operation Manual
  const hasDocs = filesLower.some((f) => /(?:readme|report|manual|doc|thesis|chapter)/i.test(f)) ||
    /\b(?:readme|manual|documentation|report|guide|chapter)\b|تقرير|دليل|توثيق|فصل|كتيب/i.test(norm);
  if (!hasDocs) {
    gaps.push({
      id: 'DOC-01',
      severity: 'medium',
      category: 'docs',
      title: {
        en: 'Missing Final Documentation, User Manual, or README',
        ar: 'غياب التوثيق النهائي أو دليل التشغيل أو README'
      },
      detail: {
        en: 'Without structured documentation or an operation guide, examiners cannot verify reproducibility or handover quality.',
        ar: 'غياب التوثيق المنهجي أو دليل التشغيل يصعّب على اللجنة تقييم قابلية تشغيل المشروع وصيانته.'
      },
      action: {
        en: 'Include a clear final report / operation manual covering block diagrams, setup steps, and maintenance notes.',
        ar: 'أرفق تقريراً فنياً أو دليل تشغيل يوضح خطوات التركيب والتشغيل والصيانة.'
      }
    });
  }

  // 4. Track-Specific Checks
  if (track === 'tech_ed' || track === 'engineering') {
    const hasSafety = /\b(?:safety|protection|emergency|breaker|grounding|fuse|factor|iso|iec|standard)\b|سلامه|امان|حمايه|طوارئ|معامل|قواطع|معايير/i.test(norm);
    if (!hasSafety) {
      gaps.push({
        id: 'SAFE-01',
        severity: 'high',
        category: 'safety',
        title: {
          en: 'No Safety, Protection, or Engineering Standards Mentioned',
          ar: 'غياب إجراءات السلامة المهنية أو دوائر الحماية أو المعايير القياسية'
        },
        detail: {
          en: 'Hardware, workshop, and engineering prototypes must explicitly document emergency stops, electrical/mechanical protection, or standard codes.',
          ar: 'المشاريع الهندسية والتكنولوجية والنماذج العملية يجب أن توثّق بوضوح عناصر الحماية والطوارئ ومعايير السلامة.'
        },
        action: {
          en: 'Document safety factors, emergency shutoff mechanisms, and relevant standards (e.g., IEC/ISO/Egyptian Code).',
          ar: 'وثّق معاملات الأمان، آلية الفصل في الطوارئ، والمعايير القياسية المتّبعة (مثل IEC أو ISO أو الكود المصري).'
        }
      });
    }

    const hasCost = /\b(?:bom|cost|budget|feasibility|price|economic|roi)\b|تكلفه|تكاليف|جدوي|ميزانيه|خامات|سعر/i.test(norm);
    if (!hasCost) {
      gaps.push({
        id: 'COST-01',
        severity: 'medium',
        category: 'feasibility',
        title: {
          en: 'Missing Bill of Materials (BOM) & Economic Feasibility',
          ar: 'غياب جدول الخامات والتكلفة (BOM) ودراسة الجدوى الاقتصادية'
        },
        detail: {
          en: 'Engineering and Technology committees routinely ask about total prototype cost and commercial viability.',
          ar: 'لجان كليات الهندسة والتكنولوجيا والتعليم تسأل دائماً عن التكلفة الإجمالية للنموذج ومقارنتها بالبديل التجاري.'
        },
        action: {
          en: 'Attach a Bill of Materials (BOM) table with unit prices, total cost, and local market availability.',
          ar: 'أرفق جدول خامات ومكونات (BOM) بالأسعار والتكلفة الإجمالية ومقارنة بالبدائل المتاحة بالسوق.'
        }
      });
    }
  } else if (track === 'cs_ai') {
    const hasSecretLeak = /\b(?:sk-[A-Za-z0-9_-]{20,}|AIza[0-9A-Za-z_-]{35}|AKIA[0-9A-Z]{16})\b/.test(text);
    const hasEnvExample = filesLower.some((f) => f.includes('.env.example') || f.includes('env.template'));
    if (hasSecretLeak) {
      gaps.push({
        id: 'SEC-01',
        severity: 'high',
        category: 'security',
        title: {
          en: 'Hardcoded API Key or Secret Found in Code',
          ar: 'رصد مفتاح API أو سر برمجي مكتوب مباشرة داخل الكود'
        },
        detail: {
          en: 'Hardcoded credentials inside submitted code are a critical security failure.',
          ar: 'وجود مفاتيح سرية داخل الكود المسلم يمثل ثغرة أمنية حرجة.'
        },
        action: {
          en: 'Revoke the key immediately, move secrets to .env (gitignored), and add .env.example.',
          ar: 'ألغِ المفتاح فوراً، انقل الأسرار إلى .env (داخل .gitignore)، وأرفق .env.example.'
        }
      });
    } else if (!hasEnvExample && /\b(?:api|database|db|openai|gemini|postgres|mongo)\b/i.test(text)) {
      gaps.push({
        id: 'SEC-01',
        severity: 'medium',
        category: 'security',
        title: {
          en: 'Missing .env.example Configuration Template',
          ar: 'غياب ملف إعدادات البيئة النموذجي (.env.example)'
        },
        detail: {
          en: 'Software projects using APIs or databases should document environment variables in .env.example.',
          ar: 'المشاريع البرمجية المعتمدة على قواعد بيانات أو APIs يجب أن توثّق متغيرات البيئة في .env.example.'
        },
        action: {
          en: 'Commit a sanitized .env.example listing required variable names without real keys.',
          ar: 'أضف ملف .env.example بأسماء المتغيرات المطلوبة فقط بدون قيم سرية.'
        }
      });
    }
  } else if (track === 'general_research') {
    const hasMethodology = /\b(?:methodology|sample|survey|questionnaire|spss|statistics|regression)\b|منهجيه|عينه|استبيان|احصائي|ميداني/i.test(norm);
    if (!hasMethodology) {
      gaps.push({
        id: 'METH-01',
        severity: 'high',
        category: 'methodology',
        title: {
          en: 'Research Methodology or Field Sample Not Clearly Documented',
          ar: 'عدم وضوح منهجية البحث أو حجم العينة الميدانية'
        },
        detail: {
          en: 'Applied and business graduation projects require explicit methodology, data collection instrument, and sample size.',
          ar: 'مشاريع الكليات النظرية والإدارية والمعاهد تتطلب توثيق المنهجية وأداة جمع البيانات وحجم العينة.'
        },
        action: {
          en: 'Specify your research design, sample size, selection criteria, and statistical analysis tool.',
          ar: 'حدّد المنهج المستخدم، حجم العينة، طريقة اختيارها، وأداة التحليل الإحصائي (مثل SPSS أو Excel).'
        }
      });
    }

    const hasRefs = /\b(?:references|bibliography|citation|apa|ieee|literature)\b|مراجع|مصادر|دراسات/i.test(norm);
    if (!hasRefs) {
      gaps.push({
        id: 'REF-01',
        severity: 'medium',
        category: 'references',
        title: {
          en: 'No Structured References or Prior Studies Section Detected',
          ar: 'غياب قائمة المراجع العلمية أو الدراسات السابقة'
        },
        detail: {
          en: 'Academic committees verify citation accuracy and recency of references (APA/IEEE format).',
          ar: 'لجان المناقشة الأكاديمية تدقّق في حداثة المراجع وتوثيقها وفق نسق قياسي (APA أو IEEE).'
        },
        action: {
          en: 'Include a formatted References section with recent peer-reviewed sources and official reports.',
          ar: 'أضف قائمة مراجع منسّقة تضم مصادر حديثة وتقارير رسمية موثقة.'
        }
      });
    }
  }

  return gaps;
}

export function computeReadiness(matrix, gaps) {
  const total = matrix.length;
  const covered = matrix.filter((r) => r.status === 'covered').length;
  const partial = matrix.filter((r) => r.status === 'partial').length;
  const missing = matrix.filter((r) => r.status === 'missing').length;

  const coverageRatio = total > 0 ? (covered + partial * 0.5) / total : 0;
  const coverageScore = Math.round(coverageRatio * 100);

  let archScore = 100;
  for (const gap of gaps) {
    archScore -= gap.severity === 'high' ? 22 : 12;
  }
  archScore = Math.max(0, archScore);

  const readinessScore = Math.round(coverageScore * 0.65 + archScore * 0.35);

  let verdict = 'high_risk';
  if (readinessScore >= 80 && gaps.filter((g) => g.severity === 'high').length === 0) {
    verdict = 'ready';
  } else if (readinessScore >= 55) {
    verdict = 'conditional';
  }

  return {
    readinessScore,
    coverageScore,
    archScore,
    verdict,
    counts: { total, covered, partial, missing, gaps: gaps.length }
  };
}
