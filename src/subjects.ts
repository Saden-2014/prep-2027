import type { LessonText, Subject, Unit } from './types';
import { scienceUnits } from './content-science';
import { mathUnits } from './content-math';
import { mathUnitsB } from './content-mathb';
import { englishUnits } from './content-english';
import { arabicUnits } from './content-arabic';
import { socialUnits } from './content-social';
import { ictUnits } from './content-ict';
import { sciAr, sciUnitsAr } from './tr-science';
import { sciAr34, sciUnitsAr34 } from './tr-science2';
import { mathAr, mathUnitsAr } from './tr-math';
import { mathAr2, mathUnitsAr2 } from './tr-math2';
import { mathAr34, mathUnitsAr34 } from './tr-math3';
import { ictAr, ictUnitsAr } from './tr-ict';
import { ictAr2, ictUnitsAr2 } from './tr-ict2';
import { arabicEn, arabicUnitsEn } from './tr-arabic';
import { arabicEn3, arabicUnitsEn3 } from './tr-arabic2';
import { socialEn, socialUnitsEn } from './tr-social';
import { socialEn34, socialUnitsEn34 } from './tr-social2';
import { ictHints, mathHints, sciHints, type HintMap } from './hints-en';

const arbAllEn: Record<string, LessonText> = { ...arabicEn, ...arabicEn3 };
const arbAllUnitsEn: Record<number, { title: string; blurb: string }> = { ...arabicUnitsEn, ...arabicUnitsEn3 };

const socAllEn: Record<string, LessonText> = { ...socialEn, ...socialEn34 };
const socAllUnitsEn: Record<number, { title: string; blurb: string }> = { ...socialUnitsEn, ...socialUnitsEn34 };

const ictAllAr: Record<string, LessonText> = { ...ictAr, ...ictAr2 };
const ictAllUnitsAr: Record<number, { title: string; blurb: string }> = { ...ictUnitsAr, ...ictUnitsAr2 };

const mathAllAr: Record<string, LessonText> = { ...mathAr, ...mathAr2, ...mathAr34 };
const mathAllUnitsAr: Record<number, { title: string; blurb: string }> = { ...mathUnitsAr, ...mathUnitsAr2, ...mathUnitsAr34 };

const sciAllAr: Record<string, LessonText> = { ...sciAr, ...sciAr34 };
const sciAllUnitsAr: Record<number, { title: string; blurb: string }> = { ...sciUnitsAr, ...sciUnitsAr34 };

function withLessons(units: Unit[], map: Record<string, LessonText>, slot: 'ar' | 'en'): Unit[] {
    return units.map((u) => ({
        ...u,
        lessons: u.lessons.map((l) => (map[l.id] ? { ...l, [slot]: map[l.id] } : l)),
    }));
}

function withUnits(units: Unit[], map: Record<number, { title: string; blurb: string }>): Unit[] {
    return units.map((u) => (map[u.n] ? { ...u, ar: map[u.n] } : u));
}

function withUnitsEn(units: Unit[], map: Record<number, { title: string; blurb: string }>): Unit[] {
    return units.map((u) => (map[u.n] ? { ...u, en: map[u.n] } : u));
}

function withHints(units: Unit[], map: HintMap): Unit[] {
    return units.map((u) => ({
        ...u,
        lessons: u.lessons.map((l) => {
            const hints = map[l.id];
            if (!hints) return l;
            return { ...l, qs: l.qs.map((q, i) => (hints[i] ? { ...q, h: hints[i] } : q)) };
        }),
    }));
}

function tag(id: string, units: Unit[]): Unit[] {
    return units.map((u) => ({ ...u, lessons: u.lessons.map((l) => ({ ...l, id: `${id}-${l.id}` })) }));
}

const BOOK = 'https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Prepratory/Prepratory2/Term1/StudentBook';

const prep2Subjects: Subject[] = [
    {
        id: 'sci',
        name: 'Science',
        nameAr: 'العلوم',
        glyphEn: 'S',
        glyphAr: 'ع',
        accent: '#2fd6c4',
        accent2: '#3b9cff',
        lang: 'en',
        blurb: 'Matter and energy, chemical reactions, photosynthesis, geology',
        book: 'Discover and Learn! — Science, Second Preparatory, Term 1',
        bookUrl: BOOK + '/Science_EN_Pep2_T1.pdf',
        units: tag('sci', withHints(withLessons(withUnits(scienceUnits, sciAllUnitsAr), sciAllAr, 'ar'), sciHints)),
    },
    {
        id: 'math',
        name: 'Mathematics',
        nameAr: 'الرياضيات',
        glyphEn: 'M',
        glyphAr: 'ر',
        accent: '#f7b955',
        accent2: '#ff8a5c',
        lang: 'en',
        blurb: 'Real numbers, factorizing, geometry, statistics',
        book: 'Mathematics — Second Preparatory, Term 1 (English edition)',
        bookUrl: BOOK + '/Math_EN_Prp2_T1.pdf',
        units: tag('math', withHints(withLessons(withUnits([...mathUnits, ...mathUnitsB], mathAllUnitsAr), mathAllAr, 'ar'), mathHints)),
    },
    {
        id: 'eng',
        name: 'English',
        nameAr: 'اللغة الإنجليزية',
        glyphEn: 'E',
        glyphAr: 'إ',
        accent: '#34d399',
        accent2: '#38bdf8',
        lang: 'en',
        blurb: 'Six units: vocabulary, grammar, reading and writing',
        book: 'English, first foreign language — Second Preparatory, Term 1',
        bookUrl: BOOK + '/English_language_prep2_t1.pdf',
        units: tag('eng', englishUnits),
    },
    {
        id: 'arb',
        name: 'Arabic',
        nameAr: 'اللغة العربية',
        glyphEn: 'A',
        glyphAr: 'ض',
        accent: '#f472b6',
        accent2: '#c084fc',
        lang: 'ar',
        blurb: 'القراءة والنصوص، النحو، الإملاء، والتعبير',
        blurbEn: 'Reading and texts, grammar, spelling and writing',
        book: 'اللغة العربية — الصف الثاني الإعدادي، الفصل الدراسي الأول',
        bookUrl: BOOK + '/Arabic_language_prep2_t1.pdf',
        units: tag('arb', withLessons(withUnitsEn(arabicUnits, arbAllUnitsEn), arbAllEn, 'en')),
    },
    {
        id: 'soc',
        name: 'Social Studies',
        nameAr: 'الدراسات الاجتماعية',
        glyphEn: 'SS',
        glyphAr: 'د',
        accent: '#fb923c',
        accent2: '#fbbf24',
        lang: 'ar',
        blurb: 'جغرافيا آسيا وأوروبا وحضاراتهما القديمة',
        blurbEn: 'The geography of Asia and Europe and their ancient civilisations',
        book: 'الدراسات الاجتماعية — مصر وعلاقتها بآسيا وأوروبا، الترم الأول',
        bookUrl: BOOK + '/Social_studies_prep2_t1.pdf',
        units: tag('soc', withLessons(withUnitsEn(socialUnits, socAllUnitsEn), socAllEn, 'en')),
    },
    {
        id: 'ict',
        name: 'Computer & ICT',
        nameAr: 'الكمبيوتر وتكنولوجيا المعلومات',
        glyphEn: 'ICT',
        glyphAr: 'ICT',
        accent: '#7c8cff',
        accent2: '#c084fc',
        lang: 'en',
        blurb: 'Smart systems, cyber threats, big data, website design',
        book: 'Computer and Information Technology — Second Preparatory, Term 1',
        bookUrl: BOOK + '/ICT_EN_Prp2_Tr1.pdf',
        units: tag('ict', withHints(withLessons(withUnits(ictUnits, ictAllUnitsAr), ictAllAr, 'ar'), ictHints)),
    },
];

/** the subject's initial in the current site language */
export function subjectGlyph(s: Subject, lang: 'ar' | 'en'): string {
    return lang === 'ar' ? s.glyphAr : s.glyphEn;
}

/** The live list every screen reads. It is swapped by applyGrade() when the
 *  student changes grade, so Prep 2 and Primary 4 never share lesson ids. */
export const subjects: Subject[] = prep2Subjects.slice();

export function setActiveSubjects(list: Subject[]) {
    subjects.length = 0;
    subjects.push(...list);
}

export function resetSubjects() {
    setActiveSubjects(prep2Subjects);
}
