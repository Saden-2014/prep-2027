p = 'src/i18n.ts'
s = open(p).read()
anchor = "    langSwitch: 'لغة الموقع',\n    originalChip: (l) => (l === 'en' ? 'الشرح ده بالإنجليزي' : 'This lesson is in Arabic'),\n    unit: 'الوحدة',\n};"
assert anchor in s, 'anchor missing'
add = """    langSwitch: 'لغة الموقع',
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
    paperSheetLabel: (gov, stage) => `ورقة أسئلة ${gov} — ${stage}`,
};"""
s = s.replace(anchor, add, 1)
open(p, 'w').write(s)
print('examPaper count:', s.count('examPaper'), 'answerSheetLabel:', s.count('answerSheetLabel'))
