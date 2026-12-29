/** Which lessons the student has already submitted for review. */
const KEY = 'p2-sub:v1';

function read(): Record<string, boolean> {
    try {
        const raw = localStorage.getItem(KEY);
        const v = raw ? JSON.parse(raw) : {};
        return v && typeof v === 'object' ? v : {};
    } catch (e) {
        return {};
    }
}

export function isSubmitted(lessonId: string): boolean {
    return !!read()[lessonId];
}

export function markSubmitted(lessonId: string) {
    const all = read();
    all[lessonId] = true;
    try {
        localStorage.setItem(KEY, JSON.stringify(all));
    } catch (e) {
        /* ignore */
    }
}
