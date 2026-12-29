/**
 * Visual personality for the app, adapted to the student's school stage.
 *
 * The stage decides the default: kindergarten and primary get the young,
 * friendly look, preparatory gets the modern dashboard look, secondary gets
 * the calmer, denser one. A student can override the choice from Settings
 * without changing their real grade — the override only changes the look.
 */

export type StyleMode = 'young' | 'prep' | 'senior';

const KEY = 'p2-style:v1';

export const STYLE_MODES: { id: StyleMode; ar: string; en: string }[] = [
    { id: 'young', ar: 'صغير', en: 'Young' },
    { id: 'prep', ar: 'إعدادي', en: 'Prep' },
    { id: 'senior', ar: 'ثانوي', en: 'Senior' },
];

export function styleForStage(stage: string): StyleMode {
    if (stage === 'kg' || stage === 'primary') return 'young';
    if (stage === 'sec') return 'senior';
    return 'prep';
}

export function isStyleMode(v: unknown): v is StyleMode {
    return v === 'young' || v === 'prep' || v === 'senior';
}

export function readStyleMode(): StyleMode | null {
    try {
        const raw = localStorage.getItem(KEY);
        return isStyleMode(raw) ? raw : null;
    } catch (e) {
        return null;
    }
}

export function saveStyleMode(mode: StyleMode | null) {
    try {
        if (mode) localStorage.setItem(KEY, mode);
        else localStorage.removeItem(KEY);
    } catch (e) {}
}
