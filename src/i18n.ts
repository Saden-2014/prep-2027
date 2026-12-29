export type Lang = 'ar' | 'en';

type Dict = {
    brandSub: string;
    brandName: string;
    docTitle: string;
    explain: string;
    solve: string;
    homeKicker: string;
    homeExplainTitle: string;
    homeSolveTitle: string;
    homeExplainSub: string;
    homeSolveSub: string;
    statSubjects: string;
    statLessons: string;
    statQuestions: string;
    homeFoot: string;
    allSubjects: string;
    officialBook: string;
    units: string;
    lessons: string;
    answeredOf: (done: number, total: number) => string;
    keyTerms: string;
    terms: string;
    questions: string;
    answered: string;
    answeredN: (done: number, total: number) => string;
    scoreN: (right: number, total: number) => string;
    scoreLabel: (right: number, total: number) => string;
    correctChip: string;
    wrongChip: string;
    lockedNote: string;
    submitAnswer: string;
    gradeChip: (score: number) => string;
    login: string;
    signup: string;
    signOut: string;
    usernameLabel: string;
    passwordLabel: string;
    authNote: string;
    authSaved: string;
    authBad: string;
    authTaken: string;
    authShortPass: string;
    authWait: string;
    authNoAccount: string;
    authShortUser: string;
    authChars: string;
    forgot: string;
    recover: string;
    codeLabel: string;
    newPassLabel: string;
    codeSavedTitle: string;
    codeSavedNote: string;
    recoverOk: string;
    recoverBad: string;
    recoverNoAccount: string;
    recoverLocked: string;
    admin: string;
    adminTitle: string;
    adminAnswered: string;
    adminPoints: string;
    adminView: string;
    adminDelete: string;
    adminConfirm: string;
    adminBack: string;
    adminEmpty: string;
    adminNoAnswers: string;
    welcomeBack: string;
    statLessonsDone: string;
    statAnswered: string;
    continueLearning: string;
    lessonDoneTitle: string;
    lessonDoneNote: string;
    nextLesson: string;
    solveCta: string;
    backToExplain: string;
    showAnswer: string;
    hideAnswer: string;
    hint: string;
    hideHint: string;
    answerLabel: string;
    placeholder: string;
    clear: string;
    trueLabel: string;
    falseLabel: string;
    myAnswers: string;
    answersEmpty: string;
    answersCount: (n: number) => string;
    memoryWarn: string;
    autoSaved: string;
    saveOff: string;
    soundOn: string;
    soundOff: string;
    showMine: string;
    hideMine: string;
    copyMine: string;
    noAnswersYet: string;
    savedIn: (backend: string) => string;
    videoOpen: string;
    videoNote: string;
    langSwitch: string;
    exams: string;
    examsSub: string;
    stageOct: string;
    stageNov: string;
    stageFinal: string;
    answerModel: string;
    answerNote: string;
    examDuration: string;
    examTotal: string;
    examMarks: (n: number) => string;
    examQuestions: (n: number) => string;
    examSample: string;
    backToExams: string;
    answerSheetLabel: (gov: string, stage: string) => string;
    examPaper: string;
    splashLine: string;
    paperSheetLabel: (gov: string, stage: string) => string;
    examTabRun: string;
    examTabPaper: string;
    examStart: string;
    examStartNote: string;
    examStartCta: string;
    examProgress: (done: number, total: number) => string;
    examNavTitle: string;
    examPrev: string;
    examNext: string;
    examFinish: string;
    examSubmitTitle: string;
    examSubmitNote: (done: number, total: number) => string;
    examSubmitYes: string;
    examCancel: string;
    examLeaveTitle: string;
    examLeaveNote: string;
    examLeaveYes: string;
    examStay: string;
    examResultTitle: string;
    examResultScore: (right: number, total: number) => string;
    examResultPercent: (p: number) => string;
    examUsed: (m: number) => string;
    examReviewTitle: string;
    examYourAnswer: string;
    examCorrectAnswer: string;
    examSkipped: string;
    examModelAnswer: string;
    examRetake: string;
    examOpenPaper: string;
    examSaved: string;
    examResultNote: string;
    examWrittenPlaceholder: string;
    examAutoMarked: string;
    dashTitle: string;
    dashKicker: string;
    dashStreak: (n: number) => string;
    dashNoStreak: string;
    dashAchieve: string;
    dashLessonsDone: string;
    dashAnswered: string;
    dashCorrect: string;
    dashExams: string;
    dashSubjects: string;
    dashRecent: string;
    dashBadges: string;
    dashEmpty: string;
    dashExamLine: (r: number, total: number) => string;
    dashLessonKind: string;
    dashExamKind: string;
    dashLocked: string;
    badgeFirstLesson: string;
    badgeTen: string;
    badgeFifty: string;
    badgeFullLesson: string;
    badgeFirstExam: string;
    badgeFiveExams: string;
    badgeStreak: string;
    badgeSubject: string;
    dashOpen: string;
    searchPlaceholder: string;
    searchEmpty: string;
    marksTitle: string;
    marksEmpty: string;
    markAdd: string;
    markRemove: string;
    themeToggle: string;
    menuLabel: string;
    menuTitle: string;
    closeLabel: string;
    gradeLabel: string;
    onboardTitle: string;
    onboardNote: string;
    stepCountry: string;
    stepGrade: string;
    trackLabel: string;
    nextLabel: string;
    backLabel: string;
    saveLabel: string;
    changeLabel: string;
    soonTitle: string;
    soonNote: string;
    soonCta: string;
    soonGrade: (g: string) => string;
    railOpen: string;
    navHome: string;
    navSubjects: string;
    navProgress: string;
    navExams: string;
    navPlan: string;
    railRecent: string;
    openSubject: string;
    booksTitle: string;
    booksSub: string;
    booksNote: string;
    bookOpen: string;
    booksBtn: string;
    quickTitle: string;
    quickSub: string;
    quickStart: string;
    quickCount: (n: number) => string;
    quickNeed: string;
    quickResult: string;
    dailyGoal: string;
    dailyGoalDone: (n: number, total: number) => string;
    dailyGoalHit: string;
    weakTitle: string;
    weakEmpty: string;
    weakNote: string;
    gamesTitle: string;
    gamesSub: string;
    gameMemory: string;
    gameMemorySub: string;
    gameVocab: string;
    gameVocabSub: string;
    gameMoves: (n: number) => string;
    gameScore: (n: number, total: number) => string;
    gameWon: string;
    gameAgain: string;
    gameNoTerms: string;
    gameWhichTerm: string;
    gameMath: string;
    gameMathSub: string;
    gameSpell: string;
    gameSpellSub: string;
    spellClue: string;
    spellBuild: string;
    spellRight: string;
    spellWrong: (w: string) => string;
    spellNext: string;
    spellAgain: string;
    gameLogic: string;
    gameLogicSub: string;
    logicWhatNext: string;
    logicAgain: string;
    gameGeo: string;
    gameGeoSub: string;
    geoCapitalOf: (c: string) => string;
    geoAgain: string;
    gameMathAsk: string;
    gameTimeLeft: (s: number) => string;
    mistakesTitle: string;
    mistakesSub: string;
    mistakesEmpty: string;
    mistakesOpen: string;
    loading: string;
    reportTitle: string;
    reportSub: string;
    reportAttempts: string;
    reportAvg: string;
    reportBest: string;
    reportQuestions: string;
    reportTime: string;
    reportTrend: string;
    reportBySubject: string;
    reportEmpty: string;
    reportMin: (n: number) => string;
    reportList: string;
    dailyChallenge: string;
    dailyChallengeSub: string;
    dailyChallengeGo: string;
    dailyChallengeDone: (r: number, total: number) => string;
    dailyChallengeAgain: string;
    adminSearch: string;
    adminSort: string;
    adminSortAnswered: string;
    adminSortName: string;
    adminExport: string;
    adminSummary: string;
    adminExams: string;
    adminLessons: string;
    adminLast: string;
    notesTitle: string;
    notesPh: string;
    notesHint: string;
    notesSaved: string;
    notesMine: string;
    notesMineSub: string;
    notesEmpty: string;
    recTitle: string;
    recSub: string;
    recStart: string;
    originalChip: (l: string) => string;
    unit: string;
};

const ar: Dict = {
    brandName: 'دحدوحي',
    docTitle: 'دحدوحي — منصة مذاكرة',
    brandSub: 'منصة مذاكرة · الترم الأول',
    explain: 'شرح',
    solve: 'حل',
    homeKicker: 'كتب الوزارة · 2026 / 2027',
    homeExplainTitle: 'شرح الدروس',
    homeSolveTitle: 'حل الأسئلة',
    homeExplainSub: 'كل مواد صفك الترم الأول: الأسئلة والامتحانات الأول، وبعدها شرح قصير لكل جزء من الدرس.',
    homeSolveSub: 'كل درس فيه اختيار من متعدد، صح أو خطأ، أكمل، علّل، ومسائل. الإجابة بتفتح لما تضغط.',
    statSubjects: 'مواد',
    statLessons: 'درس',
    statQuestions: 'سؤال',
    homeFoot: 'المحتوى متوافق مع كتب وزارة التربية والتعليم للصف الثاني الإعدادي، الفصل الدراسي الأول.',
    allSubjects: 'كل المواد',
    officialBook: 'الكتاب المدرسي الرسمي',
    units: 'وحدات',
    lessons: 'دروس',
    answeredOf: (done, total) => `${done} من ${total} تمت الإجابة`,
    keyTerms: 'المصطلحات',
    terms: 'مصطلح',
    questions: 'سؤال',
    answered: 'تمت الإجابة',
    answeredN: (done, total) => `جاوبت ${done} من ${total}`,
    scoreN: (right, total) => `صح ${right} من ${total}`,
    scoreLabel: (right, total) => `سكورك ${right} من ${total}`,
    correctChip: 'إجابة صحيحة',
    wrongChip: 'إجابة غلط',
    lockedNote: 'الإجابة اتقفلت ومش هتقدر تغيّرها',
    submitAnswer: 'سلّم الإجابة',
    gradeChip: (score) => `درجتك ${score} من 1`,
    login: 'دخول',
    signup: 'تسجيل جديد',
    signOut: 'خروج',
    usernameLabel: 'اسم المستخدم',
    passwordLabel: 'كلمة السر',
    authNote: 'من غير إيميل. الاسم ٣ حروف على الأقل، إنجليزي، والباسورد ٦ حروف على الأقل',
    authSaved: 'إجاباتك وسكورك محفوظين على حسابك',
    authBad: 'اسم المستخدم أو كلمة السر مش مظبوطين',
    authTaken: 'الاسم ده متاخد — جرّب اسم تاني',
    authShortPass: 'كلمة السر لازم ٦ حروف أو أكتر',
    authWait: 'جرّب تاني بعد شوية (الموقع مستلم تسجيلات كتير دلوقتي)',
    authNoAccount: 'مفيش حساب بالاسم ده — اعمل حساب جديد',
    authShortUser: 'اسم المستخدم لازم ٣ حروف على الأقل',
    authChars: 'اسم المستخدم بحروف وأرقام إنجليزي بس (من غير مسافات)',
    forgot: 'نسيت كلمة السر؟',
    recover: 'استرجاع الحساب',
    codeLabel: 'كود الاسترجاع',
    newPassLabel: 'كلمة سر جديدة',
    codeSavedTitle: 'احفظ الكود ده',
    codeSavedNote: 'ده كود الاسترجاع بتاعك. لو نسيت كلمة السر هتحتاجه مع اسم المستخدم عشان ترجع حسابك. مش هيظهر تاني.',
    recoverOk: 'تم — كلمة السر اتغيرت، تقدر تدخل بيها دلوقتي',
    recoverBad: 'الكود غلط',
    recoverNoAccount: 'مفيش حساب بالاسم ده',
    recoverLocked: 'محاولات كتير غلط — حاول تاني بعد شوية',
    admin: 'الإدارة',
    adminTitle: 'الطلبة',
    adminAnswered: 'إجابة',
    adminPoints: 'درجة',
    adminView: 'الإجابات',
    adminDelete: 'حذف',
    adminConfirm: 'متأكد؟ الحساب وكل إجاباته هيتمسحوا نهائيًا',
    adminBack: 'رجوع',
    adminEmpty: 'مفيش طلبة مسجلين لسه',
    adminNoAnswers: 'الطالب ده لسه مجاوبش حاجة',
    welcomeBack: 'أهلًا بيك',
    statLessonsDone: 'درس بدأته',
    statAnswered: 'سؤال متجاوب',
    continueLearning: 'كمّل من حيث وقفت',
    lessonDoneTitle: 'خلصت الدرس',
    lessonDoneNote: 'إجاباتك اتقفلت واتحفظت على حسابك. راجع الشرح لو حبيت تثبّت الحاجة قبل الدرس اللي بعده.',
    nextLesson: 'الدرس اللي بعده',
    solveCta: 'حل أسئلة الدرس',
    backToExplain: 'الشرح',
    showAnswer: 'اعرض الإجابة',
    hideAnswer: 'اخفي الإجابة',
    hint: 'تلميح',
    hideHint: 'اخفي التلميح',
    answerLabel: 'الإجابة',
    placeholder: 'اكتب إجابتك هنا…',
    clear: 'مسح',
    trueLabel: 'صح',
    falseLabel: 'خطأ',
    myAnswers: 'إجاباتي',
    answersEmpty: 'لسه مفيش إجابات. اختياراتك وكتابتك بتتحفظ أول بأول.',
    answersCount: (n) => `${n} إجابة`,
    memoryWarn: 'العارض بيمنع تخزين المتصفح، فالإجابات بتضيع لو قفلت الصفحة أو عملت تحديث. انسخها قبل ما تمشي.',
    autoSaved: 'بيتحفظ تلقائيًا ✓',
    soundOn: 'الصوت شغال — اضغط للكتم',
    soundOff: 'الصوت مكتوم — اضغط للتشغيل',
    saveOff: 'الحفظ مش شغال هنا — افتح اللينك في Chrome أو Safari عشان إجاباتك تفضل محفوظة.',
    showMine: 'اعرض إجاباتي',
    hideMine: 'اخفي إجاباتي',
    copyMine: 'انسخ إجاباتي',
    noAnswersYet: 'لسه مفيش إجابات.',
    savedIn: (b) => (b === 'device' ? 'محفوظة على جهازك' : b === 'sessionStorage' ? 'محفوظة طول الجلسة' : b === 'memory' ? 'محفوظة طول ما الصفحة مفتوحة' : 'محفوظة في المتصفح'),
    videoOpen: 'اضغط لتشغيل الفيديو في تاب جديد',
    videoNote: 'العارض بيمنع تشغيل فيديو من موقع تاني جوه الصفحة، فالفيديو بيفتح في Google Drive.',
    langSwitch: 'لغة الموقع',
    originalChip: (l) => (l === 'en' ? 'الشرح ده بالإنجليزي' : 'This lesson is in Arabic'),
    unit: 'الوحدة',
    exams: 'امتحانات',
    examsSub: 'امتحانات المحافظات: أكتوبر، نوفمبر، والنهائي — ورقة الأسئلة كصورة ونموذج الإجابة كصورة.',
    stageOct: 'أكتوبر',
    stageNov: 'نوفمبر',
    stageFinal: 'النهائي',
    answerModel: 'نموذج الإجابة',
    answerNote: 'اضغط على الصورة تكبير، ولو عايز تحفظها في صور الموبايل اضغط عليها مطولًا.',
    examDuration: 'الزمن',
    examTotal: 'الدرجة',
    examMarks: (n) => `${n} درجة`,
    examQuestions: (n) => `${n} سؤال`,
    examSample: 'نماذج مكتوبة على نمط ورقة امتحان المحافظة، مش أوراق رسمية من الوزارة.',
    backToExams: 'كل الامتحانات',
    answerSheetLabel: (gov, stage) => `نموذج إجابة ${gov} — ${stage}`,
    examPaper: 'ورقة الأسئلة',
    splashLine: 'مواد صفك — شرح وحل وامتحانات.',
    paperSheetLabel: (gov, stage) => `ورقة أسئلة ${gov} — ${stage}`,
    examTabRun: 'حل الامتحان',
    examTabPaper: 'ورقة الأسئلة',
    examStart: 'امتحن نفسك',
    examStartNote: 'امتحن نفسك بنفس زمن الورقة. أسئلة الاختيار بتتصحح فورًا وبتشوف الإجابة الصح وليه، والأسئلة المقالية بتظهر لك إجابة نموذجية تراجع بيها.',
    examStartCta: 'ابدأ الامتحان',
    examProgress: (done, total) => `${done} من ${total}`,
    examNavTitle: 'شبكة الأسئلة',
    examPrev: 'السابق',
    examNext: 'التالي',
    examFinish: 'سلّم الامتحان',
    examSubmitTitle: 'تسليم الامتحان؟',
    examSubmitNote: (done, total) => `جاوبت ${done} من ${total}. اللي مش متجاوب مش هيتحسب في الدرجة.`,
    examSubmitYes: 'أيوه، سلّم',
    examCancel: 'راجع تاني',
    examLeaveTitle: 'تخرج من الامتحان؟',
    examLeaveNote: 'إجابات المحاولة دي هتضيع وترجع للبداية.',
    examLeaveYes: 'اخرج',
    examStay: 'أكمل',
    examResultTitle: 'نتيجتك',
    examResultScore: (right, total) => `${right} من ${total}`,
    examResultPercent: (p) => `${p}%`,
    examUsed: (m) => `استغرقت ${m} دقيقة`,
    examReviewTitle: 'مراجعة الإجابات',
    examYourAnswer: 'إجابتك',
    examCorrectAnswer: 'الإجابة الصحيحة',
    examSkipped: 'ماجاوبتش',
    examModelAnswer: 'الإجابة النموذجية',
    examRetake: 'أعد المحاولة',
    examOpenPaper: 'الورقة الرسمية',
    examSaved: 'النتيجة اتحفظت في حسابك',
    examResultNote: 'الدرجة محسوبة على أسئلة الاختيار من متعدد. راجع المقالي مع الإجابة النموذجية اللي تحت.',
    examWrittenPlaceholder: 'اكتب إجابتك هنا',
    examAutoMarked: 'بتتصحح فورًا',
    dashTitle: 'تقدمي',
    dashKicker: 'لوحة الطالب',
    dashStreak: (n) => `${n} يوم ورا بعض`,
    dashNoStreak: 'ابدأ سلسلتك النهاردة',
    dashAchieve: 'نسبة الإنجاز',
    dashLessonsDone: 'درس فيه إجابات',
    dashAnswered: 'سؤال متجاوب',
    dashCorrect: 'إجابات صح',
    dashExams: 'امتحانات خلصتها',
    dashSubjects: 'تقدمك في المواد',
    dashRecent: 'آخر نشاط',
    dashBadges: 'الإنجازات',
    dashEmpty: 'لسه مافيش نشاط. افتح أي درس وابدأ.',
    dashExamLine: (r, total) => `${r} من ${total}`,
    dashLessonKind: 'درس',
    dashExamKind: 'امتحان',
    dashLocked: 'لسه مقفول',
    badgeFirstLesson: 'أول درس',
    badgeTen: '١٠ إجابات',
    badgeFifty: '٥٠ إجابة',
    badgeFullLesson: 'درس كامل صح',
    badgeFirstExam: 'أول امتحان',
    badgeFiveExams: '٥ امتحانات',
    badgeStreak: '٣ أيام ورا بعض',
    badgeSubject: 'مادة كاملة',
    dashOpen: 'افتح لوحة تقدمي',
    searchPlaceholder: 'دوّر على درس أو مصطلح',
    searchEmpty: 'مفيش نتايج. جرّب كلمة تانية.',
    marksTitle: 'الدروس المحفوظة',
    marksEmpty: 'لسه مفيش دروس محفوظة. اضغط النجمة في أي درس.',
    markAdd: 'احفظ الدرس',
    markRemove: 'شيل من المحفوظ',
    themeToggle: 'الوضع الفاتح أو الغامق',
    menuLabel: 'القائمة',
    menuTitle: 'الحساب والإعدادات',
    closeLabel: 'إغلاق',
    gradeLabel: 'الصف والمنهج',
    onboardTitle: 'خلّينا نجهّز مساحتك',
    onboardNote: 'اختار البلد والمنهج والصف. تقدر تغيّرهم في أي وقت من القائمة.',
    stepCountry: 'البلد والمنهج',
    stepGrade: 'المرحلة والصف',
    trackLabel: 'الشعبة',
    nextLabel: 'التالي',
    backLabel: 'رجوع',
    saveLabel: 'احفظ',
    changeLabel: 'تغيير',
    soonTitle: 'المحتوى بيتجهز',
    soonNote: 'بنضيف كل صف من كتب الوزارة درس درس. لحد ما يوصل محتوى الصف ده، تقدر تذاكر تانية إعدادي اللي جاهزة بالكامل.',
    soonCta: 'افتح تانية إعدادي',
    soonGrade: (g) => `الصف المختار: ${g}`,
    railOpen: 'المواد',
    navHome: 'بيتي',
    navSubjects: 'المواد',
    navProgress: 'تقدّمي',
    navExams: 'امتحانات',
    navPlan: 'المخطط',
    railRecent: 'آخر اللي فتحته',
    openSubject: 'افتح المادة',
    booksTitle: 'الكتب الرسمية',
    booksSub: 'كتب الوزارة للصف الثاني الإعدادي — الترم الأول',
    booksNote: 'دي روابط كتب الوزارة الرسمية زي ما هي. بتفتح في تاب جديد.',
    bookOpen: 'افتح الكتاب',
    booksBtn: 'الكتب',
    quickTitle: 'امتحان سريع',
    quickSub: 'اختار المادة وعدد الأسئلة، وهنجيب لك أسئلة عشوائية من دروسها.',
    quickStart: 'ابدأ',
    quickCount: (n) => `${n} سؤال`,
    quickNeed: 'اختار مادة الأول',
    quickResult: 'نتيجة الامتحان السريع',
    dailyGoal: 'هدف اليوم',
    dailyGoalDone: (n, total) => `${n} من ${total} سؤال`,
    dailyGoalHit: 'وصلت هدف النهاردة ✓',
    weakTitle: 'مواضيع محتاجة مراجعة',
    weakEmpty: 'لسه مفيش بيانات كفاية. جاوب ٣ أسئلة على الأقل في أي درس وهنقترح عليك.',
    weakNote: 'الدروس اللي نسبة إجاباتك الصح فيها أقل من ٦٠٪.',
    gamesTitle: 'ألعاب تعليمية',
    gamesSub: 'ألعاب قصيرة من مصطلحات دروسك — دقيقتين وتكسب نجوم.',
    gameMemory: 'لعبة الذاكرة',
    gameMemorySub: 'اقلب الكروت ووصّل المصطلح بتعريفه',
    gameVocab: 'تحدي المصطلحات',
    gameVocabSub: 'اقرا التعريف واختار المصطلح الصح',
    gameMoves: (n) => `${n} محاولة`,
    gameScore: (n, total) => `${n} / ${total}`,
    gameWon: 'خلصت!',
    gameAgain: 'العب تاني',
    gameNoTerms: 'المادة دي مفيهاش مصطلحات كفاية للعبة. جرّب مادة تانية.',
    gameWhichTerm: 'اختار المصطلح اللي يطابق التعريف',
    gameMath: 'تحدي الرياضيات',
    gameMathSub: '١٠ مسائل في دقيقة — اختار الإجابة الصح',
    gameSpell: 'تهجئة',
    gameSpellSub: 'ركّب الكلمة الإنجليزية من حروفها — ٨ كلمات.',
    spellClue: 'المعنى',
    spellBuild: 'اضغط الحروف بالترتيب',
    spellRight: 'صح ✓',
    spellWrong: (w) => `غلط — الكلمة: ${w}`,
    spellNext: 'التالي',
    spellAgain: 'العب تاني',
    gameLogic: 'منطق',
    gameLogicSub: 'كمّل المتتابعة واختار الرقم اللي بعدها — ٨ أسئلة.',
    logicWhatNext: 'إيه اللي بعدها؟',
    logicAgain: 'العب تاني',
    gameGeo: 'جغرافيا',
    gameGeoSub: 'عواصم الدول العربية — ٨ أسئلة.',
    geoCapitalOf: (c) => `إيه عاصمة ${c}؟`,
    geoAgain: 'العب تاني',
    gameMathAsk: 'كام الناتج؟',
    gameTimeLeft: (s) => `فاضل ${s} ثانية`,
    mistakesTitle: 'أخطائي',
    mistakesSub: 'كل الأسئلة اللي جاوبتها غلط، مع الإجابة الصح والسبب، عشان تراجعها في دقيقة.',
    mistakesEmpty: 'مفيش أخطاء مسجلة. أي سؤال تجاوبه غلط هيظهر هنا لوحده.',
    mistakesOpen: 'افتح الدرس',
    loading: 'بيحمّل…',
    reportTitle: 'تقارير الأداء',
    reportSub: 'كل امتحان وامتحان سريع عملته، بنتيجته ووقته، ومتوسطك.',
    reportAttempts: 'محاولات',
    reportAvg: 'المتوسط',
    reportBest: 'أفضل نتيجة',
    reportQuestions: 'أسئلة',
    reportTime: 'وقت',
    reportTrend: 'آخر النتائج',
    reportBySubject: 'بالمادة',
    reportEmpty: 'لسه مفيش امتحانات مسجلة. اعمل امتحان سريع أو ورقة امتحان وهتلاقي تقريرك هنا.',
    reportMin: (n) => `${n} دقيقة`,
    reportList: 'كل المحاولات',
    dailyChallenge: 'تحدي اليوم',
    dailyChallengeSub: '٥ أسئلة كل يوم من موادك. نتيجتك بتتحفظ وتشوفها بكرة.',
    dailyChallengeGo: 'ابدأ التحدي',
    dailyChallengeDone: (r, total) => `عملت ${r} من ${total} النهاردة`,
    dailyChallengeAgain: 'تعالى بكرة لتحدي جديد',
    adminSearch: 'دوّر باسم الطالب',
    adminSort: 'ترتيب',
    adminSortAnswered: 'الأكتر إجابات',
    adminSortName: 'الاسم',
    adminExport: 'تصدير CSV',
    adminSummary: 'ملخص الطالب',
    adminExams: 'امتحانات',
    adminLessons: 'دروس فيها إجابات',
    adminLast: 'آخر نشاط',
    notesTitle: 'ملاحظاتي على الدرس',
    notesPh: 'اكتب هنا اللي عايز تفتكره من الدرس…',
    notesHint: 'بتتحفظ على جهازك، وترجعلك كل مرة تفتح الدرس.',
    notesSaved: 'اتحفظت ✓',
    notesMine: 'ملاحظاتي',
    notesMineSub: 'آخر الدروس اللي كتبت فيها.',
    notesEmpty: 'لسه مفيش ملاحظات. افتح أي درس واكتب ملاحظتك.',
    recTitle: 'مرشح لك',
    recSub: 'الدروس اللي تبدأ بيها النهاردة — الأقل تقدمًا الأول.',
    recStart: 'ابدأ',
};

const en: Dict = {
    brandName: 'DAHDOHY',
    docTitle: 'DAHDOHY — Study platform',
    brandSub: 'Study platform · Term 1',
    explain: 'Explain',
    solve: 'Solve',
    homeKicker: 'Ministry books · 2026 / 2027',
    homeExplainTitle: 'Explain',
    homeSolveTitle: 'Solve',
    homeExplainSub: 'Every subject for the first term: key terms first, then a short explanation of each part of the lesson.',
    homeSolveSub: 'Every lesson has multiple choice, true or false, fill in, explain why and problems. Answers open when you press.',
    statSubjects: 'subjects',
    statLessons: 'lessons',
    statQuestions: 'questions',
    homeFoot: 'Content follows the Egyptian Ministry of Education student books for the second preparatory grade, first term.',
    allSubjects: 'All subjects',
    officialBook: 'Official student book',
    units: 'units',
    lessons: 'lessons',
    answeredOf: (done, total) => `${done} of ${total} answered`,
    keyTerms: 'Key terms',
    terms: 'terms',
    questions: 'questions',
    answered: 'answered',
    answeredN: (done, total) => `Answered ${done}/${total}`,
    scoreN: (right, total) => `Correct ${right}/${total}`,
    scoreLabel: (right, total) => `Score ${right} of ${total}`,
    correctChip: 'Correct',
    wrongChip: 'Wrong',
    lockedNote: 'Locked — you cannot change this answer',
    submitAnswer: 'Submit answer',
    gradeChip: (score) => `Your score ${score} of 1`,
    login: 'Log in',
    signup: 'Sign up',
    signOut: 'Log out',
    usernameLabel: 'Username',
    passwordLabel: 'Password',
    authNote: 'No email needed. Username 3+ English characters, password 6+',
    authSaved: 'Your answers and score are saved to your account',
    authBad: 'Wrong username or password',
    authTaken: 'That username is taken — try another',
    authShortPass: 'Password needs at least 6 characters',
    authWait: 'Please try again in a minute',
    authNoAccount: 'No account with that username — create one',
    authShortUser: 'Username needs at least 3 characters',
    authChars: 'Use English letters, numbers, dot or dash only',
    forgot: 'Forgot password?',
    recover: 'Recover account',
    codeLabel: 'Recovery code',
    newPassLabel: 'New password',
    codeSavedTitle: 'Save this code',
    codeSavedNote: 'This is your recovery code. If you forget your password you need it with your username to get back in. It will not be shown again.',
    recoverOk: 'Done — your password changed, you can log in now',
    recoverBad: 'Wrong code',
    recoverNoAccount: 'No account with that username',
    recoverLocked: 'Too many tries — wait a bit and try again',
    admin: 'Admin',
    adminTitle: 'Students',
    adminAnswered: 'answered',
    adminPoints: 'points',
    adminView: 'Answers',
    adminDelete: 'Delete',
    adminConfirm: 'Sure? The account and all its answers are deleted for good',
    adminBack: 'Back',
    adminEmpty: 'No students yet',
    adminNoAnswers: 'This student has not answered anything yet',
    welcomeBack: 'Welcome back',
    statLessonsDone: 'lessons started',
    statAnswered: 'questions answered',
    continueLearning: 'Continue where you left off',
    lessonDoneTitle: 'Lesson complete',
    lessonDoneNote: 'Your answers are locked and saved to your account. Revisit the explanation before moving on.',
    nextLesson: 'Next lesson',
    solveCta: 'Solve this lesson',
    backToExplain: 'Explanation',
    showAnswer: 'Show answer',
    hideAnswer: 'Hide answer',
    hint: 'Hint',
    hideHint: 'Hide hint',
    answerLabel: 'Answer',
    placeholder: 'Write your answer here…',
    clear: 'Clear',
    trueLabel: 'True',
    falseLabel: 'False',
    myAnswers: 'My answers',
    answersEmpty: 'Nothing answered yet. Your choices and writing are kept as you go.',
    answersCount: (n) => `${n} answer${n === 1 ? '' : 's'}`,
    memoryWarn: 'This viewer blocks browser storage, so answers are lost if you close or reload the page. Copy them before you leave.',
    autoSaved: 'Saves automatically ✓',
    soundOn: 'Sound on — tap to mute',
    soundOff: 'Sound muted — tap to turn on',
    saveOff: 'Saving is off here — open the link in Chrome or Safari so your answers stay saved.',
    showMine: 'Show my answers',
    hideMine: 'Hide my answers',
    copyMine: 'Copy my answers',
    noAnswersYet: 'No answers written yet.',
    savedIn: (b) => (b === 'device' ? 'saved on your device' : b === 'sessionStorage' ? 'saved for this session' : b === 'memory' ? 'kept only while this page stays open' : 'saved in this browser'),
    videoOpen: 'Tap to play the video in a new tab',
    videoNote: 'The viewer blocks embedded players from other sites, so the video opens in Google Drive.',
    langSwitch: 'Site language',
    originalChip: (l) => (l === 'en' ? 'This lesson is in English' : 'الدرس ده بالعربي'),
    unit: 'Unit',
    exams: 'Exams',
    examsSub: 'Governorate exams: October, November and the final — the full paper and the answer sheet as images.',
    stageOct: 'October',
    stageNov: 'November',
    stageFinal: 'Final',
    answerModel: 'Answer sheet',
    answerNote: 'Tap an image to enlarge it; to save it to your phone photos, press and hold it.',
    examDuration: 'Time',
    examTotal: 'Total',
    examMarks: (n) => `${n} ${n === 1 ? 'mark' : 'marks'}`,
    examQuestions: (n) => `${n} questions`,
    examSample: 'Papers written in the style of a governorate exam — not official ministry papers.',
    backToExams: 'All exams',
    answerSheetLabel: (gov, stage) => `Answer sheet — ${gov}, ${stage}`,
    examPaper: 'Question paper',
    splashLine: 'All subjects — explanations, practice and governorate exams.',
    paperSheetLabel: (gov, stage) => `Question paper — ${gov}, ${stage}`,
    examTabRun: 'Take the exam',
    examTabPaper: 'Question paper',
    examStart: 'Test yourself',
    examStartNote: 'Sit the paper with its real time limit. Multiple-choice questions are marked instantly with the correct answer and why; written questions show the model answer to check against.',
    examStartCta: 'Start the exam',
    examProgress: (done, total) => `${done} of ${total}`,
    examNavTitle: 'Question grid',
    examPrev: 'Previous',
    examNext: 'Next',
    examFinish: 'Submit',
    examSubmitTitle: 'Submit the exam?',
    examSubmitNote: (done, total) => `You answered ${done} of ${total}. Anything left blank is not counted.`,
    examSubmitYes: 'Yes, submit',
    examCancel: 'Keep going',
    examLeaveTitle: 'Leave the exam?',
    examLeaveNote: 'This attempt will be lost and you go back to the start.',
    examLeaveYes: 'Leave',
    examStay: 'Stay',
    examResultTitle: 'Your result',
    examResultScore: (right, total) => `${right} of ${total}`,
    examResultPercent: (p) => `${p}%`,
    examUsed: (m) => `Took ${m} min`,
    examReviewTitle: 'Answer review',
    examYourAnswer: 'Your answer',
    examCorrectAnswer: 'Correct answer',
    examSkipped: 'Not answered',
    examModelAnswer: 'Model answer',
    examRetake: 'Try again',
    examOpenPaper: 'The paper',
    examSaved: 'Saved to your account',
    examResultNote: 'The score covers the multiple-choice questions. Check the written ones against the model answers below.',
    examWrittenPlaceholder: 'Write your answer here',
    examAutoMarked: 'marked instantly',
    dashTitle: 'My progress',
    dashKicker: 'Student dashboard',
    dashStreak: (n) => `${n}-day streak`,
    dashNoStreak: 'Start your streak today',
    dashAchieve: 'Achievement',
    dashLessonsDone: 'lessons started',
    dashAnswered: 'questions answered',
    dashCorrect: 'correct answers',
    dashExams: 'exams finished',
    dashSubjects: 'Progress by subject',
    dashRecent: 'Recent activity',
    dashBadges: 'Badges',
    dashEmpty: 'Nothing yet. Open a lesson to get going.',
    dashExamLine: (r, total) => `${r} of ${total}`,
    dashLessonKind: 'Lesson',
    dashExamKind: 'Exam',
    dashLocked: 'Locked',
    badgeFirstLesson: 'First lesson',
    badgeTen: '10 answers',
    badgeFifty: '50 answers',
    badgeFullLesson: 'A perfect lesson',
    badgeFirstExam: 'First exam',
    badgeFiveExams: '5 exams',
    badgeStreak: '3-day streak',
    badgeSubject: 'A full subject',
    dashOpen: 'Open my progress',
    searchPlaceholder: 'Search lessons or terms',
    searchEmpty: 'No matches. Try another word.',
    marksTitle: 'Saved lessons',
    marksEmpty: 'Nothing saved yet. Tap the star in a lesson.',
    markAdd: 'Save lesson',
    markRemove: 'Remove from saved',
    themeToggle: 'Light or dark mode',
    menuLabel: 'Menu',
    menuTitle: 'Account and settings',
    closeLabel: 'Close',
    gradeLabel: 'Grade and curriculum',
    onboardTitle: 'Let us set up your space',
    onboardNote: 'Pick your country, curriculum and grade. You can change them any time from the menu.',
    stepCountry: 'Country and curriculum',
    stepGrade: 'Stage and grade',
    trackLabel: 'Track',
    nextLabel: 'Next',
    backLabel: 'Back',
    saveLabel: 'Save',
    changeLabel: 'Change',
    soonTitle: 'Content is being prepared',
    soonNote: 'We add each grade lesson by lesson from the ministry books. Until this grade is ready, you can study Prep 2, which is complete.',
    soonCta: 'Open Prep 2',
    soonGrade: (g) => `Selected grade: ${g}`,
    railOpen: 'Subjects',
    navHome: 'Home',
    navSubjects: 'Subjects',
    navProgress: 'Progress',
    navExams: 'Exams',
    navPlan: 'Planner',
    railRecent: 'Recently opened',
    openSubject: 'Open subject',
    booksTitle: 'Official books',
    booksSub: 'Ministry books, Term 1',
    booksNote: 'These are the official ministry book links, unchanged. They open in a new tab.',
    bookOpen: 'Open the book',
    booksBtn: 'Books',
    quickTitle: 'Quick quiz',
    quickSub: 'Pick a subject and how many questions; we pull random questions from its lessons.',
    quickStart: 'Start',
    quickCount: (n) => `${n} questions`,
    quickNeed: 'Pick a subject first',
    quickResult: 'Quick quiz result',
    dailyGoal: "Today's goal",
    dailyGoalDone: (n, total) => `${n} of ${total} questions`,
    dailyGoalHit: 'Goal reached today ✓',
    weakTitle: 'Topics to review',
    weakEmpty: 'Not enough data yet. Answer at least 3 questions in a lesson and we will suggest some.',
    weakNote: 'Lessons where your correct-answer rate is under 60%.',
    gamesTitle: 'Learning games',
    gamesSub: 'Short games built from your lessons — two minutes, earn stars.',
    gameMemory: 'Memory match',
    gameMemorySub: 'Flip the cards and pair each term with its meaning',
    gameVocab: 'Term challenge',
    gameVocabSub: 'Read the meaning and pick the right term',
    gameMoves: (n) => `${n} moves`,
    gameScore: (n, total) => `${n} / ${total}`,
    gameWon: 'All done!',
    gameAgain: 'Play again',
    gameNoTerms: 'This subject has too few terms for the game. Try another subject.',
    gameWhichTerm: 'Pick the term that matches the meaning',
    gameMath: 'Math challenge',
    gameMathSub: '10 sums in one minute — pick the right answer',
    gameSpell: 'Spelling',
    gameSpellSub: 'Build the English word from its letters — 8 words.',
    spellClue: 'Meaning',
    spellBuild: 'Tap the letters in order',
    spellRight: 'Correct ✓',
    spellWrong: (w) => `Not quite — the word is ${w}`,
    spellNext: 'Next',
    spellAgain: 'Play again',
    gameLogic: 'Logic',
    gameLogicSub: 'Continue the sequence and pick the next number — 8 rounds.',
    logicWhatNext: 'What comes next?',
    logicAgain: 'Play again',
    gameGeo: 'Geography',
    gameGeoSub: 'Capitals of the Arab world — 8 questions.',
    geoCapitalOf: (c) => `What is the capital of ${c}?`,
    geoAgain: 'Play again',
    gameMathAsk: 'What is the result?',
    gameTimeLeft: (s) => `${s}s left`,
    mistakesTitle: 'My mistakes',
    mistakesSub: 'Every question you answered wrong, with the right answer and why, so you can fix it in a minute.',
    mistakesEmpty: 'No mistakes recorded. Anything you get wrong shows up here on its own.',
    mistakesOpen: 'Open the lesson',
    loading: 'Loading…',
    reportTitle: 'Performance report',
    reportSub: 'Every exam and quick quiz you sat, with its score and time, plus your average.',
    reportAttempts: 'attempts',
    reportAvg: 'Average',
    reportBest: 'Best',
    reportQuestions: 'questions',
    reportTime: 'time',
    reportTrend: 'Latest results',
    reportBySubject: 'By subject',
    reportEmpty: 'No exams recorded yet. Try a quick quiz or a paper and your report shows up here.',
    reportMin: (n) => `${n} min`,
    reportList: 'All attempts',
    dailyChallenge: "Today's challenge",
    dailyChallengeSub: 'Five questions a day from your subjects. Your score is kept for the day.',
    dailyChallengeGo: 'Start the challenge',
    dailyChallengeDone: (r, total) => `You scored ${r} of ${total} today`,
    dailyChallengeAgain: 'Come back tomorrow for a new one',
    adminSearch: 'Search students',
    adminSort: 'Sort',
    adminSortAnswered: 'Most answered',
    adminSortName: 'Name',
    adminExport: 'Export CSV',
    adminSummary: 'Student summary',
    adminExams: 'exams',
    adminLessons: 'lessons with answers',
    adminLast: 'Last activity',
    notesTitle: 'My notes on this lesson',
    notesPh: 'Write what you want to remember from this lesson…',
    notesHint: 'Saved on this device and shown every time you open the lesson.',
    notesSaved: 'Saved ✓',
    notesMine: 'My notes',
    notesMineSub: 'Lessons you wrote notes on.',
    notesEmpty: 'No notes yet. Open a lesson and write one.',
    recTitle: 'Recommended for you',
    recSub: 'Lessons worth starting today — least progress first.',
    recStart: 'Start',
};

export const T: Record<Lang, Dict> = { ar, en };

const ORD = ['الأول', 'الثاني', 'الثالث', 'الرابع', 'الخامس', 'السادس', 'السابع', 'الثامن', 'التاسع', 'العاشر'];

/** "Lesson 3" becomes «الدرس الثالث» in Arabic, and «الدرس الثالث» becomes "Lesson 3" in English. */
export function lessonNo(n: string, lang: Lang): string {
    if (lang === 'en') {
        if (/\d/.test(n)) return n;
        const i = ORD.indexOf(n.replace(/^الدرس\s+/, '').trim());
        return i >= 0 ? `Lesson ${i + 1}` : n;
    }
    const m = /(\d+)/.exec(n);
    const i = m ? Number(m[1]) : 0;
    return i && ORD[i - 1] ? `الدرس ${ORD[i - 1]}` : n;
}

const KEY = 'p2-lang';

/* The language belongs to the student, not to the tab: it is stored in
   localStorage so switching to English on a laptop holds in every tab and after
   the browser is reopened. sessionStorage is still read and written so an older
   session keeps its choice. Arabic is the default. */
export function readLang(): Lang {
    try {
        const saved = window.localStorage.getItem(KEY);
        if (saved === 'ar' || saved === 'en') return saved;
    } catch (e) {
        /* storage blocked */
    }
    try {
        const v = window.sessionStorage.getItem(KEY);
        if (v === 'ar' || v === 'en') return v;
    } catch (e) {
        /* storage blocked */
    }
    return 'ar';
}

export function saveLang(l: Lang) {
    try {
        window.localStorage.setItem(KEY, l);
    } catch (e) {
        /* keep it in memory only */
    }
    try {
        window.sessionStorage.setItem(KEY, l);
    } catch (e) {
        /* keep it in memory only */
    }
}
