/** Reads the chosen grade straight from storage, for helpers outside React. */
const KEY = 'p2-answers:v2';

export function readGrade(): string {
    try {
        const raw = localStorage.getItem(KEY);
        if (!raw) return 'prep2';
        const all = JSON.parse(raw);
        const prof = all && all['p:profile'] ? JSON.parse(all['p:profile']) : null;
        return (prof && typeof prof.grade === 'string' && prof.grade) || 'prep2';
    } catch (e) {
        return 'prep2';
    }
}
