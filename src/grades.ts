/**
 * The grade / curriculum model.
 *
 * Only Prep 2 (Term 1) has real content today; every other grade is listed so a
 * student can pick it, but the site never shows invented material for it: it
 * shows "content is being prepared" until that grade's books are added.
 */

export type StageId = 'kg' | 'primary' | 'prep' | 'sec';

export type Stage = { id: StageId; en: string; ar: string };

export type Grade = { id: string; stage: StageId; en: string; ar: string };

export type Country = { id: string; en: string; ar: string };

export type Curriculum = { id: string; country: string; en: string; ar: string };

export type Track = { id: string; en: string; ar: string };

export type Profile = {
    country: string;
    curriculum: string;
    grade: string;
    track: string | null;
};

export const STAGES: Stage[] = [
    { id: 'kg', en: 'Kindergarten', ar: 'رياض الأطفال' },
    { id: 'primary', en: 'Primary', ar: 'الابتدائي' },
    { id: 'prep', en: 'Preparatory', ar: 'الإعدادي' },
    { id: 'sec', en: 'Secondary', ar: 'الثانوي' },
];

export const GRADES: Grade[] = [
    { id: 'kg1', stage: 'kg', en: 'KG1', ar: 'كي جي ١' },
    { id: 'kg2', stage: 'kg', en: 'KG2', ar: 'كي جي ٢' },
    { id: 'p1', stage: 'primary', en: 'Primary 1', ar: 'أولى ابتدائي' },
    { id: 'p2', stage: 'primary', en: 'Primary 2', ar: 'تانية ابتدائي' },
    { id: 'p3', stage: 'primary', en: 'Primary 3', ar: 'تالتة ابتدائي' },
    { id: 'p4', stage: 'primary', en: 'Primary 4', ar: 'رابعة ابتدائي' },
    { id: 'p5', stage: 'primary', en: 'Primary 5', ar: 'خامسة ابتدائي' },
    { id: 'p6', stage: 'primary', en: 'Primary 6', ar: 'سادسة ابتدائي' },
    { id: 'prep1', stage: 'prep', en: 'Prep 1', ar: 'أولى إعدادي' },
    { id: 'prep2', stage: 'prep', en: 'Prep 2', ar: 'تانية إعدادي' },
    { id: 'prep3', stage: 'prep', en: 'Prep 3', ar: 'تالتة إعدادي' },
    { id: 's1', stage: 'sec', en: 'Senior 1', ar: 'أولى ثانوي' },
    { id: 's2', stage: 'sec', en: 'Senior 2', ar: 'تانية ثانوي' },
];

export const COUNTRIES: Country[] = [{ id: 'eg', en: 'Egypt', ar: 'مصر' }];

export const CURRICULA: Curriculum[] = [
    { id: 'eg-national', country: 'eg', en: 'National curriculum', ar: 'المنهج الوزاري' },
    { id: 'eg-langs', country: 'eg', en: 'Language schools', ar: 'مدارس اللغات' },
];

export const TRACKS: Track[] = [
    { id: 'sci', en: 'Science', ar: 'علمي علوم' },
    { id: 'math', en: 'Mathematics', ar: 'علمي رياضة' },
    { id: 'arts', en: 'Literature', ar: 'أدبي' },
];

/** Grades whose books are in the site. Everything else shows the "preparing" screen. */
export const CONTENT_GRADES = ['prep2', 'p4'];

export const DEFAULT_PROFILE: Profile = {
    country: 'eg',
    curriculum: 'eg-national',
    grade: 'prep2',
    track: null,
};

export const PROFILE_KEY = 'p:profile';

export function gradeById(id: string): Grade {
    return GRADES.find((g) => g.id === id) || GRADES[9];
}

export function stageById(id: StageId): Stage {
    return STAGES.find((s) => s.id === id) || STAGES[2];
}

export function curriculumById(id: string): Curriculum {
    return CURRICULA.find((c) => c.id === id) || CURRICULA[0];
}

export function countryById(id: string): Country {
    return COUNTRIES.find((c) => c.id === id) || COUNTRIES[0];
}

export function trackById(id: string | null): Track | null {
    if (!id) return null;
    return TRACKS.find((t) => t.id === id) || null;
}

export function hasContent(gradeId: string): boolean {
    return CONTENT_GRADES.includes(gradeId);
}

/** Tracks only apply to secondary grades. */
export function needsTrack(gradeId: string): boolean {
    return gradeById(gradeId).stage === 'sec';
}

export function parseProfile(raw: string | null | undefined): Profile {
    if (!raw) return DEFAULT_PROFILE;
    try {
        const p = JSON.parse(raw);
        if (!p || typeof p !== 'object') return DEFAULT_PROFILE;
        return {
            country: COUNTRIES.some((c) => c.id === p.country) ? p.country : DEFAULT_PROFILE.country,
            curriculum: CURRICULA.some((c) => c.id === p.curriculum) ? p.curriculum : DEFAULT_PROFILE.curriculum,
            grade: GRADES.some((g) => g.id === p.grade) ? p.grade : DEFAULT_PROFILE.grade,
            track: TRACKS.some((t) => t.id === p.track) ? p.track : null,
        };
    } catch (e) {
        return DEFAULT_PROFILE;
    }
}

export function profileLabel(p: Profile, lang: 'ar' | 'en'): string {
    const g = gradeById(p.grade);
    const c = curriculumById(p.curriculum);
    return `${lang === 'ar' ? g.ar : g.en} · ${lang === 'ar' ? c.ar : c.en}`;
}

/** 0 = kindergarten, 1 = primary, 2 = prep, 3 = secondary — used to pick difficulty. */
export function stageRank(gradeId: string): number {
    const st = gradeById(gradeId).stage;
    return st === 'kg' ? 0 : st === 'primary' ? 1 : st === 'prep' ? 2 : 3;
}
