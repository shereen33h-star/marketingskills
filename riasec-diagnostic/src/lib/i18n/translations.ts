export type Lang = "he" | "ar";

export const translations = {
  he: {
    // כללי
    langToggle: "العربية",
    appName: "מצפן קריירה",
    appTagline: "אבחון תחומי עניין · מבוסס מודל RIASEC",

    // דף הבית
    homeTitle: "מצפן קריירה",
    homeLead:
      "שאלון מקיף שיעזור לך להבין אילו תחומי עניין מקצועיים ואקדמיים הכי מתאימים לך, בהתבסס על מודל RIASEC המדעי - אותו מודל שעליו מבוססים גם כלי ייעוץ תעסוקתי מובילים בעולם.",
    homeHowTitle: "איך זה עובד?",
    homeHow1: "📝 520 שאלות קצרות (מבוססות על 30 נושאי-ליבה) - בכל שאלה בוחרים תשובה אחת שהכי מתאימה לכם",
    homeHow2: "⏱️ שאלון ארוך - לוקח בערך 90-150 דקות, אפשר לתכנן זמן מתאים מראש",
    homeHow3: "📊 בסוף תקבלו פרופיל אישי עם גרף ופירוט תחומי העניין שלכם",
    homeHow4: "🎓 המלצות למסלולי לימוד ומקצועות שמתאימים לפרופיל שלכם",
    homeDisclaimerTitle: "חשוב לדעת:",
    homeDisclaimer:
      "זהו כלי לחקר עצמי בלבד, ולא אבחון פסיכולוגי או מבחן כישרון. התוצאה משקפת תחומי עניין - לא הבטחה להצלחה ולא שיפוט של היכולות שלך.",
    homeStart: "בואו נתחיל ⟵",
    teacherLoginLink: "כניסת מורים",

    // שאלון
    quizProgress: "שאלה {current} מתוך {total}",
    quizPercentDone: "{percent}% הושלם",
    quizPrev: "→ הקודם",
    quizNext: "הבא ⟵",
    quizFinish: "סיימתי - לקבלת התוצאה ⟵",
    detailsTitle: "כמעט סיימת!",
    detailsLead: "אנחנו שומרים רק שם וכיתה - כדי שהמורה שלך יוכל/תוכל לראות את התוצאה.",
    detailsNameLabel: "שם מלא",
    detailsNamePlaceholder: "לדוגמה: נועה כהן",
    detailsClassLabel: "כיתה",
    detailsClassPlaceholder: "לדוגמה: י'3",
    detailsBack: "→ חזרה לשאלות",
    detailsSubmit: "הצג/י את התוצאה שלי ✓",
    detailsSubmitting: "שולח...",
    detailsMissingFields: "נא למלא שם מלא וכיתה כדי לקבל את התוצאה",
    submitGenericError: "אירעה שגיאה. נסה/י שוב.",
    submitNetworkError: "בעיית תקשורת עם השרת. בדוק/י את החיבור ונסה/י שוב.",

    // תוצאות
    resultsFor: "התוצאה של {name} · כיתה {className}",
    hollandCodeLabel: "קוד הולנד שלך",
    tieNote: "(יש לך תיקו בין כמה תחומים - זה בסדר גמור, זה רק אומר שיש לך יותר מתחום עניין דומיננטי אחד)",
    strengthsTitle: "החוזקות שלך:",
    workStyleTitle: "סגנון עבודה מועדף:",
    careersTitle: "מסלולי לימוד ומקצועות שכדאי להכיר 🎓",
    careersSubtitle: "בהתבסס על קוד ההולנד שלך: {code}",
    breakdownTitle: "פירוט הציונים לפי קטגוריה",
    skillsTitle: "כישורים וסגנון עבודה בולטים",
    skillsSubtitle: "התכונות שבלטו הכי הרבה בתשובות שלך",
    fieldsTitle: "תחומי עניין אקדמיים בולטים",
    fieldsSubtitle: "התחומים שמשכו אותך הכי הרבה בשאלון",
    aiInsightTitle: "✨ תובנה אישית מהבינה המלאכותית",
    disclaimerTitle: "⚠️ דיסקליימר חשוב",
    disclaimerBody:
      "זהו כלי לחקר עצמי ולהעלאת מודעות בלבד, ולא אבחון פסיכולוגי או מבחן כישרון. התוצאה משקפת תחומי עניין - לא יכולת, לא כישרון ולא הבטחה להצלחה במקצוע כלשהו. כדאי להשתמש בתוצאה כנקודת פתיחה לשיחה עם יועצת חינוכית, הורים או מורים - ולא כהחלטה סופית.",
    downloadPdf: "⬇️ הורדת התוצאה כקובץ PDF",
    printAlt: "🖨️ הדפסה ישירות מהדפדפן (חלופה)",
    teacherFlagTitle: "🔎 לתשומת לב המורה:",
    teacherFlagPattern: "ייתכן שנדרש מענה חוזר - זוהה דפוס תשובות חוזר (אותה עמדה נבחרה כמעט בכל שאלה).",
    teacherFlagTie: "קיים תיקו בין קטגוריות מובילות - הקוד נקבע לפי סדר קנוני.",
  },
  ar: {
    langToggle: "עברית",
    appName: "بوصلة المسار المهني",
    appTagline: "تشخيص الاهتمامات المهنية · قائم على نموذج RIASEC",

    homeTitle: "بوصلة المسار المهني",
    homeLead:
      "استبيان شامل يساعدك على فهم أي المجالات المهنية والأكاديمية تناسبك أكثر، استنادًا إلى نموذج RIASEC العلمي - نفس النموذج الذي تعتمد عليه أدوات الإرشاد المهني الرائدة في العالم.",
    homeHowTitle: "كيف يعمل؟",
    homeHow1: "📝 520 سؤالًا قصيرًا (مبنية على 30 موضوعًا أساسيًا) - في كل سؤال تختار/ين الإجابة الأنسب لك",
    homeHow2: "⏱️ استبيان طويل - يستغرق حوالي 90-150 دقيقة، يُفضّل تخصيص وقت كافٍ مسبقًا",
    homeHow3: "📊 في النهاية ستحصل/ين على ملف شخصي مع رسم بياني وتفصيل لاهتماماتك",
    homeHow4: "🎓 توصيات بمسارات دراسية ومهن تناسب ملفك الشخصي",
    homeDisclaimerTitle: "معلومة مهمة:",
    homeDisclaimer:
      "هذه أداة لاستكشاف الذات فقط، وليست تشخيصًا نفسيًا أو اختبار موهبة. النتيجة تعكس مجالات اهتمام - وليست وعدًا بالنجاح أو حكمًا على قدراتك.",
    homeStart: "لنبدأ ⟵",
    teacherLoginLink: "دخول المعلمين",

    quizProgress: "سؤال {current} من {total}",
    quizPercentDone: "اكتمل {percent}%",
    quizPrev: "→ السابق",
    quizNext: "التالي ⟵",
    quizFinish: "انتهيت - لعرض النتيجة ⟵",
    detailsTitle: "أوشكت على الانتهاء!",
    detailsLead: "نحتفظ فقط بالاسم والصف - حتى يتمكن معلمك من رؤية النتيجة.",
    detailsNameLabel: "الاسم الكامل",
    detailsNamePlaceholder: "مثال: نور أحمد",
    detailsClassLabel: "الصف",
    detailsClassPlaceholder: "مثال: العاشر-3",
    detailsBack: "→ العودة للأسئلة",
    detailsSubmit: "عرض نتيجتي ✓",
    detailsSubmitting: "جارٍ الإرسال...",
    detailsMissingFields: "الرجاء إدخال الاسم الكامل والصف للحصول على النتيجة",
    submitGenericError: "حدث خطأ. حاول/ي مرة أخرى.",
    submitNetworkError: "مشكلة في الاتصال بالخادم. تحقق/ي من الاتصال وحاول/ي مرة أخرى.",

    resultsFor: "نتيجة {name} · الصف {className}",
    hollandCodeLabel: "رمز هولاند الخاص بك",
    tieNote: "(لديك تعادل بين عدة مجالات - هذا أمر طبيعي تمامًا، يعني فقط أن لديك أكثر من مجال اهتمام رئيسي)",
    strengthsTitle: "نقاط قوتك:",
    workStyleTitle: "أسلوب العمل المفضل:",
    careersTitle: "مسارات دراسية ومهن يجدر التعرف عليها 🎓",
    careersSubtitle: "استنادًا إلى رمز هولاند الخاص بك: {code}",
    breakdownTitle: "تفصيل الدرجات حسب الفئة",
    skillsTitle: "أبرز المهارات وأسلوب العمل",
    skillsSubtitle: "السمات التي برزت أكثر في إجاباتك",
    fieldsTitle: "أبرز مجالات الاهتمام الأكاديمي",
    fieldsSubtitle: "المجالات التي جذبتك أكثر في الاستبيان",
    aiInsightTitle: "✨ تحليل شخصي من الذكاء الاصطناعي",
    disclaimerTitle: "⚠️ تنويه مهم",
    disclaimerBody:
      "هذه أداة لاستكشاف الذات وزيادة الوعي فقط، وليست تشخيصًا نفسيًا أو اختبار موهبة. النتيجة تعكس مجالات اهتمام - وليست قدرة أو موهبة أو وعدًا بالنجاح في أي مهنة. يُنصح باستخدام النتيجة كنقطة انطلاق لمحادثة مع مرشدة تربوية أو الأهل أو المعلمين - وليست قرارًا نهائيًا.",
    downloadPdf: "⬇️ تنزيل النتيجة كملف PDF",
    printAlt: "🖨️ طباعة مباشرة من المتصفح (بديل)",
    teacherFlagTitle: "🔎 لانتباه المعلم:",
    teacherFlagPattern: "قد يكون من المفيد إعادة المحاولة - تم اكتشاف نمط إجابات متكرر (نفس الموضع تقريبًا في كل سؤال).",
    teacherFlagTie: "يوجد تعادل بين الفئات الرائدة - تم تحديد الرمز حسب الترتيب القياسي.",
  },
} as const;

export type TranslationKey = keyof typeof translations.he;

export function interpolate(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key) => String(vars[key] ?? ""));
}
