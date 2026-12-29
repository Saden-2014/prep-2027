/* Lesson notes the student writes, kept on this device. */

const KEY = 'p2-notes:v1';

export type Note = { k: string; text: string; at: number };

function read(): Record<string, Note> {
    try {
        const raw = localStorage.getItem(KEY);
        if (!raw) return {};
        const parsed = JSON.parse(raw);
        return parsed && typeof parsed === 'object' ? parsed : {};
    } catch (e) {
        return {};
    }
}

function write(all: Record<string, Note>) {
    try {
        localStorage.setItem(KEY, JSON.stringify(all));
    } catch (e) {
        /* storage may be full or blocked */
    }
}

export function noteKey(subjectId: string, lessonId: string) {
    return `${subjectId}:${lessonId}`;
}

export function getNote(key: string): string {
    return read()[key]?.text || '';
}

export function setNote(key: string, text: string) {
    const all = read();
    const clean = text.trim();
    if (!clean) delete all[key];
    else all[key] = { k: key, text: clean, at: Date.now() };
    write(all);
}

export function listNotes(): Note[] {
    return Object.values(read()).sort((a, b) => b.at - a.at);
}

export function notesCount(): number {
    return Object.keys(read()).length;
}
