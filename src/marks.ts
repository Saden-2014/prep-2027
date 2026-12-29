/** Lessons the student starred, kept on this device like the answer store. */

const KEY = 'p2-marks:v1';

export function loadMarks(): string[] {
    try {
        const raw = localStorage.getItem(KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
    } catch (e) {
        return [];
    }
}

function write(list: string[]) {
    try {
        localStorage.setItem(KEY, JSON.stringify(list));
    } catch (e) {
        /* storage may be blocked */
    }
}

export function isMarked(id: string): boolean {
    return loadMarks().includes(id);
}

export function toggleMark(id: string): boolean {
    const list = loadMarks();
    const at = list.indexOf(id);
    if (at >= 0) {
        list.splice(at, 1);
        write(list);
        return false;
    }
    list.unshift(id);
    write(list);
    return true;
}

/** Light / dark theme, remembered on this device. */
const THEME_KEY = 'p2-theme:v1';

export function readTheme(): 'dark' | 'light' {
    try {
        return localStorage.getItem(THEME_KEY) === 'light' ? 'light' : 'dark';
    } catch (e) {
        return 'dark';
    }
}

export function saveTheme(v: 'dark' | 'light') {
    try {
        localStorage.setItem(THEME_KEY, v);
    } catch (e) {
        /* storage may be blocked */
    }
}
