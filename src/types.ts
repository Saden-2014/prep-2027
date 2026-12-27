export type QKind = 'mcq' | 'tf' | 'fill' | 'why' | 'calc';

export type Q =
    | { k: 'mcq'; q: string; o: string[]; a: number; e?: string; h?: string }
    | { k: 'tf'; q: string; a: boolean; e?: string; h?: string }
    | { k: 'fill'; q: string; a: string; e?: string; h?: string }
    | { k: 'why'; q: string; a: string; e?: string; h?: string }
    | { k: 'calc'; q: string; a: string; e?: string; h?: string };

/** A key term and what it means. In Arabic subjects both are Arabic. */
export type Term = { t: string; d?: string };

/** A lesson written in another language. Question order must match the base lesson. */
export type LessonText = {
    title: string;
    terms: Term[];
    secs: { h: string; p: string[] }[];
    qs: Q[];
};

export type Lesson = {
    id: string;
    n: string;
    title: string;
    titleAr?: string;
    terms: Term[];
    secs: { h: string; p: string[] }[];
    qs: Q[];
    /** the same lesson in Arabic / English, when a translation exists */
    ar?: LessonText;
    en?: LessonText;
    /** optional lesson video (Google Drive file id) */
    video?: { id: string; title: string; meta?: string };
    /** kept for the science source files */
    unit?: number;
};

export type Unit = {
    n: number;
    title: string;
    titleAr?: string;
    blurb: string;
    ar?: { title: string; blurb: string };
    en?: { title: string; blurb: string };
    lessons: Lesson[];
};

export type Subject = {
    id: string;
    name: string;
    nameAr: string;
    /** first letter(s) of the subject name in each site language */
    glyphEn: string;
    glyphAr: string;
    accent: string;
    accent2: string;
    lang: 'en' | 'ar';
    blurb: string;
    /** the blurb in the other site language, when it exists */
    blurbEn?: string;
    book: string;
    bookUrl?: string;
    units: Unit[];
};
