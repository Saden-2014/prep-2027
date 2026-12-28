/**
 * Written-answer grading.
 *
 * `gradeWritten` is the offline fallback: it compares the student's answer with the
 * model answer and returns a 0..1 score from keyword coverage. It runs in the browser
 * with no network and no key. An AI grader, when configured, replaces this score.
 */

const GRADES_KEY = 'p2-grades:v1';
const LOCK_KEY = 'p2-locked:v1';

const STOP = new Set([
    'من', 'في', 'على', 'عن', 'ان', 'الى', 'هو', 'هي', 'مع', 'او', 'ثم', 'قد', 'كل', 'بس',
    'the', 'a', 'an', 'of', 'to', 'and', 'is', 'are', 'that', 'it', 'in', 'on', 'for',
    'with', 'as', 'by', 'be', 'this', 'which', 'their', 'its',
]);

export function norm(s: string): string {
    return s
        .toLowerCase()
        .replace(/[\u064B-\u0652\u0640]/g, '')
        .replace(/[أإآ]/g, 'ا')
        .replace(/ى/g, 'ي')
        .replace(/ة/g, 'ه')
        .replace(/[^\p{L}\p{N}\s]/gu, ' ')
        .replace(/\s+/g, ' ')
        .trim();
}

export function keywords(s: string): string[] {
    return norm(s)
        .split(' ')
        .filter((w) => w.length > 2 && !STOP.has(w));
}

function same(a: string, b: string): boolean {
    if (a === b) return true;
    const n = Math.min(a.length, b.length);
    if (n < 4) return false;
    return a.slice(0, 4) === b.slice(0, 4);
}

export function gradeWritten(answer: string, model: string): number {
    const want = keywords(model);
    const got = keywords(answer);
    if (!want.length || !got.length) return 0;
    let hit = 0;
    want.forEach((w) => {
        if (got.some((g) => same(g, w))) hit += 1;
    });
    return Math.max(0, Math.min(1, hit / want.length));
}

function read<T>(key: string, fallback: T): T {
    try {
        const raw = localStorage.getItem(key);
        if (!raw) return fallback;
        const parsed = JSON.parse(raw);
        return parsed && typeof parsed === 'object' ? (parsed as T) : fallback;
    } catch (e) {
        return fallback;
    }
}

function write(key: string, value: unknown) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
        /* storage may be blocked; the grade still shows for this visit */
    }
}

export function loadGrades(): Record<string, number> {
    return read<Record<string, number>>(GRADES_KEY, {});
}

export function saveGrade(k: string, score: number) {
    const all = loadGrades();
    all[k] = score;
    write(GRADES_KEY, all);
}

export function setAllGrades(map: Record<string, number>) {
    const all = loadGrades();
    let changed = false;
    Object.keys(map).forEach((k) => {
        if (typeof map[k] === 'number' && all[k] !== map[k]) {
            all[k] = map[k];
            changed = true;
        }
    });
    if (changed) write(GRADES_KEY, all);
}

export function loadLocked(): Record<string, boolean> {
    return read<Record<string, boolean>>(LOCK_KEY, {});
}

export function lockAnswer(k: string) {
    const all = loadLocked();
    all[k] = true;
    write(LOCK_KEY, all);
}
