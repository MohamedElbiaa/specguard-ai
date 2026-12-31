/**
 * SpecGuard AI — Multi-Disciplinary Graduation Defense Jury Question Generator
 * Generates targeted committee questions across all faculties and institutes.
 */

export function generateJuryQuestions(matrix, gaps, project, track = 'tech_ed') {
  const questions = [];

  // 1. Questions targeting missing or partial proposal requirements
  const weakReqs = matrix
    .filter((r) => r.status === 'missing' || r.status === 'partial')
    .slice(0, 4);

  for (const req of weakReqs) {
    const isMissing = req.status === 'missing';
    questions.push({
      id: `JURY-${String(questions.length + 1).padStart(2, '0')}`,
      difficulty: isMissing ? 'hard' : 'medium',
      tag: req.id,
      question: {
        en: isMissing
          ? `Your approved proposal commits to "${req.text}" (${req.id}), yet no implementation evidence appears in the submitted work. Why was it omitted and how does that affect your project objectives?`
          : `Requirement ${req.id} ("${req.text}") shows partial coverage (${req.confidence}%). What practical limitations or edge cases remain unresolved?`,
        ar: isMissing
          ? `خطة مشروعك تتعهد بتنفيذ "${req.text}" (${req.id})، لكن لا يوجد أثر عملي له في التنفيذ المسلّم. لماذا لم يُنفّذ وما أثر غيابه على أهداف المشروع؟`
          : `البند ${req.id} ("${req.text}") يبدو مُنفّذاً جزئياً فقط (نسبة تغطية ${req.confidence}%). ما القيود العملية أو الحالات التي لم تُستكمل بعد؟`
      },
      rationale: {
        en: 'Examiners compare final deliverables directly against the original approved graduation proposal.',
        ar: 'لجنة المناقشة تقارن دائماً بين خطة المشروع المعتمدة وما تم تنفيذه فعلياً على أرض الواقع.'
      },
      strategy: {
        en: isMissing
          ? 'Acknowledge the gap honestly, show a concrete design/plan for completing it, or complete a minimal working version before defense day.'
          : 'Demonstrate the completed portion live, clearly define current operating boundaries, and outline the remaining improvement phase.',
        ar: isMissing
          ? 'اعترف بالفجوة بوضوح علمي، واعرض التصميم التفصيلي لطريقة دمج هذا البند لاحقاً—أو نفّذ نموذجاً مبسطاً منه قبل المناقشة.'
          : 'استعرض الجزء المكتمل عملياً أمام اللجنة، وحدّد بوضوح حدود التشغيل الحالية وخطة التطوير المستقبلية.'
      }
    });
  }

  // 2. Track-Specific Gap Questions
  for (const gap of gaps.slice(0, 3)) {
    if (gap.category === 'safety') {
      questions.push({
        id: `JURY-${String(questions.length + 1).padStart(2, '0')}`,
        difficulty: 'hard',
        tag: gap.id,
        question: {
          en: 'What happens if a sensor fails, a short circuit occurs, or an operator makes a mistake? Where are your safety interlocks and emergency shutoff measures?',
          ar: 'ماذا يحدث في حال تعطل أحد الحساسات أو حدوث قصر كهربائي أو خطأ من المشغّل؟ أين دوائر الحماية ووسائل الإيقاف في الطوارئ؟'
        },
        rationale: {
          en: 'Safety engineering and failure-mode protection are mandatory evaluation criteria in Engineering and Technology faculties.',
          ar: 'السلامة المهنية والحماية عند الأعطال من أهم معايير التقييم في كليات الهندسة والتكنولوجيا والتعليم.'
        },
        strategy: {
          en: 'Present your protection schematic (fuses, relays, emergency stop, software watchdogs) and cite the engineering standard you followed.',
          ar: 'اعرض مخطط الحماية (قواطع، فيوزات، زر طوارئ، فصل تلقائي) واذكر المعيار القياسي الذي اعتمدت عليه.'
        }
      });
    } else if (gap.category === 'feasibility') {
      questions.push({
        id: `JURY-${String(questions.length + 1).padStart(2, '0')}`,
        difficulty: 'medium',
        tag: gap.id,
        question: {
          en: 'What is the exact Bill of Materials (BOM) cost of your prototype, and how does it compete with existing commercial products in the Egyptian market?',
          ar: 'ما التكلفة الدقيقة لخامات ومكونات مشروعك (BOM)، وكيف ينافس الحلول التجارية المتاحة حالياً في السوق؟'
        },
        rationale: {
          en: 'Tests economic awareness, component selection judgment, and practical manufacturability.',
          ar: 'يقيس الوعي الاقتصادي وحسن اختيار المكونات وإمكانية تطبيق المشروع فعلياً.'
        },
        strategy: {
          en: 'Show a concise cost breakdown table comparing prototype cost vs. commercial unit cost, highlighting local maintenance and customization advantages.',
          ar: 'اعرض جدول تكلفة مختصراً يقارن تكلفة نموذجك بالبديل التجاري، مع إبراز سهولة الصيانة وتوفر قطع الغيار محلياً.'
        }
      });
    } else if (gap.category === 'testing') {
      questions.push({
        id: `JURY-${String(questions.length + 1).padStart(2, '0')}`,
        difficulty: 'hard',
        tag: gap.id,
        question: {
          en: 'How did you quantitatively test and validate your project results, and what was your measured accuracy or error margin?',
          ar: 'كيف اختبرت كفاءة مشروعك بالأرقام والقياسات العملية، وما نسبة الدقة أو هامش الخطأ الذي سجلته؟'
        },
        rationale: {
          en: 'Empirical validation separates a real engineering/academic project from an unverified demonstration.',
          ar: 'الاختبار والقياس الكمي هما ما يثبت علمياً أن المشروع يعمل بكفاءة وليس مجرد عرض نظري.'
        },
        strategy: {
          en: 'Prepare a 1-page measurement/test table showing multiple test trials, expected vs. actual outcomes, and root-cause analysis of any variance.',
          ar: 'جهّز جدول اختبارات يوضح عدة تجارب عملية (القيمة المتوقعة مقابل الفعلية) وتحليل سبب أي فرق.'
        }
      });
    } else if (gap.category === 'security') {
      questions.push({
        id: `JURY-${String(questions.length + 1).padStart(2, '0')}`,
        difficulty: 'hard',
        tag: gap.id,
        question: {
          en: 'How are API keys, user credentials, and sensitive records protected against unauthorized access or leaks?',
          ar: 'كيف تتم حماية مفاتيح الـ API وبيانات المستخدمين من التسرب أو الوصول غير المصرح به؟'
        },
        rationale: {
          en: 'Security hygiene is a core software engineering evaluation criterion.',
          ar: 'أمن المعلومات وحماية الأسرار البرمجية معيار أساسي في تقييم الأنظمة الرقمية.'
        },
        strategy: {
          en: 'Demonstrate environment variable isolation (.env + .gitignore), role permissions, and server-side proxying.',
          ar: 'اشرح عزل المتغيرات السرية في .env، وصلاحيات الأدوار، وعدم كشف أي مفاتيح في الواجهة الأمامية.'
        }
      });
    } else if (gap.category === 'methodology') {
      questions.push({
        id: `JURY-${String(questions.length + 1).padStart(2, '0')}`,
        difficulty: 'hard',
        tag: gap.id,
        question: {
          en: 'How did you determine your study sample size, and how did you ensure reliability and avoid bias in your field data?',
          ar: 'كيف حدّدت حجم العينة الميدانية في دراستك، وكيف ضمنت صدق وثبات أداة جمع البيانات وتجنب التحيز؟'
        },
        rationale: {
          en: 'Methodological rigor is the foundation of applied business, educational, and social graduation projects.',
          ar: 'دقة المنهجية والعينة هي الأساس الذي تُبنى عليه مصداقية نتائج أي دراسة تطبيقية.'
        },
        strategy: {
          en: 'State the target population, sampling method, reliability test (e.g., Cronbach Alpha), and data cleaning steps.',
          ar: 'اذكر مجتمع الدراسة، وطريقة اختيار العينة، ومعامل الثبات (مثل ألفا كرونباخ)، وخطوات مراجعة البيانات.'
        }
      });
    }
  }

  // 3. Capstone Synthesis Question tailored to the selected faculty track
  const capstoneByTrack = {
    tech_ed: {
      tag: 'TECH-ED',
      en: 'How can this project be integrated into a real educational lab or industrial workshop, and what training impact does it add over conventional equipment?',
      ar: 'كيف يمكن توظيف هذا المشروع داخل معمل تعليمي أو ورشة صناعية فعلية، وما القيمة التدريبية والعملية التي يضيفها مقارنة بالمعدات التقليدية؟',
      stratEn: 'Connect your hardware/software design directly to practical student learning outcomes, safety, and lower maintenance cost.',
      stratAr: 'اربط تصميمك العملي بمخرجات التعلم والتدريب داخل المعمل، وتوفير التكلفة، وسهولة التشغيل والصيانة.'
    },
    engineering: {
      tag: 'ENG-DESIGN',
      en: 'Why did you select these specific components/materials over alternative designs, and what is the primary bottleneck if scaled to industrial load?',
      ar: 'لماذا اخترت هذه المكونات أو الخامات تحديداً مقارنة ببدائل التصميم الأخرى، وما أول عنق زجاجة عند التشغيل بأحمال صناعية كاملة؟',
      stratEn: 'Present a brief trade-off comparison (efficiency, cost, availability, thermal/mechanical limits) and outline the scaling upgrade path.',
      stratAr: 'قدّم مقارنة واضحة بين البدائل من حيث الكفاءة والتكلفة والحدود التشغيلية، واشرح خطة الترقية للأحمال الصناعية.'
    },
    cs_ai: {
      tag: 'CS-AI',
      en: 'How did you evaluate system performance (accuracy, latency, or scalability) compared to a simpler baseline, and how does it handle unexpected inputs?',
      ar: 'كيف قيّمت أداء النظام أو نموذج الذكاء الاصطناعي مقارنة بحل أبسط، وكيف يتعامل النظام مع المدخلات غير المتوقعة؟',
      stratEn: 'Present benchmark metrics on a real test set along with input validation and graceful error handling.',
      stratAr: 'اعرض أرقام القياس على بيانات اختبار حقيقية مع شرح طبقة التحقق من المدخلات ومعالجة الأخطاء.'
    },
    general_research: {
      tag: 'APPLIED-IMPACT',
      en: 'Which of your recommendations is immediately actionable for decision-makers, and what measurable KPI proves its impact?',
      ar: 'أي من توصيات مشروعك قابل للتنفيذ الفوري لدى متخذي القرار، وما المؤشر الرقمي الذي يقيس أثره الفعلي؟',
      stratEn: 'Prioritize top 3 recommendations by cost vs. impact with a realistic 6-month implementation roadmap.',
      stratAr: 'رتّب أهم 3 توصيات حسب التكلفة والعائد مع خطة تنفيذ عملية ومؤشرات قياس واضحة.'
    }
  };

  const cap = capstoneByTrack[track] || capstoneByTrack.tech_ed;
  questions.push({
    id: `JURY-${String(questions.length + 1).padStart(2, '0')}`,
    difficulty: 'medium',
    tag: cap.tag,
    question: { en: cap.en, ar: cap.ar },
    rationale: {
      en: 'Assesses holistic engineering/academic mastery beyond individual tasks.',
      ar: 'يقيس الفهم الشامل للمشروع وقدرة الطالب على الدفاع عن قراراته العلمية والعملية.'
    },
    strategy: { en: cap.stratEn, ar: cap.stratAr }
  });

  return questions;
}
