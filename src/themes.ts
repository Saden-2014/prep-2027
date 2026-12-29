/** Colour + shape themes. Each theme changes both the palette and the form
 *  language: corner radius, button shape, border weight and shadow depth. */

export type ThemeId = 'teal' | 'violet' | 'blue' | 'green' | 'rose' | 'slate';

export type ThemeDef = {
    id: ThemeId;
    ar: string;
    en: string;
    /** two colours for the picker swatch */
    swatch: [string, string];
};

export const THEMES: ThemeDef[] = [
    { id: 'teal', ar: 'فيروزي', en: 'Teal', swatch: ['#2fd6c4', '#3b9cff'] },
    { id: 'violet', ar: 'بنفسجي', en: 'Violet', swatch: ['#a78bfa', '#7c3aed'] },
    { id: 'blue', ar: 'أزرق', en: 'Blue', swatch: ['#60a5fa', '#2563eb'] },
    { id: 'green', ar: 'أخضر', en: 'Green', swatch: ['#4ade80', '#16a34a'] },
    { id: 'rose', ar: 'وردي', en: 'Rose', swatch: ['#fb7185', '#e11d48'] },
    { id: 'slate', ar: 'رمادي', en: 'Slate', swatch: ['#94a3b8', '#334155'] },
];

const KEY = 'p2-theme-id:v1';
const PICKED = 'p2-theme-picked:v1';

/** True once the student has chosen a theme themselves. Until then the accent
 *  comes from their character, and the base palette covers everyone else. */
export function hasPickedTheme(): boolean {
    try {
        return localStorage.getItem(PICKED) === '1';
    } catch (e) {
        return false;
    }
}

export function readThemeId(): ThemeId {
    try {
        const raw = localStorage.getItem(KEY);
        if (raw && THEMES.some((t) => t.id === raw)) return raw as ThemeId;
    } catch (e) {
        /* storage may be blocked */
    }
    return 'teal';
}

export function saveThemeId(id: ThemeId) {
    try {
        localStorage.setItem(KEY, id);
        localStorage.setItem(PICKED, '1');
    } catch (e) {
        /* ignore */
    }
}
