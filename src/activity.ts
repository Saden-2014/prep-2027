/**
 * Small local history for the student dashboard: which days the student studied
 * (for the streak) and the last few things they opened (for recent activity).
 * It is device-local, like the answer store, and never leaves the browser.
 */

export type Activity = { kind: 'lesson' | 'exam'; id: string; label: string; at: number };

const DAYS_KEY = 'p2-days:v1';
const ACT_KEY = 'p2-activity:v1';
const KEEP_DAYS = 120;
const KEEP_ITEMS = 12;

function read<T>(k: string, fallback: T): T {
    try {
        const raw = localStorage.getItem(k);
        if (!raw) return fallback;
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? (parsed as T) : fallback;
    } catch (e) {
        return fallback;
    }
}

function write(k: string, v: unknown) {
    try {
        localStorage.setItem(k, JSON.stringify(v));
    } catch (e) {
        /* storage may be blocked; the dashboard still works for this visit */
    }
}

function localDay(d = new Date()) {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

/** Record that the student was here today. */
export function touchDay() {
    const today = localDay();
    const days = read<string[]>(DAYS_KEY, []);
    if (days[days.length - 1] === today) return;
    if (days.includes(today)) return;
    days.push(today);
    write(DAYS_KEY, days.slice(-KEEP_DAYS));
}

/** Days in a row up to today (or up to yesterday, when today is still empty). */
export function streak(): number {
    const days = new Set(read<string[]>(DAYS_KEY, []));
    const d = new Date();
    if (!days.has(localDay(d))) d.setDate(d.getDate() - 1);
    let n = 0;
    while (days.has(localDay(d))) {
        n += 1;
        d.setDate(d.getDate() - 1);
    }
    return n;
}

export function logActivity(kind: Activity['kind'], id: string, label: string) {
    const all = read<Activity[]>(ACT_KEY, []).filter((x) => !(x.kind === kind && x.id === id));
    all.unshift({ kind, id, label, at: Date.now() });
    write(ACT_KEY, all.slice(0, KEEP_ITEMS));
}

const COUNT_KEY = 'p2-count:v1';
const GOAL_KEY = 'p2-goal:v1';
export const GOAL_DEFAULT = 20;

type DayCount = { day: string; n: number };

function readCount(): DayCount {
    const raw = read<DayCount[]>(COUNT_KEY, []);
    const today = localDay();
    const hit = raw.find((x) => x && x.day === today);
    return hit && typeof hit.n === 'number' ? hit : { day: today, n: 0 };
}

/** One more question answered today. */
export function bumpAnswer() {
    const all = read<DayCount[]>(COUNT_KEY, []);
    const today = localDay();
    const at = all.findIndex((x) => x && x.day === today);
    if (at >= 0) all[at].n += 1;
    else all.push({ day: today, n: 1 });
    write(COUNT_KEY, all.slice(-KEEP_DAYS));
}

export function todayAnswers(): number {
    return readCount().n;
}

export function goalTarget(): number {
    const v = read<number[]>(GOAL_KEY, []);
    const n = typeof v === 'number' ? v : Array.isArray(v) && typeof v[0] === 'number' ? v[0] : 0;
    return n > 0 ? n : GOAL_DEFAULT;
}

export function saveGoal(n: number) {
    write(GOAL_KEY, [n]);
}

export function recentActivity(): Activity[] {
    return read<Activity[]>(ACT_KEY, []);
}
