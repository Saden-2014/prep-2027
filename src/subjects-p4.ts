import type { Subject, Unit } from './types';
import { arabicUnitsP4 } from './content-p4-arabic';
import { socialUnitsP4 } from './content-p4-social';
import { mathUnitsP4 } from './content-p4-math';
import { ictUnitsP4 } from './content-p4-ict';
import { scienceUnitsP4 } from './content-p4-science';
import { englishUnitsP4 } from './content-p4-english';
import { religionUnitsP4 } from './content-p4-religion';
import { buildExamsP4 } from './exams-p4';

/**
 * الصف الرابع الابتدائي — الفصل الدراسي الأول.
 * كل مادة لها كتابها الرسمي من سيرفر الوزارة (2026/2027).
 */
const BOOK = 'https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary4/Term1/StudentBook';

function tag(id: string, units: Unit[]): Unit[] {
    return units.map((u) => ({ ...u, lessons: u.lessons.map((l) => ({ ...l, id: `${id}-${l.id}` })) }));
}

export const subjectsP4: Subject[] = [
    {
        id: 'p4-ar',
        name: 'Arabic',
        nameAr: 'اللغة العربية',
        glyphEn: 'A',
        glyphAr: 'ع',
        accent: '#2fd6c4',
        accent2: '#3b9cff',
        lang: 'ar',
        blurb: 'أحلامنا وأخلاقنا وبيئتنا: قراءة ونصوص وقواعد وإملاء وتعبير',
        book: 'اللغة العربية — الصف الرابع الابتدائي، الفصل الدراسي الأول',
        bookUrl: BOOK + '/Arabic_language_prim4_t1.pdf',
        units: tag('p4-ar', arabicUnitsP4),
    },
    {
        id: 'p4-ss',
        name: 'Social studies',
        nameAr: 'الدراسات الاجتماعية',
        glyphEn: 'S',
        glyphAr: 'د',
        accent: '#f7b955',
        accent2: '#ff8a5c',
        lang: 'ar',
        blurb: 'الاتجاهات والخرائط، ومدينتنا وحياتنا، ومصر وطننا',
        book: 'الدراسات الاجتماعية — الصف الرابع الابتدائي، الفصل الدراسي الأول',
        bookUrl: BOOK + '/Social_studies_prim4_t1.pdf',
        units: tag('p4-ss', socialUnitsP4),
    },
    {
        id: 'p4-math',
        name: 'Mathematics',
        nameAr: 'الرياضيات',
        glyphEn: 'M',
        glyphAr: 'ر',
        accent: '#34d399',
        accent2: '#38bdf8',
        lang: 'en',
        blurb: 'Place value, measurement, area and perimeter, multiplication, division, factors and the order of operations',
        book: 'Mathematics — Grade 4, Term 1 (English edition)',
        bookUrl: BOOK + '/Math_EN_P4_T1.pdf',
        units: tag('p4-math', mathUnitsP4),
    },
    {
        id: 'p4-ict',
        name: 'ICT',
        nameAr: 'تكنولوجيا المعلومات والاتصالات',
        glyphEn: 'I',
        glyphAr: 'ت',
        accent: '#a78bfa',
        accent2: '#6366f1',
        lang: 'ar',
        blurb: 'أدوات الاستكشاف، ومكونات الحاسب، وأنظمة التشغيل، والتكنولوجيا المساعدة، والأمن الرقمي',
        book: 'تكنولوجيا المعلومات والاتصالات — الصف الرابع الابتدائي، الفصل الدراسي الأول',
        bookUrl: BOOK + '/ICT_ARABIC_Prim4_TR1.pdf',
        units: tag('p4-ict', ictUnitsP4),
    },
    {
        id: 'p4-sci',
        name: 'Science',
        nameAr: 'العلوم',
        glyphEn: 'S',
        glyphAr: 'ع',
        accent: '#60a5fa',
        accent2: '#22d3ee',
        lang: 'ar',
        blurb: 'الكائنات الحية ومواطنها، ونمو الحشرات والنباتات، وخصائص الضوء والصوت، وقوة الرياح والمطاط، وتربة مصر',
        book: 'العلوم — الصف الرابع الابتدائي، الفصل الدراسي الأول',
        bookUrl: BOOK + '/Science_Ar_prim4_t1.pdf',
        units: tag('p4-sci', scienceUnitsP4),
    },
    {
        id: 'p4-eng',
        name: 'English',
        nameAr: 'إنجليزي',
        glyphEn: 'E',
        glyphAr: 'إ',
        accent: '#f472b6',
        accent2: '#fb7185',
        lang: 'en',
        blurb: 'Our senses and healthy habits, helping the community, animals in our world, Egypt my homeland, a day at work, and the story The Hundred Dresses',
        book: 'English — Grade 4, Term 1',
        bookUrl: BOOK + '/English_language_prim4_t1.pdf',
        units: tag('p4-eng', englishUnitsP4),
    },
    {
        id: 'p4-rel',
        name: 'Religion',
        nameAr: 'التربية الدينية',
        glyphEn: 'R',
        glyphAr: 'د',
        accent: '#34d399',
        accent2: '#10b981',
        lang: 'ar',
        blurb: 'الإيمان بالرسل، وسور الانفطار والتكوير وعبس، وأحكام التلاوة، والزكاة، والمسجد النبوي، ووثيقة المدينة، وسير الصحابة، والأخلاق',
        book: 'التربية الدينية الإسلامية — الصف الرابع الابتدائي، الفصل الدراسي الأول',
        bookUrl: BOOK + '/Islamic_religion_prim4_t1.pdf',
        units: tag('p4-rel', religionUnitsP4),
    },
];

export function examsForP4() {
    return buildExamsP4([
        { id: 'p4-ar', units: arabicUnitsP4 },
        { id: 'p4-ss', units: socialUnitsP4 },
        { id: 'p4-math', units: mathUnitsP4 },
        { id: 'p4-ict', units: ictUnitsP4 },
        { id: 'p4-sci', units: scienceUnitsP4 },
        { id: 'p4-eng', units: englishUnitsP4 },
        { id: 'p4-rel', units: religionUnitsP4 },
    ]);
}
