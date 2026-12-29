/**
 * Encouragement that follows the student's grade, language and theme.
 * Every moment has its own short line and sticker; the wording gets calmer as
 * the grade goes up (KG: two or three words; secondary: short and respectful).
 */
import { readGrade } from './grade-store';

export type Moment = 'correct' | 'lessonDone' | 'streak' | 'examDone' | 'goal';
export type Band = 'kg' | 'early' | 'mid' | 'prep' | 'sec';
export type StickerId = 'star' | 'sparkle' | 'heart' | 'paw' | 'rocket' | 'leaf' | 'medal' | 'trophy' | 'book' | 'flame';

const BAND_OF: Record<string, Band> = {
    kg1: 'kg',
    kg2: 'kg',
    p1: 'early',
    p2: 'early',
    p3: 'early',
    p4: 'mid',
    p5: 'mid',
    p6: 'mid',
    prep1: 'prep',
    prep2: 'prep',
    prep3: 'prep',
    s1: 'sec',
    s2: 'sec',
};

export function bandOf(grade: string): Band {
    return BAND_OF[grade] || 'prep';
}

type Set = Record<Moment, string[]>;

const AR: Record<Band, Set> = {
    kg: {
        correct: ['أحسنت!', 'صح!', 'يا بطل!', 'ممتاز!'],
        lessonDone: ['خلصت الدرس!', 'شاطر!', 'لعبت واتعلمت!'],
        streak: ['كل يوم بتكبر!', 'واصل يا نجم!'],
        examDone: ['خلصت الامتحان!', 'برافو عليك!'],
        goal: ['هدف اليوم خلص!', 'يوم رائع!'],
    },
    early: {
        correct: ['إجابة صحيحة!', 'أحسنت! كمل كده', 'صح عليك!', 'ممتاز، استمر!'],
        lessonDone: ['خلصت الدرس كله!', 'شغل جميل، الدرس خلص', 'أنجزت الدرس، فخورين بيك!'],
        streak: ['سلسلة أيام حلوة!', 'كل يوم بتتحسن!'],
        examDone: ['خلصت الامتحان! نتيجة كويسة إن شاء الله', 'امتحان خلص — راجع وحاول تاني'],
        goal: ['هدف اليوم اتحقق!', 'هدف النهاردة خلص — برافو!'],
    },
    mid: {
        correct: ['صح! كمل بنفس الشكل', 'إجابة صحيحة', 'أحسنت، خطوة صح', 'ممتاز، استمر'],
        lessonDone: ['الدرس اكتمل — شغل مرتب', 'خلّصت الدرس، كمّل اللي بعده'],
        streak: ['سلسلة مذاكرة مستمرة', 'أيام متتالية من الشغل'],
        examDone: ['الامتحان خلص — شوف نتيجتك', 'امتحان كامل، راجع الأسئلة الغلط'],
        goal: ['هدف اليوم خلص', 'هدف اليوم اتحقق — تمام'],
    },
    prep: {
        correct: ['إجابة صحيحة', 'صح، استمر', 'أحسنت'],
        lessonDone: ['الدرس خلص', 'أتممت الدرس'],
        streak: ['سلسلة منتظمة', 'أيام متتالية'],
        examDone: ['الامتحان انتهى', 'النتيجة ظهرت'],
        goal: ['الهدف اليومي اتحقق', 'هدف اليوم تم'],
    },
    sec: {
        correct: ['إجابة صحيحة.', 'أحسنت.', 'صح.'],
        lessonDone: ['أتممت الدرس.', 'الدرس مكتمل.'],
        streak: ['استمرارية جيدة.', 'أيام متتالية.'],
        examDone: ['انتهى الامتحان.', 'النتيجة جاهزة.'],
        goal: ['تم تحقيق هدف اليوم.', 'الهدف اليومي مكتمل.'],
    },
};

const EN: Record<Band, Set> = {
    kg: {
        correct: ['Yes!', 'Well done!', 'Superstar!', 'Great!'],
        lessonDone: ['Lesson done!', 'You did it!', 'So clever!'],
        streak: ['Every day counts!', 'Keep going, star!'],
        examDone: ['You finished!', 'High five!'],
        goal: ['Today is done!', 'Lovely day!'],
    },
    early: {
        correct: ['Correct!', 'Well done, keep going', 'That is right!', 'Great work!'],
        lessonDone: ['You finished the lesson!', 'Nice work, lesson complete', 'All done — proud of you!'],
        streak: ['Your streak is growing!', 'Better every day!'],
        examDone: ['Exam finished — check your score', 'Done! Review and try again'],
        goal: ['Daily goal reached!', 'You hit today’s goal!'],
    },
    mid: {
        correct: ['Correct — keep it up', 'Right answer', 'Well done', 'Nice, next one'],
        lessonDone: ['Lesson complete — tidy work', 'Done. Move to the next lesson'],
        streak: ['Steady streak', 'Days in a row'],
        examDone: ['Exam finished — see your score', 'Full paper done, review the misses'],
        goal: ['Daily goal complete', 'Goal reached for today'],
    },
    prep: {
        correct: ['Correct', 'Right, keep going', 'Well done'],
        lessonDone: ['Lesson complete', 'You finished this lesson'],
        streak: ['Consistent streak', 'Consecutive days'],
        examDone: ['Exam ended', 'Your result is ready'],
        goal: ['Daily goal reached', 'Goal done'],
    },
    sec: {
        correct: ['Correct.', 'Well done.', 'Right.'],
        lessonDone: ['Lesson completed.', 'Completed.'],
        streak: ['Good consistency.', 'Consecutive days.'],
        examDone: ['Exam ended.', 'Result ready.'],
        goal: ['Daily goal met.', 'Goal complete.'],
    },
};

const STICKER: Record<Band, Record<Moment, StickerId[]>> = {
    kg: {
        correct: ['star', 'heart', 'paw', 'sparkle'],
        lessonDone: ['star', 'rocket', 'heart'],
        streak: ['flame', 'star'],
        examDone: ['medal', 'star'],
        goal: ['trophy', 'star'],
    },
    early: {
        correct: ['star', 'sparkle', 'heart', 'paw'],
        lessonDone: ['rocket', 'medal', 'star'],
        streak: ['flame', 'sparkle'],
        examDone: ['trophy', 'medal'],
        goal: ['trophy', 'star'],
    },
    mid: {
        correct: ['sparkle', 'star', 'leaf'],
        lessonDone: ['medal', 'book', 'rocket'],
        streak: ['flame', 'leaf'],
        examDone: ['trophy', 'medal'],
        goal: ['trophy', 'book'],
    },
    prep: {
        correct: ['sparkle', 'leaf'],
        lessonDone: ['book', 'medal'],
        streak: ['flame'],
        examDone: ['trophy'],
        goal: ['trophy'],
    },
    sec: {
        correct: ['sparkle'],
        lessonDone: ['book'],
        streak: ['flame'],
        examDone: ['medal'],
        goal: ['trophy'],
    },
};

/** The grade picks the exact wording inside its band, so p4 never reads like p6. */
export function praiseFor(grade: string, moment: Moment, lang: 'ar' | 'en'): { text: string; sticker: StickerId } {
    const band = bandOf(grade);
    const table = lang === 'ar' ? AR[band] : EN[band];
    const list = table[moment];
    const idx = grade.split('').reduce((n, ch) => n + ch.charCodeAt(0), 0) % list.length;
    const stickers = STICKER[band][moment];
    return { text: list[idx], sticker: stickers[idx % stickers.length] };
}

export function praiseForCurrent(moment: Moment, lang: 'ar' | 'en') {
    return praiseFor(readGrade(), moment, lang);
}
