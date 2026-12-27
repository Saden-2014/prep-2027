p = 'src/i18n.ts'
s = open(p).read()

# add splashLine to the Dict type
s = s.replace("    examPaper: string;", "    examPaper: string;\n    splashLine: string;")

# arabic
s = s.replace("    examPaper: 'ورقة الأسئلة',", "    examPaper: 'ورقة الأسئلة',\n    splashLine: 'كل مواد تانية إعدادي — شرح وحل وامتحانات محافظات.',")
# english
s = s.replace("    examPaper: 'Question paper',", "    examPaper: 'Question paper',\n    splashLine: 'Every Prep 2 subject — explanations, practice and governorate exams.',")

# brandSub should read as the grade line under Prep 2027
s = s.replace("    brandSub: 'الصف الثاني الإعدادي',", "    brandSub: 'الصف الثاني الإعدادي · الترم الأول',")
s = s.replace("    brandSub: 'PREP 2 · TERM 1',", "    brandSub: 'SECOND PREP · TERM 1',")
open(p, 'w').write(s)
print('i18n patched:', s.count('splashLine'))
